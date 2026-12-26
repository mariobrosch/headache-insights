"""Synthetic owner-only CSV exports and round trips through the import wizard."""

import base64
import csv
import io
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights.diary_csv import HEADERS, PRESET, export_page
from custom_components.headache_insights.importers import batches
from custom_components.headache_insights.importers.csv_rows import MAX_BYTES, MAX_ROWS
from custom_components.headache_insights.repository import Repository


class ExportTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.repo = Repository(Path(directory.name) / "diary.sqlite3")
        self.repo.initialize()

    def add(self, user, start, **fields):
        self.repo.mutate(user, "add", {"episode": {
            "start": start, "status": "closed" if fields.get("end") else "unknown", **fields,
        }}, "Europe/Amsterdam")

    def test_roundtrip_guards_formula_and_keeps_source_times(self):
        self.add(
            "a", "2025-10-26T02:25:00.123456+02:00", end="2025-10-26T02:25+01:00",
            pain=0, category="- synthetisch", notes="'=2+2, tekst\n" + "é" * 3985,
            symptoms='@dummy, "test"', factors="=NA()",
            medication_events=[
                {"name": "Synthetic A", "dose": "1", "unit": "test", "time": "2025-10-26T02:25:00+02:00"},
                {"name": "Synthetic A", "dose": "2", "unit": "test", "time": "2025-10-26T02:25:00+01:00"},
            ],
        )
        self.add("a", "2025-10-28T09:00", pain=1e-20)
        self.add("b", "2025-10-27T09:00", notes="andere eigenaar")
        page = export_page(self.repo, "a", None, MAX_BYTES, MAX_ROWS)
        self.assertEqual(page["count"], 2)
        self.assertNotIn("andere eigenaar", page["csv"])
        row = next(row for row in csv.DictReader(io.StringIO(page["csv"], newline=""))
                   if row["category"])
        self.assertEqual(row["category"], "'- synthetisch")
        self.assertTrue(row["notes"].startswith("''=2+2"))
        self.assertEqual(row["factors"], "'=NA()")
        self.assertEqual(row["start"], "2025-10-26T02:25:00.123456+02:00")
        self.assertEqual(row["end"], "2025-10-26T02:25:00+01:00")
        payload = {"file": base64.b64encode(page["csv"].encode()).decode(), "rules": {}}
        inspection = batches.inspect(self.repo, "c", payload, "UTC")
        self.assertEqual(inspection["preset"], PRESET)
        payload["rules"]["mapping"] = inspection["mapping"]
        preview = batches.preview(self.repo, "c", payload, "UTC")
        self.assertEqual(preview["counts"], {"new": 2})
        records = [row["record"] for row in preview["rows"]]
        self.assertEqual({row["pain"] for row in records}, {0, 1e-20})
        record = next(row for row in records if row["category"])
        self.assertEqual(record["timezone"], "Europe/Amsterdam")
        self.assertEqual((record["offset_minutes"], record["end_offset_minutes"]), (120, 60))
        self.assertEqual(record["pain"], 0)
        self.assertEqual(record["category"], "- synthetisch")
        self.assertEqual(record["notes"], row["notes"][1:])
        self.assertEqual(record["symptoms"], '@dummy, "test"')
        self.assertEqual(record["factors"], "=NA()")
        self.assertEqual([entry["time"] for entry in record["medication_events"]],
                         ["2025-10-26T02:25:00+02:00", "2025-10-26T02:25:00+01:00"])
        result = batches.commit(self.repo, "c", payload | {"token": preview["token"]}, "UTC")
        self.assertEqual(result["created"], 2)
        self.assertEqual(batches.preview(self.repo, "c", payload, "UTC")["counts"], {"duplicate": 2})

    def test_paged_export_empty_and_active(self):
        for day in (10, 11, 12):
            self.add("a", f"2025-01-{day}T08:00", notes="x" * 300, pain=None)
        self.repo.mutate("a", "start", {}, "Europe/Amsterdam")
        cursor = None
        seen = {}
        while True:
            page = export_page(self.repo, "a", cursor, 650, 2)
            self.assertLessEqual(len(page["csv"].encode()), 650)
            self.assertIn(page["count"], (1, 2))
            for row in csv.DictReader(io.StringIO(page["csv"])):
                self.assertNotIn(row["record_id"], seen)
                seen[row["record_id"]] = row
            cursor = page["cursor"]
            if not cursor:
                break
        self.assertEqual(len(seen), 4)
        self.assertEqual(sum(row["status"] == "active" for row in seen.values()), 1)
        self.assertTrue(all(not row["end"] and not row["pain"] for row in seen.values()))
        complete = export_page(self.repo, "a", None, MAX_BYTES, MAX_ROWS)
        msg = {"file": base64.b64encode(complete["csv"].encode()).decode(), "rules": {}}
        msg["rules"]["mapping"] = batches.inspect(self.repo, "b", msg, "UTC")["mapping"]
        result = batches.preview(self.repo, "b", msg, "UTC")
        self.assertEqual({row["record"]["status"] for row in result["rows"]}, {"unknown"})
        empty = export_page(self.repo, "b", None, MAX_BYTES, MAX_ROWS)
        self.assertEqual(list(csv.reader(io.StringIO(empty["csv"]))), [list(HEADERS)])
        with_row_limit = export_page(self.repo, "a", None, MAX_BYTES, 2)
        self.assertEqual(with_row_limit["count"], 2)
        self.assertIsNotNone(with_row_limit["cursor"])
