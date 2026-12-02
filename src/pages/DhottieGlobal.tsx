import { media } from '../content/media'
import { firstAvailable, hasImage, onlyAvailable } from '../content/available'
import { ButtonLink } from '../components/Button'
import { BrandLogo } from '../components/BrandLogo'
import { EnquirySection } from '../components/EnquirySection'
import { MediaImage } from '../components/MediaImage'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'

const work = onlyAvailable([media.dhottieProject1, media.dhottieProject2, media.dhottieProject3])

/** Until a brand-work photograph is added, a portrait of Dorothy stands in. */
const approachImage = firstAvailable(media.dhottieGlobalWork, media.candid)

const services = [
  {
    title: 'Brand Positioning',
    text: 'Clarifying what makes your business distinct — and how it should be understood by the people who matter most.',
  },
  {
    title: 'Corporate Presentation & Excellence',
    text: 'Raising the standard of how your organisation presents itself, in every room and on every platform.',
  },
  {
    title: 'Business Identity & Visibility',
    text: 'Building a recognisable, consistent presence that earns attention and trust.',
  },
  {
    title: 'Strategic Brand Development',
    text: 'Growing your brand with intention, so that it supports your commercial goals as the business evolves.',
  },
  {
    title: 'Corporate Solutions',
    text: 'Practical support that helps businesses operate, present and compete with confidence.',
  },
]

const steps = [
  { word: 'Discover', text: 'Understand the business, its audience and the impression it needs to make.' },
  { word: 'Define', text: 'Sharpen the positioning, message and standard the brand will stand for.' },
  { word: 'Elevate', text: 'Bring it to life with excellence — consistently, confidently and commercially.' },
]

export default function DhottieGlobal() {
  return (
    <>
      <PageHero
        eyebrow="Dhottie Global"
        title={
          <>
            Your Brand Deserves to Be <span className="accent">Seen Differently.</span>
          </>
        }
        lede={
          <p>
            Dhottie Global helps businesses elevate their brand presence, strengthen their positioning and
            communicate with greater confidence.
          </p>
        }
        actions={
          <>
            <ButtonLink to="#enquire">Let’s Elevate Your Brand</ButtonLink>
            <ButtonLink to="#services" variant="outline">
              What We Do
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative mx-auto aspect-[4/5] max-w-sm border border-gold/50 bg-white p-10">
            <div aria-hidden="true" className="absolute inset-3 border border-gold/25" />
            <div className="relative flex h-full flex-col justify-between">
              <BrandLogo item={media.dhottieGlobalLogo} wordmark="Dhottie Global" sub="Brand · Corporate Solutions" className="h-16" />
              <p className="font-serif text-[2.4rem] italic leading-[1.05] text-navy">
                Presence.
                <br />
                Positioning.
                <br />
                <span className="text-gold-ink">Excellence.</span>
              </p>
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-slate">Led by Dorothy “Dhottie” Osango</p>
            </div>
          </div>
        }
      />

      {/* Intro */}
      <section className="on-dark bg-navy py-24 text-ivory md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-serif text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1]">
              People don’t only buy what you offer. <span className="italic text-gold">They buy what they believe about you.</span>
            </p>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede">
              As CEO of Dhottie Global, Dorothy brings the same standard of excellence that defined her sales career
              to the way businesses are seen, understood and remembered.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 bg-ivory py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionIntro
                eyebrow="Areas of Focus"
                title={
                  <>
                    Where Dhottie Global <span className="accent">Makes the Difference.</span>
                  </>
                }
              />
            </div>
          </div>
          <ol className="mt-16 border-t border-navy/15">
            {services.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                className="group grid gap-3 border-b border-navy/15 py-9 transition-colors duration-500 hover:bg-white md:grid-cols-12 md:items-baseline md:gap-8 md:px-6"
              >
                <span className="font-serif text-lg italic text-gold-ink md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-[2rem] leading-tight text-navy md:col-span-5 md:text-[2.4rem]">{s.title}</h3>
                <p className="body-copy md:col-span-5 md:col-start-8">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Selected work */}
      {work.length > 0 && (
      <section className="bg-white pt-24 md:pt-36">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionIntro eyebrow="Selected Work" title={<>Presence, <span className="accent">Made Visible.</span></>} />
            </div>
            <Reveal delay={1} className="lg:col-span-4 lg:col-start-9">
              <p className="body-copy">A glimpse of the brands, events and corporate moments Dhottie Global helps bring to life.</p>
            </Reveal>
          </div>
          <div className={`mt-14 grid gap-6 ${['', 'sm:grid-cols-2', 'sm:grid-cols-2', 'sm:grid-cols-3'][work.length]}`}>
            {work.map((m, i) => (
              <Reveal key={m.src} variant="clip" delay={i} className={i === 1 ? 'sm:mt-16' : undefined}>
                <MediaImage item={m} tone="light" className="aspect-[4/5]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Approach */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          {approachImage && (
            <Reveal variant="clip" className="lg:col-span-6">
              <MediaImage
                item={approachImage}
                tone="light"
                position="50% 20%"
                className={hasImage(media.dhottieGlobalWork) ? 'aspect-[4/3]' : 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]'}
              />
            </Reveal>
          )}
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionIntro eyebrow="The Approach" title="Discover. Define. Elevate." />
            <ol className="mt-10">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.word} delay={i} className="grid grid-cols-[3rem_1fr] border-t border-navy/12 py-6">
                  <span className="font-serif text-xl italic text-gold-ink">{i + 1}.</span>
                  <div>
                    <h3 className="font-serif text-2xl text-navy">{s.word}</h3>
                    <p className="body-copy mt-1">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <EnquirySection
        type="branding"
        eyebrow="Excellence with Purpose"
        title={
          <>
            Let’s Elevate <span className="accent">Your Brand.</span>
          </>
        }
        points={[
          'Brand positioning and visibility',
          'Corporate presentation and excellence',
          'Strategic brand development and corporate solutions',
        ]}
      >
        Tell us about your business and where you want it to go — and let’s explore how Dhottie Global can help.
      </EnquirySection>
    </>
  )
}
