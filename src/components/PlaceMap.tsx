import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Place } from '../services/places';

// Fix for default marker icon in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface PlaceMapProps {
  userLocation: { lat: number; lng: number };
  places: Place[];
  radius: number;
}

function RecenterMap({ location }: { location: { lat: number; lng: number } }) {
  const map = useMap();
  React.useEffect(() => {
    map.setView([location.lat, location.lng]);
  }, [location, map]);
  return null;
}

export const PlaceMap: React.FC<PlaceMapProps> = ({ userLocation, places, radius }) => {
  return (
    <div className="h-[400px] w-full rounded-lg overflow-hidden border border-gray-200 shadow-md">
      <MapContainer
        center={[userLocation.lat, userLocation.lng]}
        zoom={15}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap location={userLocation} />
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>You are here</Popup>
        </Marker>
        <Circle
          center={[userLocation.lat, userLocation.lng]}
          pathOptions={{ fillColor: 'blue', color: 'blue', fillOpacity: 0.1 }}
          radius={radius}
        />
        {places.map((place) => (
          <Marker key={place.id} position={[place.lat, place.lng]}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-sm">{place.name}</h3>
                <p className="text-xs text-gray-600 capitalize">{place.type.replace('_', ' ')}</p>
                {place.address && <p className="text-xs text-gray-500 mt-1">{place.address}</p>}
                {place.distance && (
                  <p className="text-xs font-semibold mt-1">
                    {place.distance < 1000
                      ? `${Math.round(place.distance)}m`
                      : `${(place.distance / 1000).toFixed(1)}km`}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
