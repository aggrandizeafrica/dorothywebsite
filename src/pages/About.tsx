import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { media, type MediaItem } from '../content/media'
import { ButtonLink } from '../components/Button'
import { CTASection } from '../components/CTASection'
import { MediaImage } from '../components/MediaImage'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'
import { hasImage } from '../content/available'

type Chapter = {
  id: string
  numeral: string
  label: string
  title: string
  body: ReactNode
  image?: MediaItem
  imageClass?: string
  statement?: { text: string; source: string }
}

const chapters: Chapter[] = [
  {
    id: 'beginning',
    numeral: 'I',
    label: 'The Beginning',
    title: 'Stepping into insurance, 2017.',
    body: (
      <>
        <p>
          In 2017, Dorothy began her career in insurance at Liberty. It was a new world — one that asks you to earn
          trust before you can offer protection.
        </p>
        <p>
          She approached it the way she has approached every chapter since: with curiosity, discipline and a
          willingness to do the work that others might put off until tomorrow.
        </p>
      </>
    ),
    image: media.earlyCareer,
    imageClass: 'aspect-[3/2]',
  },
  {
    id: 'breakthrough',
    numeral: 'II',
    label: 'The First Breakthrough',
    title: 'Fifteen sales in her first month.',
    body: (
      <>
        <p>
          Within her very first month, Dorothy closed fifteen sales — an early result that set the tone for
          everything that followed.
        </p>
        <p>
          More important than the number was what it revealed: that preparation, persistence and genuine care for
          the client could turn a newcomer into a professional people wanted to work with.
        </p>
      </>
    ),
  },
  {
    id: 'philosophy',
    numeral: 'III',
    label: 'The Philosophy',
    title: 'Discovering the Power of Must.',
    body: (
      <>
        <p>
          Those early months taught Dorothy a lesson she still lives by. Trying is not the same as committing. When
          something becomes a <em>must</em>, excuses lose their power and execution becomes non-negotiable.
        </p>
        <p>
          The Power of Must became her personal philosophy — a decision to move beyond intention, embrace
          responsibility and do what it takes to turn ambition into achievement.
        </p>
      </>
    ),
    statement: { text: 'Don’t just try. Make it a must.', source: 'The Power of Must' },
  },
  {
    id: 'journey',
    numeral: 'IV',
    label: 'The Journey',
    title: 'Building expertise, relationships and credibility.',
    body: (
      <>
        <p>
          Year by year, Dorothy deepened her expertise and built relationships grounded in honesty and
          follow-through.
        </p>
        <p>
          She came to see that lasting success in financial services is never about a single sale. It is about
          being the advisor people trust when it matters most — and still being there long after the paperwork is
          done.
        </p>
      </>
    ),
    image: media.corporateEvent,
    imageClass: 'aspect-[3/2]',
  },
  {
    id: 'entrepreneur',
    numeral: 'V',
    label: 'The Entrepreneur',
    title: 'Founding Blue Future. Leading Dhottie Global.',
    body: (
      <>
        <p>
          Dorothy went on to found{' '}
          <Link to="/blue-future" className="text-navy underline decoration-gold underline-offset-4 hover:text-royal">
            Blue Future Insurance Agency
          </Link>
          , built around thoughtful advice and long-term partnership with the individuals, families and businesses
          it serves.
        </p>
        <p>
          Alongside it, as CEO of{' '}
          <Link to="/dhottie-global" className="text-navy underline decoration-gold underline-offset-4 hover:text-royal">
            Dhottie Global
          </Link>
          , she helps businesses elevate their brand presence and present themselves with confidence and
          excellence.
        </p>
      </>
    ),
    image: media.blueFutureTeam,
    imageClass: 'aspect-[3/2]',
  },
  {
    id: 'leader',
    numeral: 'VI',
    label: 'The Leader',
    title: 'Recognition, resilience and leadership.',
    body: (
      <>
        <p>
          Her work has earned recognition as a National Sales Star and an honour as a Woman of Excellence. The
          Association of Kenya Insurers has recognised her four times for life assurance business, including as a
          qualifier for its awards in 2018, 2019 and 2021.
        </p>
        <p>
          In October 2026, she was promoted to Unit Manager at ICEA LION — a new chapter of leadership in the
          profession that shaped her.
        </p>
        <p>
          Yet Dorothy measures leadership less by trophies than by resilience — the ability to keep going, keep
          serving and keep raising the standard when the path is not easy.
        </p>
      </>
    ),
    image: media.fullLength,
    imageClass: 'aspect-[2/3] sm:max-w-sm',
  },
  {
    id: 'woman',
    numeral: 'VII',
    label: 'The Woman',
    title: 'Faith, family and purpose.',
    body: (
      <>
        <p>
          Beyond the office, Dorothy is a wife to Walter and a mother of five. Family keeps her grounded; purpose
          keeps her moving.
        </p>
        <p>
          Her faith is the quiet foundation beneath her ambition — a source of strength, humility and perspective,
          and a reminder that what we are given is meant to be shared.
        </p>
      </>
    ),
    statement: { text: 'A legacy beyond success.', source: 'What Dorothy is building' },
  },
  {
    id: 'legacy',
    numeral: 'VIII',
    label: 'The Legacy',
    title: 'Mentorship, authorship and empowering others.',
    body: (
      <>
        <p>
          Today, Dorothy is focused on what she will leave behind. Through her memoir,{' '}
          <Link to="/the-book" className="text-navy underline decoration-gold underline-offset-4 hover:text-royal">
            <em>The Blue Future: Grit, Growth, and the Giving Heart</em>
          </Link>
          , and through speaking and mentorship, she hopes to help others discover what becomes possible when they
          make their future a must.
        </p>
        <p>
          Aspiring leaders, entrepreneurs and working mothers are among those she most hopes to reach — because she
          knows from experience that ambition, family and faith can grow together.
        </p>
      </>
    ),
    image: media.withBook,
    imageClass: 'aspect-[4/5] sm:max-w-sm',
  },
]

