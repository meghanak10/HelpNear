import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiAlertCircle } from 'react-icons/fi';

export default function LocationPermissionPrompt({ onAllow, loading, error }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[460px] text-center px-8"
    >
      {/* Icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-24 h-24 rounded-full bg-emergency-600/15 border border-emergency-500/30 flex items-center justify-center mb-8"
        style={{ boxShadow: '0 0 40px rgba(237,21,21,0.2)' }}
      >
        <FiMapPin className="text-emergency-400" size={36} />
      </motion.div>

      <h3 className="font-display text-3xl text-white mb-3 tracking-wide">
        ENABLE LOCATION
      </h3>
      <p className="text-white/45 text-sm max-w-xs leading-relaxed mb-8">
        HelpNear needs your location to show nearby hospitals, pharmacies, police stations, and blood banks.
      </p>

      {/* Error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-red rounded-xl px-5 py-3 mb-6 flex items-start gap-3 max-w-sm text-left"
        >
          <FiAlertCircle className="text-emergency-400 flex-shrink-0 mt-0.5" size={15} />
          <p className="text-emergency-300 text-xs leading-relaxed">{error}</p>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onAllow}
          disabled={loading}
          className="btn-emergency px-8 py-3 flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Locating…
            </>
          ) : (
            <>
              <FiMapPin size={16} />
              Allow Location Access
            </>
          )}
        </motion.button>

        {/* If already errored let them continue with default location */}
        {error && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onAllow}
            className="btn-ghost px-8 py-3 text-sm"
          >
            Use Default Location
          </motion.button>
        )}
      </div>

      <p className="text-white/20 text-xs mt-6 font-mono">
        Your location is never stored or shared
      </p>
    </motion.div>
  );
}
