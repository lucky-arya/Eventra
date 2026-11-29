import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/public/HomePage';
import ServicesPage from './pages/public/ServicesPage';
import PackagesPage from './pages/public/PackagesPage';
import PackageDetailPage from './pages/public/PackageDetailPage';
import GalleryPage from './pages/public/GalleryPage';
import AlbumDetailPage from './pages/public/AlbumDetailPage';
import AboutPage from './pages/public/AboutPage';
import FaqPage from './pages/public/FaqPage';
import ContactPage from './pages/public/ContactPage';
import EnquiryPage from './pages/public/EnquiryPage';
import EnquiryConfirmationPage from './pages/public/EnquiryConfirmationPage';
import NotFoundPage from './pages/public/NotFoundPage';

// Admin imports (Milestone 8 & CMS)
import { AdminAuthProvider } from './context/AdminAuthContext';
import AdminLayout from './layouts/AdminLayout';
import AdminProtectedRoute from './components/admin/AdminProtectedRoute';

// Provider imports (Milestone 10)
import { ProviderAuthProvider } from './context/ProviderAuthContext';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import ProviderProtectedRoute from './components/provider/ProviderProtectedRoute';
import ProviderLayout from './layouts/ProviderLayout';

const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminEnquiriesPage = lazy(() => import('./pages/admin/AdminEnquiriesPage'));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'));
const AdminPackagesPage = lazy(() => import('./pages/admin/AdminPackagesPage'));
const AdminGalleryPage = lazy(() => import('./pages/admin/AdminGalleryPage'));
const AdminProvidersPage = lazy(() => import('./pages/admin/AdminProvidersPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));
const ProviderLoginPage = lazy(() => import('./pages/provider/ProviderLoginPage'));
const ProviderDashboardPage = lazy(() => import('./pages/provider/ProviderDashboardPage'));
const ProviderProfilePage = lazy(() => import('./pages/provider/ProviderProfilePage'));

function App() {
  return (
    <SiteSettingsProvider>
      <AdminAuthProvider>
        <ProviderAuthProvider>
          <BrowserRouter>
          <Suspense fallback={<p role="status" className="p-8">Opening workspace…</p>}>
          <Routes>
            {/* ── Public routes ───────────────────────────────────────── */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/packages/:slug" element={<PackageDetailPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/gallery/:slug" element={<AlbumDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/enquiry" element={<EnquiryPage />} />
              <Route path="/enquiry-confirmation/:token" element={<EnquiryConfirmationPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* ── Admin Login (Public within Admin context) ───────────── */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* ── Admin Protected Portal (Milestone 8 & CMS) ───────────── */}
            <Route element={<AdminProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
                <Route path="/admin/services" element={<AdminServicesPage />} />
                <Route path="/admin/packages" element={<AdminPackagesPage />} />
                <Route path="/admin/gallery" element={<AdminGalleryPage />} />
                <Route path="/admin/providers" element={<AdminProvidersPage />} />
                <Route path="/admin/settings" element={<AdminSettingsPage />} />
              </Route>
            </Route>

            {/* ── Provider Authentication (Public within Provider context) ── */}
            <Route path="/provider/login" element={<ProviderLoginPage />} />

            {/* ── Provider Protected Portal (Milestone 10) ─────────────── */}
            <Route element={<ProviderProtectedRoute />}>
              <Route element={<ProviderLayout />}>
                <Route path="/provider" element={<ProviderDashboardPage />} />
                <Route path="/provider/profile" element={<ProviderProfilePage />} />
              </Route>
            </Route>
          </Routes>
          </Suspense>
        </BrowserRouter>
      </ProviderAuthProvider>
    </AdminAuthProvider>
  </SiteSettingsProvider>
);
}

export default App;
