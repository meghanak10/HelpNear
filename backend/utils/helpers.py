# backend/utils/helpers.py
# ─────────────────────────────────────────────────────────────────────────────
# Shared utility functions used across the backend.
# ─────────────────────────────────────────────────────────────────────────────

import math


def success_response(data, message="Success"):
    """Standard JSON success response."""
    return {"status": "success", "message": message, "data": data}


def error_response(message="Something went wrong", code=400):
    """Standard JSON error response."""
    return {"status": "error", "message": message}, code


def haversine_distance(lat1, lng1, lat2, lng2):
    """
    Calculate straight-line distance in km between two GPS coordinates
    using the Haversine formula.
    """
    R = 6371  # Earth's radius in km
    d_lat = math.radians(lat2 - lat1)
    d_lng = math.radians(lng2 - lng1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lng / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(R * c, 2)


def validate_contact(data):
    """
    Validate incoming contact data.
    Returns (is_valid, error_message).
    """
    if not data:
        return False, "No data provided"
    if not data.get("name", "").strip():
        return False, "Name is required"
    if not data.get("relation", "").strip():
        return False, "Relation is required"
    phone = data.get("phone", "").strip()
    if not phone:
        return False, "Phone number is required"
    if len(phone) < 7 or len(phone) > 20:
        return False, "Enter a valid phone number"
    return True, None
