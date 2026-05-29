// src/config/mapConfig.js
// ─────────────────────────────────────────────────────────────────────────────
// FULLY FIXED — DO NOT CHANGE UI — ONLY FUNCTIONALITY FIXES
// ─────────────────────────────────────────────────────────────────────────────

export const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE';
export const MAP_LIBRARIES = ['places'];
export const DEFAULT_CENTER = { lat: 12.9716, lng: 77.5946 };
export const DEFAULT_ZOOM = 14;

// ── Dark map style (UNCHANGED) ────────────────────────────────────────────────
export const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#0d0d0d' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0d0d0d' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#666666' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#aaaaaa' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#888888' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#111111' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#444444' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1c1c1c' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212121' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#555555' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2c2c2c' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f1f1f' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#777777' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#111111' }] },
  { featureType: 'transit.station', elementType: 'labels.text.fill', stylers: [{ color: '#666666' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#050505' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#1a1a2e' }] },
  { featureType: 'water', elementType: 'labels.text.stroke', stylers: [{ color: '#050505' }] },
];

// ── Search radius — 15 km ─────────────────────────────────────────────────────
export const SEARCH_RADIUS = 15000;

// ── Category definitions ──────────────────────────────────────────────────────
// IMPORTANT: Google Places nearbySearch does NOT allow type + keyword together.
// We send EITHER type OR keyword per request — never both.
// Each category lists multiple search strategies tried in order.
export const CATEGORIES = [
  {
    id: 'all',
    label: 'All',
    icon: '🗺️',
    color: '#ed1515',
  },
  {
    id: 'hospitals',
    label: 'Hospitals',
    icon: '🏥',
    color: '#ff2d2d',
    // Tried in this exact order — first one that returns results wins
    searches: [
      { type: 'hospital' },
      { keyword: 'hospital' },
      { keyword: 'medical center' },
      { keyword: 'emergency hospital' },
      { keyword: 'clinic' },
    ],
  },
  {
    id: 'pharmacies',
    label: 'Pharmacies',
    icon: '💊',
    color: '#f59e0b',
    searches: [
      { type: 'pharmacy' },
      { keyword: 'pharmacy' },
      { keyword: 'medical store' },
      { keyword: 'chemist' },
      { keyword: 'drug store' },
    ],
  },
  {
    id: 'police',
    label: 'Police',
    icon: '🚔',
    color: '#3b82f6',
    searches: [
      { type: 'police' },
      { keyword: 'police station' },
      { keyword: 'police' },
    ],
  },
  {
    id: 'blood',
    label: 'Blood Banks',
    icon: '🩸',
    color: '#ec4899',
    searches: [
      { keyword: 'blood bank' },
      { keyword: 'blood donation center' },
      { type: 'health', keyword: undefined },
      { keyword: 'blood center' },
    ],
  },
];

export const getCategoryById = (id) => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

export const getCategoryByType = (types = []) => {
  if (!types || types.length === 0) return CATEGORIES[1];
  if (types.includes('hospital')) return CATEGORIES[1];
  if (types.includes('pharmacy') || types.includes('drugstore')) return CATEGORIES[2];
  if (types.includes('police')) return CATEGORIES[3];
  if (types.includes('blood_bank')) return CATEGORIES[4];
  return CATEGORIES[1];
};

// ── Mock fallback data ────────────────────────────────────────────────────────
// Uses plain number lat/lng so getLatLng() always works.
// _isMock: true so UI can show a notice.
export const MOCK_PLACES = {
  hospitals: [
    {
      place_id: 'mock_h1', name: 'City General Hospital',
      vicinity: 'Medical Drive, Sector 4', rating: 4.7,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.008, lng: DEFAULT_CENTER.lng + 0.006 } },
      types: ['hospital'], _isMock: true,
    },
    {
      place_id: 'mock_h2', name: "St. Mary's Hospital",
      vicinity: 'Church Road, Sector 12', rating: 4.5,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat - 0.012, lng: DEFAULT_CENTER.lng + 0.015 } },
      types: ['hospital'], _isMock: true,
    },
    {
      place_id: 'mock_h3', name: 'Apollo Speciality Hospital',
      vicinity: 'Health Avenue, Koramangala', rating: 4.8,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.02, lng: DEFAULT_CENTER.lng - 0.01 } },
      types: ['hospital'], _isMock: true,
    },
  ],
  pharmacies: [
    {
      place_id: 'mock_p1', name: 'MediCare Pharmacy',
      vicinity: 'Health Avenue, Block B', rating: 4.5,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.004, lng: DEFAULT_CENTER.lng - 0.003 } },
      types: ['pharmacy'], _isMock: true,
    },
    {
      place_id: 'mock_p2', name: 'Apollo Pharmacy',
      vicinity: 'Brigade Road', rating: 4.6,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat - 0.005, lng: DEFAULT_CENTER.lng + 0.008 } },
      types: ['pharmacy'], _isMock: true,
    },
    {
      place_id: 'mock_p3', name: 'QuickMed 24Hr Pharmacy',
      vicinity: 'Market Complex, MG Road', rating: 4.2,
      opening_hours: { open_now: false },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.01, lng: DEFAULT_CENTER.lng + 0.012 } },
      types: ['pharmacy'], _isMock: true,
    },
  ],
  police: [
    {
      place_id: 'mock_ps1', name: 'Central Police Station',
      vicinity: 'Infantry Road', rating: 4.3,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat - 0.007, lng: DEFAULT_CENTER.lng - 0.005 } },
      types: ['police'], _isMock: true,
    },
    {
      place_id: 'mock_ps2', name: 'Koramangala Police Station',
      vicinity: '80 Feet Road, Koramangala', rating: 4.1,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.015, lng: DEFAULT_CENTER.lng - 0.018 } },
      types: ['police'], _isMock: true,
    },
  ],
  blood: [
    {
      place_id: 'mock_bb1', name: 'LifeBlood Centre',
      vicinity: 'Donation Park, Sector 9', rating: 4.8,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat - 0.01, lng: DEFAULT_CENTER.lng + 0.004 } },
      types: ['blood_bank'], _isMock: true,
    },
    {
      place_id: 'mock_bb2', name: 'Red Cross Blood Bank',
      vicinity: 'Sampangi Rama Nagar', rating: 4.7,
      opening_hours: { open_now: true },
      geometry: { location: { lat: DEFAULT_CENTER.lat + 0.006, lng: DEFAULT_CENTER.lng - 0.009 } },
      types: ['blood_bank'], _isMock: true,
    },
  ],
};

export const getMockPlaces = (categoryId, catConfig) => {
  const tag = (arr, cat) => arr.map(p => ({ ...p, _category: cat, _isMock: true }));
  if (categoryId === 'all') {
    return CATEGORIES
      .filter(c => c.id !== 'all')
      .flatMap(cat => tag(MOCK_PLACES[cat.id] || [], cat));
  }
  return tag(MOCK_PLACES[categoryId] || [], catConfig);
};
