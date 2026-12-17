import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const customLocationIcon = new L.Icon({
  iconUrl: '/images/icon-location.svg',
  iconSize: [ 40, 50],
  iconAnchor: [ 23, 56 ],
});
function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
  }, [map]);

  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);

  return null;
}

function MapDisplay({ lat, lng }) {
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    return null;
  }

  const position = [lat, lng];

  return (
    <div className="map-wrapper">
      <MapContainer
        center={position}
        zoom={15}
        zoomControl={false}
        style={{ height: '100%', width: '100%' }}
      >
        <ChangeView center={position} />
        <TileLayer
          attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={customLocationIcon} />
      </MapContainer>
    </div>
  );
}

export default MapDisplay;
