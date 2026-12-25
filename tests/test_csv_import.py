"""Synthetic file, conflict resolution, persistence and rollback tests."""

import base64
from datetime import datetime, timezone
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights.importers import batches
from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository


def input_csv(text, **rules):
    return {"file": base64.b64encode(text.encode(rules.get("encoding", "utf-8"))).decode(), "rules": rules}


class CsvImportTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.repo = Repository(Path(directory.name) / "diary.sqlite3")
        self.repo.initialize()
        self.user = "synthetic-a"
        self.zone = "Europe/Amsterdam"

    def run_import(self, action, msg, user=None):
        return getattr(batches, action)(self.repo, user or self.user, msg, self.zone)

    def commit(self, msg, preview, **decisions):
        return self.run_import("commit", msg | {"token": preview["token"], "decisions": decisions})

    def test_generic_mapping_partial_commit_and_retry(self):
        msg = input_csv(
            'synthetic preamble\nDatum;Klok;Pain;Memo;Memo\n'
            '28/02/2025;11:00;0;"tekst; met\nregeleinde";tweede\n'
            '30/02/2025;11:00;;ongeldig;\n'
            '01/03/2025;11:00;2,5;=2+2;los\n',
            date_format="dmy_slash", decimal=",", mapping={"start": 0, "start_time": 1, "pain": 2, "notes": 3},
        )
        detected = self.run_import("inspect", msg)
        self.assertEqual((detected["delimiter"], detected["header"]), (";", 2))
        self.assertEqual(detected["headers"][3:], ["Memo", "Memo"])
        preview = self.run_import("preview", msg)
        self.assertEqual(preview["counts"], {"new": 2, "invalid": 1})
        self.assertEqual(preview["rows"][0]["record"]["notes"], "tekst; met\nregeleinde")
        self.assertEqual(preview["rows"][0]["record"]["pain"], 0)
        self.assertEqual(preview["rows"][2]["record"]["notes"], "=2+2")
        self.assertEqual(preview["rows"][2]["record"]["pain"], 2.5)
        self.assertEqual(self.run_import("list_batches", {}), [])
        result = self.commit(msg, preview)
        self.assertEqual((result["created"], result["skipped"]), (2, 1))
        self.assertEqual(self.commit(msg, preview), result)
        fresh = self.run_import("preview", msg)
        self.assertEqual(fresh["counts"], {"duplicate": 2, "invalid": 1})
        self.assertEqual(self.commit(msg, fresh)["created"], 0)
        batch = {"batch_id": result["batch_id"]}
        with self.assertRaisesRegex(DiaryError, "not_found"):
            self.run_import("rollback", batch, "synthetic-b")
        self.assertEqual(self.run_import("rollback", batch)["undone"], 2)
        self.assertEqual(self.run_import("rollback", batch)["undone"], 0)
        self.assertEqual(self.run_import("preview", msg)["counts"]["new"], 2)

    def test_migraine_buddy_nl_and_en_presets(self):
        nl = input_csv(
            "Synthetische export\n#;Begonnen;Duur;Start UTC-offset;Eind UTC-offset;Aanvalstype;Pijnscore;Symptomen;Geohash\n"
            '7;26-10-25 02:15;03h 33m (begonnen in slaap);120;60;eigen label;0;"A|B|A";dummy\n',
            preset="migraine_buddy",
        )
        found = self.run_import("inspect", nl)
        self.assertEqual(found["date_format"], "dmy_dash_short")
        self.assertNotIn("record_id", found["mapping"])
        self.assertNotIn(8, found["mapping"].values())
        nl["rules"].update(mapping=found["mapping"], date_format=found["date_format"],
                           duration_unit="hours_minutes", tag_separator="|",
                           category_aliases={"eigen label": "eigen label bijgewerkt"})
        record = self.run_import("preview", nl)["rows"][0]["record"]
        self.assertEqual(datetime.fromtimestamp(record["start"], timezone.utc).isoformat(),
                         "2025-10-26T00:15:00+00:00")
        self.assertEqual(record["end"] - record["start"], 12780)
        self.assertEqual(record["offset_minutes"], 120)
        self.assertEqual(record["end_offset_minutes"], 60)
        self.assertEqual(record["symptoms"], "A, B")
        self.assertEqual(record["category"], "eigen label bijgewerkt")
        self.assertNotIn("dummy", str(record))
        en = input_csv(
            "Started,Duration,Attack Type,Pain Score,Notes\n"
            '02/21/2025 09:00,01h 15m (ended asleep),custom,0,"a,b"\n',
            preset="migraine_buddy",
        )
        found = self.run_import("inspect", en)
        en["rules"].update(mapping=found["mapping"], date_format=found["date_format"],
                           duration_unit="hours_minutes")
        self.assertEqual(self.run_import("preview", en)["counts"], {"new": 1})

    def test_migraine_buddy_dutch_export_columns_and_sleep_suffix(self):
        msg = input_csv(
            'Synthetische export\n\n'
            '#,Begonnen,Duur,Start UTC-offset (min),Einde UTC-offset (min),Geohash,'
            'Aanvalstypen,Aanval locatie,Pijnniveau,Beïnvloede activiteiten,Potentiële triggers,'
            'Symptomen,Meest hinderlijke symptoom,Voorgevoelige Symptomen,Pijnposities,'
            'Nuttige medicatie,Onzekere medicatie,Nuttige niet-medicamenteuze verlichtingsmethoden,Notities\n'
            '1,12-11-25 01:00,"02h 15m, (begonnen en geëindigd in slaap)",60,60,dummy,'
            'Synthetisch,Binnen,0,Lezen,Licht,A,A,B,Links,Vereenvoudigd,Onzeker,Rust,Test\n',
            preset="migraine_buddy",
        )
        inspected = self.run_import("inspect", msg)
        self.assertEqual(inspected["preset"], "migraine_buddy")
        self.assertNotIn(5, inspected["mapping"].values())
        msg["rules"].update(mapping=inspected["mapping"], date_format=inspected["date_format"],
                            duration_unit="hours_minutes", decimal=",")
        row, = self.run_import("preview", msg)["rows"]
        self.assertEqual(row["status"], "new")
        record = row["record"]
        self.assertEqual(record["category"], "Synthetisch")
        self.assertEqual(record["pain"], 0)
        self.assertEqual(record["end"] - record["start"], 135 * 60)
        self.assertEqual(record["location"], "Binnen, Links")
        self.assertEqual(record["medication"], "Vereenvoudigd, Onzeker")

    def test_migraine_buddy_repairs_older_browser_rules(self):
        msg = input_csv(
            'Synthetische export\n'
            '#,Begonnen,Duur,Start UTC-offset (min),Einde UTC-offset (min),Aanvalstypen,Pijnniveau\n'
            '1,12-11-25 01:00,"02h 15m, (begonnen en geëindigd in slaap)",60,60,Synthetisch,0\n',
            preset="generic", mapping={"start": 1, "duration": 2, "pain": 6},
            date_format="iso", duration_unit="minutes",
        )
        self.assertEqual(self.run_import("inspect", msg)["preset"], "migraine_buddy")
        preview = self.run_import("preview", msg)
        self.assertEqual(preview["counts"], {"new": 1})
        self.assertEqual(preview["rows"][0]["record"]["category"], "Synthetisch")
        self.assertEqual(self.commit(msg, preview)["created"], 1)

    def test_default_migraine_buddy_falls_back_to_generic_csv(self):
        msg = input_csv("Start,Notitie\n2025-01-05T10:00,synthetisch\n", preset="migraine_buddy")
        inspected = self.run_import("inspect", msg)
        self.assertEqual(inspected["preset"], "generic")
        self.assertEqual(inspected["date_format"], "iso")

    def test_offset_ambiguity_conflict_and_correction(self):
        msg = input_csv(
            "S;E;D;X\n2025-10-26T02:25;;;\n2025-02-01T10:00;2025-02-01T12:00;1:30;60\n",
            mapping={"start": 0, "end": 1, "duration": 2, "start_offset": 3}, duration_unit="hh:mm",
        )
        first = self.run_import("preview", msg)
        self.assertEqual([row["reason"] for row in first["rows"]],
                         ["ambiguous_local_time", "csv_duration_conflict"])
        msg["corrections"] = {"2": {"3": "+01:00"}, "3": {"2": "2:00"}}
        updated = self.run_import("preview", msg)
        self.assertEqual(updated["counts"], {"new": 2})
        self.assertEqual(updated["rows"][0]["record"]["status"], "unknown")
        with self.assertRaisesRegex(DiaryError, "csv_preview_changed"):
            self.commit(msg, first)

    def test_conflict_update_restore_and_preserve_unmapped_details(self):
        msg = input_csv("S,E,P,ID\n2025-01-05T10:00,2025-01-05T11:00,2,stable\n",
                        mapping={"start": 0, "end": 1, "pain": 2, "record_id": 3})
        self.commit(msg, self.run_import("preview", msg))
        changed = input_csv("P,S,ID,E\n7,2025-01-20T10:00,stable,2025-01-20T12:00\n",
                            mapping={"start": 1, "end": 3, "pain": 0, "record_id": 2})
        conflict = self.run_import("preview", changed)
        self.assertEqual(conflict["counts"], {"conflict": 1})
        self.assertIn("update", conflict["rows"][0]["choices"])
        result = self.commit(changed, conflict, **{"2": "update"})
        self.assertEqual(result["updated"], 1)
        self.assertEqual(self.run_import("rollback", {"batch_id": result["batch_id"]})["undone"], 1)
        duplicate = self.run_import("preview", msg)
        self.assertEqual(duplicate["counts"], {"duplicate": 1})
        restored = self.run_import("preview", changed)["rows"][0]["target"]
        self.assertEqual(restored["pain"], 2)
        self.assertEqual(restored["version"], 3)

    def test_manual_changes_block_atomic_undo_and_deletion_leaves_tombstone(self):
        msg = input_csv("S,P\n2025-01-05T10:00,0\n2025-01-06T10:00,1\n",
                        mapping={"start": 0, "pain": 1})
        result = self.commit(msg, self.run_import("preview", msg))
        repo = Repository(self.repo.path)
        repo.initialize()
        records = repo.dashboard(self.user, 0, 1e10, timezone.utc, 25, None, "")["episodes"]
        repo.mutate(self.user, "delete", {"episode_id": records[0]["id"], "version": 1}, self.zone)
        undo = self.run_import("rollback", {"batch_id": result["batch_id"]})
        self.assertEqual(undo, {"undone": 0, "conflicts": [records[0]["id"]]})
        self.assertEqual(self.run_import("preview", msg)["counts"], {"duplicate": 1, "removed": 1})

    def test_saved_mapping_scope_schema_and_encoding(self):
        msg = input_csv("S;Notitie\n2025-01-05T10:00;één\n", encoding="cp1252",
                        mapping={"start": 0, "notes": 1})
        self.run_import("save_mapping", msg | {"name": "Eigen"})
        result = self.run_import("read_mapping", {"name": "Eigen"})
        self.assertEqual(result["rules"]["encoding"], "cp1252")
        self.assertEqual(self.run_import("inspect", msg)["saved"], ["Eigen"])
        self.assertEqual(self.run_import("list_mappings", {}, "synthetic-b"), [])
        with self.assertRaisesRegex(DiaryError, "not_found"):
            self.run_import("read_mapping", {"name": "Eigen"}, "synthetic-b")
        changed = input_csv("S;Anders\n2025-01-05T10:00;test\n", **result["rules"])
        with self.assertRaisesRegex(DiaryError, "csv_headers_changed"):
            self.run_import("preview", changed)
        self.run_import("delete_mapping", {"name": "Eigen"})
        self.assertEqual(self.run_import("list_mappings", {}), [])

    def test_preview_detects_concurrent_changes(self):
        msg = input_csv("S\n2025-01-05T10:00\n", mapping={"start": 0})
        preview = self.run_import("preview", msg)
        self.repo.mutate(self.user, "add", {"episode": {"start": "2025-01-05T10:00",
                                                        "status": "unknown"}}, self.zone)
        with self.assertRaisesRegex(DiaryError, "csv_preview_changed"):
            self.commit(msg, preview)

    def test_migrates_existing_diary(self):
        key = self.repo.mutate(self.user, "add", {"episode": {
            "start": "2025-01-05T10:00", "status": "unknown",
        }}, self.zone)
        with sqlite3.connect(self.repo.path) as db:
            for table in ("import_records", "import_batches", "import_mappings", "pattern_alerts", "csv_observations", "source_observations", "source_configs"):
                db.execute(f"DROP TABLE {table}")
            db.execute("PRAGMA user_version=1")
        self.repo.initialize()
        records = self.repo.dashboard(self.user, 0, 1e10, timezone.utc, 25, None, "")["episodes"]
        self.assertEqual(records[0]["id"], key["id"])
        self.assertEqual(self.run_import("list_batches", {}), [])

    def test_malformed_and_oversized_rejected(self):
        malformed = input_csv('Start\n"unclosed\n', delimiter=",", mapping={"start": 0})
        with self.assertRaisesRegex(DiaryError, "csv_malformed"):
            self.run_import("preview", malformed)
        large = input_csv("x" * (193 * 1024), mapping={"start": 0})
        with self.assertRaisesRegex(DiaryError, "csv_size"):
            self.run_import("preview", large)
