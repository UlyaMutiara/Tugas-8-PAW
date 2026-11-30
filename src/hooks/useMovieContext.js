import { useContext } from 'react';
import { MovieContext } from '../context/movieContextValue';

export function useMovieContext() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext harus digunakan di dalam MovieProvider.');
  }
  return context;
}
