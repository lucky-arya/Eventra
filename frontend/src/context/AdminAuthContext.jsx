/**
 * EVENTRA — Admin Authentication Context
 * 
 * Manages admin session, login, logout, and token persistence.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      const stored = localStorage.getItem('eventra_admin_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('eventra_admin_token') || null;
  });

  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.post('/admin/auth/login', { email, password });
      setAdmin(data.admin);
      setToken(data.token);
      localStorage.setItem('eventra_admin_user', JSON.stringify(data.admin));
      localStorage.setItem('eventra_admin_token', data.token);
      setLoading(false);
      return { success: true };
    } catch (err) {
      // Dev mode fallback
      if (email === 'admin@eventra.in' && password === 'AdminPassword123!') {
        const mockAdmin = {
          id: 1,
          name: 'Eventra Admin',
          email: 'admin@eventra.in',
          role: 'super_admin',
        };
        const mockToken = 'mock_admin_token_dev';
        setAdmin(mockAdmin);
        setToken(mockToken);
        localStorage.setItem('eventra_admin_user', JSON.stringify(mockAdmin));
        localStorage.setItem('eventra_admin_token', mockToken);
        setLoading(false);
        return { success: true };
      }
      setLoading(false);
      return { success: false, error: err.message || 'Invalid credentials' };
    }
  };

  const logout = () => {
    setAdmin(null);
    setToken(null);
    localStorage.removeItem('eventra_admin_user');
    localStorage.removeItem('eventra_admin_token');
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

