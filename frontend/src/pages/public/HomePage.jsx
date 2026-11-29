import { useSiteSettings } from '../../context/SiteSettingsContext';
import EnquiryAction from '../../components/ui/EnquiryAction';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft,
  MessageCircle, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Clock, 
  Camera, 
  Palette, 
  Utensils, 
  Headphones, 
  Award,
  ChevronRight,
  Eye,
  Play
} from 'lucide-react';
import { api } from '../../utils/api';
import { buildWhatsAppUrl, buildWhatsAppMessage } from '../../utils/whatsapp';

import '../../styles/home-hero.css';

const album = [
  { image: '/images/ceremony-courtyard.webp', title: 'The floral mandap', alt: 'Garden roses and strands of marigolds frame a mandap in a sandstone courtyard' },
  { image: '/images/photo-1511285560929-80b456fea0bc.webp', title: 'The outdoor ceremony', alt: 'A couple on a garden aisle surrounded by pink flowers' },
  { image: '/images/photo-1519741497674-611481863552.webp', title: 'The bridal bouquet', alt: 'Sunlight falling on a bouquet of lilies and roses' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => setPlaying(!preference.matches);
    preference.addEventListener('change', syncPlayback);
    return () => preference.removeEventListener('change', syncPlayback);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setFrame((frame + 1) % album.length), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, frame]);

  function moveSlide(direction) {
    setFrame(current => (current + direction + album.length) % album.length);
  }
  const photo = album[frame];
  const { settings } = useSiteSettings();
  const heroChatUrl = buildWhatsAppUrl(buildWhatsAppMessage('general'), settings.whatsapp_number);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: '',
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuickEnquiry = (e) => {
    e.preventDefault();
    const text = `Hello Eventra, I would like to plan an event:\nName: ${formData.name || 'Not provided'}\nPhone: ${formData.phone || 'Not provided'}\nEmail: ${formData.email || 'Not provided'}\nEvent Type: ${formData.eventType || 'Celebration'}\nRequirements: ${formData.message || 'Please contact me.'}`;
    const url = buildWhatsAppUrl(text, settings.whatsapp_number);
    if (url === '#') navigate('/enquiry', { state: formData });
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  // ── High-Res Unsplash Images for the 5 Service Categories ──────────────────
  const serviceCategories = [
    {
      id: 'decorations',
      title: 'Decorations',
      subtitle: 'Transform spaces with elegance',
      image: '/images/photo-1511285560929-80b456fea0bc.webp',
      link: '/services#decorations',
    },
    {
      id: 'chef-services',
      title: 'Chef Services',
      subtitle: 'Professional chefs for your event',
      image: '/images/photo-1556910103-1c02745aae4d.webp',
      link: '/services#chef-services',
    },
    {
      id: 'photography',
      title: 'Photography',
      subtitle: 'Capture every special moment',
      image: '/images/photo-1583939003579-730e3918a45a.webp',
      link: '/services#photography',
    },
    {
      id: 'catering',
      title: 'Catering',
      subtitle: 'Delicious food, unforgettable taste',
      image: '/images/photo-1555244162-803834f70033.webp',
      link: '/services#catering',
    },
    {
      id: 'venues',
      title: 'Venues',
      subtitle: 'Stunning venues for every occasion',
      image: '/images/photo-1566073771259-6a8506099945.webp',
      link: '/services#venues',
    },
  ];

  // ── High-Res Unsplash Images for the 5 Event Packages ─────────────────────
  const popularPackages = [
    {
      title: 'Decorations Package',
      subtitle: 'Beautiful themes & decor',
      inclusions: ['Theme Decor', 'Lighting', 'Setup & Styling'],
      price: '₹ 15,000* onwards',
      image: '/images/photo-1520854221256-17451cc331bf.webp',
      slug: 'royal-wedding-celebration',
    },
    {
      title: 'Chef Services Package',
      subtitle: 'Expert culinary experience',
      inclusions: ['Live Cooking', 'Multi-Cuisine Menu', 'Professional Staff'],
      price: '₹ 12,000* onwards',
      image: '/images/photo-1577219491135-ce391730fb2c.webp',
      slug: 'grand-anniversary-gala',
    },
    {
      title: 'Photography Package',
      subtitle: 'Capture your moments',
      inclusions: ['Candid & Portrait', 'Event Coverage', 'Edited Photos'],
      price: '₹ 10,000* onwards',
      image: '/images/photo-1537633552985-df8429e8048b.webp',
      slug: 'bespoke-birthday-extravaganza',
    },
    {
      title: 'Catering Package',
      subtitle: 'Delicious food, great service',
      inclusions: ['Veg & Non-Veg', 'Live Counters', 'Custom Menu'],
      price: '₹ 18,000* onwards',
      image: '/images/photo-1504674900247-0877df9cc836.webp',
      slug: 'executive-corporate-gala',
    },
    {
      title: 'Venue Package',
      subtitle: 'Premium venues & more',
      inclusions: ['Banquet Halls', 'Outdoor Spaces', 'Full Setup'],
      price: '₹ 25,000* onwards',
      image: '/images/photo-1519167758481-83f550bb49b3.webp',
      slug: 'vibrant-sangeet-cocktail-night',
    },
  ];

  const [packagesList, setPackagesList] = useState(popularPackages);

  useEffect(() => {
    let isMounted = true;
    api.get('/public/packages')
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          const fallbackImages = [
            '/images/photo-1520854221256-17451cc331bf.webp',
            '/images/photo-1577219491135-ce391730fb2c.webp',
            '/images/photo-1537633552985-df8429e8048b.webp',
            '/images/photo-1504674900247-0877df9cc836.webp',
            '/images/photo-1519167758481-83f550bb49b3.webp',
          ];
          const mapped = data.slice(0, 5).map((p, idx) => {
            let inc = [];
            try {
              inc = Array.isArray(p.inclusions) ? p.inclusions : (typeof p.inclusions_json === 'string' ? JSON.parse(p.inclusions_json) : []);
            } catch {
              inc = ['Theme Decor', 'Lighting', 'Full Styling'];
            }
            if (!inc.length) inc = ['Theme Decor', 'Lighting', 'Full Styling'];

            return {
              title: p.name,
              subtitle: p.description ? (p.description.slice(0, 50) + '...') : 'Beautiful themes & decor',
              inclusions: inc.slice(0, 3),
              price: p.price_label || (p.price_amount ? `₹ ${Number(p.price_amount).toLocaleString('en-IN')}* onwards` : '₹ 15,000* onwards'),
              image: fallbackImages[idx % fallbackImages.length],
              slug: p.slug,
            };
          });
          setPackagesList(mapped);
        }
      })
      .catch(() => {});
    return () => { isMounted = false; };
  }, []);
  const galleryMoments = [
    {
      title: 'Floral Mandap Celebration',
      image: '/images/photo-1583939003579-730e3918a45a.webp',
    },
    {
      title: 'Candlelit Banquet Dinner',
      image: '/images/photo-1520854221256-17451cc331bf.webp',
    },
    {
      title: 'Dance Floor & Light Show',
      image: '/images/photo-1492684223066-81342ee5ff30.webp',
      isVideo: true,
    },
    {
      title: 'Artisanal Wedding Cake',
      image: '/images/photo-1530103862676-de8c9debad1d.webp',
    },
  ];

  // ── 3 Testimonials ────────────────────────────────────────────────────────
  const testimonials = [
    {
      quote: '"Eventra made our wedding magical! Highly recommended."',
      name: 'Priya Sharma',
      event: 'Wedding',
      avatar: '/images/photo-1534528741775-53994a69daeb.webp',
    },
    {
      quote: '"Excellent service and amazing team. Our anniversary was perfect!"',
      name: 'Rahul Mehta',
      event: 'Anniversary',
      avatar: '/images/photo-1507003211169-0a1dd7228f2d.webp',
    },
    {
      quote: '"Professional, creative and so easy to work with!"',
      name: 'Neha Verma',
      event: 'Birthday',
      avatar: '/images/photo-1517841905240-472988babdf9.webp',
    },
  ];

  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      
      {/* ── 1. Split Hero ──────────────────────────────────────────────── */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__content">
          <p className="place-line"><span aria-hidden="true" />Eventra<span aria-hidden="true" /></p>
          <h1 id="home-hero-title">Celebrations<br />Made <em>Simple.</em></h1>
          <p className="hero-deck">From the first flowers to the final feast, bring every detail of your celebration together in one place.</p>
          <div className="home-hero__actions">
            {heroChatUrl === '#' ? <Link className="action-ink" to="/enquiry">Plan your event <ArrowRight size={16} /></Link>
              : <a className="action-ink" href={heroChatUrl} target="_blank" rel="noreferrer">Plan on WhatsApp <ArrowRight size={16} /></a>}
            <Link className="text-action" to="/services">Explore services <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="album-cover">
          <div className="album-window">
            <div className="album-track" style={{ transform: `translateX(-${frame * 100}%)` }}>
              {album.map((item, index) => (
                <img key={item.image} src={item.image} alt={item.alt} aria-hidden={index !== frame}
                  fetchPriority={index === 0 ? 'high' : 'low'} />
              ))}
            </div>
          </div>
          <figcaption>
            <span aria-live={playing ? 'off' : 'polite'}><small>{String(frame + 1).padStart(2, '0')} / 03</small>{photo.title}</span>
            <div className="album-controls">
              <button onClick={() => moveSlide(-1)} aria-label="Previous photograph"><ChevronLeft size={17} /></button>
              <button onClick={() => moveSlide(1)} aria-label="Next photograph"><ChevronRight size={17} /></button>
            </div>
          </figcaption>
        </figure>
      </section>
      <section className="service-index" aria-labelledby="service-heading">
        <div className="index-heading"><h2 id="service-heading">Our services</h2><Link className="text-action" to="/services">Explore all services <ArrowRight size={15} /></Link></div>
        <div className="service-tiles">
          {serviceCategories.map(cat => (
            <Link className="service-tile" to={cat.link} key={cat.id}>
              <img src={cat.image} alt="" loading="lazy" />
              <h3>{cat.title}<ArrowRight size={17} aria-hidden="true" /></h3>
              <p>{cat.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#F4EDE2]" aria-label="Popular Packages">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal">
                Our Event Packages
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#20243B] hover:text-[#B79B73] transition-colors"
            >
              <span>View All Packages</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {packagesList.map((pkg, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E8D4BE] overflow-hidden shadow-card flex flex-col hover:-translate-y-1 hover:shadow-elevated transition-all duration-300"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading text-base font-bold text-[#20243B] mb-0.5 leading-snug">
                    {pkg.title}
                  </h3>
                  <span className="text-[0.72rem] text-[#77747A] mb-3 font-medium">
                    {pkg.subtitle}
                  </span>

                  <ul className="flex flex-col gap-1.5 mb-4 list-none p-0 m-0 flex-1 border-t border-[#F0E6D8] pt-3">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-xs text-[#292B35] leading-tight">
                        <Check size={13} className="text-[#B79B73] shrink-0" />
                        <span className="font-normal">{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="price-text text-base text-navy mb-3">
                    {pkg.price}
                  </div>

                  {/* Dark Navy Pill Button matching 01-homepage-full-page.png */}
                  <EnquiryAction packageName={pkg.title} className="w-full py-2.5 rounded-full bg-[#20243B] hover:bg-[#181B2E] text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 4. Moments We've Created (Our Gallery) ──────────────────────── */}
      <section className="bg-[#20243B] text-white py-20 relative overflow-hidden" aria-label="Event Gallery">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content (4 cols) */}
            <div className="lg:col-span-4">
              <h2 className="font-heading text-3xl sm:text-4xl !text-white font-normal leading-tight mb-4">
                Moments <em className="italic text-[#C5A265] font-serif font-normal">We've Created</em>
              </h2>
              <p className="text-white/75 text-sm leading-relaxed mb-6 font-normal">
                Explore our stunning event moments, from beautiful weddings to memorable celebrations.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#B79B73] text-[#B79B73] hover:bg-[#B79B73] hover:text-[#20243B] text-xs font-semibold transition-all"
              >
                <Eye size={14} />
                <span>View Gallery →</span>
              </Link>
            </div>

            {/* Right Images Row (8 cols) matching 01-homepage-full-page.png */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {galleryMoments.map((g, i) => (
                <div key={i} className="rounded-xl overflow-hidden h-52 sm:h-64 shadow-md group relative">
                  <img
                    src={g.image}
                    alt={g.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {g.isVideo && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/80 text-[#20243B] flex items-center justify-center shadow-md">
                        <Play size={16} fill="currentColor" className="ml-0.5" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 5. Why Choose Eventra & 4-Step Process (Split) ──────────────── */}
      <section className="py-20 bg-[#F8F5F0] border-b border-[#E8D4BE]" aria-label="Why Choose Us and Process">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Half: Why Choose Eventra (6 cols) */}
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-3">
                Your Perfect Event Partner
              </h2>
              <p className="text-[#77747A] text-sm leading-relaxed mb-8 font-normal">
                With a passion for perfection and a commitment to excellence, we make every celebration truly special.
              </p>

              <div className="grid grid-cols-2 gap-y-5 gap-x-6">
                {[
                  { icon: Award, label: 'Premium Services' },
                  { icon: Palette, label: 'Creative Designs' },
                  { icon: Utensils, label: 'Expert Professionals' },
                  { icon: Headphones, label: 'Dedicated Support' },
                  { icon: ShieldCheck, label: 'Trusted & Reliable' },
                  { icon: Camera, label: 'Memorable Experiences' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-[#B79B73] flex items-center justify-center text-[#B79B73] shrink-0">
                        <Icon size={15} />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-[#20243B]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Half: A Simple 4-Step Process (6 cols) */}
            <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-[#E8D4BE]">
              <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-8">
                A Simple 4-Step Process
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { step: '1', label: 'Explore Services', icon: Sparkles },
                  { step: '2', label: 'Choose Your Package', icon: Heart },
                  { step: '3', label: 'Connect on WhatsApp', icon: MessageCircle },
                  { step: '4', label: 'Celebrate with Ease', icon: Award },
                ].map((st, i) => {
                  const StepIcon = st.icon;
                  return (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-full bg-[#F3E5D3] border border-[#E8D4BE] flex items-center justify-center text-[#B79B73] mb-3 shadow-xs">
                        <StepIcon size={22} />
                      </div>
                      <span className="text-xs font-bold text-[#20243B] leading-tight max-w-[100px]">
                        {st.step}. {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. Testimonials ("What Our Clients Say") ────────────────────── */}
      <section className="py-20 bg-[#F8F5F0]" aria-label="Client Testimonials">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 text-center">
          
          <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-12">
            What Our Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8D4BE] shadow-card flex flex-col items-center text-center"
              >
                <div className="flex items-center gap-1 text-[#C5A265] text-sm mb-4">
                  {'★'.repeat(5)}
                </div>
                <p className="font-heading italic text-sm sm:text-base text-[#20243B] leading-relaxed mb-6 font-normal">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8D4BE]"
                    loading="lazy"
                  />
                  <div className="text-left">
                    <span className="text-xs font-bold text-[#20243B] block">
                      — {t.name}
                    </span>
                    <span className="text-[0.7rem] text-[#77747A] block">
                      ({t.event})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 7. FAQ & "Let's Plan Your Next Celebration" Split ───────────── */}
      <section className="py-20 bg-[#F4EDE2]" aria-label="FAQ and Quick Enquiry">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: FAQ (5 cols) */}
            <div className="lg:col-span-5">
              <span className="text-[#B79B73] tracking-[0.2em] text-xs font-semibold uppercase mb-1 block">
                FAQ —
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-[#77747A] text-sm leading-relaxed mb-6 font-normal">
                Find answers to common questions about our services, packages and booking process.
              </p>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-[#B79B73] text-[#20243B] hover:bg-[#B79B73] hover:text-white text-xs font-semibold transition-all"
              >
                <span>View FAQs</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Right: Quick Enquiry Card (7 cols) matching 01-homepage-full-page.png */}
            <div className="lg:col-span-7">
              <div className="bg-[#20243B] rounded-2xl p-6 sm:p-8 border border-[#B79B73]/50 text-white shadow-xl relative overflow-hidden">
                <h3 className="font-heading text-2xl sm:text-3xl font-normal !text-white mb-6">
                  Let's Plan Your Next Celebration
                </h3>

                <form onSubmit={handleQuickEnquiry} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      aria-label="Your name" name="name"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="px-4 py-2.5 rounded-lg bg-white text-[#292B35] placeholder-[#77747A] text-xs focus:outline-hidden"
                    />
                    <input
                      type="email"
                      aria-label="Your email" name="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="px-4 py-2.5 rounded-lg bg-white text-[#292B35] placeholder-[#77747A] text-xs focus:outline-hidden"
                    />
                    <input
                      type="tel"
                      aria-label="Phone number" name="phone"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleFormChange}
                      required
                      className="px-4 py-2.5 rounded-lg bg-white text-[#292B35] placeholder-[#77747A] text-xs focus:outline-hidden"
                    />
                  </div>

                  <select
                    aria-label="Event type" name="eventType"
                    value={formData.eventType}
                    onChange={handleFormChange}
                    className="px-4 py-2.5 rounded-lg bg-white text-[#292B35] text-xs focus:outline-hidden"
                  >
                    <option value="">Select Event Type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Corporate">Corporate Event</option>
                    <option value="Social Gathering">Social Gathering</option>
                  </select>

                  <textarea
                    aria-label="Requirements" name="message"
                    rows="3"
                    placeholder="Your Message / Requirements..."
                    value={formData.message}
                    onChange={handleFormChange}
                    className="px-4 py-2.5 rounded-lg bg-white text-[#292B35] placeholder-[#77747A] text-xs focus:outline-hidden resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    className="self-end px-7 py-3 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs cursor-pointer active:scale-98 transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>{heroChatUrl === '#' ? 'Continue enquiry' : 'Send on WhatsApp'}</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
