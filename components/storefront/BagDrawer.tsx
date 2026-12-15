'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import {
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
  photo,
  products,
} from '@/lib/catalog'
import { useDialog } from '@/lib/use-dialog'
import { useMediaQuery } from '@/lib/use-media-query'
import { useShop } from './shop-context'
import { EASE } from './Reveal'

function BagPanel({ onClose }: { onClose: () => void }) {
  const { bag, subtotal, updateQty, removeItem, bagCount } = useShop()
  const reduce = useReducedMotion()
  const panelRef = useDialog<HTMLDivElement>(true, onClose)
  const isMobile = useMediaQuery('(max-width: 760px)')
  const offscreen = isMobile ? { y: '100%' } : { x: '100%' }
  const onscreen = isMobile ? { y: '0%' } : { x: '0%' }
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
  const progress = Math.min(1, subtotal / FREE_DELIVERY_THRESHOLD)

  const orderLines = bag
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId)
      if (!product) return ''
      return `${item.qty} × ${product.name} (${item.size}, ${item.color}) — ${formatPrice(product.price * item.qty)}`
    })
    .filter(Boolean)
    .join('\n')
  const mailto = `mailto:hello@hamsra.com?subject=${encodeURIComponent('Hamsra order enquiry')}&body=${encodeURIComponent(
    `Hello Hamsra,\n\nI'd like to order:\n${orderLines}\n\nSubtotal: ${formatPrice(subtotal)}\n\nThank you.`,
  )}`

  return (
    <motion.div
      className="dialog-layer drawer-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.1 : 0.35, ease: EASE }}
    >
      <button type="button" className="dialog-backdrop" aria-label="Close bag" onClick={onClose} tabIndex={-1} />
      <motion.aside
        ref={panelRef}
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        tabIndex={-1}
        initial={reduce ? { opacity: 0 } : offscreen}
        animate={reduce ? { opacity: 1 } : onscreen}
        exit={reduce ? { opacity: 0 } : offscreen}
        transition={{ duration: reduce ? 0.15 : 0.55, ease: EASE }}
      >
        <header className="bag-head">
          <h2 id="bag-title">
            Your bag <span>{bagCount} {bagCount === 1 ? 'piece' : 'pieces'}</span>
          </h2>
          <button type="button" className="icon-btn" aria-label="Close bag" onClick={onClose}>
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        {bag.length === 0 ? (
          <div className="bag-empty">
            <ShoppingBag size={30} aria-hidden="true" />
            <p>Your bag is empty.</p>
            <a className="btn btn-ink" href="#shop" onClick={onClose}>
              Explore the collection
            </a>
          </div>
        ) : (
          <>
            <div className="bag-progress">
              <p>
                {remaining > 0 ? (
                  <>
                    Add <b>{formatPrice(remaining)}</b> for complimentary delivery.
                  </>
                ) : (
                  <>
                    <b>Complimentary delivery unlocked.</b>
                  </>
                )}
              </p>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={FREE_DELIVERY_THRESHOLD}
                aria-valuenow={Math.min(subtotal, FREE_DELIVERY_THRESHOLD)}
                aria-label="Progress toward complimentary delivery"
              >
                <motion.span
                  className="progress-fill"
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: reduce ? 0.1 : 0.7, ease: EASE }}
                />
              </div>
            </div>

            <ul className="bag-list">
              {bag.map((item, index) => {
                const product = products.find((entry) => entry.id === item.productId)
                if (!product) return null
                const color = product.colors.find((entry) => entry.name === item.color)
                return (
                  <li key={`${item.productId}-${item.size}-${item.color}`} className="bag-item">
                    <span className="bag-thumb">
                      <Image src={photo(product.image, 200)} alt="" fill sizes="84px" />
                    </span>
                    <div className="bag-item-copy">
                      <strong>{product.name}</strong>
                      <small>
                        {item.size} · {item.color}
                      </small>
                      <div className="bag-item-row">
                        <div className="qty" role="group" aria-label={`Quantity for ${product.name}`}>
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => updateQty(index, -1)}
                          >
                            <Minus size={12} aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{item.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() => updateQty(index, 1)}
                          >
                            <Plus size={12} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="bag-price">{formatPrice(product.price * item.qty)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="bag-remove"
                      aria-label={`Remove ${product.name} from bag`}
                      onClick={() => removeItem(index)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                    {color ? (
                      <span
                        className="bag-color-dot"
                        style={{ background: color.hex }}
                        aria-hidden="true"
                      />
                    ) : null}
                  </li>
                )
              })}
            </ul>

            <footer className="bag-foot">
              <div className="bag-total">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <a className="btn btn-terracotta bag-checkout" href={mailto}>
                Complete order by email
              </a>
              <small>Delivery is arranged directly with our team in Lagos.</small>
            </footer>
          </>
        )}
      </motion.aside>
    </motion.div>
  )
}

export function BagDrawer() {
  const { bagOpen, closeBag } = useShop()
  return (
    <AnimatePresence>
      {bagOpen ? <BagPanel key="bag" onClose={closeBag} /> : null}
    </AnimatePresence>
  )
}
