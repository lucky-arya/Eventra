/**
 * EVENTRA — Admin Login Page
 * 
 * Secure portal entry with luxury styling, instant error handling, and demo shortcuts.
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error || 'Invalid email or password.');
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@eventra.in');
    setPassword('AdminPassword123!');
    setError('');
  };

  return (
    <div className="portal-signin admin-scope min-h-screen bg-[#0F111A] !text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="portal-art" aria-hidden="true" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-3">
            <span className="font-heading text-3xl font-bold tracking-[0.2em] !text-white block">
              EVENTRA
            </span>
          </Link>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck size={16} className="text-gold" />
            <span className="text-gold-light text-xs font-bold uppercase tracking-widest">
              Administrator Portal
            </span>
          </div>
        </div>

        {/* Login Box */}
        <div className="bg-[#141724] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
          <h2 className="font-heading text-2xl font-bold !text-white mb-2">
            Portal Sign In
          </h2>
          <p className="text-xs !text-white/85 mb-6 font-medium">
            Enter authorized staff credentials to manage client enquiries and event configurations.
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl text-xs font-semibold mb-6 flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="text-xs uppercase font-bold tracking-wider !text-white block mb-2">
                Staff Email
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 !text-white" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@eventra.in"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/20 !text-white placeholder-white/50 text-sm focus:outline-hidden focus:border-gold transition-colors font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase font-bold tracking-wider !text-white">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 !text-white" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/20 !text-white placeholder-white/50 text-sm focus:outline-hidden focus:border-gold transition-colors font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold text-navy-dark text-xs font-bold uppercase tracking-wider hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-gold cursor-pointer"
            >
              {isSubmitting ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Admin</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Helper */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <span className="text-[0.7rem] text-white/80 uppercase font-bold tracking-wider block mb-2.5">
              Testing & Evaluation
            </span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-xs text-gold-light hover:underline font-semibold cursor-pointer py-1 px-3 rounded-lg bg-gold/10 border border-gold/30 hover:bg-gold/20 transition-colors"
            >
              Click to autofill seeded credentials (admin@eventra.in)
            </button>
          </div>
        </div>

        {/* Back link */}
        <div className="text-center mt-6">
          <Link to="/" className="text-xs text-white/80 hover:text-white font-medium transition-colors">
            ← Return to Eventra Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}

