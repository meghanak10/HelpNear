# 🚨 HelpNear — Emergency Assistance Platform (Phase 1 + 2)

A premium dark-themed emergency help platform built with React, Tailwind CSS, Framer Motion, and Google Maps.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
cd helpnear
npm install
```

### 2. Set up your Google Maps API key
```bash
cp .env.example .env
# Edit .env — replace YOUR_API_KEY_HERE with your real key
```

### 3. Start the app
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🗺️ Google Maps API Setup

1. Visit [console.cloud.google.com](https://console.cloud.google.com/)
2. Create or select a project
3. Enable **Maps JavaScript API** and **Places API**
4. Go to **Credentials → Create API Key**
5. Add to `.env`:
```
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
```
6. Restart: `npm start`

---

## 📁 Project Structure

```
helpnear/
├── .env.example
├── src/
│   ├── config/mapConfig.js          # API key, dark style, categories
│   ├── hooks/
│   │   ├── useGeolocation.js        # GPS hook
│   │   └── useNearbyPlaces.js       # Places API hook with cache
│   ├── utils/mapUtils.js            # Distance, directions, helpers
│   ├── components/
│   │   ├── maps/
│   │   │   ├── HelpNearMap.jsx
│   │   │   ├── UserLocationMarker.jsx
│   │   │   ├── PlaceMarker.jsx
│   │   │   ├── MapInfoWindow.jsx
│   │   │   ├── LocationPermissionPrompt.jsx
│   │   │   ├── CategoryFilterBar.jsx
│   │   │   └── MapStatusBar.jsx
│   │   ├── cards/PlaceCard.jsx
│   │   └── LoadingSpinner.jsx
│   └── pages/MapPage.jsx            # Fully rebuilt Phase 2
```

---

## 🔥 Phase 2 Features

| Feature | Done |
|---------|------|
| Google Maps dark theme | ✅ |
| Browser GPS geolocation | ✅ |
| Location permission gate | ✅ |
| Animated user marker | ✅ |
| Nearby hospitals, pharmacies, police, blood banks | ✅ |
| Marker InfoWindow on click | ✅ |
| Category filter pills | ✅ |
| Place cards with distance + rating | ✅ |
| Get Directions button | ✅ |
| Search filter | ✅ |
| Loading skeletons + spinner | ✅ |
| Error handling (GPS denied) | ✅ |
| Results sorted by distance | ✅ |
| Category result caching | ✅ |
| Reverse geocoding | ✅ |
| Responsive mobile + desktop | ✅ |

---

## 📋 Roadmap

- [x] Phase 1 — Frontend UI
- [x] Phase 2 — Google Maps + Places API
- [ ] Phase 3 — Firebase Auth + Firestore
- [ ] Phase 4 — ML SOS + push notifications
