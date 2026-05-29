import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useJsApiLoader } from '@react-google-maps/api';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiAlertCircle, FiX } from 'react-icons/fi';

// Config
import {
  GOOGLE_MAPS_API_KEY,
  MAP_LIBRARIES,
  DEFAULT_CENTER,
  getCategoryById,
} from '../config/mapConfig';

// Hooks
import useGeolocation from '../hooks/useGeolocation';
import useNearbyPlaces from '../hooks/useNearbyPlaces';

// Map sub-components
import HelpNearMap from '../components/maps/HelpNearMap';
import LocationPermissionPrompt from '../components/maps/LocationPermissionPrompt';
import CategoryFilterBar from '../components/maps/CategoryFilterBar';
import MapStatusBar from '../components/maps/MapStatusBar';

// Card component
import PlaceCard from '../components/cards/PlaceCard';

// Utils
import { getDistanceKm, getLatLng } from '../utils/mapUtils';

// Shared
import SectionHeader from '../components/SectionHeader';
import LoadingSpinner from '../components/LoadingSpinner';

export default function MapPage() {
  // Google Maps SDK
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: MAP_LIBRARIES,
  });

  // State
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [mapCenter, setMapCenter] = useState(DEFAULT_CENTER);
  const [locationLabel, setLocationLabel] = useState('Detecting location...');
  const [hasRequestedLocation, setHasRequestedLocation] = useState(false);
  const mapInstanceRef = useRef(null);

  // Geolocation hook
  const { location, error: geoError, loading: geoLoading, getLocation } = useGeolocation();

  // Nearby places hook
  const { places, loading: placesLoading, error: placesError, usingMock, fetchPlaces, clearCache } = useNearbyPlaces();

  // When location is obtained, update center and fetch places
  useEffect(() => {
    if (location) {
      setMapCenter(location);
      doReverseGeocode(location);
      if (mapInstanceRef.current) {
        fetchPlaces(mapInstanceRef.current, location, activeCategory);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  // When category changes, re-fetch
  useEffect(() => {
    if (location && mapInstanceRef.current) {
      fetchPlaces(mapInstanceRef.current, location, activeCategory);
      setSelectedPlace(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  // When map loads, fetch if we have a location already
  const handleMapLoad = useCallback((map) => {
    mapInstanceRef.current = map;
    if (location) {
      fetchPlaces(map, location, activeCategory);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, activeCategory]);

  // Request location
  const handleAllowLocation = useCallback(() => {
    setHasRequestedLocation(true);
    getLocation();
  }, [getLocation]);

  // Refresh nearby places
  const handleRefresh = useCallback(() => {
    if (location && mapInstanceRef.current) {
      clearCache();
      fetchPlaces(mapInstanceRef.current, location, activeCategory);
    }
  }, [location, activeCategory, fetchPlaces, clearCache]);

  // Select a place (from marker or card)
  const handlePlaceSelect = useCallback((place) => {
    setSelectedPlace(prev => prev?.place_id === place.place_id ? null : place);
    const ll = getLatLng(place);
    if (ll && mapInstanceRef.current) {
      mapInstanceRef.current.panTo(ll);
    }
  }, []);

  // Reverse geocode to get city name
  const doReverseGeocode = (loc) => {
    if (!window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: loc }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const city = results[0].address_components.find(c =>
          c.types.includes('locality') || c.types.includes('administrative_area_level_2')
        );
        const state = results[0].address_components.find(c =>
          c.types.includes('administrative_area_level_1')
        );
        const label = [city?.long_name, state?.long_name].filter(Boolean).join(', ');
        setLocationLabel(label || results[0].formatted_address);
      }
    });
  };

  // Client-side search filter
  const filteredPlaces = places.filter(p =>
    !search ||
    (p.name && p.name.toLowerCase().includes(search.toLowerCase())) ||
    (p.vicinity && p.vicinity.toLowerCase().includes(search.toLowerCase()))
  );

  // Sort by distance from user
  const sortedPlaces = location
    ? [...filteredPlaces].sort((a, b) => {
        const llA = getLatLng(a);
        const llB = getLatLng(b);
        if (!llA || !llB) return 0;
        return getDistanceKm(location, llA) - getDistanceKm(location, llB);
      })
    : filteredPlaces;

  // ── SDK load error ────────────────────────────────────────────────────────
  if (loadError) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <div className="glass-red rounded-3xl p-10 text-center max-w-md">
          <span className="text-5xl mb-4 block">⚠️</span>
          <h3 className="font-display text-3xl text-white mb-3">MAP LOAD FAILED</h3>
          <p className="text-white/50 text-sm mb-4">
            Could not load Google Maps. Check your API key in{' '}
            <code className="text-emergency-400">.env</code> and ensure the
            Maps JavaScript API + Places API are enabled.
          </p>
          <p className="text-white/25 text-xs font-mono break-all">{loadError.message}</p>
        </div>
      </div>
    );
  }

  // ── Main render ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 py-10">

        <SectionHeader
          badge="Live Map"
          title={<>FIND HELP<br />NEAR YOU</>}
          subtitle="Real-time emergency services near your location — powered by Google Maps."
        />

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-2xl mx-auto mb-8"
        >
          <FiSearch
            className="absolute text-white/30 text-lg"
            style={{ left: '1.1rem', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            placeholder="Search hospitals, pharmacies, police stations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full glass rounded-2xl py-4 text-white placeholder-white/25 focus:outline-none transition-all duration-300 text-sm"
            style={{ paddingLeft: '3rem', paddingRight: search ? '3.5rem' : '1.5rem' }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
            >
              <FiX size={16} />
            </button>
          )}
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10"
        >
          <CategoryFilterBar
            activeId={activeCategory}
            onChange={id => {
              setActiveCategory(id);
              setSearch('');
            }}
          />
        </motion.div>

        {/* Error banners */}
        <AnimatePresence>
          {(geoError || placesError) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-red rounded-2xl px-5 py-3 mb-6 flex items-start gap-3 max-w-2xl mx-auto"
            >
              <FiAlertCircle className="text-emergency-400 flex-shrink-0 mt-0.5" size={16} />
              <p className="text-emergency-300 text-sm">{geoError || placesError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Map + Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* ─── Map panel ───────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 glass rounded-3xl overflow-hidden relative"
            style={{ minHeight: '520px' }}
          >
            {/* Location permission prompt (before any request) */}
            {!hasRequestedLocation && !location && (
              <LocationPermissionPrompt
                onAllow={handleAllowLocation}
                loading={geoLoading}
                error={geoError}
              />
            )}

            {/* SDK loading spinner */}
            {hasRequestedLocation && !isLoaded && !loadError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <LoadingSpinner message="Loading Maps SDK..." />
              </div>
            )}

            {/* Google Map */}
            {isLoaded && (hasRequestedLocation || location) && (
              <>
                <HelpNearMap
                  center={mapCenter}
                  userLocation={location}
                  places={filteredPlaces}
                  selectedPlace={selectedPlace}
                  onPlaceSelect={handlePlaceSelect}
                  onInfoWindowClose={() => setSelectedPlace(null)}
                  onMapLoad={handleMapLoad}
                />

                {/* Places loading overlay */}
                {placesLoading && (
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-3xl z-10"
                    style={{
                      background: 'rgba(10,10,10,0.6)',
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    <LoadingSpinner message="Finding nearby services..." />
                  </div>
                )}

                {/* Status bar */}
                <MapStatusBar
                  locationLabel={location ? locationLabel : 'Using default location — Bengaluru'}
                  hasLocation={!!location && !geoError}
                  onRefresh={handleRefresh}
                  loading={placesLoading}
                />
              </>
            )}
          </motion.div>

          {/* ─── Cards sidebar ────────────────────────────────────────────── */}
          <div
            className="lg:col-span-2 flex flex-col gap-3 overflow-y-auto pr-1"
            style={{ maxHeight: '560px', scrollbarWidth: 'thin' }}
          >
            {/* Before location is requested */}
            {!hasRequestedLocation && (
              <div className="glass rounded-2xl py-16 text-center text-white/30 flex flex-col items-center gap-4">
                <span className="text-5xl">🗺️</span>
                <div>
                  <p className="text-sm mb-1">Allow location access</p>
                  <p className="text-xs text-white/20">to discover nearby emergency services</p>
                </div>
                <button onClick={handleAllowLocation} className="btn-emergency text-xs py-2 px-5 mt-1">
                  Enable Location
                </button>
              </div>
            )}

            {/* Skeleton cards while loading */}
            {placesLoading && hasRequestedLocation && (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-14" style={{ background: 'rgba(255,255,255,0.04)' }} />
                  <div className="p-4 space-y-2">
                    <div className="h-3 rounded w-1/3" style={{ background: 'rgba(255,255,255,0.06)' }} />
                    <div className="h-4 rounded w-3/4" style={{ background: 'rgba(255,255,255,0.08)' }} />
                    <div className="h-3 rounded w-1/2" style={{ background: 'rgba(255,255,255,0.05)' }} />
                    <div className="h-8 rounded-xl mt-3" style={{ background: 'rgba(255,255,255,0.06)' }} />
                  </div>
                </div>
              ))
            )}

            {/* Place cards */}
            {!placesLoading && hasRequestedLocation && sortedPlaces.length > 0 && (
              <>
                <div className="flex items-center justify-between px-1 mb-1">
                  <p className="text-white/30 text-xs font-mono uppercase tracking-widest">
                    {sortedPlaces.length} found nearby
                  </p>
                  <p className="text-xs font-mono" style={{ color: getCategoryById(activeCategory).color }}>
                    {getCategoryById(activeCategory).icon} {getCategoryById(activeCategory).label}
                  </p>
                </div>
                {usingMock && (
                  <div className="glass-red rounded-xl px-3 py-2 mb-1 flex items-center gap-2">
                    <span className="text-xs">⚠️</span>
                    <p className="text-emergency-400/70 text-xs">Showing sample data — enable location & valid API key for live results</p>
                  </div>
                )}

                {sortedPlaces.map((place, i) => {
                  const ll = getLatLng(place);
                  const dist = location && ll ? getDistanceKm(location, ll) : null;
                  return (
                    <PlaceCard
                      key={place.place_id}
                      place={place}
                      userLocation={location}
                      distance={dist}
                      isSelected={selectedPlace?.place_id === place.place_id}
                      onClick={handlePlaceSelect}
                      index={i}
                    />
                  );
                })}
              </>
            )}

            {/* Empty state */}
            {!placesLoading && hasRequestedLocation && sortedPlaces.length === 0 && !placesError && (
              <div className="glass rounded-2xl py-16 text-center flex flex-col items-center gap-3">
                <span className="text-4xl">🔍</span>
                <p className="text-white/30 text-sm">
                  No {getCategoryById(activeCategory).label.toLowerCase()} found nearby
                </p>
                {search && (
                  <button onClick={() => setSearch('')} className="text-emergency-400 text-xs underline">
                    Clear search filter
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* API Key setup instructions banner (only when key is placeholder) */}
        {GOOGLE_MAPS_API_KEY === 'YOUR_API_KEY_HERE' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 glass-red rounded-2xl p-6 max-w-3xl mx-auto"
          >
            <h4 className="text-emergency-400 font-semibold mb-4 flex items-center gap-2 text-base">
              <FiAlertCircle size={18} /> Google Maps API Key Required
            </h4>
            <ol className="text-white/55 text-sm space-y-2.5 list-decimal list-inside leading-relaxed">
              <li>Visit <a className="text-emergency-400 underline" href="https://console.cloud.google.com/" target="_blank" rel="noreferrer">console.cloud.google.com</a> and create a project</li>
              <li>Enable <strong className="text-white/80">Maps JavaScript API</strong> and <strong className="text-white/80">Places API</strong></li>
              <li>Go to <em>Credentials</em> → Create API Key</li>
              <li>In the project root, create a file named <code className="text-emergency-300 bg-black/40 px-1.5 py-0.5 rounded text-xs">.env</code></li>
              <li>Paste: <code className="text-emergency-300 bg-black/40 px-2 py-0.5 rounded text-xs">REACT_APP_GOOGLE_MAPS_API_KEY=paste_your_key_here</code></li>
              <li>Stop and restart: <code className="text-emergency-300 bg-black/40 px-1.5 py-0.5 rounded text-xs">npm start</code></li>
            </ol>
          </motion.div>
        )}

      </div>
    </div>
  );
}
