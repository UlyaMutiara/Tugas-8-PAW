import { useState } from 'react';
import { Bookmark, BookmarkCheck, Calendar, Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMovieContext } from '../hooks/useMovieContext';
import { formatMediaType, hasValidPoster } from '../utils/movieHelpers';

export function MovieCard({ movie }) {
  const [imgFailed, setImgFailed] = useState(false);
  const { isInWatchlist, toggleWatchlist } = useMovieContext();

  const saved = isInWatchlist(movie.imdbID);
  const showPoster = hasValidPoster(movie.Poster) && !imgFailed;

  return (
    <article className="movie-card">
      <Link to={`/film/${movie.imdbID}`} className="movie-card__poster-link">
        {showPoster ? (
          <img
            src={movie.Poster}
            alt={`Poster ${movie.Title}`}
            loading="lazy"
            className="movie-card__poster"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="movie-card__poster-fallback">
            <Film size={36} />
            <span>Poster Tidak Tersedia</span>
          </div>
        )}
        <span className="movie-card__type-badge">{formatMediaType(movie.Type)}</span>
      </Link>

      <div className="movie-card__body">
        <div className="movie-card__meta">
          <span className="movie-card__year">
            <Calendar size={13} />
            {movie.Year || 'N/A'}
          </span>
          <span className="movie-card__id">{movie.imdbID}</span>
        </div>

        <Link to={`/film/${movie.imdbID}`} className="movie-card__title" title={movie.Title}>
          {movie.Title}
        </Link>

        <div className="movie-card__footer">
          <Link to={`/film/${movie.imdbID}`} className="btn btn--secondary btn--sm">
            Lihat Detail
          </Link>
          <button
            type="button"
            className={`btn btn--sm ${saved ? 'btn--saved' : 'btn--ghost'}`}
            onClick={() => toggleWatchlist(movie)}
            aria-label={saved ? `Hapus ${movie.Title} dari watchlist` : `Simpan ${movie.Title} ke watchlist`}
          >
            {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            <span>{saved ? 'Tersimpan' : 'Watchlist'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
