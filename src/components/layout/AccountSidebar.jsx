import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Wallet,
  Heart,
  Footprints,
  MapPin,
  KeyRound,
} from 'lucide-react'
import { cn } from '@/lib/cn'

const ITEMS = [
  { to: '/account', label: 'Overview', Icon: LayoutDashboard, exact: true },
  { to: '/order/list', label: 'My orders', Icon: Package },
  { to: '/account/wallet', label: 'Wallet', Icon: Wallet },
  { to: '/account/favorites', label: 'Favorites', Icon: Heart },
  { to: '/account/footprints', label: 'Recently viewed', Icon: Footprints },
  { to: '/account/addresses', label: 'Address book', Icon: MapPin },
  { to: '/account/change-password', label: 'Security', Icon: KeyRound },
]

export default function AccountSidebar() {
  return (
    <aside className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden lg:sticky lg:top-[100px]">
      <div className="px-4 py-3 border-b border-ink-100">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-ink-500">
          My account
        </p>
      </div>
      <nav className="p-2">
        {ITEMS.map(({ to, label, Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition',
                isActive
                  ? 'bg-brand-gradient-soft text-brand-700'
                  : 'text-ink-700 hover:bg-ink-50',
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
