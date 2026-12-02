import type { ReactNode } from 'react'
import type { EnquiryType } from '../content/enquiries'
import { ContactForm } from './ContactForm'
import { Reveal } from './Reveal'

type Props = {
  type: EnquiryType
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  /** Short reassurance points shown beside the form */
  points?: string[]
}

/** A page-specific enquiry form on navy, anchored at #enquire. */
export function EnquirySection({ type, eyebrow, title, children, points }: Props) {
  return (
    <section id="enquire" className="on-dark relative scroll-mt-16 overflow-hidden bg-navy-deep py-24 text-ivory md:py-32">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-[15%] -top-[25%] h-[70vh] w-[70vh] rounded-full bg-royal/40 blur-[120px]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">{eyebrow}</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section mt-6">{title}</h2>
            </Reveal>
            {children && (
              <Reveal delay={2}>
                <div className="lede mt-7">{children}</div>
              </Reveal>
            )}
            {points && (
              <ul className="mt-10 border-t border-ivory/15">
                {points.map((p, i) => (
                  <Reveal as="li" key={p} delay={i} className="flex gap-4 border-b border-ivory/15 py-4 text-sm text-ivory/75">
                    <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-gold" />
                    {p}
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </div>
        <Reveal delay={1} className="lg:col-span-7">
          <ContactForm enquiryType={type} className="shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]" />
        </Reveal>
      </div>
    </section>
  )
}
