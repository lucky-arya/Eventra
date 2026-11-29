/**
 * EVENTRA — Provider Authentication Context
 * 
 * Manages provider authentication state, login, registration, and session token storage.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';

const ProviderAuthContext = createContext(null);

export function ProviderAuthProvider({ children }) {
  const [provider, setProvider] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const savedToken = localStorage.getItem('eventra_provider_token');
    const savedProvider = localStorage.getItem('eventra_provider_user');

    if (savedToken && savedProvider) {
      try {
        setToken(savedToken);
        setProvider(JSON.parse(savedProvider));
      } catch (e) {
        localStorage.removeItem('eventra_provider_token');
        localStorage.removeItem('eventra_provider_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/provider/auth/login', { email, password });
    if (res?.token && res?.provider) {
      setToken(res.token);
      setProvider(res.provider);
      localStorage.setItem('eventra_provider_token', res.token);
      localStorage.setItem('eventra_provider_user', JSON.stringify(res.provider));
      return res.provider;
    }
    throw new Error(res?.error?.message || 'Login failed.');
  };

  const register = async (formData) => {
    const res = await api.post('/provider/auth/register', formData);
    if (res?.token && res?.provider) {
      setToken(res.token);
      setProvider(res.provider);
      localStorage.setItem('eventra_provider_token', res.token);
      localStorage.setItem('eventra_provider_user', JSON.stringify(res.provider));
      return res.provider;
    }
    throw new Error(res?.error?.message || 'Registration failed.');
  };

  const logout = () => {
    setToken(null);
    setProvider(null);
    localStorage.removeItem('eventra_provider_token');
    localStorage.removeItem('eventra_provider_user');
  };

  return (
    <ProviderAuthContext.Provider
      value={{
        provider,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </ProviderAuthContext.Provider>
  );
}

export function useProviderAuth() {
  const context = useContext(ProviderAuthContext);
  if (!context) {
    throw new Error('useProviderAuth must be used within a ProviderAuthProvider');
  }
  return context;
}
