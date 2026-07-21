import { Link } from 'react-router-dom'
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { to: '/products', label: 'All products' },
      { to: '/category', label: 'Categories' },
      { to: '/products?news=1', label: 'New arrivals' },
      { to: '/products?integral=1', label: 'Points store' },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/account', label: 'My account' },
      { to: '/order/list', label: 'Orders' },
      { to: '/account/favorites', label: 'Favorites' },
      { to: '/account/wallet', label: 'Wallet' },
    ],
  },
  {
    title: 'Support',
    links: [
      { to: '/search', label: 'Find a product' },
      { to: '/account/addresses', label: 'Address book' },
      { to: '/account/change-password', label: 'Account security' },
      { to: '#', label: 'Returns & refunds' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink-900 text-ink-300">
      <div className="container-wide py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-xl bg-brand-gradient flex items-center justify-center">
                <span className="text-white font-black text-lg leading-none">L</span>
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Luxe Mart
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-sm">
              Curated premium goods — phones, fashion, jewelry & home essentials.
              Member rewards on every order.
            </p>
            <form
              className="mt-6 flex items-center max-w-sm"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
                <input
                  type="email"
                  placeholder="Your email for early drops"
                  className="w-full h-11 pl-10 pr-3 rounded-l-full bg-ink-800 border border-ink-700 text-sm text-white placeholder:text-ink-500 outline-none focus:border-brand-400"
                />
              </div>
              <button className="h-11 px-5 rounded-r-full bg-brand-gradient text-white text-sm font-semibold">
                Subscribe
              </button>
            </form>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon><Instagram className="h-4 w-4" /></SocialIcon>
              <SocialIcon><Twitter className="h-4 w-4" /></SocialIcon>
              <SocialIcon><Youtube className="h-4 w-4" /></SocialIcon>
            </div>
          </div>

          {/* Link columns */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-white">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-ink-400 hover:text-white transition"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink-800 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-ink-500">
          <p>© {new Date().getFullYear()} Luxe Mart. All rights reserved.</p>
          <p>Crafted with ✦ for a premium shopping experience.</p>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ children }) {
  return (
    <a
      href="#"
      className="h-9 w-9 rounded-full bg-ink-800 hover:bg-brand-gradient hover:text-white text-ink-400 flex items-center justify-center transition"
      onClick={(e) => e.preventDefault()}
    >
      {children}
    </a>
  )
}
