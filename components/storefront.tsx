'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Heart, Menu, Minus, Plus, Search, X } from 'lucide-react'

const categories = [
  { name: "Men's Native Wear", note: 'Modern classics, made yours', image: 'photo-1617137968427-85924c800a22' },
  { name: "Women's Traditional Wear", note: 'For every kind of occasion', image: 'photo-1539109136881-3be0616acf4b' },
  { name: 'Ankara Collections', note: 'Colour with a point of view', image: 'photo-1534528741775-53994a69daeb' },
  { name: 'Adire Collections', note: 'Indigo, reimagined', image: 'photo-1539008835657-9e8e9680c956' },
  { name: 'Aso-Oke Designs', note: 'A heritage, beautifully woven', image: 'photo-1539109136881-3be0616acf4b' },
  { name: 'Matching Two-Piece Sets', note: 'Made to move together', image: 'photo-1529139574466-a303027c1d8b' },
]

const products = [
  { id: 1, name: 'The Olúwa Senator Set', type: 'Modern Senator', price: 185000, image: 'photo-1617137968427-85924c800a22', tag: 'NEW ARRIVAL', sizes: 'S · M · L · XL', colors: ['#303b30', '#c6b59b', '#1d2630'] },
  { id: 2, name: 'Ìfẹ́ Ankara Corset Gown', type: 'Ankara · Occasion', price: 245000, image: 'photo-1534528741775-53994a69daeb', tag: 'BESTSELLER', sizes: 'XS · S · M · L', colors: ['#a44432', '#ddad42', '#273a37'] },
  { id: 3, name: 'The Akin Aso-Oke Blazer', type: 'Aso-Oke · Tailored', price: 320000, image: 'photo-1617137968427-85924c800a22', tag: 'HANDWOVEN', sizes: 'S · M · L · XL', colors: ['#b9945e', '#39433a'] },
  { id: 4, name: 'Àṣẹ Adire Co-ord', type: 'Adire · Two-piece', price: 198000, image: 'photo-1539008835657-9e8e9680c956', tag: 'NEW ARRIVAL', sizes: 'XS · S · M · L', colors: ['#33475a', '#9d5942'] },
  { id: 5, name: 'The Dùró Modern Agbada', type: 'Agbada · Occasion', price: 395000, image: 'photo-1617137968427-85924c800a22', tag: 'LIMITED', sizes: 'M · L · XL · XXL', colors: ['#ece5d9', '#53604b'] },
  { id: 6, name: 'Ọ̀ṣun Sculpted Midi', type: 'Ankara · Occasion', price: 228000, image: 'photo-1534528741775-53994a69daeb', tag: 'NEW ARRIVAL', sizes: 'XS · S · M · L', colors: ['#c1723b', '#26374c'] },
  { id: 7, name: 'Ìrètí Lace Occasion Set', type: 'Lace · Occasion', price: 275000, image: 'photo-1539008835657-9e8e9680c956', tag: 'MADE TO ORDER', sizes: 'S · M · L · XL', colors: ['#e3d8c4', '#68705e'] },
  { id: 8, name: 'The Kola Adire Jacket', type: 'Adire · Tailored', price: 165000, image: 'photo-1529139574466-a303027c1d8b', tag: 'HAND-DYED', sizes: 'S · M · L · XL', colors: ['#34465a', '#855341'] },
]

