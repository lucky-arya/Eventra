import { useSiteSettings } from '../../context/SiteSettingsContext';
import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Custom Event Enquiry Page
 *
 * Captures comprehensive event requirements and persists them
 * to the backend PHP/MySQL API, redirecting to Enquiry Confirmation.
 * Styled purely with Tailwind CSS:
 * - High-resolution Unsplash imagery
 * - High contrast, crystal-clear typography
 * - Accessible validation and clear form states
 */

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Check, Send, AlertCircle, Sparkles } from 'lucide-react';
import config from '../../config';
import { apiRequest } from '../../utils/api';

export default function EnquiryPage() {
  const { settings } = useSiteSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const prefill = location.state || {};

  const [formData, setFormData] = useState({
    customer_name: prefill.name || '',
    customer_phone: prefill.phone || '',
    customer_email: prefill.email || '',
    event_type: prefill.eventType || 'Wedding',
    preferred_date: prefill.preferred_date || '',
    event_location: prefill.location || 'Ghaziabad, Uttar Pradesh',
    guest_range: prefill.guest_range || '100 - 200',
    budget_range: prefill.budget_range || '₹1,00,000 - ₹2,50,000',
    selected_services: [1, 3], // Default: Decorations & Photography
    message: prefill.message || '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const toggleService = (id) => {
    setFormData((prev) => {
      const exists = prev.selected_services.includes(id);
      return {
        ...prev,
        selected_services: exists
          ? prev.selected_services.filter((sId) => sId !== id)
          : [...prev.selected_services, id],
      };
    });
  };

  const validate = () => {
    const errs = {};
    if (!formData.customer_name.trim()) {
      errs.customer_name = 'Please enter your name.';
    }
    if (!formData.customer_phone.trim() || !/^[0-9+\s\-()]{7,20}$/.test(formData.customer_phone)) {
      errs.customer_phone = 'Please enter a valid phone number with digits.';
    }
    if (formData.customer_email && !/^\S+@\S+\.\S+$/.test(formData.customer_email)) {
      errs.customer_email = 'Please enter a valid email address.';
    }
    if (!formData.event_type) {
      errs.event_type = 'Please select an event type.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');

    try {
      const res = await apiRequest('/public/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          customer_name: formData.customer_name,
          customer_phone: formData.customer_phone,
          customer_email: formData.customer_email,
          event_type: formData.event_type,
          preferred_date: formData.preferred_date || null,
          event_location: formData.event_location,
          guest_range: formData.guest_range,
          service_category_ids: formData.selected_services,
          message: formData.message,
        }),
      });

      if (!res?.confirmation_token || !res?.reference) {
        throw new Error('The server could not confirm your enquiry. Please try again.');
      }
      navigate(`/enquiry-confirmation/${res.confirmation_token}`);
    } catch (err) {
      setServerError(err.message || 'Unable to submit your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-7 sm:pt-9 pb-12 bg-ivory text-eventra-text">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6">
        <h1 className="text-3xl sm:text-4xl text-navy mb-5">Event enquiry</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* ── Form Card ────────────────────────────────────────────── */}
          <div className="lg:col-span-8 bg-white p-5 sm:p-8 rounded-3xl border border-border-warm shadow-card">
            {serverError && (
              <div role="alert" className="p-4 bg-red-50 border border-error rounded-xl mb-6 flex items-center gap-3">
                <AlertCircle size={20} className="text-error" />
                <span className="text-sm text-error font-medium">{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-navy pb-3 border-b border-border-warm mb-6">
                  1. Your Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Your Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleInputChange}
                      placeholder="e.g. Priya Sharma"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-[#FAF8F5] text-sm text-eventra-text font-medium focus:outline-none focus:border-gold-dark focus:bg-white transition-all ${
                        errors.customer_name ? 'border-error bg-red-50' : 'border-[#D6D0C7]'
                      }`}
                      required
                    />
                    {errors.customer_name && (
                      <span className="text-xs text-error font-semibold mt-1 block">{errors.customer_name}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Phone Number (WhatsApp) <span className="text-error">*</span>
                    </label>
                    <input
                      type="tel"
                      name="customer_phone"
                      value={formData.customer_phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3.5 rounded-xl border bg-[#FAF8F5] text-sm text-eventra-text font-medium focus:outline-none focus:border-gold-dark focus:bg-white transition-all ${
                        errors.customer_phone ? 'border-error bg-red-50' : 'border-[#D6D0C7]'
                      }`}
                      required
                    />
                    {errors.customer_phone && (
                      <span className="text-xs text-error font-semibold mt-1 block">{errors.customer_phone}</span>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                    Email Address <span className="text-eventra-muted font-normal lowercase">(optional)</span>
                  </label>
                  <input
                    type="email"
                    name="customer_email"
                    value={formData.customer_email}
                    onChange={handleInputChange}
                    placeholder="priya@example.com"
                    className={`w-full px-4 py-3.5 rounded-xl border bg-[#FAF8F5] text-sm text-eventra-text font-medium focus:outline-none focus:border-gold-dark focus:bg-white transition-all ${
                      errors.customer_email ? 'border-error bg-red-50' : 'border-[#D6D0C7]'
                    }`}
                  />
                  {errors.customer_email && (
                    <span className="text-xs text-error font-semibold mt-1 block">{errors.customer_email}</span>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-navy pb-3 border-b border-border-warm mb-6">
                  2. Event Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Event Type <span className="text-error">*</span>
                    </label>
                    <select
                      name="event_type"
                      value={formData.event_type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-sm text-eventra-text font-semibold focus:outline-none focus:border-gold-dark focus:bg-white transition-all"
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Engagement / Roka">Engagement / Roka</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Private Dinner">Private Dinner</option>
                      <option value="Other">Other Celebration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Tentative Date <span className="text-eventra-muted font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="date"
                      name="preferred_date"
                      value={formData.preferred_date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-sm text-eventra-text font-semibold focus:outline-none focus:border-gold-dark focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Event Location in Ghaziabad
                    </label>
                    <input
                      type="text"
                      name="event_location"
                      value={formData.event_location}
                      onChange={handleInputChange}
                      placeholder="e.g. Indirapuram / Raj Nagar Extension"
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-sm text-eventra-text font-medium focus:outline-none focus:border-gold-dark focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                      Estimated Guest Count
                    </label>
                    <select
                      name="guest_range"
                      value={formData.guest_range}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-sm text-eventra-text font-semibold focus:outline-none focus:border-gold-dark focus:bg-white transition-all"
                    >
                      <option value="Under 50">Under 50 guests (Intimate)</option>
                      <option value="50 - 100">50 – 100 guests</option>
                      <option value="100 - 200">100 – 200 guests</option>
                      <option value="200 - 500">200 – 500 guests (Grand)</option>
                      <option value="500+">500+ guests</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-navy pb-3 border-b border-border-warm mb-3">
                  3. Services You Need
                </h2>
                <p className="text-xs font-medium text-eventra-muted mb-4">
                  Select all services you'd like us to coordinate for your celebration:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {config.serviceCategories.map((cat) => {
                    const isSelected = formData.selected_services.includes(cat.id);
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => toggleService(cat.id)}
                        className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer shadow-xs ${
                          isSelected
                            ? 'bg-navy text-white border-navy shadow-md'
                            : 'bg-white text-navy border-border-warm hover:border-gold-dark'
                        }`}
                      >
                        {isSelected ? <Check size={15} className="text-gold-light" /> : null}
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                    Estimated Budget Preference
                  </label>
                  <select
                    name="budget_range"
                    value={formData.budget_range}
                    onChange={handleInputChange}
                    className="price-text w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-base text-eventra-text focus:outline-none focus:border-gold-dark focus:bg-white transition-all"
                  >
                    <option value="Under ₹50,000">Under ₹50,000</option>
                    <option value="₹50,000 - ₹1,00,000">₹50,000 – ₹1,00,000</option>
                    <option value="₹1,00,000 - ₹2,50,000">₹1,00,000 – ₹2,50,000</option>
                    <option value="₹2,50,000 - ₹5,00,000">₹2,50,000 – ₹5,00,000</option>
                    <option value="₹5,00,000+">₹5,00,000+ (Luxury / Bespoke)</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label className="block text-xs font-bold text-navy mb-1.5 uppercase tracking-wider">
                    Special Requirements / Vision
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Share details such as preferred floral colors, cuisine style, specific lighting ideas, or timing..."
                    className="w-full px-4 py-3.5 rounded-xl border border-[#D6D0C7] bg-[#FAF8F5] text-sm text-eventra-text font-medium focus:outline-none focus:border-gold-dark focus:bg-white transition-all resize-y"
                  />
                </div>
              </div>

              <div className="bg-[#F6EFE5] p-5 rounded-2xl border border-border-warm text-xs text-navy leading-relaxed font-medium">
                <strong className="font-bold">Please note:</strong> Submitting an enquiry is a request for consultation and availability, not a confirmed booking. We do not collect online payments. Our team will review your requirements and reach out via WhatsApp to finalize details.
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-navy-dark font-bold text-sm uppercase tracking-wider hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-gold"
              >
                {submitting ? 'Submitting Enquiry...' : (
                  <>
                    <Send size={18} />
                    Submit Custom Enquiry
                  </>
                )}
              </button>
            </form>
          </div>

          {/* ── Side Information Panel ─────────────────────────────────── */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white p-8 rounded-3xl border border-border-warm shadow-card">
              <h3 className="font-heading text-xl font-bold text-navy mb-6 pb-3 border-b border-border-warm">
                What Happens Next?
              </h3>
              <div className="flex flex-col gap-6">
                {[
                  {
                    step: '1',
                    title: 'Enquiry Received',
                    desc: 'We log your details and assign an event coordinator in Ghaziabad.',
                  },
                  {
                    step: '2',
                    title: 'WhatsApp Connection',
                    desc: 'We reach out via WhatsApp with tailored concepts and availability.',
                  },
                  {
                    step: '3',
                    title: 'Bespoke Proposal',
                    desc: 'We refine inclusions, menus, and decor elements to your exact taste.',
                  },
                  {
                    step: '4',
                    title: 'Celebrate with Ease',
                    desc: 'Our verified professionals handle on-ground execution flawlessly.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 items-start">
                    <div className="w-9 h-9 rounded-full bg-navy text-gold-light font-heading font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy">{item.title}</h4>
                      <p className="text-xs text-eventra-muted leading-relaxed mt-1 m-0 font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {settings.whatsapp_number && <div className="bg-navy-dark text-white p-8 rounded-3xl shadow-card text-center border border-white/10">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Prefer to chat directly?
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 font-normal">
                Skip the form and connect with our Ghaziabad event specialists immediately on WhatsApp.
              </p>
              <EnquiryAction className="w-full py-3.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-navy-dark font-bold text-xs uppercase tracking-wider hover:brightness-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2 shadow-gold" />
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}
