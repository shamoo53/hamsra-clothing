'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { markIntroDone } from '@/lib/intro'

const LETTERS = 'HAMSRA'.split('')
const EASE = [0.16, 1, 0.3, 1] as const

let introBootstrapped = false

export function Preloader() {
  const reduce = useReducedMotion()
  const [stage, setStage] = useState<'show' | 'lift' | 'done'>('show')

  useEffect(() => {
    if (introBootstrapped) return
    introBootstrapped = true

    let seen = false
    try {
      seen = window.sessionStorage.getItem('hamsra-preloader-seen') === '1'
      if (!seen) window.sessionStorage.setItem('hamsra-preloader-seen', '1')
    } catch {
      // Storage unavailable: show the preloader once for this page load.
    }

    if (seen) {
      markIntroDone()
      setStage('done')
      return
    }

    const liftDelay = reduce ? 150 : 1400
    const doneDelay = reduce ? 250 : 2200
    document.body.style.overflow = 'hidden'

    window.setTimeout(() => {
      setStage('lift')
      markIntroDone()
    }, liftDelay)
    window.setTimeout(() => {
      setStage('done')
      document.body.style.overflow = ''
    }, doneDelay)
  }, [reduce])

  if (stage === 'done') return null

  return (
    <motion.div
      className="preloader"
      aria-hidden="true"
      initial={false}
      animate={{ y: stage === 'lift' ? '-100%' : '0%' }}
      transition={{ duration: reduce ? 0.2 : 0.9, ease: EASE }}
    >
      <div className="preloader-inner">
        <span className="preloader-word" aria-label="Hamsra">
          {LETTERS.map((letter, index) => (
            <span className="preloader-letter-mask" key={`${letter}-${index}`}>
              <motion.span
                className="preloader-letter"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: reduce ? 0.01 : 0.9,
                  ease: EASE,
                  delay: reduce ? 0 : 0.08 + index * 0.07,
                }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </span>
        <motion.span
          className="preloader-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.55, ease: EASE }}
        >
          CLOTHING · MADE IN LAGOS
        </motion.span>
      </div>
      <span className="preloader-rule" />
    </motion.div>
  )
}
