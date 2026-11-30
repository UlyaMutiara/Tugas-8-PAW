import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookmarkCheck,
  Clock,
  Film,
  Globe,
  Star,
  Trash2,
  Users,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MovieNoteForm } from '../components/MovieNoteForm';
import { ErrorBanner, LoadingSpinner } from '../components/StatusMessage';
import { useMovieContext } from '../hooks/useMovieContext';
import { useMovieDetail } from '../hooks/useMovieDetail';
import { formatMediaType, hasValidPoster } from '../utils/movieHelpers';

export function MovieDetailPage() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [imgFailed, setImgFailed] = useState(false);

  const { movie, isLoading, error, refetch } = useMovieDetail(imdbID);
  const { isInWatchlist, toggleWatchlist, movieNotes, addNote, deleteNote, openApiModal } =
    useMovieContext();

  const relatedNotes = movieNotes.filter((note) => note.imdbID === imdbID);

  if (isLoading) {
    return <LoadingSpinner label="Mengambil informasi lengkap film dari OMDb API..." />;
  }

  if (error) {
    return (
      <div className="page-stack">
        <div>
          <button type="button" className="btn btn--ghost" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} />
            <span>Kembali</span>
          </button>
        </div>
        <ErrorBanner
          message={error.message}
          code={error.code}
          onRetry={refetch}
          onOpenApiModal={openApiModal}
        />
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const saved = isInWatchlist(movie.imdbID);
  const showPoster = hasValidPoster(movie.Poster) && !imgFailed;
  const genres = movie.Genre && movie.Genre !== 'N/A' ? movie.Genre.split(',').map((g) => g.trim()) : [];

  return (
    <div className="page-stack">
      <div className="detail-topbar">
        <button type="button" className="btn btn--ghost" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Kembali ke Katalog</span>
        </button>
        <Link to="/watchlist" className="btn btn--secondary btn--sm">
          Lihat Watchlist &amp; Catatan
        </Link>
      </div>

      <article className="detail-hero">
        <div className="detail-hero__poster-col">
          {showPoster ? (
            <img
              src={movie.Poster}
              alt={`Poster ${movie.Title}`}
              className="detail-hero__poster"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="detail-hero__poster-fallback">
              <Film size={48} />
              <span>Poster Tidak Tersedia</span>
            </div>
          )}
        </div>

        <div className="detail-hero__info-col">
          <div className="detail-hero__badges">
            <span className="pill pill--accent">{formatMediaType(movie.Type)}</span>
            {movie.Rated && movie.Rated !== 'N/A' && <span className="pill">{movie.Rated}</span>}
            <span className="pill">{movie.Year}</span>
            {movie.Runtime && movie.Runtime !== 'N/A' && (
              <span className="pill">
                <Clock size={13} /> {movie.Runtime}
              </span>
            )}
          </div>

          <h1 className="detail-hero__title">{movie.Title}</h1>

          <div className="detail-ratings">
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="rating-chip">
                <Star size={16} className="text-accent" />
                <span>
                  <strong>{movie.imdbRating}</strong>/10 IMDb
                </span>
                {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
                  <small>({movie.imdbVotes} suara)</small>
                )}
              </div>
            )}
            {movie.Metascore && movie.Metascore !== 'N/A' && (
              <div className="rating-chip">
                <span>Metascore:</span>
                <strong>{movie.Metascore}/100</strong>
              </div>
            )}
          </div>

          {genres.length > 0 && (
            <div className="detail-genres">
              {genres.map((genre) => (
                <span key={genre} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>
          )}

          <p className="detail-hero__plot">
            {movie.Plot && movie.Plot !== 'N/A'
              ? movie.Plot
              : 'Sinopsis belum tersedia untuk judul ini.'}
          </p>

          <div className="detail-actions">
            <button
              type="button"
              className={`btn ${saved ? 'btn--saved' : 'btn--primary'}`}
              onClick={() => toggleWatchlist(movie)}
            >
              {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              <span>{saved ? 'Tersimpan di Watchlist' : 'Tambahkan ke Watchlist'}</span>
            </button>
          </div>

          <dl className="detail-specs">
            <div>
              <dt>Sutradara</dt>
              <dd>{movie.Director || 'N/A'}</dd>
            </div>
            <div>
              <dt>Penulis</dt>
              <dd>{movie.Writer || 'N/A'}</dd>
            </div>
            <div>
              <dt>
                <Users size={14} /> Pemeran
              </dt>
              <dd>{movie.Actors || 'N/A'}</dd>
            </div>
            <div>
              <dt>Tanggal Rilis</dt>
              <dd>{movie.Released || 'N/A'}</dd>
            </div>
            <div>
              <dt>
                <Globe size={14} /> Negara &amp; Bahasa
              </dt>
              <dd>
                {movie.Country || 'N/A'} — {movie.Language || 'N/A'}
              </dd>
            </div>
            <div>
              <dt>
                <Award size={14} /> Penghargaan
              </dt>
              <dd>{movie.Awards || 'N/A'}</dd>
            </div>
            {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
              <div>
                <dt>Box Office</dt>
                <dd>{movie.BoxOffice}</dd>
              </div>
            )}
          </dl>
        </div>
      </article>

      <section className="detail-notes-section">
        <MovieNoteForm
          key={movie.imdbID}
          initialMovie={movie}
          onSubmitNote={addNote}
          heading={`Tulis Catatan / Ulasan untuk "${movie.Title}"`}
        />

        {relatedNotes.length > 0 && (
          <div className="notes-list-block">
            <h3>Catatan Anda untuk Film Ini ({relatedNotes.length})</h3>
            <div className="notes-grid">
              {relatedNotes.map((note) => (
                <article key={note.id} className="note-card">
                  <div className="note-card__top">
                    <span className="pill pill--accent">{note.status}</span>
                    <span className="note-card__rating">
                      <Star size={14} className="text-accent" /> {note.rating}/10
                    </span>
                  </div>
                  <p className="note-card__review">{note.review}</p>
                  <div className="note-card__footer">
                    <small>{new Date(note.createdAt).toLocaleDateString('id-ID')}</small>
                    <button
                      type="button"
                      className="btn btn--ghost btn--xs"
                      onClick={() => deleteNote(note.id)}
                    >
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
