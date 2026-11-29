import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Package Detail Page
 * 
 * Deep dive into curated event packages:
 * - High-resolution photography & luxury editorial layout
 * - Detailed inclusions, addons, timeline, and FAQs
 * - Direct WhatsApp enquiry and Custom Quote actions
 * - Pure Tailwind CSS with WCAG AA compliant contrast
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Users, 
  Calendar, 
  MessageCircle, 
  SlidersHorizontal, 
  Clock, 
  ChevronDown, 
  ShieldCheck, 
  MapPin, 
  HeartHandshake 
} from 'lucide-react';
import { api } from '../../utils/api';

// Fallback package library to ensure offline/mock preview works instantly
const FALLBACK_PACKAGES = {
  'royal-wedding-celebration': {
    id: 1,
    name: 'Royal Wedding Celebration',
    slug: 'royal-wedding-celebration',
    event_type: 'Wedding',
    tagline: 'Opulent Grandeur for Your Most Sacred Day',
    description: 'Our flagship all-inclusive wedding package designed for regal Ghaziabad celebrations. Features lavish stage & mandap floral installations, cinematic multi-camera photo & drone coverage, gourmet multi-cuisine buffet spreads, and end-to-end on-ground event management.',
    price_label: '₹ 1,50,000* onwards',
    guest_range: '150 – 300 guests',
    image: '/images/photo-1519741497674-611481863552.webp',
    inclusions: [
      'Grand Mandap & Entrance Floral Styling (Exotic Imported & Local Flora)',
      'Opulent Couple Stage with Luxury Backdrop & Ambient Spotlights',
      '2 Candid + 2 Traditional Photographers (Full Day Event Coverage)',
      'Cinematic Teaser Video (3 mins) + Full HD Wedding Highlight Film',
      'Deluxe Live Buffet Catering (4 Starters, 6 Mains, 3 Desserts, Live Chaat Counter)',
      'Professional Concert-Grade Sound Setup, Dynamic Moving Heads & Haze',
      'Senior On-Ground Event Coordinator managing vendor timeline & guest flow',
    ],
    addons: [
      'Live Shehnai & Sitar Welcome Ensemble',
      'Low-Fog Smoke & Pyro Cold Sparkular Fountains for Couple Entry',
      'Custom 3D Monogram Projection on Ballroom Dance Floor',
      'Live Barista Artisan Coffee & Mocktail Lounge',
    ],
    timeline: [
      { step: '1', title: 'Initial Consultation', desc: 'We meet on WhatsApp or at our Ghaziabad office to discuss your dates, guest count, and floral theme preferences.' },
      { step: '2', title: 'Theme & Menu Tasting', desc: 'Preview stage mockups, select your floral color palette, and customize your multi-course banquet menu.' },
      { step: '3', title: 'Logistics Finalization', desc: 'Our production team coordinates directly with your venue management, power requirements, and load-in schedules.' },
      { step: '4', title: 'Flawless Execution', desc: 'Our dedicated on-ground lead ensures every detail runs like clockwork while you celebrate stress-free.' },
    ],
  },
  'grand-anniversary-gala': {
    id: 2,
    name: 'Grand Anniversary Gala',
    slug: 'grand-anniversary-gala',
    event_type: 'Anniversary',
    tagline: 'Timeless Romance Reimagined for Milestone Jubilees',
    description: 'An intimate, luxurious affair crafted specifically for milestone Silver, Golden, and Diamond anniversaries. Blends warm candlelight ambiance with gourmet chef counters and acoustic melodies.',
    price_label: '₹ 75,000* onwards',
    guest_range: '50 – 100 guests',
    image: '/images/photo-1464366400600-7168b8af9bc3.webp',
    inclusions: [
      'Bespoke Memory Lane Photo Gallery Arch & Fairy Light Canopy',
      'Custom Candlelit Floral Dining Table Centerpieces & Linen Styling',
      'Gourmet 3-Course Live Chef Counter Dinner with Artisan Plating',
      'Dedicated Candid Event Photographer (5 Hours with Instant Digital Highlights)',
      'Live Acoustic Background Singer / Instrumental Duo & Sound System',
      'Tiered Custom Milestone Celebration Cake with Sparklers',
    ],
    addons: [
      'Vintage Champagne / Sparkling Wine Toast Setup',
      'Custom Printed Keepsake Menus for Each Guest',
      'Memory Video Montage Screen & HD Projector Setup',
    ],
    timeline: [
      { step: '1', title: 'Concept & Memory Curation', desc: 'We collect your cherished family photographs and milestones to design the nostalgic memory arch.' },
      { step: '2', title: 'Menu Customization', desc: 'Select fine dining dishes curated to the couple’s favourite regional and international cuisines.' },
      { step: '3', title: 'Venue Styling', desc: 'Transform your banquet hall, lawn, or residence into a candlelit wonderland.' },
      { step: '4', title: 'Unforgettable Evening', desc: 'Warm toasts, heartfelt music, and seamless dining coordination.' },
    ],
  },
  'bespoke-birthday-extravaganza': {
    id: 3,
    name: 'Bespoke Birthday Extravaganza',
    slug: 'bespoke-birthday-extravaganza',
    event_type: 'Birthday',
    tagline: 'High-Energy, Wonderfully Playful Celebrations',
    description: 'A joyful, immersive celebration suitable for children milestone birthdays, sweet 16s, or milestone 30th/50th bashes with customized themes, interactive food stations, and lively entertainment.',
    price_label: '₹ 45,000* onwards',
    guest_range: '40 – 80 guests',
    image: '/images/photo-1530103862676-de8c9debad1d.webp',
    inclusions: [
      'Custom Theme Backdrop (Superheroes, Floral Garden, Retro Disco, or Vintage Gold)',
      'Organic Balloon Arches, Neon Signage & Prop Photo-Booth',
      'Interactive Live Street Food, Chaat Counter & Pizza/Pasta Bar',
      'Dedicated Birthday Photographer with Same-Day Web Album',
      'High-Energy Master of Ceremonies (Emcee) with Fun Family Games',
      'Multi-Tier Themed Fondant Birthday Cake',
    ],
    addons: [
      'Magic Show / Live Puppet Performance (for kids parties)',
      'Cotton Candy & Chocolate Fountain Station',
      'Personalized Return Gift Hampers & Boxes',
    ],
    timeline: [
      { step: '1', title: 'Theme Selection', desc: 'Pick from dozens of trendy themes or share your Pinterest board with our creative team.' },
      { step: '2', title: 'Entertainment & Menu', desc: 'Finalize finger foods, live stations, games, and music playlists.' },
      { step: '3', title: 'Day-of Setup', desc: 'Full venue transformation completed 2 hours prior to guest arrival.' },
      { step: '4', title: 'Party Time', desc: 'Emcee leads games, cake cutting, and high-energy music.' },
    ],
  },
  'executive-corporate-gala': {
    id: 4,
    name: 'Executive Corporate Gala',
    slug: 'executive-corporate-gala',
    event_type: 'Corporate',
    tagline: 'Impeccable Professionalism & Premium Production',
    description: 'Designed for corporate annual meets, brand product launches, investor summits, and awards galas with seamless AV, stagecraft, and executive buffet dining.',
    price_label: '₹ 95,000* onwards',
    guest_range: '100 – 250 attendees',
    image: '/images/photo-1511578314322-379afb476865.webp',
    inclusions: [
      'Corporate Stage Backdrop, Podium & High-Res LED Video Wall AV Setup',
      'Concert-Grade PA Sound System, Cordless Microphones & Lapel Mics',
      'Executive Multi-Cuisine Buffet Lunch/Dinner & Refreshment Coffee Station',
      'Professional Corporate Event Photography & 4K Keynote Videography',
      'Registration Desk Setup, Digital Badging & Usher Coordination',
      'Ambient Stage & Spotlight Lighting with Tech Operator on site',
    ],
    addons: [
      'Live Web-Streaming to YouTube/Zoom with multi-camera switch',
      'Custom Trophy / Memento Design & Production',
      'DJ & Cocktail Finger Food Setup for Post-Conference Mixer',
    ],
    timeline: [
      { step: '1', title: 'RFP & Agenda Review', desc: 'We review your event agenda, speech timings, and branding requirements.' },
      { step: '2', title: 'Technical Dry Run', desc: 'Complete sound, microphone, and presentation slide rehearsals.' },
      { step: '3', title: 'Conference Execution', desc: 'Flawless session transitions, audio-visual operation, and executive dining.' },
      { step: '4', title: 'Media Delivery', desc: 'Edited keynote videos, photos, and highlight reel delivered within 72 hours.' },
    ],
  },
  'vibrant-sangeet-cocktail-night': {
    id: 5,
    name: 'Vibrant Sangeet & Cocktail Night',
    slug: 'vibrant-sangeet-cocktail-night',
    event_type: 'Wedding',
    tagline: 'Electric Beats, Illuminated Dance Floor & Starry Ambiance',
    description: 'The ultimate pre-wedding celebration featuring energetic beats, state-of-the-art intelligent lighting, LED dance floor, and mouth-watering cocktail finger foods.',
    price_label: '₹ 85,000* onwards',
    guest_range: '100 – 200 guests',
    image: '/images/photo-1492684223066-81342ee5ff30.webp',
    inclusions: [
      'Illuminated LED Dance Floor (16x16 ft) & Custom DJ Console Truss',
      'Intelligent Moving Heads, Laser Beams, Blinders & Heavy Fog Machine',
      'Live Tandoor Counters, Kebabs & Cocktail Finger-Food Pass Service',
      'Party Candid Photography & Drone Cinematic Reels',
      'Top-Tier Bollywood/Punjabi DJ + Live Dhol Players for Grand Entry',
      'Neon Photo-Op Booth with Quirkly Indian Wedding Signage',
    ],
    addons: [
      'Molecular Mocktail Bar with Dry Ice Smoke Effects',
      'Bespoke Choreographer Rehearsal Coordination',
      'LED Glow Sticks & Foam Baton Party Favors for the Dance Floor',
    ],
    timeline: [
      { step: '1', title: 'Playlist & Dance Schedule', desc: 'Coordinate family dance sequences and DJ tracklists.' },
      { step: '2', title: 'Acoustic & Lighting Rigging', desc: 'Setup LED floor, lighting rig, and high-bass audio systems.' },
      { step: '3', title: 'Cocktail & Tandoor Service', desc: 'Hot, sizzling kebabs and refreshing mocktails served continuously.' },
      { step: '4', title: 'High-Energy Dance Party', desc: 'Non-stop music, live dhol beats, and confetti blast moments.' },
    ],
  },
  'intimate-rooftop-soiree': {
    id: 6,
    name: 'Intimate Rooftop Soirée',
    slug: 'intimate-rooftop-soiree',
    event_type: 'Anniversary',
    tagline: 'Warm Festoon Lights, Sizzling Grills & Cozy Bohemian Vibes',
    description: 'An enchanting rooftop or garden gathering featuring warm vintage festoon canopies, live artisanal barbecue grills, comfortable lounge seating, and acoustic melodies.',
    price_label: '₹ 35,000* onwards',
    guest_range: '25 – 50 guests',
    image: '/images/photo-1520854221256-17451cc331bf.webp',
    inclusions: [
      'Boho Rugs, Low Moroccan Wooden Seating & Floor Cushions',
      'Warm Festoon Bulb Overhead Canopy & Candle Lanterns',
      'Live Barbecue Grills (Paneer Tikka, Gourmet Skewers, Sizzlers)',
      'Candid Casual Event Photography (3 Hours)',
      'Bluetooth High-Fidelity Audio Soundbar Setup with Curated Playlist',
      'Custom Welcome Blackboard Sign with Calligraphy',
    ],
    addons: [
      'Live Acoustic Guitarist & Vocalist (2 Hours)',
      'Cozy Bioethanol Fire Pit Setup with S’mores Kit',
      'Artisan Sangria & Mocktail Carafe Station',
    ],
    timeline: [
      { step: '1', title: 'Rooftop Layout Plan', desc: 'Survey your terrace or lawn to optimize seating, grill station, and fairy lights.' },
      { step: '2', title: 'Atmospheric Styling', desc: 'Drape festoons, set up low wooden tables, cushions, and brass lanterns.' },
      { step: '3', title: 'Sizzling Barbecue', desc: 'Chefs prepare skewers and appetizers fresh off the live grill.' },
      { step: '4', title: 'Unwind Under the Stars', desc: 'Enjoy cozy conversations, mellow music, and delicious dining.' },
    ],
  },
};

