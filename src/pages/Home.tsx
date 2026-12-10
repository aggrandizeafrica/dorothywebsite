import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { honours, speakingTopics } from '../content/achievements'
import { media, videos } from '../content/media'
import { ArrowLink, ButtonLink } from '../components/Button'
import { BookCover } from '../components/BookCover'
import { BrandLogo } from '../components/BrandLogo'
import { CTASection } from '../components/CTASection'
import { MediaImage } from '../components/MediaImage'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { VideoEmbed } from '../components/VideoEmbed'
import { CountUp, Marquee, Parallax, SpinBadge } from '../components/Motion'
import { hasImage, hasVideo, onlyAvailable } from '../content/available'

export default function Home() {
  return (
    <>
      <Hero />
      <WomanBehind />
      <Recognition />
      <PowerOfMust />
      {hasVideo(videos.introduction) && <InHerOwnWords />}
      <Ecosystem />
      <BookShowcase />
      <Speaking />
      <Moments />
      <CTASection
        eyebrow="A Legacy Beyond Success"
        title={
          <>
            Your Future Is Worth Building. <span className="italic text-gold">Your Legacy Is Worth Protecting.</span>
          </>
        }
        actions={
          <ButtonLink to="/contact" variant="gold">
            Start a Conversation
          </ButtonLink>
        }
      >
        Every decision today contributes to the story you leave behind. Let’s build a future with purpose.
      </CTASection>
    </>
  )
}

/* ---------------------------------------------------------------- Hero */

const identities = [
  'Financial Strategist',
  'Entrepreneur',
  'Award-Winning Sales Leader',
  'Author',
  'CEO, Blue Future Insurance Agency',
  'CEO, Dhottie Global',
  'Unit Manager, ICEA LION',
]

function Hero() {
  return (
    <section className="on-dark relative isolate flex flex-col overflow-hidden bg-navy-deep text-ivory lg:min-h-[100svh]">
      {/* ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="drift absolute -left-[20%] -top-[30%] h-[80vh] w-[80vh] rounded-full bg-royal/40 blur-[120px]" />
        <div className="drift absolute -bottom-[30%] left-[30%] h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-[120px] [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(248_246_241/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(248_246_241/0.03)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(70%_70%_at_30%_40%,black,transparent)]" />
      </div>

      <div className="container-x relative flex flex-1 items-center pb-12 pt-32 md:pt-40 lg:pb-36 lg:pt-36">
        <div className="relative z-10 w-full lg:w-[56%] lg:pr-10">
          <Reveal>
            <p className="eyebrow">Leadership. Financial Security. Purpose.</p>
          </Reveal>
          <Reveal variant="lines" className="mt-8">
            <h1
              className="font-serif font-medium text-ivory"
              style={{ fontSize: 'clamp(3.1rem, 6.4vw, 7.5rem)', lineHeight: 0.92, letterSpacing: '-0.03em' }}
            >
              <span className="line"><span>Some Women</span></span>
              <span className="line"><span>Build Careers.</span></span>
              <span className="line"><span className="italic text-gold">Others Build</span></span>
              <span className="line"><span className="italic text-gold">Legacies.</span></span>
            </h1>
          </Reveal>
          <Reveal delay={4}>
            <p className="mt-9 max-w-xl text-[1.0625rem] leading-[1.8] text-ivory/75 md:text-lg">
              Meet Dorothy ‘Dhottie’ Osango — financial strategist, entrepreneur, award-winning sales leader and
              author, driven by a commitment to protect what matters and build futures that endure.
            </p>
          </Reveal>
          <Reveal delay={5}>
            <div className="mt-11 flex flex-col gap-4 sm:flex-row">
              <ButtonLink to="/about" variant="gold">
                Discover Dorothy’s Story
              </ButtonLink>
              <ButtonLink to="/blue-future" variant="outline-light">
                Explore Blue Future
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Portrait: in flow on small screens, a tall full-bleed panel on large ones */}
      <div className="relative px-5 pb-14 sm:px-8 lg:absolute lg:bottom-[6.5rem] lg:right-0 lg:top-28 lg:w-[42%] lg:p-0">
        <Reveal variant="clip" delay={2} className="relative h-full">
          <div className="relative aspect-[4/5] overflow-hidden rounded-media sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:rounded-none lg:rounded-l-[3rem]">
            <Parallax speed={-0.06} className="absolute inset-x-0 -inset-y-[8%]">
              <MediaImage
                item={media.heroPortrait}
                priority
                rounded={false}
                position="50% 18%"
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="absolute inset-0"
              />
            </Parallax>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-transparent to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={5} className="absolute bottom-20 left-9 sm:left-12 lg:bottom-10 lg:-left-16">
          <div className="rounded-2xl bg-ivory/85 px-6 py-5 text-navy shadow-[0_30px_60px_-30px_rgb(10_29_49/0.7)] ring-1 ring-white/60 backdrop-blur-xl">
            <p className="font-serif text-xl leading-tight">Dorothy “Dhottie” Osango</p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-slate">
              CEO, Blue Future Insurance Agency
              <br />
              CEO, Dhottie Global · Nairobi, Kenya
            </p>
          </div>
        </Reveal>

        <SpinBadge
          text="Building Futures · Protecting Legacies · "
          className="absolute -left-14 top-[18%] hidden w-32 rounded-full bg-navy-deep text-gold xl:block"
        >
          <span className="font-serif text-2xl italic text-ivory">DO</span>
        </SpinBadge>
      </div>

      {/* Ribbon of titles */}
      <div className="relative border-t border-ivory/10 bg-navy-deep/60 py-6 backdrop-blur-sm lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[6.5rem] lg:py-0">
        <Marquee
          items={identities}
          className="h-full items-center"
          itemClassName="font-serif text-2xl italic text-ivory/80 md:text-[2.1rem]"
        />
      </div>
    </section>
  )
}

