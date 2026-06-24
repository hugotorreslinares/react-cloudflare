import { useState, useEffect } from 'react';

interface GeolocationState {
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  error: string | null;
  loading: boolean;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    coordinates: null,
    error: null,
    loading: true,
  });

  const onSuccess = (position: GeolocationPosition) => {
    const { latitude: lat, longitude: lng } = position.coords;

    setState((prev) => {
      // Avoid updates if change is negligible (approx < 10m)
      if (prev.coordinates) {
        const dLat = Math.abs(prev.coordinates.lat - lat);
        const dLng = Math.abs(prev.coordinates.lng - lng);
        // ~0.0001 degrees is roughly 11 meters
        if (dLat < 0.0001 && dLng < 0.0001) {
          return prev;
        }
      }

      return {
        coordinates: { lat, lng },
        error: null,
        loading: false,
      };
    });
  };

  const onError = (error: GeolocationPositionError) => {
    setState((s) => ({
      ...s,
      error: error.message,
      loading: false,
    }));
  };

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setState((s) => ({
        ...s,
        error: "Geolocation not supported",
        loading: false,
      }));
      return;
    }

    const watcher = navigator.geolocation.watchPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    });

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return state;
};
