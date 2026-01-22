'use client';

import { FilmType } from '@/types';
import { GENRE_COLORS, DEFAULT_TEXT_COLOR } from '@/constants/genres';

interface FilterBarProps {
  selectedFilters: FilmType[];
  onFilterChange: (filters: FilmType[]) => void;
}

const genres: { value: FilmType; label: string; color: string }[] = [
  { value: 'боевик', label: 'Боевик', color: `bg-${GENRE_COLORS['боевик']}` },
  { value: 'триллер', label: 'Триллер', color: `bg-${GENRE_COLORS['триллер']}` },
  { value: 'комедия', label: 'Комедия', color: `bg-${GENRE_COLORS['комедия']}` },
  { value: 'драма', label: 'Драма', color: `bg-gray-900` },
];

export default function FilterBar({ selectedFilters, onFilterChange }: FilterBarProps) {
  const handleFilterToggle = (genre: FilmType) => {
    const newFilters = selectedFilters.includes(genre)
      ? selectedFilters.filter(f => f !== genre)
      : [...selectedFilters, genre];
    onFilterChange(newFilters);
  };

  return (
    <div className="flex gap-6 items-center flex-wrap">
      {genres.map(genre => (
        <label key={genre.value} className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={selectedFilters.includes(genre.value)}
            onChange={() => handleFilterToggle(genre.value)}
            className="hidden"
          />
          <div className={`w-5 h-5 rounded-full ${genre.color} flex items-center justify-center transition-transform ${selectedFilters.includes(genre.value) ? 'scale-110' : ''}`}>
            {selectedFilters.includes(genre.value) && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium text-gray-700">{genre.label}</span>
        </label>
      ))}
    </div>
  );
}
