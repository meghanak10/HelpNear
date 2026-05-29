# backend/ml/predict.py
# ─────────────────────────────────────────────────────────────────────────────
# HelpNear Phase 4 — ML Prediction Logic
# Given a list of places, scores each one and returns the best recommendation.
# ─────────────────────────────────────────────────────────────────────────────

from ml.model_utils import predict_recommendation, build_recommendation_reason


def score_places(places):
    """
    Score every place using the ML model.
    Returns the same list with ml_score and ml_recommended added to each place.
    """
    scored = []
    for place in places:
        try:
            result = predict_recommendation(
                rating      = place.get("rating", 3.0),
                distance_km = place.get("distance_km", 5.0),
                open_status = 1 if place.get("is_open") else 0,
            )
            enriched = dict(place)
            enriched["ml_score"]       = result["score"]
            enriched["ml_recommended"] = result["recommended"]
            scored.append(enriched)
        except Exception:
            # If model fails for a place, keep the place without ML score
            enriched = dict(place)
            enriched["ml_score"]       = 0.0
            enriched["ml_recommended"] = False
            scored.append(enriched)

    return scored


def get_ml_recommendation(places, category="all"):
    """
    Main function — scores all places with the ML model and returns the single
    best recommendation with a human-readable reason.

    Returns None if no places are provided.
    """
    if not places:
        return None

    # Score all places
    scored = score_places(places)

    # Sort by ML score descending
    scored.sort(key=lambda p: p["ml_score"], reverse=True)

    best = scored[0]

    # Build response payload
    reason = build_recommendation_reason(best, best["ml_score"])

    return {
        "place":   best,
        "score":   best["ml_score"],
        "reason":  reason,
        "category": category,
        "all_scored": scored,   # frontend can show ranked list if needed
    }
