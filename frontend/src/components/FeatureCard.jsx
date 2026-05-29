import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="flex items-start gap-4 p-5 glass rounded-2xl hover:border-emergency-500/20 transition-all duration-300 group"
    >
      <div className="w-11 h-11 min-w-[44px] rounded-xl bg-emergency-600/15 border border-emergency-500/20 flex items-center justify-center text-xl group-hover:bg-emergency-600/25 transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h4 className="text-white font-semibold mb-1">{title}</h4>
        <p className="text-white/40 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
