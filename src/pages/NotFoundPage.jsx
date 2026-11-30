import { Film } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="status-box status-box--empty">
      <Film size={44} className="text-accent" />
      <h1>404 — Halaman Tidak Ditemukan</h1>
      <p>Maaf, alamat halaman yang Anda tuju tidak tersedia di aplikasi ini.</p>
      <div className="status-box__actions">
        <Link to="/" className="btn btn--primary">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
