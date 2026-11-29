/**
 * EVENTRA — Admin Service Categories CMS Page
 * 
 * Manage the 5 approved service categories, editorial descriptions, display order,
 * and public visibility.
 */

import { useState, useEffect } from 'react';
import { 
  Layers, 
  Edit, 
  Check, 
  AlertCircle, 
  ExternalLink, 
  Sparkles, 
  X,
  Eye,
  Hash
} from 'lucide-react';
import { api } from '../../utils/api';

export default function AdminServicesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ short_description: '', display_order: 1, status: 'published' });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchCategories = () => {
    setLoading(true);
    api.get('/admin/categories')
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setFormData({
      short_description: cat.short_description || '',
      display_order: cat.display_order || 1,
      status: cat.status || 'published',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editingCategory) return;
    setSaving(true);

    try {
      await api.patch(`/admin/categories/${editingCategory.id}`, formData);
      setToast({ type: 'success', text: `Category "${editingCategory.name}" updated successfully!` });
      setEditingCategory(null);
      fetchCategories();
    } catch (err) {
      setToast({ type: 'error', text: err?.message || 'Failed to update category.' });
    } finally {
      setSaving(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">CMS & Services</span>
            <span className="text-white/40">•</span>
            <span className="!text-white text-xs font-medium">Category Catalog</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Service Categories
            <span className="text-sm font-sans font-semibold px-3 py-1 bg-white/10 rounded-full !text-white border border-white/10">
              5 Core Categories
            </span>
          </h1>
        </div>

        <a
          href="/services"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-gold text-white text-xs font-semibold tracking-wide transition-all"
        >
          <Eye size={15} />
          <span>Preview Public Services Page</span>
        </a>
      </div>

      {/* ── Toast Feedback ─────────────────────────────────────────────── */}
      {toast && (
        <div className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
          toast.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
        }`}>
          {toast.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
          <span>{toast.text}</span>
        </div>
      )}

      {/* ── Categories Grid ────────────────────────────────────────────── */}
      {loading ? (
        <div className="py-20 text-center !text-white animate-pulse font-semibold">
          Loading service categories...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#141724] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-gold/30 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-gold px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10">
                    Order #{cat.display_order}
                  </span>
                  <span className={`text-[0.7rem] px-2.5 py-0.5 rounded-full font-semibold border ${
                    cat.status === 'published'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {cat.status === 'published' ? '● Published' : '○ Draft'}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold !text-white mb-2 group-hover:text-gold-light transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs !text-white leading-relaxed mb-6 font-normal">
                  {cat.short_description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs !text-white font-medium">
                  {cat.services_count || 4} Offerings
                </span>

                <button
                  onClick={() => openEditModal(cat)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-dark !text-white text-xs font-semibold transition-all cursor-pointer"
                >
                  <Edit size={13} /> Edit Description
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Edit Modal ─────────────────────────────────────────────────── */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141724] border border-white/20 rounded-3xl w-full max-w-lg shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="font-heading text-xl font-bold !text-white">
                  Edit Category: {editingCategory.name}
                </h3>
                <p className="text-xs !text-white/85 font-medium mt-0.5">
                  Update public tagline and display order.
                </p>
              </div>
              <button
                onClick={() => setEditingCategory(null)}
                className="text-white/70 hover:!text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                  Editorial Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3 text-xs !text-white font-medium focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-xs !text-white font-medium focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-xs !text-white font-medium focus:outline-none focus:border-gold"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold !text-white hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy-dark text-xs font-bold transition-all shadow-gold"
                >
                  {saving ? 'Updating...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
