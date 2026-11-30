import { Film } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Film size={18} />
          <span>
            <strong>CineList</strong> — Katalog Film Interaktif berbasis React &amp; OMDb API
          </span>
        </div>

        {/* <div className="footer__links">
          <Link to="/">Katalog</Link>
          <Link to="/watchlist">Watchlist &amp; Catatan</Link>
          <Link to="/tentang">Tentang</Link>
        </div> */}
      </div>
    </footer>
  );
}
