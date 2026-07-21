import { useEffect, useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Trash2, ShoppingBag, ChevronLeft } from 'lucide-react'
import { toast } from 'sonner'
import { getCartList, updateCartNum, deleteCart } from '@/api/cart'
import { useUiStore } from '@/stores/uiStore'
import Checkbox from '@/components/ui/Checkbox'
import Button from '@/components/ui/Button'
import Stepper from '@/components/ui/Stepper'
import EmptyState from '@/components/ui/EmptyState'
import Skeleton from '@/components/ui/Skeleton'
import { imageUrl, prettyPrice } from '@/lib/format'

export default function Cart() {
  const navigate = useNavigate()
  const setCartCount = useUiStore((s) => s.setCartCount)

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState(new Set())

  const fetchCart = async () => {
    setLoading(true)
    try {
      const res = await getCartList()
      const list = res?.data?.valid ?? []
      setItems(list)
      setCartCount(list.length)
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleOne = (id) => {
    const next = new Set(selectedIds)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelectedIds(next)
  }
  const allChecked = items.length > 0 && selectedIds.size === items.length
  const toggleAll = () => {
    if (allChecked) setSelectedIds(new Set())
    else setSelectedIds(new Set(items.map((i) => i.id)))
  }

  const summary = useMemo(() => {
    const sel = items.filter((i) => selectedIds.has(i.id))
    const subtotal = sel.reduce(
      (sum, i) => sum + Number(i.truePrice ?? 0) * Number(i.cartNum ?? 0),
      0,
    )
    return {
      count: sel.reduce((sum, i) => sum + Number(i.cartNum ?? 0), 0),
      subtotal,
      shipping: subtotal > 199 ? 0 : subtotal > 0 ? 15 : 0,
      get total() {
        return this.subtotal + this.shipping
      },
    }
  }, [items, selectedIds])

  const onChangeNum = async (item, num) => {
    if (num <= 0) return
    setItems((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, cartNum: num } : p)),
    )
    try {
      await updateCartNum({ id: item.id, number: num })
    } catch {
      fetchCart()
    }
  }

  const onDelete = async (item) => {
    try {
      await deleteCart({ ids: [item.id] })
      setItems((prev) => prev.filter((p) => p.id !== item.id))
      const next = new Set(selectedIds)
      next.delete(item.id)
      setSelectedIds(next)
      toast.success('Removed')
    } catch (e) {
      toast.error(e?.message || 'Could not remove')
    }
  }

  const onSubmit = () => {
    const ids = items.filter((i) => selectedIds.has(i.id)).map((i) => i.id)
    if (!ids.length) {
      toast.error('Pick at least one item')
      return
    }
    navigate(`/order/create?ids=${ids.join(',')}`)
  }

  if (loading) {
    return (
      <div className="container-wide py-10">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-3xl" />
            ))}
          </div>
          <Skeleton className="lg:col-span-4 h-72 rounded-3xl" />
        </div>
      </div>
    )
  }

  if (!items.length) {
    return (
      <div className="container-wide py-16">
        <EmptyState
          title="Your cart is empty"
          description="Discover something you'll love."
          action={
            <Button onClick={() => navigate('/products')}>
              Discover products
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="mb-7">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 mb-3"
        >
          <ChevronLeft className="h-4 w-4" /> Continue shopping
        </Link>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900">
          Your cart
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {items.length} item{items.length !== 1 ? 's' : ''} in your bag
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Items column */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
              <Checkbox
                checked={allChecked}
                onChange={toggleAll}
                label={`Select all (${items.length})`}
              />
              <span className="text-xs text-ink-500">
                Selected: {selectedIds.size}
              </span>
            </div>
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <CartRow
                  key={item.id}
                  item={item}
                  selected={selectedIds.has(item.id)}
                  onToggle={() => toggleOne(item.id)}
                  onChangeNum={(n) => onChangeNum(item, n)}
                  onDelete={() => onDelete(item)}
                  isLast={i === items.length - 1}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Summary sidebar */}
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
              <Row label={`Subtotal (${summary.count})`} value={prettyPrice(summary.subtotal)} />
              <Row
                label="Shipping"
                value={
                  summary.subtotal === 0
                    ? '—'
                    : summary.shipping === 0
                      ? 'Free'
                      : prettyPrice(summary.shipping)
                }
              />
              <Row label="Discount" value="—" />
              <div className="my-2 h-px bg-ink-100" />
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink-900">Total</span>
                <span className="text-2xl font-bold text-rose-500">
                  {prettyPrice(summary.total)}
                </span>
              </div>
              {summary.subtotal > 0 && summary.subtotal < 199 && (
                <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-100 rounded-2xl px-3 py-2">
                  Add {prettyPrice(199 - summary.subtotal)} more to qualify for{' '}
                  free shipping.
                </p>
              )}
            </div>
            <div className="px-5 pb-5">
              <Button block size="lg" onClick={onSubmit}>
                <ShoppingBag className="h-4 w-4" /> Checkout securely
              </Button>
              <p className="mt-3 text-[11px] text-ink-500 text-center">
                Secure SSL · 30-day returns · Verified sellers
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function CartRow({ item, selected, onToggle, onChangeNum, onDelete, isLast }) {
  const info = item.productInfo ?? {}
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, height: 0 }}
      className={`flex gap-4 p-5 ${!isLast ? 'border-b border-ink-100' : ''}`}
    >
      <Checkbox checked={selected} onChange={onToggle} className="self-start mt-1" />
      <div className="h-24 w-24 lg:h-28 lg:w-28 rounded-2xl bg-ink-50 overflow-hidden shrink-0">
        <img
          src={imageUrl(info.image)}
          alt={info.storeName}
          className="h-full w-full object-cover"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm lg:text-base font-medium text-ink-900 line-clamp-2">
          {info.storeName}
        </h3>
        {info.attrInfo?.sku && (
          <span className="mt-1 inline-block text-[11px] px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
            {info.attrInfo.sku}
          </span>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-lg font-bold text-rose-500">
            {prettyPrice(item.truePrice)}
          </span>
          <div className="flex items-center gap-2">
            <Stepper value={item.cartNum} onChange={onChangeNum} />
            <button
              onClick={onDelete}
              className="h-9 w-9 rounded-full bg-ink-50 hover:bg-rose-50 text-ink-500 hover:text-rose-500 flex items-center justify-center"
              aria-label="Remove"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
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
