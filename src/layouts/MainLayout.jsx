import { Outlet } from 'react-router-dom';
import { ApiKeyModal } from '../components/ApiKeyModal';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main container">
        <Outlet />
      </main>
      <Footer />
      <ApiKeyModal />
    </div>
  );
}
