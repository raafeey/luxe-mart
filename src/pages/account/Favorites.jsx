import { useEffect, useMemo, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'
import { getCollectList, deleteCollects } from '@/api/collect'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checkbox'
import EmptyState from '@/components/ui/EmptyState'
import Skeleton from '@/components/ui/Skeleton'
import AccountSidebar from '@/components/layout/AccountSidebar'
import { imageUrl, prettyPrice } from '@/lib/format'

export default function Favorites() {
  const { search, pathname } = useLocation()
  const type = useMemo(() => {
    if (pathname.includes('footprints')) return 'foot'
    const sp = new URLSearchParams(search)
    return sp.get('type') === 'foot' ? 'foot' : 'collect'
  }, [search, pathname])

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [limit, setLimit] = useState(20)
  const [editing, setEditing] = useState(false)
  const [selectedIds, setSelectedIds] = useState(new Set())

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await getCollectList({ type, limit, page: 1 })
      setItems(res?.data?.list ?? res?.data ?? [])
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    setSelectedIds(new Set())
    setEditing(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, limit])

  const toggle = (id) => {
    const n = new Set(selectedIds)
    n.has(id) ? n.delete(id) : n.add(id)
    setSelectedIds(n)
  }
  const allChecked = items.length > 0 && selectedIds.size === items.length

  const removeSelected = async () => {
    if (selectedIds.size === 0) return
    try {
      await deleteCollects({
        category: type,
        productIds: Array.from(selectedIds).join(','),
      })
      toast.success('Removed')
      fetchData()
    } catch (e) {
      toast.error(e?.message || 'Could not remove')
    }
  }

  const title = type === 'foot' ? 'Recently viewed' : 'My favorites'
  const subtitle =
    type === 'foot'
      ? 'Products you have checked out recently.'
      : 'A wishlist of premium things you have loved.'

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        <div className="lg:col-span-9">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">
                {title}
              </h1>
              <p className="mt-1 text-sm text-ink-500">{subtitle}</p>
            </div>
            {items.length > 0 && (
              <div className="flex items-center gap-2">
                {editing && (
                  <Button
                    variant="danger"
                    size="md"
                    iconLeft={<Trash2 className="h-4 w-4" />}
                    onClick={removeSelected}
                  >
                    Delete ({selectedIds.size})
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setEditing((e) => !e)}
                >
                  {editing ? 'Done' : 'Manage'}
                </Button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[4/5] rounded-3xl" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              title={
                type === 'foot' ? 'No recent products' : 'No favorites yet'
              }
              description="Save the items you love and find them here."
              action={
                <Link to="/products">
                  <Button>Browse the store</Button>
                </Link>
              }
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map((item, i) => {
                // The API nests product details under `product` and returns the
                // product id as `productId`/`product_id` (the top-level `id` is
                // the favorite record's id, not the product's).
                const pid = item.productId ?? item.product_id ?? item.pid ?? item.id
                const prod = item.product ?? item
                const name = prod.storeName ?? prod.store_name ?? item.storeName
                const image = prod.image ?? item.image
                const price = prod.price ?? item.price
                return (
                  <motion.div
                    key={pid ?? i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="relative"
                  >
                    {editing && (
                      <Checkbox
                        checked={selectedIds.has(pid)}
                        onChange={() => toggle(pid)}
                        className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur rounded-md p-1"
                      />
                    )}
                    <Link
                      to={`/product/${pid}`}
                      onClick={(e) => editing && e.preventDefault()}
                      className="block rounded-3xl bg-white border border-ink-100 overflow-hidden shadow-soft hover:shadow-luxe hover:-translate-y-0.5 transition"
                    >
                      <div className="aspect-square bg-ink-50">
                        <img
                          src={imageUrl(image)}
                          alt={name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <h3 className="text-sm font-medium text-ink-900 line-clamp-2 min-h-[2.5rem]">
                          {name}
                        </h3>
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-bold text-rose-500">
                            {prettyPrice(price)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}

          {items.length > 0 && items.length >= limit && (
            <div className="flex justify-center pt-8">
              <Button
                variant="subtle"
                size="lg"
                onClick={() => setLimit((l) => l + 12)}
              >
                Load more
              </Button>
            </div>
          )}

          {editing && items.length > 0 && (
            <div className="mt-6">
              <Checkbox
                checked={allChecked}
                onChange={() =>
                  allChecked
                    ? setSelectedIds(new Set())
                    : setSelectedIds(
                        new Set(
                          items.map(
                            (it) => it.productId ?? it.product_id ?? it.pid ?? it.id,
                          ),
                        ),
                      )
                }
                label={`Select all (${items.length})`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
