'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li'
}) {
  const reduce = useReducedMotion()
  const props = {
    className,
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-12% 0px' },
    transition: { duration: reduce ? 0.2 : 0.85, ease: EASE, delay: reduce ? 0 : delay },
  }
  if (as === 'li') return <motion.li {...props}>{children}</motion.li>
  return <motion.div {...props}>{children}</motion.div>
}

export function CurtainImage({
  src,
  alt,
  fill = true,
  width,
  height,
  className,
  imgClassName,
  sizes,
  priority,
}: {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`curtain ${className ?? ''}`}
      initial={reduce ? { opacity: 0 } : { opacity: 1 }}
      whileInView={reduce ? { opacity: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="curtain-media"
        initial={reduce ? { scale: 1 } : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: reduce ? 0.01 : 1.3, ease: EASE }}
      >
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={imgClassName}
        />
      </motion.div>
      {reduce ? null : (
        <motion.span
          className="curtain-panel"
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 1.05, ease: EASE }}
        />
      )}
    </motion.div>
  )
}
