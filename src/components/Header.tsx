import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, ShoppingCart, X } from 'lucide-react'
import { useCart } from '../store/cart-context'
import CartDrawer from './CartDrawer'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/store', label: 'Pet Store' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function CartBadge({ count }: { count: number }) {
  return (
    <span className="relative inline-flex" aria-hidden="true">
      <ShoppingCart className="h-5 w-5" strokeWidth={2.25} />
      {count > 0 && (
        <span className="absolute -right-2.5 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-bark-900">
          {count}
        </span>
      )}
    </span>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { count } = useCart()
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream-50/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1120px] px-10 sm:px-16 items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img src="/aleefy-logo.png" alt="Aleefy Pet Clinic" className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${
                pathname === item.to
                  ? 'bg-primary text-on-primary shadow-sunny'
                  : 'text-ink-soft hover:bg-cream-200 hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            className="relative ml-3 inline-flex items-center rounded-xl p-1 text-ink transition hover:text-bark-700"
            aria-label={`Cart, ${count} items`}
            onClick={() => setCartOpen(true)}
          >
            <CartBadge count={count} />
          </button>
        </nav>

        <button
          className="p-1 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 gap-1 pb-4 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3 font-bold ${
                pathname === item.to ? 'bg-primary text-on-primary' : 'bg-surface text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setOpen(false)
              setCartOpen(true)
            }}
            className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-left font-bold text-ink"
          >
            <CartBadge count={count} />
            Cart
          </button>
        </nav>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  )
}
