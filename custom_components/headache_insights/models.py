"""Validation and timestamp normalization for the diary."""

from datetime import datetime, timezone
from math import isfinite
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


class DiaryError(Exception):
    """A safe, machine-readable diary error."""


DETAILS = (
    "category", "location", "symptoms", "prodrome", "factors", "impact",
    "medication", "relief", "notes",
)


def local_zone(name):
    try:
        return ZoneInfo(name)
    except (ValueError, ZoneInfoNotFoundError):
        raise DiaryError("invalid_timezone") from None


def instant(value, zone=None):
    """Accept an explicit offset, or an unambiguous local wall time."""
    try:
        if "T" not in value or len(value) > 40:
            raise ValueError
        parsed = datetime.fromisoformat(value)
        if not 1900 <= parsed.year <= 2200:
            raise ValueError
        if parsed.tzinfo is None:
            if zone is None:
                raise ValueError
            candidates = {
                candidate.astimezone(timezone.utc)
                for fold in (0, 1)
                if (candidate := parsed.replace(tzinfo=zone, fold=fold))
                .astimezone(timezone.utc).astimezone(zone).replace(tzinfo=None) == parsed
            }
            if len(candidates) != 1:
                raise DiaryError("ambiguous_local_time")
            parsed = parsed.replace(tzinfo=zone)
        return parsed
    except (OverflowError, ValueError):
        raise DiaryError("invalid_time") from None


def episode(payload, zone, now):
    start = instant(payload.get("start", now.astimezone(zone).isoformat()), zone)
    end_input = payload.get("end")
    end = instant(end_input, zone) if end_input else None
    status = payload["status"]
    if (status == "closed") != (end is not None) or (
        end is not None and end < start
    ) or start > now or (end is not None and end > now):
        raise DiaryError("invalid_interval")
    pain = payload.get("pain")
    if pain is not None and (not isfinite(pain) or not 0 <= pain <= 10):
        raise DiaryError("invalid_pain")
    return {
        "start": start.timestamp(),
        "end": end.timestamp() if end is not None else None,
        "status": status,
        "timezone": zone.key,
        "offset_minutes": int(start.utcoffset().total_seconds() / 60),
        "end_offset_minutes": int(end.utcoffset().total_seconds() / 60) if end is not None else None,
        "pain": pain,
        **{field: payload.get(field, "").strip() for field in DETAILS},
    }