const formatPrice = (price: number) => `₦${price.toLocaleString('en-NG')}`
const photo = (id: string, width = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Brand() {
  return <a href="#home" className="brand" aria-label="Hamsra Clothing home"><span className="brand-mark">H</span><span className="brand-type">HAM SRA <small>C L O T H I N G</small></span></a>
}

function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <div className="announcement">Complimentary delivery on orders over ₦250,000 <span>·</span> Made with intention in Lagos</div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
      <Brand />
      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {['Home', 'New Arrivals', 'Collections', 'Traditional Wear', 'About Us'].map((item, index) => <a key={item} href={index === 1 ? '#new-arrivals' : index === 4 ? '#story' : '#categories'} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X /> : <Search />}</button>
        <a className="icon-button account-link" href="#footer" aria-label="Account"><span className="account-word">Account</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.8-3.5 3-5.2 6.5-5.2s5.7 1.7 6.5 5.2"/></svg></a>
      </div>
      {searchOpen && <form className="search-panel" action="#new-arrivals"><Search size={18}/><input aria-label="Search the collection" placeholder="Search the collection…" autoFocus/><button type="submit">SEARCH</button></form>}
    </header>
  </>
}

function ProductCard({ product, wished, onWish, onAdd }: { product: typeof products[number], wished: boolean, onWish: () => void, onAdd: () => void }) {
  const [added, setAdded] = useState(false)
  return <article className="product-card">
    <div className="product-image-wrap">
      <Image src={photo(product.image, 700)} alt={`${product.name}, ${product.type} design`} fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" className="product-image" />
      <span className="product-tag">{product.tag}</span>
      <button className={`wish-button ${wished ? 'is-wished' : ''}`} onClick={onWish} aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}><Heart fill={wished ? 'currentColor' : 'none'} /></button>
      <button className={`quick-add ${added ? 'added' : ''}`} onClick={() => { onAdd(); setAdded(true); window.setTimeout(() => setAdded(false), 1500) }}>{added ? <><Check size={15}/> Added to bag</> : <>Quick add <Plus size={15}/></>}</button>
    </div>
    <div className="product-meta"><div><p className="product-type">{product.type}</p><h3>{product.name}</h3></div><span className="product-price">{formatPrice(product.price)}</span></div>
    <div className="product-details"><span>{product.sizes}</span><span className="swatches" aria-label="Available colours">{product.colors.map(color => <i key={color} style={{ background: color }} />)}</span></div>
  </article>
}

