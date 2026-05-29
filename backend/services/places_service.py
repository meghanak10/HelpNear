# backend/services/places_service.py
# ─────────────────────────────────────────────────────────────────────────────
# Business logic for fetching and recommending nearby emergency services.
# ─────────────────────────────────────────────────────────────────────────────

from data.places_data import PLACES
from utils.helpers import haversine_distance

# Valid category ids
VALID_CATEGORIES = {"hospitals", "pharmacies", "police", "blood", "all"}


def get_places(category="all", user_lat=None, user_lng=None):
    """
    Return places filtered by category.
    If user_lat/user_lng are provided, recalculate real distances.
    """
    # Filter by category
    if category == "all":
        results = list(PLACES)
    else:
        results = [p for p in PLACES if p["category"] == category]

    # Recalculate distance if the user's location is provided
    if user_lat is not None and user_lng is not None:
        for place in results:
            place = dict(place)  # don't mutate the original
            dist = haversine_distance(user_lat, user_lng, place["lat"], place["lng"])
            place["distance_km"] = dist

    # Sort by distance (closest first)
    results = sorted(results, key=lambda p: p["distance_km"])

    return results


def get_recommendation(category="all", user_lat=None, user_lng=None):
    """
    Simple recommendation algorithm:
    1. Filter places by category
    2. Keep only open places
    3. Score each place:
         score = rating * 2  -  distance_km  +  5 (bonus for being open)
    4. Return the highest-scoring place as the recommendation.

    This is deliberately simple and beginner-friendly.
    """
    places = get_places(category, user_lat, user_lng)

    # Only recommend open places
    open_places = [p for p in places if p["is_open"]]

    if not open_places:
        # Fallback: include all places if none are open
        open_places = places

    if not open_places:
        return None

    def score(place):
        rating_score   = place["rating"] * 2          # good rating matters
        distance_score = -place["distance_km"]         # closer is better
        open_bonus     = 5 if place["is_open"] else 0  # open places preferred
        return rating_score + distance_score + open_bonus

    best = max(open_places, key=score)
    return best
