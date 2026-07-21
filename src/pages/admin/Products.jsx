import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Plus, Search, Trash2, Edit3, Upload, X, Image as ImageIcon } from 'lucide-react'
import { getAdminProducts, createProduct, updateProduct, deleteProduct, uploadImage, getAdminCategories } from '@/api/admin'
import { prettyPrice } from '@/lib/format'
import Button from '@/components/ui/Button'

const INITIAL_FORM = {
  store_name: '', price: '', ot_price: '', discount: '0', stock: '999',
  cate_id: '0', image: '', images: '', slider_image: '',
  store_info: '', keyword: '', unit_name: 'pc', sort: '0',
  is_show: 1, is_hot: 0, is_new: 0, is_best: 0, is_benefit: 0,
  values: [],
}

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(INITIAL_FORM)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getAdminProducts({ page, limit: 20, search })
      setProducts(res.data?.list || [])
      setCount(res.data?.count || 0)
    } catch { toast.error('Failed to load products') }
    finally { setLoading(false) }
  }, [page, search])

  useEffect(() => { fetchProducts() }, [fetchProducts])
  useEffect(() => {
    getAdminCategories().then(r => setCategories(r.data || [])).catch(() => {})
  }, [])

  const openCreate = () => {
    setEditing(null)
    setForm({ ...INITIAL_FORM, values: [] })
    setShowForm(true)
  }

  const openEdit = (p) => {
    setEditing(p)
    setForm({
      store_name: p.store_name || '',
      price: String(p.price || ''),
      ot_price: String(p.ot_price || ''),
      discount: String(p.discount || '0'),
      stock: String(p.stock || '999'),
      cate_id: String(p.cate_id || '0'),
      image: p.image || '',
      images: p.images || '',
      slider_image: p.slider_image || '',
      store_info: p.store_info || '',
      keyword: p.keyword || '',
      unit_name: p.unit_name || 'pc',
      sort: String(p.sort || '0'),
      is_show: p.is_show ?? 1,
      is_hot: p.is_hot ?? 0,
      is_new: p.is_new ?? 0,
      is_best: p.is_best ?? 0,
      is_benefit: p.is_benefit ?? 0,
      values: (p.values || []).map(v => ({ field: v.field, value: v.value })),
    })
    setShowForm(true)
  }

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await uploadImage(file)
      const url = res.data?.url || ''
      if (url) {
        setForm(f => ({ ...f, image: url }))
        toast.success('Image uploaded')
      }
    } catch { toast.error('Upload failed') }
  }

  const handleSave = async () => {
    if (!form.store_name || !form.price) {
      toast.error('Name and price are required')
      return
    }
    setSaving(true)
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        ot_price: parseFloat(form.ot_price || form.price),
        discount: parseInt(form.discount),
        stock: parseInt(form.stock),
        cate_id: parseInt(form.cate_id),
        sort: parseInt(form.sort),
        is_show: parseInt(form.is_show),
        is_hot: parseInt(form.is_hot),
        is_new: parseInt(form.is_new),
        is_best: parseInt(form.is_best),
        is_benefit: parseInt(form.is_benefit),
      }
      if (editing) {
        await updateProduct(editing.id, payload)
        toast.success('Product updated')
      } else {
        await createProduct(payload)
        toast.success('Product created')
      }
      setShowForm(false)
      fetchProducts()
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      toast.success('Deleted')
      fetchProducts()
    } catch { toast.error('Delete failed') }
  }

  const handleToggleVisibility = async (p) => {
    try {
      await updateProduct(p.id, { is_show: p.is_show ? 0 : 1 })
      toast.success(p.is_show ? 'Product hidden' : 'Product is now visible')
      fetchProducts()
    } catch { toast.error('Update failed') }
  }

  const addValue = () => setForm(f => ({ ...f, values: [...f.values, { field: '', value: '' }] }))
  const removeValue = (i) => setForm(f => ({ ...f, values: f.values.filter((_, j) => j !== i) }))

  const onSearch = () => { setSearch(searchInput); setPage(1) }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">Products</h1>
          <p className="text-ink-500 mt-1">{count} total products</p>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4" /> Add Product</Button>
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <input
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSearch()}
          placeholder="Search products..."
          className="flex-1 max-w-sm h-11 px-4 rounded-2xl border border-ink-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
        />
        <Button variant="outline" onClick={onSearch}><Search className="h-4 w-4" /></Button>
      </div>

      {/* Product table */}
      <div className="bg-white rounded-3xl shadow-sm border border-ink-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-ink-500">Loading...</div>
        ) : products.length === 0 ? (
          <div className="p-8 text-center text-ink-500">No products found. Add your first product!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-left bg-ink-50/50">
                  <th className="px-4 py-4 font-semibold text-ink-500">Image</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Name</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Price</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Discount</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Stock</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Status</th>
                  <th className="px-4 py-4 font-semibold text-ink-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b border-ink-50 hover:bg-ink-50/30">
                    <td className="px-4 py-3">
                      {p.image ? (
                        <img src={p.image} alt="" className="h-10 w-10 rounded-xl object-cover" />
                      ) : (
                        <div className="h-10 w-10 rounded-xl bg-ink-100 flex items-center justify-center"><ImageIcon className="h-4 w-4 text-ink-400" /></div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium max-w-[200px] truncate">{p.store_name}</td>
                    <td className="px-4 py-3">{prettyPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      {p.discount > 0 ? <span className="text-rose-600 font-semibold">-{p.discount}%</span> : '—'}
                    </td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggleVisibility(p)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium ${p.is_show ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
                      >
                        {p.is_show ? 'Hide' : 'Show'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(p)} className="p-2 rounded-xl hover:bg-ink-100 text-ink-500 hover:text-brand-600"><Edit3 className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 rounded-xl hover:bg-rose-50 text-ink-500 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* Pagination */}
        {count > 20 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-ink-100">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <span className="text-sm text-ink-500">Page {page} of {Math.ceil(count / 20)}</span>
            <Button variant="outline" size="sm" disabled={page * 20 >= count} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto m-4"
          >
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-xl font-bold">{editing ? 'Edit Product' : 'New Product'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl hover:bg-ink-100"><X className="h-5 w-5" /></button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Product Name *</label>
                  <input value={form.store_name} onChange={e => setForm(f => ({ ...f, store_name: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-700 mb-1">Category</label>
                  <select value={form.cate_id} onChange={e => setForm(f => ({ ...f, cate_id: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 bg-white">
                    <option value="0">Uncategorized</option>
                    {categories.flatMap(c => [c, ...(c.children || [])]).map(c => (
                      <option key={c.id} value={c.id}>{c.pid > 0 ? '— ' : ''}{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Price *', key: 'price' },
                  { label: 'Old Price', key: 'ot_price' },
                  { label: 'Discount %', key: 'discount' },
                  { label: 'Stock', key: 'stock' },
                  { label: 'Unit', key: 'unit_name' },
                  { label: 'Sort Order', key: 'sort' },
                  { label: 'Sales (real)', key: 'sales' },
                  { label: 'Sales (ficti)', key: 'ficti' },
                ].filter(f => ['price','ot_price','discount','stock','unit_name','sort'].includes(f.key)).map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-semibold text-ink-700 mb-1">{f.label}</label>
                    <input
                      type={['price','ot_price','discount','stock','sort'].includes(f.key) ? 'number' : 'text'}
                      value={form[f.key] || ''}
                      onChange={e => setForm(s => ({ ...s, [f.key]: e.target.value }))}
                      className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
                    />
                  </div>
                ))}
              </div>

              {/* Image upload */}
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Product Image</label>
                <div className="flex items-start gap-3">
                  {form.image ? (
                    <img src={form.image} alt="" className="h-20 w-20 rounded-2xl object-cover border" />
                  ) : (
                    <div className="h-20 w-20 rounded-2xl bg-ink-100 flex items-center justify-center border"><ImageIcon className="h-6 w-6 text-ink-400" /></div>
                  )}
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 text-sm font-medium hover:bg-brand-100">
                    <Upload className="h-4 w-4" /> Upload Image
                    <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                  </label>
                </div>
                <input
                  placeholder="Or paste image URL..."
                  value={form.image}
                  onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                  className="mt-2 w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Gallery Images (comma-separated URLs)</label>
                <input value={form.images} onChange={e => setForm(f => ({ ...f, images: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Slider Images (comma-separated URLs)</label>
                <input value={form.slider_image} onChange={e => setForm(f => ({ ...f, slider_image: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Description (HTML)</label>
                <textarea value={form.store_info} onChange={e => setForm(f => ({ ...f, store_info: e.target.value }))} rows={4} className="w-full p-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 resize-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Keywords</label>
                <input value={form.keyword} onChange={e => setForm(f => ({ ...f, keyword: e.target.value }))} className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>

              {/* Flags */}
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">Product Flags</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'is_show', label: 'Visible' },
                    { key: 'is_hot', label: 'Hot' },
                    { key: 'is_new', label: 'New' },
                    { key: 'is_best', label: 'Best Seller' },
                    { key: 'is_benefit', label: 'Featured' },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-ink-200 cursor-pointer hover:bg-ink-50">
                      <input
                        type="checkbox"
                        checked={form[key] == 1}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.checked ? 1 : 0 }))}
                        className="rounded accent-brand-600"
                      />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Values */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-ink-700">Specifications</label>
                  <Button variant="outline" size="sm" onClick={addValue}><Plus className="h-3 w-3" /> Add</Button>
                </div>
                {form.values.map((v, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input placeholder="Field" value={v.field} onChange={e => {
                      const vals = [...form.values]
                      vals[i].field = e.target.value
                      setForm(f => ({ ...f, values: vals }))
                    }} className="flex-1 h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                    <input placeholder="Value" value={v.value} onChange={e => {
                      const vals = [...form.values]
                      vals[i].value = e.target.value
                      setForm(f => ({ ...f, values: vals }))
                    }} className="flex-1 h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
                    <button onClick={() => removeValue(i)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl"><X className="h-4 w-4" /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-ink-100 px-6 py-4 flex items-center justify-end gap-3 rounded-b-3xl">
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleSave} loading={saving}>{editing ? 'Update' : 'Create'}</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
