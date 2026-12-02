import { Plus } from 'lucide-react'
import { media } from '../content/media'
import { firstAvailable, hasImage } from '../content/available'
import { disclaimer, site } from '../content/site'
import { ButtonLink } from '../components/Button'
import { BrandLogo } from '../components/BrandLogo'
import { EnquirySection } from '../components/EnquirySection'
import { MediaImage } from '../components/MediaImage'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'

/** Until an advisory photograph is added, Dorothy's navy-suit portrait stands in. */
const advisoryImage = firstAvailable(media.blueFutureAdvisory, media.fullLength)

const philosophy = [
  { title: 'Listen first', text: 'Every recommendation begins with understanding your life, your responsibilities and your goals.' },
  { title: 'Advise with clarity', text: 'Plain explanations, honest answers and no pressure — so every decision is an informed one.' },
  { title: 'Think long-term', text: 'Protection is planned around the future you want to build, not just the needs of today.' },
  { title: 'Stay close', text: 'A relationship that continues as your life, family and business change.' },
]

const audiences = [
  {
    title: 'Individuals & Professionals',
    text: 'For those building careers and wealth who want to protect their income, their plans and the lifestyle they have worked for.',
  },
  {
    title: 'Families',
    text: 'For parents and households who want to know that the people who depend on them are provided for — whatever tomorrow brings.',
  },
  {
    title: 'Businesses',
    text: 'For owners and leaders who want to safeguard what they have built, and care for the people who help build it.',
  },
]

const considerations = [
  'Protecting your income and the lifestyle you have built',
  'Providing for the people who depend on you',
  'Safeguarding your business and the people within it',
  'Planning, with intention, the legacy you want to leave',
]

const process = [
  { title: 'Conversation', text: 'An unhurried first conversation about where you are and what matters most to you.' },
  { title: 'Understanding', text: 'A careful look at your circumstances, responsibilities and long-term goals.' },
  { title: 'Guidance', text: 'Clear, honest guidance on the options that fit your situation — explained in plain language.' },
  { title: 'Partnership', text: 'Ongoing support and regular reviews as your life, family and business evolve.' },
]

const faqs = [
  {
    q: 'Who does Blue Future work with?',
    a: 'Blue Future Insurance Agency works with individuals, families and businesses who want to make informed decisions about financial protection and long-term security.',
  },
  {
    q: 'What happens in a first conversation?',
    a: 'A first conversation is about understanding you — your circumstances, your priorities and the future you are planning for. Any guidance that follows is based on that understanding.',
  },
  {
    q: 'Is the information on this website financial advice?',
    a: 'No. The information on this website is general in nature. Specific recommendations depend on your individual circumstances and the applicable terms of any product.',
  },
  {
    q: 'How do I get started?',
    a: 'Send an enquiry through the contact page, choosing “Financial protection & insurance”, and the Blue Future team will be in touch to arrange a conversation.',
  },
]

