export type Product = {
  id: number
  name: string
  type: string
  price: number
  image: string
  hoverImage: string
  tag: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  filters: string[]
}

export type Collection = {
  id: string
  name: string
  note: string
  image: string
  filter: string
}

export type Occasion = {
  id: string
  label: string
  note: string
  productIds: number[]
}

export const photo = (id: string, width = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const formatPrice = (price: number) => `₦${price.toLocaleString('en-NG')}`

export const FREE_DELIVERY_THRESHOLD = 250000

export const filters = [
  'All pieces',
  'Ankara',
  'Adire',
  'Aso-Oke',
  'Tailored',
  'Occasion',
  'Two-piece',
]

export const collections: Collection[] = [
  {
    id: 'mens-native',
    name: "Men's Native Wear",
    note: 'Modern classics, made yours',
    image: 'photo-1617137968427-85924c800a22',
    filter: 'Tailored',
  },
  {
    id: 'womens-traditional',
    name: "Women's Traditional Wear",
    note: 'For every kind of occasion',
    image: 'photo-1539109136881-3be0616acf4b',
    filter: 'Occasion',
  },
  {
    id: 'ankara',
    name: 'Ankara Collections',
    note: 'Colour with a point of view',
    image: 'photo-1534528741775-53994a69daeb',
    filter: 'Ankara',
  },
  {
    id: 'adire',
    name: 'Adire Collections',
    note: 'Indigo, reimagined',
    image: 'photo-1539008835657-9e8e9680c956',
    filter: 'Adire',
  },
  {
    id: 'aso-oke',
    name: 'Aso-Oke Designs',
    note: 'A heritage, beautifully woven',
    image: 'photo-1539109136881-3be0616acf4b',
    filter: 'Aso-Oke',
  },
  {
    id: 'two-piece',
    name: 'Matching Two-Piece Sets',
    note: 'Made to move together',
    image: 'photo-1529139574466-a303027c1d8b',
    filter: 'Two-piece',
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: 'The Olúwa Senator Set',
    type: 'Modern Senator',
    price: 185000,
    image: 'photo-1617137968427-85924c800a22',
    hoverImage: 'photo-1529139574466-a303027c1d8b',
    tag: 'NEW ARRIVAL',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#303b30' },
      { name: 'Sand', hex: '#c6b59b' },
      { name: 'Ink', hex: '#1d2630' },
    ],
    description:
      'A clean-cut senator set with a mandarin collar and matching tailored trousers, finished in a deep olive tone.',
    filters: ['Tailored'],
  },
  {
    id: 2,
    name: 'Ìfẹ́ Ankara Corset Gown',
    type: 'Ankara · Occasion',
    price: 245000,
    image: 'photo-1534528741775-53994a69daeb',
    hoverImage: 'photo-1539008835657-9e8e9680c956',
    tag: 'BESTSELLER',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Terracotta', hex: '#a44432' },
      { name: 'Ochre', hex: '#ddad42' },
      { name: 'Forest', hex: '#273a37' },
    ],
    description:
      'A sculpted Ankara corset bodice falls into a floor-length skirt, cut to hold its shape from ceremony to after-party.',
    filters: ['Ankara', 'Occasion'],
  },
  {
    id: 3,
    name: 'The Akin Aso-Oke Blazer',
    type: 'Aso-Oke · Tailored',
    price: 320000,
    image: 'photo-1617137968427-85924c800a22',
    hoverImage: 'photo-1539109136881-3be0616acf4b',
    tag: 'HANDWOVEN',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Straw', hex: '#b9945e' },
      { name: 'Moss', hex: '#39433a' },
    ],
    description:
      'A tailored blazer built on handwoven Aso-Oke, with a structured shoulder and a soft straw ground.',
    filters: ['Tailored', 'Aso-Oke'],
  },
  {
    id: 4,
    name: 'Àṣẹ Adire Co-ord',
    type: 'Adire · Two-piece',
    price: 198000,
    image: 'photo-1539008835657-9e8e9680c956',
    hoverImage: 'photo-1534528741775-53994a69daeb',
    tag: 'NEW ARRIVAL',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Indigo', hex: '#33475a' },
      { name: 'Clay', hex: '#9d5942' },
    ],
    description:
      'An indigo-dyed Adire two-piece with a relaxed wrap top and wide-leg trousers that move together.',
    filters: ['Adire', 'Two-piece'],
  },
  {
    id: 5,
    name: 'The Dùró Modern Agbada',
    type: 'Agbada · Occasion',
    price: 395000,
    image: 'photo-1617137968427-85924c800a22',
    hoverImage: 'photo-1539109136881-3be0616acf4b',
    tag: 'LIMITED',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ivory', hex: '#ece5d9' },
      { name: 'Sage', hex: '#53604b' },
    ],
    description:
      'A modern agbada with a wide three-piece drape, embroidered neckline and generous room through the sleeve.',
    filters: ['Occasion', 'Tailored'],
  },
  {
    id: 6,
    name: 'Ọ̀ṣun Sculpted Midi',
    type: 'Ankara · Occasion',
    price: 228000,
    image: 'photo-1534528741775-53994a69daeb',
    hoverImage: 'photo-1539008835657-9e8e9680c956',
    tag: 'NEW ARRIVAL',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Burnt Orange', hex: '#c1723b' },
      { name: 'Midnight', hex: '#26374c' },
    ],
    description:
      'A fitted Ankara midi with a sculpted waist and a banded neckline, cut to finish just below the knee.',
    filters: ['Ankara', 'Occasion'],
  },
  {
    id: 7,
    name: 'Ìrètí Lace Occasion Set',
    type: 'Lace · Occasion',
    price: 275000,
    image: 'photo-1539008835657-9e8e9680c956',
    hoverImage: 'photo-1534528741775-53994a69daeb',
    tag: 'MADE TO ORDER',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne', hex: '#e3d8c4' },
      { name: 'Sage', hex: '#68705e' },
    ],
    description:
      'A lace occasion set with a softly structured top and matching bottom, made to order in your size.',
    filters: ['Occasion'],
  },
  {
    id: 8,
    name: 'The Kola Adire Jacket',
    type: 'Adire · Tailored',
    price: 165000,
    image: 'photo-1529139574466-a303027c1d8b',
    hoverImage: 'photo-1539008835657-9e8e9680c956',
    tag: 'HAND-DYED',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo', hex: '#34465a' },
      { name: 'Clay', hex: '#855341' },
    ],
    description:
      'A relaxed, hand-dyed Adire jacket with a camp collar and patch pockets, easy over a tee or a shirt.',
    filters: ['Adire', 'Tailored'],
  },
]

