'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { formatPrice, hotspots, occasions, photo, products } from '@/lib/catalog'
import { useShop } from './shop-context'
import { CurtainImage, EASE, Reveal } from './Reveal'

export function Lookbook() {
  const { openQuickView } = useShop()
  const reduce = useReducedMotion()
  const [activeOccasion, setActiveOccasion] = useState(occasions[0].id)
  const occasion = occasions.find((entry) => entry.id === activeOccasion) ?? occasions[0]
  const picks = occasion.productIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is (typeof products)[number] => Boolean(product))

  return (
    <section className="lookbook-section" id="lookbook" aria-labelledby="lookbook-title">
      <div className="section">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE LOOKBOOK</span>
              <h2 id="lookbook-title">
                Styled for the <em>moment.</em>
              </h2>
            </div>
            <p className="lookbook-intro">
              Tap a pin on the campaign image to open the piece, or choose an occasion below.
            </p>
          </div>
        </Reveal>

        <div className="lookbook-grid">
          <Reveal className="lookbook-media-wrap">
            <div className="lookbook-media">
              <CurtainImage
                src="/hamsra-campaign.png"
                alt="Three models walking in a Lagos courtyard wearing a green senator set, an orange Ankara corset gown and a blue Adire co-ord"
                sizes="(max-width: 900px) 100vw, 56vw"
                className="lookbook-canvas"
              />
              <div className="lookbook-shade" aria-hidden="true" />
              {hotspots.map((hotspot) => (
                <button
                  key={hotspot.productId}
                  type="button"
                  className="hotspot"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onClick={() => openQuickView(hotspot.productId)}
                  aria-label={`Quick view ${hotspot.label}`}
                >
                  <span className="hotspot-pulse" aria-hidden="true" />
                  <span className="hotspot-core" aria-hidden="true" />
                  <span className="hotspot-label">{hotspot.label}</span>
                </button>
              ))}
              <span className="lookbook-caption">THE HERITAGE EDIT · LAGOS</span>
            </div>
          </Reveal>

          <div className="lookbook-panel">
            <div className="occasion-tabs" role="tablist" aria-label="Shop by occasion">
              {occasions.map((entry) => {
                const active = entry.id === activeOccasion
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    id={`tab-${entry.id}`}
                    aria-selected={active}
                    aria-controls="occasion-panel"
                    className={`occasion-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveOccasion(entry.id)}
                  >
                    {active ? (
                      <motion.span
                        layoutId="occasion-pill"
                        className="occasion-pill"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="filter-label">{entry.label}</span>
                  </button>
                )
              })}
            </div>

            <div
              id="occasion-panel"
              role="tabpanel"
              aria-labelledby={`tab-${occasion.id}`}
              className="occasion-panel"
            >
              <p className="occasion-note">{occasion.note}</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={occasion.id}
                  className="occasion-list"
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: reduce ? 0.1 : 0.4, ease: EASE }}
                >
                  {picks.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        className="occasion-pick"
                        onClick={() => openQuickView(product.id)}
                        aria-label={`Quick view ${product.name}, ${formatPrice(product.price)}`}
                      >
                        <span className="occasion-thumb">
                          <Image src={photo(product.image, 160)} alt="" fill sizes="64px" />
                        </span>
                        <span className="occasion-pick-copy">
                          <small>{product.type}</small>
                          <strong>{product.name}</strong>
                        </span>
                        <span className="occasion-price">{formatPrice(product.price)}</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
