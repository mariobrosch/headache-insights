"""Completed calendar reports, ownership and corrections."""

from datetime import date, datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zoneinfo import ZoneInfo

from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository
from custom_components.headache_insights.websocket import read_monthly_report


class MonthlyReportTests(unittest.TestCase):
    def test_summaries_and_groups_follow_owner_and_corrections(self):
        with TemporaryDirectory() as directory:
            repo = Repository(Path(directory) / "diary.sqlite3")
            repo.initialize()
            zone = ZoneInfo("Europe/Amsterdam")
            month = date(2025, 3, 1)
            now = datetime(2026, 1, 1, tzinfo=timezone.utc)

            def add(user, start, end=None, **details):
                item = {"start": start, "status": "closed" if end else "unknown", **details}
                if end:
                    item["end"] = end
                return repo.mutate(user, "add", {"episode": item, "allow_overlap": True}, zone.key, now)

            add("a", "2025-02-28T22:00", "2025-03-01T04:00", pain=8, category="Earlier")
            edited = add("a", "2025-03-01T02:00", "2025-03-01T06:00", pain=0,
                         factors="Light, light\nNoise", category="Own type")
            add("a", "2025-03-03T02:00", factors="light", category="own type")
            add("a", "2024-03-05T02:00")
            add("b", "2025-03-03T02:00", pain=10, category="Other account")

            first = repo.monthly_report("a", month, zone)
            selected, previous, year = first["periods"]
            self.assertEqual((selected["starts"], selected["days"], selected["pain_n"], selected["pain_mean"]),
                             (2, 2, 1, 0))
            self.assertEqual(selected["duration_unique"], 6 * 3600)
            self.assertEqual(selected["duration_gross"], 8 * 3600)
            self.assertEqual((previous["month"], year["month"]), ("2025-02", "2024-03"))
            self.assertEqual(first["changes"], [{"starts": 1, "percent": 100}, {"starts": 1, "percent": 100}])
            self.assertEqual(first["groups"]["factors"]["items"],
                             [{"label": "light", "count": 2}, {"label": "Noise", "count": 1}])
            self.assertEqual(first["groups"]["category"]["items"][0]["count"], 2)
            self.assertEqual(repo.monthly_report("b", month, zone)["periods"][0]["starts"], 1)
            repo.mutate("a", "delete", {"episode_id": edited["id"], "version": edited["version"]}, zone.key, now)
            amended = repo.monthly_report("a", month, zone)
            self.assertEqual(amended["periods"][0]["starts"], 1)
            self.assertIsNone(amended["periods"][0]["pain_mean"])
            self.assertEqual(repo.monthly_report("c", month, zone)["changes"], [None, None])

    def test_default_and_invalid_months(self):
        with TemporaryDirectory() as directory:
            repo = Repository(Path(directory) / "diary.sqlite3")
            repo.initialize()
            default = read_monthly_report(repo, "a", {}, "UTC")
            current = datetime.now(timezone.utc).strftime("%Y-%m")
            self.assertLess(default["month"], current)
            self.assertEqual(default["periods"][0]["records"], 0)
            for month in (current, "2024-13", "1899-12"):
                with self.assertRaisesRegex(DiaryError, "invalid_report_month"):
                    read_monthly_report(repo, "a", {"month": month}, "UTC")
