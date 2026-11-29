import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Services Overview Page
 *
 * Implements 02-services-overview.png layout with:
 * - High-resolution Unsplash photography (sharp, unpixelated, luxury)
 * - Decorative corner SVGs removed for a clean, modern aesthetic
 * - Top 5 circular service navigation icons with smooth section scroll
 * - Complete coverage of all 5 service pillars:
 *   1. Decorations
 *   2. Chef Services
 *   3. Photography
 *   4. Catering
 *   5. Venues
 * - "Ready to Plan Your Perfect Event?" bottom banner
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Check, 
  MessageCircle, 
  ArrowRight, 
  Camera, 
  Sparkles, 
  UtensilsCrossed, 
  Award, 
  MapPin, 
  Building, 
  Wine 
} from 'lucide-react';
import { api } from '../../utils/api';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('decorations');
  const [categoriesData, setCategoriesData] = useState({});
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    api.get('/public/categories')
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          const map = {};
          data.forEach((c) => {
            map[c.slug] = c;
          });
          setCategoriesData(map);
        }
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, []);

  const circularServices = [
    { id: 'decorations', label: 'Decorations', image: '/images/photo-1511285560929-80b456fea0bc.webp' },
    { id: 'chef-services', label: 'Chef Services', image: '/images/photo-1556910103-1c02745aae4d.webp' },
    { id: 'photography', label: 'Photography', image: '/images/photo-1583939003579-730e3918a45a.webp' },
    { id: 'catering', label: 'Catering', image: '/images/photo-1555244162-803834f70033.webp' },
    { id: 'venues', label: 'Venues', image: '/images/photo-1566073771259-6a8506099945.webp' },
  ];

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setActiveTab(targetId);
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location.hash]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    const el = document.getElementById(tabId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. Five Circular Service Avatars Row ────────────────────────── */}
      <section className="pt-7 sm:pt-9 pb-4 bg-ivory border-b border-border-warm">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="collection-intro"><div><h1>Event services</h1><p>Find the people, spaces and finishing touches for your event.</p></div><img src="/images/photo-1464366400600-7168b8af9bc3.webp" alt="" /></div>
          <div className="service-jumps">
            {circularServices.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  aria-pressed={isActive}
                  key={cat.id}
                  onClick={() => handleTabClick(cat.id)}
                  className="flex flex-col items-center group cursor-pointer shrink-0"
                >
                  <div className={`w-18 h-18 sm:w-22 sm:h-22 rounded-full p-1 border-2 overflow-hidden bg-white mb-2 transition-all ${
                    isActive ? 'border-[#B79B73] scale-105 shadow-md' : 'border-transparent hover:border-[#B79B73]/60'
                  }`}>
                    <img src={cat.image} alt={cat.label} className="w-full h-full object-cover rounded-full" />
                  </div>
                  <span className={`text-xs font-bold transition-colors ${
                    isActive ? 'text-[#20243B] border-b-2 border-[#B79B73] pb-0.5' : 'text-[#77747A] group-hover:text-[#20243B]'
                  }`}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. Section 1: Decorations matching 02-services-overview.png ─── */}
      <section className="py-16 bg-[#F8F5F0] border-b border-[#E8D4BE] scroll-mt-24" id="decorations">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Featured Image with Badge */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-card">
              <img
                src="/images/ceremony-courtyard.webp"
                alt="Garden ceremony with marigold garlands"
                className="w-full h-[320px] sm:h-[380px] object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-[#20243B]/90 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                <Camera size={14} className="text-[#B79B73]" />
                <span>500+ Events Decorated</span>
              </div>
            </div>

            {/* Middle Inclusions & Description */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold text-[#20243B] mb-3">
                Transform Your Space
              </h2>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                {categoriesData['decorations']?.short_description || 'Create the perfect ambiance with our stunning decoration services. From elegant themes to breathtaking setups, we design experiences that leave a lasting impression.'}
              </p>

              <ul className="flex flex-col gap-2 list-none p-0 m-0 mb-6">
                {[
                  'Theme-based decorations',
                  'Floral arrangements',
                  'Lighting & stage design',
                  'Customized setups',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#292B35]">
                    <Check size={14} className="text-[#B79B73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/enquiry"
                state={{ eventType: 'Decorations' }}
                className="self-start px-6 py-2.5 rounded-full border border-[#20243B] text-[#20243B] hover:bg-[#20243B] hover:text-white text-xs font-semibold transition-all"
              >
                Explore Decorations →
              </Link>
            </div>

            {/* Right Themes Card */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-[#E8D4BE] shadow-xs">
              <h4 className="font-heading text-sm font-bold text-[#20243B] mb-4">
                Popular Decoration Themes
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { name: 'Royal Elegance', img: '/images/photo-1511285560929-80b456fea0bc.webp' },
                  { name: 'Modern Minimalist', img: '/images/photo-1520854221256-17451cc331bf.webp' },
                  { name: 'Floral Fantasy', img: '/images/photo-1530103862676-de8c9debad1d.webp' },
                  { name: 'Traditional Indian', img: '/images/photo-1583939003579-730e3918a45a.webp' },
                ].map((th, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={th.img} alt={th.name} className="w-12 h-10 rounded-lg object-cover border border-[#E8D4BE]" />
                    <span className="text-xs font-semibold text-[#20243B]">{th.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. Section 2: Chef Services matching 02-services-overview.png ── */}
      <section className="py-16 bg-[#F8F5F0] border-b border-[#E8D4BE] scroll-mt-24" id="chef-services">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold text-[#20243B] mb-3">
                Culinary Excellence
              </h2>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                {categoriesData['chef-services']?.short_description || 'Delight your guests with exceptional culinary experiences. Our expert chefs craft delicious menus that suit every taste and occasion.'}
              </p>

              <ul className="flex flex-col gap-2 list-none p-0 m-0 mb-6">
                {[
                  'Multi-cuisine menu',
                  'Live food counters',
                  'Hygienic & professional service',
                  'Custom menu options',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#292B35]">
                    <Check size={14} className="text-[#B79B73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/enquiry"
                state={{ eventType: 'Chef Services' }}
                className="self-start px-6 py-2.5 rounded-full border border-[#20243B] text-[#20243B] hover:bg-[#20243B] hover:text-white text-xs font-semibold transition-all"
              >
                Explore Chef Services →
              </Link>
            </div>

            {/* Middle Horizontal Chef Image */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-card h-[280px] sm:h-[320px]">
              <img
                src="/images/photo-1556910103-1c02745aae4d.webp"
                alt="Professional chef plating culinary dishes"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Chef Specialties Card */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-[#E8D4BE] shadow-xs text-center">
              <h4 className="font-heading text-sm font-bold text-[#20243B] mb-5">
                Our Chef Specialties
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Indian', img: '/images/photo-1555244162-803834f70033.webp' },
                  { name: 'Continental', img: '/images/photo-1504674900247-0877df9cc836.webp' },
                  { name: 'Chinese', img: '/images/photo-1563245372-f21724e3856d.webp' },
                  { name: 'Chaat & Street', img: '/images/photo-1589302168068-964664d93dc0.webp' },
                ].map((sp, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <img src={sp.img} alt={sp.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#B79B73] mb-1.5 shadow-xs" />
                    <span className="text-xs font-semibold text-[#20243B]">{sp.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. Section 3: Photography matching 02-services-overview.png ─── */}
      <section className="py-16 bg-[#F8F5F0] border-b border-[#E8D4BE] scroll-mt-24" id="photography">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Camera Closeup */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden shadow-card h-[280px] sm:h-[320px]">
              <img
                src="/images/photo-1583939003579-730e3918a45a.webp"
                alt="Professional camera on banquet table"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-[#20243B]/90 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                <Camera size={14} className="text-[#B79B73]" />
                <span>Capture Every Moment</span>
              </div>
            </div>

            {/* Middle Description */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold text-[#20243B] mb-3">
                Capture the Magic
              </h2>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                {categoriesData['photography']?.short_description || 'Relive your special moments with our professional photography services. From candid shots to cinematic videos, we capture the emotions that matter.'}
              </p>

              <ul className="flex flex-col gap-2 list-none p-0 m-0 mb-6">
                {[
                  'Professional photographers',
                  'Candid & traditional shots',
                  'High-quality edits',
                  'Event videos',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#292B35]">
                    <Check size={14} className="text-[#B79B73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/enquiry"
                state={{ eventType: 'Photography' }}
                className="self-start px-6 py-2.5 rounded-full border border-[#20243B] text-[#20243B] hover:bg-[#20243B] hover:text-white text-xs font-semibold transition-all"
              >
                Explore Photography →
              </Link>
            </div>

            {/* Right Photo Montage */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              <img src="/images/photo-1519741497674-611481863552.webp" alt="Couple portrait" className="w-full h-32 rounded-xl object-cover shadow-xs" />
              <img src="/images/photo-1537633552985-df8429e8048b.webp" alt="Henna hands ceremony" className="w-full h-32 rounded-xl object-cover shadow-xs" />
              <img src="/images/photo-1492684223066-81342ee5ff30.webp" alt="Celebration dance" className="w-full h-32 rounded-xl object-cover shadow-xs" />
              <img src="/images/photo-1464366400600-7168b8af9bc3.webp" alt="Reception celebration" className="w-full h-32 rounded-xl object-cover shadow-xs" />
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. Section 4: Catering (5 Pillars Complete) ──────────────────── */}
      <section className="py-16 bg-[#F8F5F0] border-b border-[#E8D4BE] scroll-mt-24" id="catering">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold text-[#20243B] mb-3">
                Gourmet Hospitality
              </h2>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                {categoriesData['catering']?.short_description || 'Indulge your guests in opulent multi-cuisine dining. From live chaat bazaars and silver chafing dish buffets to curated French dessert grazing counters.'}
              </p>

              <ul className="flex flex-col gap-2 list-none p-0 m-0 mb-6">
                {[
                  'Royal Awadhi & Mughlai buffets',
                  'Artisan dessert grazing tables',
                  'Live mocktail & mixology bars',
                  'Premium porcelain & silverware setups',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#292B35]">
                    <Check size={14} className="text-[#B79B73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/enquiry"
                state={{ eventType: 'Catering' }}
                className="self-start px-6 py-2.5 rounded-full border border-[#20243B] text-[#20243B] hover:bg-[#20243B] hover:text-white text-xs font-semibold transition-all"
              >
                Explore Catering →
              </Link>
            </div>

            {/* Middle Image */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-card h-[280px] sm:h-[320px]">
              <img
                src="/images/photo-1555244162-803834f70033.webp"
                alt="Gourmet catering banquet buffet"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Specialties */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-[#E8D4BE] shadow-xs">
              <h4 className="font-heading text-sm font-bold text-[#20243B] mb-4">
                Catering Service Styles
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { name: 'Silver Buffet Service', img: '/images/photo-1504674900247-0877df9cc836.webp' },
                  { name: 'Live Chaat & Street Counter', img: '/images/photo-1589302168068-964664d93dc0.webp' },
                  { name: 'Artisan Grazing Table', img: '/images/photo-1530103862676-de8c9debad1d.webp' },
                  { name: 'Cocktail Canapés', img: '/images/photo-1551024709-8f23befc6f87.webp' },
                ].map((th, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={th.img} alt={th.name} className="w-12 h-10 rounded-lg object-cover border border-[#E8D4BE]" />
                    <span className="text-xs font-semibold text-[#20243B]">{th.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 7. Section 5: Venues (5 Pillars Complete) ───────────────────── */}
      <section className="py-16 bg-[#F8F5F0] scroll-mt-24" id="venues">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Featured Image */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-card h-[320px] sm:h-[380px]">
              <img
                src="/images/photo-1566073771259-6a8506099945.webp"
                alt="Heritage banquet hall and lawn venue"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-[#20243B]/90 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                <Building size={14} className="text-[#B79B73]" />
                <span>Premier Ghaziabad Venues</span>
              </div>
            </div>

            {/* Middle Inclusions & Description */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold text-[#20243B] mb-3">
                Curated Destinations
              </h2>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                {categoriesData['venues']?.short_description || 'Discover the finest banquet halls, heritage palace courtyards, and open-air lawns across Ghaziabad NCR. Ideal capacities from 50 to 1,000+ guests.'}
              </p>

              <ul className="flex flex-col gap-2 list-none p-0 m-0 mb-6">
                {[
                  'Central air-conditioned luxury ballrooms',
                  'Fairylit open-air garden lawns',
                  'Dedicated bridal suites & valet parking',
                  'Prime locations across Raj Nagar, Indirapuram & NH-24',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#292B35]">
                    <Check size={14} className="text-[#B79B73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/enquiry"
                state={{ eventType: 'Venues' }}
                className="self-start px-6 py-2.5 rounded-full border border-[#20243B] text-[#20243B] hover:bg-[#20243B] hover:text-white text-xs font-semibold transition-all"
              >
                Explore Venues →
              </Link>
            </div>

            {/* Right Venue Locations Card */}
            <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-[#E8D4BE] shadow-xs">
              <h4 className="font-heading text-sm font-bold text-[#20243B] mb-4">
                Popular Ghaziabad Hubs
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { name: 'Raj Nagar Extension Banquets', img: '/images/photo-1519741497674-611481863552.webp' },
                  { name: 'Indirapuram Habitat Ballrooms', img: '/images/photo-1511578314322-379afb476865.webp' },
                  { name: 'Vasundhara Celebration Lawns', img: '/images/photo-1464366400600-7168b8af9bc3.webp' },
                  { name: 'NH-24 Grand Amber Courtyard', img: '/images/photo-1566073771259-6a8506099945.webp' },
                ].map((th, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={th.img} alt={th.name} className="w-12 h-10 rounded-lg object-cover border border-[#E8D4BE]" />
                    <span className="text-xs font-semibold text-[#20243B]">{th.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 8. "Ready to Plan Your Perfect Event?" Banner ───────────────── */}
      <section className="py-12 bg-[#F8F5F0] border-t border-[#E8D4BE]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
                Ready to Plan Your Perfect Event?
              </h3>
              <p className="text-white/70 text-xs sm:text-sm">
                Let our experts help you create unforgettable moments.
              </p>
            </div>

            <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

    </div>
  );
}
