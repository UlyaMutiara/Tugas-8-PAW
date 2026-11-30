import { ChevronLeft, ChevronRight } from 'lucide-react';

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('...');
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  if (end < totalPages - 1) pages.push('...');
  pages.push(totalPages);

  return pages;
}

export function Pagination({ currentPage, totalPages, totalResults, onPageChange }) {
  if (totalPages <= 1) return null;

  const pageItems = buildPageNumbers(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Navigasi halaman film">
      <div className="pagination__info">
        Halaman <strong>{currentPage}</strong> dari <strong>{totalPages}</strong> ({totalResults}{' '}
        hasil ditemukan)
      </div>

      <div className="pagination__buttons">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={16} />
          <span>Sebelumnya</span>
        </button>

        <div className="pagination__numbers">
          {pageItems.map((item, idx) =>
            item === '...' ? (
              <span key={`dots-${idx}`} className="pagination__dots">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={`pagination__page-btn ${item === currentPage ? 'pagination__page-btn--active' : ''}`}
                onClick={() => onPageChange(item)}
                aria-current={item === currentPage ? 'page' : undefined}
              >
                {item}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className="btn btn--secondary btn--sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <span>Berikutnya</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
}
