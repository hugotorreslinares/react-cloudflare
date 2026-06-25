export interface Place {
  id: number;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  type: string;
  rating?: number;
  distance?: number;
}

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in metres
};

export const fetchNearbyPlaces = async (
  lat: number,
  lng: number,
  radius: number
): Promise<Place[]> => {
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"~"restaurant|cafe|fast_food|bar|pub|ice_cream"](around:${radius},${lat},${lng});
      way["amenity"~"restaurant|cafe|fast_food|bar|pub|ice_cream"](around:${radius},${lat},${lng});
      relation["amenity"~"restaurant|cafe|fast_food|bar|pub|ice_cream"](around:${radius},${lat},${lng});
    );
    out center;
  `;

  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch places');
    }
    const data = await response.json();

    return data.elements.map((element: any) => {
      const tags = element.tags || {};
      const placeLat = element.lat || (element.center && element.center.lat);
      const placeLng = element.lon || (element.center && element.center.lon);

      return {
        id: element.id,
        name: tags.name || 'Unknown Place',
        lat: placeLat,
        lng: placeLng,
        address: tags['addr:street']
          ? `${tags['addr:street']} ${tags['addr:housenumber'] || ''}`.trim()
          : undefined,
        type: tags.amenity,
        distance: calculateDistance(lat, lng, placeLat, placeLng),
      };
    }).sort((a: Place, b: Place) => (a.distance || 0) - (b.distance || 0));
  } catch (error) {
    console.error('Error fetching places:', error);
    throw error;
  }
};
