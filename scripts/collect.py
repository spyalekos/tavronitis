#!/usr/bin/env python3
"""15-minute weather data collector for Tavronitis Weather Station."""

from __future__ import annotations

import csv
import datetime as dt
import http.client
import io
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

CSV_URL = (
    "https://docs.google.com/spreadsheets/d/e/"
    "2PACX-1vRY1fAbkUurWjo8UC758G7hvw-0Dl9SEEEXZLDADJkW51VQQQMHEA6rx9rabnFE6ar3VZt3jJrnaGJe/"
    "pub?gid=1608326416&single=true&output=csv"
)

STATION_META = {
    "name": "Μετεωρολογικός Σταθμός Ταυρωνίτη",
    "subtitle": "Εσπερινό ΕΠΑΛ Πλατανιά",
    "source_csv_url": CSV_URL,
}

COMPASS_DEGREES: dict[str, float] = {
    # Greek 16-point compass
    "Β": 0.0,
    "ΒΒΑ": 22.5,
    "ΒΑ": 45.0,
    "ΑΒΑ": 67.5,
    "Α": 90.0,
    "ΑΝΑ": 112.5,
    "ΝΑ": 135.0,
    "ΝΝΑ": 157.5,
    "Ν": 180.0,
    "ΝΝΔ": 202.5,
    "ΝΔ": 225.0,
    "ΔΝΔ": 247.5,
    "Δ": 270.0,
    "ΔΒΔ": 292.5,
    "ΒΔ": 315.0,
    "ΒΒΔ": 337.5,
    # English 16-point compass fallback
    "N": 0.0,
    "NNE": 22.5,
    "NE": 45.0,
    "ENE": 67.5,
    "E": 90.0,
    "ESE": 112.5,
    "SE": 135.0,
    "SSE": 157.5,
    "S": 180.0,
    "SSW": 202.5,
    "SW": 225.0,
    "WSW": 247.5,
    "W": 270.0,
    "WNW": 292.5,
    "NW": 315.0,
    "NNW": 337.5,
}

METRIC_KEY_MAP = {
    "θερμοκρασία αέρα": "temp",
    "υγρασία αέρα": "hum",
    "ταχύτητα ανέμου": "ws",
    "διεύθυνση ανέμου": "wd",
    "ατμοσφαιρική πίεση": "pres",
    "βροχή ημέρας": "rday",
    "πρόσφατη ποσότητα βροχής 5-λέπτου": "r5m",
}

CORE_METRICS = ("temp", "hum", "ws", "pres")
RECORD_KEYS = ("t", "temp", "hum", "ws", "wd", "wdeg", "pres", "rday", "r5m")
INVALID_TEXT_TOKENS = {"", "-", "--", "---", "n/a", "na", "null", "none", "nan"}


def _last_sunday_utc(year: int, month: int) -> dt.datetime:
    """Return last Sunday of the given month at 01:00 UTC."""
    if month == 12:
        last_day = dt.date(year, 12, 31)
    else:
        last_day = dt.date(year, month + 1, 1) - dt.timedelta(days=1)
    # weekday(): Monday=0 .. Sunday=6
    offset_days = (last_day.weekday() + 1) % 7
    sunday = last_day - dt.timedelta(days=offset_days)
    return dt.datetime(sunday.year, sunday.month, sunday.day, 1, 0, 0, tzinfo=dt.timezone.utc)


def athens_tzinfo(ref_utc: dt.datetime | None = None) -> dt.tzinfo:
    """Return Europe/Athens tzinfo with pure-Python EU DST fallback for Windows."""
    try:
        return ZoneInfo("Europe/Athens")
    except ZoneInfoNotFoundError:
        now_utc = ref_utc or dt.datetime.now(dt.timezone.utc)
        if now_utc.tzinfo is None:
            now_utc = now_utc.replace(tzinfo=dt.timezone.utc)
        else:
            now_utc = now_utc.astimezone(dt.timezone.utc)
        start_dst = _last_sunday_utc(now_utc.year, 3)
        end_dst = _last_sunday_utc(now_utc.year, 10)
        hours = 3 if start_dst <= now_utc < end_dst else 2
        return dt.timezone(dt.timedelta(hours=hours))


