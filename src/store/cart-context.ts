import { createContext, useContext } from 'react'
import type { Product } from '../data'

export interface CartLine {
  product: Product
  qty: number
}

export interface CartApi {
  lines: CartLine[]
  count: number
  total: number
  add: (product: Product) => void
  remove: (id: string) => void
  clear: () => void
}

export const CartContext = createContext<CartApi | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
