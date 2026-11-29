/**
 * EVENTRA — WhatsApp URL Builder
 * 
 * Constructs click-to-chat URLs using the official wa.me format.
 * Number is sourced from config/settings — never hardcoded in components.
 */

import config from '../config';

/**
 * Build a WhatsApp click-to-chat URL.
 * @param {string} message - The prefilled message text (will be URL-encoded).
 * @param {string} [number] - Override number; defaults to config.whatsappNumber.
 * @returns {string} The full wa.me URL, or '#' if no number is configured.
 */
export function buildWhatsAppUrl(message = '', number = '') {
  const phoneNumber = number || config.whatsappNumber;

  if (!phoneNumber) {
    if (import.meta.env.DEV) {
      console.warn(
        '[Eventra] WhatsApp number is not configured. Set VITE_WHATSAPP_NUMBER in .env.local'
      );
    }
    return '#';
  }

  // Ensure digits only (strip +, spaces, dashes)
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());

  return `https://wa.me/${cleanNumber}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
}

/**
 * Build a contextual WhatsApp message for different page contexts.
 * @param {'general' | 'service' | 'package' | 'enquiry_followup'} context
 * @param {Object} [data] - Context-specific data.
 * @returns {string} The prefilled message string.
 */
export function buildWhatsAppMessage(context = 'general', data = {}) {
  switch (context) {
    case 'service':
      return `Hi, I'd like to know more about your ${data.serviceName || 'event'} services.`;

    case 'package':
      return `Hi, I'm interested in the "${data.packageName || ''}" package. Could you share more details?`;

    case 'enquiry_followup':
      return `Hi, I submitted enquiry ${data.reference || ''}. I'd like to follow up on my request.`;

    case 'general':
    default:
      return "Hi, I'm interested in Eventra's event services. Could you help me plan my celebration?";
  }
}