export function Storefront() {
  const [activeFilter, setActiveFilter] = useState('All pieces')
  const [wishes, setWishes] = useState<number[]>([])
  const [cart, setCart] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const filteredProducts = useMemo(() => activeFilter === 'All pieces' ? products : products.filter(product => product.type.toLowerCase().includes(activeFilter.toLowerCase())), [activeFilter])
  const filters = ['All pieces', 'Ankara', 'Adire', 'Tailored', 'Occasion']
  const addToCart = () => setCart(count => count + 1)
  return <main id="home">
    <Header/>
    <section className="hero" aria-label="Hamsra campaign">
      <Image src="/hamsra-campaign.png" alt="Nigerian models in contemporary agbada, Ankara and Adire, photographed in Lagos" fill priority sizes="100vw" className="hero-photo" />
      <div className="hero-shade" />
      <div className="hero-copy"><span className="eyebrow hero-eyebrow"><i/> THE NEW AFRICAN WARDROBE</span><h1>Rooted in culture.<br/><em>Designed for today.</em></h1><p>Discover modern Nigerian fashion, thoughtfully crafted from beautiful fabrics.</p><div className="hero-buttons"><a className="button button-light" href="#new-arrivals">Shop collection <ArrowRight size={16}/></a><a className="button button-ghost" href="#categories">Explore designs <ArrowUpRight size={15}/></a></div><div className="hero-index"><span>01</span><i/><span>THE HERITAGE EDIT · 2026</span></div></div>
      <div className="hero-side-note">CRAFTED IN LAGOS · WORN EVERYWHERE</div>
    </section>
    <div className="promise-strip"><span>01 <b>Thoughtfully made</b></span><i/><span>02 <b>Rooted in heritage</b></span><i/><span>03 <b>Made to be kept</b></span><i/><span>04 <b>Worldwide delivery</b></span></div>
    <section className="section categories-section" id="categories"><div className="section-heading"><div><span className="eyebrow">A WORLD OF TEXTURE</span><h2>Find your <em>expression.</em></h2></div><a className="text-link" href="#new-arrivals">View all collections <ArrowUpRight size={16}/></a></div>
      <div className="category-grid">{categories.map((category, index) => <a className={`category-card category-${index + 1}`} href="#new-arrivals" key={category.name}><Image src={photo(category.image, 800)} alt={category.name} fill sizes="(max-width: 700px) 50vw, 33vw"/><span className="category-number">0{index + 1}</span><div className="category-copy"><small>{category.note}</small><h3>{category.name}</h3></div><span className="category-arrow"><ArrowUpRight size={18}/></span></a>)}</div>
    </section>
    <section className="new-section" id="new-arrivals"><div className="section new-inner"><div className="section-heading"><div><span className="eyebrow">JUST ARRIVED · VOL. 01</span><h2>Considered <em>pieces.</em></h2></div><a className="text-link" href="#categories">Shop the full collection <ArrowUpRight size={16}/></a></div>
      <div className="filter-row" role="group" aria-label="Filter products">{filters.map(filter => <button key={filter} className={activeFilter === filter ? 'filter-active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>)}<span className="filter-count">{filteredProducts.length} PIECES <ArrowDown size={12}/></span></div>
      <div className="product-grid">{filteredProducts.map(product => <ProductCard key={product.id} product={product} wished={wishes.includes(product.id)} onWish={() => setWishes(old => old.includes(product.id) ? old.filter(id => id !== product.id) : [...old, product.id])} onAdd={addToCart}/>)}</div>
    </div></section>
    <section className="campaign-grid" id="story"><a href="#categories" className="campaign-card campaign-one"><Image src={photo('photo-1539109136881-3be0616acf4b', 1200)} alt="Woman wearing refined Nigerian-inspired occasionwear" fill sizes="50vw"/><div className="campaign-overlay"/><div className="campaign-content"><span className="eyebrow">THE ART OF THE EVERYDAY</span><h2>Elegance woven<br/><em>in culture.</em></h2><span className="campaign-link">Discover the story <ArrowRight size={15}/></span></div></a><a href="#categories" className="campaign-card campaign-two"><Image src="/hamsra-campaign.png" alt="Contemporary Nigerian fashion, made for the next generation" fill sizes="50vw"/><div className="campaign-overlay"/><div className="campaign-content"><span className="eyebrow">A LEGACY IN MOTION</span><h2>Your style.<br/><em>Your heritage.</em></h2><span className="campaign-link">Meet the collection <ArrowRight size={15}/></span></div></a></section>
    <section className="occasion-section"><div className="section"><div className="section-heading"><div><span className="eyebrow">DRESS FOR THE MOMENT</span><h2>Every occasion, <em>considered.</em></h2></div><p className="occasion-intro">The pieces you reach for when the moment deserves a little more.</p></div><div className="occasion-list">{[['01','The celebration','Weddings · Milestones · Gatherings'],['02','The gathering','Friday dinners · Sunday best · Family'],['03','The everyday','Work · Weekends · Wherever life goes']].map(item=><a href="#new-arrivals" key={item[0]} className="occasion-item"><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><ArrowUpRight size={19}/></a>)}</div></div></section>
    <section className="testimonial-section"><span className="eyebrow">KIND WORDS, WORN WELL</span><div className="quote-mark">“</div><blockquote>There is a feeling you get when a piece is made with care. Hamsra made me feel seen — and completely myself.</blockquote><div className="quote-author"><i/> AMARA O. <span>·</span> LAGOS, NIGERIA</div><div className="quote-dots"><i className="dot-on"/><i/><i/></div></section>
    <section className="newsletter-section"><div className="newsletter-mark">H.</div><div className="newsletter-copy"><h2>A little more <em>meaning.</em></h2><p>New collections, stories and the things worth keeping. Delivered thoughtfully.</p></div><form className="newsletter-form" onSubmit={event => { event.preventDefault(); if (email.includes('@')) setSubscribed(true) }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required placeholder="Your email address" value={email} onChange={event => setEmail(event.target.value)}/><button type="submit" aria-label="Subscribe to newsletter">{subscribed ? <><Check size={16}/> You&apos;re on the list</> : <>Join us <ArrowRight size={16}/></>}</button><small>By subscribing, you agree to receive occasional notes from Hamsra.</small></form></section>
    <footer className="site-footer" id="footer"><div className="footer-top"><div className="footer-brand"><Brand/><p>Modern Nigerian fashion,<br/>made with meaning, always.</p><a href="mailto:hello@hamsra.com">hello@hamsra.com <ArrowUpRight size={13}/></a></div><div className="footer-column"><h3>THE COLLECTION</h3><a href="#new-arrivals">New arrivals</a><a href="#categories">Women&apos;s wear</a><a href="#categories">Occasionwear</a></div><div className="footer-column"><h3>WE&apos;RE HERE</h3><a href="#footer">Our story</a><a href="#footer">Size guide</a><a href="#footer">Contact us</a></div><div className="footer-column"><h3>FOLLOW ALONG</h3><a href="#footer">Instagram <ArrowUpRight size={12}/></a><a href="https://www.tiktok.com" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={12}/></a><a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12}/></a></div><div className="footer-news"><span>MADE WITH INTENTION.<br/>WORN WITH PRIDE.</span><div className="footer-seal">H<span>·</span>C</div></div></div><div className="footer-bottom"><span>© 2026 HAM SRA CLOTHING. ALL RIGHTS RESERVED.</span><span>WORN EVERYWHERE</span><div><a href="#footer">PRIVACY</a><a href="#footer">TERMS</a></div></div></footer>
  </main>
}
