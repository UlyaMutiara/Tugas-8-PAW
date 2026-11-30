import { useCallback, useEffect, useMemo, useState } from 'react';
import { MovieContext } from './movieContextValue';

const STORAGE_KEYS = {
  WATCHLIST: 'tugas8paw_watchlist_v1',
  NOTES: 'tugas8paw_notes_v1',
  API_KEY: 'tugas8paw_omdb_api_key_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function MovieProvider({ children }) {
  const envApiKey = (import.meta.env.VITE_OMDB_API_KEY || '').trim();

  const [watchlist, setWatchlist] = useState(() => readStorage(STORAGE_KEYS.WATCHLIST, []));
  const [movieNotes, setMovieNotes] = useState(() => readStorage(STORAGE_KEYS.NOTES, []));
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
    } catch {
      return '';
    }
  });
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  const apiKey = useMemo(() => {
    const candidate = (customApiKey || envApiKey || '').trim();
    if (!candidate || candidate === 'your_omdb_api_key_here') {
      return '';
    }
    return candidate;
  }, [customApiKey, envApiKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
    } catch {
      // Abaikan error kuota storage
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(movieNotes));
    } catch {
      // Abaikan error kuota storage
    }
  }, [movieNotes]);

  const saveApiKey = useCallback((newKey) => {
    const cleaned = (newKey || '').trim();
    setCustomApiKey(cleaned);
    try {
      if (cleaned) {
        window.localStorage.setItem(STORAGE_KEYS.API_KEY, cleaned);
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.API_KEY);
      }
    } catch {
      // Abaikan error storage
    }
  }, []);

  const isInWatchlist = useCallback(
    (imdbID) => watchlist.some((item) => item.imdbID === imdbID),
    [watchlist]
  );

  const toggleWatchlist = useCallback((movie) => {
    if (!movie?.imdbID) return;
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((item) => item.imdbID !== movie.imdbID);
      }
      return [
        {
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Type: movie.Type || 'movie',
          Poster: movie.Poster || 'N/A',
          addedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  }, []);

  const removeFromWatchlist = useCallback((imdbID) => {
    setWatchlist((prev) => prev.filter((item) => item.imdbID !== imdbID));
  }, []);

  const addNote = useCallback((noteInput) => {
    const newNote = {
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      imdbID: noteInput.imdbID || '',
      title: noteInput.title.trim(),
      year: String(noteInput.year).trim(),
      category: noteInput.category || 'movie',
      status: noteInput.status || 'Ingin Ditonton',
      rating: Number(noteInput.rating),
      review: noteInput.review.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setMovieNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNoteStatus = useCallback((noteId, nextStatus) => {
    setMovieNotes((prev) =>
      prev.map((note) =>
        note.id === noteId
          ? { ...note, status: nextStatus, updatedAt: new Date().toISOString() }
          : note
      )
    );
  }, []);

  const deleteNote = useCallback((noteId) => {
    setMovieNotes((prev) => prev.filter((note) => note.id !== noteId));
  }, []);

  const openApiModal = useCallback(() => setIsApiModalOpen(true), []);
  const closeApiModal = useCallback(() => setIsApiModalOpen(false), []);

  const value = useMemo(
    () => ({
      watchlist,
      movieNotes,
      apiKey,
      hasCustomApiKey: Boolean(customApiKey),
      isApiModalOpen,
      openApiModal,
      closeApiModal,
      saveApiKey,
      isInWatchlist,
      toggleWatchlist,
      removeFromWatchlist,
      addNote,
      updateNoteStatus,
      deleteNote,
    }),
    [
      watchlist,
      movieNotes,
      apiKey,
      customApiKey,
      isApiModalOpen,
      openApiModal,
      closeApiModal,
      saveApiKey,
      isInWatchlist,
      toggleWatchlist,
      removeFromWatchlist,
      addNote,
      updateNoteStatus,
      deleteNote,
    ]
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}
