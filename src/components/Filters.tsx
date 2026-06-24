import React from 'react';

interface FiltersProps {
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
}

const CATEGORIES = [
  { id: 'restaurant', label: 'Restaurants' },
  { id: 'cafe', label: 'Cafes' },
  { id: 'fast_food', label: 'Fast Food' },
  { id: 'bar', label: 'Bars & Pubs' },
  { id: 'ice_cream', label: 'Ice Cream' },
];

export const Filters: React.FC<FiltersProps> = ({ selectedCategories, toggleCategory }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => toggleCategory(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            selectedCategories.includes(cat.id)
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
};
