import React from 'react';
import { OverlayView } from '@react-google-maps/api';

// Renders a custom HTML overlay at the user's GPS position —
// a pulsing red dot so it's unmistakeable on the dark map.
export default function UserLocationMarker({ position }) {
  if (!position) return null;

  return (
    <OverlayView
      position={position}
      mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
    >
      <div style={{ position: 'relative', width: 0, height: 0 }}>
        {/* Outer pulse ring */}
        <div style={{
          position: 'absolute',
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'rgba(237,21,21,0.15)',
          border: '2px solid rgba(237,21,21,0.4)',
          transform: 'translate(-50%, -50%)',
          animation: 'userPulse 2s ease-out infinite',
        }} />
        {/* Inner dot */}
        <div style={{
          position: 'absolute',
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#ed1515',
          border: '3px solid #fff',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 12px rgba(237,21,21,0.8)',
        }} />
        {/* "You" label */}
        <div style={{
          position: 'absolute',
          transform: 'translate(-50%, 14px)',
          background: 'rgba(10,10,10,0.9)',
          border: '1px solid rgba(237,21,21,0.4)',
          borderRadius: '8px',
          padding: '2px 8px',
          fontSize: '10px',
          color: '#ff6464',
          fontFamily: 'monospace',
          whiteSpace: 'nowrap',
          backdropFilter: 'blur(8px)',
        }}>
          You
        </div>
        <style>{`
          @keyframes userPulse {
            0% { transform: translate(-50%, -50%) scale(1); opacity: 0.9; }
            100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
          }
        `}</style>
      </div>
    </OverlayView>
  );
}
