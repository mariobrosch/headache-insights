"""Private observation storage, consent defaults, and concurrent-write guards."""

from pathlib import Path
from tempfile import TemporaryDirectory
from time import time
import unittest

from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository
from custom_components.headache_insights.sources import config, history


class ObservationTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.repo = Repository(Path(directory.name) / "diary.sqlite3")
        self.repo.initialize()
        self.mapping = {"entity_id": "sensor.synthetic", "attribute": "", "category": "Synthetic",
                        "unit": "h", "enabled": True, "stale_minutes": 60}
        self.key = config.save(self.repo, "a", self.mapping)

    def test_scoped_persistence_permissions_and_purge(self):
        source = history.get_source(self.repo, "a", self.key["source_id"])
        self.assertEqual(self.repo.path.stat().st_mode & 0o777, 0o600)
        self.assertEqual(history.collection_configs(self.repo), [])
        with self.repo.transaction() as db:
            self.assertEqual(db.execute("PRAGMA secure_delete").fetchone()[0], 1)
            self.assertEqual(db.execute("PRAGMA temp_store").fetchone()[0], 2)
        now = time()
        hour = int(now // 3600) * 3600
        row = (hour, now, now, 0, "h", "recorder")
        self.assertEqual(history.store_backfill(self.repo, "a", source, [row]), 1)
        self.assertEqual(history.store_backfill(self.repo, "a", source, [row]), 0)
        self.assertEqual(history.history_rows(Repository(self.repo.path), "a", source)["rows"][0]["value"], 0)
        with self.assertRaisesRegex(DiaryError, "not_found"):
            history.get_source(self.repo, "b", self.key["source_id"])
        with self.assertRaisesRegex(DiaryError, "history_source_changed"):
            history.store_backfill(self.repo, "b", source, [row])
        with self.assertRaisesRegex(DiaryError, "not_found"):
            history.clear(self.repo, "b", self.key["source_id"])
        self.assertEqual(history.clear(self.repo, "a", self.key["source_id"]), {"deleted": 1})
        with self.assertRaisesRegex(DiaryError, "history_source_changed"):
            history.store_backfill(self.repo, "a", source, [row])

    def test_live_upsert_and_opt_out_discard_pending_rows(self):
        config.save(self.repo, "a", self.mapping | self.key | {"collect": True})
        source, = history.collection_configs(self.repo)
        now = time()
        hour = int(now // 3600) * 3600
        first = (hour, now, now, 1, "h", "live")
        last = (hour, now + .01, now + .01, 2, "h", "live")
        history.store_live(self.repo, [(source, [first, last])])
        older = (hour, now, now, 4, "h", "recorder")
        self.assertEqual(history.store_backfill(self.repo, "a", source, [older]), 0)
        self.assertEqual(history.history_rows(self.repo, "a", source)["rows"][0]["value"], 2)
        config.save(self.repo, "a", self.mapping | self.key)
        late = (hour, now + .02, now + .02, 3, "h", "live")
        history.store_live(self.repo, [(source, [late])])
        self.assertEqual(history.history_rows(self.repo, "a", source)["rows"][0]["value"], 2)
        config.save(self.repo, "a", self.mapping | self.key | {"category": "New category", "collect": True})
        current, = history.collection_configs(self.repo)
        self.assertNotEqual(current["revision"], source["revision"])
        self.assertEqual(history.history_rows(self.repo, "a", current)["rows"][0]["category"], "Synthetic")
        config.remove(self.repo, "a", self.key["source_id"])
        with self.repo.transaction() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM source_observations").fetchone()[0], 0)
