import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMovieContext } from './useMovieContext';
import { searchMovies } from '../services/omdbService';
import { sortMovies } from '../utils/movieHelpers';

/**
 * Custom hook Server State untuk mengambil daftar film dari OMDb API.
 */
export function useMovies({ query, type, year, page, sortBy }) {
  const { apiKey } = useMovieContext();

  const [rawMovies, setRawMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovieList() {
      if (!query || !query.trim()) {
        setRawMovies([]);
        setTotalResults(0);
        setError(null);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await searchMovies({
          query,
          type,
          year,
          page,
          apiKey,
          signal: controller.signal,
        });

        setRawMovies(result.movies);
        setTotalResults(result.totalResults);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
          return;
        }
        setRawMovies([]);
        setTotalResults(0);
        setError({
          message: err.message || 'Terjadi kesalahan saat memuat daftar film.',
          code: err.code || 'API_ERROR',
        });
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMovieList();

    return () => controller.abort();
  }, [query, type, year, page, apiKey, reloadTick]);

  const movies = useMemo(() => sortMovies(rawMovies, sortBy), [rawMovies, sortBy]);
  const totalPages = Math.min(Math.ceil(totalResults / 10), 100);

  return {
    movies,
    totalResults,
    totalPages,
    isLoading,
    error,
    isEmpty: !isLoading && !error && movies.length === 0,
    refetch,
  };
}
