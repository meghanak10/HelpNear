// src/components/maps/PlaceMarker.jsx — FIXED
// Works with real Google Places objects AND mock data objects.
import React from 'react';
import { Marker } from '@react-google-maps/api';
import { getLatLng } from '../../utils/mapUtils';

const CATEGORY_EMOJI = {
  hospitals:  '🏥',
  pharmacies: '💊',
  police:     '🚔',
  blood:      '🩸',
};

export default function PlaceMarker({ place, isSelected, onClick }) {
  const pos = getLatLng(place);
  if (!pos) return null;

  const cat   = place._category;
  const color = cat?.color || '#ed1515';
  const catId = cat?.id    || 'hospitals';
  const size  = isSelected ? 46 : 38;

  const svgIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size + 10}" viewBox="0 0 ${size} ${size + 10}">
  <defs>
    <filter id="s" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${color}" flood-opacity="0.6"/>
    </filter>
  </defs>
  <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 3}"
    fill="${color}28" stroke="${color}" stroke-width="${isSelected ? 3 : 2}"
    filter="url(#s)"/>
  ${isSelected
    ? `<circle cx="${size/2}" cy="${size/2}" r="${size/2 - 9}" fill="${color}66"/>`
    : ''}
  <polygon
    points="${size/2 - 5},${size - 4} ${size/2 + 5},${size - 4} ${size/2},${size + 8}"
    fill="${color}" opacity="0.8"/>
</svg>`.trim();

  return (
    <Marker
      position={pos}
      onClick={() => onClick(place)}
      icon={{
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgIcon)}`,
        scaledSize: new window.google.maps.Size(size, size + 10),
        anchor:     new window.google.maps.Point(size / 2, size + 10),
      }}
      title={place.name || 'Emergency Service'}
      animation={
        isSelected
          ? window.google.maps.Animation.BOUNCE
          : undefined
      }
    />
  );
}
