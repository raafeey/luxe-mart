import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Plus, Trash2, Edit3, X, ChevronRight } from 'lucide-react'
import { getAdminCategories, createCategory, updateCategory, deleteCategory } from '@/api/admin'
import Button from '@/components/ui/Button'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', pid: '0', icon: '', url: '', sort: '0', status: 1 })
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchCategories() }, [])

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await getAdminCategories()
      setCategories(res.data || [])
    } catch { toast.error('Failed to load categories') }
    finally { setLoading(false) }
  }

  const openCreate = (parentId = 0) => {
    setEditing(null)
    setForm({ name: '', pid: String(parentId), icon: '', url: '', sort: '0', status: 1 })
    setShowForm(true)
  }

  const openEdit = (cat) => {
    setEditing(cat)
    setForm({
      name: cat.name, pid: String(cat.pid || 0), icon: cat.icon || '',
      url: cat.url || '', sort: String(cat.sort || 0), status: cat.status ?? 1,
    })
    setShowForm(true)
  }

  const handleSave = async () => {
    if (!form.name) { toast.error('Name required'); return }
    setSaving(true)
    try {
      const payload = { ...form, pid: parseInt(form.pid), sort: parseInt(form.sort), status: parseInt(form.status) }
      if (editing) {
        await updateCategory(editing.id, payload)
        toast.success('Updated')
      } else {
        await createCategory(payload)
        toast.success('Created')
      }
      setShowForm(false)
      fetchCategories()
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this category? Products will be uncategorized.')) return
    try { await deleteCategory(id); toast.success('Deleted'); fetchCategories() }
    catch { toast.error('Delete failed') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">Categories</h1>
          <p className="text-ink-500 mt-1">Organize products into categories</p>
        </div>
        <Button onClick={() => openCreate(0)}><Plus className="h-4 w-4" /> Add Category</Button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-ink-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-ink-500">Loading...</div>
        ) : (
          <div className="divide-y divide-ink-100">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{cat.icon || '📁'}</span>
                    <div>
                      <p className="font-semibold text-ink-900">{cat.name}</p>
                      <p className="text-xs text-ink-500">Sort: {cat.sort}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" onClick={() => openCreate(cat.id)}><Plus className="h-3 w-3" /> Sub</Button>
                    <button onClick={() => openEdit(cat)} className="p-2 rounded-xl hover:bg-ink-100 text-ink-500 hover:text-brand-600"><Edit3 className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(cat.id)} className="p-2 rounded-xl hover:bg-rose-50 text-ink-500 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
                {/* Subcategories */}
                {cat.children?.length > 0 && (
                  <div className="mt-2 ml-10 space-y-1">
                    {cat.children.map(sub => (
                      <div key={sub.id} className="flex items-center justify-between py-2 pl-4 border-l-2 border-brand-200">
                        <div className="flex items-center gap-2">
                          <ChevronRight className="h-3 w-3 text-ink-400" />
                          <span className="text-sm text-ink-700">{sub.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={() => openEdit(sub)} className="p-1.5 rounded-lg hover:bg-ink-100 text-ink-400 hover:text-brand-600"><Edit3 className="h-3.5 w-3.5" /></button>
                          <button onClick={() => handleDelete(sub.id)} className="p-1.5 rounded-lg hover:bg-rose-50 text-ink-400 hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md m-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{editing ? 'Edit' : 'New'} Category</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl hover:bg-ink-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Parent</label>
                <select value={form.pid} onChange={e => setForm(f => ({ ...f, pid: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white">
                  <option value="0">None (Root)</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Icon (emoji)</label>
                  <input value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Sort</label>
                  <input type="number" value={form.sort} onChange={e => setForm(f => ({ ...f, sort: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">URL</label>
                <input value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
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
