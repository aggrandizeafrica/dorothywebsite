import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../lib/cn'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ------------------------------------------------------------ Parallax */

/**
 * Drifts its content gently against the scroll. `speed` is the share of the
 * distance from the viewport centre (0.08 = subtle). Off for reduced motion.
 */
export function Parallax({ children, speed = 0.08, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [speed])

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  )
}

/* ------------------------------------------------------------- CountUp */

/**
 * Counts up to `value` when scrolled into view. The final number is what is
 * prerendered (and what screen readers and search engines get).
 */
export function CountUp({ value, duration = 1600, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    // Large values such as years count only the last stretch, so they stay legible.
    const from = value > 1000 ? value - 40 : 0
    setShown(from)
    let raf = 0
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          setShown(Math.round(from + (value - from) * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}

/* ------------------------------------------------------------- Marquee */

/** A slow, endless ribbon of words. Decorative: the list is repeated once for screen readers. */
export function Marquee({ items, className, itemClassName }: { items: string[]; className?: string; itemClassName?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-track flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className={cn('flex items-center whitespace-nowrap', itemClassName)}>
          {t}
          <span aria-hidden="true" className="mx-8 text-[0.6em] text-gold md:mx-12">
            ✦
          </span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={cn('marquee flex overflow-hidden', className)}>
      {row(false)}
      {row(true)}
    </div>
  )
}

/* ---------------------------------------------------------- Spin badge */

/** Circular, slowly turning text seal. */
export function SpinBadge({ text, className, children }: { text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cn(!/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', 'aspect-square', className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[13px] font-semibold uppercase" style={{ letterSpacing: '0.24em' }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------ Scroll progress */

/** Thin gold line at the very top showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={ref} className="h-full origin-left bg-gradient-to-r from-gold via-gold to-royal" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
