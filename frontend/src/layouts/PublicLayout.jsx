import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import TopBar from '../components/layout/TopBar';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/**
 * PublicLayout — wraps all customer-facing pages with shared
 * header (TopBar + Navbar) and Footer.
 */
export default function PublicLayout() {
  const { pathname } = useLocation();

  /* Scroll to top on route change */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="eventra-public min-h-screen flex flex-col bg-ivory text-eventra-text antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:px-6 focus:py-2.5 focus:bg-navy focus:text-white focus:rounded-full focus:text-xs focus:font-semibold focus:shadow-lg focus:outline-none"
      >
        Skip to content
      </a>
      <TopBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
