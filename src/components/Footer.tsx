import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { disclaimer, nav, site } from '../content/site'
import { Monogram } from './Monogram'
import { ButtonLink } from './Button'

export function Footer() {
  const year = new Date().getFullYear()
  const { email, phone, whatsapp } = site.contact

  return (
    <footer className="on-dark relative overflow-hidden bg-navy text-ivory">
      <div className="container-x border-b border-ivory/10 py-20 md:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <p className="font-serif text-[clamp(2.2rem,4.6vw,4.25rem)] font-medium leading-[1.02] lg:col-span-8">
            Building Futures.
            <br />
            <span className="italic text-gold">Protecting Legacies.</span>
            <br />
            Living with Purpose.
          </p>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink to="/contact" variant="gold">
              Connect with Dorothy
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Dorothy Osango — home">
            <Monogram className="w-11 text-base text-gold" />
            <span className="font-serif text-2xl">Dorothy “Dhottie” Osango</span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            Financial strategist, entrepreneur, award-winning sales leader and author. Based in {site.location}.
          </p>
        </div>

        <FooterColumn title="Explore" className="lg:col-span-3">
          {nav.slice(1).map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Ventures" className="lg:col-span-2">
          <li>
            <Link to="/blue-future" className="text-sm text-ivory/70 transition-colors hover:text-gold">
              Blue Future Insurance Agency
            </Link>
          </li>
          <li>
            <Link to="/dhottie-global" className="text-sm text-ivory/70 transition-colors hover:text-gold">
              Dhottie Global
            </Link>
          </li>
          <li>
            <Link to="/the-book" className="text-sm text-ivory/70 transition-colors hover:text-gold">
              The Blue Future (memoir)
            </Link>
          </li>
        </FooterColumn>

        <FooterColumn title="Connect" className="lg:col-span-3">
          <li className="text-sm text-ivory/70">{site.location}</li>
          {email && (
            <li>
              <a href={`mailto:${email}`} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                {email}
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                {phone}
              </a>
            </li>
          )}
          {whatsapp && (
            <li>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm text-ivory/70 transition-colors hover:text-gold">
                WhatsApp
              </a>
            </li>
          )}
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-ivory/70 transition-colors hover:text-gold">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/contact" className="text-sm text-ivory/70 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold">
              Send an enquiry
            </Link>
          </li>
        </FooterColumn>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-ivory/10 py-8 text-xs leading-relaxed text-ivory/45 md:flex-row md:justify-between">
        <p>© {year} Dorothy “Dhottie” Osango. All rights reserved.</p>
        <p className="max-w-2xl md:text-right">{disclaimer}</p>
      </div>
    </footer>
  )
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">{title}</h2>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  )
}
