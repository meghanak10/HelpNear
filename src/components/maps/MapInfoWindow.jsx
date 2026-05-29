// src/components/maps/MapInfoWindow.jsx — FIXED
// Works with real Google Places AND mock data.
import React from 'react';
import { InfoWindow } from '@react-google-maps/api';
import { FiNavigation } from 'react-icons/fi';
import { getOpenStatus, openDirections, getLatLng } from '../../utils/mapUtils';

export default function MapInfoWindow({ place, userLocation, onClose }) {
  if (!place) return null;

  const ll = getLatLng(place);
  if (!ll) return null;

  const status = getOpenStatus(place);
  const cat    = place._category;
  const color  = cat?.color || '#ed1515';

  return (
    <InfoWindow
      position={{ lat: ll.lat, lng: ll.lng }}
      onCloseClick={onClose}
      options={{ pixelOffset: new window.google.maps.Size(0, -42) }}
    >
      <div style={{
        background: '#141414',
        borderRadius: '14px',
        padding: '14px 16px',
        minWidth: '220px',
        maxWidth: '260px',
        border: `1px solid ${color}30`,
        fontFamily: "'DM Sans', sans-serif",
        color: '#f0f0f0',
      }}>
        {/* Category badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '5px',
          background: `${color}18`, border: `1px solid ${color}30`,
          borderRadius: '20px', padding: '3px 10px',
          marginBottom: '8px', fontSize: '11px', color,
        }}>
          <span>{cat?.icon || '📍'}</span>
          <span>{cat?.label || 'Service'}</span>
          {place._isMock && <span style={{ color: 'rgba(255,255,255,0.3)' }}> · sample</span>}
        </div>

        {/* Name */}
        <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px', color: '#fff', lineHeight: 1.3 }}>
          {place.name || 'Unknown Place'}
        </h4>

        {/* Address */}
        {(place.vicinity || place.address) && (
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginBottom: '8px', lineHeight: 1.4 }}>
            {place.vicinity || place.address}
          </p>
        )}

        {/* Rating + Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          {place.rating && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#fbbf24' }}>
              ★ {place.rating}
            </span>
          )}
          <span style={{ fontSize: '11px', color: status.color, marginLeft: 'auto' }}>
            ● {status.label}
          </span>
        </div>

        {/* Directions button */}
        <button
          onClick={() => openDirections(userLocation, place)}
          style={{
            width: '100%', background: color, color: '#fff',
            border: 'none', borderRadius: '8px', padding: '8px',
            fontSize: '12px', fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '6px', boxShadow: `0 0 16px ${color}40`,
          }}
        >
          ↗ Get Directions
        </button>
      </div>
    </InfoWindow>
  );
}