/* ---------------------------------------------------- The woman behind */

const roles = [
  { title: 'CEO', org: 'Blue Future Insurance Agency' },
  { title: 'CEO', org: 'Dhottie Global' },
  { title: 'Award-Winning', org: 'Senior Advisor' },
  { title: 'Author', org: 'The Blue Future' },
]

function WomanBehind() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal variant="clip" className="lg:col-span-5">
          <div className="relative">
            <MediaImage item={media.warmPortrait} className="aspect-[2/3] w-full" position="50% 40%" />
            <p className="absolute -bottom-6 right-6 rounded-full bg-navy px-6 py-3 font-serif text-lg italic text-ivory shadow-[0_20px_40px_-20px_rgb(10_29_49/0.6)] md:-right-8">
              Grit · Growth · Purpose
            </p>
          </div>
        </Reveal>
        <div className="lg:col-span-7 lg:pl-4">
          <SectionIntro
            eyebrow="The Woman Behind the Blue Future"
            title={
              <>
                More Than a Title. <span className="accent">A Story of Grit, Growth and Purpose.</span>
              </>
            }
          >
            <p>
              Dorothy Osango — known to many as Dhottie — is a Nairobi-based business leader shaped by a simple
              conviction: success means little unless it creates security, opportunity and lasting impact for
              others.
            </p>
            <p className="mt-5">
              Since stepping into the insurance industry in 2017, she has built a reputation for disciplined
              execution, ethical advice and relationships that last. Today she leads two businesses and shares her
              journey as an author — so that others can build their own.
            </p>
          </SectionIntro>

          <ul className="mt-12 grid border-t border-navy/12 sm:grid-cols-2">
            {roles.map((r, i) => (
              <Reveal
                as="li"
                key={r.org}
                delay={i}
                className="flex items-baseline gap-4 border-b border-navy/12 py-5 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
              >
                <span className="text-[0.625rem] font-semibold tracking-[0.2em] text-gold-ink">0{i + 1}</span>
                <span>
                  <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-slate">{r.title}</span>
                  <span className="mt-1 block font-serif text-xl text-navy">{r.org}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={2} className="mt-12">
            <ArrowLink to="/about">Read Her Story</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- Recognition */

function Recognition() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-24 text-ivory md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_0%_0%,rgb(29_79_145/0.5),transparent_70%)]" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro
            eyebrow="Recognition"
            title={
              <>
                Recognised for Results. <span className="accent">Respected for Character.</span>
              </>
            }
          >
            Dorothy’s work has been recognised across the industry — not only for the numbers, but for the
            consistency, integrity and care behind them.
          </SectionIntro>

          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-ivory/15 pt-10">
            <Reveal>
              <p className="big-numeral text-[5.5rem] md:text-[7rem]">
                <CountUp value={15} />
              </p>
              <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-ivory/70">sales in her very first month in insurance.</p>
            </Reveal>
            <Reveal delay={1}>
              <p className="big-numeral text-[5.5rem] md:text-[7rem]">
                <CountUp value={2017} />
              </p>
              <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-ivory/70">the year her insurance career began, at Liberty.</p>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {honours.map((h, i) => (
            <Reveal
              as="li"
              key={h.title}
              delay={i % 3}
              className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ivory/15 py-7 first:border-t md:grid-cols-[4rem_1fr]"
            >
              <span className="pt-2 font-serif text-lg italic text-gold">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-[1.75rem] leading-tight text-ivory transition-colors duration-500 group-hover:text-gold md:text-[2.1rem]">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{h.description}</p>
                {(h.awardedBy || h.year) && (
                  <p className="mt-3 text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-gold/80">
                    {[h.awardedBy, h.year].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------ Power of Must */

const mustPrinciples = [
  { n: 'I', title: 'Move beyond intention', text: 'Wishing and trying are where most plans stop. A must is where results begin.' },
  { n: 'II', title: 'Embrace responsibility', text: 'Own the outcome — the preparation, the follow-through and the standard.' },
  { n: 'III', title: 'Do what it takes', text: 'Turn ambition into achievement through consistent, decisive execution.' },
]

function PowerOfMust() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-36" aria-labelledby="must-heading">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Her Philosophy</p>
        </Reveal>
        <Reveal delay={1}>
          <p
            aria-hidden="true"
            className="mt-8 select-none font-serif font-medium uppercase leading-[0.82] tracking-[-0.03em] text-navy"
            style={{ fontSize: 'clamp(3.6rem, 13.5vw, 13.5rem)' }}
          >
            The Power
            <br />
            of 
            <span className="italic normal-case text-gold">Must.</span>
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-navy/12 pt-12 lg:grid-cols-12 md:mt-24">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="must-heading" className="h-section">
                Don’t Just Try. <span className="accent">Make It a Must.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={1}>
              <p className="lede">
                From her earliest days in insurance, Dorothy learned that extraordinary results come from a decision
                to execute. The Power of Must is her philosophy of moving beyond intention, embracing responsibility
                and doing what it takes to turn ambition into achievement.
              </p>
            </Reveal>
            <Reveal delay={2} className="mt-10">
              <ArrowLink to="/leadership">Explore Her Leadership Philosophy</ArrowLink>
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 grid gap-px bg-navy/12 md:mt-20 md:grid-cols-3">
          {mustPrinciples.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i} className="bg-ivory py-8 md:px-8 md:py-4 md:first:pl-0">
              <span className="font-serif text-2xl italic text-gold-ink">{p.n}.</span>
              <h3 className="mt-3 font-serif text-2xl text-navy">{p.title}</h3>
              <p className="body-copy mt-3">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------------------------------------------- In her own words */

function InHerOwnWords() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="container-x grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionIntro eyebrow="In Her Own Words" title="A Conversation with Dorothy">
            Hear Dorothy share the convictions behind her work — on resilience, responsibility and building a future
            worth protecting.
          </SectionIntro>
        </div>
        <Reveal delay={1} className="lg:col-span-8">
          <VideoEmbed video={videos.introduction} />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- Ecosystem */

function Ecosystem() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIntro
              eyebrow="Her Business Ecosystem"
              title={
                <>
                  One Vision. <span className="accent">Two Ventures.</span>
                </>
              }
            />
          </div>
          <Reveal delay={2} className="lg:col-span-4 lg:col-start-9">
            <p className="body-copy">
              Different disciplines, one standard: protect what matters, build what lasts and present it with
              excellence.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <Link
              to="/blue-future"
              className="on-dark group relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-card bg-navy p-8 text-ivory transition-[transform,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(10_29_49/0.7)] md:p-12"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(80%_70%_at_100%_0%,rgb(29_79_145/0.75),transparent_70%)]" />
              <div aria-hidden="true" className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full border border-ivory/10" />
              <div aria-hidden="true" className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full border border-gold/25" />
              <div className="relative flex items-start justify-between">
                <BrandLogo item={media.blueFutureLogo} wordmark="Blue Future" sub="Insurance Agency" tone="light" />
                <ArrowUpRight className="h-6 w-6 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.2} aria-hidden="true" />
              </div>
              <div className="relative mt-auto pt-16">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  Financial protection · Insurance advisory · Long-term security
                </p>
                <h3 className="h-card mt-5 max-w-md">Protect What Matters. Build What Lasts.</h3>
                <p className="mt-5 max-w-md leading-relaxed text-ivory/70">
                  Helping individuals, families and businesses make informed decisions about protection, financial
                  security and the future they want to build.
                </p>
                <span className="link-arrow mt-9">Discover Blue Future</span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={1}>
            <Link
              to="/dhottie-global"
              className="group relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-card border border-gold/40 bg-ivory p-8 transition-[transform,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(138_106_53/0.55)] md:p-12"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_100%_0%,rgb(197_164_109/0.22),transparent_70%)]" />
              <div aria-hidden="true" className="absolute inset-y-12 right-10 w-px bg-gold/30" />
              <div aria-hidden="true" className="absolute inset-y-16 right-16 w-px bg-gold/15" />
              <div className="relative flex items-start justify-between">
                <BrandLogo item={media.dhottieGlobalLogo} wordmark="Dhottie Global" sub="Brand · Corporate Solutions" />
                <ArrowUpRight className="h-6 w-6 text-gold-ink transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.2} aria-hidden="true" />
              </div>
              <div className="relative mt-auto pt-16">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-ink">
                  Branding · Corporate solutions · Commercial excellence
                </p>
                <h3 className="h-card mt-5 max-w-md">Your Brand Deserves to Be Seen Differently.</h3>
                <p className="mt-5 max-w-md leading-relaxed text-ink/70">
                  Helping businesses elevate their presence, strengthen their positioning and present themselves with
                  confidence and excellence.
                </p>
                <span className="link-arrow mt-9">Explore Dhottie Global</span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Book */

function BookShowcase() {
  return (
    <section className="relative overflow-hidden bg-ivory-dark/60 py-24 md:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <div className="relative py-6">
            <div aria-hidden="true" className="absolute inset-x-6 bottom-0 top-12 rounded-card bg-mist" />
            <BookCover className="relative" />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionIntro
            eyebrow="The Author"
            title={
              <>
                A Story That Became <span className="accent">a Blueprint.</span>
              </>
            }
          >
            <p>
              In her memoir, <em>The Blue Future: Grit, Growth, and the Giving Heart</em>, Dorothy shares the
              experiences, lessons and personal convictions behind her journey from determined newcomer to industry
              leader.
            </p>
          </SectionIntro>
          <Reveal delay={2}>
            <blockquote className="mt-10 border-l border-gold pl-6 font-serif text-2xl italic leading-snug text-navy">
              For aspiring leaders, entrepreneurs, working mothers — and anyone ready to make their future a must.
            </blockquote>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-11 flex flex-col gap-4 sm:flex-row">
              <ButtonLink to="/the-book">Discover the Book</ButtonLink>
              <ButtonLink to="/contact?topic=speaking" variant="outline">
                Invite Dorothy to Speak
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- Speaking */

function Speaking() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionIntro
              eyebrow="Speaking & Mentorship"
              title={
                <>
                  Leadership Lessons, <span className="accent">Lived First.</span>
                </>
              }
            >
              Dorothy welcomes invitations from organisations, conferences and corporate teams looking for
              practical, honest conversations about execution, resilience and purpose.
            </SectionIntro>
            {hasImage(media.speaking) && (
              <Reveal delay={2} className="mt-10 hidden lg:block">
                <MediaImage item={media.speaking} className="aspect-[3/2]" />
              </Reveal>
            )}
            <Reveal delay={3} className="mt-10">
              <ButtonLink to="/contact?topic=speaking">Invite Dorothy to Speak</ButtonLink>
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {speakingTopics.map((t, i) => (
            <Reveal
              as="li"
              key={t.title}
              className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-navy/12 py-7 first:border-t md:grid-cols-[4rem_1fr]"
            >
              <span className="pt-1.5 font-serif text-lg italic text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-[1.65rem] leading-tight text-navy transition-colors duration-500 group-hover:text-royal md:text-[1.9rem]">
                  {t.title}
                </h3>
                <p className="body-copy mt-2">{t.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- Moments */

/** Event photographs lead once they exist; portraits fill the strip until then. */
const momentCandidates = [
  media.corporateEvent,
  media.candid,
  media.warmPortrait,
  media.seatedPortrait,
  media.withBook,
  media.fullLength,
  media.heroPortrait,
]

function Moments() {
  const moments = onlyAvailable(momentCandidates).slice(0, 5)
  if (moments.length < 3) return null
  const cols = { 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5' }[moments.length]
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="Moments"
            title={
              <>
                Behind the Story, <span className="accent">in Pictures.</span>
              </>
            }
          />
          <Reveal delay={2} className="shrink-0">
            <ArrowLink to="/gallery">View the Gallery</ArrowLink>
          </Reveal>
        </div>
        <div className={`mt-14 grid grid-cols-2 gap-4 md:gap-6 ${cols}`}>
          {moments.map((item, i) => (
            <Reveal
              key={item.src}
              variant="clip"
              delay={i}
              className={[i % 2 === 1 && 'md:mt-14', i === moments.length - 1 && moments.length % 2 === 1 && 'max-md:col-span-2'].filter(Boolean).join(' ')}
            >
              <Link to="/gallery" className="group block overflow-hidden rounded-media" aria-label="Open the gallery">
                <MediaImage
                  item={item}
                  position="50% 25%"
                  className={`zoom-on-hover ${i === moments.length - 1 && moments.length % 2 === 1 ? 'aspect-[4/3] md:aspect-[3/4]' : 'aspect-[3/4]'}`}
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
