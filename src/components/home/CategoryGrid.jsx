import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { imageUrl } from '@/lib/format'

export default function CategoryGrid({ menus = [] }) {
  if (!menus.length) return null

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-4">
      {menus.slice(0, 8).map((m, i) => {
        const target = resolveTarget(m)
        return (
          <motion.div
            key={m.id ?? i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link
              to={target}
              className="group flex flex-col items-center gap-2 p-4 rounded-3xl bg-white border border-ink-100 shadow-soft hover:shadow-luxe hover:-translate-y-0.5 transition"
            >
              <div className="h-16 w-16 rounded-2xl bg-brand-gradient-soft flex items-center justify-center overflow-hidden group-hover:scale-105 transition">
                {m.pic ? (
                  <img
                    src={imageUrl(m.pic)}
                    alt={m.name}
                    className="h-10 w-10 object-contain"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                ) : (
                  <span className="text-xl font-bold text-gradient">
                    {String(m.name || '?').slice(0, 1)}
                  </span>
                )}
              </div>
              <span className="text-[13px] font-medium text-ink-800 text-center line-clamp-1 max-w-full">
                {m.name}
              </span>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}

function resolveTarget(menu) {
  if (!menu) return '/'
  const url = menu.url || ''
  if (url.startsWith('/productList')) return '/products'
  if (url === '/' || !url) return '/products'
  return url.startsWith('/') ? url : `/${url}`
}
