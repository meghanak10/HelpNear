import React, { useCallback, useRef } from 'react';
import { GoogleMap } from '@react-google-maps/api';
import { DARK_MAP_STYLE, DEFAULT_ZOOM } from '../../config/mapConfig';
import UserLocationMarker from './UserLocationMarker';
import PlaceMarker from './PlaceMarker';
import MapInfoWindow from './MapInfoWindow';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '24px',
};

const mapOptions = {
  styles: DARK_MAP_STYLE,
  disableDefaultUI: true,       // hide all default Google controls
  zoomControl: true,
  clickableIcons: false,
  gestureHandling: 'greedy',    // single-finger pan on mobile
  zoomControlOptions: {
    position: 9, // RIGHT_CENTER
  },
};

export default function HelpNearMap({
  center,
  userLocation,
  places,
  selectedPlace,
  onPlaceSelect,
  onInfoWindowClose,
  onMapLoad,
}) {
  const mapRef = useRef(null);

  const handleLoad = useCallback((map) => {
    mapRef.current = map;
    if (onMapLoad) onMapLoad(map);
  }, [onMapLoad]);

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={DEFAULT_ZOOM}
      options={mapOptions}
      onLoad={handleLoad}
    >
      {/* User's GPS location */}
      {userLocation && <UserLocationMarker position={userLocation} />}

      {/* Nearby service markers */}
      {places.map(place => (
        <PlaceMarker
          key={place.place_id}
          place={place}
          isSelected={selectedPlace?.place_id === place.place_id}
          onClick={onPlaceSelect}
        />
      ))}

      {/* Info window for selected marker */}
      {selectedPlace && (
        <MapInfoWindow
          place={selectedPlace}
          userLocation={userLocation}
          onClose={onInfoWindowClose}
        />
      )}
    </GoogleMap>
  );
}
