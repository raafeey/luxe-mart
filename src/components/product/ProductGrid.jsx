import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'

const COL_CLASS = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
}

export default function ProductGrid({
  products,
  loading = false,
  cols = 4,
  isIntegral = false,
  emptySlot,
  skeletonCount = 8,
  gap = 'gap-4 lg:gap-5',
}) {
  const colClass = COL_CLASS[cols] || COL_CLASS[4]

  if (loading) {
    return (
      <div className={`grid ${colClass} ${gap}`}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return emptySlot ?? null
  }

  return (
    <div className={`grid ${colClass} ${gap}`}>
      {products.map((p, i) => (
        <motion.div
          key={p.id ?? i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: Math.min(i * 0.025, 0.4), duration: 0.25 }}
        >
          <ProductCard product={p} isIntegral={isIntegral} />
        </motion.div>
      ))}
    </div>
  )
}
