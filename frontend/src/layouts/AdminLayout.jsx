/**
 * EVENTRA — Admin Layout
 * 
 * Luxury dark theme portal shell with responsive sidebar, top navigation, and quick links.
 */

import { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Inbox, 
  Package, 
  Image as ImageIcon, 
  Users, 
  Settings,
  Layers,
  ExternalLink, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck, 
  User, 
  BellRing 
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Customer Enquiries', path: '/admin/enquiries', icon: Inbox, end: false },
    { label: 'Services & Catalog', path: '/admin/services', icon: Layers, end: false },
    { label: 'Packages CMS', path: '/admin/packages', icon: Package, end: false },
    { label: 'Gallery CMS', path: '/admin/gallery', icon: ImageIcon, end: false },
    { label: 'Providers Review', path: '/admin/providers', icon: Users, end: false },
    { label: 'Website Settings', path: '/admin/settings', icon: Settings, end: false },
  ];

  return (
    <div className="admin-scope min-h-screen bg-[#0F111A] !text-white flex flex-col md:flex-row">
      {/* ── Mobile Header ─────────────────────────────────────────────── */}
      <div className="md:hidden bg-navy-dark border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <span className="font-heading text-lg font-bold tracking-widest !text-white">EVENTRA</span>
          <span className="bg-gold/20 text-gold-light text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-gold/30">
            Admin
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-white/80 hover:!text-white"
          aria-label="Toggle navigation"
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
              Admin
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            <span className="text-[0.68rem] uppercase font-bold tracking-[0.2em] text-gold-light px-3 mb-2 block">
              Main Operations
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

          {/* Quick External Links */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <span className="text-[0.68rem] uppercase font-bold tracking-[0.2em] text-gold-light px-3 mb-2 block">
              Public Site
            </span>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold !text-white hover:bg-white/10 transition-all"
            >
              <span className="flex items-center gap-2.5">
                <ExternalLink size={15} className="text-gold-light" />
                Live Website
              </span>
              <span className="text-[0.65rem] bg-white/20 px-2 py-0.5 rounded !text-white font-semibold">Preview</span>
            </a>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold to-gold-light text-navy-dark flex items-center justify-center font-bold text-sm shadow-md">
              <User size={18} />
            </div>
            <div className="truncate">
              <span className="text-sm font-bold !text-white block truncate">{admin?.name || 'Administrator'}</span>
              <span className="text-xs text-gold-light block truncate capitalize">{admin?.role?.replace('_', ' ') || 'Super Admin'}</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2.5 px-3.5 rounded-xl border border-white/20 !text-white hover:bg-red-500/20 hover:border-red-500/40 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ─────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Desktop Bar */}
        <header className="hidden md:flex bg-[#141724]/90 backdrop-blur-md border-b border-white/10 h-16 px-8 items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 text-xs !text-white font-medium">
            <ShieldCheck size={16} className="text-gold" />
            <span>Ghaziabad Operations Command & Enquiry Flow</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Gateway Active
            </div>
          </div>
        </header>

        {/* Routed Admin Pages */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          <Outlet />
        </div>
      </main>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs"
        />
      )}
    </div>
  );
}

