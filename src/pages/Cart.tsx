import { Link } from 'react-router-dom'
import { useCart } from '../store/cart-context'

export default function Cart() {
  const { lines, count, total, add, remove, clear } = useCart()

  return (
    <section className="mx-auto w-[min(1120px,100%-2.5rem)] py-14">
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
        <div className="grid justify-items-start gap-4 rounded-card border border-line bg-surface p-10 shadow-soft">
          <span className="text-5xl">🛒</span>
          <h3 className="text-xl font-bold">Nothing in the cart yet</h3>
          <p className="text-sm text-ink-soft">Treats, toys and essentials are waiting in the store.</p>
          <Link
            to="/store"
            className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
          >
            Browse the store
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <ul className="grid content-start gap-3">
            {lines.map((line) => (
              <li
                key={line.product.id}
                className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-soft"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream-100 text-2xl">
                  {line.product.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{line.product.name}</p>
                  <p className="text-xs text-ink-soft">
                    {line.product.category} · ${line.product.price} each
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
                  ${line.qty * line.product.price}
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
              <span className="font-display text-2xl font-bold">${total}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-4 block w-full rounded-2xl bg-primary py-3 text-center font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
            >
              Proceed to checkout
            </Link>
            <Link
              to="/store"
              className="mt-2 block w-full rounded-2xl bg-cream-200 py-3 text-center text-sm font-bold text-ink-soft transition hover:text-ink"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
