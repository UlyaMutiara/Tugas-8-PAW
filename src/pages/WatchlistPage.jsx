import { useMemo, useState } from 'react';
import { Bookmark, Film, NotebookPen, Search, Star, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MovieCard } from '../components/MovieCard';
import { MovieNoteForm } from '../components/MovieNoteForm';
import { EmptyState } from '../components/StatusMessage';
import { useMovieContext } from '../hooks/useMovieContext';
import { formatMediaType, sortNotes } from '../utils/movieHelpers';

export function WatchlistPage() {
  const { watchlist, movieNotes, addNote, updateNoteStatus, deleteNote } = useMovieContext();

  // Local State: filter & sort untuk catatan pribadi di halaman Watchlist
  const [noteSearch, setNoteSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [noteSort, setNoteSort] = useState('newest');
  const [activeTab, setActiveTab] = useState('all');

  const filteredNotes = useMemo(() => {
    const query = noteSearch.trim().toLowerCase();
    const filtered = movieNotes.filter((note) => {
      const matchesStatus = statusFilter === 'Semua' || note.status === statusFilter;
      const matchesQuery =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.review.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
    return sortNotes(filtered, noteSort);
  }, [movieNotes, noteSearch, statusFilter, noteSort]);

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <h1>Watchlist &amp; Catatan Film Saya</h1>
          <p>
            Kelola film yang Anda simpan dari OMDb serta tulis catatan atau ulasan pribadi Anda
            secara lokal.
          </p>
        </div>

        <div className="tab-switcher" role="tablist" aria-label="Tampilan koleksi">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`tab-btn ${activeTab === 'all' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            Semua
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'watchlist'}
            className={`tab-btn ${activeTab === 'watchlist' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('watchlist')}
          >
            Watchlist ({watchlist.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            className={`tab-btn ${activeTab === 'notes' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            Catatan ({movieNotes.length})
          </button>
        </div>
      </section>

      {(activeTab === 'all' || activeTab === 'watchlist') && (
        <section className="section-block">
          <div className="section-heading">
            <Bookmark size={20} className="text-accent" />
            <h2>Watchlist dari OMDb ({watchlist.length})</h2>
          </div>

          {watchlist.length === 0 ? (
            <EmptyState
              title="Watchlist Masih Kosong"
              description="Simpan film favorit Anda dari halaman Katalog atau Detail Film agar muncul di sini."
              action={
                <Link to="/" className="btn btn--primary">
                  <Film size={16} />
                  <span>Jelajahi Katalog Film</span>
                </Link>
              }
            />
          ) : (
            <div className="movie-grid">
              {watchlist.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}
        </section>
      )}

      {(activeTab === 'all' || activeTab === 'notes') && (
        <section className="section-block">
          <div className="section-heading">
            <NotebookPen size={20} className="text-accent" />
            <h2>Catatan &amp; Ulasan Pribadi ({movieNotes.length})</h2>
          </div>

          <MovieNoteForm onSubmitNote={addNote} />

          <div className="notes-toolbar">
            <div className="search-input-wrap">
              <Search size={16} className="search-input-wrap__icon" />
              <input
                type="search"
                value={noteSearch}
                onChange={(e) => setNoteSearch(e.target.value)}
                placeholder="Cari di catatan saya..."
                aria-label="Cari catatan film"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter status tonton"
            >
              <option value="Semua">Semua Status</option>
              <option value="Ingin Ditonton">Ingin Ditonton</option>
              <option value="Sedang Ditonton">Sedang Ditonton</option>
              <option value="Sudah Ditonton">Sudah Ditonton</option>
            </select>

            <select
              value={noteSort}
              onChange={(e) => setNoteSort(e.target.value)}
              aria-label="Urutkan catatan"
            >
              <option value="newest">Terbaru</option>
              <option value="rating-desc">Rating Tertinggi</option>
              <option value="rating-asc">Rating Terendah</option>
              <option value="title-asc">Judul (A – Z)</option>
            </select>
          </div>

          {filteredNotes.length === 0 ? (
            <EmptyState
              title="Belum Ada Catatan yang Cocok"
              description="Gunakan formulir di atas untuk menambahkan catatan film baru atau ubah filter pencarian Anda."
            />
          ) : (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <article key={note.id} className="note-card">
                  <div className="note-card__top">
                    <div>
                      <span className="pill">{formatMediaType(note.category)}</span>
                      <span className="pill">{note.year}</span>
                    </div>
                    <span className="note-card__rating">
                      <Star size={14} className="text-accent" /> {note.rating}/10
                    </span>
                  </div>

                  <h3 className="note-card__title">
                    {note.imdbID ? (
                      <Link to={`/film/${note.imdbID}`} className="inline-link">
                        {note.title}
                      </Link>
                    ) : (
                      note.title
                    )}
                  </h3>

                  <p className="note-card__review">{note.review}</p>

                  <div className="note-card__footer">
                    <select
                      className="status-select"
                      value={note.status}
                      onChange={(e) => updateNoteStatus(note.id, e.target.value)}
                      aria-label={`Ubah status ${note.title}`}
                    >
                      <option value="Ingin Ditonton">Ingin Ditonton</option>
                      <option value="Sedang Ditonton">Sedang Ditonton</option>
                      <option value="Sudah Ditonton">Sudah Ditonton</option>
                    </select>

                    <button
                      type="button"
                      className="btn btn--ghost btn--xs text-danger"
                      onClick={() => deleteNote(note.id)}
                    >
                      <Trash2 size={14} />
                      <span>Hapus</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
