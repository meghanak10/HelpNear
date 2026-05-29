// src/components/RecommendationBanner.jsx
// ─────────────────────────────────────────────────────────────────────────────
// NEW in Phase 3: Fetches the top recommended nearby place from Flask backend
// and displays it as a highlighted banner card.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiMapPin, FiNavigation, FiRefreshCw } from 'react-icons/fi';
import { fetchRecommendation } from '../services/api';

const CATEGORY_META = {
  hospitals:  { icon: '🏥', color: '#ff2d2d', label: 'Hospital' },
  pharmacies: { icon: '💊', color: '#f59e0b', label: 'Pharmacy' },
  police:     { icon: '🚔', color: '#3b82f6', label: 'Police Station' },
  blood:      { icon: '🩸', color: '#ec4899', label: 'Blood Bank' },
};

export default function RecommendationBanner({ category = 'all', userLocation = null }) {
  const [place,   setPlace]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    loadRecommendation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, userLocation]);

  async function loadRecommendation() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecommendation(category, userLocation);
      setPlace(data);
    } catch (err) {
      setError('Backend offline — start Flask to see recommendations');
    } finally {
      setLoading(false);
    }
  }

  const meta = place ? (CATEGORY_META[place.category] || CATEGORY_META.hospitals) : null;

  const handleDirections = () => {
    if (!place) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <p className="text-white/30 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emergency-500 animate-pulse" />
          AI Recommendation
        </p>
        <button
          onClick={loadRecommendation}
          disabled={loading}
          className="text-white/25 hover:text-white/60 transition-colors"
          title="Refresh"
        >
          <FiRefreshCw size={13} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* Loading skeleton */}
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass rounded-2xl p-5 animate-pulse flex gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-white/8 flex-shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3 bg-white/8 rounded w-1/3" />
              <div className="h-4 bg-white/10 rounded w-2/3" />
              <div className="h-3 bg-white/6 rounded w-1/2" />
            </div>
          </motion.div>
        )}

        {/* Error state */}
        {!loading && error && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-red rounded-2xl p-4 text-center"
          >
            <p className="text-emergency-400/60 text-xs">{error}</p>
          </motion.div>
        )}

        {/* Recommendation card */}
        {!loading && !error && place && (
          <motion.div
            key={place.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass rounded-2xl p-5 flex items-start gap-4"
            style={{ borderColor: `${meta.color}30`, background: `${meta.color}05` }}
          >
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${meta.color}18`, border: `1px solid ${meta.color}30` }}
            >
              {meta.icon}
            </div>

            <div className="flex-1 min-w-0">
              {/* Category + open status */}
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded-full"
                  style={{ color: meta.color, background: `${meta.color}18` }}
                >
                  {meta.label}
                </span>
                <span className={`text-xs ml-auto ${place.is_open ? 'text-green-400' : 'text-red-400'}`}>
                  ● {place.is_open ? 'Open Now' : 'Closed'}
                </span>
              </div>

              {/* Name */}
              <h4 className="text-white font-semibold text-sm mb-0.5 truncate">{place.name}</h4>

              {/* Address */}
              <p className="text-white/35 text-xs mb-2 truncate">{place.address}</p>

              {/* Distance + rating */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs flex items-center gap-1" style={{ color: meta.color }}>
                  <FiMapPin size={10} /> {place.distance_km} km away
                </span>
                {place.rating && (
                  <span className="flex items-center gap-1 text-xs text-yellow-400 ml-auto">
                    <FiStar size={11} /> {place.rating}
                  </span>
                )}
              </div>

              {/* Directions button */}
              <button
                onClick={handleDirections}
                className="w-full flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-xl transition-all duration-200"
                style={{ background: meta.color, color: '#fff', boxShadow: `0 0 14px ${meta.color}35` }}
              >
                <FiNavigation size={12} /> Get Directions
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
