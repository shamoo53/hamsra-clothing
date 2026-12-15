'use client'

import { CurtainImage, Reveal } from './Reveal'
import { photo } from '@/lib/catalog'

const PROMISES = [
  { number: '01', title: 'Thoughtfully made', copy: 'Cut and finished in small runs, with attention to every seam.' },
  { number: '02', title: 'Rooted in heritage', copy: 'Ankara, Adire and Aso-Oke, treated with the respect they carry.' },
  { number: '03', title: 'Made to be kept', copy: 'Pieces chosen to outlast a season and earn a place in your wardrobe.' },
  { number: '04', title: 'Worldwide delivery', copy: 'From our Lagos studio to wherever you are.' },
]

export function Story() {
  return (
    <section className="story-section" id="story" aria-labelledby="story-title">
      <div className="section story-grid">
        <Reveal className="story-media-wrap">
          <div className="story-media">
            <CurtainImage
              src={photo('photo-1539109136881-3be0616acf4b', 1200)}
              alt="Model wearing refined Nigerian-inspired occasionwear"
              sizes="(max-width: 900px) 100vw, 46vw"
              className="story-canvas"
            />
            <div className="story-media-overlay" aria-hidden="true" />
            <div className="story-media-copy">
              <span className="eyebrow">THE ART OF THE EVERYDAY</span>
              <p>
                Elegance woven <em>in culture.</em>
              </p>
            </div>
          </div>
        </Reveal>

        <div className="story-copy">
          <Reveal>
            <span className="eyebrow">OUR STORY</span>
            <h2 id="story-title">
              Made with meaning <em>in Lagos.</em>
            </h2>
            <p>
              Hamsra Clothing began with a simple belief: that modern Nigerian fashion deserves
              the same care, cloth and craft as the occasions it is made for. Every piece starts
              with fabric — Ankara, Adire, Aso-Oke — and is cut for the way you actually live.
            </p>
          </Reveal>

          <ul className="promise-list">
            {PROMISES.map((promise, index) => (
              <Reveal as="li" key={promise.number} delay={index * 0.06}>
                <span className="promise-number">{promise.number}</span>
                <div>
                  <h3>{promise.title}</h3>
                  <p>{promise.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <a className="btn btn-outline" href="#shop">
              Shop the collection
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
