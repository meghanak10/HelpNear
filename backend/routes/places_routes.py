# backend/routes/places_routes.py
# ─────────────────────────────────────────────────────────────────────────────
# API routes for nearby emergency services and recommendations.
#
#   GET /api/places                          → all places (optional ?category=)
#   GET /api/places?category=hospitals       → hospitals only
#   GET /api/places?category=pharmacies      → pharmacies only
#   GET /api/places?category=police          → police stations only
#   GET /api/places?category=blood           → blood banks only
#   GET /api/places?lat=12.97&lng=77.59      → recalculate distances from user
#
#   GET /api/recommend                       → top recommended place
#   GET /api/recommend?category=hospitals    → top hospital
#   GET /api/recommend?lat=12.97&lng=77.59   → use real user location
# ─────────────────────────────────────────────────────────────────────────────

from flask import Blueprint, request, jsonify
from services.places_service import get_places, get_recommendation, VALID_CATEGORIES
from utils.helpers import success_response, error_response

places_bp = Blueprint("places", __name__)


def _parse_location():
    """Helper: safely parse lat/lng from query string."""
    try:
        lat = float(request.args.get("lat")) if request.args.get("lat") else None
        lng = float(request.args.get("lng")) if request.args.get("lng") else None
        return lat, lng
    except (ValueError, TypeError):
        return None, None


@places_bp.route("/places", methods=["GET"])
def list_places():
    """Return nearby emergency service places, optionally filtered by category."""
    category = request.args.get("category", "all").lower()

    if category not in VALID_CATEGORIES:
        return jsonify(error_response(
            f"Invalid category '{category}'. Choose from: {', '.join(VALID_CATEGORIES)}"
        )), 400

    lat, lng = _parse_location()
    places = get_places(category=category, user_lat=lat, user_lng=lng)

    return jsonify(success_response(
        places,
        f"{len(places)} place(s) found for category '{category}'"
    ))


@places_bp.route("/recommend", methods=["GET"])
def recommend_place():
    """Return the single best recommended nearby place."""
    category = request.args.get("category", "all").lower()

    if category not in VALID_CATEGORIES:
        return jsonify(error_response(
            f"Invalid category '{category}'. Choose from: {', '.join(VALID_CATEGORIES)}"
        )), 400

    lat, lng = _parse_location()
    place = get_recommendation(category=category, user_lat=lat, user_lng=lng)

    if not place:
        return jsonify(error_response("No recommendation available", 404)), 404

    return jsonify(success_response(place, "Recommended nearby place"))