def athens_tzinfo_for_local_naive(naive: dt.datetime) -> dt.tzinfo:
    """Return Athens tzinfo for a local naive datetime (handles EU DST)."""
    try:
        return ZoneInfo("Europe/Athens")
    except ZoneInfoNotFoundError:
        # Approximate UTC from +2, then refine against DST boundaries.
        approx_utc = (naive - dt.timedelta(hours=2)).replace(tzinfo=dt.timezone.utc)
        start_dst = _last_sunday_utc(naive.year, 3)
        end_dst = _last_sunday_utc(naive.year, 10)
        hours = 3 if start_dst <= approx_utc < end_dst else 2
        return dt.timezone(dt.timedelta(hours=hours))


def now_athens_iso() -> str:
    """Return current Athens timestamp in ISO-8601 format (seconds precision)."""
    now_utc = dt.datetime.now(dt.timezone.utc)
    return now_utc.astimezone(athens_tzinfo(now_utc)).isoformat(timespec="seconds")


def parse_float(raw: str | None) -> float | None:
    """Safely parse a numeric string (supports comma decimal), else None."""
    if raw is None:
        return None
    cleaned = raw.strip()
    if cleaned.lower() in INVALID_TEXT_TOKENS:
        return None
    cleaned = cleaned.replace(",", ".")
    # Strip any trailing unit characters if accidentally embedded
    match = re.search(r"[-+]?\d+(?:\.\d+)?", cleaned)
    if not match or match.group(0) != cleaned:
        try:
            return float(cleaned)
        except ValueError:
            return None
    try:
        return float(cleaned)
    except ValueError:
        return None


def parse_compass(raw: str | None) -> tuple[str | None, float | None]:
    """Parse Greek/English wind direction or degree value into (label, degrees)."""
    if raw is None:
        return None, None
    cleaned = raw.strip()
    if cleaned.lower() in INVALID_TEXT_TOKENS:
        return None, None

    upper = cleaned.upper()
    if upper in COMPASS_DEGREES:
        return upper, COMPASS_DEGREES[upper]

    deg = parse_float(cleaned)
    if deg is not None:
        norm_deg = deg % 360.0
        # Map numeric degrees to nearest 16-point Greek label
        greek_labels = [
            "Β", "ΒΒΑ", "ΒΑ", "ΑΒΑ", "Α", "ΑΝΑ", "ΝΑ", "ΝΝΑ",
            "Ν", "ΝΝΔ", "ΝΔ", "ΔΝΔ", "Δ", "ΔΒΔ", "ΒΔ", "ΒΒΔ",
        ]
        idx = int((norm_deg + 11.25) // 22.5) % 16
        return greek_labels[idx], round(norm_deg, 1)

    return cleaned, None


def parse_timestamp(raw: str | None) -> str | None:
    """Parse Greek/ISO datetime string and attach Athens timezone."""
    if raw is None:
        return None
    cleaned = raw.strip()
    if cleaned.lower() in INVALID_TEXT_TOKENS:
        return None

    for fmt in ("%d/%m/%Y %H:%M:%S", "%d/%m/%Y %H:%M", "%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M"):
        try:
            naive = dt.datetime.strptime(cleaned, fmt)
            tz = athens_tzinfo_for_local_naive(naive)
            return naive.replace(tzinfo=tz).isoformat(timespec="seconds")
        except ValueError:
            continue

    try:
        parsed = dt.datetime.fromisoformat(cleaned)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=athens_tzinfo_for_local_naive(parsed))
        else:
            parsed = parsed.astimezone(athens_tzinfo(parsed))
        return parsed.isoformat(timespec="seconds")
    except ValueError:
        return None