export const occasions: Occasion[] = [
  {
    id: 'wedding',
    label: 'Wedding',
    note: 'Ceremony-ready pieces with considered structure.',
    productIds: [7, 5, 2],
  },
  {
    id: 'owambe',
    label: 'Owambe',
    note: 'For long celebrations and late-night dancing.',
    productIds: [2, 6, 7],
  },
  {
    id: 'casual',
    label: 'Casual',
    note: 'Easy tailoring for unhurried days.',
    productIds: [8, 4, 1],
  },
  {
    id: 'date-night',
    label: 'Date night',
    note: 'Quiet confidence, cut close to the body.',
    productIds: [6, 4, 3],
  },
]

export const hotspots: { x: number; y: number; productId: number; label: string }[] = [
  { x: 56, y: 42, productId: 1, label: 'The Olúwa Senator Set' },
  { x: 70, y: 40, productId: 2, label: 'Ìfẹ́ Ankara Corset Gown' },
  { x: 84, y: 42, productId: 4, label: 'Àṣẹ Adire Co-ord' },
]

export const heroChips = [
  { label: 'New arrival', value: 'The Olúwa Senator Set' },
  { label: 'Handwoven', value: 'The Akin Aso-Oke Blazer' },
  { label: 'Hand-dyed', value: 'The Kola Adire Jacket' },
]

export const marqueeWords = ['ANKARA', 'ADIRE', 'ASO-OKE', 'TAILORED']

export function matchesFilter(product: Product, filter: string) {
  if (filter === 'All pieces') return true
  return product.filters.some((item) => item.toLowerCase() === filter.toLowerCase())
}
