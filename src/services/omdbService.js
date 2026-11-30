import axios from 'axios';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';

const omdbClient = axios.create({
  baseURL: OMDB_BASE_URL,
  timeout: 10000,
});

export class OmdbApiError extends Error {
  constructor(message, code = 'API_ERROR') {
    super(message);
    this.name = 'OmdbApiError';
    this.code = code;
  }
}

/**
 * Mencari daftar film dari OMDb API.
 * @param {object} params
 * @param {string} params.query - Kata kunci pencarian
 * @param {string} [params.type] - Filter tipe (all, movie, series, episode)
 * @param {string} [params.year] - Filter tahun rilis
 * @param {number} [params.page] - Nomor halaman (1-100)
 * @param {string} params.apiKey - OMDb API Key
 * @param {AbortSignal} [params.signal] - Signal untuk pembatalan request
 */
export async function searchMovies({ query, type = 'all', year = '', page = 1, apiKey, signal }) {
  if (!apiKey || apiKey === 'your_omdb_api_key_here') {
    throw new OmdbApiError(
      'OMDb API Key belum diatur. Silakan masukkan API Key Anda untuk mengambil data film.',
      'MISSING_API_KEY'
    );
  }

  const trimmedQuery = (query || '').trim();
  if (!trimmedQuery) {
    return { movies: [], totalResults: 0, isEmpty: true };
  }

  const params = {
    apikey: apiKey.trim(),
    s: trimmedQuery,
    page,
  };

  if (type && type !== 'all') {
    params.type = type;
  }

  if (year && /^\d{4}$/.test(year.trim())) {
    params.y = year.trim();
  }

  try {
    const response = await omdbClient.get('/', { params, signal });
    const data = response.data;

    if (data.Response === 'False') {
      const errorMsg = data.Error || 'Gagal mengambil data dari OMDb API.';

      if (errorMsg === 'Movie not found!') {
        return { movies: [], totalResults: 0, isEmpty: true };
      }

      if (errorMsg === 'Too many results.') {
        throw new OmdbApiError(
          'Hasil terlalu banyak. Gunakan kata kunci yang lebih spesifik (minimal 3 karakter).',
          'TOO_MANY_RESULTS'
        );
      }

      if (errorMsg.toLowerCase().includes('api key')) {
        throw new OmdbApiError(
          `API Key tidak valid: ${errorMsg}. Periksa kembali API Key OMDb Anda.`,
          'INVALID_API_KEY'
        );
      }

      throw new OmdbApiError(errorMsg, 'OMDB_RESPONSE_ERROR');
    }

    const movies = Array.isArray(data.Search) ? data.Search : [];
    const totalResults = Number.parseInt(data.totalResults, 10) || movies.length;

    return {
      movies,
      totalResults,
      isEmpty: movies.length === 0,
    };
  } catch (error) {
    if (axios.isCancel(error) || error.name === 'CanceledError') {
      throw error;
    }

    if (error instanceof OmdbApiError) {
      throw error;
    }

    if (error.response?.status === 401) {
      throw new OmdbApiError(
        'Akses ditolak (401). OMDb API Key tidak valid atau belum diaktivasi.',
        'INVALID_API_KEY'
      );
    }

    throw new OmdbApiError(
      'Gagal terhubung ke server OMDb API. Periksa koneksi internet Anda dan coba lagi.',
      'NETWORK_ERROR'
    );
  }
}

/**
 * Mengambil detail lengkap film berdasarkan IMDb ID.
 * @param {object} params
 * @param {string} params.imdbID - ID film IMDb (contoh: tt0468569)
 * @param {string} params.apiKey - OMDb API Key
 * @param {AbortSignal} [params.signal] - Signal untuk pembatalan request
 */
export async function getMovieById({ imdbID, apiKey, signal }) {
  if (!apiKey || apiKey === 'your_omdb_api_key_here') {
    throw new OmdbApiError(
      'OMDb API Key belum diatur. Silakan masukkan API Key Anda terlebih dahulu.',
      'MISSING_API_KEY'
    );
  }

  if (!imdbID) {
    throw new OmdbApiError('ID film tidak valid.', 'INVALID_ID');
  }

  try {
    const response = await omdbClient.get('/', {
      params: {
        apikey: apiKey.trim(),
        i: imdbID,
        plot: 'full',
      },
      signal,
    });

    const data = response.data;

    if (data.Response === 'False') {
      const errorMsg = data.Error || 'Film tidak ditemukan.';
      if (errorMsg.toLowerCase().includes('api key')) {
        throw new OmdbApiError(
          `API Key tidak valid: ${errorMsg}`,
          'INVALID_API_KEY'
        );
      }
      throw new OmdbApiError(errorMsg, 'NOT_FOUND');
    }

    return data;
  } catch (error) {
    if (axios.isCancel(error) || error.name === 'CanceledError') {
      throw error;
    }

    if (error instanceof OmdbApiError) {
      throw error;
    }

    if (error.response?.status === 401) {
      throw new OmdbApiError(
        'Akses ditolak (401). OMDb API Key tidak valid atau belum diaktivasi.',
        'INVALID_API_KEY'
      );
    }

    throw new OmdbApiError(
      'Gagal memuat detail film dari OMDb API. Silakan coba lagi.',
      'NETWORK_ERROR'
    );
  }
}
