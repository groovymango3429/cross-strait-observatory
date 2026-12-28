#!/usr/bin/env python3
import csv
import json
import math
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
METADATA_PATH = ROOT / "src/data/datasets.json"
EXPECTED_COLUMNS = ["country", "year", "value", "unit"]
REQUIRED_FIELDS = [
    "id",
    "title",
    "description",
    "sourceOrganization",
    "sourceUrl",
    "license",
    "geography",
    "frequency",
    "units",
    "dateRange",
    "lastChecked",
    "lastSuccessfulUpdate",
    "updateFrequency",
    "methodology",
    "limitations",
    "file",
]


def validate_metadata(datasets):
    identifiers = set()
    for index, dataset in enumerate(datasets):
        prefix = f"dataset {index + 1}"
        if not isinstance(dataset, dict):
            raise ValueError(f"{prefix} must be an object")
        missing = [field for field in REQUIRED_FIELDS if field not in dataset]
        if missing:
            raise ValueError(f"{prefix} is missing required fields: {', '.join(missing)}")
        identifier = dataset["id"]
        if not isinstance(identifier, str) or not identifier.strip():
            raise ValueError(f"{prefix} has an invalid ID")
        if identifier in identifiers:
            raise ValueError(f"duplicate dataset ID: {identifier}")
        identifiers.add(identifier)
        for field in ("title", "description", "sourceOrganization", "license", "frequency", "units", "dateRange", "updateFrequency", "methodology", "file"):
            if not isinstance(dataset[field], str) or not dataset[field].strip():
                raise ValueError(f"{identifier} has an empty or invalid {field}")
        if not dataset["sourceUrl"].startswith("https://"):
            raise ValueError(f"{identifier} sourceUrl must use HTTPS")
        if not isinstance(dataset["geography"], list) or not dataset["geography"]:
            raise ValueError(f"{identifier} geography must be a non-empty list")
        if not isinstance(dataset["limitations"], list):
            raise ValueError(f"{identifier} limitations must be a list")
        for field in ("lastChecked", "lastSuccessfulUpdate"):
            value = dataset[field]
            if value is not None:
                try:
                    date.fromisoformat(value)
                except (TypeError, ValueError) as error:
                    raise ValueError(f"{identifier} has an invalid {field} date") from error


def validate_csv(path):
    seen = set()
    with path.open(newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        if reader.fieldnames != EXPECTED_COLUMNS:
            raise ValueError(f"{path} must have columns: {', '.join(EXPECTED_COLUMNS)}")
        for line_number, row in enumerate(reader, start=2):
            if None in row or any(value is None for value in row.values()):
                raise ValueError(f"{path}:{line_number} has a malformed row")
            country = row["country"].strip()
            unit = row["unit"].strip()
            if not country or not unit:
                raise ValueError(f"{path}:{line_number} has an empty country or unit")
            try:
                year = int(row["year"])
                value = float(row["value"])
            except ValueError as error:
                raise ValueError(f"{path}:{line_number} has a malformed numerical value") from error
            if not 1800 <= year <= 2200 or not math.isfinite(value):
                raise ValueError(f"{path}:{line_number} has an invalid year or non-finite value")
            key = (country, year)
            if key in seen:
                raise ValueError(f"{path}:{line_number} duplicates {country} {year}")
            seen.add(key)


def validate_all(root=ROOT):
    metadata_path = root / "src/data/datasets.json"
    datasets = json.loads(metadata_path.read_text(encoding="utf-8"))
    if not isinstance(datasets, list) or not datasets:
        raise ValueError("dataset metadata must be a non-empty list")
    validate_metadata(datasets)
    for dataset in datasets:
        relative = dataset["file"].lstrip("/")
        if ".." in Path(relative).parts:
            raise ValueError(f"{dataset['id']} file path escapes the site root")
        csv_path = root / "public" / relative
        if not csv_path.is_file():
            raise ValueError(f"{dataset['id']} data file does not exist: {csv_path}")
        validate_csv(csv_path)


if __name__ == "__main__":
    try:
        validate_all()
    except (OSError, json.JSONDecodeError, ValueError) as error:
        print(f"Dataset validation failed: {error}", file=sys.stderr)
        sys.exit(1)
    print("Dataset metadata and CSV files are valid.")
