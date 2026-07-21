import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Wallet,
  MapPin,
  Heart,
  Footprints,
  KeyRound,
  LogOut,
  ShoppingBag,
  Truck,
  PackageCheck,
  Star,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'
import AccountSidebar from '@/components/layout/AccountSidebar'
import { useUserStore } from '@/stores/userStore'
import { getUserInfo, logout } from '@/api/auth'
import { prettyPrice } from '@/lib/format'

const ORDER_TILES = [
  { type: 0, label: 'Unpaid', Icon: ShoppingBag, color: 'bg-amber-50 text-amber-600' },
  { type: 1, label: 'To ship', Icon: Truck, color: 'bg-sky-50 text-sky-600' },
  { type: 2, label: 'In transit', Icon: PackageCheck, color: 'bg-violet-50 text-violet-600' },
  { type: 3, label: 'To review', Icon: Star, color: 'bg-rose-50 text-rose-600' },
  { type: 4, label: 'Completed', Icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600' },
]

const QUICK = [
  { to: '/account/addresses', label: 'Address book', Icon: MapPin, color: 'from-emerald-400 to-teal-500' },
  { to: '/account/wallet', label: 'My wallet', Icon: Wallet, color: 'from-amber-400 to-orange-500' },
  { to: '/account/favorites', label: 'Favorites', Icon: Heart, color: 'from-rose-400 to-pink-500' },
  { to: '/account/footprints', label: 'Recently viewed', Icon: Footprints, color: 'from-violet-400 to-purple-500' },
  { to: '/account/change-password', label: 'Security', Icon: KeyRound, color: 'from-sky-400 to-indigo-500' },
]

export default function AccountIndex() {
  const navigate = useNavigate()
  const { user, setUser, reset } = useUserStore()

  useEffect(() => {
    let mounted = true
    getUserInfo()
      .then((res) => mounted && setUser(res?.data ?? null))
      .catch(() => {})
  }, [setUser])

  const handleLogout = async () => {
    try {
      await logout()
    } catch {}
    reset()
    toast.success('Signed out')
    navigate('/login')
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        {/* Main */}
        <div className="lg:col-span-9 space-y-6">
          {/* Hero card */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-brand-gradient text-white p-6 lg:p-8 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-3xl bg-white/20 backdrop-blur border-2 border-white/30 flex items-center justify-center text-3xl font-black shrink-0">
                  {(user?.nickname || 'L').slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">
                    Luxe member
                  </p>
                  <h1 className="mt-1 text-2xl lg:text-3xl font-extrabold truncate">
                    Hello, {user?.nickname || 'friend'}
                  </h1>
                  <p className="text-sm opacity-90 truncate">
                    {user?.phone || user?.account || 'Welcome to your account'}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 min-w-[280px]">
                <Stat label="Balance" value={prettyPrice(user?.nowMoney || 0)} />
                <Stat label="Coupons" value={user?.couponCount ?? 0} />
                <Stat label="Orders" value={user?.payCount ?? 0} />
                <Stat label="Points" value={user?.integral ?? 0} />
              </div>
            </div>
          </motion.div>

          {/* Order tiles */}
          <div className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
            <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink-900">My orders</h2>
              <Link
                to="/order/list"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-5 divide-x divide-ink-100">
              {ORDER_TILES.map(({ type, label, Icon, color }) => (
                <Link
                  key={type}
                  to={`/order/list?type=${type}`}
                  className="flex flex-col items-center gap-2 py-5 hover:bg-ink-50/60 transition"
                >
                  <span
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] lg:text-xs text-ink-700 font-medium text-center">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div>
            <h2 className="text-lg font-bold text-ink-900 mb-4">Quick actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {QUICK.map(({ to, label, Icon, color }) => (
                <Link
                  key={to}
                  to={to}
                  className="group rounded-3xl bg-white border border-ink-100 shadow-soft hover:shadow-luxe hover:-translate-y-0.5 transition overflow-hidden"
                >
                  <div className={`h-2 bg-gradient-to-r ${color}`} />
                  <div className="p-4 flex flex-col gap-2.5">
                    <span
                      className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${color} text-white flex items-center justify-center`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-ink-900">
                      {label}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="pt-2">
            <Button
              variant="outline"
              size="lg"
              onClick={handleLogout}
              iconLeft={<LogOut className="h-4 w-4" />}
            >
              Sign out
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/15 backdrop-blur border border-white/20 px-3 py-2.5 text-center">
      <p className="text-base lg:text-lg font-extrabold">{value}</p>
      <p className="text-[10px] opacity-80 mt-0.5">{label}</p>
    </div>
  )
}
