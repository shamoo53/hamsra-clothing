'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function CustomCursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<'default' | 'hover'>('default')
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      const target = event.target as HTMLElement | null
      const interactive = target?.closest?.(
        'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]',
      )
      setMode(interactive ? 'hover' : 'default')
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setMode('hover')

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <div className="cursor-layer" aria-hidden="true">
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className={`cursor-ring is-${mode}`}
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <span className="cursor-ring-visual" />
      </motion.div>
    </div>
  )
}
