// src/components/MLRecommendationCard.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Phase 4 — ML-powered recommendation card.
// Fetches from /api/recommend-ml and displays:
//   - AI recommended place
//   - confidence score (progress bar)
//   - reason for recommendation
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiMapPin, FiNavigation, FiRefreshCw, FiCpu, FiAlertCircle } from 'react-icons/fi';
import { fetchMLRecommendation } from '../services/api';

const CATEGORY_META = {
  hospitals:  { icon: '🏥', color: '#ff2d2d', label: 'Hospital' },
  pharmacies: { icon: '💊', color: '#f59e0b', label: 'Pharmacy' },
  police:     { icon: '🚔', color: '#3b82f6', label: 'Police Station' },
  blood:      { icon: '🩸', color: '#ec4899', label: 'Blood Bank' },
};

// Confidence score color based on value
function getScoreColor(score) {
  if (score >= 0.8) return '#4ade80';   // green — high confidence
  if (score >= 0.6) return '#fbbf24';   // yellow — medium
  return '#f87171';                      // red — low
}

function getScoreLabel(score) {
  if (score >= 0.85) return 'Excellent Match';
  if (score >= 0.70) return 'Strong Match';
  if (score >= 0.55) return 'Good Match';
  return 'Possible Match';
}

export default function MLRecommendationCard({ category = 'all', userLocation = null }) {
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    loadML();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, userLocation]);

  async function loadML() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMLRecommendation(category, userLocation);
      setResult(data);
    } catch (err) {
      if (err.message && err.message.includes('not trained')) {
        setError('model_not_trained');
      } else {
        setError('backend_offline');
      }
    } finally {
      setLoading(false);
    }
  }

  const place = result?.place;
  const score = result?.score ?? 0;
  const reason = result?.reason ?? '';
  const meta = place ? (CATEGORY_META[place.category] || CATEGORY_META.hospitals) : null;
  const scoreColor = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);

  const handleDirections = () => {
    if (!place) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emergency-600/20 border border-emergency-500/30 flex items-center justify-center">
            <FiCpu className="text-emergency-400" size={13} />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">AI Recommendation</p>
            <p className="text-white/30 text-xs font-mono">Random Forest Model · Phase 4</p>
          </div>
        </div>
        <motion.button
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.3 }}
          onClick={loadML}
          disabled={loading}
          className="text-white/25 hover:text-white/60 transition-colors disabled:opacity-30"
          title="Refresh ML recommendation"
        >
          <FiRefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </motion.button>
      </div>

      <AnimatePresence mode="wait">

        {/* Loading skeleton */}
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass rounded-2xl p-5 space-y-3 animate-pulse"
          >
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/8 flex-shrink-0" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-3 bg-white/8 rounded w-1/3" />
                <div className="h-4 bg-white/10 rounded w-2/3" />
                <div className="h-3 bg-white/6 rounded w-1/2" />
              </div>
            </div>
            <div className="h-2 bg-white/6 rounded-full" />
            <div className="h-8 bg-white/8 rounded-xl" />
          </motion.div>
        )}

        {/* Model not trained error */}
        {!loading && error === 'model_not_trained' && (
          <motion.div
            key="not_trained"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-red rounded-2xl p-5"
          >
            <div className="flex items-start gap-3 mb-3">
              <FiAlertCircle className="text-emergency-400 flex-shrink-0 mt-0.5" size={16} />
              <div>
                <p className="text-emergency-300 text-sm font-semibold mb-1">ML Model Not Trained</p>
                <p className="text-emergency-400/60 text-xs leading-relaxed">
                  Run this command in the backend terminal to train the model:
                </p>
              </div>
            </div>
            <div className="bg-black/40 rounded-xl px-4 py-3 font-mono text-xs text-emergency-300">
              python ml/train_model.py
            </div>
          </motion.div>
        )}

        {/* Backend offline error */}
        {!loading && error === 'backend_offline' && (
          <motion.div
            key="offline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass rounded-2xl p-4 text-center"
          >
            <p className="text-white/30 text-xs">Flask backend offline — start with <code className="text-emergency-400">python app.py</code></p>
          </motion.div>
        )}

        {/* ML Result card */}
        {!loading && !error && place && (
          <motion.div
            key={place.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass rounded-2xl overflow-hidden"
            style={{ borderColor: `${meta.color}30` }}
          >
            {/* Top color strip */}
            <div
              className="h-1 w-full"
              style={{ background: `linear-gradient(90deg, ${meta.color}, transparent)` }}
            />

            <div className="p-5">
              {/* Place info row */}
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${meta.color}18`, border: `1px solid ${meta.color}30` }}
                >
                  {meta.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                      style={{ color: meta.color, background: `${meta.color}15` }}>
                      {meta.label}
                    </span>
                    <span className={`text-xs ml-auto ${place.is_open ? 'text-green-400' : 'text-red-400'}`}>
                      ● {place.is_open ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <h4 className="text-white font-semibold text-sm leading-tight mb-0.5">{place.name}</h4>
                  <p className="text-white/35 text-xs truncate">{place.address}</p>
                </div>
              </div>

              {/* Distance + Rating */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs flex items-center gap-1" style={{ color: meta.color }}>
                  <FiMapPin size={10} /> {place.distance_km} km
                </span>
                {place.rating && (
                  <span className="flex items-center gap-1 text-xs text-yellow-400">
                    <FiStar size={11} /> {place.rating}
                  </span>
                )}
              </div>

              {/* AI Confidence Score bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-white/40 text-xs">AI Confidence</span>
                  <span className="text-xs font-mono font-semibold" style={{ color: scoreColor }}>
                    {(score * 100).toFixed(0)}% — {scoreLabel}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score * 100}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${scoreColor}aa, ${scoreColor})` }}
                  />
                </div>
              </div>

              {/* Reason */}
              <div
                className="rounded-xl px-3 py-2.5 mb-4 text-xs leading-relaxed"
                style={{ background: `${meta.color}08`, border: `1px solid ${meta.color}18` }}
              >
                <span className="text-white/30 mr-1">🤖</span>
                <span className="text-white/55">{reason}</span>
              </div>

              {/* Directions button */}
              <button
                onClick={handleDirections}
                className="w-full flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-xl transition-all duration-200 hover:opacity-90"
                style={{
                  background: meta.color,
                  color: '#fff',
                  boxShadow: `0 0 16px ${meta.color}35`,
                }}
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
