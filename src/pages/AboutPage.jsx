import { Code2, Database, ExternalLink, KeyRound, Layers, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMovieContext } from '../hooks/useMovieContext';

export function AboutPage() {
  const { apiKey, openApiModal } = useMovieContext();

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <h1>Tentang Aplikasi Tugas-8-PAW</h1>
          <p>
            Aplikasi katalog film interaktif berbasis React + Vite yang terintegrasi dengan OMDb
            Public API.
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={openApiModal}>
          <KeyRound size={16} />
          <span>{apiKey ? 'Ubah API Key' : 'Atur API Key OMDb'}</span>
        </button>
      </section>

      <div className="about-grid">
        <article className="info-card">
          <Route size={24} className="text-accent" />
          <h3>Routing &amp; Navigasi</h3>
          <p>
            Menggunakan <strong>React Router</strong> dengan client-side routing, nested route
            melalui <code>MainLayout</code> dan <code>&lt;Outlet /&gt;</code>, serta dynamic route{' '}
            <code>/film/:imdbID</code> untuk halaman detail.
          </p>
        </article>

        <article className="info-card">
          <Layers size={24} className="text-accent" />
          <h3>Manajemen State Lengkap</h3>
          <p>
            Menerapkan Local State (menu &amp; modal), Global State via Context API (watchlist &amp;
            catatan), Server State lewat custom hooks, URL State melalui <code>useSearchParams</code>,
            dan Form State dengan validasi controlled components.
          </p>
        </article>

        <article className="info-card">
          <Database size={24} className="text-accent" />
          <h3>Integrasi OMDb API</h3>
          <p>
            Pemanggilan API dipisahkan di <code>src/services/omdbService.js</code> menggunakan{' '}
            <strong>Axios</strong> dengan pembatalan request otomatis (<code>AbortController</code>),
            penanganan loading skeleton, error banner, dan empty state.
          </p>
        </article>

        <article className="info-card">
          <Code2 size={24} className="text-accent" />
          <h3>Cara Mendapatkan OMDb API Key</h3>
          <p>
            Kunjungi{' '}
            <a
              href="https://www.omdbapi.com/apikey.aspx"
              target="_blank"
              rel="noreferrer"
              className="inline-link"
            >
              omdbapi.com/apikey.aspx <ExternalLink size={13} />
            </a>
            , pilih tier gratis (1.000 request/hari), masukkan email, lalu klik link aktivasi.
            Tempel key pada tombol &ldquo;Atur API Key&rdquo; atau di file <code>.env</code>.
          </p>
        </article>
      </div>

      <div className="about-cta">
        <Link to="/" className="btn btn--primary">
          Mulai Cari Film
        </Link>
        <Link to="/watchlist" className="btn btn--secondary">
          Buka Watchlist &amp; Formulir Catatan
        </Link>
      </div>
    </div>
  );
}
