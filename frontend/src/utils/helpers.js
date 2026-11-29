/**
 * EVENTRA — Utility Helpers
 */

/**
 * Format a price in Indian Rupee format.
 * @param {number|null} amount
 * @param {string} [fallback] - Text to show if amount is null (e.g., "Request a quote").
 * @returns {string}
 */
export function formatPrice(amount, fallback = 'Request a quote') {
  if (amount == null) return fallback;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a date for display.
 * @param {string} dateStr - ISO date string or 'YYYY-MM-DD'.
 * @returns {string} Formatted date like "15-Dec-2026".
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Truncate text to a maximum length with ellipsis.
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(text, maxLength = 120) {
  if (!text || text.length <= maxLength) return text || '';
  return text.slice(0, maxLength).trim() + '…';
}

/**
 * Generate a slug from a string.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Combine CSS class names, filtering out falsy values.
 * @param  {...string} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

