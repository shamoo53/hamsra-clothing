'use client'

import { Reveal } from './Reveal'

export function Testimonial() {
  return (
    <section className="testimonial-section" aria-labelledby="testimonial-label">
      <Reveal>
        <span className="eyebrow" id="testimonial-label">
          KIND WORDS, WORN WELL
        </span>
        <div className="quote-mark" aria-hidden="true">
          “
        </div>
        <blockquote>
          There is a feeling you get when a piece is made with care. Hamsra made me feel seen —
          and completely myself.
        </blockquote>
        <div className="quote-author">
          <i aria-hidden="true" /> AMARA O. <span>·</span> LAGOS, NIGERIA
        </div>
      </Reveal>
    </section>
  )
}
