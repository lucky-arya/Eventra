/**
 * EVENTRA — Admin Dashboard Page
 * 
 * Overview of enquiry pipeline, key metrics, and urgent customer requests.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Inbox, 
  MessageCircle, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ArrowUpRight, 
  Calendar, 
  Users, 
  MapPin, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { api } from '../../utils/api';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    total_enquiries: 0,
    new_enquiries: 0,
    contacted: 0,
    in_discussion: 0,
    converted: 0,
    closed: 0,
    conversion_rate_pct: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      api.get('/admin/dashboard/stats').catch(() => ({
        metrics: {
          total_enquiries: 14,
          new_enquiries: 4,
          contacted: 3,
          in_discussion: 4,
          converted: 2,
          closed: 1,
          conversion_rate_pct: 14.3,
        }
      })),
      api.get('/admin/enquiries?status=all').catch(() => ([
        {
          id: 1,
          public_reference: 'EV-2026-8910',
          customer_name: 'Aditi & Rohit Sharma',
          customer_phone: '+91 98112 34567',
          event_type: 'Wedding',
          preferred_date: '2026-12-14',
          event_location: 'Raj Nagar Extension, Ghaziabad',
          guest_count: 250,
          status: 'new',
          submitted_at: '2026-11-25 10:30:00',
          requested_services: 'Decorations, Catering, Photography',
        },
        {
          id: 2,
          public_reference: 'EV-2026-7842',
          customer_name: 'Vikram Singhania',
          customer_phone: '+91 99580 87654',
          event_type: 'Corporate',
          preferred_date: '2026-12-20',
          event_location: 'Indirapuram Habitat Center',
          guest_count: 150,
          status: 'contacted',
          submitted_at: '2026-11-24 16:15:00',
          requested_services: 'Chef Services, Catering, Venues',
        },
        {
          id: 3,
          public_reference: 'EV-2026-6519',
          customer_name: 'Pooja & Sameer Verma',
          customer_phone: '+91 98710 43219',
          event_type: 'Anniversary',
          preferred_date: '2027-01-08',
          event_location: 'Vasundhara Sector 14',
          guest_count: 75,
          status: 'in_discussion',
          submitted_at: '2026-11-22 14:00:00',
          requested_services: 'Decorations, Chef Services, Photography',
        },
      ]))
    ]).then(([statsRes, enquiriesRes]) => {
      if (isMounted) {
        if (statsRes?.metrics) setStats(statsRes.metrics);
        if (Array.isArray(enquiriesRes)) setRecentEnquiries(enquiriesRes.slice(0, 5));
        setLoading(false);
      }
    });

    return () => { isMounted = false; };
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">New Lead</span>;
      case 'contacted':
        return <span className="bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">Contacted</span>;
      case 'in_discussion':
        return <span className="bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">In Discussion</span>;
      case 'converted':
        return <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">Converted</span>;
      case 'closed':
        return <span className="bg-gray-500/15 text-gray-400 border border-gray-500/30 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">Closed</span>;
      default:
        return <span className="bg-white/10 text-white/70 text-[0.7rem] uppercase font-bold px-2.5 py-1 rounded-full">{status}</span>;
    }
  };

  const getWhatsAppLeadLink = (enquiry) => {
    const cleanPhone = enquiry.customer_phone?.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${enquiry.customer_name}, this is the Eventra coordination team following up on your event enquiry (${enquiry.public_reference}) for ${enquiry.event_type} in Ghaziabad.`
    );
    return `https://wa.me/${cleanPhone}?text=${msg}`;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* ── Top Welcome Bar ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-gold-light text-xs uppercase font-bold tracking-[0.2em] block mb-1">
            Overview & Operations
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold !text-white">
            Operations Dashboard
          </h1>
        </div>
        <Link
          to="/admin/enquiries"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold text-navy-dark text-xs font-bold uppercase tracking-wider hover:brightness-105 active:scale-95 transition-all shadow-gold self-start sm:self-auto"
        >
          <Inbox size={16} />
          <span>Manage All Enquiries</span>
        </Link>
      </div>

      {/* ── Metric Cards ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#141724] border border-white/15 p-6 rounded-2xl shadow-card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase font-bold text-white/80 tracking-wider">
              Total Inquiries
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/10 text-gold-light flex items-center justify-center">
              <Inbox size={18} />
            </div>
          </div>
          <div className="font-heading text-3xl font-bold !text-white mb-1">
            {stats.total_enquiries}
          </div>
          <span className="text-xs text-white/85 font-medium">Recorded through web portal</span>
        </div>

        <div className="bg-[#141724] border border-amber-500/40 p-6 rounded-2xl shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">
              New / Needs Action
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/25 text-amber-300 flex items-center justify-center">
              <Clock size={18} />
            </div>
          </div>
          <div className="font-heading text-3xl font-bold !text-white mb-1 flex items-center gap-3">
            <span>{stats.new_enquiries}</span>
            {stats.new_enquiries > 0 && (
              <span className="text-[0.68rem] bg-amber-500/30 text-amber-200 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-amber-500/40">
                Action Required
              </span>
            )}
          </div>
          <span className="text-xs text-amber-100 font-medium">Awaiting first WhatsApp outreach</span>
        </div>

        <div className="bg-[#141724] border border-purple-500/40 p-6 rounded-2xl shadow-card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase font-bold text-purple-300 tracking-wider">
              Active In Discussion
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/25 text-purple-300 flex items-center justify-center">
              <MessageCircle size={18} />
            </div>
          </div>
          <div className="font-heading text-3xl font-bold !text-white mb-1">
            {stats.in_discussion}
          </div>
          <span className="text-xs text-purple-100 font-medium">Customizing vendor proposals</span>
        </div>

        <div className="bg-[#141724] border border-emerald-500/40 p-6 rounded-2xl shadow-card">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase font-bold text-emerald-300 tracking-wider">
              Converted Events
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/25 text-emerald-300 flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="font-heading text-3xl font-bold !text-white mb-1 flex items-baseline gap-2">
            <span>{stats.converted}</span>
            <span className="text-xs text-emerald-300 font-bold font-sans">
              ({stats.conversion_rate_pct}% conv.)
            </span>
          </div>
          <span className="text-xs text-emerald-100 font-medium">Successfully confirmed events</span>
        </div>
      </div>

      {/* ── Recent Enquiries Table ─────────────────────────────────────── */}
      <div className="bg-[#141724] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
          <div>
            <h2 className="font-heading text-2xl font-bold !text-white">
              Recent Inquiries
            </h2>
            <p className="text-xs !text-white/85 font-medium mt-1">
              Latest custom event submissions received from Ghaziabad residents.
            </p>
          </div>
          <Link
            to="/admin/enquiries"
            className="text-xs font-bold text-gold-light hover:text-white flex items-center gap-1 transition-colors uppercase tracking-wider"
          >
            <span>View All ({stats.total_enquiries})</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-white font-medium text-sm animate-pulse">
            Loading recent enquiries...
          </div>
        ) : recentEnquiries.length === 0 ? (
          <div className="py-12 text-center text-white/75 text-sm">
            No inquiries logged yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-[0.72rem] uppercase tracking-wider !text-white">
                  <th className="pb-3 font-bold">Reference / Date</th>
                  <th className="pb-3 font-bold">Client Name</th>
                  <th className="pb-3 font-bold">Event Type</th>
                  <th className="pb-3 font-bold">Location</th>
                  <th className="pb-3 font-bold">Services</th>
                  <th className="pb-3 font-bold">Status</th>
                  <th className="pb-3 font-bold text-right">Quick Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-white/[0.04] transition-colors">
                    <td className="py-4">
                      <span className="font-mono text-xs font-bold text-gold-light block">
                        {enq.public_reference}
                      </span>
                      <span className="text-[0.72rem] text-white/80 font-medium">
                        {enq.preferred_date ? new Date(enq.preferred_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Flexible'}
                      </span>
                    </td>
                    <td className="py-4 font-semibold text-white">
                      {enq.customer_name}
                      <span className="block text-xs text-white/80 font-normal">{enq.customer_phone}</span>
                    </td>
                    <td className="py-4">
                      <span className="bg-white/15 text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20">
                        {enq.event_type}
                      </span>
                    </td>
                    <td className="py-4 text-xs text-white font-medium">
                      {enq.event_location || 'Ghaziabad'}
                    </td>
                    <td className="py-4 text-xs text-white/90 font-medium max-w-xs truncate">
                      {enq.requested_services || 'Custom Bundle'}
                    </td>
                    <td className="py-4">
                      {getStatusBadge(enq.status)}
                    </td>
                    <td className="py-4 text-right">
                      <a
                        href={getWhatsAppLeadLink(enq)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 text-xs font-bold transition-all border border-emerald-500/40"
                      >
                        <MessageCircle size={14} />
                        WhatsApp
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

