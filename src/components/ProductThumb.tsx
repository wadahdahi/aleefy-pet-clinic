import type { Product } from '../data'

/**
 * Small square product thumbnail shared by the cart drawer, cart page and
 * anywhere else a line item is summarised: the product photo when we have
 * one, the emoji only as a fallback.
 */
export default function ProductThumb({ product, className = 'h-11 w-11 text-xl' }: {
  product: Product
  className?: string
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-cream-100 ${className}`}
      aria-hidden="true"
    >
      {product.image ? (
        <img src={product.image} alt="" className="h-full w-full object-cover" loading="lazy" />
      ) : (
        product.icon
      )}
    </span>
  )
}
