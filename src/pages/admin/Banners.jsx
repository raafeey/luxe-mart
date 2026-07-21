import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Plus, Trash2, Edit3, X, Image as ImageIcon } from 'lucide-react'
import { getAdminBanners, createBanner, updateBanner, deleteBanner } from '@/api/admin'
import Button from '@/components/ui/Button'

export default function AdminBanners() {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ pic: '', url: '', title: '', type: '0', sort: '0', status: 1 })
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchBanners() }, [])

  const fetchBanners = async () => {
    setLoading(true)
    try {
      const res = await getAdminBanners()
      setBanners(res.data?.list || [])
    } catch { toast.error('Failed to load banners') }
    finally { setLoading(false) }
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ pic: '', url: '', title: '', type: '0', sort: '0', status: 1 })
    setShowForm(true)
  }

  const openEdit = (b) => {
    setEditing(b)
    setForm({
      pic: b.pic || '', url: b.url || '', title: b.title || '',
      type: String(b.type ?? 0), sort: String(b.sort ?? 0), status: b.status ?? 1,
    })
    setShowForm(true)
  }

  const handleSave = async () => {
    if (!form.pic) { toast.error('Image URL required'); return }
    setSaving(true)
    try {
      const payload = { ...form, type: parseInt(form.type), sort: parseInt(form.sort), status: parseInt(form.status) }
      if (editing) { await updateBanner(editing.id, payload); toast.success('Updated') }
      else { await createBanner(payload); toast.success('Created') }
      setShowForm(false)
      fetchBanners()
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete banner?')) return
    try { await deleteBanner(id); toast.success('Deleted'); fetchBanners() }
    catch { toast.error('Delete failed') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">Banners</h1>
          <p className="text-ink-500 mt-1">Homepage hero & promotional banners</p>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4" /> Add Banner</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? <div className="col-span-full p-8 text-center text-ink-500">Loading...</div> : banners.length === 0 ? (
          <div className="col-span-full p-8 text-center text-ink-500">No banners yet. Add one!</div>
        ) : banners.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="bg-white rounded-3xl shadow-sm border border-ink-100 overflow-hidden group"
          >
            <div className="aspect-[2/1] bg-ink-100 relative">
              {b.pic ? (
                <img src={b.pic} alt={b.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center"><ImageIcon className="h-8 w-8 text-ink-300" /></div>
              )}
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                <button onClick={() => openEdit(b)} className="p-2 rounded-xl bg-white/90 hover:bg-white shadow text-ink-700"><Edit3 className="h-3.5 w-3.5" /></button>
                <button onClick={() => handleDelete(b.id)} className="p-2 rounded-xl bg-white/90 hover:bg-rose-50 shadow text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="p-4">
              <p className="font-semibold text-ink-900 truncate">{b.title || 'Untitled'}</p>
              <p className="text-xs text-ink-500 mt-1">Type: {b.type === 1 ? 'Promo' : b.type === 2 ? 'Roll' : 'Hero'} · Sort: {b.sort}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md m-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{editing ? 'Edit' : 'New'} Banner</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl hover:bg-ink-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Image URL *</label>
                <input value={form.pic} onChange={e => setForm(f => ({ ...f, pic: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Title</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Link URL</label>
                <input value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Type</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white">
                    <option value="0">Hero (main slider)</option>
                    <option value="1">Promo card</option>
                    <option value="2">Roll</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Sort Order</label>
                  <input type="number" value={form.sort} onChange={e => setForm(f => ({ ...f, sort: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-ink-100">
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleSave} loading={saving}>{editing ? 'Update' : 'Create'}</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
