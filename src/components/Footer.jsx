import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiTwitter, FiGithub, FiInstagram, FiLinkedin, FiHeart } from 'react-icons/fi';

const socials = [
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiGithub, href: '#', label: 'GitHub' },
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
];

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/map', label: 'Find Help' },
  { to: '/contacts', label: 'Contacts' },
  { to: '/about', label: 'About' },
];

const services = ['Hospitals', 'Pharmacies', 'Police Stations', 'Blood Banks', 'Fire Stations'];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8">
      <div className="glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-emergency-600 rounded-xl flex items-center justify-center glow-red">
                  <FiAlertTriangle className="text-white text-lg" />
                </div>
                <span className="font-display text-2xl text-white tracking-wider">HELPNEAR</span>
              </Link>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                Emergency assistance at your fingertips. Find hospitals, pharmacies, police stations and more — instantly.
              </p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ y: -4, color: '#ed1515' }}
                    className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:border-emergency-500/40 transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-3">
                {quickLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-white/40 text-sm hover:text-emergency-400 transition-colors duration-200 flex items-center gap-2 group">
                      <span className="w-4 h-px bg-emergency-600 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Services</h4>
              <ul className="space-y-3">
                {services.map(s => (
                  <li key={s}>
                    <span className="text-white/40 text-sm hover:text-white/60 transition-colors cursor-default flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-emergency-600 opacity-60" />
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Emergency Banner */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Emergency</h4>
              <div className="glass-red rounded-2xl p-5">
                <p className="text-emergency-400 font-mono text-xs uppercase tracking-widest mb-3">National Emergency</p>
                <p className="font-display text-5xl text-white mb-2">112</p>
                <p className="text-white/40 text-xs">Available 24/7 across India</p>
              </div>
              <div className="mt-3 glass rounded-2xl p-4 flex items-center gap-3">
                <span className="text-2xl">🏥</span>
                <div>
                  <p className="text-white text-sm font-medium">Ambulance</p>
                  <p className="text-emergency-400 font-mono text-sm">108</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-xs font-mono">
              © 2026 HelpNear. All rights reserved.
            </p>
            <p className="text-white/25 text-xs flex items-center gap-1.5">
              Built with <FiHeart className="text-emergency-500" size={12} /> for communities in need
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