def fetch_csv_text(
    url: str = CSV_URL,
    timeout: int = 25,
    retries: int = 3,
    backoff: float = 3.0,
) -> str:
    """Fetch CSV content from Google Sheets as UTF-8 text with retry/backoff."""
    last_exc: Exception | None = None
    for attempt in range(1, retries + 1):
        sep = "&" if "?" in url else "?"
        attempt_url = f"{url}{sep}_t={int(time.time())}"
        req = urllib.request.Request(
            attempt_url,
            headers={
                "User-Agent": "TavronitisWeatherBot/1.0",
                "Accept": "text/csv,text/plain;q=0.9,*/*;q=0.8",
                "Cache-Control": "no-cache",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw_bytes = resp.read()
            return raw_bytes.decode("utf-8-sig")
        except urllib.error.HTTPError as exc:
            if 400 <= exc.code < 500 and exc.code not in (408, 429):
                raise
            last_exc = exc
        except (
            urllib.error.URLError,
            http.client.HTTPException,
            TimeoutError,
            OSError,
            UnicodeDecodeError,
        ) as exc:
            last_exc = exc

        if attempt < retries:
            delay = backoff * attempt
            print(
                f"WARNING: Attempt {attempt}/{retries} to fetch CSV failed ({last_exc}); "
                f"retrying in {delay:.1f}s...",
                file=sys.stderr,
            )
            time.sleep(delay)

    assert last_exc is not None
    raise last_exc


def parse_weather_csv(csv_text: str, collected_at: str | None = None) -> dict:
    """Parse the live Google Sheets CSV into a structured snapshot dict."""
    reader = csv.reader(io.StringIO(csv_text))
    rows = list(reader)
    if not rows:
        raise ValueError("CSV response is empty.")

    snapshot: dict = {
        "t": None,
        "fetched_at": None,
        "collected_at": collected_at or now_athens_iso(),
        "temp": None,
        "hum": None,
        "ws": None,
        "wd": None,
        "wdeg": None,
        "pres": None,
        "rday": None,
        "rday_at": None,
        "r5m": None,
        "extra": {},
    }

    core_timestamps: list[str] = []

    for idx, row in enumerate(rows):
        if not row or all(not cell.strip() for cell in row):
            continue
        label = row[0].strip() if len(row) > 0 else ""
        val_raw = row[1].strip() if len(row) > 1 else ""
        unit = row[2].strip() if len(row) > 2 else ""
        ts_raw = row[3].strip() if len(row) > 3 else ""

        norm_label = re.sub(r"\s+", " ", label).lower()
        # Skip header row
        if idx == 0 and norm_label in {"μέτρηση", "metric", "parameter"}:
            continue

        if "τελευταία επιτυχής λήψη" in norm_label:
            snapshot["fetched_at"] = parse_timestamp(val_raw) or parse_timestamp(ts_raw)
            continue

        key = METRIC_KEY_MAP.get(norm_label)
        parsed_ts = parse_timestamp(ts_raw)

        if key == "wd":
            wd_label, wdeg = parse_compass(val_raw)
            snapshot["wd"] = wd_label
            snapshot["wdeg"] = wdeg
            if parsed_ts and wd_label is not None:
                core_timestamps.append(parsed_ts)
        elif key == "rday":
            snapshot["rday"] = parse_float(val_raw)
            snapshot["rday_at"] = parsed_ts
        elif key in ("temp", "hum", "ws", "pres", "r5m"):
            num = parse_float(val_raw)
            snapshot[key] = num
            if key in CORE_METRICS and parsed_ts and num is not None:
                core_timestamps.append(parsed_ts)
        else:
            if label:
                snapshot["extra"][label] = {
                    "value": parse_float(val_raw) if parse_float(val_raw) is not None else val_raw,
                    "unit": unit,
                    "at": parsed_ts,
                }

    if not any(snapshot[k] is not None for k in CORE_METRICS):
        raise ValueError("No valid numeric core weather metrics found in CSV.")

    if core_timestamps:
        snapshot["t"] = max(core_timestamps)
    elif snapshot["fetched_at"]:
        snapshot["t"] = snapshot["fetched_at"]
    else:
        snapshot["t"] = snapshot["collected_at"]

    return snapshot


def snapshot_to_record(snapshot: dict) -> dict:
    """Extract compact monthly archive record from a full snapshot."""
    return {k: snapshot.get(k) for k in RECORD_KEYS}


def _read_json(path: Path) -> dict | list | None:
    if not path.exists():
        return None
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def _write_json(path: Path, payload: dict | list, compact: bool = False) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="\n") as fh:
        if compact:
            json.dump(payload, fh, ensure_ascii=False, separators=(",", ":"))
        else:
            json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")


def update_month_file(months_dir: Path, record: dict) -> bool:
    """Insert or update record in data/months/YYYY-MM.json. Returns True if file changed."""
    month_key = record["t"][:7]
    month_path = months_dir / f"{month_key}.json"
    existing = _read_json(month_path)
    records: list[dict] = existing.get("records", []) if isinstance(existing, dict) else []

    by_t: dict[str, dict] = {r["t"]: r for r in records if isinstance(r, dict) and "t" in r}
    prev = by_t.get(record["t"])
    if prev == record:
        return False

    by_t[record["t"]] = record
    sorted_records = [by_t[t] for t in sorted(by_t.keys())]
    payload = {"month": month_key, "records": sorted_records}
    _write_json(month_path, payload, compact=True)
    return True


def _stats(values: list[float]) -> tuple[float | None, float | None, float | None]:
    if not values:
        return None, None, None
    return round(min(values), 2), round(sum(values) / len(values), 2), round(max(values), 2)


def _compute_day_rain(recs: list[dict], prev_rec: dict | None) -> float | None:
    """Compute true calendar-day rainfall (mm), handling 00:00 UTC station counter resets."""
    rday_points = [(r["t"], r["rday"]) for r in recs if r.get("rday") is not None]
    if rday_points:
        prev_val: float | None = None
        if prev_rec is not None and prev_rec.get("rday") is not None:
            try:
                t_prev = dt.datetime.fromisoformat(prev_rec["t"])
                t_first = dt.datetime.fromisoformat(rday_points[0][0])
                if 0 <= (t_first - t_prev).total_seconds() <= 6 * 3600:
                    prev_val = float(prev_rec["rday"])
            except ValueError:
                prev_val = None

        total = 0.0
        for _, val in rday_points:
            cur = float(val)
            if prev_val is None:
                total += max(0.0, cur)
            elif cur >= prev_val - 1e-6:
                total += max(0.0, cur - prev_val)
            else:
                total += max(0.0, cur)
            prev_val = cur
        return round(total, 2)

    r5ms = [float(r["r5m"]) for r in recs if r.get("r5m") is not None]
    if r5ms:
        return round(sum(r5ms), 2)
    return None


def recompute_daily_summaries(months_dir: Path) -> tuple[list[dict], list[str], int, str | None, str | None]:
    """Recompute daily summaries deterministically from all monthly archive files."""
    month_files = sorted(months_dir.glob("*.json"))
    all_records: list[dict] = []
    months: list[str] = []

    for mf in month_files:
        data = _read_json(mf)
        if isinstance(data, dict) and isinstance(data.get("records"), list):
            months.append(data.get("month") or mf.stem)
            all_records.extend(r for r in data["records"] if isinstance(r, dict) and "t" in r)

    all_records.sort(key=lambda r: r["t"])
    total_records = len(all_records)
    first_t = all_records[0]["t"] if all_records else None
    last_t = all_records[-1]["t"] if all_records else None

    by_day: dict[str, list[dict]] = {}
    for rec in all_records:
        day_key = rec["t"][:10]
        by_day.setdefault(day_key, []).append(rec)

    daily_list: list[dict] = []
    prev_day_last_rec: dict | None = None
    for day_key in sorted(by_day.keys()):
        recs = by_day[day_key]
        temps = [r["temp"] for r in recs if r.get("temp") is not None]
        hums = [r["hum"] for r in recs if r.get("hum") is not None]
        winds = [r["ws"] for r in recs if r.get("ws") is not None]
        press = [r["pres"] for r in recs if r.get("pres") is not None]

        wind_counts: dict[str, int] = {}
        for r in recs:
            wd = r.get("wd")
            if wd:
                wind_counts[wd] = wind_counts.get(wd, 0) + 1

        t_min, t_avg, t_max = _stats(temps)
        h_min, h_avg, h_max = _stats(hums)
        _, w_avg, w_max = _stats(winds)
        p_min, p_avg, p_max = _stats(press)
        rain_total = _compute_day_rain(recs, prev_day_last_rec)

        rday_recs = [r for r in recs if r.get("rday") is not None]
        if rday_recs:
            prev_day_last_rec = rday_recs[-1]

        daily_list.append(
            {
                "date": day_key,
                "count": len(recs),
                "temp_min": t_min,
                "temp_avg": t_avg,
                "temp_max": t_max,
                "hum_min": h_min,
                "hum_avg": h_avg,
                "hum_max": h_max,
                "ws_avg": w_avg,
                "ws_max": w_max,
                "pres_min": p_min,
                "pres_avg": p_avg,
                "pres_max": p_max,
                "rain_total": rain_total,
                "wind_counts": wind_counts,
            }
        )

    return daily_list, sorted(set(months)), total_records, first_t, last_t


def _snapshot_meaningful_fields(snap: dict | None) -> dict | None:
    if not isinstance(snap, dict):
        return None
    return {k: v for k, v in snap.items() if k != "collected_at"}


def persist_snapshot(snapshot: dict, data_dir: Path) -> bool:
    """Persist snapshot into data/months, data/daily.json, data/latest.json, data/index.json.

    Returns True if any archive or meaningful latest reading changed.
    """
    months_dir = data_dir / "months"
    latest_path = data_dir / "latest.json"
    daily_path = data_dir / "daily.json"
    index_path = data_dir / "index.json"

    record = snapshot_to_record(snapshot)
    month_changed = update_month_file(months_dir, record)

    prev_latest = _read_json(latest_path)
    latest_changed = _snapshot_meaningful_fields(prev_latest) != _snapshot_meaningful_fields(snapshot)

    if month_changed or not daily_path.exists() or not index_path.exists():
        daily_list, months, total_records, first_t, last_t = recompute_daily_summaries(months_dir)
        _write_json(daily_path, {"days": daily_list})
        _write_json(
            index_path,
            {
                "station": STATION_META,
                "updated_at": snapshot["t"],
                "months": months,
                "total_records": total_records,
                "first_t": first_t,
                "last_t": last_t,
            },
        )

    if latest_changed or not latest_path.exists():
        _write_json(latest_path, snapshot)

    return month_changed or latest_changed


def main(argv: list[str] | None = None) -> int:
    _ = argv
    repo_root = Path(__file__).resolve().parent.parent
    data_dir = repo_root / "data"

    try:
        csv_text = fetch_csv_text()
    except (
        urllib.error.URLError,
        http.client.HTTPException,
        TimeoutError,
        OSError,
        UnicodeDecodeError,
    ) as exc:
        print(f"ERROR: Failed to fetch Google Sheet CSV: {exc}", file=sys.stderr)
        return 1

    try:
        snapshot = parse_weather_csv(csv_text)
    except ValueError as exc:
        print(f"ERROR: Invalid weather CSV payload: {exc}", file=sys.stderr)
        return 1

    changed = persist_snapshot(snapshot, data_dir)
    status = "updated" if changed else "unchanged"
    print(
        f"[{status}] t={snapshot['t']} temp={snapshot['temp']}°C "
        f"hum={snapshot['hum']}% ws={snapshot['ws']}km/h {snapshot['wd'] or '-'} "
        f"pres={snapshot['pres']}hPa rday={snapshot['rday']}mm"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
