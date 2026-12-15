'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'

const COLUMNS = [
  {
    title: 'THE COLLECTION',
    links: [
      { label: 'New arrivals', href: '#shop' },
      { label: "Women's wear", href: '#collections' },
      { label: 'Occasionwear', href: '#lookbook' },
    ],
  },
  {
    title: "WE'RE HERE",
    links: [
      { label: 'Our story', href: '#story' },
      { label: 'Lookbook', href: '#lookbook' },
      { label: 'Contact us', href: 'mailto:hello@hamsra.com' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="section footer-top">
        <div className="footer-brand">
          <a href="#home" className="brand" aria-label="Hamsra Clothing home">
            <span className="brand-mark">H</span>
            <span className="brand-type">
              HAM SRA <small>CLOTHING</small>
            </span>
          </a>
          <p>
            Modern Nigerian fashion,
            <br />
            made with meaning, always.
          </p>
          <a href="mailto:hello@hamsra.com">
            hello@hamsra.com <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {COLUMNS.map((column) => (
          <div className="footer-column" key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-column">
          <h3>FOLLOW ALONG</h3>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a href="https://www.tiktok.com" target="_blank" rel="noreferrer">
            TikTok <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
            WhatsApp <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      <Reveal className="footer-wordmark-wrap">
        <span className="footer-wordmark" aria-hidden="true">
          HAMSRA
        </span>
      </Reveal>

      <div className="section footer-bottom">
        <span>© 2026 HAM SRA CLOTHING. ALL RIGHTS RESERVED.</span>
        <span>WORN EVERYWHERE</span>
        <div>
          <a href="#footer">PRIVACY</a>
          <a href="#footer">TERMS</a>
        </div>
      </div>
    </footer>
  )
}
