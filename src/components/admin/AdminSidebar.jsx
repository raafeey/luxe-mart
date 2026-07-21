import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Package, FolderTree, ShoppingCart,
  Image, LogOut, Sparkles, Menu, X,
} from 'lucide-react'
import { useState } from 'react'

const links = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', Icon: Package },
  { to: '/admin/categories', label: 'Categories', Icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', Icon: ShoppingCart },
  { to: '/admin/banners', label: 'Banners', Icon: Image },
]

export default function AdminSidebar({ onClose }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-brand-600 text-white shadow-lg shadow-brand-200'
        : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
    }`

  return (
    <>
      {/* Mobile backdrop */}
      <div className="lg:hidden fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      <aside className="fixed lg:sticky top-0 left-0 z-50 lg:z-0 h-full w-72 bg-white border-r border-ink-100 flex flex-col">
        <div className="p-6">
          <NavLink to="/" className="inline-flex items-center gap-2 mb-2">
            <span className="h-9 w-9 rounded-xl bg-brand-gradient flex items-center justify-center text-white font-black text-sm">
              L
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              <span className="text-gradient">Luxe</span> Mart
            </span>
          </NavLink>
          <div className="flex items-center gap-2 px-3 py-2 mt-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            Admin panel
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {links.map(({ to, label, Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass} onClick={onClose}>
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-ink-100">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition"
          >
            <LogOut className="h-4 w-4" />
            Back to store
          </NavLink>
        </div>
      </aside>
    </>
  )
}
