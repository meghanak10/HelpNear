import React from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../../config/mapConfig';

export default function CategoryFilterBar({ activeId, onChange }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {CATEGORIES.map(cat => {
        const isActive = activeId === cat.id;
        return (
          <motion.button
            key={cat.id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              isActive
                ? 'text-white'
                : 'glass text-white/50 hover:text-white hover:border-white/20'
            }`}
            style={isActive ? {
              background: cat.color,
              boxShadow: `0 0 18px ${cat.color}55`,
            } : {}}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </motion.button>
        );
      })}
    </div>
  );
}
