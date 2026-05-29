// ─── src/hooks/useGeolocation.js ───────────────────────────────────────────
// Custom hook that requests the user's GPS location via the browser API.
// Returns: { location, error, loading, retry }
import { useState, useCallback } from 'react';
import { DEFAULT_CENTER } from '../config/mapConfig';

export default function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('Location permission was denied. Using default location (Bengaluru).');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information is unavailable. Using default location.');
            break;
          case err.TIMEOUT:
            setError('Location request timed out. Using default location.');
            break;
          default:
            setError('An unknown error occurred. Using default location.');
        }
        // Fall back to default center so the map still loads
        setLocation(DEFAULT_CENTER);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, []);

  return { location, error, loading, getLocation };
}
