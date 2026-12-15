'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useShop } from './shop-context'
import { EASE } from './Reveal'

export function Toaster() {
  const { toasts } = useShop()
  const reduce = useReducedMotion()
  return (
    <div className="toaster" role="status" aria-live="polite" aria-atomic="false">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 10 }}
            transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE }}
          >
            <span className="toast-dot" aria-hidden="true" />
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
