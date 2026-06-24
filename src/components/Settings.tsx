import React from 'react';

interface SettingsProps {
  radius: number;
  setRadius: (radius: number) => void;
  unit: 'm' | 'km';
  setUnit: (unit: 'm' | 'km') => void;
}

export const Settings: React.FC<SettingsProps> = ({ radius, setRadius, unit, setUnit }) => {
  const displayValue = unit === 'km' ? radius / 1000 : radius;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (isNaN(val)) return;

    if (unit === 'km') {
      setRadius(Math.min(val * 1000, 7000));
    } else {
      setRadius(Math.min(val, 7000));
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-6">
      <h2 className="text-xl font-bold mb-4">Settings</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Radius (Max 7km)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={unit === 'km' ? 0.1 : 100}
              max={unit === 'km' ? 7 : 7000}
              step={unit === 'km' ? 0.1 : 50}
              value={displayValue}
              onChange={handleChange}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="font-bold text-lg w-20 text-center">
              {displayValue} {unit}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Preferred Unit
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setUnit('m')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                unit === 'm' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Meters (m)
            </button>
            <button
              onClick={() => setUnit('km')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                unit === 'km' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Kilometers (km)
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg text-sm text-blue-700">
        <p>Changes are saved automatically to your device.</p>
      </div>
    </div>
  );
};
