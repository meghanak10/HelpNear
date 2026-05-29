# backend/ml/model_utils.py
# ─────────────────────────────────────────────────────────────────────────────
# Shared utilities for loading the ML model and computing recommendation scores.
# ─────────────────────────────────────────────────────────────────────────────

import os
import joblib

BASE_DIR   = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "emergency_model.pkl")

# Cached model — loaded once when Flask starts
_model = None


def load_model():
    """Load the trained model from disk. Returns None if not trained yet."""
    global _model
    if _model is not None:
        return _model
    if not os.path.exists(MODEL_PATH):
        return None
    _model = joblib.load(MODEL_PATH)
    return _model


def is_model_ready():
    """Check if the trained model file exists."""
    return os.path.exists(MODEL_PATH)


def predict_recommendation(rating, distance_km, open_status):
    """
    Predict whether a place is recommended (1) or not (0).
    Also returns a confidence score between 0 and 1.

    Parameters:
        rating      (float): place rating 0-5
        distance_km (float): distance from user in km
        open_status (int)  : 1 = open, 0 = closed

    Returns:
        dict: { recommended: bool, score: float }
    """
    model = load_model()
    if model is None:
        raise RuntimeError(
            "ML model not found. Run: python ml/train_model.py"
        )

    features = [[rating, distance_km, open_status]]
    prediction  = model.predict(features)[0]            # 0 or 1
    probability = model.predict_proba(features)[0]      # [prob_0, prob_1]
    score       = round(float(probability[1]), 3)       # confidence for "recommended"

    return {
        "recommended": bool(prediction),
        "score":       score,
    }


def build_recommendation_reason(place, score):
    """
    Build a human-readable reason string explaining why a place was recommended.
    Beginner-friendly — just checks thresholds on the place's features.
    """
    reasons = []

    if place.get("rating", 0) >= 4.5:
        reasons.append(f"highly rated ({place['rating']}★)")
    elif place.get("rating", 0) >= 4.0:
        reasons.append(f"well rated ({place['rating']}★)")

    dist = place.get("distance_km", 99)
    if dist <= 1.0:
        reasons.append("very close to you")
    elif dist <= 2.5:
        reasons.append(f"only {dist} km away")

    if place.get("is_open") or place.get("open_status") == 1:
        reasons.append("open right now")

    if score >= 0.85:
        reasons.append("top AI match")
    elif score >= 0.70:
        reasons.append("strong AI match")

    if not reasons:
        reasons.append("best available option")

    return "Recommended because: " + ", ".join(reasons)
