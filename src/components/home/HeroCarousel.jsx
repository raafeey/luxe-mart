import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { imageUrl } from '@/lib/format'

export default function HeroCarousel({ slides = [], auto = 5000 }) {
  const [idx, setIdx] = useState(0)
  const total = slides.length

  useEffect(() => {
    if (total <= 1) return
    const t = setInterval(() => setIdx((i) => (i + 1) % total), auto)
    return () => clearInterval(t)
  }, [total, auto])

  const active = slides[idx] ?? null

  return (
    <section className="container-wide mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main hero */}
        <div className="lg:col-span-8 relative h-[300px] md:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden shadow-luxe bg-brand-gradient">
          <AnimatePresence initial={false} mode="popLayout">
            {active && (
              <motion.img
                key={active?.id ?? idx}
                src={imageUrl(active.pic)}
                alt={active?.name || ''}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur w-fit mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase">
                Featured collection
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] drop-shadow-md max-w-2xl">
              {active?.name || 'Delicious finds, delivered.'}
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/90 max-w-lg">
              Premium goods from electronics to fashion — curated by editors,
              shipped fast.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-ink-900 font-semibold hover:scale-[1.02] transition shadow-soft"
              >
                Shop the drop <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/category"
                className="inline-flex items-center h-12 px-6 rounded-full bg-white/15 backdrop-blur text-white font-medium border border-white/30 hover:bg-white/25 transition"
              >
                Browse categories
              </Link>
            </div>
            {total > 1 && (
              <div className="mt-5 flex gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? 'w-8 bg-white' : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Side promo cards */}
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-100 via-amber-50 to-rose-50 p-6 lg:h-[230px] flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-amber-700">
                Member offers
              </p>
              <h3 className="mt-2 text-xl lg:text-2xl font-bold text-ink-900 leading-tight">
                Earn points on every order
              </h3>
            </div>
            <Link
              to="/register"
              className="text-sm font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
            >
              Join the club <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 p-6 lg:h-[230px] text-white flex flex-col justify-between">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-80">
                New drops weekly
              </p>
              <h3 className="mt-2 text-xl lg:text-2xl font-bold leading-tight">
                Up to 30% off — limited
              </h3>
            </div>
            <Link
              to="/products?news=1"
              className="text-sm font-semibold inline-flex items-center gap-1 hover:opacity-90"
            >
              Shop new arrivals <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
