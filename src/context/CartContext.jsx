import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { PRODUCT, formatINR } from '../data/product'

const CartContext = createContext(null)
const STORAGE_KEY = 'zormos-cart-v1'

const clampQuantity = (value) => {
  const parsed = Number.parseInt(value, 10)
  if (Number.isNaN(parsed)) return 1
  return Math.min(PRODUCT.maxQuantity, Math.max(1, parsed))
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const quantity = clampQuantity(action.quantity)
      const existing = state.find((item) => item.id === action.id)
      if (existing) {
        return state.map((item) =>
          item.id === action.id ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item,
        )
      }
      return [...state, { id: action.id, quantity }]
    }
    case 'SET_QUANTITY':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: clampQuantity(action.quantity) } : item,
      )
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

function readStoredCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && item.id === PRODUCT.id)
      .map((item) => ({ id: PRODUCT.id, quantity: clampQuantity(item.quantity) }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, readStoredCart)
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState('bag')
  const [reservation, setReservation] = useState(null)
  const [notice, setNotice] = useState(null)
  const noticeTimer = useRef(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage can be unavailable in private browsing — the cart still works in memory.
    }
  }, [items])

  useEffect(() => {
    return () => window.clearTimeout(noticeTimer.current)
  }, [])

  const notify = useCallback((message) => {
    window.clearTimeout(noticeTimer.current)
    setNotice({ id: Date.now(), message })
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3000)
  }, [])

  const openCart = useCallback((nextStep = 'bag') => {
    setStep(nextStep)
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsOpen(false)
  }, [])

  const addToCart = useCallback(
    (quantity = 1, { open = true, nextStep = 'bag', silent = false } = {}) => {
      const safeQuantity = clampQuantity(quantity)
      dispatch({ type: 'ADD', id: PRODUCT.id, quantity: safeQuantity })
      if (!silent) {
        notify(`${PRODUCT.shortName} × ${safeQuantity} added to your bag`)
      }
      if (open) {
        setStep(nextStep)
        setIsOpen(true)
      }
    },
    [notify],
  )

  const buyNow = useCallback(
    (quantity = 1) => {
      addToCart(quantity, { open: true, nextStep: 'checkout' })
    },
    [addToCart],
  )

  const setQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'SET_QUANTITY', id, quantity })
  }, [])

  const removeItem = useCallback(
    (id) => {
      dispatch({ type: 'REMOVE', id })
      notify('Removed from your bag')
    },
    [notify],
  )

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const placeReservation = useCallback(
    ({ name, email, quantity = 1 }) => {
      const suffix = Math.random().toString(36).replace(/[^a-z0-9]/g, '').slice(0, 5).toUpperCase()
      const ref = `ZM-${new Date().getFullYear().toString().slice(-2)}${suffix.padEnd(5, 'X')}`
      setReservation({ name, email, quantity: clampQuantity(quantity), ref })
      dispatch({ type: 'CLEAR' })
      setStep('done')
      notify('Launch reservation confirmed')
      return ref
    },
    [notify],
  )

  const value = useMemo(() => {
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
    const hasNumericPrice = typeof PRODUCT.price === 'number' && !Number.isNaN(PRODUCT.price)
    const subtotal = hasNumericPrice ? PRODUCT.price * totalQuantity : null

    return {
      items,
      totalQuantity,
      count: totalQuantity,
      hasNumericPrice,
      subtotal,
      subtotalLabel: formatINR(subtotal),
      isOpen,
      step,
      reservation,
      notice,
      openCart,
      closeCart,
      addToCart,
      buyNow,
      setQuantity,
      removeItem,
      clearCart,
      placeReservation,
      notify,
    }
  }, [
    items,
    isOpen,
    step,
    reservation,
    notice,
    openCart,
    closeCart,
    addToCart,
    buyNow,
    setQuantity,
    removeItem,
    clearCart,
    placeReservation,
    notify,
  ])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
