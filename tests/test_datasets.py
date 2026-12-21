import csv
import json
import tempfile
import unittest
from pathlib import Path

from scripts.update_world_bank import parse_observations
from scripts.validate_datasets import validate_csv, validate_metadata, validate_all


class DatasetValidationTests(unittest.TestCase):
    def test_repository_dataset_is_valid(self):
        validate_all()

    def test_duplicate_dataset_ids_are_rejected(self):
        item = {
            "id": "same",
            "title": "Title",
            "description": "Description",
            "sourceOrganization": "Source",
            "sourceUrl": "https://example.org",
            "license": "License",
            "geography": ["Region"],
            "frequency": "Annual",
            "units": "Percent",
            "dateRange": "2020–2021",
            "lastChecked": None,
            "lastSuccessfulUpdate": None,
            "updateFrequency": "Monthly",
            "methodology": "Method",
            "limitations": [],
            "file": "/data/file.csv",
        }
        with self.assertRaisesRegex(ValueError, "duplicate dataset ID"):
            validate_metadata([item, item.copy()])

    def test_csv_rejects_non_numeric_values(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "data.csv"
            path.write_text("country,year,value,unit\nTWN,2024,unknown,Percent\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "malformed numerical value"):
                validate_csv(path)

    def test_null_observations_are_not_written_as_zero(self):
        payload = [
            {"page": 1, "pages": 1},
            [
                {"date": "2024", "value": None},
                {"date": "2023", "value": 2.4},
            ],
        ]
        self.assertEqual(
            parse_observations("TWN", payload),
            [{"country": "TWN", "year": 2023, "value": 2.4, "unit": "Percent"}],
        )

    def test_api_parser_rejects_duplicate_observations(self):
        payload = [
            {},
            [{"date": "2024", "value": 1.0}, {"date": "2024", "value": 1.1}],
        ]
        with self.assertRaisesRegex(ValueError, "Duplicate World Bank observation"):
            parse_observations("TWN", payload)


if __name__ == "__main__":
    unittest.main()