const facts = [
  { label: 'Based in', value: 'Nairobi, Kenya' },
  { label: 'Career began', value: '2017, at Liberty' },
  { label: 'First month', value: 'Fifteen sales' },
  { label: 'Author of', value: 'The Blue Future' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Dorothy"
        title={
          <>
            A Life Built on Grit, Growth and <span className="accent">a Giving Heart.</span>
          </>
        }
        lede={
          <p>
            The story of a Nairobi-based leader who turned determination into achievement — and achievement into a
            commitment to protect, build and give back.
          </p>
        }
        image={media.candid}
        imageAspect="aspect-[2/3]"
      />

      {/* At a glance */}
      <section aria-label="At a glance" className="border-y border-navy/12 bg-white">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              key={f.label}
              delay={i}
              className={cn(
                'border-navy/12 py-8 lg:px-8 lg:first:pl-0',
                i % 2 === 0 && 'border-r pr-4',
                i % 2 === 1 && 'pl-5',
                'lg:border-r lg:pl-8 lg:last:border-r-0',
              )}
            >
              <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-slate">{f.label}</dt>
              <dd className="mt-2 font-serif text-xl text-navy md:text-2xl">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Chapters */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Chapters" className="sticky top-32">
              <p className="eyebrow">Her Story</p>
              <ol className="mt-8 space-y-3 border-l border-navy/12">
                {chapters.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="-ml-px flex gap-3 border-l border-transparent py-1 pl-5 text-sm text-ink/60 transition-colors hover:border-gold hover:text-navy"
                    >
                      <span className="w-7 font-serif italic text-gold-ink">{c.numeral}</span>
                      {c.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            {chapters.map((c) => (
              <article key={c.id} id={c.id} className="scroll-mt-28 border-t border-navy/12 py-16 first:border-t-0 first:pt-0 md:py-20">
                <Reveal>
                  <p className="flex items-center gap-4 text-[0.6875rem] font-semibold uppercase tracking-[0.26em] text-gold-ink">
                    <span className="font-serif text-2xl normal-case italic tracking-normal">{c.numeral}</span>
                    Chapter {c.numeral} — {c.label}
                  </p>
                </Reveal>
                <Reveal delay={1}>
                  <h2 className="mt-5 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] text-navy">{c.title}</h2>
                </Reveal>
                <Reveal delay={2}>
                  <div className="body-copy mt-7 max-w-2xl space-y-5 text-[1.0625rem]">{c.body}</div>
                </Reveal>
                {c.statement && (
                  <Reveal delay={2}>
                    <figure className="mt-12 border-l-2 border-gold pl-8">
                      <p className="font-serif text-[clamp(1.9rem,3.2vw,2.8rem)] italic leading-[1.1] text-navy">{c.statement.text}</p>
                      <figcaption className="mt-4 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-slate">
                        {c.statement.source}
                      </figcaption>
                    </figure>
                  </Reveal>
                )}
                {hasImage(c.image) && (
                  <Reveal variant="clip" delay={2} className="mt-12">
                    <MediaImage item={c.image} className={cn('w-full', c.imageClass)} />
                  </Reveal>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Continue the Story"
        title={
          <>
            Read the Full Story in <span className="italic text-gold">The Blue Future.</span>
          </>
        }
        actions={
          <>
            <ButtonLink to="/the-book" variant="gold">
              Discover the Book
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light">
              Connect with Dorothy
            </ButtonLink>
          </>
        }
      >
        Grit, growth and the giving heart — in Dorothy’s own words.
      </CTASection>
    </>
  )
}
