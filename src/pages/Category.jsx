import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCategories } from '@/api/category'
import { imageUrl, prettyPrice } from '@/lib/format'
import Skeleton from '@/components/ui/Skeleton'
import EmptyState from '@/components/ui/EmptyState'
import { cn } from '@/lib/cn'

export default function Category() {
  const navigate = useNavigate()
  const [tree, setTree] = useState([])
  const [activeIdx, setActiveIdx] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getCategories()
      .then((res) => mounted && setTree(res?.data ?? []))
      .catch(() => {})
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [])

  const right = useMemo(() => {
    if (!tree.length) return { children: [], products: [] }
    const active = tree[activeIdx]
    if (!active) return { children: [], products: [] }
    const children = (active.children || []).filter((c) => c.pid === active.id)
    return {
      children: children.length ? children : active.children || [],
      products: active.products || [],
    }
  }, [tree, activeIdx])

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="mb-7">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
          Browse
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900">
          All categories
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Pick a category on the left, then drill into a subcategory.
        </p>
      </div>

      {loading ? (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-12 rounded-2xl" />
            ))}
          </div>
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-3xl" />
            ))}
          </div>
        </div>
      ) : !tree.length ? (
        <EmptyState title="No categories" />
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left rail */}
          <aside className="lg:col-span-3">
            <div className="rounded-3xl bg-white border border-ink-100 shadow-soft p-2 lg:sticky lg:top-[100px] max-h-[80vh] overflow-y-auto no-scrollbar">
              {tree.map((cat, i) => {
                const active = i === activeIdx
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveIdx(i)}
                    className={cn(
                      'w-full px-4 py-3 rounded-2xl text-sm font-medium text-left transition',
                      active
                        ? 'bg-brand-gradient-soft text-brand-700 border-l-4 border-brand-500'
                        : 'text-ink-700 hover:bg-ink-50 border-l-4 border-transparent',
                    )}
                  >
                    <span className="line-clamp-1">
                      {cat.cateName || cat.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Right panel */}
          <section className="lg:col-span-9">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl bg-white border border-ink-100 shadow-soft p-6"
            >
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink-400">
                  Subcategories
                </p>
                <h2 className="mt-1 text-2xl font-bold text-ink-900">
                  {tree[activeIdx]?.cateName || tree[activeIdx]?.name}
                </h2>
              </div>
              {right.children.length === 0 && right.products.length === 0 ? (
                <div className="py-16 text-center text-sm text-ink-400">
                  Empty category — check back soon.
                </div>
              ) : (
                <>
                  {/* Subcategories */}
                  {right.children.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                      {right.children.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => navigate(`/products?sid=${sub.id}`)}
                          className="group flex flex-col items-center gap-2 p-4 rounded-3xl bg-ink-50 hover:bg-brand-gradient-soft transition"
                        >
                          <div className="h-20 w-20 rounded-2xl bg-white overflow-hidden flex items-center justify-center shadow-soft group-hover:scale-105 transition">
                            {sub.pic || sub.icon ? (
                              <img
                                src={imageUrl(sub.pic || sub.icon)}
                                alt={sub.cateName || sub.name}
                                className="h-full w-full object-cover"
                                onError={(e) => (e.currentTarget.style.display = 'none')}
                              />
                            ) : (
                              <span className="text-xl font-bold text-gradient">
                                {(sub.cateName || sub.name || '?').slice(0, 1)}
                              </span>
                            )}
                          </div>
                          <span className="text-sm font-medium text-ink-700 line-clamp-2 text-center group-hover:text-brand-700">
                            {sub.cateName || sub.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  {/* Products in this category */}
                  {right.products.length > 0 && (
                    <>
                      {right.children.length > 0 && (
                        <div className="mb-4">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-400">Products</p>
                        </div>
                      )}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {right.products.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => navigate(`/product/${p.id}`)}
                            className="group text-left rounded-3xl bg-white border border-ink-100 overflow-hidden hover:border-brand-300 hover:shadow-md transition"
                          >
                            <div className="aspect-square bg-ink-50 overflow-hidden">
                              <img
                                src={imageUrl(p.image)}
                                alt={p.name || p.store_name}
                                className="h-full w-full object-cover group-hover:scale-105 transition"
                                onError={(e) => (e.currentTarget.style.display = 'none')}
                              />
                            </div>
                            <div className="p-3">
                              <h3 className="text-xs font-medium text-ink-900 line-clamp-2 leading-snug">
                                {p.name || p.store_name}
                              </h3>
                              <div className="mt-1.5 flex items-baseline justify-between">
                                <span className="text-sm font-bold text-rose-500">{prettyPrice(p.price)}</span>
                                {(p.sales || 0) > 0 && (
                                  <span className="text-[10px] text-ink-400">{p.sales} sold</span>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </motion.div>
          </section>
        </div>
      )}
    </div>
  )
}
