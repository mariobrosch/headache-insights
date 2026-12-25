"""Exploratory analysis uses covered, independent, pre-onset windows."""

import base64
from datetime import datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from custom_components.headache_insights.importers import batches
from custom_components.headache_insights.models import DiaryError
from custom_components.headache_insights.repository import Repository
from custom_components.headache_insights.sources.history import csv_pattern_inputs, csv_pattern_series
from custom_components.headache_insights.patterns import calculate, DAY, HOUR, window_value


class PatternsTests(unittest.TestCase):
    def setUp(self):
        self.first = datetime(2024, 1, 1, tzinfo=timezone.utc).timestamp()

    def test_strictly_pre_onset_and_missing_hours(self):
        anchor = self.first + DAY + 600
        end = self.first + DAY
        points = {end - i * HOUR: 0 for i in range(1, 21)}
        points[end] = 100
        self.assertEqual(window_value(anchor, points), 0)
        del points[end - HOUR]
        self.assertIsNone(window_value(anchor, points))

    def test_small_sample_and_close_onsets(self):
        start = self.first + 2 * DAY
        records = [{"start": t, "end": None, "status": "unknown"} for t in (start, start + HOUR)]
        buckets = {t: 0 for t in range(int(start - DAY), int(start), HOUR)}
        outcome = calculate(records, buckets, self.first, self.first + 10 * DAY, timezone.utc)
        self.assertEqual((outcome["eligible"], outcome["covered"]), (1, 1))
        self.assertIsNone(outcome["comparison"])

    def test_matched_reference_samples_and_later_half(self):
        days = range(5, 365, 10)
        records = [{"start": self.first + d * DAY, "end": None, "status": "unknown"} for d in days]
        buckets = {t: 2 for t in range(int(self.first), int(self.first + 366 * DAY), HOUR)}
        for record in records:
            for t in range(int(record["start"] - DAY), int(record["start"]), HOUR):
                buckets[t] = 6
        outcome = calculate(records, buckets, self.first, self.first + 366 * DAY, timezone.utc)
        self.assertGreaterEqual(outcome["cases"], 20)
        self.assertGreaterEqual(outcome["references"], 40)
        self.assertEqual(outcome["comparison"]["difference"], 4)
        self.assertEqual([half["difference"] for half in outcome["halves"]], [4, 4])

    def test_imported_buckets_are_owner_scoped_and_split_by_unit(self):
        csv = (
            "timestamp,metric,value,unit,source\n"
            "2024-01-02T10:00Z,Druk,3,hPa,synthetisch\n"
            "2024-01-02T10:15Z,Druk,0,hPa,synthetisch\n"
            "2024-01-02T10:55Z,Druk,,hPa,synthetisch\n"
            "2024-01-02T11:00Z,Druk,10,Pa,synthetisch\n"
            "2024-01-02T12:00Z,Druk,7,hPa,tweede\n"
        )
        with TemporaryDirectory() as directory:
            repository = Repository(Path(directory) / "diary.sqlite3")
            repository.initialize()
            payload = {"file": base64.b64encode(csv.encode()).decode(),
                       "rules": {"target": "observations", "mapping": {
                           "start": 0, "metric": 1, "value": 2, "unit": 3, "source": 4,
                       }}}
            for user in ("a", "b"):
                preview = batches.preview(repository, user, payload, "UTC")
                batches.commit(repository, user, payload | {"token": preview["token"]}, "UTC")
            choices = csv_pattern_series(repository, "a")
            self.assertEqual(len(choices), 3)
            key = next(x["id"] for x in choices if x["source"] == "synthetisch" and x["unit"] == "hPa")
            _, _, buckets = csv_pattern_inputs(repository, "a", key, self.first, self.first + 3 * DAY)
            self.assertEqual(buckets, {self.first + DAY + 10 * HOUR: 0})
            with self.assertRaisesRegex(DiaryError, "not_found"):
                csv_pattern_inputs(repository, "b", key, self.first, self.first + 3 * DAY)
            self.assertTrue({item["id"] for item in csv_pattern_series(repository, "b")}.isdisjoint(
                item["id"] for item in choices
            ))
