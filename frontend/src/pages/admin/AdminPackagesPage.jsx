/**
 * EVENTRA — Admin Packages CMS Page
 * 
 * Manage curated packages, pricing, inclusions, guest tiers, and visibility statuses.
 */

import { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Sparkles, 
  Search, 
  Filter, 
  Eye, 
  Calendar, 
  Users, 
  Tag, 
  Save, 
  AlertCircle 
} from 'lucide-react';
import { api } from '../../utils/api';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPackage, setEditingPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    event_type: 'Wedding',
    description: '',
    price_label: '',
    price_amount: '',
    guest_min: 50,
    guest_max: 200,
    status: 'published',
    inclusions: ['Grand Floral Stage', 'Full Cinematic Coverage', 'Multi-Cuisine Buffet'],
    addons: ['Drone Cinematography', 'Live Mocktail Counter'],
  });

  const [newInclusion, setNewInclusion] = useState('');
  const [newAddon, setNewAddon] = useState('');

  const fetchPackages = () => {
    setLoading(true);
    api.get('/admin/packages')
      .then((data) => {
        if (Array.isArray(data)) setPackages(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const openCreateModal = () => {
    setEditingPackage(null);
    setFormData({
      name: '',
      slug: '',
      event_type: 'Wedding',
      description: '',
      price_label: '₹ 1,20,000* onwards',
      price_amount: 120000,
      guest_min: 50,
      guest_max: 200,
      status: 'published',
      inclusions: ['Luxury Stage Decor', 'High-Definition Photography', 'Royal Welcome Drinks'],
      addons: ['LED Dance Floor', 'Live Saxophonist'],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (pkg) => {
    setEditingPackage(pkg);
    
    // Parse inclusions and addons
    let inc = [];
    let add = [];
    try {
      inc = typeof pkg.inclusions_json === 'string' ? JSON.parse(pkg.inclusions_json) : (pkg.inclusions_json || []);
    } catch {
      inc = ['Luxury Stage Decor'];
    }
    try {
      add = typeof pkg.addons_json === 'string' ? JSON.parse(pkg.addons_json) : (pkg.addons_json || []);
    } catch {
      add = ['LED Dance Floor'];
    }

    setFormData({
      name: pkg.name,
      slug: pkg.slug,
      event_type: pkg.event_type || 'Wedding',
      description: pkg.description || '',
      price_label: pkg.price_label || '',
      price_amount: pkg.price_amount || '',
      guest_min: pkg.guest_min || 50,
      guest_max: pkg.guest_max || 200,
      status: pkg.status || 'published',
      inclusions: inc,
      addons: add,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);

    try {
      if (editingPackage) {
        await api.patch(`/admin/packages/${editingPackage.id}`, formData);
        setFeedbackMessage({ type: 'success', text: `Package "${formData.name}" updated successfully.` });
      } else {
        await api.post('/admin/packages', formData);
        setFeedbackMessage({ type: 'success', text: `Package "${formData.name}" created successfully.` });
      }
      setIsModalOpen(false);
      fetchPackages();
    } catch (err) {
      setFeedbackMessage({ type: 'error', text: err?.message || 'Failed to save package.' });
    } finally {
      setSaveLoading(false);
      setTimeout(() => setFeedbackMessage(null), 4000);
    }
  };

  const toggleStatus = async (pkg) => {
    const nextStatus = pkg.status === 'published' ? 'draft' : 'published';
    try {
      await api.patch(`/admin/packages/${pkg.id}`, { status: nextStatus });
      setPackages(packages.map(p => p.id === pkg.id ? { ...p, status: nextStatus } : p));
      setFeedbackMessage({ type: 'success', text: `Package updated to ${nextStatus}.` });
      setTimeout(() => setFeedbackMessage(null), 3000);
    } catch (err) {
      alert('Error updating status');
    }
  };

  const addInclusionItem = () => {
    if (newInclusion.trim()) {
      setFormData({ ...formData, inclusions: [...formData.inclusions, newInclusion.trim()] });
      setNewInclusion('');
    }
  };

  const removeInclusionItem = (index) => {
    setFormData({
      ...formData,
      inclusions: formData.inclusions.filter((_, i) => i !== index),
    });
  };

  const addAddonItem = () => {
    if (newAddon.trim()) {
      setFormData({ ...formData, addons: [...formData.addons, newAddon.trim()] });
      setNewAddon('');
    }
  };

  const removeAddonItem = (index) => {
    setFormData({
      ...formData,
      addons: formData.addons.filter((_, i) => i !== index),
    });
  };

  const filteredPackages = packages.filter(p => {
    const matchType = filterType === 'all' || p.event_type.toLowerCase() === filterType.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">CMS & Catalog</span>
            <span className="text-white/30">•</span>
            <span className="text-white/60 text-xs">Eventra Packages</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Packages Management
            <span className="text-sm font-sans font-normal px-3 py-1 bg-white/10 rounded-full !text-white border border-white/10">
              {packages.length} Packages
            </span>
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold hover:scale-[1.02]"
        >
          <Plus size={18} />
          Create New Package
        </button>
      </div>

      {/* ── Toast Feedback ─────────────────────────────────────────────── */}
      {feedbackMessage && (
        <div className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
          feedbackMessage.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          {feedbackMessage.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
          <span>{feedbackMessage.text}</span>
        </div>
      )}

      {/* ── Filters & Search ────────────────────────────────────────────── */}
      <div className="bg-[#141724] border border-white/15 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-card">
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/80" />
          <input
            type="text"
            placeholder="Search package name, theme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1E2E] border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/60 focus:outline-none focus:border-gold"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter size={16} className="text-white/80 mr-1 hidden sm:block" />
          {['all', 'wedding', 'anniversary', 'birthday', 'corporate'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filterType === type
                  ? 'bg-gold text-navy-dark shadow-sm'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* ── Packages Grid ──────────────────────────────────────────────── */}
      {loading ? (
        <div className="py-20 text-center text-white animate-pulse font-medium">
          Loading catalog packages...
        </div>
      ) : filteredPackages.length === 0 ? (
        <div className="py-16 text-center bg-[#141724] rounded-2xl border border-white/15 p-8">
          <Package size={40} className="mx-auto text-white/40 mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">No packages found</h3>
          <p className="text-sm text-white/80 max-w-md mx-auto">
            Try adjusting your search query or filter to find what you need.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => {
            let inc = [];
            try {
              inc = typeof pkg.inclusions_json === 'string' ? JSON.parse(pkg.inclusions_json) : (pkg.inclusions_json || []);
            } catch {
              inc = [];
            }

            return (
              <div 
                key={pkg.id} 
                className="bg-[#141724] border border-white/15 rounded-2xl p-6 flex flex-col justify-between hover:border-gold/40 transition-all group shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-gold-light">
                      {pkg.event_type}
                    </span>
                    <button
                      onClick={() => toggleStatus(pkg)}
                      className={`text-xs px-2.5 py-0.5 rounded-full font-bold border transition-all ${
                        pkg.status === 'published'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                      }`}
                    >
                      {pkg.status === 'published' ? '● Published' : '○ Draft'}
                    </button>
                  </div>

                  <h3 className="font-heading text-xl font-bold !text-white mb-2 group-hover:text-gold-light transition-colors">
                    {pkg.name}
                  </h3>

                  <p className="text-xs !text-white line-clamp-2 leading-relaxed mb-4">
                    {pkg.description}
                  </p>

                  <div className="bg-[#1A1E2E] rounded-xl p-3.5 border border-white/10 mb-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="!text-white font-semibold">Pricing Label:</span>
                      <span className="price-text text-base text-gold-light">{pkg.price_label}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="!text-white font-semibold">Guest Capacity:</span>
                      <span className="!text-white font-bold">{pkg.guest_min} – {pkg.guest_max} Guests</span>
                    </div>
                  </div>

                  {inc.length > 0 && (
                    <div className="space-y-1.5 mb-6">
                      <span className="text-[0.68rem] uppercase font-bold tracking-wider text-gold-light block">
                        Included Highlights:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {inc.slice(0, 3).map((item, idx) => (
                          <span key={idx} className="text-[0.72rem] bg-white/10 text-white font-medium px-2 py-0.5 rounded-md border border-white/10">
                            ✓ {item}
                          </span>
                        ))}
                        {inc.length > 3 && (
                          <span className="text-[0.72rem] bg-white/10 text-gold font-bold px-2 py-0.5 rounded-md border border-gold/20">
                            +{inc.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={`/packages/${pkg.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-white hover:text-gold-light font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Eye size={14} /> Preview Live
                  </a>

                  <button
                    onClick={() => openEditModal(pkg)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-gold hover:text-navy-dark text-white text-xs font-bold transition-all border border-white/10"
                  >
                    <Edit size={14} /> Edit Package
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Create / Edit Modal ────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#141724] border border-white/20 rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl my-8">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold !text-white">
                  {editingPackage ? 'Edit Curated Package' : 'Create New Package'}
                </h2>
                <p className="text-xs !text-white font-medium mt-1">
                  Configure package details, price markers, and client inclusions.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl !text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Royal Wedding Celebration"
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm !text-white placeholder-white/50 focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                    Event Type
                  </label>
                  <select
                    value={formData.event_type}
                    onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm !text-white focus:outline-none focus:border-gold"
                  >
                    <option value="Wedding" className="bg-[#141724] text-white">Wedding</option>
                    <option value="Anniversary" className="bg-[#141724] text-white">Anniversary</option>
                    <option value="Birthday" className="bg-[#141724] text-white">Birthday</option>
                    <option value="Corporate" className="bg-[#141724] text-white">Corporate</option>
                    <option value="Festival" className="bg-[#141724] text-white">Festival & Social</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed editorial summary of the package ambiance and offerings..."
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Price Label
                  </label>
                  <input
                    type="text"
                    value={formData.price_label}
                    onChange={(e) => setFormData({ ...formData, price_label: e.target.value })}
                    placeholder="₹ 1,50,000* onwards"
                    className="price-text w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-base text-white placeholder-white/50 focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Min Guests
                  </label>
                  <input
                    type="number"
                    value={formData.guest_min}
                    onChange={(e) => setFormData({ ...formData, guest_min: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Max Guests
                  </label>
                  <input
                    type="number"
                    value={formData.guest_max}
                    onChange={(e) => setFormData({ ...formData, guest_max: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Included Services & Items
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newInclusion}
                    onChange={(e) => setNewInclusion(e.target.value)}
                    placeholder="Add an inclusion (e.g. 4-course banquet meal)..."
                    className="flex-1 bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:border-gold"
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInclusionItem(); } }}
                  />
                  <button
                    type="button"
                    onClick={addInclusionItem}
                    className="px-4 py-2 bg-white/20 hover:bg-gold hover:text-navy-dark text-white rounded-xl text-xs font-bold transition-all border border-white/10"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.inclusions.map((item, idx) => (
                    <span key={idx} className="bg-white/10 border border-white/20 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5 font-medium">
                      ✓ {item}
                      <button type="button" onClick={() => removeInclusionItem(idx)} className="text-white hover:text-rose-400">
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Visibility Status
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-white font-medium">
                    <input
                      type="radio"
                      name="status"
                      value="published"
                      checked={formData.status === 'published'}
                      onChange={() => setFormData({ ...formData, status: 'published' })}
                      className="accent-gold w-4 h-4"
                    />
                    Published (Visible on site)
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-white font-medium">
                    <input
                      type="radio"
                      name="status"
                      value="draft"
                      checked={formData.status === 'draft'}
                      onChange={() => setFormData({ ...formData, status: 'draft' })}
                      className="accent-gold w-4 h-4"
                    />
                    Draft (Internal review only)
                  </label>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide shadow-gold transition-all"
                >
                  {saveLoading ? 'Saving...' : 'Save Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
