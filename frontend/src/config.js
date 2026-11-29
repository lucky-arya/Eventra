/**
 * EVENTRA — Application Configuration
 * 
 * All environment-specific values are read from Vite env variables.
 * Never store secrets here — this file is bundled into the client.
 */

const config = {
  /** Base URL for the PHP API (no trailing slash) */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',

  /** WhatsApp business number — international format, digits only with country code */
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',

  /** Brand */
  brand: {
    name: 'Eventra',
    tagline: 'Celebrations Made Simple.',
    serviceArea: 'Ghaziabad, Uttar Pradesh',
  },

  /** Navigation links for the public site */
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Packages', path: '/packages' },
    { label: 'About', path: '/about' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ],

  /** Service categories — fixed set of 5 */
  serviceCategories: [
    { id: 1, name: 'Decorations', slug: 'decorations' },
    { id: 2, name: 'Chef Services', slug: 'chef-services' },
    { id: 3, name: 'Photography', slug: 'photography' },
    { id: 4, name: 'Catering', slug: 'catering' },
    { id: 5, name: 'Venues', slug: 'venues' },
  ],

  /** Placeholder contact info — replace with real data before launch */
  contact: {
    phone: '', /* PLACEHOLDER — awaiting real number */
    email: '', /* PLACEHOLDER — awaiting real email */
    address: 'Ghaziabad, Uttar Pradesh, India', /* PLACEHOLDER */
  },

  /** Social media links — PLACEHOLDER until verified */
  socials: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
    pinterest: '#',
  },
};

export default config;

