'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { EASE, Reveal } from './Reveal'

export function Newsletter() {
  const reduce = useReducedMotion()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-title">
      <div className="section newsletter-inner">
        <Reveal className="newsletter-mark-wrap">
          <div className="newsletter-mark" aria-hidden="true">
            H.
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="newsletter-copy">
            <h2 id="newsletter-title">
              A little more <em>meaning.</em>
            </h2>
            <p>New collections, stories and the things worth keeping. Delivered thoughtfully.</p>
          </div>
        </Reveal>

        <div className="newsletter-form-wrap">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'success' ? (
              <motion.div
                key="success"
                className="newsletter-success"
                role="status"
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                transition={{ duration: reduce ? 0.12 : 0.5, ease: EASE }}
              >
                <motion.span
                  className="newsletter-check"
                  initial={{ scale: reduce ? 1 : 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: reduce ? 0.1 : 0.6, ease: EASE, delay: reduce ? 0 : 0.1 }}
                >
                  <Check size={20} aria-hidden="true" />
                </motion.span>
                <div>
                  <strong>You&apos;re on the list.</strong>
                  <p>We&apos;ll write when the next collection is ready.</p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="newsletter-form"
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.1 : 0.3 }}
                onSubmit={(event) => {
                  event.preventDefault()
                  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                  if (!valid) {
                    setStatus('error')
                    return
                  }
                  setStatus('success')
                }}
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
                  required
                />
                <button type="submit" aria-label="Subscribe to newsletter">
                  Join us <ArrowRight size={16} aria-hidden="true" />
                </button>
                {status === 'error' ? (
                  <small className="newsletter-error" id="newsletter-error" role="alert">
                    Please enter a valid email address.
                  </small>
                ) : (
                  <small>By subscribing, you agree to receive occasional notes from Hamsra.</small>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
