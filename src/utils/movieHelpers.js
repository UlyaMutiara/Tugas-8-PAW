/**
 * Mengambil angka tahun pertama dari string tahun OMDb (misal "2019–2023" -> 2019).
 * @param {string} yearStr
 * @returns {number}
 */
export function parseReleaseYear(yearStr) {
  if (!yearStr) return 0;
  const match = String(yearStr).match(/\d{4}/);
  return match ? Number.parseInt(match[0], 10) : 0;
}

/**
 * Mengurutkan array film berdasarkan opsi sort yang dipilih.
 * @param {Array} movies
 * @param {string} sortBy
 * @returns {Array}
 */
export function sortMovies(movies, sortBy) {
  if (!Array.isArray(movies)) return [];
  const copy = [...movies];

  switch (sortBy) {
    case 'title-asc':
      return copy.sort((a, b) => (a.Title || '').localeCompare(b.Title || '', 'id'));
    case 'title-desc':
      return copy.sort((a, b) => (b.Title || '').localeCompare(a.Title || '', 'id'));
    case 'year-desc':
      return copy.sort((a, b) => parseReleaseYear(b.Year) - parseReleaseYear(a.Year));
    case 'year-asc':
      return copy.sort((a, b) => parseReleaseYear(a.Year) - parseReleaseYear(b.Year));
    case 'relevance':
    default:
      return copy;
  }
}

/**
 * Mengurutkan daftar catatan/ulasan lokal.
 * @param {Array} notes
 * @param {string} sortBy
 * @returns {Array}
 */
export function sortNotes(notes, sortBy) {
  if (!Array.isArray(notes)) return [];
  const copy = [...notes];

  switch (sortBy) {
    case 'rating-desc':
      return copy.sort((a, b) => Number(b.rating) - Number(a.rating));
    case 'rating-asc':
      return copy.sort((a, b) => Number(a.rating) - Number(b.rating));
    case 'title-asc':
      return copy.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'id'));
    case 'newest':
    default:
      return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

/**
 * Menerjemahkan tipe OMDb ke label Bahasa Indonesia yang rapi.
 * @param {string} type
 * @returns {string}
 */
export function formatMediaType(type) {
  const labels = {
    movie: 'Film',
    series: 'Serial',
    episode: 'Episode',
    documentary: 'Dokumenter',
    animation: 'Animasi',
  };
  return labels[String(type).toLowerCase()] || 'Film';
}

/**
 * Mengecek apakah URL poster valid (bukan N/A).
 * @param {string} posterUrl
 * @returns {boolean}
 */
export function hasValidPoster(posterUrl) {
  return Boolean(posterUrl && posterUrl !== 'N/A' && posterUrl.startsWith('http'));
}
