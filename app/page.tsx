'use client';

import { useEffect, useState } from 'react';
import { Film, FilmType } from '@/types';
import FilmCard from '@/components/FilmCard';
import FilterBar from '@/components/FilterBar';
import Header from '@/components/Header';
import styles from './page.module.css';

const API_URL = `${typeof window !== 'undefined' ? window.location.protocol + '//' + window.location.hostname : 'http://localhost'}:8000/films/`;

type TabType = 'all' | 'favorites' | 'add';

export default function Home() {
  const [films, setFilms] = useState<Film[]>([]);
  const [filteredFilms, setFilteredFilms] = useState<Film[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<FilmType[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  useEffect(() => {
    // Загрузка избранного из localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    // Загрузка фильмов
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setFilms(data);
        setFilteredFilms(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки фильмов:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = films;

    if (activeTab === 'favorites') {
      filtered = films.filter(film => favorites.includes(film.id));
    } else if (selectedFilters.length > 0) {
      filtered = films.filter(film => selectedFilters.includes(film.film_type));
    }

    setFilteredFilms(filtered);
  }, [selectedFilters, films, favorites, activeTab]);

  const toggleFavorite = (filmId: number) => {
    const newFavorites = favorites.includes(filmId)
      ? favorites.filter(id => id !== filmId)
      : [...favorites, filmId];
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-gray-600">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'all') setSelectedFilters([]);
        }}
      />

      {/* Заголовок и фильтры */}
      <div className={`${styles.main_container} mx-auto px-8 pt-12 pb-6`}>
        <div className="flex items-center justify-between gap-12 flex-wrap">
          <h1 className="text-4xl font-bold text-gray-900 flex-shrink-0">Фильмы</h1>
          <FilterBar 
            selectedFilters={selectedFilters}
            onFilterChange={setSelectedFilters}
          />
        </div>
      </div>

      <main className={`${styles.main_container} mx-auto px-8 pt-6 pb-12`}>
        <div className={styles.films_grid}>
          {filteredFilms.map(film => (
            <FilmCard
              key={film.id}
              film={film}
              isFavorite={favorites.includes(film.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>

        {filteredFilms.length === 0 && (
          <div className="text-center py-12 text-gray-500 text-lg">
            Фильмы не найдены
          </div>
        )}
      </main>
    </div>
  );
}
