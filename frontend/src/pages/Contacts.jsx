// src/pages/Contacts.jsx
// ─────────────────────────────────────────────────────────────────────────────
// UPDATED in Phase 3: contacts now load from and save to the Flask backend.
// UI is unchanged from Phase 1.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus, FiTrash2, FiPhone, FiUser, FiHeart,
  FiAlertCircle, FiEdit2, FiLoader, FiWifi,
} from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { fetchContacts, addContact, deleteContact } from '../services/api';

// ── National emergency quick-action numbers (unchanged) ───────────────────────
const quickActions = [
  { label: 'Police',            number: '100',  icon: '🚔', color: '#3b82f6' },
  { label: 'Ambulance',         number: '108',  icon: '🚑', color: '#ff2d2d' },
  { label: 'Fire Brigade',      number: '101',  icon: '🚒', color: '#f97316' },
  { label: 'National Emergency',number: '112',  icon: '🆘', color: '#ec4899' },
  { label: 'Women Helpline',    number: '1091', icon: '👩', color: '#a78bfa' },
  { label: 'Disaster Mgmt',     number: '1078', icon: '⛑️', color: '#10b981' },
];

const relations = [
  'Parent','Mother','Father','Spouse','Sibling',
  'Child','Friend','Doctor','Colleague','Other',
];

