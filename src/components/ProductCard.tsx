import type { Product } from '../data'
import { useCart } from '../store/cart-context'
import { money } from '../lib/format'

export default function ProductCard({ product }: { product: Product }) {
  const { add, lines } = useCart()
  const qty = lines.find((l) => l.product.id === product.id)?.qty ?? 0

  return (
    <article className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-cream-100 text-4xl">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          product.icon
        )}
        {product.tag && (
          <span className="absolute left-2 top-2 rounded-full bg-leaf-100 px-2 py-0.5 text-[11px] font-bold text-leaf-600">
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
          {product.category}
        </p>
        <h3 className="text-base font-bold leading-snug">{product.name}</h3>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-bold">{money(product.price)}</span>
        <button
          onClick={() => add(product)}
          aria-label={`Add ${product.name} to cart`}
          className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-bold text-on-primary shadow-sunny transition hover:bg-sunny-300 active:scale-95"
        >
          Add
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-on-primary/20 px-1 text-[11px]">
            {qty > 0 ? qty : '+'}
          </span>
        </button>
      </div>
    </article>
  )
}
