#!/usr/bin/env python3
import csv
import json
import math
import os
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
METADATA_PATH = ROOT / "src/data/datasets.json"
RAW_PATH = ROOT / "data/raw/world-bank-gdp-growth.json"
CSV_PATH = ROOT / "public/data/world-bank-gdp-growth.csv"
INDICATOR = "NY.GDP.MKTP.KD.ZG"
COUNTRIES = ("TWN", "CHN")
FIELDS = ("country", "year", "value", "unit")


def fetch_country(country, indicator=INDICATOR):
    query = urlencode({"format": "json", "per_page": 1000})
    url = f"https://api.worldbank.org/v2/country/{country}/indicator/{indicator}?{query}"
    request = Request(url, headers={"User-Agent": "Cross-Strait-Observatory/1.0", "Accept": "application/json"})
    with urlopen(request, timeout=30) as response:
        payload = json.load(response)
    if not isinstance(payload, list) or len(payload) != 2 or not isinstance(payload[1], list):
        raise ValueError(f"World Bank returned an unexpected response for {country}")
    return payload


def parse_observations(country, payload):
    if not isinstance(payload, list) or len(payload) != 2 or not isinstance(payload[1], list):
        raise ValueError(f"Invalid World Bank response for {country}")
    rows = []
    seen_years = set()
    for item in payload[1]:
        if not isinstance(item, dict):
            raise ValueError(f"Invalid World Bank observation for {country}")
        year_value = item.get("date")
        raw_value = item.get("value")
        if raw_value is None:
            continue
        try:
            year = int(year_value)
            value = float(raw_value)
        except (TypeError, ValueError) as error:
            raise ValueError(f"Malformed World Bank observation for {country}") from error
        if not 1800 <= year <= 2200 or not math.isfinite(value):
            raise ValueError(f"Invalid World Bank observation for {country} in {year_value}")
        if year in seen_years:
            raise ValueError(f"Duplicate World Bank observation for {country} in {year}")
        seen_years.add(year)
        rows.append({"country": country, "year": year, "value": value, "unit": "Percent"})
    return rows


def atomic_write(path, writer):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", newline="", dir=path.parent, delete=False) as temporary:
        temp_path = Path(temporary.name)
        writer(temporary)
    os.replace(temp_path, path)


def main():
    raw_payloads = {}
    observations = []
    for country in COUNTRIES:
        payload = fetch_country(country)
        raw_payloads[country] = payload
        observations.extend(parse_observations(country, payload))

    observations.sort(key=lambda row: (row["country"], row["year"]))
    atomic_write(RAW_PATH, lambda file: json.dump(raw_payloads, file, ensure_ascii=False, indent=2))

    def write_csv(file):
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        for row in observations:
            writer.writerow({**row, "value": format(row["value"], ".15g")})

    atomic_write(CSV_PATH, write_csv)
    metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
    today = datetime.now(timezone.utc).date().isoformat()
    for dataset in metadata:
        if dataset.get("id") == "world-bank-gdp-growth":
            dataset["lastChecked"] = today
            dataset["lastSuccessfulUpdate"] = today
    atomic_write(METADATA_PATH, lambda file: json.dump(metadata, file, ensure_ascii=False, indent=2) or file.write("\n"))
    print(f"Updated {len(observations)} observations for {', '.join(COUNTRIES)}.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, URLError, json.JSONDecodeError, ValueError) as error:
        print(f"World Bank update failed: {error}", file=sys.stderr)
        sys.exit(1)
