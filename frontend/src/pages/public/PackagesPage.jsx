import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Packages Page
 *
 * Implements 03-packages-page.png layout with:
 * - High-resolution Unsplash photography (sharp, unpixelated, luxury)
 * - Decorative corner SVGs removed for a clean, modern aesthetic
 * - Filter pills with icons: Wedding, Birthday, Corporate, Social Events, Custom Events
 * - 3 Prominent Cards:
 *   1. Royal Celebration (with ★ Most Popular badge, Up to 200 Guests, ₹1,50,000+)
 *   2. Elegant Affair (Up to 100 Guests, ₹75,000+)
 *   3. Celebration Plus (Up to 500 Guests, ₹2,50,000+)
 * - "More Than Just a Package" (5 trust pillars with vertical dividers)
 * - "Explore Our Event Gallery" showcase
 * - "Loved by Our Clients" 3-card testimonials
 * - "Ready to Book Your Dream Event?" dark navy banner with WhatsApp CTA
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Check, 
  Users, 
  Sparkles, 
  Gift, 
  Star, 
  Heart, 
  Award, 
  ShieldCheck, 
  Palette, 
  Headphones, 
  Eye, 
  ArrowRight 
} from 'lucide-react';
import { api } from '../../utils/api';

// Fallback high-res Unsplash photography for package event types
const EVENT_TYPE_IMAGES = {
  Wedding: '/images/photo-1519741497674-611481863552.webp',
  Anniversary: '/images/photo-1464366400600-7168b8af9bc3.webp',
  Birthday: '/images/photo-1530103862676-de8c9debad1d.webp',
  Corporate: '/images/photo-1511578314322-379afb476865.webp',
  'Social Events': '/images/photo-1492684223066-81342ee5ff30.webp',
  'Custom Events': '/images/photo-1520854221256-17451cc331bf.webp',
};

// Default high-res fallback packages
const DEFAULT_PACKAGES = [
  {
    id: 1,
    title: 'Royal Celebration',
    slug: 'royal-wedding-celebration',
    subtitle: 'Perfect for grand weddings & receptions',
    event_type: 'Wedding',
    isPopular: true,
    guestCapacity: 'Up to 200 Guests',
    price: '₹1,50,000+',
    image: '/images/photo-1519741497674-611481863552.webp',
    inclusions: [
      'Elegant Decorations',
      'Professional Photography',
      'Premium Catering',
      'Dedicated Event Manager',
    ],
  },
  {
    id: 2,
    title: 'Elegant Affair',
    slug: 'grand-anniversary-gala',
    subtitle: 'Ideal for intimate celebrations',
    event_type: 'Wedding',
    isPopular: false,
    guestCapacity: 'Up to 100 Guests',
    price: '₹75,000+',
    image: '/images/photo-1464366400600-7168b8af9bc3.webp',
    inclusions: [
      'Beautiful Decor Setup',
      'Culinary Delights',
      'Photography Coverage',
      'Personalized Support',
    ],
  },
  {
    id: 3,
    title: 'Celebration Plus',
    slug: 'executive-corporate-gala',
    subtitle: 'For bigger gatherings & special events',
    event_type: 'Corporate',
    isPopular: false,
    guestCapacity: 'Up to 500 Guests',
    price: '₹2,50,000+',
    image: '/images/photo-1511578314322-379afb476865.webp',
    inclusions: [
      'Premium Decor & Lighting',
      'Live Food Stations',
      'Event Photography & Video',
      'On-site Support',
    ],
  },
];

