import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Package } from 'lucide-react'
import {
  getOrderList,
  cancelOrder,
  takeOrder,
  deleteOrder,
} from '@/api/order'
import { ORDER_STATUS } from '@/lib/constants'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'
import Skeleton from '@/components/ui/Skeleton'
import { imageUrl, dateFmt, prettyPrice } from '@/lib/format'
import { cn } from '@/lib/cn'

export default function OrderList() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const initialType = Number(params.get('type') || 0)
  const [type, setType] = useState(initialType)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [limit, setLimit] = useState(10)

  const fetchList = async () => {
    setLoading(true)
    try {
      const res = await getOrderList({ type, limit, page: 1 })
      setOrders(res?.data?.list ?? res?.data?.content ?? [])
    } catch {
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchList()
    setParams({ type: String(type) }, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, limit])

  const handleCancel = async (order) => {
    try {
      await cancelOrder({ id: order.id })
      toast.success('Order cancelled')
      fetchList()
    } catch (e) {
      toast.error(e?.message || 'Could not cancel')
    }
  }
  const handleTake = async (order) => {
    try {
      await takeOrder({ id: order.id })
      toast.success('Receipt confirmed')
      setType(3)
    } catch (e) {
      toast.error(e?.message || 'Action failed')
    }
  }
  const handleDel = async (order) => {
    try {
      await deleteOrder({ id: order.id })
      toast.success('Order removed')
      fetchList()
    } catch (e) {
      toast.error(e?.message || 'Could not remove')
    }
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="mb-7">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
          My account
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900">
          My orders
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Track shipments, confirm deliveries, and manage your past orders.
        </p>
      </div>

      {/* Status tabs */}
      <div className="sticky top-[72px] z-20 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 mb-6">
        <div className="lg:rounded-2xl lg:bg-white lg:shadow-soft lg:border lg:border-ink-100 lg:px-3 py-2.5 bg-[#FAFAFA]/85 backdrop-blur-md border-y border-ink-100 lg:border-y lg:border-x">
          <div className="no-scrollbar overflow-x-auto">
            <div className="flex gap-2 w-max">
              {ORDER_STATUS.map((s) => {
                const active = s.type === type
                return (
                  <button
                    key={s.type}
                    onClick={() => setType(s.type)}
                    className={cn(
                      'h-10 px-5 rounded-full text-sm font-medium whitespace-nowrap transition',
                      active
                        ? 'bg-brand-gradient text-white shadow-luxe'
                        : 'bg-ink-50 text-ink-700 hover:bg-ink-100',
                    )}
                  >
                    {s.label}
                    <span className="ml-1 opacity-70 text-xs">
                      ({s.english})
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-3xl" />
          ))
        ) : orders.length === 0 ? (
          <EmptyState
            title="No orders here yet"
            description="When you order, your purchases will show up in this tab."
            action={
              <Link to="/products">
                <Button>Start shopping</Button>
              </Link>
            }
          />
        ) : (
          orders.map((order, idx) => (
            <motion.div
              key={order.orderId ?? idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden"
            >
              <div className="px-5 lg:px-6 py-4 border-b border-ink-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-brand-gradient-soft text-brand-700 flex items-center justify-center">
                    <Package className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-ink-500">
                      {dateFmt(order.createTime || order.payTime)}
                    </p>
                    <p className="text-xs font-mono text-ink-700">
                      #{order.orderId}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-brand-600 px-3 py-1 rounded-full bg-brand-50">
                  {order.statusDto?.title || ORDER_STATUS[type].label}
                </span>
              </div>
              <div className="divide-y divide-ink-100">
                {(order.cartInfo ?? []).map((c, i) => {
                  const p = c.productInfo ?? {}
                  return (
                    <button
                      key={i}
                      className="w-full flex gap-4 px-5 lg:px-6 py-4 hover:bg-ink-50/40 text-left"
                      onClick={() => navigate(`/order/${order.orderId}`)}
                    >
                      <div className="h-20 w-20 rounded-2xl bg-ink-50 overflow-hidden shrink-0">
                        <img
                          src={imageUrl(p.image)}
                          alt={p.storeName}
                          className="h-full w-full object-cover"
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-ink-900 line-clamp-2">
                          {p.storeName}
                        </h3>
                        {p.attrInfo?.sku && (
                          <span className="mt-1 inline-block text-[10px] px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
                            {p.attrInfo.sku}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-rose-500">
                          {prettyPrice(c.truePrice)}
                        </p>
                        <p className="text-xs text-ink-500">×{c.cartNum}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
              <div className="px-5 lg:px-6 py-4 border-t border-ink-100 flex items-center justify-end gap-2 flex-wrap">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/order/${order.orderId}`)}
                >
                  View details
                </Button>
                {order.statusDto?.type === 0 && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCancel(order)}
                    >
                      Cancel
                    </Button>
                    <Button size="sm">Pay now</Button>
                  </>
                )}
                {order.statusDto?.type === 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast('Reminder sent to seller')}
                  >
                    Remind seller
                  </Button>
                )}
                {order.statusDto?.type === 2 && (
                  <Button size="sm" onClick={() => handleTake(order)}>
                    Confirm receipt
                  </Button>
                )}
                {order.statusDto?.type === 4 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDel(order)}
                  >
                    Delete
                  </Button>
                )}
              </div>
            </motion.div>
          ))
        )}

        {orders.length > 0 && orders.length >= limit && (
          <div className="flex justify-center pt-2">
            <Button
              variant="subtle"
              size="lg"
              onClick={() => setLimit((l) => l + 10)}
            >
              Load more orders
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
