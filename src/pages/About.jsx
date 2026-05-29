import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowRight } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const impactStats = [
  { value: '500+', label: 'Cities Covered', icon: '🌆' },
  { value: '50,000+', label: 'Services Listed', icon: '🏥' },
  { value: '2M+', label: 'People Helped', icon: '🙌' },
  { value: '99.9%', label: 'Uptime', icon: '⚡' },
];

const roadmap = [
  { phase: '01', title: 'Frontend UI', status: 'completed', desc: 'Beautiful, responsive frontend with all core pages — live now.' },
  { phase: '02', title: 'Backend + Auth', status: 'upcoming', desc: 'Firebase authentication, user profiles, and real-time database.' },
  { phase: '03', title: 'Maps Integration', status: 'upcoming', desc: 'Google Maps API with live service discovery and routing.' },
  { phase: '04', title: 'ML & Alerts', status: 'upcoming', desc: 'AI-powered SOS detection, smart routing, and emergency alerts.' },
];

const values = [
  { icon: '⚡', title: 'Speed First', desc: 'Every millisecond matters in an emergency. We obsess over performance.' },
  { icon: '🔒', title: 'Privacy by Design', desc: 'Your location and data are never sold or misused. Period.' },
  { icon: '🤝', title: 'Community Driven', desc: 'Built for communities by listening to real emergency responders.' },
  { icon: '🌍', title: 'Accessible to All', desc: 'Works on low-end devices, slow networks, and in multiple languages.' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <SectionHeader
          badge="About HelpNear"
          title={<>TECHNOLOGY<br />THAT SAVES LIVES</>}
          subtitle="HelpNear is an open-source emergency assistance platform built to bridge the gap between people in crisis and the help they need — instantly."
        />

        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-red rounded-3xl p-10 mb-20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, rgba(237,21,21,0.1) 0%, transparent 70%)' }} />
          <span className="text-5xl mb-6 block animate-float">🚨</span>
          <blockquote className="font-display text-3xl md:text-5xl text-white leading-tight relative z-10 max-w-4xl mx-auto">
            "IN AN EMERGENCY, EVERY SECOND YOU SPEND SEARCHING IS A SECOND LOST."
          </blockquote>
          <p className="text-white/40 mt-6 text-base">— The HelpNear Mission</p>
        </motion.div>

        {/* Impact Stats */}
        <div className="mb-24">
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest text-center mb-8">Social Impact</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {impactStats.map(({ value, label, icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <span className="text-3xl mb-3 block">{icon}</span>
                <div className="font-display text-4xl text-emergency-400 mb-1">{value}</div>
                <div className="text-white/40 text-xs uppercase tracking-widest font-mono">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-24">
          <SectionHeader
            badge="How It Works"
            title={<>SIMPLE.<br />FAST. LIFE-SAVING.</>}
            subtitle="Three steps to getting help when you need it most."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-emergency-600/50 to-emergency-600/50" />
            {[
              { step: '01', icon: '📍', title: 'Share Location', desc: 'Allow location access or type your address. We pinpoint your exact position.' },
              { step: '02', icon: '🔍', title: 'Find Services', desc: 'Instantly see the nearest hospitals, pharmacies, police, and blood banks.' },
              { step: '03', icon: '🚀', title: 'Get Help', desc: 'Call directly or get turn-by-turn navigation to reach help in minutes.' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass rounded-2xl p-8 text-center relative"
              >
                <div className="font-display text-6xl text-emergency-600/20 absolute top-4 right-5">{s.step}</div>
                <span className="text-4xl mb-4 block">{s.icon}</span>
                <h3 className="text-white font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <SectionHeader
            badge="Our Values"
            title={<>WHAT WE<br />STAND FOR</>}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 flex gap-5 items-start hover:border-emergency-500/20 transition-all duration-300"
              >
                <span className="text-3xl">{v.icon}</span>
                <div>
                  <h4 className="text-white font-semibold mb-2">{v.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="mb-24">
          <SectionHeader
            badge="Product Roadmap"
            title={<>WHAT'S<br />COMING NEXT</>}
          />
          <div className="space-y-4">
            {roadmap.map((item, i) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-2xl p-6 flex items-start gap-6 transition-all duration-300 ${
                  item.status === 'completed' ? 'border-emergency-500/30 bg-emergency-600/5' : 'hover:border-white/10'
                }`}
              >
                <div className="font-display text-4xl leading-none flex-shrink-0 text-green-400">
                  {item.phase}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                   <span className="text-xs font-mono px-3 py-1 rounded-full bg-green-600/20 text-green-400 border border-green-500/30 flex items-center gap-1">
  ✓ Live
</span>
                  </div>
                  <p className="text-white/40 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center mb-10"
        >
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">JOIN THE MISSION</h2>
          <p className="text-white/40 text-base mb-8 max-w-xl mx-auto">
            HelpNear is open source. Contribute, report issues, or share with your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/map">
              <button className="btn-emergency px-8 py-3 flex items-center gap-2">
                Start Using HelpNear <FiArrowRight size={16} />
              </button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <button className="btn-ghost px-8 py-3 flex items-center gap-2">
                <FiGithub size={16} /> View on GitHub
              </button>
            </a>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            {[FiTwitter, FiLinkedin, FiGithub].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -3, color: '#ed1515' }}
                className="text-white/30 hover:text-emergency-400 transition-colors duration-200"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
