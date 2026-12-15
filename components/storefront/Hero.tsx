'use client'

import { useRef, useSyncExternalStore, type ReactNode } from 'react'
import Image from 'next/image'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { heroChips, marqueeWords, products } from '@/lib/catalog'
import { isIntroDone, subscribeIntro } from '@/lib/intro'
import { useShop } from './shop-context'
import { EASE } from './Reveal'

function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.5 })
  return (
    <motion.div
      className="magnetic"
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

const HEAD_LINES = [
  ['Rooted', 'in', 'culture.'],
  ['Designed', 'for', 'today.'],
]

const EMPTY_SNAPSHOT = () => false

export function Hero() {
  const { openQuickView } = useShop()
  const reduce = useReducedMotion()
  const introDone = useSyncExternalStore(subscribeIntro, isIntroDone, EMPTY_SNAPSHOT)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const px = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.6 })
  const py = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.6 })

  const stageKey = introDone ? 'in' : 'pre'
  const baseDelay = (delay: number) => (reduce ? 0 : delay)
  let wordIndex = -1

  return (
    <>
      <section
        ref={heroRef}
        className="hero"
        id="home"
        aria-label="Hamsra campaign"
        onPointerMove={(event) => {
          if (reduce || event.pointerType !== 'mouse') return
          const rect = event.currentTarget.getBoundingClientRect()
          const relX = (event.clientX - rect.left) / rect.width - 0.5
          const relY = (event.clientY - rect.top) / rect.height - 0.5
          pointerX.set(relX * -22)
          pointerY.set(relY * -16)
        }}
        onPointerLeave={() => {
          pointerX.set(0)
          pointerY.set(0)
        }}
      >
        <motion.div className="hero-parallax" style={reduce ? undefined : { y: parallaxY }}>
          <motion.div
            className="hero-media"
            style={reduce ? undefined : { x: px, y: py }}
            animate={reduce ? undefined : { scale: [1.03, 1.1, 1.03] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/hamsra-campaign.png"
              alt="Three models in contemporary Nigerian agbada, Ankara and Adire, photographed in Lagos"
              fill
              priority
              sizes="100vw"
              className="hero-photo"
            />
          </motion.div>
        </motion.div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-copy">
          <div className="hero-copy-inner" key={stageKey}>
            <motion.span
              className="eyebrow hero-eyebrow"
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.1 : 0.8, ease: EASE, delay: baseDelay(0.05) }}
            >
              <i aria-hidden="true" /> THE NEW AFRICAN WARDROBE
            </motion.span>

            <h1 aria-label="Rooted in culture. Designed for today.">
              {HEAD_LINES.map((line, lineIndex) => (
                <span className="hero-line" key={lineIndex} aria-hidden="true">
                  {line.map((word) => {
                    wordIndex += 1
                    const current = wordIndex
                    return (
                      <span className="split-mask" key={`${word}-${current}`}>
                        <motion.span
                          className="split-word"
                          initial={{ y: '110%' }}
                          animate={{ y: '0%' }}
                          transition={{
                            duration: reduce ? 0.01 : 1,
                            ease: EASE,
                            delay: baseDelay(0.12 + current * 0.07),
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    )
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.1 : 0.9, ease: EASE, delay: baseDelay(0.5) }}
            >
              Discover modern Nigerian fashion, thoughtfully crafted from beautiful fabrics —
              Ankara, Adire and Aso-Oke, made with intention in Lagos.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.1 : 0.9, ease: EASE, delay: baseDelay(0.65) }}
            >
              <Magnetic>
                <a className="btn btn-light" href="#shop">
                  Shop collection <ArrowRight size={16} aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a className="btn btn-ghost" href="#collections">
                  Explore designs <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        <div className="hero-chips" aria-label="Featured pieces" key={`chips-${stageKey}`}>
          {heroChips.map((chip, index) => {
            const product = products.find((entry) => entry.name === chip.value)
            if (!product) return null
            return (
              <motion.button
                key={chip.value}
                type="button"
                className={`glass-chip chip-${index + 1}`}
                onClick={() => openQuickView(product.id)}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -9, 0] }}
                transition={{
                  opacity: { duration: 0.8, ease: EASE, delay: baseDelay(0.85 + index * 0.15) },
                  y: {
                    duration: 7 + index * 1.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: baseDelay(0.85 + index * 0.15),
                  },
                }}
              >
                <small>{chip.label}</small>
                <strong>{chip.value}</strong>
                <ArrowUpRight size={14} aria-hidden="true" />
              </motion.button>
            )
          })}
        </div>

        <div className="hero-side-note" aria-hidden="true">
          CRAFTED IN LAGOS · WORN EVERYWHERE
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>01</span>
          <i />
          <span>THE HERITAGE EDIT · 2026</span>
        </div>
      </section>

      <div className="marquee" aria-label="Fabrics we work with">
        <p className="sr-only">Ankara, Adire, Aso-Oke and tailored wear.</p>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {Array.from({ length: 3 }).flatMap((_, round) =>
                marqueeWords.map((word) => (
                  <span className="marquee-item" key={`${copy}-${round}-${word}`}>
                    {word}
                    <i />
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
