import { useState } from 'react';
import { CheckCircle2, PlusCircle } from 'lucide-react';
import { validateMovieNoteForm } from '../utils/validation';

const INITIAL_VALUES = {
  title: '',
  year: '',
  category: 'movie',
  status: 'Ingin Ditonton',
  rating: '8',
  review: '',
};

function getInitialValues(initialMovie) {
  if (!initialMovie) return INITIAL_VALUES;
  const matchedYear = String(initialMovie.Year || '').match(/\d{4}/);
  return {
    title: initialMovie.Title || '',
    year: matchedYear ? matchedYear[0] : '',
    category: initialMovie.Type || 'movie',
    status: 'Sudah Ditonton',
    rating: '8',
    review: '',
  };
}

export function MovieNoteForm({ initialMovie = null, onSubmitNote, heading = 'Tambah Catatan & Ulasan Film' }) {
  // Form State: controlled components untuk seluruh input formulir
  const [values, setValues] = useState(() => getInitialValues(initialMovie));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateMovieNoteForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }

    if (submittedMessage) {
      setSubmittedMessage('');
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateMovieNoteForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {
      title: true,
      year: true,
      category: true,
      status: true,
      rating: true,
      review: true,
    };
    setTouched(allTouched);

    const validationErrors = validateMovieNoteForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmitNote({
      ...values,
      imdbID: initialMovie?.imdbID || '',
    });

    setValues((prev) => ({
      ...getInitialValues(initialMovie),
      title: initialMovie ? prev.title : '',
      year: initialMovie ? prev.year : '',
      review: '',
    }));
    setTouched({});
    setErrors({});
    setSubmittedMessage('Catatan film berhasil disimpan ke daftar lokal!');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="note-form__header">
        <h3>{heading}</h3>
        <p>Semua kolom bertanda (*) wajib diisi dan divalidasi sebelum disimpan.</p>
      </div>

      {submittedMessage && (
        <div className="alert-success" role="status">
          <CheckCircle2 size={18} />
          <span>{submittedMessage}</span>
        </div>
      )}

      <div className="note-form__grid">
        <div className="form-field">
          <label htmlFor="note-title">Judul Film *</label>
          <input
            id="note-title"
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Contoh: Interstellar"
            className={errors.title && touched.title ? 'input--invalid' : ''}
          />
          {errors.title && touched.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="note-year">Tahun Rilis *</label>
          <input
            id="note-year"
            name="year"
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={values.year}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Contoh: 2014"
            className={errors.year && touched.year ? 'input--invalid' : ''}
          />
          {errors.year && touched.year && <span className="field-error">{errors.year}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="note-category">Kategori</label>
          <select
            id="note-category"
            name="category"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="movie">Film</option>
            <option value="series">Serial</option>
            <option value="animation">Animasi</option>
            <option value="documentary">Dokumenter</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="note-status">Status Tonton *</label>
          <select
            id="note-status"
            name="status"
            value={values.status}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="Ingin Ditonton">Ingin Ditonton</option>
            <option value="Sedang Ditonton">Sedang Ditonton</option>
            <option value="Sudah Ditonton">Sudah Ditonton</option>
          </select>
          {errors.status && touched.status && <span className="field-error">{errors.status}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="note-rating">Rating Pribadi (1–10) *</label>
          <input
            id="note-rating"
            name="rating"
            type="number"
            min="1"
            max="10"
            step="0.5"
            value={values.rating}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.rating && touched.rating ? 'input--invalid' : ''}
          />
          {errors.rating && touched.rating && <span className="field-error">{errors.rating}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="note-review">Catatan / Ulasan Pribadi * (min. 10 karakter)</label>
        <textarea
          id="note-review"
          name="review"
          rows={3}
          value={values.review}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tulis kesan, alasan ingin menonton, atau ulasan singkat Anda tentang film ini..."
          className={errors.review && touched.review ? 'input--invalid' : ''}
        />
        <div className="field-meta">
          {errors.review && touched.review ? (
            <span className="field-error">{errors.review}</span>
          ) : (
            <span className="field-hint">Minimal 10 karakter</span>
          )}
          <span className="field-counter">{values.review.length}/500</span>
        </div>
      </div>

      <div className="note-form__actions">
        <button type="submit" className="btn btn--primary">
          <PlusCircle size={17} />
          <span>Simpan Catatan</span>
        </button>
      </div>
    </form>
  );
}
