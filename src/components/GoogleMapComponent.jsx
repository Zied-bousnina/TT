import React from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '160px', // équivalent à h-40
  borderRadius: '1.25rem',
  overflow: 'hidden',
};

const center = {
  lat: 48.8566, // Paris (tu peux changer)
  lng: 2.3522,
};

const GoogleMapComponent = () => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'TA_CLE_API_ICI', // 🔁 Remplace par ta clé
  });

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={13}
      options={{
        disableDefaultUI: true,
      }}
    >
      <Marker position={center} />
    </GoogleMap>
  ) : (
    <div className="w-full h-40 bg-gray-600 rounded-[1.25rem]">Chargement…</div>
  );
};

export default React.memo(GoogleMapComponent);
