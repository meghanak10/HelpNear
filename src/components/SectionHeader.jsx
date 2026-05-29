import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      {badge && (
        <span className="inline-block glass-red text-emergency-400 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full mb-5">
          {badge}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wide leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
