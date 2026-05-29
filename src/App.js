import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import Contacts from './pages/Contacts';
import About from './pages/About';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/map" element={<MainLayout><MapPage /></MainLayout>} />
        <Route path="/contacts" element={<MainLayout><Contacts /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="scanline">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}
