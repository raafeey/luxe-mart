import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Heart,
  Wallet,
  MapPin,
  KeyRound,
  Package,
} from 'lucide-react'
import { useUserStore } from '@/stores/userStore'
import { useUiStore } from '@/stores/uiStore'
import { logout } from '@/api/auth'
import { toast } from 'sonner'
import { cn } from '@/lib/cn'

const PRIMARY = [
  { to: '/', label: 'Home', exact: true },
  { to: '/products', label: 'Shop' },
  { to: '/category', label: 'Categories' },
]

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { token, user, reset } = useUserStore()
  const cartCount = useUiStore((s) => s.cartCount)

  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setAccountOpen(false)
  }, [location.pathname])

  const onSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return navigate('/search')
    navigate(`/products?keyword=${encodeURIComponent(query.trim())}`)
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch {}
    reset()
    toast.success('Signed out')
    setAccountOpen(false)
    navigate('/')
  }

  return (
    <>
      {/* Promo strip */}
      <div className="hidden md:block bg-ink-900 text-white text-[11px]">
        <div className="container-wide flex items-center justify-between py-2">
          <p className="opacity-80">
            ✦ Free shipping on orders over ¥199 · 30-day easy returns
          </p>
          <div className="flex items-center gap-5 opacity-80">
            <span>Help</span>
            <span>EN / 中文</span>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 transition-all',
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-soft border-b border-ink-100'
            : 'bg-white border-b border-ink-100',
        )}
      >
        <div className="container-wide flex items-center gap-4 py-3 lg:py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="Luxe Mart home"
          >
            <span className="h-9 w-9 rounded-xl bg-brand-gradient flex items-center justify-center shadow-luxe">
              <span className="text-white font-black text-lg leading-none">L</span>
            </span>
            <span className="text-lg lg:text-xl font-extrabold tracking-tight">
              <span className="text-gradient">Luxe</span>{' '}
              <span className="text-ink-900">Mart</span>
            </span>
          </Link>

          {/* Primary nav */}
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {PRIMARY.map((p) => (
              <NavLink
                key={p.to}
                to={p.to}
                end={p.exact}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-2 rounded-full text-sm font-medium transition',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-700 hover:bg-ink-50',
                  )
                }
              >
                {p.label}
              </NavLink>
            ))}
          </nav>

          {/* Search bar */}
          <form
            onSubmit={onSearch}
            className="hidden md:flex flex-1 max-w-lg ml-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands, categories…"
                className="w-full h-11 pl-10 pr-32 rounded-full bg-ink-50 border border-transparent text-sm focus:bg-white focus:border-brand-300 outline-none transition"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-9 px-5 rounded-full bg-brand-gradient text-white text-sm font-medium hover:shadow-luxe transition"
              >
                Search
              </button>
            </div>
          </form>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => navigate('/search')}
              className="md:hidden h-10 w-10 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center text-ink-700"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/cart"
              className="relative h-10 w-10 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center text-ink-700"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-[10px] text-white font-bold flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Account */}
            {token ? (
              <div className="relative">
                <button
                  onClick={() => setAccountOpen((o) => !o)}
                  className="hidden md:flex h-10 items-center gap-2 px-3 rounded-full bg-ink-50 hover:bg-ink-100 text-ink-800 text-sm font-medium"
                >
                  <span className="h-7 w-7 rounded-full bg-brand-gradient text-white font-bold flex items-center justify-center text-xs">
                    {(user?.nickname || 'L').slice(0, 1).toUpperCase()}
                  </span>
                  <span className="max-w-[110px] truncate">
                    {user?.nickname || 'Account'}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-ink-500" />
                </button>

                <button
                  onClick={() => navigate('/account')}
                  className="md:hidden h-10 w-10 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center"
                  aria-label="Account"
                >
                  <User className="h-5 w-5 text-ink-700" />
                </button>

                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-ink-100 shadow-luxe overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 bg-brand-gradient-soft border-b border-ink-100">
                        <p className="text-xs text-ink-500">Signed in as</p>
                        <p className="text-sm font-semibold text-ink-900 truncate">
                          {user?.nickname || 'Member'}
                        </p>
                      </div>
                      <DropdownItem to="/account" icon={<User className="h-4 w-4" />}>
                        Account overview
                      </DropdownItem>
                      <DropdownItem to="/order/list" icon={<Package className="h-4 w-4" />}>
                        My orders
                      </DropdownItem>
                      <DropdownItem to="/account/favorites" icon={<Heart className="h-4 w-4" />}>
                        Favorites
                      </DropdownItem>
                      <DropdownItem to="/account/wallet" icon={<Wallet className="h-4 w-4" />}>
                        Wallet
                      </DropdownItem>
                      <DropdownItem to="/account/addresses" icon={<MapPin className="h-4 w-4" />}>
                        Addresses
                      </DropdownItem>
                      <DropdownItem to="/account/change-password" icon={<KeyRound className="h-4 w-4" />}>
                        Change password
                      </DropdownItem>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-3 border-t border-ink-100 text-sm text-rose-600 hover:bg-rose-50 inline-flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden md:inline-flex h-10 items-center px-4 rounded-full text-sm font-medium text-ink-700 hover:bg-ink-50"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="hidden md:inline-flex h-10 items-center px-4 rounded-full text-sm font-semibold bg-brand-gradient text-white shadow-luxe hover:shadow-glow transition"
                >
                  Join
                </Link>
                <Link
                  to="/login"
                  className="md:hidden h-10 w-10 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center"
                  aria-label="Sign in"
                >
                  <User className="h-5 w-5 text-ink-700" />
                </Link>
              </>
            )}

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden h-10 w-10 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center"
              aria-label="Menu"
            >
              <Menu className="h-5 w-5 text-ink-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-ink-900/40 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-luxe md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-ink-100">
                <span className="font-semibold text-ink-900">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 rounded-full bg-ink-50 flex items-center justify-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-2">
                {PRIMARY.map((p) => (
                  <NavLink
                    key={p.to}
                    to={p.to}
                    end={p.exact}
                    className={({ isActive }) =>
                      cn(
                        'block px-5 py-3.5 text-sm font-medium border-l-4',
                        isActive
                          ? 'bg-brand-50 text-brand-700 border-brand-500'
                          : 'text-ink-800 hover:bg-ink-50 border-transparent',
                      )
                    }
                  >
                    {p.label}
                  </NavLink>
                ))}
                <div className="my-2 mx-5 h-px bg-ink-100" />
                {token ? (
                  <>
                    <NavLink to="/account" className="block px-5 py-3 text-sm text-ink-800 hover:bg-ink-50">
                      Account
                    </NavLink>
                    <NavLink to="/order/list" className="block px-5 py-3 text-sm text-ink-800 hover:bg-ink-50">
                      My orders
                    </NavLink>
                    <NavLink to="/account/favorites" className="block px-5 py-3 text-sm text-ink-800 hover:bg-ink-50">
                      Favorites
                    </NavLink>
                    <NavLink to="/account/wallet" className="block px-5 py-3 text-sm text-ink-800 hover:bg-ink-50">
                      Wallet
                    </NavLink>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-5 py-3 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <div className="px-5 py-3 space-y-2">
                    <Link
                      to="/login"
                      className="block w-full h-10 leading-10 text-center rounded-full bg-ink-50 text-ink-800 text-sm font-medium"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full h-10 leading-10 text-center rounded-full bg-brand-gradient text-white text-sm font-semibold"
                    >
                      Join now
                    </Link>
                  </div>
                )}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function DropdownItem({ to, icon, children }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-800 hover:bg-ink-50"
    >
      <span className="text-ink-500">{icon}</span>
      {children}
    </Link>
  )
}
