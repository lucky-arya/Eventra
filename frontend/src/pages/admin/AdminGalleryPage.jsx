/**
 * EVENTRA — Admin Gallery CMS Page
 * 
 * Manage photo albums, categories, event dates, media uploads, and public visibility.
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Image as ImageIcon, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Search, 
  Filter, 
  Calendar, 
  Eye, 
  Camera, 
  FolderPlus, 
  AlertCircle,
  UploadCloud,
  Loader2
} from 'lucide-react';
import { api } from '../../utils/api';

const resolveMediaUrl = (path) => {
  if (!path) return '/images/photo-1519741497674-611481863552.webp';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `/${path.replace(/^\//, '')}`;
};

export default function AdminGalleryPage() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingAlbum, setEditingAlbum] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);

  // Media file upload states
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Decorations',
    description: '',
    event_date: '',
    status: 'published',
  });

  const fetchAlbums = () => {
    setLoading(true);
    api.get('/admin/gallery/albums')
      .then((data) => {
        if (Array.isArray(data)) setAlbums(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  const openCreateModal = () => {
    setEditingAlbum(null);
    setSelectedFile(null);
    setFilePreview(null);
    setUploadStatus(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Decorations',
      description: '',
      event_date: new Date().toISOString().split('T')[0],
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (album) => {
    setEditingAlbum(album);
    setSelectedFile(null);
    setFilePreview(album.cover_image ? resolveMediaUrl(album.cover_image) : null);
    setUploadStatus(null);
    setFormData({
      title: album.title,
      slug: album.slug,
      category: album.category || 'Decorations',
      description: album.description || '',
      event_date: album.event_date || '',
      status: album.status || 'published',
    });
    setIsModalOpen(true);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
    if (!allowed.includes(file.type)) {
      setFeedbackMessage({ type: 'error', text: 'Unsupported format. Please select JPG, PNG, WebP or MP4.' });
      return;
    }

    if (file.size > 5 * 1024 * 1024 && !file.type.startsWith('video/')) {
      setFeedbackMessage({ type: 'error', text: 'Image file size exceeds 5 MB limit.' });
      return;
    }

    setSelectedFile(file);
    setFilePreview(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setUploadStatus(null);

    try {
      let coverMediaId = editingAlbum?.cover_media_id || null;

      // Upload file to server first if new file is selected
      if (selectedFile) {
        setUploadStatus('Uploading media file to server...');
        const fileData = new FormData();
        fileData.append('file', selectedFile);
        fileData.append('alt_text', formData.title);
        if (editingAlbum?.id) {
          fileData.append('album_id', editingAlbum.id);
          fileData.append('is_cover', '1');
        }

        const uploadRes = await api.post('/admin/media/upload', fileData);
        if (uploadRes?.id) {
          coverMediaId = uploadRes.id;
        }
      }

      setUploadStatus('Saving album details...');
      const payload = {
        ...formData,
        cover_media_id: coverMediaId,
      };

      if (editingAlbum) {
        await api.patch(`/admin/gallery/albums/${editingAlbum.id}`, payload);
        setFeedbackMessage({ type: 'success', text: `Album "${formData.title}" updated successfully.` });
      } else {
        await api.post('/admin/gallery/albums', payload);
        setFeedbackMessage({ type: 'success', text: `Album "${formData.title}" created successfully.` });
      }
      setIsModalOpen(false);
      fetchAlbums();
    } catch (err) {
      setFeedbackMessage({ type: 'error', text: err?.message || 'Failed to save album.' });
    } finally {
      setSaveLoading(false);
      setUploadStatus(null);
      setTimeout(() => setFeedbackMessage(null), 4000);
    }
  };

  const toggleStatus = async (album) => {
    const nextStatus = album.status === 'published' ? 'draft' : 'published';
    try {
      await api.patch(`/admin/gallery/albums/${album.id}`, { status: nextStatus });
      setAlbums(albums.map(a => a.id === album.id ? { ...a, status: nextStatus } : a));
      setFeedbackMessage({ type: 'success', text: `Album updated to ${nextStatus}.` });
      setTimeout(() => setFeedbackMessage(null), 3000);
    } catch (err) {
      alert('Error updating status');
    }
  };

  const filteredAlbums = albums.filter(a => {
    const matchCat = categoryFilter === 'all' || a.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        a.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold text-xs uppercase tracking-[0.2em] font-semibold">CMS & Media</span>
            <span className="text-white/40">•</span>
            <span className="text-white text-xs font-medium">Eventra Gallery Albums</span>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight !text-white flex items-center gap-3">
            Gallery & Media CMS
            <span className="text-sm font-sans font-semibold px-3 py-1 bg-white/10 rounded-full text-white border border-white/10">
              {albums.length} Albums
            </span>
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide transition-all shadow-gold hover:scale-[1.02]"
        >
          <FolderPlus size={18} />
          Create New Album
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
      <div className="bg-[#141724] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 !text-white" />
          <input
            type="text"
            placeholder="Search album title, theme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl pl-10 pr-4 py-2.5 text-sm !text-white placeholder-white/60 focus:outline-none focus:border-gold/50"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter size={16} className="!text-white mr-1 hidden sm:block" />
          {['all', 'decorations', 'chef services', 'photography', 'venues', 'catering'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-gold text-navy-dark shadow-sm'
                  : 'bg-white/10 !text-white font-medium hover:bg-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Albums Grid ────────────────────────────────────────────────── */}
      {loading ? (
        <div className="py-20 text-center !text-white animate-pulse font-semibold">
          Loading gallery albums...
        </div>
      ) : filteredAlbums.length === 0 ? (
        <div className="py-16 text-center bg-[#141724] rounded-2xl border border-white/10 p-8">
          <ImageIcon size={40} className="mx-auto text-white/40 mb-3" />
          <h3 className="text-lg font-bold !text-white mb-1">No albums found</h3>
          <p className="text-sm !text-white/85 font-medium max-w-md mx-auto">
            Try selecting another category or create a new showcase album.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlbums.map((album) => {
            const coverSrc = resolveMediaUrl(album.cover_image);

            return (
              <div 
                key={album.id} 
                className="bg-[#141724] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-gold/30 transition-all group"
              >
                {/* Album Cover Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-dark">
                  <img
                    src={coverSrc}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141724] via-transparent to-black/30" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-gold-light border border-white/10">
                      {album.category}
                    </span>
                    <button
                      onClick={() => toggleStatus(album)}
                      className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border backdrop-blur-md transition-all ${
                        album.status === 'published'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                      }`}
                    >
                      {album.status === 'published' ? '● Published' : '○ Draft'}
                    </button>
                  </div>

                  {/* Photo Count Pill */}
                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md border border-white/15 rounded-full px-2.5 py-1 text-[0.7rem] font-bold text-white flex items-center gap-1.5">
                    <Camera size={13} className="text-gold" />
                    <span>{album.photo_count || 12} Photos</span>
                  </div>
                </div>

                {/* Album Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold !text-white mb-1.5 group-hover:text-gold-light transition-colors line-clamp-1">
                      {album.title}
                    </h3>
                    <p className="text-xs !text-white line-clamp-2 leading-relaxed mb-4 font-normal">
                      {album.description || 'Curated event photo collection capturing signature moments and ambiance.'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs !text-white font-medium">
                      <Calendar size={13} className="text-gold" />
                      <span>{album.event_date || 'Ghaziabad, UP'}</span>
                    </div>

                    <button
                      onClick={() => openEditModal(album)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-dark !text-white text-xs font-semibold transition-all"
                    >
                      <Edit size={13} /> Edit Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Create / Edit Album Modal ───────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#141724] border border-white/20 rounded-3xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl my-8">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold !text-white">
                  {editingAlbum ? 'Edit Gallery Album' : 'Create Gallery Album'}
                </h2>
                <p className="text-xs !text-white/85 font-medium mt-1">
                  Upload metadata and assign category for public showcase display.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-white/70 hover:!text-white hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                  Album Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Regal Heritage Palace Wedding"
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm !text-white font-medium placeholder-white/50 focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                    Service Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
                  >
                    <option value="Decorations">Decorations</option>
                    <option value="Chef Services">Chef Services</option>
                    <option value="Photography">Photography</option>
                    <option value="Venues">Venues</option>
                    <option value="Catering">Catering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={formData.event_date}
                    onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl px-4 py-2.5 text-sm !text-white font-medium focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                  Album Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the aesthetic, theme, mandap decor, or gourmet highlights..."
                  className="w-full bg-[#1A1E2E] border border-white/20 rounded-xl p-3.5 text-sm !text-white font-medium placeholder-white/50 focus:outline-none focus:border-gold"
                />
              </div>

              {/* Cover Photo / Showcase Media Upload */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2 flex items-center justify-between">
                  <span>Cover Photo / Showcase Media</span>
                  <span className="text-[0.65rem] text-gold font-semibold uppercase tracking-wider">
                    JPG, PNG, WebP (Max 5 MB)
                  </span>
                </label>

                {filePreview ? (
                  <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-[#1A1E2E] group">
                    <div className="aspect-[16/9] w-full max-h-52 overflow-hidden flex items-center justify-center bg-black/40">
                      <img
                        src={filePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-1.5 bg-gold text-navy-dark rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md hover:bg-gold-light transition-all"
                      >
                        <Camera size={14} /> Change Image
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="px-3.5 py-1.5 bg-rose-500/80 hover:bg-rose-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                    {selectedFile && (
                      <div className="p-2.5 bg-[#141724]/90 border-t border-white/10 flex items-center justify-between text-xs !text-white">
                        <span className="truncate max-w-[280px] font-medium">{selectedFile.name}</span>
                        <span className="text-white/60 font-mono text-[0.7rem]">
                          {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-white/20 hover:border-gold/60 bg-[#1A1E2E]/60 hover:bg-[#1A1E2E] rounded-2xl p-6 text-center cursor-pointer transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <UploadCloud size={24} />
                    </div>
                    <p className="text-sm font-bold !text-white mb-1">
                      Click to select photo or drag & drop
                    </p>
                    <p className="text-xs !text-white/70">
                      Saved directly to server storage with automatic thumbnail generation
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,video/mp4"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider !text-white mb-2">
                  Visibility Status
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-sm !text-white font-medium">
                    <input
                      type="radio"
                      name="album_status"
                      value="published"
                      checked={formData.status === 'published'}
                      onChange={() => setFormData({ ...formData, status: 'published' })}
                      className="accent-gold"
                    />
                    Published (Visible in Gallery)
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm !text-white font-medium">
                    <input
                      type="radio"
                      name="album_status"
                      value="draft"
                      checked={formData.status === 'draft'}
                      onChange={() => setFormData({ ...formData, status: 'draft' })}
                      className="accent-gold"
                    />
                    Draft (Hidden)
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold !text-white hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm tracking-wide shadow-gold transition-all flex items-center gap-2"
                >
                  {saveLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{uploadStatus || 'Saving...'}</span>
                    </>
                  ) : (
                    <span>Save Album</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
