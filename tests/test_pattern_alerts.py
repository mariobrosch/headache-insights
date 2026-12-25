"""Opt-in consent, quiet hours, coverage and private alerts."""

from datetime import datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights import pattern_alerts as alerts
from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.patterns import result, DAY
from custom_components.headache_insights.repository import Repository
from custom_components.headache_insights.sources import config, history


class PatternAlertTests(unittest.TestCase):
    def test_direction_threshold_and_insufficient_halves(self):
        positive = result(24, 24, [[8] * 12, [10] * 12], [[2] * 24, [2] * 24])
        self.assertEqual(alerts.condition(positive, 7), ("higher", 6))
        self.assertIsNone(alerts.condition(positive, 6))
        self.assertIsNone(alerts.condition(positive, None))
        opposite = result(24, 24, [[8] * 12, [1] * 12], [[2] * 24, [2] * 24])
        self.assertIsNone(alerts.condition(opposite, 9))
        insufficient = result(25, 25, [[8] * 24, [8]], [[2] * 48, [2] * 2])
        self.assertIsNone(alerts.condition(insufficient, 9))
        negative = result(24, 24, [[1] * 12, [2] * 12], [[8] * 24, [8] * 24])
        self.assertEqual(alerts.condition(negative, 1), ("lower", 4.5))

    def test_quiet_hours_and_atomic_claim(self):
        settings = {"quiet_from": 1320, "quiet_until": 420}
        self.assertTrue(alerts.quiet(settings, datetime(2026, 1, 1, 23)))
        self.assertTrue(alerts.quiet(settings, datetime(2026, 1, 1, 6)))
        self.assertFalse(alerts.quiet(settings, datetime(2026, 1, 1, 7)))
        self.assertFalse(alerts.quiet({"quiet_from": 0, "quiet_until": 0}, datetime(2026, 1, 1)))
        with TemporaryDirectory() as directory:
            repository = Repository(Path(directory) / "diary.sqlite3")
            repository.initialize()
            self.assertFalse(alerts.load(repository, "a", "UTC")["enabled"])
            source_ref = config.save(repository, "a", {
                "entity_id": "sensor.synthetic", "attribute": "", "category": "Synthetic",
                "unit": "hPa", "stale_minutes": 60, "enabled": True,
            })
            request = settings | source_ref | {"enabled": True, "zone": "UTC"}
            alerts.save(repository, "a", request)
            self.assertFalse(alerts.load(repository, "b", "UTC")["enabled"])
            with self.assertRaisesRegex(DiaryError, "not_found"):
                alerts.save(repository, "b", request)
            saved = alerts.load(repository, "a", "UTC")
            source = history.get_source(repository, "a", source_ref["source_id"])
            now = datetime.now(timezone.utc).timestamp()
            self.assertTrue(alerts.claim(repository, "a", saved, source, now))
            self.assertFalse(alerts.claim(repository, "a", saved, source, now + 60))
            alerts.save(repository, "a", request | {"enabled": False})
            self.assertFalse(alerts.claim(repository, "a", saved, source, now + DAY))
            alerts.save(repository, "a", request)
            saved = alerts.load(repository, "a", "UTC")
            self.assertFalse(alerts.claim(repository, "a", saved, source, now + DAY - 1))
            self.assertTrue(alerts.claim(repository, "a", saved, source, now + DAY))
            config.remove(repository, "a", source["id"])
            self.assertFalse(alerts.load(repository, "a", "UTC")["enabled"])
