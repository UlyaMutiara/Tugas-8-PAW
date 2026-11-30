import { AlertTriangle, Film, KeyRound, Loader2, RefreshCw } from 'lucide-react';

export function LoadingGrid({ count = 8 }) {
  return (
    <div className="movie-grid" aria-busy="true" aria-label="Memuat daftar film">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="movie-card movie-card--skeleton">
          <div className="skeleton skeleton--poster" />
          <div className="movie-card__body">
            <div className="skeleton skeleton--line-sm" />
            <div className="skeleton skeleton--line-lg" />
            <div className="skeleton skeleton--btn" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LoadingSpinner({ label = 'Memuat data film...' }) {
  return (
    <div className="status-box status-box--loading" role="status">
      <Loader2 size={32} className="spin text-accent" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorBanner({ message, code, onRetry, onOpenApiModal }) {
  const isApiKeyIssue = code === 'MISSING_API_KEY' || code === 'INVALID_API_KEY';

  return (
    <div className="status-box status-box--error" role="alert">
      <AlertTriangle size={36} className="text-danger" />
      <h3>{isApiKeyIssue ? 'Konfigurasi OMDb API Key Diperlukan' : 'Gagal Mengambil Data'}</h3>
      <p>{message}</p>

      <div className="status-box__actions">
        {isApiKeyIssue && onOpenApiModal && (
          <button type="button" className="btn btn--primary" onClick={onOpenApiModal}>
            <KeyRound size={16} />
            <span>Masukkan OMDb API Key</span>
          </button>
        )}
        {onRetry && (
          <button type="button" className="btn btn--secondary" onClick={onRetry}>
            <RefreshCw size={16} />
            <span>Coba Lagi</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="status-box status-box--empty">
      <Film size={40} className="text-muted" />
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="status-box__actions">{action}</div>}
    </div>
  );
}
