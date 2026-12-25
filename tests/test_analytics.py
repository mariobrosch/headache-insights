"""Calendar windows and profile-scoped dashboard analysis."""

from datetime import date, datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zoneinfo import ZoneInfo

from custom_components.headache_insights.analytics import difference, midnight, windows
from custom_components.headache_insights.repository import Repository


class AnalyticsTests(unittest.TestCase):
    def test_calendar_windows_across_leap_day_and_future(self):
        months, periods = windows(date(2024, 2, 29), date(2024, 3, 10), date(2024, 3, 2))
        current, previous, last_year = periods
        self.assertEqual(len(months), 12)
        self.assertEqual(months[0].start, date(2023, 4, 1))
        self.assertEqual(months[-1].end, date(2024, 3, 3))
        self.assertTrue(months[-1].partial)
        self.assertTrue(current.partial)
        self.assertEqual(previous.end, current.start)
        self.assertEqual(last_year.start, date(2023, 2, 28))
        self.assertTrue(all(window.end - window.start == current.end - current.start for window in periods))
        self.assertEqual(windows(date(2024, 4, 1), date(2024, 5, 1), date(2024, 3, 2)), ([], []))

    def test_delta_preserves_zero_and_unobserved(self):
        current = {"records": 1, "starts": 1}
        self.assertIsNone(difference(current, {"records": 0, "starts": 0}))
        self.assertEqual(difference(current, {"records": 1, "starts": 0}), {"starts": 1, "percent": None})
        self.assertEqual(difference(current, {"records": 2, "starts": 2}), {"starts": -1, "percent": -50})

    def test_repository_comparison_across_dst_with_filter_and_overlap(self):
        zone = ZoneInfo("Europe/Amsterdam")
        now = datetime(2026, 5, 1, tzinfo=timezone.utc)
        first, end = date(2025, 3, 30), date(2025, 4, 1)
        with TemporaryDirectory() as directory:
            repository = Repository(Path(directory) / "diary.sqlite3")
            repository.initialize()

            def add(user, start, end=None, pain=None, category="test"):
                episode = {"start": start, "category": category, "pain": pain, "status": "unknown"}
                if end:
                    episode.update(end=end, status="closed")
                repository.mutate(user, "add", {"episode": episode, "allow_overlap": True}, zone.key, now)

            add("a", "2025-03-29T23:00", "2025-03-30T04:00")
            add("a", "2025-03-30T03:30", "2025-03-30T05:30", 0)
            add("a", "2025-03-31T12:00")
            add("a", "2025-02-01T10:00")
            add("a", "2025-03-31T10:00", category="other")
            add("b", "2025-03-31T09:00")
            result = repository.dashboard("a", midnight(first, zone), midnight(end, zone),
                                          zone, 1, None, "test", (first, end))
            analysis = result["analysis"]
            selected, previous, year = analysis["periods"]
            self.assertEqual((selected["starts"], selected["days"], selected["pain_mean"], selected["pain_n"]), (2, 2, 0, 1))
            self.assertEqual(selected["duration_unique"], 4.5 * 3600)
            self.assertEqual(previous["starts"], 1)
            self.assertEqual(year["records"], 0)
            self.assertEqual(analysis["changes"], [{"starts": 1, "percent": 100}, None])
            self.assertEqual(analysis["months"][-2]["starts"], 1)
            self.assertEqual(analysis["months"][-1]["starts"], 3)
            self.assertEqual(len(result["episodes"]), 1)
