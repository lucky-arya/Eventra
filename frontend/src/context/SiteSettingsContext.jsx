/**
 * EVENTRA — Global Site Settings Context
 *
 * Provides site-wide parameters (brand info, phone, email, address, WhatsApp number, social URLs)
 * loaded dynamically from the /public/settings endpoint.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';
import config from '../config';

const SiteSettingsContext = createContext(null);

const DEFAULT_SETTINGS = {
  site_name: config.brand.name || 'Eventra',
  tagline: config.brand.tagline || 'Celebrations Made Simple.',
  service_area: config.brand.serviceArea || 'Ghaziabad, Uttar Pradesh',
  phone: config.contact.phone,
  email: config.contact.email,
  address: config.contact.address,
  business_hours: '',
  whatsapp_number: config.whatsappNumber,
  instagram_url: config.socials.instagram,
  facebook_url: config.socials.facebook,
  youtube_url: config.socials.youtube,
  pinterest_url: config.socials.pinterest,
};

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  const fetchSettings = () => {
    api.get('/public/settings')
      .then((data) => {
        if (data && typeof data === 'object') {
          setSettings((prev) => ({ ...prev, ...data }));
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const refreshSettings = () => {
    fetchSettings();
  };

  return (
    <SiteSettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    return { settings: DEFAULT_SETTINGS, loading: false, refreshSettings: () => {} };
  }
  return context;
}
