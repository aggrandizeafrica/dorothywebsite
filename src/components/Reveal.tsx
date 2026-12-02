import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../lib/cn'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer?.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
  }
  return observer
}

type Props = {
  children: ReactNode
  className?: string
  /** Stagger step (each step ≈ 110ms) */
  delay?: number
  as?: 'div' | 'li' | 'section' | 'span'
  /** up: fade and rise · clip: image wipes open from below · lines: each `.line` slides up in turn */
  variant?: 'up' | 'clip' | 'lines'
}

/** Gently fades content up as it scrolls into view. Respects prefers-reduced-motion via CSS. */
export function Reveal({ children, className, delay = 0, as: Tag = 'div', variant = 'up' }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }
    const obs = getObserver()
    obs.observe(el)
    return () => obs.unobserve(el)
  }, [])

  return (
    <Tag
      ref={ref as any}
      className={cn('reveal', variant !== 'up' && `reveal-${variant}`, className)}
      style={{ '--d': delay } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
