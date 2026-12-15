'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { collections, photo } from '@/lib/catalog'
import { useShop } from './shop-context'
import { CurtainImage, Reveal } from './Reveal'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function Collections() {
  const { showFilter } = useShop()
  const railRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  const [scrollLeft, setScrollLeft] = useState(0)
  const [scrollWidth, setScrollWidth] = useState(0)
  const [clientWidth, setClientWidth] = useState(0)
  const [sliderWidth, setSliderWidth] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const sync = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const nextScrollLeft = rail.scrollLeft
    const nextScrollWidth = rail.scrollWidth
    const nextClientWidth = rail.clientWidth
    setScrollLeft(nextScrollLeft)
    setScrollWidth(nextScrollWidth)
    setClientWidth(nextClientWidth)
    setSliderWidth(sliderRef.current?.clientWidth ?? 0)

    const cards = Array.from(rail.querySelectorAll<HTMLElement>('.collection-card'))
    if (cards.length > 0) {
      const anchor = rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).paddingLeft || '0')
      let nearest = 0
      let best = Number.POSITIVE_INFINITY
      cards.forEach((card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().left - anchor)
        if (distance < best) {
          best = distance
          nearest = index
        }
      })
      setActiveIndex(nearest)
    }
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    let frame = 0
    const scheduleSync = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        sync()
      })
    }
    rail.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync)
    const observer = new ResizeObserver(scheduleSync)
    observer.observe(rail)
    if (sliderRef.current) observer.observe(sliderRef.current)
    sync()
    return () => {
      rail.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [sync])

  const scrollByCard = (direction: number) => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({ left: direction * Math.min(420, rail.clientWidth * 0.8), behavior: 'smooth' })
  }

  const goToCard = (index: number) => {
    const rail = railRef.current
    if (!rail) return
    const cards = Array.from(rail.querySelectorAll<HTMLElement>('.collection-card'))
    const card = cards[index]
    if (!card) return
    const anchor =
      rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).paddingLeft || '0')
    const delta = card.getBoundingClientRect().left - anchor
    rail.scrollTo({ left: Math.max(0, rail.scrollLeft + delta), behavior: 'smooth' })
  }

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const rail = railRef.current
    if (!rail) return
    const startX = event.clientX
    const startLeft = rail.scrollLeft

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX
      if (Math.abs(dx) > 5) moved.current = true
      rail.scrollLeft = startLeft - dx
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.setTimeout(() => {
        moved.current = false
      }, 80)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const maxScroll = Math.max(0, scrollWidth - clientWidth)
  const overflow = scrollWidth > clientWidth
  const thumbWidth = overflow
    ? Math.min(sliderWidth, Math.max(56, sliderWidth * (clientWidth / scrollWidth)))
    : sliderWidth
  const maxThumbX = Math.max(0, sliderWidth - thumbWidth)
  const thumbX = overflow && maxScroll > 0 ? (scrollLeft / maxScroll) * maxThumbX : 0
  const atStart = !overflow || scrollLeft <= 1
  const atEnd = !overflow || scrollLeft >= maxScroll - 1

  const scrollToPointer = (clientX: number) => {
    const rail = railRef.current
    const slider = sliderRef.current
    if (!rail || !slider) return
    const rect = slider.getBoundingClientRect()
    const railMax = rail.scrollWidth - rail.clientWidth
    if (railMax <= 0) return
    const thumb = Math.max(56, rect.width * (rail.clientWidth / rail.scrollWidth))
    const maxX = Math.max(0, rect.width - thumb)
    const x = clamp(clientX - rect.left - thumb / 2, 0, maxX)
    const ratio = maxX > 0 ? x / maxX : 0
    rail.scrollLeft = ratio * railMax
  }

  const onSliderPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()
    const slider = sliderRef.current
    scrollToPointer(event.clientX)
    slider?.focus({ preventScroll: true })
    try {
      slider?.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture may be unavailable; window listeners still handle dragging.
    }
    const onMove = (moveEvent: PointerEvent) => scrollToPointer(moveEvent.clientX)
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const onSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToCard(Math.max(0, activeIndex - 1))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToCard(Math.min(collections.length - 1, activeIndex + 1))
    } else if (event.key === 'Home') {
      event.preventDefault()
      goToCard(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goToCard(collections.length - 1)
    }
  }

  return (
    <section className="collections-section" id="collections" aria-labelledby="collections-title">
      <div className="section">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">A WORLD OF TEXTURE</span>
              <h2 id="collections-title">
                Find your <em>expression.</em>
              </h2>
            </div>
            <div className="rail-controls">
              <button
                type="button"
                className="round-btn"
                aria-label="Scroll collections left"
                disabled={atStart}
                onClick={() => scrollByCard(-1)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="round-btn"
                aria-label="Scroll collections right"
                disabled={atEnd}
                onClick={() => scrollByCard(1)}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        className="collections-rail"
        id="collections-rail"
        ref={railRef}
        role="group"
        aria-label="Collections. Drag horizontally or use the arrow buttons."
        onPointerDown={startDrag}
      >
        {collections.map((collection, index) => (
          <button
            type="button"
            className="collection-card"
            key={collection.id}
            onClick={() => {
              if (moved.current) return
              showFilter(collection.filter)
            }}
            aria-label={`${collection.name} — shop ${collection.filter}`}
          >
            <CurtainImage
              src={photo(collection.image, 800)}
              alt=""
              sizes="(max-width: 640px) 74vw, (max-width: 1100px) 44vw, 30vw"
              className="collection-media"
            />
            <span className="collection-number" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="collection-copy">
              <small>{collection.note}</small>
              <strong>{collection.name}</strong>
            </span>
            <span className="collection-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </button>
        ))}
      </div>

      <div className="section">
        <div className="rail-slider-row">
          <div
            className="rail-slider"
            ref={sliderRef}
            role="scrollbar"
            tabIndex={0}
            aria-label="Scroll collections"
            aria-orientation="horizontal"
            aria-controls="collections-rail"
            aria-valuemin={1}
            aria-valuemax={collections.length}
            aria-valuenow={activeIndex + 1}
            onPointerDown={onSliderPointerDown}
            onKeyDown={onSliderKeyDown}
          >
            <div className="rail-track">
              <span
                className="rail-thumb"
                style={
                  {
                    width: `${Math.max(0, thumbWidth)}px`,
                    '--thumb-x': `${thumbX}px`,
                  } as React.CSSProperties
                }
              />
            </div>
          </div>
          <span className="rail-counter" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')} / {String(collections.length).padStart(2, '0')}
          </span>
        </div>

        <p className="rail-hint">
          <span aria-hidden="true">←</span> DRAG TO EXPLORE · TAP A COLLECTION TO FILTER THE SHOP{' '}
          <span aria-hidden="true">→</span>
        </p>
      </div>
    </section>
  )
}
