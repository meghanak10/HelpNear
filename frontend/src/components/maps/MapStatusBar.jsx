import React from 'react';
import { FiMapPin, FiRefreshCw } from 'react-icons/fi';

export default function MapStatusBar({ locationLabel, hasLocation, onRefresh, loading }) {
  return (
    <div className="absolute bottom-4 left-4 right-4 z-10">
      <div className="glass rounded-xl px-4 py-3 flex items-center gap-3">
        <FiMapPin className="text-emergency-400 flex-shrink-0" size={15} />
        <span className="text-white/55 text-sm truncate">{locationLabel}</span>
        <div className="ml-auto flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{
              background: hasLocation ? '#4ade80' : '#f87171',
              boxShadow: hasLocation ? '0 0 6px #4ade80' : 'none',
              animation: hasLocation ? 'pulse 2s infinite' : 'none',
            }}
          />
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="text-white/30 hover:text-white/70 transition-colors disabled:opacity-40"
              title="Refresh nearby places"
            >
              <FiRefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
