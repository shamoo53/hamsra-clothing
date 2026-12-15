'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Heart, Plus, Check } from 'lucide-react'
import { filters, formatPrice, matchesFilter, photo, products, type Product } from '@/lib/catalog'
import { useShop } from './shop-context'
import { EASE, Reveal } from './Reveal'

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addToBag, toggleWishlist, wishlist, openQuickView } = useShop()
  const reduce = useReducedMotion()
  const [colorIndex, setColorIndex] = useState(0)
  const [popped, setPopped] = useState(false)
  const [addedSize, setAddedSize] = useState<string | null>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const wished = wishlist.includes(product.id)

  return (
    <motion.article
      layout
      className="product-card"
      initial={{ opacity: 0, y: reduce ? 0 : 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -10 }}
      transition={{
        duration: reduce ? 0.15 : 0.6,
        ease: EASE,
        delay: reduce ? 0 : Math.min(index * 0.045, 0.25),
      }}
    >
      <div className="product-media" ref={mediaRef}>
        <button
          type="button"
          className="product-open"
          onClick={() => openQuickView(product.id)}
          aria-label={`Quick view ${product.name}, ${formatPrice(product.price)}`}
        >
          <Image
            src={photo(product.image, 700)}
            alt={`${product.name}, ${product.type} design`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
            className="product-img is-primary"
          />
          <Image
            src={photo(product.hoverImage, 700)}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
            className="product-img is-secondary"
          />
        </button>
        <span className="product-tag">{product.tag}</span>
        <motion.button
          type="button"
          className={`wish-btn ${wished ? 'is-wished' : ''} ${popped ? 'is-popped' : ''}`}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => {
            toggleWishlist(product.id)
            setPopped(true)
            window.setTimeout(() => setPopped(false), 420)
          }}
        >
          <Heart size={16} fill={wished ? 'currentColor' : 'none'} aria-hidden="true" />
        </motion.button>

        <div className="quick-add">
          <span className="quick-add-label">Add — pick a size</span>
          <div className="size-chips">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-chip ${addedSize === size ? 'is-added' : ''}`}
                aria-label={`Add ${product.name}, size ${size}, to bag`}
                onClick={(event) => {
                  event.stopPropagation()
                  addToBag(product, size, product.colors[colorIndex].name, mediaRef.current)
                  setAddedSize(size)
                  window.setTimeout(() => setAddedSize((current) => (current === size ? null : current)), 1400)
                }}
              >
                {addedSize === size ? <Check size={12} aria-hidden="true" /> : size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-meta">
        <div>
          <p className="product-type">{product.type}</p>
          <h3>
            <button type="button" className="product-name-btn" onClick={() => openQuickView(product.id)}>
              {product.name}
            </button>
          </h3>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>

      <div className="product-details">
        <span className="product-sizes">{product.sizes.join(' · ')}</span>
        <div className="swatches" role="group" aria-label={`Colours for ${product.name}`}>
          {product.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              className={`swatch ${colorIndex === idx ? 'is-active' : ''}`}
              style={{ background: color.hex }}
              aria-label={`${color.name} colour`}
              aria-pressed={colorIndex === idx}
              onClick={() => setColorIndex(idx)}
            />
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function Shop() {
  const { filter, setFilter } = useShop()
  const reduce = useReducedMotion()
  const filtered = useMemo(
    () => products.filter((product) => matchesFilter(product, filter)),
    [filter],
  )

  return (
    <section className="new-section" id="shop" aria-labelledby="shop-title">
      <div className="section">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">JUST ARRIVED · VOL. 01</span>
              <h2 id="shop-title">
                Considered <em>pieces.</em>
              </h2>
            </div>
            <a className="text-link" href="#lookbook">
              See it styled <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="filter-row" role="group" aria-label="Filter products by collection">
          {filters.map((item) => {
            const active = filter === item
            return (
              <button
                key={item}
                type="button"
                className={`filter-btn ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setFilter(item)}
              >
                {active ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="filter-pill"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="filter-label">{item}</span>
              </button>
            )
          })}
          <span className="filter-count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'PIECE' : 'PIECES'}
          </span>
        </div>

        <div className="product-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </div>
        {filtered.length === 0 ? (
          <p className="shop-empty">No pieces in this edit yet. Try another filter.</p>
        ) : null}
      </div>
    </section>
  )
}
