'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { products, type Product } from '@/lib/catalog'

export type BagItem = {
  productId: number
  size: string
  color: string
  qty: number
}

type Toast = { id: number; message: string }

type ShopContextValue = {
  bag: BagItem[]
  bagCount: number
  subtotal: number
  bagOpen: boolean
  openBag: () => void
  closeBag: () => void
  addToBag: (product: Product, size: string, color: string, source?: HTMLElement | null) => void
  updateQty: (index: number, delta: number) => void
  removeItem: (index: number) => void
  wishlist: number[]
  toggleWishlist: (productId: number) => void
  filter: string
  setFilter: (filter: string) => void
  showFilter: (filter: string) => void
  quickViewId: number | null
  openQuickView: (productId: number) => void
  closeQuickView: () => void
  toasts: Toast[]
  pushToast: (message: string) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)
const BAG_KEY = 'hamsra-bag-v1'
const WISH_KEY = 'hamsra-wishes-v1'

export function bagSubtotal(bag: BagItem[]) {
  return bag.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.productId)
    return total + (product ? product.price * item.qty : 0)
  }, 0)
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])
  const [filter, setFilter] = useState('All pieces')
  const [quickViewId, setQuickViewId] = useState<number | null>(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [hydrated, setHydrated] = useState(false)

  // Restore persisted state once on mount.
  useEffect(() => {
    try {
      const savedBag = window.localStorage.getItem(BAG_KEY)
      if (savedBag) {
        const parsed = JSON.parse(savedBag)
        if (Array.isArray(parsed)) setBag(parsed)
      }
      const savedWish = window.localStorage.getItem(WISH_KEY)
      if (savedWish) {
        const parsed = JSON.parse(savedWish)
        if (Array.isArray(parsed)) setWishlist(parsed)
      }
    } catch {
      // Ignore malformed storage and continue with a fresh bag.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(bag))
    } catch {
      // Storage may be unavailable (private mode); the bag still works in memory.
    }
  }, [bag, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlist))
    } catch {
      // Ignore storage failures.
    }
  }, [wishlist, hydrated])

  const pushToast = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current.slice(-2), { id, message }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 2800)
  }, [])

  const flyToBag = useCallback((source: HTMLElement | null, product: Product) => {
    if (!source) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = document.getElementById('bag-button')
    if (!target) return
    const from = source.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const ghost = document.createElement('img')
    ghost.src = source.querySelector('img')?.getAttribute('src') || ''
    ghost.alt = ''
    ghost.setAttribute('aria-hidden', 'true')
    Object.assign(ghost.style, {
      position: 'fixed',
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      objectFit: 'cover',
      borderRadius: '6px',
      zIndex: '120',
      pointerEvents: 'none',
      opacity: '0.95',
    })
    document.body.appendChild(ghost)
    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height / 2 - (from.top + from.height / 2)
    const animation = ghost.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 0.95 },
        {
          transform: `translate(${dx}px, ${dy}px) scale(0.12)`,
          opacity: 0.2,
        },
      ],
      { duration: 720, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' },
    )
    animation.onfinish = () => ghost.remove()
    animation.oncancel = () => ghost.remove()
    void product
  }, [])

  const addToBag = useCallback(
    (product: Product, size: string, color: string, source?: HTMLElement | null) => {
      setBag((current) => {
        const index = current.findIndex(
          (item) =>
            item.productId === product.id && item.size === size && item.color === color,
        )
        if (index >= 0) {
          const next = [...current]
          next[index] = { ...next[index], qty: Math.min(9, next[index].qty + 1) }
          return next
        }
        return [...current, { productId: product.id, size, color, qty: 1 }]
      })
      flyToBag(source ?? null, product)
      pushToast(`${product.name} added to your bag`)
    },
    [flyToBag, pushToast],
  )

  const updateQty = useCallback((index: number, delta: number) => {
    setBag((current) => {
      const next = [...current]
      const item = next[index]
      if (!item) return current
      const qty = item.qty + delta
      if (qty <= 0) return current.filter((_, i) => i !== index)
      next[index] = { ...item, qty: Math.min(9, qty) }
      return next
    })
  }, [])

  const removeItem = useCallback((index: number) => {
    setBag((current) => current.filter((_, i) => i !== index))
  }, [])

  const toggleWishlist = useCallback(
    (productId: number) => {
      const has = wishlist.includes(productId)
      const product = products.find((entry) => entry.id === productId)
      setWishlist(has ? wishlist.filter((id) => id !== productId) : [...wishlist, productId])
      pushToast(
        has
          ? `${product?.name ?? 'Piece'} removed from wishlist`
          : `${product?.name ?? 'Piece'} saved to wishlist`,
      )
    },
    [wishlist, pushToast],
  )

  const showFilter = useCallback((nextFilter: string) => {
    setFilter(nextFilter)
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }, [])

  const value = useMemo<ShopContextValue>(
    () => ({
      bag,
      bagCount: bag.reduce((count, item) => count + item.qty, 0),
      subtotal: bagSubtotal(bag),
      bagOpen,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      addToBag,
      updateQty,
      removeItem,
      wishlist,
      toggleWishlist,
      filter,
      setFilter,
      showFilter,
      quickViewId,
      openQuickView: (productId: number) => setQuickViewId(productId),
      closeQuickView: () => setQuickViewId(null),
      toasts,
      pushToast,
    }),
    [
      bag,
      bagOpen,
      addToBag,
      updateQty,
      removeItem,
      wishlist,
      toggleWishlist,
      filter,
      showFilter,
      quickViewId,
      toasts,
      pushToast,
    ],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used inside ShopProvider')
  return context
}
