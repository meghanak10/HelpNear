// src/utils/mapUtils.js — FULLY FIXED
// ─────────────────────────────────────────────────────────────────────────────
// Handles BOTH real Google Places objects AND mock data objects.
// ─────────────────────────────────────────────────────────────────────────────

/** Haversine formula — distance in km between two {lat, lng} points */
export function getDistanceKm(from, to) {
  const R = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) *
    Math.cos(toRad(to.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) { return (deg * Math.PI) / 180; }

/** Format km distance to readable string */
export function formatDistance(km) {
  if (km == null || isNaN(km)) return '';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

/** Rough driving time estimate */
export function formatTime(km) {
  if (km == null || isNaN(km)) return '';
  const minutes = Math.round((km / 30) * 60);
  if (minutes < 1) return '< 1 min';
  return `${minutes} min`;
}

/** Open Google Maps directions in a new tab */
export function openDirections(userLocation, place) {
  const ll = getLatLng(place);
  if (!ll) return;
  const url = userLocation
    ? `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${ll.lat},${ll.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${ll.lat},${ll.lng}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/** Get photo URL from a real Google Places result */
export function getPhotoUrl(place, maxWidth = 400) {
  if (!place || place._isMock) return null;
  if (place.photos && place.photos.length > 0) {
    try { return place.photos[0].getUrl({ maxWidth }); }
    catch (e) { return null; }
  }
  return null;
}

/**
 * Get open/closed status from ANY place object format.
 * Handles: Google opening_hours, mock is_open boolean, backend open_status number.
 */
export function getOpenStatus(place) {
  if (!place) return { label: 'Hours N/A', color: 'rgba(255,255,255,0.3)' };

  // Google Places API format — opening_hours.open_now
  const oh = place.opening_hours;
  if (oh) {
    if (oh.open_now === true)  return { label: 'Open Now', color: '#4ade80' };
    if (oh.open_now === false) return { label: 'Closed',   color: '#f87171' };
  }
  // Mock / custom boolean field
  if (typeof place.is_open === 'boolean') {
    return place.is_open
      ? { label: 'Open Now', color: '#4ade80' }
      : { label: 'Closed',   color: '#f87171' };
  }
  // Backend numeric 1/0
  if (typeof place.open_status === 'number') {
    return place.open_status === 1
      ? { label: 'Open Now', color: '#4ade80' }
      : { label: 'Closed',   color: '#f87171' };
  }
  return { label: 'Hours N/A', color: 'rgba(255,255,255,0.3)' };
}

/**
 * Extract plain {lat, lng} numbers from ANY place object.
 * Handles:
 *   - Google LatLng: geometry.location.lat() / .lng()  (functions)
 *   - Plain object:  geometry.location.lat / .lng       (numbers)
 *   - Flat object:   place.lat / place.lng              (numbers)
 */
export function getLatLng(place) {
  if (!place) return null;

  // Google Places geometry.location (function-based or plain number)
  const loc = place.geometry && place.geometry.location;
  if (loc) {
    const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
    const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
    if (!isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0) {
      return { lat, lng };
    }
  }

  // Flat lat/lng fields
  if (typeof place.lat === 'number' && typeof place.lng === 'number') {
    return { lat: place.lat, lng: place.lng };
  }
  if (typeof place.latitude === 'number' && typeof place.longitude === 'number') {
    return { lat: place.latitude, lng: place.longitude };
  }

  return null;
}

/** Build SVG marker icon data URI */
export function buildMarkerIcon(color, isSelected = false) {
  const size = isSelected ? 44 : 36;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2-2}" fill="${color}22" stroke="${color}" stroke-width="${isSelected ? 3 : 2}"/>
      ${isSelected ? `<circle cx="${size/2}" cy="${size/2}" r="${size/2-8}" fill="${color}55"/>` : ''}
    </svg>`.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
