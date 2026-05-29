import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ServiceCard({ icon, title, description, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative glass rounded-2xl p-6 cursor-pointer transition-all duration-500 overflow-hidden"
      style={{ '--card-color': color }}
    >
      {/* Background gradient on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${color}15 0%, transparent 70%)` }}
      />
      <div
        className="absolute inset-0 border rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderColor: `${color}40` }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
      >
        {icon}
      </div>

      <h3 className="text-white font-semibold text-lg mb-2 font-display tracking-wide">{title}</h3>
      <p className="text-white/45 text-sm leading-relaxed mb-5">{description}</p>

      <Link to="/map">
        <motion.button
          whileHover={{ x: 4 }}
          className="text-sm font-medium flex items-center gap-2 transition-colors duration-200"
          style={{ color }}
        >
          Explore nearby
          <span className="text-lg">→</span>
        </motion.button>
      </Link>
    </motion.div>
  );
}
