import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, ShoppingCart, Users, DollarSign, TrendingUp, Clock, Truck, CheckCircle } from 'lucide-react'
import { getDashboardStats } from '@/api/admin'
import { prettyPrice } from '@/lib/format'

const STAT_CARDS = [
  { key: 'totalOrders', label: 'Total Orders', Icon: ShoppingCart, color: 'from-blue-500 to-blue-600' },
  { key: 'totalProducts', label: 'Products', Icon: Package, color: 'from-violet-500 to-violet-600' },
  { key: 'totalUsers', label: 'Customers', Icon: Users, color: 'from-emerald-500 to-emerald-600' },
  { key: 'totalRevenue', label: 'Revenue', Icon: DollarSign, color: 'from-amber-500 to-amber-600', format: prettyPrice },
]

const QUICK_ACTIONS = [
  { to: '/admin/products', label: 'Manage Products', desc: 'Add, edit or remove items' },
  { to: '/admin/categories', label: 'Manage Categories', desc: 'Organize your catalog' },
  { to: '/admin/orders', label: 'View Orders', desc: 'Process & ship orders' },
  { to: '/admin/banners', label: 'Manage Banners', desc: 'Update homepage visuals' },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-ink-200 rounded-xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white rounded-3xl" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">Dashboard</h1>
        <p className="text-ink-500 mt-1">Overview of your store performance</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map(({ key, label, Icon, color, format }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-ink-100"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-ink-900">
              {format ? format(stats?.[key] ?? 0) : (stats?.[key] ?? 0)}
            </p>
            <p className="text-sm text-ink-500 mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Order status breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-ink-100">
          <h2 className="text-lg font-bold text-ink-900 mb-4">Order Status</h2>
          <div className="space-y-3">
            <StatusRow icon={<Clock className="h-4 w-4" />} label="Pending" count={stats?.pendingOrders ?? 0} color="text-amber-600 bg-amber-50" />
            <StatusRow icon={<TrendingUp className="h-4 w-4" />} label="Processing" count={stats?.processingOrders ?? 0} color="text-sky-600 bg-sky-50" />
            <StatusRow icon={<Truck className="h-4 w-4" />} label="Shipped" count={stats?.shippedOrders ?? 0} color="text-violet-600 bg-violet-50" />
            <StatusRow icon={<CheckCircle className="h-4 w-4" />} label="Completed" count={stats?.completedOrders ?? 0} color="text-emerald-600 bg-emerald-50" />
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-ink-100">
          <h2 className="text-lg font-bold text-ink-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(({ to, label, desc }) => (
              <Link
                key={to}
                to={to}
                className="p-4 rounded-2xl border border-ink-100 hover:border-brand-200 hover:bg-brand-50/30 transition group"
              >
                <p className="font-semibold text-sm text-ink-900 group-hover:text-brand-700">{label}</p>
                <p className="text-xs text-ink-500 mt-1">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {stats?.recentOrders?.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-ink-100">
          <h2 className="text-lg font-bold text-ink-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-left">
                  <th className="pb-3 font-semibold text-ink-500">Order ID</th>
                  <th className="pb-3 font-semibold text-ink-500">Customer</th>
                  <th className="pb-3 font-semibold text-ink-500">Amount</th>
                  <th className="pb-3 font-semibold text-ink-500">Status</th>
                  <th className="pb-3 font-semibold text-ink-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.slice(0, 5).map((order) => (
                  <tr key={order.orderId} className="border-b border-ink-50">
                    <td className="py-3 font-mono text-xs">{order.orderId.slice(0, 12)}...</td>
                    <td className="py-3">{order.realName || order.userEmail || '—'}</td>
                    <td className="py-3 font-semibold">{prettyPrice(order.payPrice)}</td>
                    <td className="py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-3 text-ink-500">{new Date(order.createTime).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function StatusRow({ icon, label, count, color }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-2xl ${color} bg-opacity-50`}>
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <span className="font-bold">{count}</span>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    0: { label: 'Unpaid', cls: 'bg-amber-100 text-amber-700' },
    1: { label: 'Processing', cls: 'bg-sky-100 text-sky-700' },
    2: { label: 'Shipped', cls: 'bg-violet-100 text-violet-700' },
    3: { label: 'Completed', cls: 'bg-emerald-100 text-emerald-700' },
    '-1': { label: 'Cancelled', cls: 'bg-rose-100 text-rose-700' },
  }
  const s = map[String(status)] || { label: 'Unknown', cls: 'bg-ink-100 text-ink-600' }
  return <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${s.cls}`}>{s.label}</span>
}
