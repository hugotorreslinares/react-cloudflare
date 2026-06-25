import { useState, useEffect, useMemo } from "react";
import { useGeolocation } from "./hooks/useGeolocation";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { fetchNearbyPlaces, Place } from "./services/places";
import { PlaceMap } from "./components/PlaceMap";
import { PlaceList } from "./components/PlaceList";
import { Settings } from "./components/Settings";
import { Filters } from "./components/Filters";
import { Map, Settings as SettingsIcon, List, Loader2, AlertCircle } from "lucide-react";

function App() {
  const { coordinates, error: geoError, loading: geoLoading } = useGeolocation();
  const [radius, setRadius] = useLocalStorage<number>("search-radius", 1000);
  const [unit, setUnit] = useLocalStorage<"m" | "km">("radius-unit", "km");
  const [activeTab, setActiveTab] = useState<"explore" | "settings">("explore");
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  const [places, setPlaces] = useState<Place[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'restaurant', 'cafe', 'fast_food', 'bar', 'pub', 'ice_cream'
  ]);

  useEffect(() => {
    if (coordinates) {
      const loadPlaces = async () => {
        setLoadingPlaces(true);
        setFetchError(null);
        try {
          const data = await fetchNearbyPlaces(coordinates.lat, coordinates.lng, radius);
          setPlaces(data);
        } catch (err) {
          setFetchError("Failed to fetch nearby places. Please try again later.");
        } finally {
          setLoadingPlaces(false);
        }
      };

      loadPlaces();
    }
  }, [coordinates, radius]);

  const filteredPlaces = useMemo(() => {
    return places.filter(place => {
      // Normalize pub/bar as they are often grouped
      const type = (place.type === 'pub' || place.type === 'bar') ? 'bar' : place.type;
      return selectedCategories.includes(type);
    });
  }, [places, selectedCategories]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  if (geoError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Location Error</h1>
          <p className="text-gray-600 mb-6">{geoError}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-black text-blue-600 tracking-tight">EAT NEARBY</h1>
          <button
            onClick={() => setActiveTab(activeTab === 'explore' ? 'settings' : 'explore')}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {activeTab === 'explore' ? <SettingsIcon className="w-6 h-6 text-gray-600" /> : <Map className="w-6 h-6 text-gray-600" />}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'explore' ? (
          <>
            <Filters selectedCategories={selectedCategories} toggleCategory={toggleCategory} />

            <div className="flex justify-between items-center mb-4">
               <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'map' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Map className="w-4 h-4" /> Map
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <List className="w-4 h-4" /> List
                  </button>
               </div>

               {loadingPlaces && (
                 <div className="flex items-center gap-2 text-blue-600">
                   <Loader2 className="w-4 h-4 animate-spin" />
                   <span className="text-sm font-medium">Searching...</span>
                 </div>
               )}
            </div>

            {fetchError && (
              <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 flex items-center gap-3">
                <AlertCircle className="w-5 h-5" />
                <p className="text-sm font-medium">{fetchError}</p>
              </div>
            )}

            {geoLoading ? (
               <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                  <Loader2 className="w-12 h-12 animate-spin mb-4 text-blue-600" />
                  <p className="font-medium">Finding your location...</p>
               </div>
            ) : coordinates ? (
              <div className="space-y-6">
                {viewMode === 'map' ? (
                  <div className="animate-in fade-in duration-500">
                    <PlaceMap userLocation={coordinates} places={filteredPlaces} radius={radius} />
                    <PlaceList places={filteredPlaces} loading={loadingPlaces} />
                  </div>
                ) : (
                  <div className="animate-in fade-in duration-500">
                    <PlaceList places={filteredPlaces} loading={loadingPlaces} />
                  </div>
                )}
              </div>
            ) : null}
          </>
        ) : (
          <div className="animate-in slide-in-from-right duration-300">
            <Settings radius={radius} setRadius={setRadius} unit={unit} setUnit={setUnit} />
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 md:hidden">
         <div className="max-w-md mx-auto flex justify-around">
            <button
              onClick={() => setActiveTab('explore')}
              className={`flex flex-col items-center gap-1 ${activeTab === 'explore' ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <Map className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Explore</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <SettingsIcon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Settings</span>
            </button>
         </div>
      </nav>
    </div>
  );
}

export default App;
