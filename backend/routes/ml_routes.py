# backend/routes/ml_routes.py
# ─────────────────────────────────────────────────────────────────────────────
# Phase 4 — ML Recommendation API route
#
#   GET /api/recommend-ml                    → ML-powered best place (all)
#   GET /api/recommend-ml?category=hospitals → ML-powered best hospital
#   GET /api/recommend-ml?lat=12.97&lng=77.59 → use real user location
# ─────────────────────────────────────────────────────────────────────────────

from flask import Blueprint, request, jsonify
from services.places_service import get_places, VALID_CATEGORIES
from ml.predict import get_ml_recommendation
from ml.model_utils import is_model_ready
from utils.helpers import success_response, error_response

ml_bp = Blueprint("ml", __name__)


def _parse_location():
    """Safely parse lat/lng from query string."""
    try:
        lat = float(request.args.get("lat")) if request.args.get("lat") else None
        lng = float(request.args.get("lng")) if request.args.get("lng") else None
        return lat, lng
    except (ValueError, TypeError):
        return None, None


@ml_bp.route("/recommend-ml", methods=["GET"])
def ml_recommend():
    """
    Return ML-powered recommendation for the best nearby emergency place.
    Uses Random Forest model trained on rating, distance, open_status.
    """
    # Check model is trained
    if not is_model_ready():
        return jsonify(error_response(
            "ML model not trained yet. Run: python ml/train_model.py",
            503
        )), 503

    # Validate category
    category = request.args.get("category", "all").lower()
    if category not in VALID_CATEGORIES:
        return jsonify(error_response(
            f"Invalid category. Choose from: {', '.join(VALID_CATEGORIES)}"
        )), 400

    # Get user location if provided
    lat, lng = _parse_location()

    # Fetch places from existing service
    places = get_places(category=category, user_lat=lat, user_lng=lng)

    if not places:
        return jsonify(error_response("No places found for this category", 404)), 404

    # Run ML prediction
    result = get_ml_recommendation(places, category)

    if not result:
        return jsonify(error_response("Could not generate ML recommendation", 500)), 500

    return jsonify(success_response(result, "ML recommendation generated successfully"))


@ml_bp.route("/ml-status", methods=["GET"])
def ml_status():
    """Check if the ML model is trained and ready."""
    ready = is_model_ready()
    return jsonify({
        "status": "ready" if ready else "not_trained",
        "message": (
            "ML model is ready ✅" if ready
            else "Run: python ml/train_model.py to train the model"
        ),
    })
