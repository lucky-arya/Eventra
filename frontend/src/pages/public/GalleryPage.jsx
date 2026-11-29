import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Gallery Page
 * 
 * Exact implementation of 05-gallery-page.png:
 * - Filter pills with icons: All Events, Weddings, Birthdays, Corporate Events, Social Events, Venues
 * - Asymmetric photo & video grid matching reference layout
 * - Interactive lightbox preview modal
 * - "Inspired by Our Work?" bottom banner with WhatsApp CTA
 */

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Gift, 
  Sparkles, 
  Users, 
  MapPin, 
  Play, 
  X, 
  MessageCircle, 
  Eye,
  ArrowRight 
} from 'lucide-react';
import { api } from '../../utils/api';

const DEFAULT_GALLERY_ITEMS = [
  {
    id: 1,
    title: 'The bridal bouquet',
    slug: 'regal-heritage-palace-wedding',
    category: 'Weddings',
    image: '/images/photo-1519741497674-611481863552.webp',
    aspect: 'wide',
  },
  {
    id: 2,
    title: 'Birthday balloons',
    slug: 'regal-heritage-palace-wedding',
    category: 'Weddings',
    image: '/images/photo-1530103862676-de8c9debad1d.webp',
    aspect: 'tall',
  },
  {
    id: 3,
    title: 'Fairylit Outdoor Banquet Lawn',
    slug: 'enchanted-floral-forest-reception',
    category: 'Venues',
    image: '/images/photo-1464366400600-7168b8af9bc3.webp',
    aspect: 'wide',
  },
  {
    id: 4,
    title: 'A quiet moment after the ceremony',
    slug: 'gourmet-sangeet-feast-live-grills',
    category: 'Social Events',
    image: '/images/photo-1520854221256-17451cc331bf.webp',
    aspect: 'square',
  },
  {
    id: 5,
    title: 'Sangeet & Dance Floor Celebration',
    slug: 'vibrant-sangeet-cocktail-night',
    category: 'Weddings',
    image: '/images/photo-1492684223066-81342ee5ff30.webp',
    aspect: 'video',
    isVideo: true,
    duration: '2:45',
  },
  {
    id: 6,
    title: 'Royal Floral Archway Entrance',
    slug: 'regal-heritage-palace-wedding',
    category: 'Weddings',
    image: '/images/photo-1583939003579-730e3918a45a.webp',
    aspect: 'tall',
  },
  {
    id: 7,
    title: 'Grand Ballroom Banquet Layout',
    slug: 'executive-corporate-gala',
    category: 'Corporate Events',
    image: '/images/photo-1511578314322-379afb476865.webp',
    aspect: 'wide',
  },
  {
    id: 8,
    title: 'Pastel Rose Blossom Arrangement',
    slug: 'candid-golden-hour-bridal-portraits',
    category: 'Weddings',
    image: '/images/photo-1511285560929-80b456fea0bc.webp',
    aspect: 'square',
  },
  {
    id: 9,
    title: 'Concert Grade Truss & Moving Head Stage',
    slug: 'executive-corporate-gala',
    category: 'Corporate Events',
    image: '/images/photo-1501386761578-eac5c94b800a.webp',
    aspect: 'wide',
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All Events');
  const [selectedImage, setSelectedImage] = useState(null);
  const lightbox = useRef(null);
  useEffect(() => {
    if (selectedImage) lightbox.current?.showModal();
  }, [selectedImage]);

  const [galleryItems, setGalleryItems] = useState(DEFAULT_GALLERY_ITEMS);

  const filterTabs = [
    { id: 'All Events', label: 'All Events', icon: Sparkles },
    { id: 'Weddings', label: 'Weddings', icon: Heart },
    { id: 'Birthdays', label: 'Birthdays', icon: Gift },
    { id: 'Corporate Events', label: 'Corporate Events', icon: Sparkles },
    { id: 'Social Events', label: 'Social Events', icon: Users },
    { id: 'Venues', label: 'Venues', icon: MapPin },
  ];

  useEffect(() => {
    let isMounted = true;
    api.get('/public/gallery/albums')
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          const dbItems = data.map((album, idx) => {
            const aspectOptions = ['wide', 'tall', 'square', 'video'];
            const aspect = aspectOptions[idx % aspectOptions.length];
            const isVideo = aspect === 'video';
            const catMap = {
              Decorations: 'Weddings',
              'Chef Services': 'Social Events',
              Photography: 'Weddings',
              Catering: 'Social Events',
              Venues: 'Venues',
            };
            const mappedCat = catMap[album.category] || album.category || 'Weddings';

            // High-res image from album or default rotation
            const img = album.cover_image || album.cover_image_path || DEFAULT_GALLERY_ITEMS[idx % DEFAULT_GALLERY_ITEMS.length].image;

            return {
              id: `album-${album.id}`,
              title: album.title,
              slug: album.slug,
              category: mappedCat,
              image: img,
              aspect,
              isVideo,
              duration: isVideo ? '2:30' : undefined,
            };
          });

          // Prepend DB albums while keeping default showcase items for complete category coverage
          setGalleryItems([...dbItems, ...DEFAULT_GALLERY_ITEMS]);
        }
      })
      .catch(() => {
        // Keeps default items if offline
      });

    return () => { isMounted = false; };
  }, []);

  const filteredItems = activeFilter === 'All Events' 
    ? galleryItems 
    : galleryItems.filter((item) => item.category === activeFilter);


  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. Category Filter Pills matching 05-gallery-page.png ──────── */}
      <section className="pt-7 sm:pt-9 pb-2 bg-[#F8F5F0]" id="gallery-grid">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="collection-intro"><div><h1>Event gallery</h1><p>Browse the spaces, ceremonies and details that make a celebration.</p></div><img src="/images/photo-1519741497674-611481863552.webp" alt="" /></div>
          <div className="flex items-center justify-start gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar py-2">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  aria-pressed={isActive}
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-xs ${
                    isActive
                      ? 'bg-[#20243B] text-white font-semibold'
                      : 'bg-white border border-[#E8D4BE] text-[#292B35] hover:border-[#B79B73]'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'text-[#B79B73]' : 'text-[#77747A]'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. Asymmetric Gallery Grid matching 05-gallery-page.png ─────── */}
      <section className="pb-20 pt-4 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <button type="button"
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="rounded-2xl overflow-hidden border border-[#E8D4BE] shadow-xs relative group cursor-pointer bg-white h-64 sm:h-72"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {item.isVideo ? (
                  <div className="absolute inset-0 bg-[#20243B]/40 flex flex-col items-center justify-center text-white">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-[#20243B] flex items-center justify-center shadow-lg mb-2 group-hover:scale-110 transition-transform">
                      <Play size={18} fill="currentColor" className="ml-0.5" />
                    </div>
                    <span className="text-xs font-bold tracking-wide">Watch Our Events</span>
                    <span className="absolute bottom-3 right-3 text-[0.7rem] bg-black/60 px-2 py-0.5 rounded font-mono">
                      {item.duration}
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-white text-xs font-semibold drop-shadow-md line-clamp-1">
                        {item.title}
                      </span>
                      {item.slug && (
                        <span className="text-[#B79B73] text-[0.68rem] font-bold uppercase tracking-wider flex items-center gap-1 shrink-0 ml-2">
                          Album <ArrowRight size={11} />
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. "Inspired by Our Work?" Bottom Banner ───────────────────── */}
      <section className="py-10 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
                Inspired by Our Work?
              </h3>
              <p className="text-white/70 text-xs sm:text-sm">
                Let's make your event even more special.
              </p>
            </div>

            <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

      {/* ── Lightbox Modal ─────────────────────────────────────────────── */}
      {selectedImage && (
        <dialog ref={lightbox} aria-label={selectedImage.title} onClose={() => setSelectedImage(null)}
          className="gallery-dialog"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close photograph" className="absolute -top-10 right-0 text-white hover:text-[#B79B73] p-1"
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl border border-white/20"
            />
            <div className="mt-4 text-center flex flex-col items-center gap-2">
              <span className="text-white text-sm font-semibold">{selectedImage.title}</span>
              {selectedImage.slug && (
                <Link
                  to={`/gallery/${selectedImage.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#B79B73] hover:text-[#C5A265] font-semibold underline underline-offset-4 transition-colors"
                >
                  <span>Explore Complete Event Album Story</span>
                  <ArrowRight size={13} />
                </Link>
              )}
            </div>
          </div>
        </dialog>
      )}

    </div>
  );
}
