'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Heart, ShoppingBag, X } from 'lucide-react'
import { formatPrice, photo, products } from '@/lib/catalog'
import { useDialog } from '@/lib/use-dialog'
import { useShop } from './shop-context'
import { EASE } from './Reveal'

function QuickViewDialog({
  productId,
  onClose,
}: {
  productId: number
  onClose: () => void
}) {
  const product = products.find((entry) => entry.id === productId)
  const { addToBag, toggleWishlist, wishlist } = useShop()
  const reduce = useReducedMotion()
  const dialogRef = useDialog<HTMLDivElement>(true, onClose)
  const mediaRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<string>('')
  const [colorIndex, setColorIndex] = useState(0)
  const [added, setAdded] = useState(false)

  if (!product) return null
  const wished = wishlist.includes(product.id)

  return (
    <motion.div
      className="dialog-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.1 : 0.35, ease: EASE }}
    >
      <button type="button" className="dialog-backdrop" aria-label="Close quick view" onClick={onClose} tabIndex={-1} />
      <motion.div
        ref={dialogRef}
        className="quickview"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickview-title"
        tabIndex={-1}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.985 }}
        transition={{ duration: reduce ? 0.15 : 0.55, ease: EASE }}
      >
        <button type="button" className="dialog-close" aria-label="Close quick view" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>

        <div className="quickview-media" ref={mediaRef}>
          <Image
            src={photo(product.image, 900)}
            alt={`${product.name}, ${product.type} design`}
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
            className="quickview-img"
          />
          <span className="product-tag">{product.tag}</span>
        </div>

        <div className="quickview-body">
          <span className="eyebrow">{product.type}</span>
          <h2 id="quickview-title">{product.name}</h2>
          <p className="quickview-price">{formatPrice(product.price)}</p>
          <p className="quickview-desc">{product.description}</p>

          <div className="quickview-group">
            <span className="quickview-label" id="qv-color-label">
              Colour — <b>{product.colors[colorIndex].name}</b>
            </span>
            <div className="swatches is-large" role="group" aria-labelledby="qv-color-label">
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  className={`swatch ${colorIndex === idx ? 'is-active' : ''}`}
                  style={{ background: color.hex }}
                  aria-label={color.name}
                  aria-pressed={colorIndex === idx}
                  onClick={() => setColorIndex(idx)}
                />
              ))}
            </div>
          </div>

          <div className="quickview-group">
            <span className="quickview-label" id="qv-size-label">
              Size{size ? <> — <b>{size}</b></> : null}
            </span>
            <div className="size-chips is-large" role="group" aria-labelledby="qv-size-label">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`size-chip ${size === option ? 'is-selected' : ''}`}
                  aria-pressed={size === option}
                  onClick={() => setSize(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            {!size ? <small className="quickview-hint">Choose a size to add this piece.</small> : null}
          </div>

          <div className="quickview-actions">
            <button
              type="button"
              className="btn btn-ink quickview-add"
              disabled={!size}
              onClick={() => {
                if (!size) return
                addToBag(product, size, product.colors[colorIndex].name, mediaRef.current)
                setAdded(true)
                window.setTimeout(() => setAdded(false), 1600)
              }}
            >
              {added ? (
                <>
                  <Check size={16} aria-hidden="true" /> Added to bag
                </>
              ) : (
                <>
                  <ShoppingBag size={16} aria-hidden="true" /> Add to bag — {formatPrice(product.price)}
                </>
              )}
            </button>
            <button
              type="button"
              className={`btn btn-outline ${wished ? 'is-wished' : ''}`}
              aria-pressed={wished}
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart size={16} fill={wished ? 'currentColor' : 'none'} aria-hidden="true" />
              {wished ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function QuickView() {
  const { quickViewId, closeQuickView } = useShop()
  return (
    <AnimatePresence>
      {quickViewId !== null ? (
        <QuickViewDialog key={quickViewId} productId={quickViewId} onClose={closeQuickView} />
      ) : null}
    </AnimatePresence>
  )
}
