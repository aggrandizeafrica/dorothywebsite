import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { site } from '../content/site'
import { ContactForm, enquiryTypes, type EnquiryType } from '../components/ContactForm'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'

export default function Contact() {
  const [params, setParams] = useSearchParams()
  // The page is prerendered without a query string, so apply ?topic= only after hydration.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const topic = mounted ? params.get('topic') : null
  const enquiryType: EnquiryType | '' = enquiryTypes.some((t) => t.value === topic) ? (topic as EnquiryType) : ''

  const choose = (t: EnquiryType) => setParams({ topic: t }, { replace: true, preventScrollReset: true })

  const { email, phone, whatsapp } = site.contact

  return (
    <section className="bg-ivory pb-24 pt-32 md:pb-36 md:pt-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="display mt-6">
              Let’s Start <span className="accent">a Conversation.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede mt-8 max-w-md">
              Whether you are planning for your family’s future, elevating your brand or looking for a speaker who
              will move your audience to action — Dorothy would be glad to hear from you.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <fieldset className="mt-12">
              <legend className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-slate">How can Dorothy help?</legend>
              <div className="mt-5 border-t border-navy/12">
                {enquiryTypes.map((t, i) => {
                  const active = enquiryType === t.value
                  return (
                    <label
                      key={t.value}
                      className={cn(
                        'group flex cursor-pointer items-center gap-5 border-b border-navy/12 py-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-royal',
                        active ? 'text-navy' : 'text-ink/70 hover:text-navy',
                      )}
                    >
                      <input
                        type="radio"
                        name="enquiry-category"
                        value={t.value}
                        checked={active}
                        onChange={() => choose(t.value)}
                        className="sr-only"
                      />
                      <span className={cn('w-7 font-serif text-lg italic', active ? 'text-gold-ink' : 'text-slate/70')}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1">
                        <span className="block font-serif text-[1.35rem] leading-tight">{t.label}</span>
                        <span className="mt-0.5 block text-xs text-slate">{t.note}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-3 w-3 rounded-full border transition-colors',
                          active ? 'border-gold-ink bg-gold' : 'border-navy/30 group-hover:border-navy',
                        )}
                      />
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </Reveal>

          <Reveal delay={3} className="mt-12 space-y-2 text-sm text-ink/70">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-slate">Based in</p>
            <p className="font-serif text-2xl text-navy">{site.location}</p>
            {email && (
              <p>
                <a className="underline decoration-gold underline-offset-4 hover:text-navy" href={`mailto:${email}`}>
                  {email}
                </a>
              </p>
            )}
            {phone && (
              <p>
                <a className="underline decoration-gold underline-offset-4 hover:text-navy" href={`tel:${phone.replace(/\s/g, '')}`}>
                  {phone}
                </a>
              </p>
            )}
            {whatsapp && (
              <p>
                <a className="underline decoration-gold underline-offset-4 hover:text-navy" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </a>
              </p>
            )}
          </Reveal>
        </div>

        <Reveal delay={2} className="lg:col-span-7">
          <div className="relative shadow-[0_40px_80px_-50px_rgb(10_29_49/0.4)] lg:sticky lg:top-28">
            <ContactForm enquiryType={enquiryType} onEnquiryTypeChange={choose} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
