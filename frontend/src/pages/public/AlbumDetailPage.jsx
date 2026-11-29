import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Public Gallery Album Detail Page
 * 
 * Showcase deep-dive for `/gallery/:slug` with:
 * - Luxury breadcrumbs & category header
 * - High-resolution editorial photo grid
 * - Interactive lightbox preview modal with keyboard navigation
 * - Bottom WhatsApp consultation banner
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Calendar, 
  MapPin, 
  Sparkles, 
  ArrowLeft, 
  MessageCircle, 
  Maximize2, 
  X, 
  ChevronLeft, 
  Camera 
} from 'lucide-react';
import { api } from '../../utils/api';

export default function AlbumDetailPage() {
  const { slug } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    api.get(`/public/gallery/albums/${slug}`)
      .then((data) => {
        setAlbum(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback editorial showcase
        setAlbum({
          title: 'Regal Heritage Palace Wedding',
          slug: 'regal-heritage-palace-wedding',
          category: 'Decorations',
          description: 'An opulent royal wedding celebration featuring custom fresh rose mandap styling, crystal chandeliers, ambient warm architectural wash lighting, and bespoke banquet table arrangements in Ghaziabad.',
          event_date: 'November 2026',
          location: 'Raj Nagar Extension, Ghaziabad',
          media: [
            {
              id: 1,
              alt_text: 'Grand Floral Mandap Stage with Crystal Chandeliers',
              relative_path: '/images/photo-1519741497674-611481863552.webp',
              aspect: 'col-span-1 md:col-span-2 aspect-[16/10]',
            },
            {
              id: 2,
              alt_text: 'Intimate Candlelit Dining Setup & Floral Centerpieces',
              relative_path: '/images/photo-1520854221256-17451cc331bf.webp',
              aspect: 'aspect-square',
            },
            {
              id: 3,
              alt_text: 'Handcrafted Tiered Wedding Cake with Real Roses',
              relative_path: '/images/photo-1530103862676-de8c9debad1d.webp',
              aspect: 'aspect-[3/4]',
            },
            {
              id: 4,
              alt_text: 'Royal Entrance Archway with Pastel Drapes',
              relative_path: '/images/photo-1583939003579-730e3918a45a.webp',
              aspect: 'aspect-[3/4]',
            },
            {
              id: 5,
              alt_text: 'Grand Ballroom Banquet Layout with Mood Wash Lighting',
              relative_path: '/images/photo-1511578314322-379afb476865.webp',
              aspect: 'col-span-1 md:col-span-2 aspect-[16/10]',
            },
            {
              id: 6,
              alt_text: 'Fairylit Garden Reception Lawn',
              relative_path: '/images/photo-1464366400600-7168b8af9bc3.webp',
              aspect: 'aspect-square',
            },
          ]
        });
        setLoading(false);
      });
  }, [slug]);

  const mediaList = (album?.media && album.media.length > 0) ? album.media : [
    {
      id: 1,
      alt_text: 'Grand Floral Mandap Stage with Crystal Chandeliers',
      relative_path: '/images/photo-1519741497674-611481863552.webp',
      aspect: 'col-span-1 md:col-span-2 aspect-[16/10]',
    },
    {
      id: 2,
      alt_text: 'Intimate Candlelit Dining Setup & Floral Centerpieces',
      relative_path: '/images/photo-1520854221256-17451cc331bf.webp',
      aspect: 'aspect-square',
    },
    {
      id: 3,
      alt_text: 'Handcrafted Tiered Wedding Cake with Real Roses',
      relative_path: '/images/photo-1530103862676-de8c9debad1d.webp',
      aspect: 'aspect-[3/4]',
    },
    {
      id: 4,
      alt_text: 'Royal Entrance Archway with Pastel Drapes',
      relative_path: '/images/photo-1583939003579-730e3918a45a.webp',
      aspect: 'aspect-[3/4]',
    },
    {
      id: 5,
      alt_text: 'Grand Ballroom Banquet Layout with Mood Wash Lighting',
      relative_path: '/images/photo-1511578314322-379afb476865.webp',
      aspect: 'col-span-1 md:col-span-2 aspect-[16/10]',
    },
    {
      id: 6,
      alt_text: 'Fairylit Garden Reception Lawn',
      relative_path: '/images/photo-1464366400600-7168b8af9bc3.webp',
      aspect: 'aspect-square',
    },
  ];

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && mediaList.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + mediaList.length) % mediaList.length);
    }
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (lightboxIndex !== null && mediaList.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % mediaList.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, mediaList]);

  const whatsappMessage = `Hello Eventra, I love the styling of "${album?.title || 'this gallery celebration'}". Can you share details for planning something similar?`;

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-[#F8F5F0] flex items-center justify-center text-[#5E5B66]">
        <div className="animate-pulse tracking-widest text-sm font-semibold uppercase">
          Loading Event Album...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] text-[#292B35] min-h-screen">
      {/* ── Breadcrumb Bar ─────────────────────────────────────────────── */}
      <nav className="bg-[#F4EDE2] border-b border-[#E8D4BE] py-3.5 px-4 md:px-8 text-xs text-[#5E5B66]">
        <div className="max-w-[1320px] mx-auto flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-[#B79B73] transition-colors">Home</Link>
          <ChevronRight size={13} className="text-[#B79B73]/60" />
          <Link to="/gallery" className="hover:text-[#B79B73] transition-colors">Event Gallery</Link>
          <ChevronRight size={13} className="text-[#B79B73]/60" />
          <span className="text-[#20243B] font-semibold truncate max-w-xs">{album?.title}</span>
        </div>
      </nav>

      {/* ── Album Header ───────────────────────────────────────────────── */}
      <header className="py-6 sm:py-8 max-w-[1320px] mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.2em] font-bold px-3 py-1 rounded-full bg-[#E8D4BE]/50 text-[#20243B] border border-[#B79B73]/40">
              {album?.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-[#5E5B66]">
              <Calendar size={13} className="text-[#B79B73]" />
              <span>{album?.event_date || 'Ghaziabad, UP'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#5E5B66]">
              <MapPin size={13} className="text-[#B79B73]" />
              <span>{album?.location || 'Ghaziabad, UP'}</span>
            </div>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-normal text-[#20243B] leading-tight mb-4">
            {album?.title}
          </h1>

          <p className="text-sm sm:text-base text-[#5E5B66] leading-relaxed font-normal">
            {album?.description}
          </p>
        </div>
      </header>

      {/* ── Photo Gallery Masonry / Grid ──────────────────────────────── */}
      <section className="pb-20 max-w-[1320px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaList.map((item, idx) => {
            const aspectClass = item.aspect || 'aspect-[4/3]';
            return (
              <div
                key={item.id || idx}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative rounded-2xl overflow-hidden bg-[#20243B] border border-[#E8D4BE] shadow-xs cursor-pointer hover:shadow-xl transition-all duration-300 ${aspectClass}`}
              >
                <img
                  src={item.relative_path}
                  alt={item.alt_text || album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20243B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <p className="text-white text-xs font-semibold drop-shadow-md">
                    {item.alt_text}
                  </p>
                  <span className="text-gold-light text-[0.7rem] uppercase tracking-wider font-bold mt-1 flex items-center gap-1">
                    <Maximize2 size={12} /> Click to View Fullscreen
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Bottom Callout Banner ───────────────────────────────────────── */}
      <section className="py-14 bg-[#20243B] text-white">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-normal !text-white mb-3">
            Want This Aesthetic for Your Next <em className="font-serif italic text-[#B79B73] font-normal">Celebration?</em>
          </h2>
          <p className="text-white/70 text-xs sm:text-sm max-w-lg mx-auto mb-8 leading-relaxed">
            Connect directly with Eventra specialists on WhatsApp to adapt this floral, lighting, or catering vision for your event date.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <EnquiryAction className="px-7 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-semibold inline-flex items-center gap-2 shadow-gold hover:scale-[1.02] transition-all cursor-pointer" />
            <Link
              to="/gallery"
              className="px-6 py-3.5 rounded-full border border-white/30 text-white hover:border-[#B79B73] text-xs font-semibold inline-flex items-center gap-2 transition-all"
            >
              <ArrowLeft size={14} />
              <span>Back to All Albums</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Lightbox Modal ─────────────────────────────────────────────── */}
      {lightboxIndex !== null && mediaList[lightboxIndex] && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-50 cursor-pointer"
            aria-label="Close fullscreen view"
          >
            <X size={24} />
          </button>

          {/* Previous image */}
          {mediaList.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-50 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Next image */}
          {mediaList.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-50 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Image & Caption */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={mediaList[lightboxIndex].relative_path}
              alt={mediaList[lightboxIndex].alt_text || album.title}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white text-sm font-medium">
                {mediaList[lightboxIndex].alt_text || album.title}
              </p>
              <span className="text-white/40 text-xs mt-1 block">
                Photo {lightboxIndex + 1} of {mediaList.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
