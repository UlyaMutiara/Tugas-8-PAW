import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { WatchlistPage } from './pages/WatchlistPage';

export function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="film/:imdbID" element={<MovieDetailPage />} />
            <Route path="watchlist" element={<WatchlistPage />} />
            <Route path="tentang" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MovieProvider>
  );
}

export default App;
