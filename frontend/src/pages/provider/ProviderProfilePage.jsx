/**
 * EVENTRA — Provider Business Profile Page
 * 
 * Manage partner contact info, business brand identity, bio, and operational areas.
 */

import { useState } from 'react';
import { 
  Building, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Save, 
  Check, 
  ShieldCheck, 
  AlertCircle 
} from 'lucide-react';
import { useProviderAuth } from '../../context/ProviderAuthContext';

export default function ProviderProfilePage() {
  const { provider } = useProviderAuth();
  const [formData, setFormData] = useState({
    name: provider?.name || 'Rajesh Verma',
    business_name: provider?.business_name || 'Royal Mandap Art & Decor',
    email: provider?.email || 'partner@eventra.in',
    phone: provider?.phone || '+91 98101 22334',
    bio: provider?.bio || 'Award-winning wedding decorator based in Indirapuram, specializing in bespoke floral stages, theme setups, and LED lighting.',
    address: 'Indirapuram, Ghaziabad, Uttar Pradesh',
  });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);

    // Save locally
    setTimeout(() => {
      const updatedUser = { ...provider, ...formData };
      localStorage.setItem('eventra_provider_user', JSON.stringify(updatedUser));
      setSaving(false);
      setToast({ type: 'success', text: 'Business profile updated successfully!' });
      setTimeout(() => setToast(null), 4000);
    }, 500);
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-4xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">Vendor Identity</span>
            <span className="text-white/40">•</span>
            <span className="!text-white text-xs font-medium">Profile Settings</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Business Profile
          </h1>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold hover:scale-[1.02] cursor-pointer"
        >
          <Save size={16} />
          <span>{saving ? 'Saving...' : 'Save Profile'}</span>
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

      {/* ── Profile Status Card ────────────────────────────────────────── */}
      <div className="bg-[#141724] border border-white/15 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-heading text-2xl font-bold">
          {formData.business_name.charAt(0)}
        </div>
        <div className="text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1">
            <h2 className="text-xl font-bold !text-white font-heading">{formData.business_name}</h2>
            <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck size={12} /> Verified Partner
            </span>
          </div>
          <p className="text-xs !text-white/80 font-medium">{formData.email} &middot; Ghaziabad NCR</p>
        </div>
      </div>

      {/* ── Profile Form ──────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} className="bg-[#141724] border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              Business / Brand Name *
            </label>
            <div className="relative">
              <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
              <input
                type="text"
                required
                value={formData.business_name}
                onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              Contact Person Name *
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              Business Email Address *
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              WhatsApp Contact Number *
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white focus:outline-none focus:border-gold font-mono font-medium"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              Studio / Office Location
            </label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
              Business Bio & Specialization Highlights
            </label>
            <textarea
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
            />
            <span className="text-[0.7rem] !text-white/85 font-medium mt-1.5 block">
              Displayed in partner directories and client enquiry assignment recommendations.
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
