import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import FeatureCard from '../components/FeatureCard';
import SectionHeader from '../components/SectionHeader';
import RecommendationBanner from '../components/RecommendationBanner';
import MLRecommendationCard from '../components/MLRecommendationCard';

const services = [
  {
    icon: '🏥',
    title: 'Hospitals',
    description: 'Find the nearest hospitals and emergency rooms with real-time availability and wait times.',
    color: '#ff2d2d',
  },
  {
    icon: '💊',
    title: 'Pharmacies',
    description: 'Locate 24-hour pharmacies nearby for urgent medicine and healthcare supplies.',
    color: '#f59e0b',
  },
  {
    icon: '🚔',
    title: 'Police Stations',
    description: 'Quickly reach your nearest police station for emergencies, reports, or assistance.',
    color: '#3b82f6',
  },
  {
    icon: '🩸',
    title: 'Blood Banks',
    description: 'Find blood banks with specific blood type availability for life-saving transfusions.',
    color: '#ec4899',
  },
];

const features = [
  {
    icon: '📍',
    title: 'Nearby Help',
    description: 'GPS-powered detection shows the closest emergency services to your exact location.',
  },
  {
    icon: '⚡',
    title: 'Fast Emergency Access',
    description: 'One-tap access to emergency numbers, services, and directions instantly.',
  },
  {
    icon: '🗺️',
    title: 'Live Maps',
    description: 'Interactive maps with real-time traffic and routing to emergency services.',
  },
  {
    icon: '📞',
    title: 'Emergency Contacts',
    description: 'Save and manage your personal emergency contacts accessible from anywhere.',
  },
  {
    icon: '🔔',
    title: 'SOS Alerts',
    description: 'Trigger emergency SOS alerts to notify your contacts and authorities instantly.',
  },
  {
    icon: '🌐',
    title: 'Offline Ready',
    description: 'Core emergency features work even with poor internet connectivity.',
  },
];

const stats = [
  { value: '500+', label: 'Cities Covered' },
  { value: '50K+', label: 'Services Listed' },
  { value: '2M+', label: 'Lives Assisted' },
  { value: '< 3s', label: 'Response Time' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
        {/* Decorative grid */}
        <div className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(237,21,21,0.04) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(237,21,21,0.04) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(237,21,21,0.08) 0%, transparent 60%)' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass-red rounded-full px-5 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emergency-500 animate-pulse" />
            <span className="text-emergency-400 text-xs font-mono uppercase tracking-widest">
              Emergency Platform Active
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-6"
          >
            <span className="text-white">FIND</span>
            <br />
            <span className="text-gradient">EMERGENCY</span>
            <br />
            <span className="text-white">HELP NEARBY</span>
            <br />
            <span className="text-emergency-600/60">INSTANTLY</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            HelpNear connects you with hospitals, pharmacies, police stations, and blood banks near you — when every second counts.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/map">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-emergency text-base px-10 py-4 flex items-center gap-2"
              >
                <span>📍</span>
                Find Help Now
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-ghost text-base px-10 py-4 flex items-center gap-2 animate-glow"
              onClick={() => alert('SOS Alert Triggered! (Backend integration coming in Phase 2)')}
            >
              <span className="animate-pulse">🚨</span>
              Emergency SOS
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-20 flex flex-col items-center gap-2"
          >
            <span className="text-white/20 text-xs font-mono uppercase tracking-widest">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-px h-12 bg-gradient-to-b from-emergency-600/60 to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="glass rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl text-emergency-400 mb-1">{value}</div>
                <div className="text-white/40 text-sm uppercase tracking-widest font-mono">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES SECTION ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            badge="Emergency Services"
            title={<>WHAT WE<br />HELP YOU FIND</>}
            subtitle="Locate critical emergency services near you with a single tap. Our platform covers all essential crisis response categories."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES SECTION ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                badge="Platform Features"
                title={<>BUILT FOR<br />REAL EMERGENCIES</>}
                subtitle="Every feature designed with one goal: help you reach safety faster."
                center={false}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <FeatureCard key={f.title} {...f} delay={i * 0.08} />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ═══ RECOMMENDATION SECTION (Phase 3 — Flask Backend) ═══ */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block glass-red text-emergency-400 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full mb-5">
                Powered by Flask Backend
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wide leading-tight">
                SMART<br />RECOMMENDATION
              </h2>
              <p className="text-white/45 text-base leading-relaxed">
                Our backend analyses rating, distance and open status to instantly suggest the best emergency service near you.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <RecommendationBanner category="all" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* ═══ ML RECOMMENDATION SECTION (Phase 4) ═══ */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block glass-red text-emergency-400 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full mb-5">
                Machine Learning · Phase 4
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wide leading-tight">
                RANDOM FOREST<br />AI PICKS FOR YOU
              </h2>
              <p className="text-white/45 text-base leading-relaxed mb-6">
                Our trained ML model analyses rating, distance, and open status using a Random Forest classifier to find your best emergency option — with a confidence score.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <span className="w-2 h-2 rounded-full bg-emergency-500" />
                  Trained on 80 real-world samples
                </div>
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <span className="w-2 h-2 rounded-full bg-emergency-500" />
                  100 decision trees in the forest
                </div>
                <div className="flex items-center gap-3 text-sm text-white/40">
                  <span className="w-2 h-2 rounded-full bg-emergency-500" />
                  Considers rating, distance & open status
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <MLRecommendationCard category="all" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass-red rounded-3xl p-12 text-center overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, rgba(237,21,21,0.12) 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <span className="text-5xl mb-6 block animate-float">🚨</span>
              <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
                READY WHEN YOU NEED IT
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
                Don't wait for an emergency to discover HelpNear. Set up your contacts and explore services today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contacts">
                  <button className="btn-emergency px-8 py-3">
                    Save Emergency Contacts
                  </button>
                </Link>
                <Link to="/map">
                  <button className="btn-ghost px-8 py-3">
                    Explore the Map
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
