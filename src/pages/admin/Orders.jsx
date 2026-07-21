import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Search, X, RefreshCw, Truck, Package, CheckCircle, Clock } from 'lucide-react'
import { getAdminOrders, updateOrderStatus, deleteOrder, getDashboardStats } from '@/api/admin'
import { prettyPrice } from '@/lib/format'
import Button from '@/components/ui/Button'

const STATUS_MAP = {
  0: { label: 'Unpaid', color: 'bg-amber-100 text-amber-700', icon: Clock },
  1: { label: 'Processing', color: 'bg-sky-100 text-sky-700', icon: Package },
  2: { label: 'Shipped', color: 'bg-violet-100 text-violet-700', icon: Truck },
  3: { label: 'Completed', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  '-1': { label: 'Cancelled', color: 'bg-rose-100 text-rose-700', icon: X },
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [updating, setUpdating] = useState(false)
  const [trackingInput, setTrackingInput] = useState('')

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: 20 }
      if (statusFilter !== '') params.status = statusFilter
      if (search) params.search = search
      const res = await getAdminOrders(params)
      setOrders(res.data?.list || [])
      setCount(res.data?.count || 0)
    } catch { toast.error('Failed to load orders') }
    finally { setLoading(false) }
  }, [page, statusFilter, search])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdating(true)
    try {
      const data = { status: parseInt(newStatus) }
      if (parseInt(newStatus) === 2) data.tracking_number = trackingInput || ''
      await updateOrderStatus(orderId, data)
      toast.success('Status updated')
      setSelectedOrder(null)
      setTrackingInput('')
      fetchOrders()
    } catch { toast.error('Update failed') }
    finally { setUpdating(false) }
  }

  const handleDelete = async (orderId) => {
    if (!confirm('Delete this order permanently?')) return
    try { await deleteOrder(orderId); toast.success('Deleted'); fetchOrders() }
    catch { toast.error('Delete failed') }
  }

  const statuses = ['', '0', '1', '2', '3', '-1']

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">Orders</h1>
          <p className="text-ink-500 mt-1">{count} total orders</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex gap-1 bg-ink-100 rounded-2xl p-1">
          <button onClick={() => { setStatusFilter(''); setPage(1) }} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${statusFilter === '' ? 'bg-white shadow text-ink-900' : 'text-ink-500 hover:text-ink-700'}`}>All</button>
          {statuses.slice(1).map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1) }} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${statusFilter === s ? 'bg-white shadow text-ink-900' : 'text-ink-500 hover:text-ink-700'}`}>
              {STATUS_MAP[s]?.label || s}
            </button>
          ))}
        </div>
        <div className="flex gap-2 ml-auto">
          <input value={searchInput} onChange={e => setSearchInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (setSearch(searchInput), setPage(1))} placeholder="Search order/name/phone..." className="h-10 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
          <Button variant="outline" size="sm" onClick={() => { setSearch(searchInput); setPage(1) }}><Search className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* Orders */}
      <div className="bg-white rounded-3xl shadow-sm border border-ink-100 overflow-hidden">
        {loading ? <div className="p-8 text-center text-ink-500">Loading...</div> :
         orders.length === 0 ? <div className="p-8 text-center text-ink-500">No orders found</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-left bg-ink-50/50">
                  <th className="px-4 py-4 font-semibold text-ink-500">Order ID</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Customer</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Items</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Amount</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Status</th>
                  <th className="px-4 py-4 font-semibold text-ink-500">Date</th>
                  <th className="px-4 py-4 font-semibold text-ink-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => {
                  const stat = STATUS_MAP[String(order.status)] || STATUS_MAP[0]
                  const StatusIcon = stat.icon
                  return (
                    <tr key={order.orderId} className="border-b border-ink-50 hover:bg-ink-50/30">
                      <td className="px-4 py-3 font-mono text-xs">{order.orderId.slice(0, 14)}...</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{order.realName || '—'}</p>
                          <p className="text-xs text-ink-500">{order.userEmail || order.userPhone || ''}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">{order.totalNum} items</td>
                      <td className="px-4 py-3 font-semibold">{prettyPrice(order.payPrice)}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${stat.color}`}>
                          <StatusIcon className="h-3 w-3" />{stat.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-500 text-xs">{new Date(order.createTime).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="outline" size="sm" onClick={() => { setSelectedOrder(order); setTrackingInput(order.trackingNumber || '') }}>Update</Button>
                          <button onClick={() => handleDelete(order.orderId)} className="p-2 rounded-xl hover:bg-rose-50 text-ink-400 hover:text-rose-600"><X className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
        {count > 20 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-ink-100">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <span className="text-sm text-ink-500">Page {page} of {Math.ceil(count / 20)}</span>
            <Button variant="outline" size="sm" disabled={page * 20 >= count} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        )}
      </div>

      {/* Update status modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedOrder(null)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md m-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Update Order</h2>
              <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-xl hover:bg-ink-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-ink-500">Order: <span className="font-mono text-ink-700">{selectedOrder.orderId}</span></p>
              <p className="text-sm">Current status: <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_MAP[String(selectedOrder.status)]?.color}`}>{STATUS_MAP[String(selectedOrder.status)]?.label}</span></p>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">New Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{ s: 1, l: 'Processing' }, { s: 2, l: 'Shipped' }, { s: 3, l: 'Completed' }, { s: -1, l: 'Cancel' }].map(({ s, l }) => (
                    <button key={s} onClick={() => handleStatusUpdate(selectedOrder.orderId, s)} disabled={updating}
                      className="px-4 py-3 rounded-2xl border border-ink-200 hover:border-brand-300 hover:bg-brand-50 text-sm font-medium transition disabled:opacity-50">
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Tracking Number (for shipped)</label>
                <input value={trackingInput} onChange={e => setTrackingInput(e.target.value)} placeholder="Enter tracking number..." className="w-full h-11 px-4 rounded-2xl border border-ink-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
