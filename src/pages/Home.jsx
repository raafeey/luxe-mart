import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react'
import { getHomeBundle } from '@/api/home'
import HeroCarousel from '@/components/home/HeroCarousel'
import CategoryGrid from '@/components/home/CategoryGrid'
import SectionHeader from '@/components/home/SectionHeader'
import LikeFeed from '@/components/home/LikeFeed'
import ProductGrid from '@/components/product/ProductGrid'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'

export default function Home() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getHomeBundle()
      .then((res) => mounted && setData(res.data || {}))
      .catch((e) => mounted && setError(e?.message || 'Could not reach the store'))
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [])

  const banner = data?.banner ?? []
  const menus = data?.menus ?? []
  const bastList = data?.bastList ?? []
  const benefit = data?.benefit ?? []
  const likeInfo = data?.likeInfo ?? []

  return (
    <div className="pb-10">
      {/* Hero */}
      <HeroCarousel slides={banner} />

      {/* Trust bar */}
      <section className="container-wide mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <TrustItem
            icon={<Truck className="h-5 w-5" />}
            title="Free shipping"
            subtitle="On orders over ¥199"
          />
          <TrustItem
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Authentic guarantee"
            subtitle="100% verified sellers"
          />
          <TrustItem
            icon={<RotateCcw className="h-5 w-5" />}
            title="30-day returns"
            subtitle="Hassle-free policy"
          />
          <TrustItem
            icon={<Headphones className="h-5 w-5" />}
            title="24/7 support"
            subtitle="We're always here"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="container-wide mt-14">
        <SectionHeader
          eyebrow="Shop by category"
          title="Find your next obsession"
          subtitle="Eight collections, hundreds of curated products."
          to="/category"
        />
        <CategoryGrid menus={menus} />
      </section>

      {/* Featured / Premium picks */}
      <section className="container-wide mt-16">
        <SectionHeader
          eyebrow="Editor's edit"
          title="Premium picks"
          subtitle="Hand-curated by our buyers — trending right now."
          to="/products"
        />
        {loading ? (
          <ProductGrid loading cols={4} skeletonCount={8} />
        ) : bastList.length ? (
          <ProductGrid products={bastList.slice(0, 8)} cols={4} />
        ) : error ? (
          <EmptyState
            title="Store is sleeping"
            description={error}
            action={
              <Button onClick={() => window.location.reload()}>
                Try again
              </Button>
            }
          />
        ) : (
          <EmptyState title="No products yet" />
        )}
      </section>

      {/* Splash CTA */}
      <section className="container-wide mt-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[2rem] bg-brand-gradient p-10 md:p-16 text-white overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur w-fit mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase">
                  Member exclusive
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
                Join Luxe Club —{' '}
                <span className="text-amber-200">earn points</span>
                <br /> on every order.
              </h2>
              <p className="mt-4 text-base md:text-lg text-white/90 max-w-lg">
                Tiered rewards, early access to drops, members-only pricing,
                and free express shipping after your second purchase.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center h-12 px-6 rounded-full bg-white text-brand-700 font-semibold hover:scale-[1.02] transition shadow-soft"
                >
                  Join the club
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center h-12 px-6 rounded-full bg-white/15 backdrop-blur text-white font-medium border border-white/30 hover:bg-white/25 transition"
                >
                  Continue browsing
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative h-64 w-64">
                <div className="absolute inset-0 rounded-full bg-white/15 blur-2xl" />
                <motion.div
                  initial={{ rotate: -8 }}
                  animate={{ rotate: 8 }}
                  transition={{
                    repeat: Infinity,
                    repeatType: 'reverse',
                    duration: 4,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 rounded-3xl bg-white/15 backdrop-blur border border-white/30 flex flex-col items-center justify-center"
                >
                  <span className="text-7xl font-black tracking-tighter">
                    30%
                  </span>
                  <span className="text-sm uppercase tracking-[0.2em] font-bold mt-2">
                    Save up to
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trending / benefit */}
      {benefit.length > 0 && (
        <section className="container-wide mt-16">
          <SectionHeader
            eyebrow="Trending now"
            title="What people are buying"
            to="/products"
          />
          <ProductGrid products={benefit.slice(0, 8)} cols={4} />
        </section>
      )}

      {/* Like feed */}
      {likeInfo.length > 0 && (
        <section className="container-wide mt-16">
          <SectionHeader
            eyebrow="For you"
            title="You'll love this"
            subtitle="Hand-picked recommendations based on what's hot."
          />
          <LikeFeed items={likeInfo} />
        </section>
      )}
    </div>
  )
}

function TrustItem({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white border border-ink-100 px-5 py-4 shadow-soft">
      <span className="h-10 w-10 rounded-2xl bg-brand-gradient-soft text-brand-700 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink-900 truncate">{title}</p>
        <p className="text-xs text-ink-500 truncate">{subtitle}</p>
      </div>
    </div>
  )
}
