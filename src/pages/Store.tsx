import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data'
import ProductCard from '../components/ProductCard'
import ProductThumb from '../components/ProductThumb'
import { useCart } from '../store/cart-context'
import { money } from '../lib/format'

export default function Store() {
  const [filter, setFilter] = useState('All')
  const { lines, count, total, remove, clear } = useCart()

  const categories = useMemo(() => ['All', ...new Set(products.map((p) => p.category))], [])
  const visible = filter === 'All' ? products : products.filter((p) => p.category === filter)

  return (
    <section className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 gap-8 py-14 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-8 grid gap-3">
          <span className="w-fit rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-leaf-600">
            Pet Store
          </span>
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Supplies your pet approves of</h1>
          <p className="text-ink-soft">Food, treats, toys and health essentials — vet-picked.</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${
                filter === c
                  ? 'bg-primary text-on-primary shadow-sunny'
                  : 'bg-surface text-ink-soft shadow-soft hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* cart panel */}
      <aside className="h-fit rounded-card border border-line bg-surface p-6 shadow-soft lg:sticky lg:top-24">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Your cart</h2>
          <span className="rounded-full bg-sunny-100 px-2.5 py-0.5 text-sm font-bold text-sunny-600">
            {count}
          </span>
        </div>

        {lines.length === 0 ? (
          <p className="text-sm text-ink-soft">Nothing here yet — add a treat or two.</p>
        ) : (
          <>
            <ul className="grid gap-3">
              {lines.map((line) => (
                <li key={line.product.id} className="flex items-center gap-3">
                  <ProductThumb product={line.product} className="h-10 w-10 text-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{line.product.name}</p>
                    <p className="text-xs text-ink-soft">
                      {money(line.product.price)} × {line.qty}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(line.product.id)}
                    className="grid h-7 w-7 place-items-center rounded-full bg-cream-200 text-sm font-bold hover:bg-sunny-100"
                    aria-label={`Remove one ${line.product.name}`}
                  >
                    −
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="font-bold">Total</span>
              <span className="font-display text-xl font-bold">{money(total)}</span>
            </div>
            <button
              onClick={clear}
              className="mt-3 w-full rounded-2xl bg-cream-200 py-2.5 text-sm font-bold text-ink-soft transition hover:text-ink"
            >
              Clear cart
            </button>
            <Link
              to="/checkout"
              className="mt-2 block w-full rounded-2xl bg-primary py-3 text-center font-bold text-on-primary shadow-sunny transition hover:bg-sunny-300"
            >
              Checkout
            </Link>
          </>
        )}
      </aside>
    </section>
  )
}
