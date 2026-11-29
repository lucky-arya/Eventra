/**
 * EVENTRA — Provider Authentication (Login & Partner Registration)
 * 
 * Elegant dual-mode portal allowing existing partners to log in or new event specialists to apply.
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Building, 
  Mail, 
  Lock, 
  Phone, 
  User, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { useProviderAuth } from '../../context/ProviderAuthContext';

export default function ProviderLoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const { login, register } = useProviderAuth();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    business_name: '',
    email: 'partner@eventra.in',
    phone: '+91 98101 22334',
    password: 'PartnerPassword123!',
    bio: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegister) {
        await register(formData);
      } else {
        await login(formData.email, formData.password);
      }
      navigate('/provider');
    } catch (err) {
      setError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="portal-signin admin-scope min-h-screen bg-[#0F111A] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden !text-white">
      {/* Background Glows */}
      <div className="portal-art" aria-hidden="true" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <Link to="/" className="inline-block mb-4">
          <span className="font-heading text-3xl font-bold tracking-widest !text-white">EVENTRA</span>
        </Link>
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="h-px w-6 bg-gold/60" />
          <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">Vendor & Partner Network</span>
          <span className="h-px w-6 bg-gold/60" />
        </div>
        <h2 className="text-xl font-heading font-bold !text-white">
          {isRegister ? 'Join Eventra as a Verified Partner' : 'Partner Portal Sign In'}
        </h2>
        <p className="text-xs !text-white/85 font-medium mt-1 max-w-sm mx-auto">
          {isRegister
            ? 'List your decorations, catering, photography, or venue services for premier events across Ghaziabad.'
            : 'Access your active service listings, client inquiries, and portfolio status.'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 relative z-10">
        {/* Mode Toggle Tabs */}
        <div className="bg-[#141724] p-1 rounded-2xl border border-white/10 flex mb-6">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setError(''); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              !isRegister
                ? 'bg-gold text-navy-dark shadow-sm'
                : '!text-white hover:bg-white/10'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setError(''); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isRegister
                ? 'bg-gold text-navy-dark shadow-sm'
                : '!text-white hover:bg-white/10'
            }`}
          >
            Apply as Partner
          </button>
        </div>

        {/* Card */}
        <div className="bg-[#141724] border border-white/15 py-8 px-6 shadow-2xl rounded-3xl sm:px-10">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                    Your Full Name *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                    Business / Brand Name *
                  </label>
                  <div className="relative">
                    <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Mandap Art & Decor"
                      value={formData.business_name}
                      onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                      className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                Business Email *
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
                <input
                  type="email"
                  required
                  placeholder="partner@eventra.in"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium"
                />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                  WhatsApp Contact Phone *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98101 22334"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium font-mono"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium"
                />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                  Brief Bio & Specialization
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your signature event services, experience, and service areas..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3 text-xs !text-white placeholder-white/50 focus:outline-none focus:border-gold font-medium"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gold hover:bg-gold-light text-navy-dark font-bold text-xs uppercase tracking-wider shadow-gold hover:scale-[1.01] transition-all cursor-pointer"
            >
              {loading ? (
                'Processing...'
              ) : isRegister ? (
                <>Submit Partner Application <ArrowRight size={15} /></>
              ) : (
                <>Sign In to Partner Portal <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          {/* Dev credentials tip */}
          {!isRegister && (
            <div className="mt-6 pt-4 border-t border-white/10 text-center">
              <span className="text-[0.68rem] !text-white/80 font-bold uppercase tracking-wider block mb-1">
                Demo Partner Login Credentials
              </span>
              <p className="text-xs font-mono text-gold-light font-semibold">
                partner@eventra.in &middot; PartnerPassword123!
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs !text-white/80 hover:!text-white font-medium transition-colors">
            ← Return to Eventra Public Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
