"""Synthetic long and wide observation imports with version-safe rollback."""

import base64
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights.importers import batches, observations
from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository


def csv_input(text, **rules):
    return {"file": base64.b64encode(text.encode()).decode(),
            "rules": {"target": "observations", **rules}}


class ObservationImportTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.repo = Repository(Path(directory.name) / "diary.sqlite3")
        self.repo.initialize()

    def preview(self, msg, user="a"):
        return batches.preview(self.repo, user, msg, "Europe/Amsterdam")

    def commit(self, msg, preview, decisions=None, user="a"):
        return batches.commit(self.repo, user, msg | {"token": preview["token"], "decisions": decisions or {}},
                              "Europe/Amsterdam")

    def recent(self, user="a"):
        return observations.list_recent(self.repo, user, {}, "UTC")["rows"]

    def rollback(self, batch, user="a"):
        return batches.rollback(self.repo, user, {"batch_id": batch["batch_id"]}, "UTC")

    def test_long_preview_commit_duplicate_and_owner_scoped_rollback(self):
        msg = csv_input(
            "Synthetische bron\nTijdstip;Meetcategorie;Waarde;Eenheid;Bron;Kwaliteit\n"
            "2025-01-05T10:00+01:00;Druk;0;hPa;Teststation;gemeten\n"
            "2025-01-05T11:00+01:00;Druk;;hPa;Teststation;onbekend\n"
            "2025-01-05T12:00+01:00;Druk;2,5;hPa;Teststation;gemeten\n"
            "2025-01-05T13:00+01:00;Druk;NaN;hPa;Teststation;ongeldig\n",
            decimal=",",
        )
        inspected = batches.inspect(self.repo, "a", msg, "UTC")
        self.assertEqual((inspected["delimiter"], inspected["header"]), (";", 2))
        msg["rules"]["mapping"] = inspected["mapping"]
        preview = self.preview(msg)
        self.assertEqual(preview["counts"], {"new": 3, "invalid": 1})
        self.assertEqual(self.recent(), [])
        batch = self.commit(msg, preview)
        self.assertEqual(batch["created"], 3)
        self.assertEqual(self.commit(msg, preview), batch)
        self.assertEqual({row["value"] for row in self.recent()}, {0, None, 2.5})
        self.assertEqual(self.preview(msg)["counts"], {"duplicate": 3, "invalid": 1})
        self.assertEqual(self.preview(msg, "b")["counts"]["new"], 3)
        self.assertEqual(self.recent("b"), [])
        with self.assertRaisesRegex(DiaryError, "not_found"):
            self.rollback(batch, "b")
        self.assertEqual(self.rollback(batch)["undone"], 3)
        self.assertEqual(self.recent(), [])
        with self.repo.transaction() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM episodes").fetchone()[0], 0)

    def test_wide_individual_actions_conflict_update_and_atomic_undo(self):
        rules = {
            "layout": "wide", "mapping": {"start": 0},
            "wide_columns": [{"column": 1, "metric": "Temp", "unit": "°C"},
                             {"column": 2, "metric": "Druk", "unit": "hPa"}],
            "observation_defaults": {"source": "synthetisch"},
        }
        original = csv_input("timestamp,temp,press\n2025-10-25T02:25+02:00,7,1001\n", **rules)
        orig = self.commit(original, self.preview(original))
        changed = csv_input("timestamp,temp,press\n2025-10-25T00:25Z,9,1001\n"
                            "2025-10-25T01:25Z,1e1,1002\n", **rules)
        preview = self.preview(changed)
        self.assertEqual(preview["counts"], {"conflict": 1, "duplicate": 1, "new": 2})
        self.assertEqual(preview["rows"][0]["previous_observation"]["value"], 7)
        self.assertNotIn("profile_id", preview["rows"][0]["previous_observation"])
        result = self.commit(changed, preview, {"2:1": "update", "3:2": "skip"})
        self.assertEqual((result["updated"], result["created"]), (1, 1))
        self.assertEqual(len(self.rollback(orig)["conflicts"]), 1)
        self.assertEqual({row["value"] for row in self.recent()}, {9, 1001, 10})
        self.assertEqual(self.rollback(result)["undone"], 2)
        self.assertEqual({row["value"] for row in self.recent()}, {7, 1001})

    def test_wide_validation_invalid_date_and_mapping_reuse(self):
        msg = csv_input(
            "date;clock;one;two\n2025-10-26;02:10;0;??\n",
            layout="wide", mapping={"start": 0, "start_time": 1},
            observation_defaults={"source": "synthetic"},
            wide_columns=[{"column": 2, "metric": "one", "unit": "x"},
                          {"column": 3, "metric": "two", "unit": "y"}],
        )
        self.assertEqual(self.preview(msg)["counts"], {"invalid": 2})
        msg["rules"]["dst"] = "later"
        self.assertEqual(self.preview(msg)["counts"], {"new": 1, "invalid": 1})
        fixed = msg | {"corrections": {"2": {"3": "8"}}}
        preview = self.preview(fixed)
        self.assertEqual(preview["counts"], {"new": 2})
        batches.save_mapping(self.repo, "a", msg | {"name": "Wide"}, "UTC")
        self.assertEqual(batches.inspect(self.repo, "a", msg, "UTC")["saved"], ["Wide"])
        self.assertEqual(batches.inspect(self.repo, "b", msg, "UTC")["saved"], [])
        self.assertEqual(batches.read_mapping(self.repo, "a", {"name": "Wide"}, "UTC")["rules"]["layout"], "wide")
        bad = msg | {"rules": msg["rules"] | {"wide_columns": [{"column": -1, "metric": "T", "unit": "C"}]}}
        with self.assertRaisesRegex(DiaryError, "measurement_wide_columns"):
            self.preview(bad)
