import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  ShoppingCart,
  MessageCircle,
  ChevronLeft,
  Truck,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react'
import { toast } from 'sonner'
import { getProductDetail } from '@/api/product'
import { addToCart } from '@/api/cart'
import { addCollect, deleteCollect } from '@/api/collect'
import Button from '@/components/ui/Button'
import Skeleton from '@/components/ui/Skeleton'
import Stepper from '@/components/ui/Stepper'
import { imageUrl, prettyPrice, rewriteHtmlImages } from '@/lib/format'
import { useUserStore } from '@/stores/userStore'
import { useUiStore } from '@/stores/uiStore'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [productValue, setProductValue] = useState(null)
  const [imgIdx, setImgIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const isLoggedIn = useUserStore((s) => Boolean(s.token))
  const bumpCart = useUiStore((s) => s.bumpCart)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setImgIdx(0)
    setQty(1)
    getProductDetail(id)
      .then((res) => {
        if (!mounted) return
        setProduct(res?.data?.storeInfo ?? null)
        const productValues = res?.data?.productValue
        const firstKey = productValues ? Object.keys(productValues)[0] : null
        if (firstKey) setProductValue(productValues[firstKey])
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [id])

  const images = useMemo(() => {
    if (!product) return []
    if (product.sliderImageArr && Array.isArray(product.sliderImageArr)) {
      return product.sliderImageArr
    }
    return product.sliderImage ? product.sliderImage.split(',') : []
  }, [product])

  if (loading) {
    return (
      <div className="container-wide py-8">
        <div className="grid lg:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-3xl" />
          <div className="space-y-3">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-12 w-1/3" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-wide py-20 text-center text-ink-500">
        Product not available.
      </div>
    )
  }

  const requireLogin = () => {
    if (!isLoggedIn) {
      toast.error('Please sign in first')
      navigate('/login', { state: { from: window.location.pathname } })
      return true
    }
    return false
  }

  const handleAddCart = async () => {
    if (requireLogin()) return
    setActionLoading(true)
    try {
      await addToCart({
        cartNum: qty,
        productId: id,
        productAttrUnique: productValue?.unique || '',
      })
      bumpCart(qty)
      toast.success('Added to cart')
    } catch (e) {
      toast.error(e?.message || 'Could not add to cart')
    } finally {
      setActionLoading(false)
    }
  }

  const handleBuy = async () => {
    if (requireLogin()) return
    setActionLoading(true)
    try {
      const res = await addToCart({
        cartNum: qty,
        productId: id,
        productAttrUnique: productValue?.unique || '',
      })
      const cartId = res?.data?.id
      if (!cartId) throw new Error('Could not create order item')
      navigate(`/order/create?ids=${cartId}`)
    } catch (e) {
      toast.error(e?.message || 'Could not start checkout')
    } finally {
      setActionLoading(false)
    }
  }

  const handleFavorite = async () => {
    if (requireLogin()) return
    try {
      if (product.userCollect) {
        await deleteCollect({ productId: id, type: 'collect' })
        setProduct({ ...product, userCollect: false })
      } else {
        await addCollect({ productId: id, type: 'collect' })
        setProduct({ ...product, userCollect: true })
        toast.success('Added to favorites')
      }
    } catch (e) {
      toast.error(e?.message || 'Action failed')
    }
  }

  const isIntegral = product.isIntegral === 1

  return (
    <div className="container-wide py-6 lg:py-10">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 mb-5"
      >
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-square rounded-3xl bg-ink-50 overflow-hidden shadow-soft">
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIdx}
                src={imageUrl(images[imgIdx])}
                alt={product.storeName}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            {images.length > 1 && (
              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/55 text-white text-xs backdrop-blur">
                {imgIdx + 1} / {images.length}
              </div>
            )}
          </div>
          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-6 gap-2">
              {images.slice(0, 6).map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden bg-ink-50 transition ${
                    i === imgIdx
                      ? 'ring-2 ring-brand-500 ring-offset-2'
                      : 'hover:opacity-80'
                  }`}
                >
                  <img
                    src={imageUrl(src)}
                    alt={`Thumbnail ${i + 1}`}
                    className="h-full w-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info / actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5 lg:sticky lg:top-[100px] self-start"
        >
          {product.isGood === 1 && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-brand-gradient text-white mb-3">
              Editor's pick
            </span>
          )}
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900 leading-tight">
            {product.storeName}
          </h1>
          {product.storeInfo && (
            <p className="mt-2 text-sm text-ink-500">{product.storeInfo}</p>
          )}

          <div className="mt-5 flex items-baseline gap-3">
            {isIntegral ? (
              <span className="text-4xl font-bold text-gradient">
                {product.integral} <span className="text-base">pts</span>
              </span>
            ) : (
              <>
                <span className="text-4xl font-bold text-rose-500">
                  {prettyPrice(product.price)}
                </span>
                {Number(product.otPrice) > Number(product.price) && (
                  <span className="text-base text-ink-400 line-through">
                    {prettyPrice(product.otPrice)}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink-500">
            <span>
              <strong className="text-ink-900">{product.sales || 0}</strong> sold
            </span>
            <span>
              <strong className="text-ink-900">{product.browse || 0}</strong> views
            </span>
            <span>
              Stock <strong className="text-ink-900">{product.stock || 0}</strong>
            </span>
          </div>

          {/* Perks */}
          <div className="mt-6 grid grid-cols-3 gap-2">
            <Perk icon={<Truck className="h-4 w-4" />} label="Free shipping" />
            <Perk icon={<ShieldCheck className="h-4 w-4" />} label="Authentic" />
            <Perk icon={<RotateCcw className="h-4 w-4" />} label="30-day return" />
          </div>

          {/* Quantity */}
          {!isIntegral && (
            <div className="mt-6 flex items-center gap-4">
              <span className="text-sm text-ink-700">Quantity</span>
              <Stepper value={qty} onChange={setQty} min={1} max={Math.max(1, product.stock || 99)} />
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="lg"
              className="flex-1 min-w-[160px]"
              iconLeft={<ShoppingCart className="h-4 w-4" />}
              loading={actionLoading}
              onClick={handleAddCart}
            >
              Add to cart
            </Button>
            <Button
              size="lg"
              className="flex-1 min-w-[160px]"
              loading={actionLoading}
              onClick={handleBuy}
            >
              Buy now
            </Button>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleFavorite}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm transition ${
                product.userCollect
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${product.userCollect ? 'fill-rose-500' : ''}`}
              />
              {product.userCollect ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={() => toast('Support is coming soon')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm bg-ink-50 text-ink-700 hover:bg-ink-100"
            >
              <MessageCircle className="h-4 w-4" /> Customer support
            </button>
          </div>
        </motion.div>
      </div>

      {/* Description */}
      {product.description && (
        <div className="mt-14 max-w-3xl mx-auto">
          <div className="border-b border-ink-200 pb-3 mb-6">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600">
              The story
            </p>
            <h3 className="mt-1 text-2xl font-bold text-ink-900">
              Product details
            </h3>
          </div>
          <div
            className="prose prose-sm md:prose-base max-w-none [&_img]:rounded-2xl [&_img]:my-3 [&_img]:w-full [&_img]:max-w-2xl [&_img]:mx-auto"
            dangerouslySetInnerHTML={{
              __html: rewriteHtmlImages(product.description),
            }}
          />
        </div>
      )}
    </div>
  )
}

function Perk({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 py-3 rounded-2xl bg-ink-50 text-ink-700">
      <span className="text-brand-600">{icon}</span>
      <span className="text-[11px] font-medium text-center">{label}</span>
    </div>
  )
}
