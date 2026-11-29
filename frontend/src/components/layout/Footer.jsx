import EnquiryAction from '../ui/EnquiryAction';
/**
 * EVENTRA — Footer Component
 *
 * Implements 01-homepage-full-page.png:
 * - Dark Navy background (#20243B)
 * - Authentic Eventra logo with golden botanical emblem
 * - 4 columns: Quick Links, Our Services, Contact Us, Follow Us
 * - Outline WhatsApp pill button
 * - Bottom copyright and discreet Staff Portal link
 */

import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import config from '../../config';
import EventraLogo from '../ui/EventraLogo';
import { useSiteSettings } from '../../context/SiteSettingsContext';

const SocialCircle = ({ href, label, children }) => href && href !== '#' && (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#B79B73] hover:bg-white/5 transition-all duration-200"
  >
    {children}
  </a>
);

export default function Footer() {
  const { settings } = useSiteSettings();
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Decorations', path: '/services#decorations' },
    { label: 'Chef Services', path: '/services#chef-services' },
    { label: 'Photography', path: '/services#photography' },
    { label: 'Catering', path: '/services#catering' },
    { label: 'Venues', path: '/services#venues' },
  ];

  return (
    <footer className="bg-[#20243B] text-white pt-16 pb-8 border-t border-white/10" role="contentinfo">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6">
        
        {/* ── Main 4-Column Layout ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1 — Brand (Col 4) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <EventraLogo variant="light" className="items-start text-left mb-4" />
          </div>

          {/* Column 2 — Quick Links (Col 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-semibold !text-white tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
              {config.navLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-xs text-white/70 hover:text-[#B79B73] transition-colors duration-200 font-normal"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services (Col 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-semibold !text-white tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
              {serviceLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="text-xs text-white/70 hover:text-[#B79B73] transition-colors duration-200 font-normal"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Us (Col 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-semibold !text-white tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3 list-none p-0 m-0 text-xs text-white/70">
              {settings.phone && <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#B79B73] shrink-0" aria-hidden="true" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </li>}
              {settings.email && <li className="flex items-center gap-2">
                <Mail size={14} className="text-[#B79B73] shrink-0" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="truncate hover:text-white transition-colors">
                  {settings.email}
                </a>
              </li>}
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-[#B79B73] shrink-0" aria-hidden="true" />
                <span>{settings.address || 'Ghaziabad, Uttar Pradesh'}</span>
              </li>
            </ul>
          </div>

          {/* Column 5 — Follow Us (Col 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-semibold text-white tracking-wider mb-4">
              Get in touch
            </h4>
            <div className="flex items-center gap-2 mb-5">
              <SocialCircle href={settings.instagram_url || config.socials.instagram} label="Instagram">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </SocialCircle>
              <SocialCircle href={settings.facebook_url || config.socials.facebook} label="Facebook">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialCircle>
              <SocialCircle href={settings.youtube_url || config.socials.youtube} label="YouTube">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
                </svg>
              </SocialCircle>
              <SocialCircle href={settings.pinterest_url || config.socials.pinterest} label="Pinterest">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.2-5.08 1.2-5.08s-.31-.61-.31-1.52c0-1.42.82-2.49 1.85-2.49.87 0 1.29.66 1.29 1.44 0 .88-.56 2.19-.85 3.41-.24 1.02.51 1.85 1.52 1.85 1.82 0 3.22-1.92 3.22-4.69 0-2.45-1.76-4.17-4.27-4.17-2.91 0-4.62 2.18-4.62 4.44 0 .88.34 1.82.76 2.33.08.1.1.19.07.29l-.28 1.16c-.05.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.31 2.41-6.35 6.94-6.35 3.65 0 6.48 2.6 6.48 6.07 0 3.62-2.28 6.54-5.46 6.54-1.07 0-2.07-.55-2.41-1.21l-.66 2.5c-.24.91-.88 2.06-1.32 2.76A10 10 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </SocialCircle>
            </div>

            <EnquiryAction className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/40 text-white/90 hover:text-white hover:border-[#B79B73] text-xs font-semibold transition-all" />
          </div>

        </div>

        {/* ── Bottom Copyright ───────────────────────────────────────────── */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex items-center gap-3">
            <p className="m-0">© {currentYear} Eventra. All rights reserved.</p>
            <span>•</span>
            <Link to="/admin" className="text-white/40 hover:text-[#B79B73] transition-colors">
              Staff Portal
            </Link>
            <span>•</span>
            <Link to="/provider" className="text-white/40 hover:text-[#B79B73] transition-colors">
              Partner Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
