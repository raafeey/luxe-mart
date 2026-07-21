import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { imageUrl, prettyPrice } from '@/lib/format'

export default function LikeFeed({ items = [] }) {
  if (!items.length) return null
  return (
    <div className="no-scrollbar overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
      <div className="flex gap-5 w-max">
        {items.map((it, i) => (
          <motion.div
            key={it.id ?? i}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="w-56 shrink-0"
          >
            <Link
              to={`/product/${it.id}`}
              className="block rounded-3xl bg-white border border-ink-100 overflow-hidden shadow-soft hover:shadow-luxe hover:-translate-y-0.5 transition"
            >
              <div className="relative aspect-[4/5] bg-ink-50">
                <img
                  src={imageUrl(it.image)}
                  alt={it.storeName}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500 text-white text-[10px] font-semibold">
                  <Heart className="h-3 w-3 fill-white" /> Loved
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="text-sm font-medium text-ink-900 line-clamp-2 min-h-[2.5rem]">
                  {it.storeName}
                </h3>
                <p className="text-[11px] text-ink-500 line-clamp-1">
                  {it.storeInfo}
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-base font-bold text-rose-500">
                    {prettyPrice(it.price)}
                  </span>
                  {it.otPrice && Number(it.otPrice) > Number(it.price) && (
                    <span className="text-xs text-ink-400 line-through">
                      {prettyPrice(it.otPrice)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
