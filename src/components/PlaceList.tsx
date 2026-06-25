import React from 'react';
import { Place } from '../services/places';
import { Utensils, Coffee, Pizza, Beer, IceCream, MapPin } from 'lucide-react';

interface PlaceListProps {
  places: Place[];
  loading: boolean;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'cafe': return <Coffee className="w-5 h-5" />;
    case 'fast_food': return <Pizza className="w-5 h-5" />;
    case 'bar':
    case 'pub': return <Beer className="w-5 h-5" />;
    case 'ice_cream': return <IceCream className="w-5 h-5" />;
    default: return <Utensils className="w-5 h-5" />;
  }
};

export const PlaceList: React.FC<PlaceListProps> = ({ places, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col gap-4 mt-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-gray-100 h-24 rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (places.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No places found in this area. Try increasing the search radius.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-6">
      <h2 className="text-xl font-bold mb-2">Nearby Places ({places.length})</h2>
      {places.map((place) => (
        <div key={place.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            {getIcon(place.type)}
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg">{place.name}</h3>
              <span className="text-sm font-medium bg-gray-100 px-2 py-1 rounded capitalize">
                {place.type.replace('_', ' ')}
              </span>
            </div>
            {place.address && (
              <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                <MapPin className="w-3 h-3" />
                <span>{place.address}</span>
              </div>
            )}
            <div className="mt-2 flex items-center justify-between">
               <span className="text-sm font-medium text-blue-600">
                {place.distance && (
                  place.distance < 1000
                    ? `${Math.round(place.distance)}m away`
                    : `${(place.distance / 1000).toFixed(1)}km away`
                )}
              </span>
              {place.rating && (
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 font-bold">★</span>
                  <span className="text-sm font-medium">{place.rating}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
