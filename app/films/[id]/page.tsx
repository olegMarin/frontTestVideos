'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Film } from '@/types';

const API_URL = `${typeof window !== 'undefined' ? window.location.protocol + '//' + window.location.hostname : 'http://localhost'}:8000/films/`;

export default function FilmPage() {
  const params = useParams();
  const router = useRouter();
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Загрузка фильма
    fetch(`${API_URL}${params.id}`)
      .then(res => res.json())
      .then(data => {
        setFilm(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки фильма:', err);
        setLoading(false);
      });

    // Проверка избранного
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      setIsFavorite(favorites.includes(Number(params.id)));
    }
  }, [params.id]);

  const toggleFavorite = () => {
    const savedFavorites = localStorage.getItem('favorites');
    const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    const filmId = Number(params.id);
    
    const newFavorites = favorites.includes(filmId)
      ? favorites.filter((id: number) => id !== filmId)
      : [...favorites, filmId];
    
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    );
  }

  if (!film) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Фильм не найден</h1>
          <button
            onClick={() => router.push('/')}
            className="text-blue-500 hover:text-blue-600"
          >
            Вернуться к каталогу
          </button>
        </div>
      </div>
    );
  }

  const genreColors: { [key: string]: string } = {
    'боевик': 'text-orange-500 bg-orange-50',
    'триллер': 'text-green-500 bg-green-50',
    'комедия': 'text-blue-500 bg-blue-50',
    'драма': 'text-gray-500 bg-gray-50',
  };

  const genreColor = genreColors[film.film_type] || 'text-gray-500 bg-gray-50';

  return (
    <div className="min-h-screen bg-white">
      {/* Навигация */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад к каталогу
          </button>
        </div>
      </div>

      {/* Контент фильма */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Изображение */}
          <div className="relative">
            <img
              src={film.image}
              alt={film.name}
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          {/* Информация */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{film.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${genreColor}`}>
                {film.film_type}
              </span>
              <div className="flex items-center gap-2 text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{film.duration} мин</span>
              </div>
            </div>

            {/* Кнопка избранного */}
            <button
              onClick={toggleFavorite}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                isFavorite
                  ? 'bg-yellow-400 text-white hover:bg-yellow-500'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isFavorite ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  В избранном
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Добавить в избранное
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
