# Hamsra Clothing

An animated, interactive storefront for **Hamsra Clothing**, a contemporary Nigerian fashion brand. Built with Next.js 16, React 19, Tailwind CSS 4 and Motion, the single-page site presents collections, products and brand storytelling in a warm editorial lookbook style.

## Features

- **Preloader** — "HAMSRA" letter reveal that lifts away, shown once per browser session
- **Header** — transparent over the hero, blurred paper on scroll, hides on scroll down and returns on scroll up, live product search, and a full-screen mobile menu
- **Hero** — full-bleed campaign image with slow zoom, scroll and pointer parallax, split-text headline, magnetic CTAs, floating glass chips and a fabric marquee (Ankara · Adire · Aso-Oke · Tailored)
- **Collections** — draggable horizontal rail with a "Drag" cursor; selecting a collection filters the shop grid
- **Shop** — animated category filter with a sliding pill; product cards with hover image swap, wishlist heart pop, colour swatches, quick-add size chips, and a quick-view dialog
- **Bag drawer** — slides in from the right on desktop and up as a bottom sheet on mobile, persists in `localStorage`, shows a complimentary-delivery progress bar (₦250,000), fly-to-bag animation and toasts
- **Lookbook** — campaign image with pulsing hotspot pins that open quick view, plus occasion tabs (Wedding, Owambe, Casual, Date night)
- **Story, testimonial, newsletter and footer** — editorial story with promises list, existing testimonial, newsletter with an animated success state, and a large footer wordmark
- **Global polish** — custom cursor (desktop only), scroll-progress bar, reveal-on-scroll and curtain image reveals, subtle film grain

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- [Motion](https://motion.dev/) (`motion/react`) for animation
- [lucide-react](https://lucide.dev/) for icons
- [shadcn/ui](https://ui.shadcn.com/) and Base UI primitives
- [Vercel Analytics](https://vercel.com/docs/analytics) (production only)

## Getting Started

### Prerequisites

- Node.js 20.17 or newer
- npm (or pnpm)

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  layout.tsx             Root layout: Fraunces + Inter fonts, metadata, viewport, analytics
  page.tsx               Home page rendering the storefront
  globals.css            Tailwind imports, design tokens, film grain, and all component styles
components/
  storefront/
    Storefront.tsx       Composes sections, provider and global overlays
    shop-context.tsx     Bag, wishlist, filters, quick view, toasts, localStorage, fly-to-bag
    Preloader.tsx        Once-per-session intro
    Header.tsx           Scroll-aware header, live search, mobile menu
    Hero.tsx             Parallax hero, split headline, magnetic buttons, chips, marquee
    Collections.tsx      Draggable collection rail that filters the shop
    Shop.tsx             Filter pill, product grid, interactive product cards
    QuickView.tsx        Accessible quick-view dialog / mobile bottom sheet
    BagDrawer.tsx        Persistent bag drawer with delivery progress
    Lookbook.tsx         Hotspot pins and occasion tabs
    Story.tsx            Brand story and promises
    Testimonial.tsx      Customer quote
    Newsletter.tsx       Email signup with animated success state
    Footer.tsx           Footer links and large wordmark
    Reveal.tsx           Reveal-on-scroll and curtain image helpers
    CustomCursor.tsx     Desktop-only custom cursor
    ScrollProgress.tsx   Top scroll progress bar
    Toaster.tsx          Toast notifications
  ui/                    Reusable UI primitives
lib/
  catalog.ts             Products, collections, occasions, hotspots, pricing helpers
  intro.ts               Shared intro-completion store
  use-dialog.ts          Dialog hook: focus trap, Escape close, scroll lock, focus restore
  use-media-query.ts     Responsive media query hook
  utils.ts               Shared utility helpers
public/
  hamsra-campaign.png    Hero, lookbook and campaign imagery
```

## Notes

- All eight products, Naira prices, categories and Unsplash image URLs are kept from the original storefront; the campaign imagery uses `public/hamsra-campaign.png`.
- Fonts are loaded with `next/font/google`: Fraunces for headings, Inter for body text. Design tokens live at the top of `app/globals.css` (`--paper: #faf6ef`, `--ink: #1b1612`, `--terracotta: #b4451f`, `--indigo: #1f3a5f`).
- Motion only animates `transform`, `opacity` and `filter`, and respects `prefers-reduced-motion`.
- Dialogs trap focus, close on Escape and restore focus; the lookbook/category tabs, filter pills and form states expose ARIA attributes, and controls are keyboard operable.
- The bag and wishlist persist in `localStorage` (`hamsra-bag-v1`, `hamsra-wishes-v1`). Checkout is an email order enquiry to `hello@hamsra.com` — no payment backend is connected.
- `tailwindcss` and `@tailwindcss/postcss` are pinned to `4.3.3` to keep `@tailwindcss/node` on a CommonJS-compatible `magic-string` version.
