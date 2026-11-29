import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Enquiry Confirmation Page
 * 
 * Exact implementation of 10-enquiry-confirmation-page.png:
 * - Dark circular checkmark with gold sparkle stars
 * - "Your Enquiry Has Been Received!" heading & 24h review subtitle
 * - Warm callout banner: confirmation email sent + Enquiry ID
 * - Enquiry Summary card with event photography and 5 key specifications
 * - "What's Next?" 4-step peach process icons with chevron arrows
 * - Dark navy pill explore banner
 * - "Share Our Services" 5 circular social buttons
 * - "Let's Create Your Next Celebration Together." bottom banner
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Check, 
  Mail, 
  MessageCircle, 
  Calendar, 
  Users, 
  Crown, 
  Settings, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { api } from '../../utils/api';

export default function EnquiryConfirmationPage() {
  const { token } = useParams();
  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    api.get(`/public/enquiries/confirmation/${token}`)
      .then((data) => {
        if (isMounted) {
          setEnquiry(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setEnquiry(null);
          setLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, [token]);

  const formatDate = (dateString) => {
    if (!dateString) return 'To be decided';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const enquiryId = enquiry?.reference || enquiry?.enquiry_reference || '';

  if (loading || !enquiry) {
    return <section className="enquiry-state" aria-live="polite">
      <h1>{loading ? 'Opening your enquiry…' : 'Enquiry unavailable'}</h1>
      {!loading && <><p>Check the confirmation link or contact Eventra for help with your enquiry.</p><Link className="action-ink" to="/contact">Contact Eventra</Link></>}
    </section>;
  }
  return (
    <div className="bg-[#F8F5F0] text-[#292B35]">
      

      {/* ── 2. "Your Enquiry Has Been Received!" Checkmark Section ──────── */}
      <section className="pt-7 pb-3 bg-[#F8F5F0] text-center">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          
          <h1 className="flex items-center justify-center gap-2 text-2xl sm:text-3xl text-navy mb-2">
            <Check size={24} aria-hidden="true" className="text-success shrink-0" />
            Your enquiry has been received
          </h1>
          <p className="text-[#77747A] text-sm leading-relaxed mb-8 max-w-lg mx-auto font-normal">
            Our team will review your request and get back to you to discuss availability.
          </p>

          {/* Callout Strip matching 10-enquiry-confirmation-page.png */}
          <div className="bg-[#F8EDE1] border border-[#E8D4BE] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#20243B]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/80 flex items-center justify-center text-[#B79B73] shrink-0">
                <Mail size={16} />
              </div>
              <span className="text-left font-normal">Keep this reference for follow-up with Eventra.</span>
            </div>

            <div className="sm:border-l sm:border-[#E8D4BE] sm:pl-6 text-right shrink-0">
              <span className="text-[0.7rem] uppercase tracking-wider text-[#77747A] block">Enquiry ID:</span>
              <span className="font-mono font-bold text-[#20243B]">{enquiryId}</span>
            </div>
          </div>

        </div>
      </section>

      {/* ── 3. Enquiry Summary Card ─────────────────────────────────────── */}
      <section className="py-8 bg-[#F8F5F0]">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="bg-white rounded-2xl border border-[#E8D4BE] p-6 sm:p-8 shadow-card">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Photo */}
              <div className="md:col-span-5 rounded-xl overflow-hidden h-60 sm:h-72 shadow-xs">
                <img
                  src="/images/photo-1464366400600-7168b8af9bc3.webp"
                  alt="Fairylit wedding banquet"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Details */}
              <div className="md:col-span-7">
                <div className="text-center md:text-left mb-6 pb-4 border-b border-[#F0E6D8]">
                  <span className="text-[#B79B73] tracking-[0.2em] text-xs font-semibold uppercase block mb-1">
                    — Enquiry Summary —
                  </span>
                </div>

                <div className="flex flex-col gap-3.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Crown size={16} className="text-[#B79B73] shrink-0 mt-0.5" />
                    <span className="text-[#77747A] w-32 shrink-0 font-normal">Event Type</span>
                    <span className="font-semibold text-[#20243B]">{enquiry?.event_type || 'To be decided'}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar size={16} className="text-[#B79B73] shrink-0 mt-0.5" />
                    <span className="text-[#77747A] w-32 shrink-0 font-normal">Preferred Date</span>
                    <span className="font-semibold text-[#20243B]">{formatDate(enquiry?.preferred_date)}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users size={16} className="text-[#B79B73] shrink-0 mt-0.5" />
                    <span className="text-[#77747A] w-32 shrink-0 font-normal">Estimated Guests</span>
                    <span className="font-semibold text-[#20243B]">{enquiry?.guest_range || enquiry?.guest_count || 'To be decided'}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Settings size={16} className="text-[#B79B73] shrink-0 mt-0.5" />
                    <span className="text-[#77747A] w-32 shrink-0 font-normal">Services Interest</span>
                    <span className="font-semibold text-[#20243B]">
                      {enquiry?.services 
                        ? (Array.isArray(enquiry.services) ? enquiry.services.map((s) => typeof s === 'string' ? s : s?.name).filter(Boolean).join(', ') : enquiry.services) 
                        : (Array.isArray(enquiry?.selected_services) ? enquiry.selected_services.join(', ') : 'To be decided')}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare size={16} className="text-[#B79B73] shrink-0 mt-0.5" />
                    <span className="text-[#77747A] w-32 shrink-0 font-normal">Your Message</span>
                    <span className="font-normal text-[#20243B] italic">
                      "{enquiry?.message || enquiry?.customer_message || 'No message provided'}"
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. "What's Next?" 4-Step Process ───────────────────────────── */}
      <section className="py-12 bg-[#F8F5F0]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          
          <span className="text-[#B79B73] tracking-[0.2em] text-xs font-semibold uppercase mb-2 block">
            — What's Next? —
          </span>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
            {[
              { num: '1', title: 'We\'ll Review Your Enquiry', icon: Mail },
              { num: '2', title: 'Our Team Will Contact You Soon', icon: MessageCircle },
              { num: '3', title: 'Discuss Your Requirements', icon: Calendar },
              { num: '4', title: 'Plan Your Dream Event', icon: Sparkles },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex items-center gap-4 flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-14 h-14 rounded-full bg-[#F3E5D3] border border-[#E8D4BE] flex items-center justify-center text-[#B79B73] mb-2 shadow-xs">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-bold text-[#20243B] leading-tight max-w-[130px]">
                      {step.num}. {step.title}
                    </span>
                  </div>
                  {idx < 3 && (
                    <ChevronRight size={18} className="text-[#B79B73] hidden sm:block shrink-0 -mt-5" />
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 5. Dark Navy Explore Banner ─────────────────────────────────── */}
      <section className="py-6 bg-[#F8F5F0]">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <p className="font-heading italic text-base sm:text-lg text-white font-normal m-0 text-center sm:text-left">
              In the meantime, feel free to explore more about our services.
            </p>
            <Link
              to="/services"
              className="px-6 py-2.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider shrink-0 transition-all shadow-xs"
            >
              <span>Explore Services →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. "Share Our Services" ─────────────────────────────────────── */}
      <section className="py-10 bg-[#F8F5F0] text-center">
        <div className="max-w-md mx-auto px-4 md:px-6">
          <span className="text-[#B79B73] tracking-[0.2em] text-xs font-semibold uppercase mb-1 block">
            — Share Our Services —
          </span>
          <p className="text-xs text-[#77747A] mb-5">
            Know someone who's planning a special event? Share Eventra with them!
          </p>

          <div className="flex items-center justify-center gap-3">
            {['whatsapp', 'facebook', 'instagram', 'linkedin', 'x'].map((network) => (
              <a
                key={network}
                href="#"
                onClick={(e) => { e.preventDefault(); alert(`Share on ${network}`); }}
                className="w-8 h-8 rounded-full bg-[#20243B] text-white flex items-center justify-center hover:bg-[#B79B73] transition-colors text-xs font-bold"
                aria-label={`Share on ${network}`}
              >
                {network === 'whatsapp' ? 'W' : network === 'facebook' ? 'f' : network === 'instagram' ? 'in' : network === 'linkedin' ? 'li' : 'X'}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. "Let's Create Your Next Celebration Together" Banner ─────── */}
      <section className="py-8 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
            <div className="relative z-10 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl text-white font-normal mb-1">
                Let's Create Your Next Celebration Together.
              </h3>
            </div>

            <EnquiryAction reference={enquiryId} className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
          </div>
        </div>
      </section>

    </div>
  );
}
