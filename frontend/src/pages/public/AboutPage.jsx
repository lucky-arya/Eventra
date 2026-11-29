import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — About Us Page
 * 
 * Exact implementation of 04-about-us-page.png:
 * - "Our Story" with photo, brand narrative, and Mission/Vision/Values card
 * - "Why Choose Eventra?" 5-pillar row
 * - Dark navy metric counters strip (1000+ Happy Clients, 500+ Events Planned, etc.)
 * - "Meet Our Team" (4 executive profiles) + customer testimonial card
 * - "Let's Create Your Next Celebration Together" bottom banner
 */

import { Link } from 'react-router-dom';
import { 
  MessageCircle, 
  Award, 
  Users, 
  ShieldCheck, 
  Palette, 
  Headphones, 
  Heart, 
  Eye, 
  Sparkles,
  Calendar,
  Star,
  Trophy
} from 'lucide-react';

export default function AboutPage() {

  const team = [
    {
      name: 'Priya Sharma',
      role: 'Founder & CEO',
      image: '/images/photo-1573496359142-b8d87734a5a2.webp',
    },
    {
      name: 'Rahul Mehta',
      role: 'Event Director',
      image: '/images/photo-1560250097-0b93528c311a.webp',
    },
    {
      name: 'Anjali Verma',
      role: 'Creative Head',
      image: '/images/photo-1580489944761-15a19d654956.webp',
    },
    {
      name: 'Aman Gupta',
      role: 'Operations Manager',
      image: '/images/photo-1519085360753-af0119f7cbe7.webp',
    },
  ];

  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. "Our Story" matching 04-about-us-page.png ────────────────── */}
      <section className="pt-8 pb-12 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Photo */}
            <div className="order-2 lg:order-1 lg:col-span-4 rounded-2xl overflow-hidden shadow-card h-[380px]">
              <img
                src="/images/photo-1511285560929-80b456fea0bc.webp"
                alt="Stage floral decor"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Middle Narrative */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-center">
              <h1 className="text-3xl sm:text-4xl text-navy mb-4">About Eventra</h1>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-4 font-normal">
                Eventra was born from a simple idea — to make event planning easy, elegant and enjoyable. What started as a small team of event enthusiasts has grown into a trusted name in the industry, known for creativity, professionalism and flawless execution.
              </p>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-6 font-normal">
                From intimate gatherings to grand celebrations, we bring your vision to life with personalized planning and premium services.
              </p>
              <div className="font-serif italic text-xl text-[#B79B73]">
                Team Eventra
              </div>
            </div>

            {/* Right Mission / Vision / Values Card */}
            <div className="order-3 lg:col-span-3 bg-white p-6 rounded-2xl border border-[#E8D4BE] shadow-xs flex flex-col gap-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Award size={16} className="text-[#B79B73]" />
                  <h4 className="font-heading text-sm font-bold text-[#20243B]">Our Mission</h4>
                </div>
                <p className="text-xs text-[#77747A] leading-relaxed m-0 font-normal">
                  To create extraordinary events that bring people together.
                </p>
              </div>

              <div className="border-t border-[#F0E6D8] pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <Eye size={16} className="text-[#B79B73]" />
                  <h4 className="font-heading text-sm font-bold text-[#20243B]">Our Vision</h4>
                </div>
                <p className="text-xs text-[#77747A] leading-relaxed m-0 font-normal">
                  To be the most trusted event planning partner.
                </p>
              </div>

              <div className="border-t border-[#F0E6D8] pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <Heart size={16} className="text-[#B79B73]" />
                  <h4 className="font-heading text-sm font-bold text-[#20243B]">Our Values</h4>
                </div>
                <p className="text-xs text-[#77747A] leading-relaxed m-0 font-normal">
                  Creativity · Quality · Customer First.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. "Why Choose Eventra?" ────────────────────────────────────── */}
      <section className="py-14 bg-[#F8F5F0] border-t border-[#E8D4BE]" aria-label="Why Choose Us">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl text-[#20243B] font-normal mb-10">
            Because your celebration deserves the best.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: Star, title: 'Premium Quality', desc: 'Exceptional service with attention to detail.' },
              { icon: Users, title: 'Expert Professionals', desc: 'A team of skilled and experienced planners.' },
              { icon: ShieldCheck, title: 'Trusted & Reliable', desc: 'On-time execution, every time.' },
              { icon: Palette, title: 'Creative Designs', desc: 'Unique themes for unforgettable events.' },
              { icon: Headphones, title: 'Dedicated Support', desc: 'From planning to celebration, we\'re with you.' },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full border border-[#B79B73] flex items-center justify-center text-[#B79B73] mb-3">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-heading text-sm font-bold text-[#20243B] mb-1">
                    {p.title}
                  </h4>
                  <p className="text-[0.72rem] text-[#77747A] leading-relaxed font-normal max-w-[160px]">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Metric Counter Strip (Dark Navy) matching 04-about-us-page.png ── */}
      <section className="py-12 bg-[#20243B] text-white">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            <div className="flex items-center justify-center gap-3">
              <Sparkles size={24} className="text-[#B79B73]" />
              <div className="text-left">
                <div className="font-heading text-2xl font-bold text-white">1000+</div>
                <div className="text-xs text-white/70">Happy Clients</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Calendar size={24} className="text-[#B79B73]" />
              <div className="text-left">
                <div className="font-heading text-2xl font-bold text-white">500+</div>
                <div className="text-xs text-white/70">Events Planned</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Star size={24} className="text-[#B79B73]" />
              <div className="text-left">
                <div className="font-heading text-2xl font-bold text-white">4.9/5</div>
                <div className="text-xs text-white/70">Customer Rating</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Trophy size={24} className="text-[#B79B73]" />
              <div className="text-left">
                <div className="font-heading text-2xl font-bold text-white">5+</div>
                <div className="text-xs text-white/70">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. "Meet Our Team" matching 04-about-us-page.png ─────────────── */}
      <section className="py-20 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-[#B79B73] tracking-[0.2em] text-xs font-semibold uppercase mb-1 block">
              — Meet Our Team —
            </span>
            <p className="text-xs text-[#77747A] font-normal">
              A team of passionate professionals dedicated to making your event perfect.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* 4 Team Member Cards (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {team.map((member, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-[#E8D4BE] shadow-xs text-center">
                  <div className="h-44 overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-heading text-sm font-bold text-[#20243B] mb-0.5">
                      {member.name}
                    </h4>
                    <span className="text-[0.7rem] text-[#77747A] block">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial Quote Card (4 cols) */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden shadow-card h-[280px]">
              <img src="/images/photo-1520854221256-17451cc331bf.webp" alt="Client celebration" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#20243B]/85 backdrop-blur-xs p-6 flex flex-col justify-center text-center text-white">
                <span className="text-4xl font-serif text-[#B79B73] mb-2 leading-none">“</span>
                <p className="font-heading italic text-sm text-white/90 mb-4 leading-relaxed font-normal">
                  Eventra made our wedding truly magical! Every detail was perfect, and the team was incredibly professional.
                </p>
                <div className="flex items-center justify-center gap-1 text-[#C5A265] text-xs mb-2">
                  {'★'.repeat(5)}
                </div>
                <span className="text-xs font-bold text-white block">— Neha Verma</span>
                <span className="text-[0.7rem] text-white/70 block">Happy Customer</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. "Let's Create Your Next Celebration Together" Banner ─────── */}
      <section className="py-8 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
                Let's Create Your Next Celebration Together.
              </h3>
              <p className="text-white/70 text-xs sm:text-sm">
                Get in touch with us today and let's plan something extraordinary.
              </p>
            </div>

            <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

    </div>
  );
}
