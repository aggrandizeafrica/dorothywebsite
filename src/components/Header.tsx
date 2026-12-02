import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ArrowRight, Menu, X } from 'lucide-react'
import { nav, site } from '../content/site'
import { cn } from '../lib/cn'
import { Monogram } from './Monogram'

/** Routes whose hero is navy — the header starts in its light-on-dark state there. */
const DARK_HERO_ROUTES = ['/', '/leadership', '/blue-future']

export function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const darkHero = DARK_HERO_ROUTES.includes(pathname)
  const light = darkHero && !scrolled && !open

  // Sticky header: solid after scrolling, tucks away on scroll down, returns on scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 320 && y > last + 4 ? true : y < last - 4 ? false : (h) => h)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>('a,button')].filter(
          Boolean,
        ) as HTMLElement[]
        const first = items[0]
        const lastItem = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          lastItem.focus()
        } else if (!e.shiftKey && document.activeElement === lastItem) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-navy px-4 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-editorial)]',
          hidden && !open && '-translate-y-[130%]',
          open && 'bg-navy-deep',
        )}
      >
        <div className="container-x">
        {/* Once scrolled, the bar floats as a frosted pill */}
        <div
          className={cn(
            'flex items-center justify-between gap-6 transition-[height,margin,padding,background-color,box-shadow,border-radius] duration-500 ease-[var(--ease-editorial)]',
            scrolled && !open
              ? '-mx-2 mt-3 h-16 rounded-full bg-ivory/80 pl-4 pr-2 shadow-[0_18px_40px_-24px_rgb(10_29_49/0.45)] ring-1 ring-navy/10 backdrop-blur-xl backdrop-saturate-150 sm:-mx-4 sm:pl-6 md:h-[4.5rem]'
              : 'h-20 md:h-24',
          )}
        >
          <Link
            to="/"
            className={cn(
              'group flex items-center gap-3 transition-colors duration-500',
              light || open ? 'text-ivory' : 'text-navy',
            )}
            aria-label={`${site.name} — home`}
          >
            <Monogram className={cn('w-10 text-[0.95rem] transition-colors', light || open ? 'text-gold' : 'text-gold-ink')} />
            <span className="flex flex-col leading-none">
              <span className="whitespace-nowrap font-serif text-[1.35rem] font-medium tracking-tight">Dorothy Osango</span>
              <span
                className={cn(
                  'mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.34em]',
                  light || open ? 'text-gold' : 'text-gold-ink',
                )}
              >
                “Dhottie”
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-5 min-[1440px]:gap-7">
              {nav.map((item) => (
                <li key={item.to} className={item.to === '/' ? 'hidden min-[1440px]:block' : undefined}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'relative whitespace-nowrap py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-300',
                        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:content-['']",
                        'hover:after:scale-x-100',
                        light ? 'text-ivory/85 hover:text-ivory after:bg-gold' : 'text-navy/75 hover:text-navy after:bg-gold-ink',
                        isActive && (light ? 'text-ivory after:scale-x-100' : 'text-navy after:scale-x-100'),
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={cn('btn hidden min-h-11 px-6 md:inline-flex', light ? 'btn-outline-light' : 'btn-primary', open && 'md:hidden')}
            >
              Connect with Dorothy
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full border transition-colors xl:hidden',
                light || open ? 'border-ivory/30 text-ivory' : 'border-navy/20 text-navy',
              )}
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark fixed inset-0 z-40 overflow-y-auto bg-navy-deep pt-24 text-ivory xl:hidden"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_100%_0%,rgb(29_79_145/0.45),transparent_70%)]" />
          <nav aria-label="Mobile" className="container-x relative flex min-h-[calc(100dvh-6rem)] flex-col pb-10">
            <ul className="mt-6 flex flex-col">
              {nav.map((item, i) => (
                <li key={item.to} className="menu-item-in border-b border-ivory/10" style={{ animationDelay: `${60 + i * 55}ms` }}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-baseline gap-5 py-4 font-serif text-[2rem] leading-none transition-colors sm:text-[2.5rem]',
                        isActive ? 'text-gold' : 'text-ivory hover:text-gold',
                      )
                    }
                  >
                    <span className="w-6 font-sans text-[0.625rem] font-semibold tracking-[0.2em] text-ivory/40">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="menu-item-in mt-auto pt-10" style={{ animationDelay: '480ms' }}>
              <Link to="/contact" className="btn btn-gold w-full sm:w-auto">
                Connect with Dorothy <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <p className="mt-8 font-serif text-lg italic text-ivory/60">{site.tagline}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