export default function BlueFuture() {
  return (
    <>
      <PageHero
        dark
        eyebrow="Blue Future Insurance Agency"
        title={
          <>
            Protect What Matters. <span className="accent">Build What Lasts.</span>
          </>
        }
        lede={
          <p>
            Financial protection begins with understanding what matters most to you. Blue Future Insurance Agency is
            built around thoughtful advice, trusted relationships and helping individuals, families and businesses
            prepare for tomorrow.
          </p>
        }
        actions={
          <>
            <ButtonLink to="#enquire" variant="gold">
              Book a Conversation
            </ButtonLink>
            <ButtonLink to="#approach" variant="outline-light">
              Our Approach
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative mx-auto aspect-square max-w-sm">
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-ivory/15" />
            <div aria-hidden="true" className="absolute inset-8 rounded-full border border-gold/35" />
            <div aria-hidden="true" className="absolute inset-16 rounded-full bg-gradient-to-br from-royal/60 to-navy-deep" />
            <div className="absolute inset-0 flex items-center justify-center p-24">
              <BrandLogo item={media.blueFutureLogo} wordmark="Blue Future" sub="Insurance Agency" tone="light" className="h-20 text-center" />
            </div>
          </div>
        }
      />

      {/* About */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro
              eyebrow="About Blue Future"
              title={
                <>
                  Protection Is Personal. <span className="accent">So Is Our Advice.</span>
                </>
              }
            >
              <p>
                Founded by Dorothy “Dhottie” Osango, Blue Future Insurance Agency brings together her years of
                experience in the insurance industry and a simple belief: people deserve advice that is honest,
                clear and built around their lives.
              </p>
              <p className="mt-5">
                The name says it all. A blue future is a secure one — a future where the people and plans you care
                about are protected, and where what you build today can be passed on tomorrow.
              </p>
            </SectionIntro>
          </div>
          {advisoryImage && (
            <Reveal variant="clip" delay={1} className="lg:col-span-5 lg:col-start-8">
              <MediaImage item={advisoryImage} position="50% 20%" className="aspect-[4/5]" />
            </Reveal>
          )}
        </div>
      </section>

      {/* In the office */}
      {(hasImage(media.blueFutureTeam) || hasImage(media.blueFutureOffice)) && (
        <section aria-label="Blue Future in pictures" className="bg-ivory pb-24 md:pb-36">
          <div className="container-x grid gap-6 md:grid-cols-12">
            {hasImage(media.blueFutureTeam) && (
              <Reveal variant="clip" className={hasImage(media.blueFutureOffice) ? 'md:col-span-7' : 'md:col-span-12'}>
                <MediaImage item={media.blueFutureTeam} className="aspect-[3/2]" />
              </Reveal>
            )}
            {hasImage(media.blueFutureOffice) && (
              <Reveal variant="clip" delay={1} className={hasImage(media.blueFutureTeam) ? 'md:col-span-5 md:mt-24' : 'md:col-span-6'}>
                <MediaImage item={media.blueFutureOffice} className="aspect-[4/5]" />
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/60">
                  Trusted relationships are built in person — one conversation at a time.
                </p>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Philosophy */}
      <section id="approach" className="scroll-mt-20 bg-white py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionIntro eyebrow="Dorothy’s Advisory Philosophy" title="Advice That Starts with You." />
            </div>
            <Reveal delay={1} className="lg:col-span-6 lg:col-start-7 lg:self-end">
              <p className="lede">
                Dorothy built her career on relationships, not transactions. At Blue Future, that means taking the
                time to understand before recommending — and being there long after the first conversation.
              </p>
            </Reveal>
          </div>
          <ol className="mt-16 grid gap-px bg-navy/12 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i} className="bg-white py-8 sm:p-8 lg:p-10">
                <span className="font-serif text-3xl italic text-royal">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-serif text-[1.75rem] leading-tight text-navy">{p.title}</h3>
                <p className="body-copy mt-3">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-mist py-24 md:py-36">
        <div className="container-x">
          <SectionIntro eyebrow="Who Blue Future Serves" title="For Everyone Building Something Worth Protecting." />
          <div className="mt-16 divide-y divide-navy/12 border-y border-navy/12">
            {audiences.map((a, i) => (
              <Reveal key={a.title} className="grid gap-4 py-10 md:grid-cols-12 md:gap-8">
                <span className="font-serif text-lg italic text-gold-ink md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-[2rem] leading-tight text-navy md:col-span-5">{a.title}</h3>
                <p className="body-copy md:col-span-6">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Protection & legacy */}
      <section className="on-dark relative overflow-hidden bg-navy py-24 text-ivory md:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_100%_100%,rgb(29_79_145/0.55),transparent_70%)]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro
              eyebrow="Financial Protection & Legacy Planning"
              title={
                <>
                  More Than a Policy. <span className="accent">A Plan for the People You Love.</span>
                </>
              }
            >
              Protection is not only about what could go wrong. It is about giving the people and plans you care
              about the security to go right — today, and for the generation that follows.
            </SectionIntro>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <Reveal>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-gold">Conversations we help you have</p>
            </Reveal>
            <ul className="mt-6">
              {considerations.map((c, i) => (
                <Reveal as="li" key={c} delay={i} className="flex gap-5 border-b border-ivory/15 py-5 first:border-t">
                  <span aria-hidden="true" className="mt-3 h-px w-6 shrink-0 bg-gold" />
                  <span className="font-serif text-xl leading-snug text-ivory md:text-[1.4rem]">{c}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x">
          <SectionIntro
            eyebrow="The Client Relationship"
            title={
              <>
                A Relationship, <span className="accent">Not a Transaction.</span>
              </>
            }
            align="center"
          />
          <ol className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-8">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-navy/15 md:block" />
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i} className="relative">
                <span aria-hidden="true" className="relative z-10 block h-[15px] w-[15px] rounded-full border border-gold-ink bg-ivory">
                  <span className="absolute inset-[4px] rounded-full bg-gold" />
                </span>
                <p className="mt-6 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-gold-ink">Step 0{i + 1}</p>
                <h3 className="mt-2 font-serif text-3xl text-navy">{p.title}</h3>
                <p className="body-copy mt-3">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="Questions" title="Frequently Asked." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i % 2}>
                <details className="group border-b border-navy/12 first-of-type:border-t">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-7 font-serif text-[1.5rem] leading-snug text-navy transition-colors hover:text-royal md:text-[1.75rem]">
                    {f.q}
                    <Plus className="faq-icon h-5 w-5 shrink-0 text-gold-ink transition-transform duration-500" strokeWidth={1.3} aria-hidden="true" />
                  </summary>
                  <p className="body-copy max-w-2xl pb-8">{f.a}</p>
                </details>
              </Reveal>
            ))}

            <Reveal className="mt-14 bg-ivory p-7 md:p-8">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-slate">Important information</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{disclaimer}</p>
              {site.blueFuture.regulatoryNote && (
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{site.blueFuture.regulatoryNote}</p>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <EnquirySection
        type="insurance"
        eyebrow="Start with a Conversation"
        title={
          <>
            Your Future Deserves <span className="accent">Thoughtful Protection.</span>
          </>
        }
        points={[
          'A conversation to understand you — not a sales pitch',
          'Plain-language guidance for individuals, families and businesses',
          'A relationship that continues as your life changes',
        ]}
      >
        Tell us a little about what matters to you, and the Blue Future team will be in touch.
      </EnquirySection>
    </>
  )
}
