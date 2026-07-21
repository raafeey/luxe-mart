import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { imageUrl } from '@/lib/format'
import PriceTag from './PriceTag'
import { cn } from '@/lib/cn'

export default function ProductCard({ product, isIntegral = false, className }) {
  if (!product) return null
  const image = imageUrl(product.image)

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className={cn(
        'rounded-3xl bg-white border border-ink-100 overflow-hidden shadow-soft hover:shadow-luxe',
        className,
      )}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square bg-ink-50 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={product.storeName}
              loading="lazy"
              className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-brand-gradient-soft" />
          )}
          {product.isGood === 1 && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-gradient text-white">
              Featured
            </span>
          )}
        </div>
        <div className="p-3 space-y-1.5">
          <h3 className="text-sm font-medium text-ink-900 line-clamp-2 min-h-[2.5rem]">
            {product.storeName}
          </h3>
          {product.storeInfo && (
            <p className="text-[11px] text-ink-500 line-clamp-1">
              {product.storeInfo}
            </p>
          )}
          <div className="flex items-baseline justify-between pt-1">
            <PriceTag
              price={product.price}
              otPrice={product.otPrice}
              integral={product.integral}
              isIntegral={isIntegral && Number(product.integral) > 0}
              size="md"
            />
            {product.sales > 0 && (
              <span className="text-[10px] text-ink-400">
                {product.sales} sold
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
