// src/components/cards/PlaceCard.jsx — FIXED
// Handles real Google Places objects and mock data objects correctly.
import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin, FiNavigation, FiPhone } from 'react-icons/fi';
import { getOpenStatus, openDirections, formatDistance, formatTime, getPhotoUrl } from '../../utils/mapUtils';

export default function PlaceCard({ place, userLocation, distance, isSelected, onClick, index }) {
  const cat      = place._category;
  const color    = cat?.color || '#ed1515';
  const status   = getOpenStatus(place);
  const photoUrl = getPhotoUrl(place);
  const isMock   = place._isMock || false;

  // Safe field extraction
  const name        = place.name || 'Unknown Place';
  const address     = place.vicinity || place.formatted_address || place.address || '';
  const rating      = place.rating ?? null;
  const ratingCount = place.user_ratings_total ?? null;
  const phone       = place.formatted_phone_number || null;

  const handleDirections = (e) => {
    e.stopPropagation();
    openDirections(userLocation, place);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.3 }}
      onClick={() => onClick(place)}
      className={`glass rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden ${
        isSelected ? '' : 'hover:border-white/15'
      }`}
      style={isSelected ? { borderColor: `${color}50`, background: `${color}06` } : {}}
      whileHover={{ x: 3 }}
    >
      {/* Photo or colour strip */}
      {photoUrl ? (
        <div style={{
          height: '56px',
          background: `linear-gradient(135deg, ${color}20, ${color}08), url(${photoUrl}) center/cover`,
        }} />
      ) : (
        <div
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: '44px',
            background: `linear-gradient(135deg, ${color}18, ${color}06)`,
            borderBottom: `1px solid ${color}15`,
          }}
        >
          <span style={{ fontSize: '20px' }}>{cat?.icon || '📍'}</span>
          {isMock && (
            <span className="text-white/20 text-xs font-mono">sample data</span>
          )}
        </div>
      )}

      <div className="p-4">
        {/* Category + open status */}
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ color, background: `${color}18`, border: `1px solid ${color}28` }}
          >
            {cat?.label || 'Service'}
          </span>
          <span className="text-xs" style={{ color: status.color }}>
            ● {status.label}
          </span>
        </div>

        {/* Name */}
        <h4 className="text-white font-semibold text-sm mb-1 leading-tight line-clamp-2">
          {name}
        </h4>

        {/* Address */}
        {address && (
          <p className="text-white/35 text-xs mb-3 truncate">{address}</p>
        )}

        {/* Distance + Rating */}
        <div className="flex items-center gap-3 mb-3">
          {distance != null && !isNaN(distance) && (
            <span className="text-xs flex items-center gap-1" style={{ color }}>
              <FiMapPin size={10} />
              {formatDistance(distance)}
              <span className="text-white/25">· {formatTime(distance)}</span>
            </span>
          )}
          {rating !== null && (
            <span className="ml-auto flex items-center gap-1 text-xs text-yellow-400">
              <FiStar size={11} />
              {rating}
              {ratingCount != null && ratingCount > 0 && (
                <span className="text-white/25">({ratingCount})</span>
              )}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleDirections}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl transition-all duration-200"
            style={{ background: color, color: '#fff', boxShadow: `0 0 12px ${color}35` }}
          >
            <FiNavigation size={12} /> Directions
          </button>
          {phone && (
            <button
              onClick={(e) => { e.stopPropagation(); window.location.href = `tel:${phone}`; }}
              className="flex items-center justify-center gap-1.5 text-xs font-medium py-2 px-3 rounded-xl glass transition-all duration-200 hover:border-white/20 text-white/60 hover:text-white"
            >
              <FiPhone size={12} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
