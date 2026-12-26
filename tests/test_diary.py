"""Synthetic regression tests for storage, permissions and calendar metrics."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights.models import DiaryError, instant, local_zone
from custom_components.headache_insights.repository import Repository


class DiaryTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.path = Path(directory.name) / "diary.sqlite3"
        self.repo = Repository(self.path)
        self.repo.initialize()
        self.now = datetime(2026, 11, 1, tzinfo=timezone.utc)

    def test_scoped_persistence_and_versions(self):
        attack = self.repo.mutate("a", "start", {}, "UTC", self.now)
        fresh = Repository(self.path)
        fresh.initialize()
        self.assertEqual(self.path.stat().st_mode & 0o777, 0o600)
        self.assertEqual(fresh.dashboard("b", 0, self.now.timestamp() + 1, timezone.utc, 25, None, "")["active"], [])
        key = {"episode_id": attack["id"], "version": 1}
        for action in ("edit", "stop", "delete"):
            with self.assertRaisesRegex(DiaryError, "not_found"):
                fresh.mutate("b", action, key, "UTC", self.now)
        fresh.mutate("a", "stop", key, "UTC", self.now)
        with self.assertRaisesRegex(DiaryError, "version_conflict"):
            fresh.mutate("a", "delete", key, "UTC", self.now)
        fresh.mutate("b", "start", {}, "UTC", self.now)
        fresh.mutate("a", "clear", {}, "UTC", self.now)
        end = self.now.timestamp() + 1
        self.assertEqual(fresh.dashboard("a", 0, end, timezone.utc, 25, None, "")["episodes"], [])
        self.assertEqual(len(fresh.dashboard("b", 0, end, timezone.utc, 25, None, "")["active"]), 1)

    def test_concurrent_start(self):
        def start():
            try:
                self.repo.mutate("a", "start", {}, "UTC", self.now)
            except DiaryError as err:
                return str(err)
            return "created"

        with ThreadPoolExecutor(max_workers=2) as pool:
            self.assertCountEqual(pool.map(lambda _: start(), range(2)), ["created", "already_active"])

    def test_dst_overlap_and_zero_pain(self):
        zone = local_zone("Europe/Amsterdam")
        for value in ("2026-03-29T02:30", "2026-10-25T02:30"):
            with self.assertRaisesRegex(DiaryError, "ambiguous_local_time"):
                instant(value, zone)
        first = {"start": "2026-10-25T01:00+02:00", "end": "2026-10-25T03:00+01:00",
                 "status": "closed", "pain": 0}
        second = {"start": "2026-10-25T02:00+01:00", "end": "2026-10-25T04:00+01:00",
                  "status": "closed"}
        self.repo.mutate("a", "add", {"episode": first}, zone.key, self.now)
        with self.assertRaisesRegex(DiaryError, "overlap"):
            self.repo.mutate("a", "add", {"episode": second}, zone.key, self.now)
        self.repo.mutate("a", "add", {"episode": second, "allow_overlap": True}, zone.key, self.now)
        self.repo.mutate("a", "add", {"episode": {
            "start": "2026-10-25T21:00", "status": "unknown"
        }}, zone.key, self.now)
        begin = instant("2026-10-25T00:00", zone).timestamp()
        end = instant("2026-10-26T00:00", zone).timestamp()
        stats = self.repo.dashboard("a", begin, end, zone, 25, None, "")["stats"]
        self.assertEqual(stats["starts"], 3)
        self.assertEqual(stats["days"], 1)
        self.assertEqual(stats["duration_gross"], 5 * 3600)
        self.assertEqual(stats["duration_unique"], 4 * 3600)
        self.assertEqual(stats["unknown_duration"], 1)
        self.assertEqual(stats["pain_n"], 1)
        self.assertEqual(stats["pain_mean"], 0)

    def test_search_structured_medication_and_private_history(self):
        for day in (1, 2):
            self.repo.mutate("a", "add", {"episode": {
                "start": f"2025-01-0{day}T08:00Z", "status": "unknown",
                "notes": "After a long day", "symptoms": "lichtgevoelig", "location": "Slaap rechts",
                "medication_events": [{"name": "Testmiddel", "dose": "1", "unit": "test",
                                       "time": f"2025-01-0{day}T08:00Z"}],
            }}, "UTC", self.now)
        page = self.repo.search_diary("a", " TESTMIDDEL ", "", None, 1)
        self.assertEqual(page["total"], 2)
        self.assertTrue(page["more"])
        first = page["episodes"][0]
        self.assertEqual(page["snippets"][first["id"]]["field"], "medication")
        rest = self.repo.search_diary("a", "testmiddel", "medication", (first["start"], first["id"]), 1)
        self.assertLess(rest["episodes"][0]["start"], first["start"])
        self.assertFalse(rest["more"])
        for query, field in (("after", "notes"), ("Licht", "symptoms"), ("slaap rechts", "location")):
            self.assertEqual(self.repo.search_diary("a", query, field, None)["total"], 2)
        self.assertEqual(self.repo.search_diary("a", "testmiddel", "notes", None)["total"], 0)
        self.assertEqual(self.repo.search_diary("b", "testmiddel", "", None)["total"], 0)

    def test_calendar_max_pain_keeps_zero_and_unknown_separate(self):
        zone = local_zone("Europe/Amsterdam")
        for user, start, pain in (
            ("a", "2026-10-24T23:15+00:00", 4),
            ("a", "2026-10-25T18:00+01:00", 7.5),
            ("a", "2026-10-26T10:00+01:00", 0),
            ("a", "2026-10-27T10:00+01:00", None),
            ("b", "2026-10-25T12:00+01:00", 10),
        ):
            self.repo.mutate(user, "add", {"episode": {
                "start": start, "status": "unknown", "pain": pain,
            }}, zone.key, self.now)
        days = self.repo.calendar_days("a", datetime(2026, 10, 1).date(),
                                       datetime(2026, 11, 1).date(), zone, "")
        self.assertEqual(days, {
            "2026-10-25": {"count": 2, "max_pain": 7.5},
            "2026-10-26": {"count": 1, "max_pain": 0},
            "2026-10-27": {"count": 1, "max_pain": None},
        })

    def test_schema_refuses_future_version(self):
        with sqlite3.connect(self.path) as db:
            db.execute("PRAGMA user_version = 99")
        with self.assertRaisesRegex(DiaryError, "unsupported_storage_version"):
            self.repo.initialize()
