import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, LayoutGrid, ShoppingCart, User } from 'lucide-react'
import { useUiStore } from '@/stores/uiStore'
import { cn } from '@/lib/cn'

const tabs = [
  { to: '/', label: 'Home', Icon: Home, exact: true },
  { to: '/category', label: 'Categories', Icon: LayoutGrid },
  { to: '/cart', label: 'Cart', Icon: ShoppingCart, badge: true },
  { to: '/account', label: 'Account', Icon: User },
]

export default function BottomTabBar() {
  const cartCount = useUiStore((s) => s.cartCount)

  return (
    <div className="sticky bottom-0 z-30 mt-auto safe-bottom pt-2 px-3">
      <div className="relative mx-auto max-w-[440px] rounded-full bg-white/90 backdrop-blur-xl border border-ink-100 shadow-luxe">
        <div className="grid grid-cols-4">
          {tabs.map(({ to, label, Icon, badge, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                cn(
                  'relative flex flex-col items-center justify-center py-2.5 text-[10px] font-medium transition',
                  isActive ? 'text-brand-600' : 'text-ink-400 hover:text-ink-700',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="tab-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="absolute top-1.5 h-1 w-8 rounded-full bg-brand-gradient"
                    />
                  )}
                  <div className="relative">
                    <Icon
                      className={cn(
                        'h-5 w-5 mb-0.5',
                        isActive && 'drop-shadow-[0_2px_6px_rgba(168,85,247,0.45)]',
                      )}
                    />
                    {badge && cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-[9px] text-white font-bold flex items-center justify-center">
                        {cartCount > 99 ? '99+' : cartCount}
                      </span>
                    )}
                  </div>
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}
