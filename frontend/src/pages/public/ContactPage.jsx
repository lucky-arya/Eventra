import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Contact Us Page
 * 
 * Exact implementation of 06-contact-page.png:
 * - Left: Contact channels (Phone, Email, Office) with embedded Ghaziabad map card
 * - Right: "Get in Touch Today" form with dark navy WhatsApp submit pill
 * - 4 Value Pillars strip (Premium Event Services, Expert Team, etc.)
 * - "Ready to Plan Your Perfect Event?" bottom banner
 */

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Award, 
  Users, 
  ShieldCheck, 
  Star,
  Clock
} from 'lucide-react';
import { buildWhatsAppUrl, buildWhatsAppMessage } from '../../utils/whatsapp';
import { useSiteSettings } from '../../context/SiteSettingsContext';

export default function ContactPage() {
  const navigate = useNavigate();
  const { settings } = useSiteSettings();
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

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Eventra, I have an inquiry:\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nEvent Type: ${formData.eventType || 'Celebration'}\nMessage: ${formData.message}`;
    const url = buildWhatsAppUrl(text, settings.whatsapp_number);
    if (url === '#') navigate('/enquiry', { state: formData });
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppMessage('general'), settings.whatsapp_number);

  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. "Our Contact Details" & "Get in Touch Today" Split ───────── */}
      <section className="pt-8 pb-12 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Contact Channels + Map (6 cols) */}
            <div className="lg:col-span-6">
              <h1 className="text-3xl sm:text-4xl text-navy mb-3">Contact Eventra</h1>
              <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed mb-8 font-normal">
                Reach out to us through any of the below channels. Tell us what you're planning.
              </p>

              {/* Channels List */}
              <div className="flex flex-col gap-5 mb-8">
                {settings.phone && <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F3E5D3] flex items-center justify-center text-[#B79B73] shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#20243B] block">Phone</span>
                    <a href={`tel:${settings.phone}`} className="text-sm font-semibold text-[#20243B] hover:text-[#B79B73]">
                      {settings.phone}
                    </a>
                    <span className="text-[0.7rem] text-[#77747A] block">{settings.business_hours}</span>
                  </div>
                </div>}

                {settings.email && <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F3E5D3] flex items-center justify-center text-[#B79B73] shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#20243B] block">Email</span>
                    <a href={`mailto:${settings.email}`} className="text-sm font-semibold text-[#20243B] hover:text-[#B79B73]">
                      {settings.email}
                    </a>

                  </div>
                </div>}

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#F3E5D3] flex items-center justify-center text-[#B79B73] shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#20243B] block">Our Office</span>
                    <span className="text-sm font-semibold text-[#20243B] block">
                      {settings.address || 'Ghaziabad, Uttar Pradesh'}
                    </span>
                    <span className="text-[0.7rem] text-[#77747A] block">{settings.service_area || 'Ghaziabad NCR, India'}</span>
                  </div>
                </div>
              </div>

              <a className="area-card" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address || 'Ghaziabad, Uttar Pradesh')}`} target="_blank" rel="noreferrer">
                <MapPin size={22} /><span>View service area on Google Maps</span><span aria-hidden="true">↗</span>
              </a>

            </div>

            {/* Right: "Get in Touch Today" Card (6 cols) matching 06-contact-page.png */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#E8D4BE] shadow-card">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20243B] mb-2">
                Get in Touch Today
              </h2>
              <p className="text-xs text-[#77747A] mb-6 font-normal">
                Fill in the form and we'll get back to you shortly.
              </p>

              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5F0] border border-[#E8D4BE] text-xs text-[#292B35] placeholder-[#77747A] focus:outline-hidden focus:border-[#B79B73]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5F0] border border-[#E8D4BE] text-xs text-[#292B35] placeholder-[#77747A] focus:outline-hidden focus:border-[#B79B73]"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number *"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5F0] border border-[#E8D4BE] text-xs text-[#292B35] placeholder-[#77747A] focus:outline-hidden focus:border-[#B79B73]"
                />

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5F0] border border-[#E8D4BE] text-xs text-[#292B35] focus:outline-hidden focus:border-[#B79B73]"
                >
                  <option value="">Select Event Type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Corporate">Corporate Event</option>
                  <option value="Social Gathering">Social Gathering</option>
                </select>

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Your Message / Requirements *"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5F0] border border-[#E8D4BE] text-xs text-[#292B35] placeholder-[#77747A] focus:outline-hidden focus:border-[#B79B73] resize-none"
                ></textarea>

                {/* Dark Navy Pill Button matching 06-contact-page.png */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#20243B] hover:bg-[#181B2E] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98 cursor-pointer mt-2"
                >
                  <MessageCircle size={15} />
                  <span>{whatsappUrl === '#' ? 'Continue enquiry' : 'Send on WhatsApp'}</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. 4 Value Pillars Strip matching 06-contact-page.png ──────── */}
      <section className="py-12 bg-[#F4EDE2] border-t border-[#E8D4BE]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-[#E8D4BE]">
            {[
              { icon: Award, title: 'Premium Event Services' },
              { icon: Users, title: 'Expert Team of Professionals' },
              { icon: ShieldCheck, title: 'Trusted & Reliable Partner' },
              { icon: Star, title: 'Creating Memorable Experiences' },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="flex flex-col items-center px-4">
                  <div className="w-12 h-12 rounded-full border border-[#B79B73] flex items-center justify-center text-[#B79B73] mb-3">
                    <Icon size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#20243B]">
                    {p.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. "Ready to Plan Your Perfect Event?" Bottom Banner ────────── */}
      <section className="py-10 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
                Ready to Plan Your Perfect Event?
              </h3>
              <p className="text-white/70 text-xs sm:text-sm">
                Let's turn your ideas into an extraordinary celebration.
              </p>
            </div>

            <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

    </div>
  );
}
