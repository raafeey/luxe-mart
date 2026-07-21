import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, Sparkles, Tag, Star, Clock } from 'lucide-react'
import { getProductList } from '@/api/product'
import ProductGrid from '@/components/product/ProductGrid'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'
import { PAGE_SIZE } from '@/lib/constants'
import { cn } from '@/lib/cn'

const TABS = [
  { key: 'comprehensive', label: 'Featured', Icon: Sparkles },
  { key: 'price', label: 'Price', Icon: Tag },
  { key: 'news', label: 'New arrivals', Icon: Clock },
  { key: 'popular', label: 'Best sellers', Icon: Star },
]

export default function ProductList() {
  const [params] = useSearchParams()
  const sid = params.get('sid') || ''
  const integral = params.get('integral') || ''
  const keyword = params.get('keyword') || ''
  const newsParam = params.get('news') || ''

  const [tab, setTab] = useState(newsParam ? 'news' : 'comprehensive')
  const [priceOrder, setPriceOrder] = useState('')
  const [list, setList] = useState([])
  const [limit, setLimit] = useState(PAGE_SIZE * 2)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [reachedEnd, setReachedEnd] = useState(false)

  useEffect(() => {
    setList([])
    setLimit(PAGE_SIZE * 2)
    setReachedEnd(false)
  }, [tab, priceOrder, sid, keyword, integral])

  useEffect(() => {
    let mounted = true
    const fetchProducts = async () => {
      const isFirstPage = limit === PAGE_SIZE * 2
      isFirstPage ? setLoading(true) : setLoadingMore(true)
      try {
        const q = { limit }
        if (sid) q.sid = sid
        if (integral) q.isIntegral = 1
        if (keyword) q.keyword = keyword

        if (tab === 'price') q.priceOrder = priceOrder || 'asc'
        else if (tab === 'news') q.news = 1

        const res = await getProductList(q)
        const content = res?.data?.list ?? res?.data?.content ?? res?.data ?? []
        if (!mounted) return
        setList(content)
        if (content.length < limit) setReachedEnd(true)
      } catch {
        if (mounted) setList([])
      } finally {
        if (!mounted) return
        setLoading(false)
        setLoadingMore(false)
      }
    }
    fetchProducts()
    return () => {
      mounted = false
    }
  }, [tab, priceOrder, sid, keyword, integral, limit])

  const onTabClick = (key) => {
    if (key === tab && key === 'price') {
      setPriceOrder((p) => (p === 'asc' ? 'desc' : 'asc'))
    } else {
      setTab(key)
      if (key === 'price') setPriceOrder('asc')
    }
  }
  const loadMore = () => setLimit((l) => l + PAGE_SIZE * 2)

  const headerTitle = keyword
    ? `Results for "${keyword}"`
    : integral
      ? 'Points store'
      : 'All products'

  return (
    <div className="container-wide py-8 lg:py-10">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
          Shop
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900">
          {headerTitle}
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          {list.length > 0 && `${list.length} products shown`}
          {keyword && ` for "${keyword}"`}
        </p>
      </motion.div>

      {/* Sort toolbar */}
      <div className="sticky top-[72px] z-20 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 bg-[#FAFAFA]/85 backdrop-blur-md py-3 mb-6 border-y border-ink-100 lg:border-none lg:rounded-2xl lg:bg-white lg:shadow-soft lg:py-3 lg:px-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TABS.map(({ key, label, Icon }) => {
            const active = tab === key
            return (
              <button
                key={key}
                onClick={() => onTabClick(key)}
                className={cn(
                  'h-10 px-4 inline-flex items-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition shrink-0',
                  active
                    ? 'bg-brand-gradient text-white shadow-luxe'
                    : 'bg-ink-50 text-ink-700 hover:bg-ink-100',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
                {key === 'price' && active && (
                  priceOrder === 'asc' ? (
                    <ArrowUp className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDown className="h-3.5 w-3.5" />
                  )
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <ProductGrid loading cols={4} skeletonCount={12} />
      ) : list.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try a different filter or keyword."
        />
      ) : (
        <>
          <ProductGrid
            products={list}
            cols={4}
            isIntegral={Boolean(integral)}
          />
          <div className="mt-10 flex justify-center">
            {reachedEnd ? (
              <p className="text-sm text-ink-400">— You've reached the end —</p>
            ) : (
              <Button
                variant="subtle"
                size="lg"
                loading={loadingMore}
                onClick={loadMore}
              >
                Load more products
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
