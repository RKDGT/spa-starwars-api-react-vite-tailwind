import { useState, useEffect, useMemo } from 'react';
import { FilmCard } from './FilmCard';
import { getFilms } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';
import type { Film } from '../../types/swapi';

interface FilmsListProps {
  search: string;
}

export function FilmsList({ search }: FilmsListProps) {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const data = await getFilms();
        setFilms(data.sort((a, b) => a.episode_id - b.episode_id));
      } catch (err) {
        setError('Failed to fetch films');
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  const filteredFilms = useMemo(() => {
    if (!debouncedSearch.trim()) return films;
    const query = debouncedSearch.toLowerCase().trim();

    return films.filter((film) => {
      if (`episode ${film.episode_id} ${film.title.toLowerCase()}`.includes(query)) return true;
      return false;
    });
  }, [films, debouncedSearch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-saber-yellow border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-saber-red text-lg">
        {error}
      </div>
    );
  }

  if (filteredFilms.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 text-lg">
        No films found matching "{debouncedSearch}"
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredFilms.map((film) => (
        <FilmCard key={film.episode_id} film={film} />
      ))}
    </div>
  );
}
