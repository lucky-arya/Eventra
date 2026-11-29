import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — FAQ Page
 * 
 * Exact implementation of 11-faq-section.png:
 * - Arched floral banquet visual on left
 * - Playfair serif headline with gold "Questions"
 * - Outline pill button: "Still have questions? Chat on WhatsApp →"
 * - Accordion with peach active row, gold bullet, and +/- toggle icons
 * - "Have More Questions?" dark navy banner with WhatsApp CTA
 */

import { useState } from 'react';
import { 
  ChevronRight, 
  Plus, 
  Minus, 
  MessageCircle, 
  Sparkles 
} from 'lucide-react';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0); // 1st FAQ open by default as in 11-faq-section.png

  const faqs = [
    {
      q: 'How can I book an event service with Eventra?',
      a: 'You can easily book our services by exploring the categories, selecting your preferred package, and contacting us on WhatsApp.',
    },
    {
      q: 'Do you provide customized packages?',
      a: 'Yes! Every celebration is unique. We customize menus, floral styling, sound setups, and photography hours to match your exact preferences and budget.',
    },
    {
      q: 'Are the vendors verified?',
      a: 'Absolutely. Every chef, photographer, decorator, and venue partner is rigorously vetted for quality, on-time reliability, and hygiene standards in Ghaziabad.',
    },
    {
      q: 'Can I see previous event photos?',
      a: 'Yes, you can browse our curated Gallery page or ask our coordinators on WhatsApp to send high-res video reels and past event portfolios from your neighborhood.',
    },
    {
      q: 'How far in advance should I book?',
      a: 'For major wedding dates and weekend banquets, we recommend reaching out 3 to 6 weeks in advance. For intimate parties and chef counters, 1 to 2 weeks notice is usually sufficient.',
    },
    {
      q: 'Is there any cancellation policy?',
      a: 'Yes, our cancellation and date-rescheduling policies are clear and fair. Details are shared transparently in your formal written confirmation before booking.',
    },
  ];

  return (
    <div className="bg-[#F8F5F0] text-[#292B35] pt-7 pb-12">
      <div className="faq-spread">
        
        <h1 className="text-3xl sm:text-4xl text-navy mb-5">Frequently asked questions</h1>
        <div className="mb-8">
          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-[#F8EDE1] border-[#E8D4BE] shadow-xs'
                      : 'bg-white border-[#E8D4BE]/70 hover:border-[#B79B73]'
                  }`}
                >
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      {isOpen ? (
                        <div className="w-6 h-6 rounded-full bg-[#B79B73]/20 text-[#B79B73] flex items-center justify-center shrink-0">
                          <Sparkles size={13} />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-[#F8F5F0] text-[#77747A] flex items-center justify-center shrink-0">
                          <ChevronRight size={13} />
                        </div>
                      )}
                      <span className="font-heading text-sm sm:text-base font-bold text-[#20243B] leading-snug">
                        {faq.q}
                      </span>
                    </div>

                    <div className="text-[#20243B] shrink-0">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5E5B66] leading-relaxed border-t border-[#E8D4BE]/60 font-normal">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* ── Bottom Banner matching 11-faq-section.png ─────────────────── */}
        <div className="bg-[#20243B] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
          <div className="relative z-10 text-center sm:text-left">
            <h3 className="font-heading text-2xl sm:text-3xl !text-white font-normal mb-1">
              Have More <em className="italic text-[#C5A265] font-serif font-normal">Questions?</em>
            </h3>
            <p className="text-white/70 text-xs sm:text-sm">
              Our team is here to help you plan the perfect celebration.
            </p>
          </div>

          <EnquiryAction className="relative z-10 px-8 py-3.5 rounded-full bg-[#B79B73] hover:bg-[#C9AF8B] text-[#20243B] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs shrink-0 transition-all active:scale-98" />
        </div>

      </div>
    </div>
  );
}
