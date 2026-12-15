'use client'

import { ShopProvider } from './shop-context'
import { Preloader } from './Preloader'
import { CustomCursor } from './CustomCursor'
import { ScrollProgress } from './ScrollProgress'
import { Header } from './Header'
import { Hero } from './Hero'
import { Collections } from './Collections'
import { Shop } from './Shop'
import { Lookbook } from './Lookbook'
import { Story } from './Story'
import { Testimonial } from './Testimonial'
import { Newsletter } from './Newsletter'
import { Footer } from './Footer'
import { QuickView } from './QuickView'
import { BagDrawer } from './BagDrawer'
import { Toaster } from './Toaster'

export function Storefront() {
  return (
    <ShopProvider>
      <a className="skip-link" href="#shop">
        Skip to the collection
      </a>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Collections />
        <Shop />
        <Lookbook />
        <Story />
        <Testimonial />
        <Newsletter />
      </main>
      <Footer />
      <BagDrawer />
      <QuickView />
      <Toaster />
    </ShopProvider>
  )
}
