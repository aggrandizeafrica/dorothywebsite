import { Link } from 'react-router'
import { media, videos } from '../content/media'
import { site } from '../content/site'
import { firstAvailable, hasVideo } from '../content/available'
import { ButtonLink } from '../components/Button'
import { BookCover } from '../components/BookCover'
import { EnquirySection } from '../components/EnquirySection'
import { MediaImage } from '../components/MediaImage'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { VideoEmbed } from '../components/VideoEmbed'

/** Until a photograph with the book is added, the warm portrait stands in. */
const readerImage = firstAvailable(media.withBook, media.warmPortrait)

const themes = [
  { title: 'Grit', text: 'The determination to begin, to keep going and to finish what you start.' },
  { title: 'Growth', text: 'How a determined newcomer becomes an industry leader — one lesson at a time.' },
  { title: 'The Giving Heart', text: 'Why success is only complete when it creates security and opportunity for others.' },
  { title: 'The Power of Must', text: 'The decision that turns intention into execution and ambition into achievement.' },
  { title: 'Faith & Family', text: 'The foundations that keep ambition grounded and purpose clear.' },
  { title: 'Purpose & Legacy', text: 'Building a life — not just a career — that outlasts its achievements.' },
]

const readers = [
  'Aspiring leaders finding their voice',
  'Entrepreneurs building something of their own',
  'Sales professionals who want more than targets',
  'Working mothers balancing ambition and family',
  'Anyone ready to make their future a must',
]

const reflections = [
  'What would change if your most important goal became a must?',
  'What are you building — and what are you protecting?',
  'Who will benefit from the success you are working towards?',
  'What story do you want your life to tell?',
]

export default function Book() {
  const b = site.book
  const details = [
    { label: 'Author', value: 'Dorothy “Dhottie” Osango' },
    { label: 'Publisher', value: b.publisher },
    { label: 'Published', value: b.year },
    { label: 'Formats', value: b.formats },
    { label: 'Pages', value: b.pages },
    { label: 'ISBN', value: b.isbn },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-mist pb-20 pt-32 md:pb-28 md:pt-40">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-ivory-dark/70 to-transparent lg:block" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">The Memoir</p>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="display mt-6">
                The Blue Future
                <span className="mt-4 block font-serif text-[0.42em] italic leading-tight text-gold-ink">
                  Grit, Growth, and the Giving Heart
                </span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-8 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-navy">By Dorothy “Dhottie” Osango</p>
              <p className="lede mt-6 max-w-xl">
                The experiences, lessons and personal convictions behind one woman’s journey from determined
                newcomer to industry leader — and the giving heart that made the journey worthwhile.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-11 flex flex-col gap-4 sm:flex-row">
                {b.purchaseLinks.length > 0 ? (
                  b.purchaseLinks.map((l) => (
                    <ButtonLink key={l.href} to={l.href}>
                      {l.label}
                    </ButtonLink>
                  ))
                ) : (
                  <ButtonLink to="#enquire">Enquire About the Book</ButtonLink>
                )}
                <ButtonLink to="/contact?topic=speaking" variant="outline">
                  Invite Dorothy to Speak
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={2} className="lg:col-span-5">
            <BookCover />
          </Reveal>
        </div>
      </section>

      {/* About the memoir */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro
              eyebrow="About the Memoir"
              title={
                <>
                  A Story That Became <span className="accent">a Blueprint.</span>
                </>
              }
            >
              <p>
                In <em>The Blue Future</em>, Dorothy shares the experiences, lessons and personal convictions behind
                her journey — from a determined newcomer to insurance to the business leader she is today.
              </p>
              <p className="mt-5">
                But it is not simply a career story. It is an honest account of the grit it takes to begin, the
                growth that comes from staying the course, and the giving heart that turns success into
                significance.
              </p>
            </SectionIntro>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={1}>
              <p className="eyebrow">Why Dorothy Wrote It</p>
              <p className="mt-6 font-serif text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.15] text-navy">
                A legacy is not only what you leave behind. It is what you pass on.
              </p>
              <p className="body-copy mt-6">
                <em>The Blue Future</em> is Dorothy’s way of passing on what her journey has taught her — the
                lessons, the convictions and the Power of Must — so that others can begin their own with greater
                courage and clarity.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="on-dark bg-navy py-24 text-ivory md:py-36">
        <div className="container-x">
          <SectionIntro eyebrow="Key Themes" title="Inside The Blue Future." />
          <ol className="mt-16 grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i % 3} className="bg-navy p-8 md:p-10">
                <span className="font-serif text-lg italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-serif text-[2rem] leading-tight text-ivory">{t.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/65">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for + reflections */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro eyebrow="Who It’s For" title="For Anyone Building a Future Worth Protecting." />
            <ul className="mt-10">
              {readers.map((r, i) => (
                <Reveal as="li" key={r} delay={i % 3} className="flex gap-5 border-b border-navy/12 py-4 first:border-t">
                  <span aria-hidden="true" className="mt-3.5 h-px w-6 shrink-0 bg-gold-ink" />
                  <span className="font-serif text-xl text-navy">{r}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {readerImage && (
              <Reveal variant="clip">
                <MediaImage item={readerImage} position="50% 25%" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]" />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <SectionIntro
            eyebrow="Reflections"
            title={
              <>
                Questions the Book <span className="accent">Invites You to Ask.</span>
              </>
            }
            align="center"
          />
          <ol className="mx-auto mt-16 grid max-w-5xl gap-x-16 md:grid-cols-2">
            {reflections.map((q, i) => (
              <Reveal as="li" key={q} delay={i % 2} className="border-t border-navy/12 py-8">
                <p className="font-serif text-[1.75rem] italic leading-snug text-navy">{q}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Film + details */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          {hasVideo(videos.bookFilm) && (
            <Reveal className="lg:col-span-7">
              <VideoEmbed video={videos.bookFilm} />
            </Reveal>
          )}
          <div className={hasVideo(videos.bookFilm) ? 'lg:col-span-4 lg:col-start-9' : 'lg:col-span-8 lg:col-start-3'}>
            <SectionIntro eyebrow="Book Details" title="The Essentials." />
            <Reveal delay={2}>
              <dl className="mt-10 border-t border-navy/12">
                {details.map((d) => (
                  <div key={d.label} className="flex justify-between gap-6 border-b border-navy/12 py-4">
                    <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-slate">{d.label}</dt>
                    <dd className="text-right text-sm text-navy">{d.value || <span className="italic text-slate">Details coming soon</span>}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <EnquirySection
        type="book"
        eyebrow="Book & Media Enquiries"
        title={
          <>
            Bring The Blue Future <span className="accent">to Your Audience.</span>
          </>
        }
        points={['Interviews and features', 'Book events and readings', 'Copies and review copies']}
      >
        For media, book events and copies of the book, Dorothy’s team would be glad to hear from you. For speaking
        invitations, visit <Link to="/leadership#enquire" className="underline decoration-gold underline-offset-4 hover:text-gold">Leadership &amp; Impact</Link>.
      </EnquirySection>
    </>
  )
}
