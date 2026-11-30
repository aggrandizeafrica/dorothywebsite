/**
 * SITE SETTINGS — edit this file to update contact details, links and facts.
 *
 * Anything left as an empty string or empty list is simply hidden on the
 * website. Nothing here should be filled in with guesses: only add details
 * that Dorothy has confirmed.
 */

export const site = {
  name: 'Dorothy “Dhottie” Osango',
  shortName: 'Dorothy Osango',
  tagline: 'Building Futures. Protecting Legacies. Living with Purpose.',
  location: 'Nairobi, Kenya',

  /** Set VITE_SITE_URL in .env (e.g. https://www.example.com) — used for canonical URLs and the sitemap. */
  siteUrl: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''),

  /** Set VITE_CONTACT_ENDPOINT in .env to connect the contact form (see README). */
  contactFormEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',

  contact: {
    email: '', // TODO: e.g. hello@yourdomain.com
    phone: '', // TODO: e.g. +254 7XX XXX XXX
    whatsapp: '', // TODO: full wa.me link, e.g. https://wa.me/2547XXXXXXXX
  },

  /** Add confirmed profiles only, e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/in/...' } */
  socials: [] as { label: string; href: string }[],

  blueFuture: {
    website: '', // TODO: Blue Future website, if separate
    /** Licensing / regulatory statement exactly as Blue Future must display it. Hidden while empty. */
    regulatoryNote: '',
  },

  dhottieGlobal: {
    website: '', // TODO: Dhottie Global website, if separate
  },

  book: {
    title: 'The Blue Future',
    subtitle: 'Grit, Growth, and the Giving Heart',
    publisher: '', // TODO
    year: '', // TODO
    isbn: '', // TODO
    formats: '', // TODO e.g. 'Paperback · eBook'
    pages: '', // TODO
    /** Confirmed places to buy, e.g. { label: 'Order from …', href: 'https://…' } */
    purchaseLinks: [] as { label: string; href: string }[],
  },
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Dorothy', to: '/about' },
  { label: 'Leadership & Impact', to: '/leadership' },
  { label: 'Blue Future', to: '/blue-future' },
  { label: 'Dhottie Global', to: '/dhottie-global' },
  { label: 'The Book', to: '/the-book' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
] as const

export const disclaimer =
  'Information on this website is for general informational purposes and does not constitute financial, insurance or investment advice. Specific recommendations are subject to individual circumstances and applicable terms.'
