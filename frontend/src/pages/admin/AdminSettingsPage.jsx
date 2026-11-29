/**
 * EVENTRA — Admin Website Settings Page
 * 
 * Manage site-wide parameters: brand info, contact details, official WhatsApp number,
 * service coverage, and social media links stored in MySQL site_settings.
 */

import { useState, useEffect } from 'react';
import { 
  Settings, 
  Save, 
  Check, 
  AlertCircle, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock, 
  Globe, 
  Sparkles,
  Share2
} from 'lucide-react';
import { api } from '../../utils/api';
import { useSiteSettings } from '../../context/SiteSettingsContext';

export default function AdminSettingsPage() {
  const { refreshSettings } = useSiteSettings();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const [settings, setSettings] = useState({
    site_name: 'Eventra',
    tagline: 'Celebrations Made Simple.',
    service_area: 'Ghaziabad, Uttar Pradesh',
    phone: '+91 98765 43210',
    email: 'hello@eventra.in',
    address: 'Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India',
    business_hours: 'Mon – Sun: 9:00 AM – 9:00 PM',
    whatsapp_number: '+91 98765 43210',
    instagram_url: 'https://instagram.com/eventra.in',
    facebook_url: 'https://facebook.com/eventra.in',
    youtube_url: 'https://youtube.com/@eventra',
    pinterest_url: 'https://pinterest.com/eventra',
  });

  useEffect(() => {
    api.get('/admin/settings')
      .then((data) => {
        if (data && typeof data === 'object') {
          setSettings((prev) => ({ ...prev, ...data }));
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const handleChange = (key, val) => {
    setSettings((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);

    try {
      await api.patch('/admin/settings', settings);
      setToast({ type: 'success', text: 'Website settings saved successfully!' });
      refreshSettings();
    } catch (err) {
      setToast({ type: 'error', text: err?.message || 'Failed to update settings.' });
    } finally {
      setSaving(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-5xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">Administration</span>
            <span className="text-white/40">•</span>
            <span className="!text-white text-xs font-medium">Global Configuration</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Website & Contact Settings
          </h1>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold hover:scale-[1.02] cursor-pointer"
        >
          {saving ? (
            'Saving Settings...'
          ) : (
            <>
              <Save size={16} /> Save All Changes
            </>
          )}
        </button>
      </div>

      {/* ── Toast Feedback ─────────────────────────────────────────────── */}
      {toast && (
        <div className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
          toast.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          {toast.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
          <span>{toast.text}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-white animate-pulse font-semibold">
          Loading site configuration...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-8">
          {/* 1. Brand Identity */}
          <div className="bg-[#141724] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
              <Sparkles size={18} className="text-gold" />
              <h2 className="text-base font-bold !text-white uppercase tracking-wider text-xs">
                Brand & Market Identity
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={settings.site_name}
                  onChange={(e) => handleChange('site_name', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Brand Tagline
                </label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => handleChange('tagline', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Primary Service Coverage Area
                </label>
                <input
                  type="text"
                  value={settings.service_area}
                  onChange={(e) => handleChange('service_area', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
                <span className="text-[0.7rem] text-white/85 font-medium mt-1.5 block">
                  Displayed on header strips, inquiry summaries, and schema markup (e.g. Ghaziabad, Uttar Pradesh).
                </span>
              </div>
            </div>
          </div>

          {/* 2. Official Contact Channels */}
          <div className="bg-[#141724] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
              <Phone size={18} className="text-gold" />
              <h2 className="text-base font-bold !text-white uppercase tracking-wider text-xs">
                Official Channels & WhatsApp
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Business WhatsApp Number *
                </label>
                <div className="relative">
                  <MessageCircle size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
                  <input
                    type="text"
                    value={settings.whatsapp_number}
                    onChange={(e) => handleChange('whatsapp_number', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold font-mono"
                  />
                </div>
                <span className="text-[0.7rem] text-white/85 font-medium mt-1.5 block">
                  Primary channel for click-to-chat client handoffs. Digits with country code (e.g. +91 98765 43210).
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Customer Support Phone
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Inquiries Email Address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Operating Business Hours
                </label>
                <div className="relative">
                  <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
                  <input
                    type="text"
                    value={settings.business_hours}
                    onChange={(e) => handleChange('business_hours', e.target.value)}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Physical Office Address
                </label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-3 text-gold" />
                  <textarea
                    rows={2}
                    value={settings.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Social Media URLs */}
          <div className="bg-[#141724] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
              <Share2 size={18} className="text-gold" />
              <h2 className="text-base font-bold !text-white uppercase tracking-wider text-xs">
                Social Media Presence
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Instagram Profile URL
                </label>
                <input
                  type="url"
                  value={settings.instagram_url}
                  onChange={(e) => handleChange('instagram_url', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Facebook Page URL
                </label>
                <input
                  type="url"
                  value={settings.facebook_url}
                  onChange={(e) => handleChange('facebook_url', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  YouTube Channel URL
                </label>
                <input
                  type="url"
                  value={settings.youtube_url}
                  onChange={(e) => handleChange('youtube_url', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Pinterest Profile URL
                </label>
                <input
                  type="url"
                  value={settings.pinterest_url}
                  onChange={(e) => handleChange('pinterest_url', e.target.value)}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>
            </div>
          </div>

          {/* Bottom Save Action */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold hover:scale-[1.02] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save All Settings'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
