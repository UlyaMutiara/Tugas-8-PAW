import { useState } from 'react';
import { Bookmark, Film, Info, KeyRound, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useMovieContext } from '../hooks/useMovieContext';

export function Navbar() {
  // Local State: mengontrol buka/tutup menu navigasi di layar mobile
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { watchlist, movieNotes, apiKey, openApiModal } = useMovieContext();

  const savedCount = watchlist.length + movieNotes.length;

  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'nav-link--active' : ''}`;

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo">
            <Film size={20} />
          </span>
          <span className="navbar__title">
            Tugas-8-<strong>PAW</strong>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Navigasi utama">
          <NavLink to="/" end className={navLinkClass}>
            Katalog Film
          </NavLink>
          <NavLink to="/watchlist" className={navLinkClass}>
            <span>Watchlist &amp; Catatan</span>
            {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
          </NavLink>
          <NavLink to="/tentang" className={navLinkClass}>
            <Info size={16} />
            <span>Tentang</span>
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className={`btn btn--sm ${apiKey ? 'btn--ghost' : 'btn--warning'}`}
            onClick={openApiModal}
            title="Atur OMDb API Key"
          >
            <KeyRound size={15} />
            <span>{apiKey ? 'API Key Aktif' : 'Set API Key'}</span>
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="navbar__mobile">
          <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
            <Film size={16} />
            <span>Katalog Film</span>
          </NavLink>
          <NavLink to="/watchlist" className={navLinkClass} onClick={closeMenu}>
            <Bookmark size={16} />
            <span>Watchlist &amp; Catatan</span>
            {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
          </NavLink>
          <NavLink to="/tentang" className={navLinkClass} onClick={closeMenu}>
            <Info size={16} />
            <span>Tentang &amp; Panduan</span>
          </NavLink>
          <button
            type="button"
            className="btn btn--secondary btn--full"
            onClick={() => {
              closeMenu();
              openApiModal();
            }}
          >
            <KeyRound size={16} />
            <span>{apiKey ? 'Ubah OMDb API Key' : 'Masukkan OMDb API Key'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
