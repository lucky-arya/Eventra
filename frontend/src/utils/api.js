/**
 * EVENTRA — API Client Utility
 * 
 * Lightweight fetch wrapper for the PHP backend.
 * Handles JSON parsing, error envelope, and auth headers.
 */

import config from '../config';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Make an API request.
 * @param {string} endpoint - Path relative to API base (e.g., '/public/categories').
 * @param {Object} [options] - Fetch options override.
 * @returns {Promise<Object>} The response data.
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${config.apiBaseUrl}${endpoint}`;

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  // Attach token if present in localStorage
  try {
    const adminToken = typeof localStorage !== 'undefined' ? localStorage.getItem('eventra_admin_token') : null;
    const providerToken = typeof localStorage !== 'undefined' ? localStorage.getItem('eventra_provider_token') : null;
    const token = adminToken || providerToken;
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  } catch {
    // Ignore storage errors in non-browser envs
  }

  const fetchOptions = {
    credentials: 'same-origin', // send cookies for session auth
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  // Don't set Content-Type for FormData (browser sets boundary)
  if (options.body instanceof FormData) {
    delete fetchOptions.headers['Content-Type'];
  }

  try {
    const response = await fetch(url, fetchOptions);
    const json = await response.json();

    if (!response.ok || !json.success) {
      throw new ApiError(
        json.error?.message || json.message || 'An error occurred',
        response.status,
        json.error
      );
    }

    return json.data;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    // Network or parse errors
    throw new ApiError(
      'Unable to connect to the server. Please try again.',
      0,
      null
    );
  }
}

/** Convenience methods */
export const api = {
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),

  post: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),

  patch: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' }),
};

export { apiRequest, ApiError };
export default api;

