import { site } from './site'

export type PageMeta = {
  title: string
  description: string
  /** Extra JSON-LD blocks for this page */
  schema?: Record<string, unknown>[]
}

const abs = (path: string) => (site.siteUrl ? `${site.siteUrl}${path}` : undefined)

const personId = site.siteUrl ? `${site.siteUrl}/#dorothy` : undefined

export const personSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  ...(personId && { '@id': personId, url: site.siteUrl }),
  name: 'Dorothy Osango',
  alternateName: [
    'Dhottie Osango',
    'Dorothy “Dhottie” Osango',
    'Dorothy Dhottie Osango',
    'Dorothy Ajando Osango',
    'Dorothy Osango Ajando',
  ],
  jobTitle: ['CEO, Blue Future Insurance Agency', 'CEO, Dhottie Global', 'Unit Manager, ICEA LION'],
  description:
    'Nairobi-based financial strategist, entrepreneur, award-winning sales leader and author of The Blue Future: Grit, Growth, and the Giving Heart.',
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  worksFor: [
    { '@type': 'Organization', name: 'Blue Future Insurance Agency' },
    { '@type': 'Organization', name: 'Dhottie Global' },
    { '@type': 'Organization', name: 'ICEA LION' },
  ],
  award: [
    'National Sales Star',
    'Woman of Excellence',
    'AKI Awards, four-time honouree, Association of Kenya Insurers',
    'AKI Agents of the Year Awards (AAYA) 2018 Qualifier, Association of Kenya Insurers',
    'AKI Awards 2019 Qualifier, Life Assurance Business',
    'AKI Awards 2021 Qualifier, Life Assurance Business',
    'Liberty Certificate of Recognition, 2018 Academy Contest',
  ],
  knowsAbout: ['Insurance', 'Financial protection', 'Legacy planning', 'Sales leadership', 'Personal branding'],
  ...(site.socials.length > 0 && { sameAs: site.socials.map((s) => s.href) }),
}

const founderRef = personId ? { '@id': personId } : { '@type': 'Person', name: 'Dorothy Osango' }

const blueFutureSchema = {
  '@context': 'https://schema.org',
  '@type': 'InsuranceAgency',
  name: 'Blue Future Insurance Agency',
  description:
    'Financial protection, insurance advisory and long-term financial security for individuals, families and businesses.',
  founder: founderRef,
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  ...(site.blueFuture.website && { url: site.blueFuture.website }),
}

const dhottieSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Dhottie Global',
  description: 'Branding, corporate solutions, strategic positioning and commercial excellence.',
  ...(site.dhottieGlobal.website && { url: site.dhottieGlobal.website }),
}

/** Book schema is only emitted once real publication details are supplied. */
const bookSchema =
  site.book.isbn || site.book.publisher
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: `${site.book.title}: ${site.book.subtitle}`,
          author: founderRef,
          ...(site.book.publisher && { publisher: { '@type': 'Organization', name: site.book.publisher } }),
          ...(site.book.isbn && { isbn: site.book.isbn }),
          ...(site.book.year && { datePublished: site.book.year }),
        },
      ]
    : []

export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Dorothy “Dhottie” Osango | Financial Strategist, Entrepreneur & Author',
    description:
      'Dorothy “Dhottie” Osango is a Nairobi-based financial strategist, award-winning sales leader, CEO of Blue Future Insurance Agency and Dhottie Global, and author of The Blue Future.',
  },
  '/about': {
    title: 'About Dorothy Osango | A Story of Grit, Growth and Purpose',
    description:
      'From fifteen sales in her first month at Liberty in 2017 to founding Blue Future Insurance Agency — the story, philosophy, faith and family behind Dorothy “Dhottie” Osango.',
  },
  '/leadership': {
    title: 'Leadership & Impact | Dorothy Osango and the Power of Must',
    description:
      'Dorothy Osango’s leadership philosophy — the Power of Must, ethical leadership, sales excellence and resilience — plus milestones, recognition and speaking topics.',
  },
  '/blue-future': {
    title: 'Blue Future Insurance Agency | Founded by Dorothy Osango',
    description:
      'Blue Future Insurance Agency helps individuals, families and businesses make informed decisions about financial protection, security and legacy. Founded by Dorothy Osango in Nairobi.',
    schema: [blueFutureSchema],
  },
  '/dhottie-global': {
    title: 'Dhottie Global | Branding & Corporate Solutions — Dorothy Osango',
    description:
      'Dhottie Global, led by Dorothy Osango, helps businesses elevate their brand presence, strengthen their positioning and present themselves with confidence and excellence.',
    schema: [dhottieSchema],
  },
  '/the-book': {
    title: 'The Blue Future: Grit, Growth, and the Giving Heart | Dorothy Osango',
    description:
      'The Blue Future: Grit, Growth, and the Giving Heart — the memoir of Dorothy “Dhottie” Osango, on resilience, the Power of Must and building a legacy beyond success.',
    schema: bookSchema,
  },
  '/gallery': {
    title: 'Gallery | Dorothy “Dhottie” Osango — Portraits, Events & Recognition',
    description:
      'Photographs of Dorothy “Dhottie” Osango: portraits, speaking and events, recognition from Liberty and the Association of Kenya Insurers, and moments from her businesses and book.',
  },
  '/contact': {
    title: 'Contact Dorothy Osango | Advisory, Speaking & Enquiries',
    description:
      'Connect with Dorothy Osango for financial protection enquiries, corporate branding, speaking and mentorship, book and media requests.',
  },
  '/404': {
    title: 'Page Not Found | Dorothy Osango',
    description: 'The page you were looking for could not be found.',
  },
}

export const routePaths = Object.keys(pages).filter((p) => p !== '/404')

export function getMeta(path: string): PageMeta {
  const clean = path.replace(/\/+$/, '') || '/'
  return pages[clean] ?? pages['/404']
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Static <head> tags for prerendered HTML. */
export function headTags(path: string): string {
  const meta = getMeta(path)
  const url = path === '/404' ? undefined : abs(path === '/' ? '/' : path)
  const ogImage = abs('/og-image.jpg') ?? '/og-image.jpg'
  const schemas = [personSchema, ...(meta.schema ?? [])]
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    path === '/404' ? `<meta name="robots" content="noindex" />` : '',
    url ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="${path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_KE" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    ...schemas.map(
      (s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
    .filter(Boolean)
    .join('\n    ')
}