export default function Contacts() {
  // ── State ───────────────────────────────────────────────────────────────────
  const [contacts,   setContacts]   = useState([]);
  const [form,       setForm]       = useState({ name: '', relation: '', phone: '' });
  const [errors,     setErrors]     = useState({});
  const [saved,      setSaved]      = useState(false);
  const [loading,    setLoading]    = useState(true);       // initial fetch
  const [submitting, setSubmitting] = useState(false);      // form submit
  const [apiError,   setApiError]   = useState(null);       // backend error banner

  // ── Load contacts from backend on mount ─────────────────────────────────────
  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    setLoading(true);
    setApiError(null);
    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (err) {
      setApiError('Could not load contacts — is the Flask backend running? (python app.py)');
    } finally {
      setLoading(false);
    }
  }

  // ── Form validation ──────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name     = 'Name is required';
    if (!form.relation)       e.relation = 'Relation is required';
    if (!form.phone.trim())   e.phone    = 'Phone is required';
    else if (!/^[\+\d\s\-()]{7,20}$/.test(form.phone))
                              e.phone    = 'Enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Add contact ──────────────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setApiError(null);
    try {
      const newContact = await addContact({
        name:     form.name,
        relation: form.relation,
        phone:    form.phone,
      });
      setContacts(prev => [...prev, newContact]);
      setForm({ name: '', relation: '', phone: '' });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setApiError(err.message || 'Failed to save contact. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Delete contact ───────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      setContacts(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      setApiError('Failed to delete contact. Try again.');
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <SectionHeader
          badge="Emergency Contacts"
          title={<>YOUR EMERGENCY<br />NETWORK</>}
          subtitle="Store your personal emergency contacts and access national helplines instantly."
        />

        {/* National emergency numbers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-14"
        >
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-5 text-center">
            National Emergency Numbers
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((qa, i) => (
              <motion.div
                key={qa.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                whileHover={{ y: -6, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex flex-col items-center gap-2 glass rounded-2xl p-4 cursor-pointer transition-all duration-300 group"
                style={{ borderColor: `${qa.color}20` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${qa.color}18`, border: `1px solid ${qa.color}30` }}
                >
                  {qa.icon}
                </div>
                <span className="text-white/70 text-xs font-medium text-center leading-tight">{qa.label}</span>
                <span className="font-display text-lg leading-none" style={{ color: qa.color }}>{qa.number}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* API error banner */}
        <AnimatePresence>
          {apiError && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-red rounded-xl px-5 py-3 mb-6 flex items-start gap-3"
            >
              <FiWifi className="text-emergency-400 flex-shrink-0 mt-0.5" size={15} />
              <p className="text-emergency-300 text-sm">{apiError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Contacts list ─────────────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                <FiHeart className="text-emergency-500" />
                My Emergency Contacts
                <span className="glass text-white/40 text-xs px-2 py-1 rounded-full font-mono">
                  {contacts.length}
                </span>
              </h3>
            </div>

            {/* Success toast */}
            <AnimatePresence>
              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass-red rounded-xl px-4 py-3 mb-4 flex items-center gap-3"
                >
                  <span className="text-green-400">✓</span>
                  <span className="text-green-400 text-sm">Contact saved to backend!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Loading skeleton */}
            {loading && (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="glass rounded-2xl p-5 flex items-center gap-4 animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-white/8" />
                    <div className="w-11 h-11 rounded-xl bg-white/8" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-white/8 rounded w-1/3" />
                      <div className="h-3 bg-white/5 rounded w-1/4" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Contact cards */}
            {!loading && (
              <div className="space-y-3">
                <AnimatePresence>
                  {contacts.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="glass rounded-2xl p-5 flex items-center gap-4 group hover:border-white/15 transition-all duration-300"
                    >
                      {/* Priority */}
                      <div className="w-8 h-8 rounded-full bg-emergency-600/20 border border-emergency-500/30 flex items-center justify-center flex-shrink-0">
                        <span className="font-display text-lg text-emergency-400 leading-none">{c.priority}</span>
                      </div>

                      {/* Avatar */}
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emergency-600/30 to-emergency-800/20 flex items-center justify-center flex-shrink-0 border border-emergency-500/20">
                        <FiUser className="text-emergency-400" size={18} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-white font-semibold">{c.name}</span>
                          <span className="text-white/30 text-xs glass px-2 py-0.5 rounded-full">{c.relation}</span>
                        </div>
                        <a
                          href={`tel:${c.phone}`}
                          className="text-emergency-400 text-sm font-mono hover:text-emergency-300 transition-colors flex items-center gap-1.5"
                        >
                          <FiPhone size={12} /> {c.phone}
                        </a>
                      </div>

                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-emergency-400 transition-colors"
                          title="Delete contact"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {contacts.length === 0 && !loading && (
                  <div className="text-center py-16 glass rounded-2xl text-white/25">
                    <FiUser size={32} className="mx-auto mb-3 opacity-30" />
                    <p>No emergency contacts yet. Add one →</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Add Contact Form ──────────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-3xl p-7 sticky top-28"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-emergency-600/20 border border-emergency-500/30 rounded-lg flex items-center justify-center">
                  <FiPlus className="text-emergency-400" size={16} />
                </div>
                <h3 className="text-white font-semibold">Add New Contact</h3>
              </div>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className={`w-full glass rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none transition-all duration-300 ${errors.name ? 'border-emergency-500/60' : 'focus:border-white/20'}`}
                  />
                  {errors.name && (
                    <p className="text-emergency-400 text-xs mt-1 flex items-center gap-1">
                      <FiAlertCircle size={11} />{errors.name}
                    </p>
                  )}
                </div>

                {/* Relation */}
                <div>
                  <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">Relation</label>
                  <select
                    value={form.relation}
                    onChange={e => setForm({ ...form, relation: e.target.value })}
                    className={`w-full glass rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 bg-transparent ${form.relation ? 'text-white' : 'text-white/25'} ${errors.relation ? 'border-emergency-500/60' : 'focus:border-white/20'}`}
                  >
                    <option value="" disabled className="bg-dark-400 text-white/50">Select relation</option>
                    {relations.map(r => (
                      <option key={r} value={r} className="bg-dark-400 text-white">{r}</option>
                    ))}
                  </select>
                  {errors.relation && (
                    <p className="text-emergency-400 text-xs mt-1 flex items-center gap-1">
                      <FiAlertCircle size={11} />{errors.relation}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">Phone Number</label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" size={14} />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className={`w-full glass rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none transition-all duration-300 ${errors.phone ? 'border-emergency-500/60' : 'focus:border-white/20'}`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-emergency-400 text-xs mt-1 flex items-center gap-1">
                      <FiAlertCircle size={11} />{errors.phone}
                    </p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAdd}
                  disabled={submitting}
                  className="btn-emergency w-full py-3 mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <><FiPlus size={16} /> Save Contact</>
                  )}
                </motion.button>
              </div>

              <p className="text-white/20 text-xs text-center mt-5 leading-relaxed">
                ✅ Connected to Flask backend — contacts persist across sessions
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
