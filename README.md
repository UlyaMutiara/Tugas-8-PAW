# SineLoka (`Tugas-8-PAW`) — Aplikasi Daftar Film Interaktif (React + OMDb API)

Aplikasi web interaktif bertema **Daftar Film** menggunakan React, React Router, Axios, dan OMDb API.

## Fitur Utama & Pemenuhan Ketentuan Tugas

1. **Routing & Navigasi (React Router)**
   - Client-side routing tanpa reload penuh (`BrowserRouter`, `NavLink`, `Link`).
   - Nested route menggunakan `MainLayout` (`src/layouts/MainLayout.jsx`) dengan `<Outlet />`.
   - Minimal 4 halaman:
     - `/` — Katalog Film (`HomePage`)
     - `/film/:imdbID` — Dynamic Route Detail Film (`MovieDetailPage`)
     - `/watchlist` — Watchlist & Catatan Film (`WatchlistPage`)
     - `/tentang` — Informasi & Panduan API (`AboutPage`)
     - `*` — Halaman 404 (`NotFoundPage`)

2. **State Management (5 Jenis State)**
   - **Local State**: Buka/tutup menu navigasi mobile (`Navbar.jsx`), fallback poster (`MovieCard.jsx`), tab aktif (`WatchlistPage.jsx`), modal API Key (`ApiKeyModal.jsx`).
   - **Global State (Context API)**: `MovieContext` (`src/context/MovieContext.jsx`) untuk berbagi watchlist, catatan pribadi, dan API key antar halaman (tersimpan ke `localStorage`).
   - **Server State**: Data film dan detail film dari OMDb API melalui custom hooks `useMovies` & `useMovieDetail`.
   - **URL State**: Parameter `q` (pencarian), `type` (kategori), `year` (tahun), `sort` (urutan), dan `page` (halaman) disinkronkan langsung ke URL via `useSearchParams`.
   - **Form State**: Formulir controlled components (`MovieNoteForm.jsx`) beserta validasi input.

3. **Data Fetching & API**
   - Pemanggilan API dipisahkan di `src/services/omdbService.js` menggunakan **Axios** (`AbortController` untuk pembatalan request otomatis).
   - Dilengkapi indikator **Loading** (skeleton grid & spinner), pesan **Error** dengan tombol coba lagi, dan **Empty State**.

4. **Pencarian, Filter, Sorting, Pagination & Detail**
   - Pencarian kata kunci (dengan debounce), filter kategori (`movie`, `series`, `episode`), filter tahun, sorting (`title-asc`, `title-desc`, `year-desc`, `year-asc`), pagination server-side OMDb, serta halaman detail per ID.

5. **Formulir Interaktif & Validasi**
   - `MovieNoteForm` menggunakan controlled components untuk mencatat judul, tahun rilis, kategori, status tonton, rating (1–10), dan ulasan pribadi (min. 10 karakter) dengan pesan validasi per kolom.

6. **Struktur Folder**
   - `src/components/` — 8 reusable components (`Navbar`, `Footer`, `MovieCard`, `SearchFilterBar`, `Pagination`, `StatusMessage`, `MovieNoteForm`, `ApiKeyModal`)
   - `src/pages/` — `HomePage`, `MovieDetailPage`, `WatchlistPage`, `AboutPage`, `NotFoundPage`
   - `src/hooks/` — `useMovies`, `useMovieDetail`, `useDebounce`
   - `src/services/` — `omdbService.js`
   - `src/context/` — `MovieContext.jsx`
   - `src/layouts/` — `MainLayout.jsx`
   - `src/utils/` — `movieHelpers.js`, `validation.js`

## Cara Menjalankan Secara Lokal

1. Masuk ke folder proyek:
   ```bash
   cd Tugas-8-PAW
   ```
2. Pasang dependensi (jika belum):
   ```bash
   npm install
   ```
3. Dapatkan OMDb API Key gratis di <https://www.omdbapi.com/apikey.aspx> (jangan lupa klik tautan aktivasi di email).
4. Masukkan API key ke file `.env`:
   ```env
   VITE_OMDB_API_KEY=api_key_anda
   ```
   *(Alternatif: Anda juga bisa langsung menekan tombol **Set API Key** di dalam aplikasi saat dibuka di browser).*
5. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

## Deploy ke Website Pribadi (Vercel / Netlify)

Proyek ini sudah menyertakan `vercel.json` dan `public/_redirects` agar client-side routing React Router berjalan mulus saat di-refresh di produksi.

- **Build produksi**: `npm run build` (menghasilkan folder `dist/`)
- **Vercel / Netlify**: Hubungkan repositori atau unggah proyek, lalu tambahkan Environment Variable `VITE_OMDB_API_KEY` di dashboard hosting Anda.
