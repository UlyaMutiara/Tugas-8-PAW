import { useEffect, useState } from 'react';
import { KeyRound, Sparkles } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { MovieCard } from '../components/MovieCard';
import { Pagination } from '../components/Pagination';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { EmptyState, ErrorBanner, LoadingGrid } from '../components/StatusMessage';
import { useMovieContext } from '../hooks/useMovieContext';
import { useDebounce } from '../hooks/useDebounce';
import { useMovies } from '../hooks/useMovies';

const DEFAULT_QUERY = 'batman';

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { apiKey, openApiModal } = useMovieContext();

  // URL State: seluruh parameter pencarian, filter, sorting, dan halaman disimpan di URL
  const urlQuery = searchParams.has('q') ? searchParams.get('q') || '' : DEFAULT_QUERY;
  const typeFilter = searchParams.get('type') || 'all';
  const yearFilter = searchParams.get('year') || '';
  const sortBy = searchParams.get('sort') || 'relevance';
  const currentPage = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const debouncedSearch = useDebounce(searchInput, 450);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearchInput(urlQuery);
  }

  useEffect(() => {
    if (debouncedSearch === urlQuery) return;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('q', debouncedSearch);
      next.set('page', '1');
      return next;
    });
  }, [debouncedSearch, urlQuery, setSearchParams]);

  const { movies, totalResults, totalPages, isLoading, error, isEmpty, refetch } = useMovies({
    query: urlQuery,
    type: typeFilter,
    year: yearFilter,
    page: currentPage,
    sortBy,
  });

  const updateUrlParam = (updates) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([key, val]) => {
        if (val === '' || val === null || val === undefined) {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });
      return next;
    });
  };

  const handleQuickSearch = (keyword) => {
    setSearchInput(keyword);
    updateUrlParam({ q: keyword, page: 1 });
  };

  const handleResetFilters = () => {
    setSearchInput(DEFAULT_QUERY);
    setSearchParams({
      q: DEFAULT_QUERY,
      type: 'all',
      sort: 'relevance',
      page: '1',
    });
  };

  return (
    <div className="page-stack">
      <section className="hero-banner">
        <div className="hero-banner__badge">
          <Sparkles size={14} />
          <span>Terhubung ke OMDb Public API</span>
        </div>
        <h1>Jelajahi Katalog Film &amp; Serial Dunia</h1>
        <p>
          Cari ribuan judul film, filter berdasarkan kategori dan tahun rilis, simpan ke
          watchlist pribadi, dan catat ulasan Anda.
        </p>
      </section>

      {!apiKey && (
        <div className="api-notice">
          <div>
            <strong>OMDb API Key belum aktif.</strong> Masukkan API Key gratis Anda agar katalog
            film dapat dimuat dari server OMDb.
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={openApiModal}>
            <KeyRound size={15} />
            <span>Atur API Key</span>
          </button>
        </div>
      )}

      <SearchFilterBar
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        typeFilter={typeFilter}
        onTypeChange={(val) => updateUrlParam({ type: val, page: 1 })}
        yearFilter={yearFilter}
        onYearChange={(val) => updateUrlParam({ year: val, page: 1 })}
        sortBy={sortBy}
        onSortChange={(val) => updateUrlParam({ sort: val })}
        onQuickSearch={handleQuickSearch}
        onResetFilters={handleResetFilters}
      />

      <section aria-live="polite">
        {!isLoading && !error && movies.length > 0 && (
          <div className="results-summary">
            <span>
              Menampilkan <strong>{movies.length}</strong> film pada halaman{' '}
              <strong>{currentPage}</strong> dari total <strong>{totalResults}</strong> hasil untuk
              &ldquo;{urlQuery}&rdquo;
            </span>
          </div>
        )}

        {isLoading && <LoadingGrid count={8} />}

        {!isLoading && error && (
          <ErrorBanner
            message={error.message}
            code={error.code}
            onRetry={refetch}
            onOpenApiModal={openApiModal}
          />
        )}

        {!isLoading && !error && !urlQuery.trim() && (
          <EmptyState
            title="Masukkan Kata Kunci Pencarian"
            description="Ketik judul film atau serial pada kolom pencarian di atas, atau pilih salah satu topik populer."
            action={
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => handleQuickSearch(DEFAULT_QUERY)}
              >
                Tampilkan Film Batman
              </button>
            }
          />
        )}

        {!isLoading && !error && urlQuery.trim() && isEmpty && (
          <EmptyState
            title="Film Tidak Ditemukan"
            description={`Tidak ada hasil yang cocok untuk "${urlQuery}"${yearFilter ? ` pada tahun ${yearFilter}` : ''}. Coba kata kunci atau filter lain.`}
            action={
              <button type="button" className="btn btn--secondary" onClick={handleResetFilters}>
                Reset Pencarian
              </button>
            }
          />
        )}

        {!isLoading && !error && movies.length > 0 && (
          <>
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalResults={totalResults}
              onPageChange={(nextPage) => {
                updateUrlParam({ page: nextPage });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        )}
      </section>
    </div>
  );
}