export default function PackageDetailPage() {
  const { slug } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    api.get(`/public/packages/${slug}`)
      .then((data) => {
        if (isMounted) {
          setPkg(data);
          setLoading(false);
        }
      })
      .catch(() => {
        // Fallback to local package library
        if (isMounted) {
          const fallback = FALLBACK_PACKAGES[slug] || FALLBACK_PACKAGES['royal-wedding-celebration'];
          setPkg(fallback);
          setLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-semibold text-navy tracking-wider uppercase">Loading Package Details...</span>
        </div>
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-ivory py-20 px-4">
        <div className="max-w-md text-center bg-white p-8 rounded-3xl border border-border-warm shadow-card">
          <h2 className="font-heading text-2xl font-bold text-navy mb-2">Package Not Found</h2>
          <p className="text-eventra-muted text-sm mb-6 font-medium">The package you are looking for is currently being updated or has moved.</p>
          <Link to="/packages" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Back to Packages
          </Link>
        </div>
      </div>
    );
  }

  const faqs = [
    {
      q: 'Can we customize specific inclusions in this package?',
      a: 'Yes, absolutely. Every package is a starting framework. You can add more live food counters, upgrade floral varieties, change photography hours, or substitute elements to match your exact taste and budget.',
    },
    {
      q: 'Do you manage coordination with our chosen Ghaziabad venue?',
      a: 'Yes! Our on-ground production lead liaises directly with your banquet hall, farmhouse, or community center management across Raj Nagar, Indirapuram, Vasundhara, Crossing Republik, and Vaishali.',
    },
    {
      q: 'How far in advance should we reserve this package?',
      a: 'For peak auspicious wedding dates and weekends (October – March), we recommend initiating discussion 4 to 8 weeks in advance to ensure our top-tier floral stylists and photographers are reserved.',
    },
    {
      q: 'How are payments and advances handled?',
      a: 'We operate transparently without online card gateways. After discussing your layout and confirming a written agreement, advance payments are made via official bank transfer or in-person receipt.',
    },
  ];

  return (
    <div className="bg-ivory text-eventra-text">
      {/* ── Breadcrumb Bar ─────────────────────────────────────────────── */}
      <div className="bg-navy-dark border-b border-white/10 py-3.5">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex items-center gap-2 text-white/70">
            <Link to="/" className="hover:text-gold-light transition-colors">Home</Link>
            <span>/</span>
            <Link to="/packages" className="hover:text-gold-light transition-colors">Packages</Link>
            <span>/</span>
            <span className="text-gold-light truncate max-w-[200px] sm:max-w-xs">{pkg.name}</span>
          </div>
          <Link to="/packages" className="text-white/80 hover:text-white flex items-center gap-1.5 transition-colors">
            <ArrowLeft size={14} /> Back to all packages
          </Link>
        </div>
      </div>

      <header className="max-w-[1320px] mx-auto px-4 md:px-6 pt-7 sm:pt-9">
        <h1 className="text-3xl sm:text-4xl text-navy mb-3">{pkg.name}</h1>
        <p className="max-w-3xl text-eventra-muted mb-4">{pkg.description}</p>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-eventra-muted">
          <span className="price-text text-base text-navy">{pkg.price_label}</span>
          <span>{pkg.guest_range || `${pkg.guest_min}–${pkg.guest_max} guests`}</span>
          <span>{pkg.event_type} &middot; Ghaziabad, NCR</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-4">
          <Link to="/enquiry" state={{ eventType: pkg.event_type, message: `Interested in customizing the "${pkg.name}" package.` }}
            className="inline-flex items-center min-h-11 px-5 rounded-full bg-navy text-white text-sm font-semibold hover:bg-navy-light">
            Request custom quote
          </Link>
          <EnquiryAction packageName={pkg.name} className="inline-flex items-center min-h-11 text-sm font-semibold text-navy underline underline-offset-4" />
        </div>
      </header>

      {/* ── Package Inclusions & Add-ons Grid ──────────────────────────── */}
      <section className="pt-7 pb-12">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Inclusions Detail (Col 7) */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
                  Curated Inclusions
                </h2>
                <p className="text-eventra-muted text-sm mt-2 font-medium">
                  Everything required to produce an unforgettable experience, executed with high-touch attention to detail.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-border-warm shadow-card">
                <ul className="flex flex-col gap-4 list-none p-0 m-0">
                  {(pkg.inclusions || []).map((inc, i) => (
                    <li 
                      key={i} 
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FCFAF7] border border-border-warm hover:border-gold/50 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={16} className="stroke-[2.5]" />
                      </div>
                      <div className="text-sm font-semibold text-eventra-text leading-relaxed">
                        {inc}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Addons Section */}
              {pkg.addons && pkg.addons.length > 0 && (
                <div className="mt-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={18} className="text-gold-dark" />
                    <h3 className="font-heading text-2xl font-bold text-navy">
                      Popular Enhancements & Add-ons
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {pkg.addons.map((addon, i) => (
                      <div 
                        key={i}
                        className="bg-white p-4 rounded-2xl border border-border-warm shadow-xs flex items-center gap-3"
                      >
                        <span className="w-2 h-2 rounded-full bg-gold shrink-0"></span>
                        <span className="text-xs sm:text-sm font-semibold text-eventra-text">{addon}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Sidebar: Summary Card & Support (Col 5) */}
            <div className="lg:col-span-5">
              <div className="sticky top-[96px] flex flex-col gap-6">
                
                {/* Fast Action Card */}
                <div className="bg-navy rounded-3xl p-8 text-white border border-gold/40 shadow-xl">
                  <span className="text-gold-light text-xs font-bold uppercase tracking-wider block mb-2">
                    Package Snapshot
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-white mb-2">
                    {pkg.name}
                  </h3>
                  <div className="bg-navy-dark/80 rounded-2xl p-4 border border-white/10 my-4 flex items-center justify-between">
                    <div>
                      <span className="text-[0.7rem] text-white/60 uppercase font-bold block">Starting Estimate</span>
                      <span className="price-text text-2xl text-gold-light">{pkg.price_label}</span>
                    </div>
                    <span className="text-[0.7rem] text-white/70 text-right leading-tight max-w-[120px] font-medium">
                      *Personalized based on venue & date
                    </span>
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed mb-6 font-normal">
                    Ready to discuss your vision? Send us a quick message with your preferred event date and approximate guest count.
                  </p>

                  <EnquiryAction packageName={pkg.name} className="w-full py-4 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-navy-dark font-bold text-xs uppercase tracking-wider hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-gold" />

                  <Link
                    to="/enquiry"
                    state={{ eventType: pkg.event_type, message: `Inquiry for ${pkg.name}` }}
                    className="w-full mt-3 py-3.5 rounded-full border border-white/30 text-white hover:bg-white hover:text-navy text-xs font-bold uppercase tracking-wider transition-all text-center block"
                  >
                    Submit Custom Request
                  </Link>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3 text-xs text-white/70">
                    <HeartHandshake size={20} className="text-gold-light shrink-0" />
                    <span>Dedicated single point of contact throughout planning and execution.</span>
                  </div>
                </div>

                {/* Local Trust Card */}
                <div className="bg-white rounded-3xl p-6 border border-border-warm shadow-card">
                  <h4 className="font-heading text-lg font-bold text-navy mb-2">
                    Ghaziabad Service Coverage
                  </h4>
                  <p className="text-xs text-eventra-muted leading-relaxed mb-4 font-medium">
                    We deploy on-ground teams across all premier neighborhoods:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Raj Nagar Extension', 'Indirapuram', 'Vasundhara', 'Vaishali', 'Crossing Republik', 'Kavi Nagar'].map((loc) => (
                      <span key={loc} className="text-[0.75rem] font-bold text-navy bg-soft-gold/70 px-3 py-1 rounded-full">
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4-Step How It Works Timeline ───────────────────────────────── */}
      <section className="bg-white py-20 border-y border-border-warm">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
              How We Bring Your Package to Life
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(pkg.timeline || []).map((t, idx) => (
              <div 
                key={idx}
                className="bg-[#FAF8F5] rounded-3xl p-6 border border-border-warm flex flex-col relative hover:border-gold/60 transition-all hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-2xl bg-navy text-gold-light font-heading text-lg font-bold flex items-center justify-center mb-4 shadow-sm">
                  0{t.step}
                </div>
                <h4 className="font-heading text-lg font-bold text-navy mb-2">
                  {t.title}
                </h4>
                <p className="text-xs text-eventra-muted leading-relaxed font-medium">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ Section ────────────────────────────────────────────────── */}
      <section className="py-20 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
              Got Questions About This Package?
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-border-warm overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="font-heading text-base sm:text-lg font-bold text-navy leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-gold-dark shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-eventra-muted leading-relaxed border-t border-border-warm/60 pt-4 font-medium">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pricing Disclaimer Note */}
          <p className="text-center text-xs text-eventra-muted mt-12 leading-relaxed font-medium">
            *Notice: Displayed package rates are indicative planning estimates for standard event configurations in Ghaziabad. Final quotes are computed based on your confirmed guest count, chosen menu items, and venue-specific setup parameters.
          </p>
        </div>
      </section>

    </div>
  );
}

