import { useSiteSettings } from '../../context/SiteSettingsContext';
/**
 * EVENTRA — Navbar Component
 *
 * Sticky luxury navigation matching 01-homepage-full-page.png:
 * - Soft warm ivory background (#F8F5F0)
 * - Authentic Eventra logo with golden sparkle
 * - Centered navigation links with gold underline on active page
 * - Services luxury dropdown menu with 5 core categories
 * - Search command palette trigger button (⌘K)
 * - Champagne gold pill CTA button on right ("{whatsappUrl === '#' ? 'Plan an event' : 'Chat on WhatsApp'} ↗")
 * - Responsive mobile drawer with services accordion
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  MessageCircle, 
  ChevronDown, 
  Search, 
  Sparkles, 
  Camera, 
  UtensilsCrossed, 
  Award, 
  MapPin, 
  ArrowRight 
} from 'lucide-react';
import config from '../../config';
import { buildWhatsAppUrl, buildWhatsAppMessage } from '../../utils/whatsapp';
import EventraLogo from '../ui/EventraLogo';
import SearchModal from '../ui/SearchModal';

const SERVICES_DROPDOWN = [
  { id: 'decorations', label: 'Decorations', hash: 'decorations', icon: Sparkles, desc: 'Bespoke stage, floral & theme styling' },
  { id: 'chef-services', label: 'Chef Services', hash: 'chef-services', icon: UtensilsCrossed, desc: 'Master chefs & live culinary counters' },
  { id: 'photography', label: 'Photography', hash: 'photography', icon: Camera, desc: 'Candid portraits & 4K cinematic films' },
  { id: 'catering', label: 'Catering', hash: 'catering', icon: Award, desc: 'Multi-cuisine feasts & dessert grazing' },
  { id: 'venues', label: 'Venues', hash: 'venues', icon: MapPin, desc: 'Heritage banquets & open-air lawns' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setServicesDropdown(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setServicesDropdown(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdown(false);
    }, 150);
  };

  const toggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const { settings } = useSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppMessage('general'), settings.whatsapp_number);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5F0] border-b border-[#E8D4BE] shadow-[0_2px_12px_rgba(32,36,59,0.04)] transition-all">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 h-[74px] flex items-center justify-between">
        
        {/* ── Brand / Logo ───────────────────────────────────────────────── */}
        <div className="shrink-0">
          <EventraLogo variant="dark" />
        </div>

        {/* ── Desktop Navigation ─────────────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Main navigation">
          <ul className="flex items-center gap-7 lg:gap-8 list-none m-0 p-0">
            {config.navLinks.map(({ label, path }) => {
              if (label === 'Services') {
                return (
                  <li 
                    key={path}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <NavLink
                      to={path}
                      className={({ isActive }) =>
                        `text-[13.5px] font-sans transition-all duration-200 relative py-2 flex items-center gap-1 cursor-pointer ${
                          isActive
                            ? 'text-[#20243B] font-semibold after:content-[""] after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-[#B79B73]'
                            : 'text-[#292B35] font-normal hover:text-[#B79B73]'
                        }`
                      }
                    >
                      <span>{label}</span>
                      <ChevronDown 
                        size={13} 
                        className={`text-[#77747A] -mt-0.5 transition-transform duration-200 ${
                          servicesDropdown ? 'rotate-180 text-[#B79B73]' : ''
                        }`} 
                      />
                    </NavLink>

                    {/* Luxury Floating Dropdown Menu */}
                    {servicesDropdown && (
                      <div 
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      >
                        <div className="bg-[#F8F5F0] border border-[#E8D4BE] rounded-2xl p-2.5 shadow-2xl space-y-1">
                          <div className="px-3 py-1 text-[0.65rem] uppercase font-bold tracking-wider text-[#77747A] border-b border-[#E8D4BE]/60 pb-1.5 mb-1 flex items-center justify-between">
                            <span>Our 5 Service Offerings</span>
                            <span className="text-[#B79B73]">Ghaziabad</span>
                          </div>

                          {SERVICES_DROPDOWN.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.id}
                                to={`/services#${item.hash}`}
                                onClick={() => setServicesDropdown(false)}
                                className="p-2 rounded-xl flex items-start gap-2.5 hover:bg-white transition-all text-[#292B35] group"
                              >
                                <div className="w-7 h-7 rounded-lg bg-[#F4EDE2] group-hover:bg-[#B79B73] text-[#B79B73] group-hover:text-[#20243B] border border-[#E8D4BE] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                                  <Icon size={14} />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#20243B] group-hover:text-[#B79B73] transition-colors">
                                    {item.label}
                                  </div>
                                  <div className="text-[0.68rem] text-[#77747A] truncate">
                                    {item.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}

                          <div className="pt-1.5 border-t border-[#E8D4BE]/60 px-2">
                            <Link
                              to="/services"
                              onClick={() => setServicesDropdown(false)}
                              className="text-[0.72rem] font-bold text-[#20243B] hover:text-[#B79B73] flex items-center justify-between py-1 transition-colors"
                            >
                              <span>Explore All Services</span>
                              <ArrowRight size={12} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) =>
                      `text-[13.5px] font-sans transition-all duration-200 relative py-1 flex items-center gap-1 ${
                        isActive
                          ? 'text-[#20243B] font-semibold after:content-[""] after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-[#B79B73]'
                          : 'text-[#292B35] font-normal hover:text-[#B79B73]'
                      }`
                    }
                  >
                    <span>{label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── Search & Desktop CTA ───────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 sm:px-3 sm:py-1.5 rounded-full border border-[#E8D4BE] hover:border-[#B79B73] bg-white text-[#5E5B66] hover:text-[#20243B] text-xs font-medium flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
            aria-label="Search website"
          >
            <Search size={15} className="text-[#B79B73]" />
            <span className="hidden sm:inline text-xs">Search</span>
            <kbd className="hidden lg:inline-block text-[0.62rem] font-mono text-[#77747A] bg-[#F4EDE2] px-1.5 py-0.5 rounded border border-[#E8D4BE]">
              ⌘K
            </kbd>
          </button>

          <div className="hidden lg:block">
            <a
              href={whatsappUrl === '#' ? '/enquiry' : whatsappUrl}
              target={whatsappUrl === '#' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-semibold hover:shadow-xs active:scale-98 transition-all duration-200"
            >
              <MessageCircle size={15} className="shrink-0" aria-hidden="true" />
              <span>{whatsappUrl === '#' ? 'Plan an event' : 'Chat on WhatsApp'} ↗</span>
            </a>
          </div>

          {/* ── Mobile Hamburger ───────────────────────────────────────────── */}
          <button
            className="md:hidden p-2 text-[#20243B] hover:text-[#B79B73] transition-colors focus:outline-hidden"
            onClick={toggleDrawer}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ──────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 bg-[#20243B]/70 backdrop-blur-xs z-50 transition-opacity duration-300 md:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 right-0 w-[300px] max-w-[85vw] h-full bg-[#F8F5F0] z-50 shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out md:hidden overflow-y-auto ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        inert={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#E8D4BE] mb-6">
            <EventraLogo variant="dark" />
            <button
              onClick={closeDrawer}
              className="p-1.5 text-[#20243B] hover:text-[#B79B73] focus:outline-hidden cursor-pointer"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {config.navLinks.map(({ label, path }) => {
              if (label === 'Services') {
                return (
                  <div key={path} className="flex flex-col">
                    <div className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-white/60">
                      <NavLink
                        to={path}
                        onClick={closeDrawer}
                        className="text-sm font-semibold text-[#292B35] flex-1"
                      >
                        {label}
                      </NavLink>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="p-1 text-[#77747A] hover:text-[#B79B73]"
                      >
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#B79B73]' : ''}`} 
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="pl-4 pr-1 py-1 space-y-1 bg-white/40 rounded-xl mb-1">
                        {SERVICES_DROPDOWN.map((item) => (
                          <Link
                            key={item.id}
                            to={`/services#${item.hash}`}
                            onClick={closeDrawer}
                            className="flex items-center gap-2 py-1.5 px-2 text-xs text-[#5E5B66] hover:text-[#20243B] font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B79B73]" />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? 'bg-[#F3E5D3] text-[#20243B] font-bold border-l-3 border-[#B79B73]'
                        : 'text-[#292B35] font-medium hover:bg-white/60'
                    }`
                  }
                >
                  {label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#E8D4BE] flex flex-col gap-3">
          <a
            href={whatsappUrl === '#' ? '/enquiry' : whatsappUrl}
            target={whatsappUrl === '#' ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="w-full py-3 rounded-full bg-[#B79B73] text-[#20243B] text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-xs"
          >
            <MessageCircle size={15} />
            <span>{whatsappUrl === '#' ? 'Plan an event' : 'Chat on WhatsApp'}</span>
          </a>
          <span className="text-center text-[0.7rem] text-[#77747A]">
            Ghaziabad, Uttar Pradesh
          </span>
        </div>
      </div>

      {/* ── Search Command Palette Modal ─────────────────────────────── */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
