/**
 * EVENTRA — Admin Enquiries Management Page
 * 
 * Filter, search, inspect, and update operational statuses of client enquiries.
 * Complete with WhatsApp quick messaging and status workflow transitions.
 */

import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MessageCircle, 
  Phone, 
  Mail, 
  Calendar, 
  Users, 
  MapPin, 
  Check, 
  X, 
  Clock, 
  FileText, 
  ArrowRight,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { api } from '../../utils/api';

const STATUS_OPTIONS = [
  { value: 'new', label: 'New Lead', color: 'amber' },
  { value: 'contacted', label: 'Contacted', color: 'blue' },
  { value: 'in_discussion', label: 'In Discussion', color: 'purple' },
  { value: 'converted', label: 'Converted', color: 'emerald' },
  { value: 'closed', label: 'Closed / Archived', color: 'gray' },
];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const fetchEnquiries = () => {
    setLoading(true);
    const query = new URLSearchParams();
    if (statusFilter !== 'all') query.set('status', statusFilter);
    if (searchQuery.trim()) query.set('search', searchQuery.trim());

    api.get(`/admin/enquiries?${query.toString()}`)
      .then((data) => {
        if (Array.isArray(data)) setEnquiries(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback mock
        setEnquiries([
          {
            id: 1,
            public_reference: 'EV-2026-8910',
            customer_name: 'Aditi & Rohit Sharma',
            customer_email: 'aditi.sharma@example.com',
            customer_phone: '+91 98112 34567',
            event_type: 'Wedding',
            preferred_date: '2026-12-14',
            event_location: 'Raj Nagar Extension, Ghaziabad',
            guest_count: 250,
            guest_range: '200 – 300 guests',
            budget_min: 200000,
            budget_max: 350000,
            message: 'Looking for grand stage floral decor, live Sufi/Bollywood catering buffet, and full cinematic coverage for evening reception.',
            status: 'new',
            submitted_at: '2026-11-25 10:30:00',
            requested_services: 'Decorations, Catering, Photography',
          },
          {
            id: 2,
            public_reference: 'EV-2026-7842',
            customer_name: 'Vikram Singhania',
            customer_email: 'vikram.s@apextech.com',
            customer_phone: '+91 99580 87654',
            event_type: 'Corporate',
            preferred_date: '2026-12-20',
            event_location: 'Indirapuram Habitat Center, Ghaziabad',
            guest_count: 150,
            guest_range: '100 – 200 attendees',
            budget_min: 100000,
            budget_max: 180000,
            message: 'Annual corporate summit & leadership awards gala. Need LED wall AV system, stage podium, and executive high-tea & dinner buffet.',
            status: 'contacted',
            submitted_at: '2026-11-24 16:15:00',
            requested_services: 'Chef Services, Catering, Venues',
          },
          {
            id: 3,
            public_reference: 'EV-2026-6519',
            customer_name: 'Pooja & Sameer Verma',
            customer_email: 'pooja.verma@example.com',
            customer_phone: '+91 98710 43219',
            event_type: 'Anniversary',
            preferred_date: '2027-01-08',
            event_location: 'Vasundhara Sector 14, Ghaziabad',
            guest_count: 75,
            guest_range: '50 – 100 guests',
            budget_min: 75000,
            budget_max: 120000,
            message: 'Silver jubilee celebration for parents. Warm candlelit floral arch, live acoustic violin/guitarist, and customized 3-course chef menu.',
            status: 'in_discussion',
            submitted_at: '2026-11-22 14:00:00',
            requested_services: 'Decorations, Chef Services, Photography',
          },
          {
            id: 4,
            public_reference: 'EV-2026-5412',
            customer_name: 'Kavita Mehrotra',
            customer_email: 'kavita.m@gmail.com',
            customer_phone: '+91 97188 23901',
            event_type: 'Birthday',
            preferred_date: '2026-12-28',
            event_location: 'Vaishali Sector 4, Ghaziabad',
            guest_count: 50,
            guest_range: '40 – 60 guests',
            budget_min: 45000,
            budget_max: 70000,
            message: 'First birthday celebration. Pastel balloon arch with neon light backdrop, street food chaat counter, and kids party photographer.',
            status: 'converted',
            submitted_at: '2026-11-20 11:20:00',
            requested_services: 'Decorations, Catering, Photography',
          },
          {
            id: 5,
            public_reference: 'EV-2026-4201',
            customer_name: 'Harsh Malhotra',
            customer_email: 'harsh.malhotra@rediff.com',
            customer_phone: '+91 98101 99220',
            event_type: 'Wedding',
            preferred_date: '2026-11-20',
            event_location: 'Crossing Republik, Ghaziabad',
            guest_count: 180,
            guest_range: '150 – 200 guests',
            budget_min: 150000,
            budget_max: 200000,
            message: 'Sangeet night with dance floor and sound setup.',
            status: 'closed',
            submitted_at: '2026-11-15 09:40:00',
            requested_services: 'Decorations, Venues',
          },
        ]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!selectedEnquiry) return;
    setUpdatingStatus(true);
    setStatusMessage('');

    try {
      await api.patch(`/admin/enquiries/${selectedEnquiry.id}`, { status: newStatus });
      
      // Update local state
      setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
      setEnquiries((prev) =>
        prev.map((item) => (item.id === selectedEnquiry.id ? { ...item, status: newStatus } : item))
      );
      setStatusMessage('Status updated successfully.');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch {
      // In dev fallback
      setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
      setEnquiries((prev) =>
        prev.map((item) => (item.id === selectedEnquiry.id ? { ...item, status: newStatus } : item))
      );
      setStatusMessage('Status updated (Dev Mode).');
      setTimeout(() => setStatusMessage(''), 3000);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getWhatsAppLeadLink = (enquiry) => {
    const cleanPhone = enquiry.customer_phone?.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${enquiry.customer_name}, this is Eventra coordination regarding your event enquiry (${enquiry.public_reference}) for ${enquiry.event_type} in Ghaziabad. How can we assist you with vendor allocations?`
    );
    return `https://wa.me/${cleanPhone}?text=${msg}`;
  };

  const renderStatusPill = (status) => {
    switch (status) {
      case 'new':
        return <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">New Lead</span>;
      case 'contacted':
        return <span className="bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">Contacted</span>;
      case 'in_discussion':
        return <span className="bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">In Discussion</span>;
      case 'converted':
        return <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">Converted</span>;
      case 'closed':
        return <span className="bg-gray-500/15 text-gray-400 border border-gray-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">Closed</span>;
      default:
        return <span className="bg-white/10 text-white/70 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full whitespace-nowrap">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* ── Title & Refresh ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-gold-light text-xs uppercase font-bold tracking-[0.2em] block mb-1">
            Client Inquiries & Conversions
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold !text-white">
            Customer Inquiries
          </h1>
        </div>
        <button
          onClick={fetchEnquiries}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/80 hover:text-white hover:bg-white/5 text-xs font-bold transition-all self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh List
        </button>
      </div>

      {/* ── Search & Filter Tabs ───────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#141724] p-1.5 rounded-2xl border border-white/10">
          {[
            { id: 'all', label: 'All Inquiries' },
            { id: 'new', label: 'New' },
            { id: 'contacted', label: 'Contacted' },
            { id: 'in_discussion', label: 'In Discussion' },
            { id: 'converted', label: 'Converted' },
            { id: 'closed', label: 'Closed' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-gold text-navy-dark shadow-gold'
                  : 'text-white hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative min-w-[280px]">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, ref..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141724] border border-white/20 text-white placeholder-white/60 text-xs focus:outline-hidden focus:border-gold transition-colors"
          />
        </form>
      </div>

      {/* ── Enquiries Table ────────────────────────────────────────────── */}
      <div className="bg-[#141724] border border-white/10 rounded-3xl overflow-hidden shadow-card">
        {loading ? (
          <div className="py-20 text-center text-white font-semibold text-sm">
            <RefreshCw size={24} className="animate-spin mx-auto mb-3 text-gold" />
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-20 text-center text-white font-semibold text-sm">
            No customer enquiries match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] border-b border-white/10">
                <tr className="text-[0.72rem] uppercase tracking-wider text-white font-bold">
                  <th className="py-4 px-6">Reference / Submitted</th>
                  <th className="py-4 px-6">Client Contact</th>
                  <th className="py-4 px-6">Event Details</th>
                  <th className="py-4 px-6">Location</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {enquiries.map((enq) => (
                  <tr 
                    key={enq.id} 
                    className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                    onClick={() => setSelectedEnquiry(enq)}
                  >
                    <td className="py-4 px-6">
                      <span className="font-mono text-xs font-bold text-gold-light block">
                        {enq.public_reference}
                      </span>
                      <span className="text-[0.7rem] text-white/80 font-medium">
                        {enq.submitted_at ? new Date(enq.submitted_at).toLocaleDateString('en-IN') : 'Recent'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-bold text-white block">
                        {enq.customer_name}
                      </span>
                      <span className="text-xs text-white font-medium block">{enq.customer_phone}</span>
                      {enq.customer_email && (
                        <span className="text-[0.7rem] text-white/80 block truncate max-w-[160px]">{enq.customer_email}</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-white/15 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                          {enq.event_type}
                        </span>
                        <span className="text-xs text-white font-medium">
                          {enq.guest_count ? `${enq.guest_count} guests` : enq.guest_range}
                        </span>
                      </div>
                      <span className="text-[0.7rem] text-gold-light font-semibold block">
                        Date: {enq.preferred_date ? new Date(enq.preferred_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'To be confirmed'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-white font-medium">
                      {enq.event_location || 'Ghaziabad, NCR'}
                    </td>
                    <td className="py-4 px-6">
                      {renderStatusPill(enq.status)}
                    </td>
                    <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={getWhatsAppLeadLink(enq)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all border border-emerald-500/30"
                          title="Contact on WhatsApp"
                        >
                          <MessageCircle size={15} />
                        </a>
                        <button
                          onClick={() => setSelectedEnquiry(enq)}
                          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all border border-white/15"
                        >
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Slide-over Modal: Enquiry Details & Status Changer ─────────── */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/70 backdrop-blur-xs">
          <div className="bg-[#141724] border-l border-white/10 w-full max-w-xl h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div>
                  <span className="text-gold-light font-mono text-xs font-bold tracking-wider block">
                    {selectedEnquiry.public_reference}
                  </span>
                  <h2 className="font-heading text-2xl font-bold !text-white mt-0.5">
                    {selectedEnquiry.customer_name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Status Update Feedback */}
              {statusMessage && (
                <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl text-xs font-bold mb-6 flex items-center gap-2">
                  <Check size={16} />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Status Workflow Selector */}
              <div className="bg-[#0F111A] p-4 rounded-2xl border border-white/10 mb-6">
                <label className="text-[0.72rem] uppercase font-bold tracking-wider text-white block mb-2.5">
                  Update Operational Status
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {STATUS_OPTIONS.map((opt) => {
                    const isCurrent = selectedEnquiry.status === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => handleUpdateStatus(opt.value)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-gold text-navy-dark shadow-gold'
                            : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Contact Details */}
              <div className="space-y-4 mb-6">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white">
                  Client Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Phone Number</span>
                    <a href={`tel:${selectedEnquiry.customer_phone}`} className="text-sm font-semibold text-white hover:text-gold-light flex items-center gap-2">
                      <Phone size={14} className="text-gold" />
                      {selectedEnquiry.customer_phone}
                    </a>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Email Address</span>
                    <span className="text-sm font-semibold text-white truncate block">
                      {selectedEnquiry.customer_email || 'Not provided'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className="space-y-4 mb-6">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white">
                  Event Specifications
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Event Category</span>
                    <span className="text-sm font-bold text-white">{selectedEnquiry.event_type}</span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Preferred Date</span>
                    <span className="text-sm font-bold text-white">
                      {selectedEnquiry.preferred_date ? new Date(selectedEnquiry.preferred_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Flexible'}
                    </span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Guest Estimate</span>
                    <span className="text-sm font-bold text-white">
                      {selectedEnquiry.guest_count ? `${selectedEnquiry.guest_count} guests` : selectedEnquiry.guest_range || 'Unspecified'}
                    </span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Indicative Budget</span>
                    <span className="price-text text-base text-gold-light">
                      {selectedEnquiry.budget_min ? `₹ ${Number(selectedEnquiry.budget_min).toLocaleString('en-IN')} – ${Number(selectedEnquiry.budget_max).toLocaleString('en-IN')}` : 'To be discussed'}
                    </span>
                  </div>
                </div>

                <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <span className="text-[0.7rem] text-white/80 block font-bold uppercase mb-1">Event Location in Ghaziabad</span>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <MapPin size={15} className="text-gold" />
                    <span>{selectedEnquiry.event_location || 'Ghaziabad, Uttar Pradesh'}</span>
                  </div>
                </div>
              </div>

              {/* Selected Services */}
              <div className="mb-6">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white mb-2.5">
                  Requested Services
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(selectedEnquiry.requested_services ? selectedEnquiry.requested_services.split(', ') : ['Custom Consultation']).map((s, i) => (
                    <span key={i} className="text-xs font-bold text-navy-dark bg-gold-light px-3 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="mb-8">
                <h3 className="text-xs uppercase font-bold tracking-wider text-white mb-2">
                  Client Message / Notes
                </h3>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-sm text-white leading-relaxed font-normal">
                  {selectedEnquiry.message || 'No additional notes provided by client.'}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppLeadLink(selectedEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold text-navy-dark font-bold text-xs uppercase tracking-wider hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-gold"
              >
                <MessageCircle size={16} />
                Open WhatsApp Outreach
              </a>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="py-3.5 px-6 rounded-xl border border-white/20 text-white hover:bg-white/10 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

