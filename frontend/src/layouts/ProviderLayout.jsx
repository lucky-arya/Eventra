/**
 * EVENTRA — Provider Portal Layout
 * 
 * Luxury dark-themed vendor dashboard shell with sidebar, status notice, and quick navigation.
 */

import { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Sparkles, 
  Briefcase, 
  Image as ImageIcon, 
  LogOut, 
  Menu, 
  X, 
  Building, 
  User,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useProviderAuth } from '../context/ProviderAuthContext';

export default function ProviderLayout() {
  const { provider, logout } = useProviderAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/provider/login');
  };

  const navItems = [
    { label: 'Partner Dashboard', path: '/provider', icon: LayoutDashboard, end: true },
    { label: 'Business Profile', path: '/provider/profile', icon: User, end: false },
  ];

  return (
    <div className="admin-scope min-h-screen bg-[#0F111A] !text-white flex flex-col md:flex-row">
      {/* ── Mobile Header ─────────────────────────────────────────────── */}
      <div className="md:hidden bg-[#141724] border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <span className="font-heading text-lg font-bold tracking-widest !text-white">EVENTRA</span>
          <span className="bg-gold/20 text-gold-light text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-gold/30">
            Partner
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-white/80 hover:!text-white"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Sidebar ───────────────────────────────────────────────────── */}
      <aside
        className={`fixed md:sticky top-0 bottom-0 left-0 w-64 bg-[#141724] border-r border-white/10 p-6 flex flex-col justify-between z-50 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="flex items-center gap-2.5 pb-6 border-b border-white/10 mb-8">
            <span className="font-heading text-2xl font-bold tracking-widest !text-white">EVENTRA</span>
            <span className="bg-gold/20 text-gold-light text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-gold/40">
              Partner
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            <span className="text-[0.68rem] uppercase font-bold tracking-[0.2em] text-gold-light px-3 mb-2 block">
              Vendor Portal
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gold text-navy-dark font-bold shadow-gold'
                        : '!text-white hover:bg-white/10'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Partner Status Pill */}
          <div className="mt-8 p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[0.7rem] uppercase font-bold tracking-wider !text-white">
                Application Status
              </span>
            </div>
            <div className="text-xs font-bold text-gold-light capitalize">
              {provider?.status === 'approved' ? 'Verified Partner' : provider?.status === 'pending' ? 'Pending Editorial Review' : 'Under Revision'}
            </div>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-bold text-sm">
              {provider?.business_name ? provider.business_name.charAt(0) : 'P'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold !text-white truncate">
                {provider?.business_name || provider?.name}
              </p>
              <p className="text-xs !text-white/80 font-medium truncate">{provider?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-rose-500/20 !text-white hover:!text-rose-400 text-xs font-semibold transition-colors border border-white/15 hover:border-rose-500/30 cursor-pointer"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── Main Workspace ────────────────────────────────────────────── */}
      <main className="flex-1 overflow-x-hidden min-h-screen flex flex-col justify-between">
        <Outlet />

        {/* Footer */}
        <footer className="border-t border-white/10 px-6 py-4 text-center md:text-left text-xs !text-white/80 font-medium flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} EVENTRA Partner Network &middot; Ghaziabad, UP</span>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-gold-light transition-colors">Public Website</Link>
            <Link to="/about" className="hover:text-gold-light transition-colors">About Us</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
