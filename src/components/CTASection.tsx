import type { ReactNode } from 'react'
import { Monogram } from './Monogram'
import { Reveal } from './Reveal'

type Props = {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  actions: ReactNode
}

/** Full-width navy closing statement. */
export function CTASection({ eyebrow, title, children, actions }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-deep py-24 text-ivory md:py-36">
      <Monogram
        className="pointer-events-none absolute -right-24 top-1/2 w-[34rem] -translate-y-1/2 text-[13rem] text-ivory/[0.04] md:-right-10"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="container-x relative text-center">
        {eyebrow && (
          <Reveal>
            <p className="eyebrow justify-center">{eyebrow}</p>
          </Reveal>
        )}
        <Reveal delay={1}>
          <h2 className="h-section mx-auto mt-6 max-w-4xl">{title}</h2>
        </Reveal>
        {children && (
          <Reveal delay={2}>
            <div className="lede mx-auto mt-7 max-w-2xl">{children}</div>
          </Reveal>
        )}
        <Reveal delay={3}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">{actions}</div>
        </Reveal>
      </div>
    </section>
  )
}
