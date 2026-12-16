import { ShoppingCart } from 'lucide-react'
import ProductThumb from '../components/ProductThumb'
import { LinkButton } from '../components/Button'
import { useCart } from '../store/cart-context'
import { money } from '../lib/format'

export default function Cart() {
  const { lines, count, total, add, remove, clear } = useCart()

  return (
    <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16 py-14">
      <div className="mb-8 grid gap-3">
        <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
          Cart
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Your cart</h1>
        <p className="text-ink-soft">
          {count === 0 ? 'It’s empty in here.' : `${count} item${count === 1 ? '' : 's'} ready to go.`}
        </p>
      </div>

      {lines.length === 0 ? (
        <div className="mx-auto grid max-w-lg justify-items-center gap-4 rounded-card border border-line bg-surface p-10 text-center shadow-soft">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-cream-200 text-ink-soft">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-bold">Nothing in the cart yet</h3>
          <p className="text-sm text-ink-soft">Treats, toys and essentials are waiting in the store.</p>
          <LinkButton to="/store">Browse the store</LinkButton>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <ul className="grid content-start gap-3">
            {lines.map((line) => (
              <li
                key={line.product.id}
                className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-soft"
              >
                <ProductThumb product={line.product} className="h-14 w-14 rounded-2xl text-2xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{line.product.name}</p>
                  <p className="text-xs text-ink-soft">
                    {line.product.category} · {money(line.product.price)} each
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => remove(line.product.id)}
                    className="grid h-8 w-8 place-items-center rounded-xl bg-cream-200 font-bold transition hover:bg-sunny-100"
                    aria-label={`Remove one ${line.product.name}`}
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-bold">{line.qty}</span>
                  <button
                    onClick={() => add(line.product)}
                    className="grid h-8 w-8 place-items-center rounded-xl bg-cream-200 font-bold transition hover:bg-sunny-100"
                    aria-label={`Add one ${line.product.name}`}
                  >
                    +
                  </button>
                </div>
                <span className="w-16 text-right font-display text-lg font-bold">
                  {money(line.qty * line.product.price)}
                </span>
              </li>
            ))}
            <li>
              <button
                onClick={clear}
                className="rounded-2xl bg-cream-200 px-4 py-2 text-sm font-bold text-ink-soft transition hover:text-ink"
              >
                Clear cart
              </button>
            </li>
          </ul>

          <aside className="h-fit rounded-card border border-line bg-surface p-6 shadow-soft lg:sticky lg:top-24">
            <h2 className="mb-4 text-lg font-bold">Summary</h2>
            <div className="grid gap-2 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Items</span>
                <span>{count}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Delivery</span>
                <span>Pay in store or on delivery</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <span className="font-bold">Total</span>
              <span className="font-display text-2xl font-bold">{money(total)}</span>
            </div>
            <LinkButton to="/checkout" className="mt-4 w-full">
              Proceed to checkout
            </LinkButton>
            <LinkButton to="/store" variant="secondary" size="sm" className="mt-2 w-full">
              Continue shopping
            </LinkButton>
          </aside>
        </div>
      )}
    </section>
  )
}
