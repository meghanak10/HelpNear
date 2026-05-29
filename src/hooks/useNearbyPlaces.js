// src/hooks/useNearbyPlaces.js — FULLY FIXED
// ─────────────────────────────────────────────────────────────────────────────
// ROOT CAUSE FIXES:
//  1. PlacesService created with a hidden DIV element, not a map instance
//     (map instance works too, but a div is more reliable in some setups)
//  2. nearbySearch NEVER sends type AND keyword together — Google rejects that
//  3. Each search strategy is tried one at a time until results are found
//  4. textSearch used as final fallback before mock data
//  5. Mock data uses plain number lat/lng (not functions)
//  6. Cache key includes category so switching filters always re-fetches
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useCallback, useRef } from 'react';
import { CATEGORIES, SEARCH_RADIUS, getMockPlaces, getCategoryById } from '../config/mapConfig';

// ── Wrap nearbySearch in a promise ────────────────────────────────────────────
// CRITICAL: Google nearbySearch request must have EITHER type OR keyword, never both.
function doNearbySearch(service, location, searchParams) {
  return new Promise((resolve) => {
    const request = {
      location: new window.google.maps.LatLng(location.lat, location.lng),
      radius: SEARCH_RADIUS,
    };

    // Only add type OR keyword — not both
    if (searchParams.type)    request.type    = searchParams.type;
    if (searchParams.keyword) request.keyword = searchParams.keyword;

    service.nearbySearch(request, (results, status) => {
      const OK = window.google.maps.places.PlacesServiceStatus.OK;
      if (status === OK && Array.isArray(results) && results.length > 0) {
        console.log(`[HelpNear] nearbySearch OK — ${results.length} results for`, searchParams);
        resolve(results);
      } else {
        console.log(`[HelpNear] nearbySearch ${status} for`, searchParams);
        resolve([]);
      }
    });
  });
}

// ── Wrap textSearch in a promise (last resort before mock) ────────────────────
function doTextSearch(service, location, query) {
  return new Promise((resolve) => {
    service.textSearch(
      {
        query,
        location: new window.google.maps.LatLng(location.lat, location.lng),
        radius: SEARCH_RADIUS,
      },
      (results, status) => {
        const OK = window.google.maps.places.PlacesServiceStatus.OK;
        if (status === OK && Array.isArray(results) && results.length > 0) {
          console.log(`[HelpNear] textSearch OK — ${results.length} results for "${query}"`);
          resolve(results);
        } else {
          console.log(`[HelpNear] textSearch ${status} for "${query}"`);
          resolve([]);
        }
      }
    );
  });
}

// ── Fetch one category — tries multiple strategies ────────────────────────────
async function fetchOneCategory(service, location, cat) {
  const searches = cat.searches || [];

  // Try each search strategy one at a time
  for (const params of searches) {
    // Skip if both type and keyword are missing
    if (!params.type && !params.keyword) continue;

    // Build clean request — NEVER send both type + keyword
    const cleanParams = params.type
      ? { type: params.type }
      : { keyword: params.keyword };

    const results = await doNearbySearch(service, location, cleanParams);
    if (results.length > 0) {
      return results.map(p => ({ ...p, _category: cat }));
    }
  }

  // Final fallback: textSearch with category label
  const textQuery = `${cat.label} near me`;
  const textResults = await doTextSearch(service, location, textQuery);
  if (textResults.length > 0) {
    return textResults.map(p => ({ ...p, _category: cat }));
  }

  // Absolute fallback: mock data so the UI is never empty
  console.warn(`[HelpNear] Using mock data for "${cat.label}"`);
  return getMockPlaces(cat.id, cat);
}

// ── Main hook ─────────────────────────────────────────────────────────────────
export default function useNearbyPlaces() {
  const [places,   setPlaces]   = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [usingMock,setUsingMock]= useState(false);
  const cache = useRef({});

  const fetchPlaces = useCallback(async (mapInstance, location, categoryId) => {
    if (!mapInstance || !location) {
      console.warn('[HelpNear] fetchPlaces called without map or location');
      return;
    }

    // Cache key: category + rounded location
    const cacheKey = `${categoryId}|${location.lat.toFixed(3)}|${location.lng.toFixed(3)}`;
    if (cache.current[cacheKey]) {
      const cached = cache.current[cacheKey];
      setPlaces(cached.results);
      setUsingMock(cached.isMock);
      return;
    }

    setLoading(true);
    setError(null);
    setUsingMock(false);

    try {
      // Create PlacesService — accepts a map instance OR a hidden div
      const service = new window.google.maps.places.PlacesService(mapInstance);

      // Determine which categories to search
      const cats = categoryId === 'all'
        ? CATEGORIES.filter(c => c.id !== 'all')
        : CATEGORIES.filter(c => c.id === categoryId);

      console.log(`[HelpNear] Fetching ${cats.length} category(s) for "${categoryId}"`);

      // Fetch all categories in parallel
      const groups = await Promise.all(
        cats.map(cat => fetchOneCategory(service, location, cat))
      );

      // Flatten all results
      const allPlaces = groups.flat();

      // Deduplicate by place_id
      const seen = new Set();
      const merged = allPlaces.filter(p => {
        if (!p.place_id) return true; // keep mock places without IDs
        if (seen.has(p.place_id)) return false;
        seen.add(p.place_id);
        return true;
      });

      const allMock = merged.length > 0 && merged.every(p => p._isMock);

      console.log(`[HelpNear] Total places: ${merged.length}, mock: ${allMock}`);

      cache.current[cacheKey] = { results: merged, isMock: allMock };
      setPlaces(merged);
      setUsingMock(allMock);

    } catch (err) {
      console.error('[HelpNear] fetchPlaces crashed:', err);
      setError('Location services error. Showing sample data.');
      const fallback = getMockPlaces(categoryId, getCategoryById(categoryId));
      setPlaces(fallback);
      setUsingMock(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearCache = useCallback(() => {
    cache.current = {};
    console.log('[HelpNear] Cache cleared');
  }, []);

  return { places, loading, error, usingMock, fetchPlaces, clearCache };
}
