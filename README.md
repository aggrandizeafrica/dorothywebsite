# Dorothy “Dhottie” Osango — Personal Brand Website

*Building Futures. Protecting Legacies. Living with Purpose.*

A bespoke, editorial personal-brand website for Dorothy “Dhottie” Osango: CEO of Blue Future Insurance Agency and Dhottie Global, award-winning senior advisor and author of *The Blue Future: Grit, Growth, and the Giving Heart*.

**→ To add photographs, logos, the book cover and video links, see [`ASSETS.md`](./ASSETS.md).**

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero, the woman behind the Blue Future, recognition, the Power of Must, video, business ecosystem, book, speaking, closing statement |
| `/about` | About Dorothy: an editorial biography in eight chapters |
| `/leadership` | Leadership & Impact: Power of Must, principles, milestones timeline, recognition, speaking topics |
| `/blue-future` | Blue Future Insurance Agency: philosophy, who it serves, approach, FAQ, disclaimer |
| `/dhottie-global` | Dhottie Global: branding and corporate solutions |
| `/the-book` | *The Blue Future* memoir landing page |
| `/gallery` | Filterable photo gallery with an accessible lightbox (Esc, ← →) |
| `/contact` | Enquiry categories and a validated contact form (`/contact?topic=speaking` preselects a category) |

## Tech stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4.** Design tokens live in `src/styles.css` (`@theme`).
- **React Router 7**
- **Self-hosted fonts:** Cormorant Garamond (editorial serif) and Manrope (sans)
- **Lucide** icons
- **Static prerendering.** Every route is rendered to real HTML at build time (`scripts/prerender.mjs`), with unique titles, meta descriptions, Open Graph/Twitter tags and JSON-LD (Person, InsuranceAgency, Organization, and Book once details exist). The app then hydrates in the browser.
- Motion uses a lightweight IntersectionObserver. There is no animation library. All motion is disabled under `prefers-reduced-motion`.

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build and prerender to dist/
npm run preview    # serve the production build locally
```

## Configuration

Copy `.env.example` to `.env` (or set these in your hosting dashboard):

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Live domain, e.g. `https://www.example.com`. Enables canonical URLs, absolute Open Graph URLs and `sitemap.xml`. |
| `VITE_CONTACT_ENDPOINT` | URL that receives the contact form as a JSON `POST`. |

### Connecting the contact form

There is no backend, and the form never pretends to send. Until `VITE_CONTACT_ENDPOINT` is set, a visitor who submits sees a clear notice that the message has **not** been sent. If an email is configured in `src/content/site.ts`, the notice also offers to send the message by email.

To go live, the simplest option is [Formspree](https://formspree.io):
1. Create a form and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. Set `VITE_CONTACT_ENDPOINT` to that URL and rebuild.

Any service that accepts a JSON POST and returns a 2xx status will work, such as Basin, Getform or a serverless function. A hidden honeypot field filters simple bots.

There is one form engine (`src/components/ContactForm.tsx`) driven by `src/content/enquiries.ts`. Each enquiry type adds its own questions:

| Type | Where it appears | Extra questions |
|---|---|---|
| Financial protection & insurance | Blue Future page, Contact | Who it's for, preferred contact method |
| Corporate branding & business solutions | Dhottie Global page, Contact | Area of interest, company website |
| Speaking & mentorship | Leadership page, Contact | Event or organisation, format, date, location, audience size |
| Book & media | The Book page, Contact | Request type, outlet, deadline |
| General | Contact | None |

Every submission includes `fullName`, `email`, `phone`, `organization`, `enquiryType`, `enquiryLabel`, `message` and `_subject`, plus the extra answers for that type. All forms post to the same endpoint, and the `enquiryLabel` and `_subject` fields say which form a message came from.

## Deployment

`dist/` is a static site that works on Netlify, Vercel, Cloudflare Pages or any static host.
- **Build command:** `npm run build`
- **Output directory:** `dist`
- Each route is output as `route/index.html`. Unknown URLs are served `404.html` (a `_redirects` file is included for Netlify and Cloudflare).

## Where to edit things

| What | File |
|---|---|
| Contact details, socials, book details, regulatory note | `src/content/site.ts` |
| Image filenames and video links | `src/content/media.ts` |
| Honours, milestones, speaking topics | `src/content/achievements.ts` |
| Page titles, descriptions, structured data | `src/content/seo.ts` |
| Colours and typography | `src/styles.css` |
| Page copy | `src/pages/*.tsx` |

## Content integrity

All copy is based on Dorothy's confirmed biography. No awards, dates, statistics, testimonials, reviews, products, prices, purchase links or contact details have been invented. Where details are missing, fields are left empty and hidden, or marked "coming soon". [`ASSETS.md`](./ASSETS.md) lists everything still to confirm.
