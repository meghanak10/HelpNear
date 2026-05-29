import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle, FiMenu, FiX, FiMap, FiPhone, FiInfo, FiHome } from 'react-icons/fi';

const navLinks = [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/map', label: 'Map', icon: FiMap },
  { to: '/contacts', label: 'Contacts', icon: FiPhone },
  { to: '/about', label: 'About', icon: FiInfo },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-9 h-9 bg-emergency-600 rounded-xl flex items-center justify-center glow-red"
              >
                <FiAlertTriangle className="text-white text-lg" />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl text-white tracking-wider">HELPNEAR</span>
                <span className="text-[9px] text-emergency-400 font-mono uppercase tracking-[0.3em]">Emergency Platform</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ to, label }) => {
                const isActive = location.pathname === to;
                return (
                  <Link key={to} to={to}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'text-emergency-400 bg-emergency-600/10'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full border border-emergency-500/40 -z-10"
                        />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Link to="/map" className="hidden md:block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-emergency text-sm py-2 px-5"
                >
                  SOS Now
                </motion.button>
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-lg glass text-white"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-dark-400/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-72 glass border-l border-white/10 flex flex-col p-8 pt-24 gap-3">
              <div className="mb-4">
                <p className="text-xs text-white/30 font-mono uppercase tracking-widest mb-4">Navigation</p>
                {navLinks.map(({ to, label, icon: Icon }) => {
                  const isActive = location.pathname === to;
                  return (
                    <Link key={to} to={to}>
                      <motion.div
                        whileHover={{ x: 6 }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all ${
                          isActive
                            ? 'bg-emergency-600/20 text-emergency-400 border border-emergency-500/30'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Icon size={18} />
                        <span className="font-medium">{label}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-auto">
                <Link to="/map">
                  <button className="btn-emergency w-full text-center">
                    🚨 Emergency SOS
                  </button>
                </Link>
                <p className="text-center text-white/20 text-xs mt-4 font-mono">v1.0.0 — Phase 1</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
