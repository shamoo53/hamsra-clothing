'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { formatPrice, photo, products } from '@/lib/catalog'
import { useDialog } from '@/lib/use-dialog'
import { useShop } from './shop-context'
import { EASE } from './Reveal'

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'New Arrivals', href: '#shop' },
  { label: 'Collections', href: '#collections' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Our Story', href: '#story' },
]

export function Header() {
  const { bagCount, openBag, openQuickView, wishlist, filter, showFilter } = useShop()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const menuRef = useDialog<HTMLDivElement>(menuOpen, () => setMenuOpen(false))

  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        setScrolled(y > 48)
        if (y > last + 6 && y > 260) setHidden(true)
        else if (y < last - 6 || y < 120) setHidden(false)
        last = y
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => searchInput.current?.focus(), 120)
      return () => window.clearTimeout(timer)
    }
    setQuery('')
  }, [searchOpen])

  useEffect(() => {
    if (!searchOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [searchOpen])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return products
      .filter((product) =>
        `${product.name} ${product.type} ${product.tag}`.toLowerCase().includes(term),
      )
      .slice(0, 5)
  }, [query])

  const solid = scrolled || searchOpen || menuOpen

  const chooseResult = (productId: number) => {
    setSearchOpen(false)
    setMenuOpen(false)
    openQuickView(productId)
  }

  return (
    <>
      <header
        className={`site-header ${solid ? 'is-solid' : 'is-transparent'} ${
          hidden && !menuOpen && !searchOpen ? 'is-hidden' : ''
        }`}
      >
        <button
          className="icon-btn mobile-menu-btn"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu />
        </button>

        <a href="#home" className="brand" aria-label="Hamsra Clothing home">
          <span className="brand-mark">H</span>
          <span className="brand-type">
            HAM SRA <small>CLOTHING</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => {
                if (item.href === '#shop' && filter !== 'All pieces') {
                  event.preventDefault()
                  showFilter('All pieces')
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <X /> : <Search />}
          </button>
          <a className="icon-btn wish-count" href="#shop" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <Heart />
            {wishlist.length > 0 ? <span className="count-badge">{wishlist.length}</span> : null}
          </a>
          <button
            id="bag-button"
            className="icon-btn"
            aria-label={`Open bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            onClick={openBag}
          >
            <ShoppingBag />
            {bagCount > 0 ? <span className="count-badge">{bagCount}</span> : null}
          </button>
        </div>

        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              className="search-panel"
              initial={{ opacity: 0, y: reduce ? 0 : -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: EASE }}
              role="search"
            >
              <div className="search-field">
                <Search size={18} aria-hidden="true" />
                <label className="sr-only" htmlFor="site-search">
                  Search the collection
                </label>
                <input
                  ref={searchInput}
                  id="site-search"
                  type="search"
                  placeholder="Search the collection…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  autoComplete="off"
                />
                <span className="search-hint">{query ? `${results.length} FOUND` : 'TYPE TO SEARCH'}</span>
              </div>
              {query.trim() ? (
                results.length > 0 ? (
                  <ul className="search-results">
                    {results.map((product) => (
                      <li key={product.id}>
                        <button type="button" onClick={() => chooseResult(product.id)}>
                          <span className="search-thumb">
                            <Image
                              src={photo(product.image, 120)}
                              alt=""
                              fill
                              sizes="48px"
                            />
                          </span>
                          <span className="search-result-copy">
                            <small>{product.type}</small>
                            <strong>{product.name}</strong>
                          </span>
                          <span className="search-price">{formatPrice(product.price)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="search-empty">
                    No pieces match “{query}”. Try Ankara, Adire, Aso-Oke or a piece name.
                  </p>
                )
              ) : (
                <p className="search-empty">
                  Search by name or fabric — Ankara, Adire, Aso-Oke, Tailored.
                </p>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.4, ease: EASE }}
          >
            <div className="mobile-menu-top">
              <span className="brand-type">HAM SRA</span>
              <button className="icon-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X />
              </button>
            </div>
            <nav className="mobile-menu-nav" aria-label="Mobile">
              {NAV.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: reduce ? 0 : 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0.1 : 0.6,
                    ease: EASE,
                    delay: reduce ? 0 : 0.06 * index,
                  }}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <a href="mailto:hello@hamsra.com">hello@hamsra.com</a>
              <span>CRAFTED IN LAGOS · WORN EVERYWHERE</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
