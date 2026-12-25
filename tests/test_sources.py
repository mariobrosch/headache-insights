"""Synthetic source storage, migration, and live reading edge cases."""

from datetime import datetime, timedelta, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import sqlite3
from types import SimpleNamespace
import unittest

from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository
from custom_components.headache_insights.sources import config
from custom_components.headache_insights.sources.value import number, reading


class SourceTests(unittest.TestCase):
    def test_numeric_zero_unknown_unit_and_stale(self):
        now = datetime.now(timezone.utc)
        state = SimpleNamespace(
            state="0", last_reported=now - timedelta(minutes=5),
            attributes={"unit_of_measurement": "hPa", "temperature": 0, "temperature_unit": "°C"},
        )
        self.assertEqual(reading(state, "", "hPa", 10, now)["value"], 0)
        self.assertEqual(reading(state, "temperature", "", 5, now)["unit"], "°C")
        result = reading(state, "temperature", "", 1, now)
        self.assertEqual((result["status"], result["value"]), ("stale", 0))
        result = reading(state, "temperature", "°F", 10, now)
        self.assertEqual((result["status"], result["value"]), ("unit_mismatch", None))
        self.assertEqual(reading(state, "not_present", "", 10, now)["status"], "missing")
        state.state = "unavailable"
        self.assertIsNone(reading(state, "temperature", "", 10, now)["value"])
        self.assertEqual(reading(state, "", "", 10, now)["status"], "unavailable")
        for raw in (False, None, "NaN", "inf", "unknown", {"value": 0}, 10**400):
            self.assertIsNone(number(raw))

    def test_migration_persistence_and_owner_scope(self):
        with TemporaryDirectory() as directory:
            path = Path(directory) / "diary.sqlite3"
            repo = Repository(path)
            repo.initialize()
            repo.mutate("a", "start", {}, "UTC")
            with sqlite3.connect(path) as db:
                db.execute("DROP TABLE pattern_alerts")
                db.execute("DROP TABLE csv_observations")
                db.execute("DROP TABLE source_observations")
                db.execute("DROP TABLE source_configs")
                db.execute("PRAGMA user_version=2")
            repo.initialize()
            source = {"entity_id": "sensor.synthetic", "attribute": "", "category": "Eigen meting",
                      "enabled": True, "unit": "", "stale_minutes": 60}
            result = config.save(repo, "a", source)
            self.assertEqual(config.list_configs(Repository(path), "a")[0]["id"], result["source_id"])
            self.assertEqual(config.list_configs(repo, "b"), [])
            with self.assertRaisesRegex(DiaryError, "not_found"):
                config.save(repo, "b", source | result)
            with self.assertRaisesRegex(DiaryError, "not_found"):
                config.remove(repo, "b", result["source_id"])
            with self.assertRaisesRegex(DiaryError, "source_duplicate"):
                config.save(repo, "a", source)
            config.save(repo, "a", source | result | {"enabled": False})
            self.assertFalse(config.list_configs(repo, "a")[0]["enabled"])
            config.remove(repo, "a", result["source_id"])
            self.assertEqual(config.list_configs(repo, "a"), [])
            self.assertEqual(len(repo.dashboard("a", 0, 1e10, timezone.utc, 25, None, "")["active"]), 1)
            config.save(repo, "a", source)
            repo.mutate("a", "clear", {}, "UTC")
            self.assertEqual(config.list_configs(repo, "a"), [])
