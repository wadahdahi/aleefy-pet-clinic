import { useMemo, useReducer, type ReactNode } from 'react'
import type { Product } from '../data'
import { CartContext, type CartApi, type CartLine } from './cart-context'

/* Cart state is shared across pages (store + header badge), so it lives
   in a context backed by a reducer. Swap the reducer for a server call
   later without touching components. */

type CartState = Record<string, CartLine>

type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'remove'; id: string }
  | { type: 'clear' }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const id = action.product.id
      const existing = state[id]
      return {
        ...state,
        [id]: { product: action.product, qty: (existing?.qty ?? 0) + 1 },
      }
    }
    case 'remove': {
      const line = state[action.id]
      if (!line) return state
      if (line.qty <= 1) {
        const next = { ...state }
        delete next[action.id]
        return next
      }
      return { ...state, [action.id]: { ...line, qty: line.qty - 1 } }
    }
    case 'clear':
      return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {})

  const api = useMemo<CartApi>(() => {
    const lines = Object.values(state)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (product) => dispatch({ type: 'add', product }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}
