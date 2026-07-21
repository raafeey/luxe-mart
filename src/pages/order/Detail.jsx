import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, MapPin, Truck } from 'lucide-react'
import { getOrderDetail } from '@/api/order'
import Spinner from '@/components/ui/Spinner'
import { imageUrl, prettyPrice, dateFmt } from '@/lib/format'

export default function OrderDetail() {
  const { key } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getOrderDetail(key)
      .then((res) => mounted && setOrder(res?.data ?? null))
      .catch(() => {})
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [key])

  if (loading) {
    return (
      <div className="container-wide py-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    )
  }
  if (!order) {
    return (
      <div className="container-wide py-20 text-center text-ink-500">
        Order not found.
      </div>
    )
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <Link
        to="/order/list"
        className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 mb-4"
      >
        <ChevronLeft className="h-4 w-4" /> Back to orders
      </Link>

      {/* Status banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-brand-gradient text-white p-6 lg:p-10 relative overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
          Order status
        </p>
        <h1 className="mt-2 text-3xl lg:text-4xl font-extrabold">
          {order.statusDto?.title || 'Processing'}
        </h1>
        <p className="mt-2 text-sm lg:text-base opacity-90 max-w-2xl">
          {order.statusDto?.msg || 'We are processing your order.'}
        </p>
        <p className="mt-4 text-xs font-mono opacity-80">
          Order #{order.orderId}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-6 mt-6">
        {/* Main column */}
        <div className="lg:col-span-8 space-y-5">
          {/* Recipient */}
          <Card title="Shipping to" icon={<MapPin className="h-4 w-4" />}>
            <p className="text-sm font-semibold text-ink-900">
              {order.realName}
              <span className="ml-2 text-ink-500 font-normal">
                {order.userPhone}
              </span>
            </p>
            <p className="mt-1 text-xs text-ink-500">{order.userAddress}</p>
          </Card>

          {/* Items */}
          <Card title={`Items (${order.cartInfo?.length || 0})`} padding={false}>
            <div className="divide-y divide-ink-100">
              {(order.cartInfo ?? []).map((c, i) => {
                const p = c.productInfo ?? {}
                return (
                  <div key={i} className="flex items-center gap-4 px-5 py-4">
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
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-rose-500">
                        {prettyPrice(c.truePrice)}
                      </p>
                      <p className="text-xs text-ink-500">×{c.cartNum}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Shipping/carrier */}
          {order.deliveryName && (
            <Card title="Shipping" icon={<Truck className="h-4 w-4" />}>
              <p className="text-sm text-ink-700">{order.deliveryName}</p>
            </Card>
          )}
        </div>

        {/* Summary sidebar */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[100px] rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-semibold text-ink-900">Summary</h2>
            </div>
            <div className="px-5 py-4 space-y-3 text-sm">
              <Row label="Placed" value={dateFmt(order.createTime)} />
              <Row
                label="Shipping"
                value={
                  Number(order.payPostage) === 0
                    ? 'Free'
                    : prettyPrice(order.payPostage)
                }
              />
              <Row
                label="Discount"
                value={
                  Number(order.couponPrice) === 0
                    ? '—'
                    : `-${prettyPrice(order.couponPrice)}`
                }
              />
              <Row label="Payment" value={order.statusDto?.payType || '—'} />
              <div className="my-2 h-px bg-ink-100" />
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink-900">Total</span>
                <span className="text-2xl font-bold text-rose-500">
                  {prettyPrice(order.payPrice)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Card({ title, icon, children, padding = true }) {
  return (
    <div className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-2">
        {icon && <span className="text-brand-600">{icon}</span>}
        <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      </div>
      <div className={padding ? 'p-5' : ''}>{children}</div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-600">{label}</span>
      <span className="font-medium text-ink-900">{value}</span>
    </div>
  )
}
