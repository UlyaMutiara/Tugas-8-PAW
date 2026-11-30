import { ArrowUpDown, Calendar, Filter, RotateCcw, Search } from 'lucide-react';

const QUICK_TOPICS = ['Batman', 'Interstellar', 'Avengers', 'Spider-Man', 'Harry Potter', 'Dune'];

export function SearchFilterBar({
  searchInput,
  onSearchInputChange,
  typeFilter,
  onTypeChange,
  yearFilter,
  onYearChange,
  sortBy,
  onSortChange,
  onQuickSearch,
  onResetFilters,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(searchInput);
  };

  return (
    <section className="search-panel" aria-label="Pencarian dan Filter Film">
      <form className="search-panel__form" onSubmit={handleFormSubmit}>
        <div className="search-input-wrap">
          <Search size={18} className="search-input-wrap__icon" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Cari judul film atau serial (contoh: Interstellar, Inception, Naruto)..."
            aria-label="Kata kunci judul film"
          />
        </div>
        <button type="submit" className="btn btn--primary">
          Cari Film
        </button>
      </form>

      <div className="search-panel__controls">
        <div className="control-group">
          <label htmlFor="filter-type">
            <Filter size={14} /> Kategori
          </label>
          <select
            id="filter-type"
            value={typeFilter}
            onChange={(e) => onTypeChange(e.target.value)}
          >
            <option value="all">Semua Tipe</option>
            <option value="movie">Film (Movie)</option>
            <option value="series">Serial (Series)</option>
            <option value="episode">Episode</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="filter-year">
            <Calendar size={14} /> Tahun Rilis
          </label>
          <input
            id="filter-year"
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={yearFilter}
            onChange={(e) => onYearChange(e.target.value.replace(/\D/g, ''))}
            placeholder="Semua tahun (misal 2023)"
          />
        </div>

        <div className="control-group">
          <label htmlFor="sort-by">
            <ArrowUpDown size={14} /> Urutkan
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="relevance">Relevansi OMDb</option>
            <option value="title-asc">Judul (A – Z)</option>
            <option value="title-desc">Judul (Z – A)</option>
            <option value="year-desc">Tahun (Terbaru)</option>
            <option value="year-asc">Tahun (Terlama)</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn--ghost btn--reset"
          onClick={onResetFilters}
          title="Reset filter ke pengaturan awal"
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </div>

      <div className="quick-chips" aria-label="Pencarian populer">
        <span className="quick-chips__label">Populer:</span>
        {QUICK_TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            className={`chip ${searchInput.toLowerCase() === topic.toLowerCase() ? 'chip--active' : ''}`}
            onClick={() => onQuickSearch(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
    </section>
  );
}
