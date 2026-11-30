import { useCallback, useEffect, useState } from 'react';
import { useMovieContext } from './useMovieContext';
import { getMovieById } from '../services/omdbService';

/**
 * Custom hook Server State untuk mengambil detail film berdasarkan IMDb ID.
 * @param {string} imdbID
 */
export function useMovieDetail(imdbID) {
  const { apiKey } = useMovieContext();

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDetail() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getMovieById({
          imdbID,
          apiKey,
          signal: controller.signal,
        });
        setMovie(data);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
          return;
        }
        setMovie(null);
        setError({
          message: err.message || 'Gagal memuat detail film.',
          code: err.code || 'API_ERROR',
        });
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchDetail();

    return () => controller.abort();
  }, [imdbID, apiKey, reloadTick]);

  return {
    movie,
    isLoading,
    error,
    refetch,
  };
}
