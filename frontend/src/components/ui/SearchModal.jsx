/**
 * EVENTRA — Fast Public Search & Discovery Modal
 * 
 * Lightweight command-palette style search indexing services, curated packages,
 * gallery showcases, and common celebration FAQs.
 * Opens via Navbar search icon or Ctrl+K / Cmd+K.
 */

import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  X, 
  ArrowRight, 
  Sparkles, 
  Package, 
  Layers, 
  Image as ImageIcon, 
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import { buildWhatsAppUrl, buildWhatsAppMessage } from '../../utils/whatsapp';

const SEARCH_INDEX = [
  // Categories & Services
  { title: 'Decorations & Stage Themes', category: 'Service', path: '/services', subtitle: 'Floral mandaps, chandeliers, LED tunnels, fairy light canopies' },
  { title: 'Chef Services & Live Stations', category: 'Service', path: '/services', subtitle: 'Celebrity chefs, live counters, royal Awadhi dining' },
  { title: 'Cinematic Photography & Drone', category: 'Service', path: '/services', subtitle: 'Candid portraits, heirloom photobooks, 4K wedding films' },
  { title: 'Gourmet Catering & Grazing Tables', category: 'Service', path: '/services', subtitle: 'Multi-cuisine buffets, artisan desserts, live chaat' },
  { title: 'Banquet Venues & Open Lawns', category: 'Service', path: '/services', subtitle: 'Heritage ballrooms and lawns across Ghaziabad NCR' },

  // Packages
  { title: 'Royal Wedding Celebration Package', category: 'Package', path: '/packages/royal-wedding-celebration', subtitle: 'Flagship all-inclusive floral stage, catering & cinematography' },
  { title: 'Grand Anniversary Gala Package', category: 'Package', path: '/packages/grand-anniversary-gala', subtitle: 'Intimate silver & golden jubilee milestone styling' },
  { title: 'Bespoke Birthday Extravaganza', category: 'Package', path: '/packages/bespoke-birthday-extravaganza', subtitle: 'Interactive kid & family entertainment themes' },
  { title: 'Executive Corporate Gala Package', category: 'Package', path: '/packages/executive-corporate-gala', subtitle: 'Annual summit AV, stagecraft, and executive dining' },
  { title: 'Vibrant Sangeet & Cocktail Night', category: 'Package', path: '/packages/vibrant-sangeet-cocktail-night', subtitle: 'LED illuminated dance floor, mood lighting, and gourmet finger foods' },

  // Gallery Albums
  { title: 'Regal Heritage Palace Wedding Album', category: 'Gallery', path: '/gallery/regal-heritage-palace-wedding', subtitle: '18 high-resolution photos of floral mandap and chandeliers' },
  { title: 'Gourmet Sangeet Feast & Live Grills Album', category: 'Gallery', path: '/gallery/gourmet-sangeet-feast-live-grills', subtitle: '12 photos of interactive culinary stations' },
  { title: 'Candid Golden Hour Bridal Portraits Album', category: 'Gallery', path: '/gallery/candid-golden-hour-bridal-portraits', subtitle: '24 photos of daylight wedding portraiture' },

  // Help & Inquiries
  { title: 'How to Submit a Custom Event Inquiry', category: 'Help', path: '/enquiry', subtitle: 'Choose multiple services and preferred date in Ghaziabad' },
  { title: 'Frequently Asked Questions & Booking Process', category: 'Help', path: '/faq', subtitle: 'Package inclusions, booking advance, vendor curation' },
  { title: 'About Eventra & Company Story', category: 'About', path: '/about', subtitle: 'Celebrations Made Simple. Our mission, values, and leadership team' },
  { title: 'Contact Us & Office Location', category: 'Contact', path: '/contact', subtitle: 'Phone, email, and Ghaziabad headquarters address' },
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const filteredResults = query.trim()
    ? SEARCH_INDEX.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_INDEX.slice(0, 6); // Default popular recommendations

  const handleSelect = (item) => {
    onClose();
    navigate(item.path);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredResults.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % Math.max(1, filteredResults.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults[selectedIndex]) {
        handleSelect(filteredResults[selectedIndex]);
      }
    }
  };

  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(`Hello Eventra, I searched for "${query}" on your website and would like guidance.`);

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#20243B]/80 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#F8F5F0] border border-[#E8D4BE] rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[#292B35] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Search Input Bar */}
        <div className="relative border-b border-[#E8D4BE] p-4 sm:p-5 flex items-center gap-3 bg-white">
          <Search size={20} className="text-[#B79B73] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            onKeyDown={handleKeyDown}
            placeholder="Search services, packages, floral decor, catering..."
            className="w-full bg-transparent text-sm sm:text-base text-[#20243B] placeholder-[#77747A] focus:outline-hidden font-medium"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#F8F5F0] text-[#77747A] hover:text-[#20243B] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-1">
          {filteredResults.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <Sparkles size={36} className="mx-auto text-[#B79B73]/50 mb-3" />
              <h4 className="text-base font-bold text-[#20243B] mb-1">
                No matching results found for "{query}"
              </h4>
              <p className="text-xs text-[#5E5B66] max-w-sm mx-auto mb-6">
                Try searching for keywords like "wedding", "mandap", "buffet", "anniversary", or contact our curation team directly on WhatsApp.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B79B73] text-[#20243B] text-xs font-semibold hover:bg-[#C9AF8B] transition-all shadow-xs"
              >
                <MessageCircle size={15} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          ) : (
            <>
              <div className="px-3 py-1.5 text-[0.68rem] uppercase font-bold tracking-wider text-[#77747A] flex items-center justify-between">
                <span>{query.trim() ? `Search Results (${filteredResults.length})` : 'Popular Recommendations'}</span>
                <span className="font-mono text-[0.65rem] text-[#B79B73]">↑↓ Navigate &middot; ↵ Open</span>
              </div>

              {filteredResults.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                const getIcon = () => {
                  switch (item.category) {
                    case 'Package': return Package;
                    case 'Service': return Layers;
                    case 'Gallery': return ImageIcon;
                    default: return HelpCircle;
                  }
                };
                const Icon = getIcon();

                return (
                  <div
                    key={idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`p-3 sm:p-3.5 rounded-2xl flex items-center justify-between gap-4 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#20243B] text-white shadow-md'
                        : 'hover:bg-white text-[#292B35]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected 
                          ? 'bg-[#B79B73] text-[#20243B]' 
                          : 'bg-[#F4EDE2] text-[#B79B73] border border-[#E8D4BE]'
                      }`}>
                        <Icon size={16} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-[#20243B]'}`}>
                            {item.title}
                          </span>
                          <span className={`text-[0.65rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                            isSelected 
                              ? 'bg-white/20 text-[#B79B73]' 
                              : 'bg-[#E8D4BE]/60 text-[#20243B]'
                          }`}>
                            {item.category}
                          </span>
                        </div>
                        <p className={`text-xs truncate ${isSelected ? 'text-white/70' : 'text-[#5E5B66]'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowRight size={15} className={`shrink-0 ${isSelected ? 'text-[#B79B73]' : 'text-transparent'}`} />
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-[#F4EDE2] border-t border-[#E8D4BE] flex items-center justify-between text-xs text-[#5E5B66]">
          <span>Eventra &middot; Celebrations Made Simple</span>
          <span className="font-mono text-[0.7rem] bg-white px-2 py-0.5 rounded border border-[#E8D4BE]">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
