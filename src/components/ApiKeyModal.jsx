import { useState } from 'react';
import { ExternalLink, Eye, EyeOff, KeyRound, X } from 'lucide-react';
import { useMovieContext } from '../hooks/useMovieContext';

function ApiKeyModalDialog({ apiKey, saveApiKey, closeApiModal }) {
  const [inputKey, setInputKey] = useState(apiKey || '');
  const [showKey, setShowKey] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputKey.trim();
    if (!trimmed) {
      setValidationError('API Key tidak boleh kosong.');
      return;
    }
    if (trimmed.length < 6) {
      setValidationError('API Key OMDb biasanya terdiri dari minimal 6–8 karakter.');
      return;
    }
    saveApiKey(trimmed);
    closeApiModal();
  };

  const handleReset = () => {
    saveApiKey('');
    setInputKey('');
    setValidationError('');
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="api-modal-title">
      <div className="modal-card">
        <div className="modal-card__header">
          <div className="modal-card__title-wrap">
            <KeyRound size={20} className="text-accent" />
            <h2 id="api-modal-title">Konfigurasi OMDb API Key</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeApiModal}
            aria-label="Tutup modal"
          >
            <X size={18} />
          </button>
        </div>

        <p className="modal-card__desc">
          Aplikasi ini mengambil data film langsung dari <strong>OMDb API</strong>. Anda bisa
          mendapatkan API Key gratis dalam hitungan detik di{' '}
          <a
            href="https://www.omdbapi.com/apikey.aspx"
            target="_blank"
            rel="noreferrer"
            className="inline-link"
          >
            omdbapi.com/apikey.aspx <ExternalLink size={13} />
          </a>{' '}
          (jangan lupa klik link aktivasi di email Anda), atau atur <code>VITE_OMDB_API_KEY</code>{' '}
          di file <code>.env</code>.
        </p>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-field">
            <label htmlFor="omdb-api-key-input">OMDb API Key</label>
            <div className="input-with-icon">
              <input
                id="omdb-api-key-input"
                type={showKey ? 'text' : 'password'}
                value={inputKey}
                onChange={(e) => {
                  setInputKey(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Contoh: a1b2c3d4"
                autoComplete="off"
              />
              <button
                type="button"
                className="input-icon-btn"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? 'Sembunyikan API Key' : 'Tampilkan API Key'}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {validationError && <span className="field-error">{validationError}</span>}
          </div>

          <div className="modal-card__actions">
            {apiKey && (
              <button type="button" className="btn btn--ghost" onClick={handleReset}>
                Hapus Key Tersimpan
              </button>
            )}
            <div className="modal-card__actions-right">
              <button type="button" className="btn btn--secondary" onClick={closeApiModal}>
                Batal
              </button>
              <button type="submit" className="btn btn--primary">
                Simpan &amp; Terapkan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ApiKeyModal() {
  const { isApiModalOpen, closeApiModal, apiKey, saveApiKey } = useMovieContext();

  if (!isApiModalOpen) return null;

  return (
    <ApiKeyModalDialog
      key={apiKey || 'empty'}
      apiKey={apiKey}
      saveApiKey={saveApiKey}
      closeApiModal={closeApiModal}
    />
  );
}
