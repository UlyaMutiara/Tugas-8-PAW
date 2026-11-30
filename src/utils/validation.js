const CURRENT_MAX_YEAR = new Date().getFullYear() + 5;

/**
 * Validasi input formulir catatan/ulasan film.
 * @param {object} values
 * @returns {object} Object berisi pesan error per field
 */
export function validateMovieNoteForm(values) {
  const errors = {};

  const title = (values.title || '').trim();
  if (!title) {
    errors.title = 'Judul film wajib diisi.';
  } else if (title.length < 2) {
    errors.title = 'Judul film minimal 2 karakter.';
  } else if (title.length > 100) {
    errors.title = 'Judul film maksimal 100 karakter.';
  }

  const yearStr = String(values.year || '').trim();
  const yearNum = Number.parseInt(yearStr, 10);
  if (!yearStr) {
    errors.year = 'Tahun rilis wajib diisi.';
  } else if (!/^\d{4}$/.test(yearStr) || yearNum < 1888 || yearNum > CURRENT_MAX_YEAR) {
    errors.year = `Tahun rilis harus berupa 4 digit antara 1888 dan ${CURRENT_MAX_YEAR}.`;
  }

  const ratingNum = Number(values.rating);
  if (values.rating === '' || values.rating === null || values.rating === undefined) {
    errors.rating = 'Rating pribadi wajib diisi.';
  } else if (Number.isNaN(ratingNum) || ratingNum < 1 || ratingNum > 10) {
    errors.rating = 'Rating harus bernilai antara 1 hingga 10.';
  }

  if (!values.status) {
    errors.status = 'Status tonton wajib dipilih.';
  }

  const review = (values.review || '').trim();
  if (!review) {
    errors.review = 'Catatan atau ulasan wajib diisi.';
  } else if (review.length < 10) {
    errors.review = 'Catatan minimal 10 karakter agar ulasan lebih informatif.';
  } else if (review.length > 500) {
    errors.review = 'Catatan maksimal 500 karakter.';
  }

  return errors;
}
