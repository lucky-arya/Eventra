/**
 * EVENTRA — Admin Provider Management & Approval Workflow Page
 * 
 * Review incoming provider registrations, evaluate service offerings, and manage approval status
 * (Pending Review → Approved / Request Changes / Rejected) per docs/USER_JOURNEYS.md.
 */

import { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Phone, 
  Mail, 
  ExternalLink, 
  MessageSquare, 
  Building, 
  Check, 
  X,
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { api } from '../../utils/api';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [actionModal, setActionModal] = useState({ open: false, type: '', provider: null });
  const [reviewNotes, setReviewNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchProviders = () => {
    setLoading(true);
    const query = new URLSearchParams();
    if (statusFilter !== 'all') query.set('status', statusFilter);
    if (searchQuery.trim()) query.set('search', searchQuery.trim());

    api.get(`/admin/providers?${query.toString()}`)
      .then((data) => {
        if (Array.isArray(data)) setProviders(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProviders();
  }, [statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProviders();
  };

  const handleOpenAction = (provider, type) => {
    setActionModal({ open: true, type, provider });
    setReviewNotes(
      type === 'approved' 
        ? 'Verified business credentials and high-quality portfolio. Approved for public listings.' 
        : type === 'changes_requested'
        ? 'Please provide high-resolution images (minimum 1920x1080) for your portfolio gallery.'
        : 'Does not currently meet Eventra luxury hospitality standards in Ghaziabad.'
    );
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!actionModal.provider) return;
    setSubmitting(true);

    try {
      await api.patch(`/admin/providers/${actionModal.provider.id}/status`, {
        status: actionModal.type,
        review_notes: reviewNotes,
      });

      setToast({
        type: 'success',
        text: `Provider "${actionModal.provider.business_name || actionModal.provider.name}" updated to ${actionModal.type}.`
      });

      setActionModal({ open: false, type: '', provider: null });
      fetchProviders();
    } catch (err) {
      setToast({ type: 'error', text: err?.message || 'Failed to update provider status.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  const filteredProviders = providers.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (p.business_name && p.business_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                        p.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5"><CheckCircle size={13} /> Approved Partner</span>;
      case 'pending':
        return <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5"><Clock size={13} /> Pending Review</span>;
      case 'changes_requested':
        return <span className="bg-blue-500/10 text-blue-400 border border-blue-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5"><AlertTriangle size={13} /> Changes Requested</span>;
      case 'rejected':
        return <span className="bg-rose-500/10 text-rose-400 border border-rose-500/30 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5"><XCircle size={13} /> Rejected</span>;
      default:
        return <span className="bg-white/10 text-white/60 px-2.5 py-0.5 rounded-full text-xs font-semibold">{status}</span>;
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">Vendor Operations</span>
            <span className="text-white/40">•</span>
            <span className="text-white text-xs font-medium">Vendor Verification</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Provider Review Pipeline
            <span className="text-sm font-sans font-semibold px-3 py-1 bg-white/10 rounded-full !text-white border border-white/10">
              {providers.length} Partners
            </span>
          </h1>
        </div>
      </div>

      {/* ── Toast Feedback ─────────────────────────────────────────────── */}
      {toast && (
        <div className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
          toast.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          {toast.type === 'success' ? <Check size={18} /> : <AlertTriangle size={18} />}
          <span>{toast.text}</span>
        </div>
      )}

      {/* ── Filter Bar ─────────────────────────────────────────────────── */}
      <div className="bg-[#141724] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <form onSubmit={handleSearch} className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white" />
          <input
            type="text"
            placeholder="Search provider, business, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/60 focus:outline-none focus:border-gold/50"
          />
        </form>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter size={16} className="text-white mr-1 hidden sm:block" />
          {[
            { id: 'all', label: 'All' },
            { id: 'pending', label: 'Pending Review' },
            { id: 'approved', label: 'Approved' },
            { id: 'changes_requested', label: 'Changes Requested' },
            { id: 'rejected', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'bg-gold text-navy-dark shadow-sm'
                  : 'bg-white/10 text-white font-medium hover:bg-white/20 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Provider Table / Cards ─────────────────────────────────────── */}
      {loading ? (
        <div className="py-20 text-center text-white animate-pulse font-semibold">
          Loading provider submissions...
        </div>
      ) : filteredProviders.length === 0 ? (
        <div className="py-16 text-center bg-[#141724] rounded-2xl border border-white/10 p-8">
          <Users size={40} className="mx-auto text-white/40 mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">No providers found</h3>
          <p className="text-sm text-white/85 font-medium max-w-md mx-auto">
            There are currently no provider submissions matching this filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProviders.map((provider) => (
            <div
              key={provider.id}
              className="bg-[#141724] border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-gold/30 transition-all"
            >
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-heading text-xl font-bold !text-white">
                    {provider.business_name || provider.name}
                  </h3>
                  {getStatusBadge(provider.status)}
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white font-medium">
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-gold" />
                    <strong>Contact:</strong> {provider.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail size={14} className="text-gold" />
                    {provider.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone size={14} className="text-gold" />
                    {provider.phone}
                  </span>
                  <span className="flex items-center gap-1.5 text-white/85">
                    <Clock size={14} />
                    Registered: {provider.created_at?.split(' ')[0]}
                  </span>
                </div>

                <p className="text-xs text-white leading-relaxed max-w-3xl font-normal">
                  {provider.bio || 'Verified hospitality and event service provider operating in the Ghaziabad NCR region.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
                <a
                  href={buildWhatsAppUrl(provider.phone, `Hello ${provider.name}, this is Eventra staff regarding your partner application.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <MessageSquare size={14} /> WhatsApp
                </a>

                {provider.status !== 'approved' && (
                  <button
                    onClick={() => handleOpenAction(provider, 'approved')}
                    className="px-3.5 py-2 rounded-xl bg-gold hover:bg-gold-light text-navy-dark text-xs font-bold transition-all shadow-gold"
                  >
                    ✓ Approve
                  </button>
                )}

                {provider.status !== 'changes_requested' && (
                  <button
                    onClick={() => handleOpenAction(provider, 'changes_requested')}
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
                  >
                    Request Changes
                  </button>
                )}

                {provider.status !== 'rejected' && (
                  <button
                    onClick={() => handleOpenAction(provider, 'rejected')}
                    className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold transition-all"
                  >
                    Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Review Action Modal ─────────────────────────────────────────── */}
      {actionModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141724] border border-white/20 rounded-3xl w-full max-w-lg shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-heading text-xl font-bold !text-white capitalize">
                Confirm Status: {actionModal.type?.replace('_', ' ')}
              </h3>
              <button
                onClick={() => setActionModal({ open: false, type: '', provider: null })}
                className="text-white/70 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-xs text-white font-medium">
              Updating partner status for{' '}
              <strong className="text-white">{actionModal.provider?.business_name || actionModal.provider?.name}</strong>.
              Add an optional internal review feedback note:
            </p>

            <textarea
              rows={4}
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="Enter review decision notes..."
              className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3.5 text-xs text-white font-medium placeholder-white/50 focus:outline-none focus:border-gold"
            />

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setActionModal({ open: false, type: '', provider: null })}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStatus}
                disabled={submitting}
                className="px-5 py-2 rounded-xl bg-gold hover:bg-gold-light text-navy-dark text-xs font-bold transition-all shadow-gold"
              >
                {submitting ? 'Updating...' : 'Confirm Status Update'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
