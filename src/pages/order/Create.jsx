import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { MapPin, Plus, ChevronRight, ChevronLeft, ShieldCheck } from 'lucide-react'
import {
  confirmOrder,
  computeOrder,
  createOrder,
} from '@/api/order'
import { getAddressList } from '@/api/address'
import Button from '@/components/ui/Button'
import Radio from '@/components/ui/Radio'
import Sheet from '@/components/ui/Sheet'
import Spinner from '@/components/ui/Spinner'
import { imageUrl, prettyPrice } from '@/lib/format'
import { useUserStore } from '@/stores/userStore'

export default function OrderCreate() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const ids = params.get('ids') || ''
  const isIntegralOrder = params.get('integral') === '1'
  const user = useUserStore((s) => s.user)

  const [orderKey, setOrderKey] = useState('')
  const [cartInfo, setCartInfo] = useState([])
  const [addresses, setAddresses] = useState([])
  const [activeAddress, setActiveAddress] = useState(null)
  const [priceInfo, setPriceInfo] = useState(null)
  const [mark, setMark] = useState('')
  const [payType, setPayType] = useState(isIntegralOrder ? 'integral' : 'cod')
  const [addressSheet, setAddressSheet] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const init = async () => {
      try {
        const confirm = await confirmOrder({ cartId: ids })
        if (!mounted) return
        const result = confirm?.data?.result ?? {}
        setOrderKey(result?.orderKey || '')
        setCartInfo(result?.cartInfo || [])
        const a = await getAddressList({ page: 1, limit: 30 })
        if (!mounted) return
        const list = a?.data?.list ?? a?.data ?? []
        setAddresses(list)
        const def = list.find((x) => x.is_default === 1 || x.isDefault === 1) || list[0]
        if (def) setActiveAddress(def)
        else navigate('/account/addresses/edit')
      } catch (e) {
        toast.error(e?.message || 'Could not load order')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    if (ids) init()
    else {
      // No cart IDs provided — nothing to order
      setLoading(false)
      toast.error('No items selected for checkout')
      navigate('/cart', { replace: true })
    }
    return () => {
      mounted = false
    }
  }, [ids, navigate])

  useEffect(() => {
    const calc = async () => {
      if (!orderKey) return
      try {
        const res = await computeOrder(orderKey, {
          addressId: activeAddress?.id,
          couponId: 0,
          payType,
          shipping_type: 1,
        })
        setPriceInfo(res?.data ?? null)
      } catch (e) {
        // computeOrder may fail if draft is stale — non-fatal, show what we have
        console.warn('computeOrder failed:', e?.message)
      }
    }
    calc()
  }, [orderKey, activeAddress, payType])

  const handleSubmit = async () => {
    if (!activeAddress) {
      toast.error('Please select an address')
      return
    }
    setSubmitting(true)
    try {
      await createOrder(orderKey, {
        addressId: activeAddress.id,
        payType: isIntegralOrder ? 'integral' : 'cod',
        mark,
      })
      toast.success('Order placed successfully!')
      setTimeout(() => navigate('/order/list'), 500)
    } catch (e) {
      toast.error(e?.message || 'Order failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="container-wide py-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  const r = priceInfo?.result ?? {}
  const totalPrice = r.pay_price ?? r.payPrice ?? 0
  const itemsCount = cartInfo.reduce((s, c) => s + Number(c.cartNum ?? c.cart_num ?? 0), 0)

  return (
    <div className="container-wide py-8 lg:py-10">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 mb-4"
      >
        <ChevronLeft className="h-4 w-4" /> Back to cart
      </Link>
      <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900">Checkout</h1>
      <p className="mt-1 text-sm text-ink-500">
        Review your order and confirm — you're almost there.
      </p>

      <div className="grid lg:grid-cols-12 gap-8 mt-8">
        {/* Main */}
        <div className="lg:col-span-8 space-y-5">
          {/* Address */}
          <SectionCard title="Delivery address" stepNumber="1">
            {activeAddress ? (
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-2xl bg-brand-gradient flex items-center justify-center text-white shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink-900">
                    {activeAddress.real_name || activeAddress.realName}
                    <span className="ml-2 text-ink-500 font-normal">
                      {activeAddress.phone}
                    </span>
                  </p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {activeAddress.user_address || activeAddress.userAddress ||
                      [activeAddress.province, activeAddress.city, activeAddress.district, activeAddress.detail]
                        .filter(Boolean)
                        .join(' ')}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setAddressSheet(true)}
                >
                  Change
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => navigate('/account/addresses/edit')}
                iconLeft={<Plus className="h-4 w-4" />}
              >
                Add an address
              </Button>
            )}
          </SectionCard>

          {/* Items */}
          <SectionCard
            title={`Items (${itemsCount})`}
            stepNumber="2"
            padding={false}
          >
            <div className="divide-y divide-ink-100">
              {cartInfo.map((c, i) => {
                const p = c.productInfo
                return (
                  <div
                    key={c.id ?? i}
                    className="flex items-center gap-4 px-5 py-4"
                  >
                    <div className="h-20 w-20 rounded-2xl bg-ink-50 overflow-hidden shrink-0">
                      <img
                        src={imageUrl(p?.image)}
                        alt={p?.storeName}
                        className="h-full w-full object-cover"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-ink-900 line-clamp-2">
                        {p?.storeName}
                      </h3>
                      {p?.attrInfo?.sku && (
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
                  </div>
                )
              })}
            </div>
          </SectionCard>

          {/* Note */}
          <SectionCard title="Order note" stepNumber="3">
            <input
              value={mark}
              onChange={(e) => setMark(e.target.value)}
              placeholder="Add a note for the seller (optional)…"
              className="w-full h-11 px-4 rounded-2xl bg-ink-50 border border-transparent text-sm placeholder:text-ink-400 outline-none focus:bg-white focus:border-brand-300 transition"
            />
          </SectionCard>

          {/* Payment — COD only */}
          {!isIntegralOrder ? (
            <SectionCard title="Payment method" stepNumber="4" padding={false}>
              <div className="px-5 py-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <Radio selected={true} onChange={() => setPayType('cod')} />
                  <div>
                    <p className="text-sm font-medium text-ink-900">Cash on Delivery (COD)</p>
                    <p className="text-xs text-ink-500">Pay when you receive your order</p>
                  </div>
                </label>
              </div>
            </SectionCard>
          ) : (
            <SectionCard title="Points payment" stepNumber="4">
              <p className="text-sm font-medium text-ink-900">
                Pay with points
              </p>
              <p className="text-xs text-ink-500">
                You have {user?.integral ?? 0} points available
              </p>
            </SectionCard>
          )}
        </div>

        {/* Sticky summary */}
        <div className="lg:col-span-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:sticky lg:top-[100px] rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink-900">Order summary</h2>
            </div>
            <div className="px-5 py-4 space-y-3 text-sm">
              {priceInfo?.result ? (
                <>
                  <Row
                    label="Subtotal"
                    value={prettyPrice(r.total_price ?? r.totalPrice ?? 0)}
                  />
                  <Row
                    label="Shipping"
                    value={
                      Number(r.pay_postage ?? r.payPostage ?? 0) === 0
                        ? 'Free'
                        : prettyPrice(r.pay_postage ?? r.payPostage ?? 0)
                    }
                  />
                  <Row
                    label="Discount"
                    value={
                      Number(r.coupon_price ?? r.couponPrice ?? 0) === 0
                        ? '—'
                        : `-${prettyPrice(r.coupon_price ?? r.couponPrice ?? 0)}`
                    }
                  />
                </>
              ) : (
                <p className="text-ink-400 text-xs">Calculating…</p>
              )}
              <div className="my-2 h-px bg-ink-100" />
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink-900">
                  Total
                </span>
                <span className="text-2xl font-bold text-rose-500">
                  {prettyPrice(totalPrice)}
                </span>
              </div>
            </div>
            <div className="px-5 pb-5 space-y-3">
              <Button block size="lg" loading={submitting} onClick={handleSubmit}>
                Place order
              </Button>
              <div className="flex items-center gap-2 text-[11px] text-ink-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Secure checkout · We never share your data
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Address sheet */}
      <Sheet
        open={addressSheet}
        onClose={() => setAddressSheet(false)}
        title="Choose address"
      >
        <div className="px-4 py-4 space-y-2">
          {addresses.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                setActiveAddress(a)
                setAddressSheet(false)
              }}
              className={`w-full text-left rounded-2xl border p-4 transition ${
                activeAddress?.id === a.id
                  ? 'border-brand-400 bg-brand-50/50'
                  : 'border-ink-100 hover:border-brand-300 hover:bg-brand-50/50'
              }`}
            >
              <p className="text-sm font-semibold text-ink-900">
                {a.real_name || a.realName}
                <span className="ml-2 text-ink-500 font-normal">
                  {a.phone}
                </span>
              </p>
              <p className="text-xs text-ink-500 mt-0.5">
                {a.user_address || a.userAddress ||
                  [a.province, a.city, a.district, a.detail]
                    .filter(Boolean)
                    .join(' ')}
              </p>
            </button>
          ))}
          <Button
            block
            variant="outline"
            onClick={() => navigate('/account/addresses/edit')}
            iconLeft={<Plus className="h-4 w-4" />}
          >
            Add new address
          </Button>
        </div>
      </Sheet>
    </div>
  )
}

function SectionCard({ title, stepNumber, children, padding = true }) {
  return (
    <div className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-ink-100">
        {stepNumber && (
          <span className="h-7 w-7 rounded-full bg-brand-gradient text-white text-xs font-bold flex items-center justify-center">
            {stepNumber}
          </span>
        )}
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
