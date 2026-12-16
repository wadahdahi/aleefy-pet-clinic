import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ShoppingCart, X } from 'lucide-react'
import { useCart } from '../store/cart-context'
import ProductThumb from './ProductThumb'
import { money } from '../lib/format'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { lines, count, total, add, remove } = useCart()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Cart">
      <button
        className="absolute inset-0 h-full w-full cursor-default bg-bark-900/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close cart"
        tabIndex={-1}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-cream-50 shadow-lift">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold">
            Your cart{' '}
            {count > 0 && (
              <span className="ml-1 rounded-full bg-sunny-100 px-2.5 py-0.5 text-sm text-sunny-600">
                {count}
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-xl leading-none text-ink-soft hover:text-ink"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="grid justify-items-center gap-3 py-16 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-cream-200 text-ink-soft">
                <ShoppingCart className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="font-bold">Your cart is empty</p>
              <p className="text-sm text-ink-soft">Add a treat or two from the store.</p>
              <Link
                to="/store"
                onClick={onClose}
                className="mt-2 rounded-2xl bg-primary px-5 py-2.5 text-sm font-bold text-on-primary shadow-sunny"
              >
                Browse the store
              </Link>
            </div>
          ) : (
            <ul className="grid gap-3">
              {lines.map((line) => (
                <li key={line.product.id} className="flex items-center gap-3">
                  <ProductThumb product={line.product} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{line.product.name}</p>
                    <p className="text-xs text-ink-soft">
                      {money(line.product.price)} × {line.qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => remove(line.product.id)}
                      className="grid h-7 w-7 place-items-center rounded-lg bg-cream-200 text-sm font-bold hover:bg-sunny-100"
                      aria-label={`Remove one ${line.product.name}`}
                    >
                      −
                    </button>
                    <button
                      onClick={() => add(line.product)}
                      className="grid h-7 w-7 place-items-center rounded-lg bg-cream-200 text-sm font-bold hover:bg-sunny-100"
                      aria-label={`Add one ${line.product.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-bold">Total</span>
              <span className="font-display text-xl font-bold">{money(total)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={onClose}
              className="block w-full rounded-2xl bg-primary py-3 text-center font-bold text-on-primary shadow-sunny transition hover:bg-sunny-300"
            >
              Checkout
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="mt-2 block w-full rounded-2xl bg-cream-200 py-2.5 text-center text-sm font-bold text-ink-soft transition hover:text-ink"
            >
              View full cart
            </Link>
          </div>
        )}
      </aside>
    </div>,
    document.body,
  )
}
