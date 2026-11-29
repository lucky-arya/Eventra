/**
 * EVENTRA — Provider Protected Route
 * 
 * Guards provider portal views, redirecting unauthorized users to /provider/login.
 */

import { Navigate, Outlet } from 'react-router-dom';
import { useProviderAuth } from '../../context/ProviderAuthContext';

export default function ProviderProtectedRoute() {
  const { isAuthenticated, loading } = useProviderAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F111A] flex items-center justify-center text-white/50">
        <div className="animate-pulse tracking-widest text-sm font-semibold uppercase">
          Verifying Provider Session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/provider/login" replace />;
  }

  return <Outlet />;
}