export default function PackagesPage() {
  const [activeCategory, setActiveCategory] = useState('All events');
  const [packagesList, setPackagesList] = useState(DEFAULT_PACKAGES);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.get('/public/packages')
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item, index) => {
            let inc = [];
            try {
              inc = Array.isArray(item.inclusions) 
                ? item.inclusions 
                : (typeof item.inclusions_json === 'string' ? JSON.parse(item.inclusions_json) : []);
            } catch {
              inc = ['Elegant Decorations', 'Professional Photography', 'Premium Catering'];
            }
            if (!inc.length) {
              inc = ['Elegant Decorations', 'Professional Photography', 'Premium Catering'];
            }

            const imgKey = item.event_type || 'Wedding';
            const img = EVENT_TYPE_IMAGES[imgKey] || EVENT_TYPE_IMAGES.Wedding;

            return {
              id: item.id,
              title: item.name,
              slug: item.slug,
              subtitle: item.description || 'Curated luxury event package tailored for Ghaziabad celebrations',
              event_type: item.event_type || 'Wedding',
              isPopular: item.display_order === 1 || index === 0,
              guestCapacity: item.guest_max ? `Up to ${item.guest_max} Guests` : (item.guest_min ? `${item.guest_min}+ Guests` : 'Up to 200 Guests'),
              price: item.price_label || (item.price_amount ? `₹${Number(item.price_amount).toLocaleString('en-IN')}+` : '₹1,50,000+'),
              image: img,
              inclusions: inc.slice(0, 4),
            };
          });
          setPackagesList(mapped);
        }
      })
      .catch(() => {
        // Keeps DEFAULT_PACKAGES if offline/fallback
      });

    return () => { isMounted = false; };
  }, []);

  const filterTabs = [
    { id: 'All events', label: 'All events', icon: Users },
    { id: 'Wedding', label: 'Wedding', icon: Heart },
    { id: 'Birthday', label: 'Birthday', icon: Gift },
    { id: 'Corporate', label: 'Corporate', icon: Star },
    { id: 'Social Events', label: 'Social Events', icon: Sparkles },
    { id: 'Custom Events', label: 'Custom events', icon: Users },
  ];

  // Filter packages based on activeCategory pill
  const filteredPackages = packagesList.filter((pkg) => {
    if (activeCategory === 'Wedding') return pkg.event_type.toLowerCase() === 'wedding';
    if (activeCategory === 'Birthday') return pkg.event_type.toLowerCase() === 'birthday';
    if (activeCategory === 'Corporate') return pkg.event_type.toLowerCase() === 'corporate';
    if (activeCategory === 'Social Events') return ['social events', 'anniversary', 'festival'].includes(pkg.event_type.toLowerCase());
    return activeCategory === 'All events' || pkg.event_type.toLowerCase().includes('custom');
  });



  const galleryPreviews = [
    '/images/photo-1520854221256-17451cc331bf.webp',
    '/images/photo-1492684223066-81342ee5ff30.webp',
    '/images/photo-1530103862676-de8c9debad1d.webp',
    '/images/photo-1519741497674-611481863552.webp',
    '/images/photo-1583939003579-730e3918a45a.webp',
  ];

  const testimonials = [
    {
      quote: '"Eventra made our wedding magical! Highly recommended."',
      name: 'Priya Sharma',
      avatar: '/images/photo-1534528741775-53994a69daeb.webp',
    },
    {
      quote: '"Excellent service and amazing team. Our anniversary was perfect!"',
      name: 'Rahul Mehta',
      avatar: '/images/photo-1507003211169-0a1dd7228f2d.webp',
    },
    {
      quote: '"Professional, creative and so easy to work with!"',
      name: 'Neha Verma',
      avatar: '/images/photo-1517841905240-472988babdf9.webp',
    },
  ];

  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. Category Filter Pills matching 03-packages-page.png ─────── */}
      <section className="pt-7 sm:pt-9 pb-2 bg-[#F8F5F0]" id="packages-grid">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="collection-intro"><div><h1>Event packages</h1><p>Explore menus, styling and event coverage by occasion.</p></div><img src="/images/photo-1511285560929-80b456fea0bc.webp" alt="" /></div>
          <div className="flex items-center justify-start gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar py-2">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  aria-pressed={isActive}
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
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

      {/* ── 3. The 3 Prominent Packages matching 03-packages-page.png ────── */}
      <section className="pb-20 pt-4 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPackages.length === 0 && <p className="col-span-full">No packages listed for this occasion. <Link className="underline" to="/enquiry" state={{ eventType: activeCategory }}>Plan a custom event</Link></p>}
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl border border-[#E8D4BE] overflow-hidden shadow-card flex flex-col hover:-translate-y-1.5 hover:shadow-elevated transition-all duration-300"
              >
                {/* High-Res Image with optional "★ Most Popular" badge */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {pkg.isPopular && (
                    <div className="absolute top-4 left-4 bg-[#B79B73] text-[#20243B] text-[0.7rem] font-bold px-3 py-1 rounded-md shadow-xs">
                      ★ Most Popular
                    </div>
                  )}
                </div>

                <div className="p-8 flex flex-col flex-1 text-center">
                  <Link to={`/packages/${pkg.slug}`}>
                    <h3 className="font-heading text-2xl font-bold text-[#20243B] mb-1.5 hover:text-[#B79B73] transition-colors">
                      {pkg.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#77747A] mb-6 font-normal">
                    {pkg.subtitle}
                  </p>

                  {/* Checklist */}
                  <div className="border-t border-[#F0E6D8] pt-5 mb-6 flex-1 text-left">
                    <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                      {pkg.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#292B35]">
                          <Check size={15} className="text-[#B79B73] shrink-0" />
                          <span className="font-normal">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Capacity & Price Row */}
                  <div className="flex items-center justify-between text-xs font-semibold py-3 border-t border-[#F0E6D8] mb-5">
                    <div className="flex items-center gap-1.5 text-[#292B35]">
                      <Users size={15} className="text-[#B79B73]" />
                      <span>{pkg.guestCapacity}</span>
                    </div>
                    <div className="price-text text-lg text-navy">
                      {pkg.price}
                    </div>
                  </div>

                  {/* WhatsApp CTA Button matching 03-packages-page.png */}
                  <EnquiryAction packageName={pkg.title} className="w-full py-3 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98" />
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#77747A] mt-10 font-normal">
            *Indicative planning rates. Exact quotations depend on confirmed guest count, selected venue in Ghaziabad, and custom menu choices.
          </p>
        </div>
      </section>

      {/* ── 4. "More Than Just a Package" (Why Choose Eventra) ──────────── */}
      <section className="py-16 bg-[#F4EDE2] border-y border-[#E8D4BE]" aria-label="Why Choose Eventra">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-12">
            More Than Just a Package
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:divide-x md:divide-[#E8D4BE]">
            {[
              { icon: Award, label: 'Premium Quality Services' },
              { icon: Users, label: 'Expert Professionals' },
              { icon: ShieldCheck, label: 'Trusted & Reliable' },
              { icon: Palette, label: 'Creative Designs' },
              { icon: Headphones, label: 'Dedicated Support' },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="flex flex-col items-center px-4">
                  <div className="w-12 h-12 rounded-full border border-[#B79B73] flex items-center justify-center text-[#B79B73] mb-3">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#20243B]">
                    {p.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. "Get Inspired — Explore Our Event Gallery" ────────────────── */}
      <section className="py-20 bg-[#F8F5F0]" aria-label="Gallery Preview">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Block */}
            <div className="lg:col-span-4 bg-[#20243B] text-white p-8 sm:p-10 rounded-2xl relative overflow-hidden shadow-xl">
              <span className="text-[#B79B73] text-xs font-semibold block mb-2">Get Inspired</span>
              <h2 className="font-heading text-3xl !text-white font-normal mb-3 leading-tight">
                Explore Our Event Gallery
              </h2>
              <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6">
                See how we bring celebrations to life across Ghaziabad and NCR.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#B79B73] text-[#B79B73] hover:bg-[#B79B73] hover:text-[#20243B] text-xs font-semibold transition-all"
              >
                <Eye size={14} />
                <span>View Gallery →</span>
              </Link>
            </div>

            {/* Right Images (5 high-res Unsplash photos) matching 03-packages-page.png */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {galleryPreviews.map((img, i) => (
                <div key={i} className="h-44 rounded-xl overflow-hidden shadow-xs">
                  <img src={img} alt="Gallery celebration" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. "Loved by Our Clients" Testimonials ──────────────────────── */}
      <section className="py-16 bg-[#F8F5F0] border-t border-[#E8D4BE]" aria-label="Testimonials">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-10">
            Loved by Our Clients
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8D4BE] shadow-card flex flex-col items-center text-center"
              >
                <p className="font-heading italic text-sm text-[#20243B] mb-4">
                  {t.quote}
                </p>
                <div className="flex items-center gap-1 text-[#C5A265] text-xs mb-4">
                  {'★'.repeat(5)}
                </div>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#E8D4BE]" loading="lazy" />
                  <span className="text-xs font-bold text-[#20243B]">— {t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. "Ready to Book Your Dream Event?" Bottom Banner ──────────── */}
      <section className="py-12 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
                Ready to Book Your Dream Event?
              </h3>
              <p className="text-white/70 text-xs sm:text-sm">
                Get in touch with us today and let's create something extraordinary together.
              </p>
            </div>

            <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

    </div>
  );
}
