import { honours, milestones, speakingTopics } from '../content/achievements'
import { media, videos } from '../content/media'
import { ButtonLink } from '../components/Button'
import { EnquirySection } from '../components/EnquirySection'
import { MediaImage } from '../components/MediaImage'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionIntro } from '../components/SectionIntro'
import { VideoEmbed } from '../components/VideoEmbed'
import { hasImage, hasVideo, onlyAvailable } from '../content/available'

const pillars = [
  { title: 'The Power of Must', text: 'Turning intention into commitment, and commitment into results.' },
  { title: 'Ethical Leadership', text: 'Doing the right thing for clients and colleagues — especially when no one is watching.' },
  { title: 'Client-First Relationships', text: 'Advice that begins with listening and lasts long beyond the first conversation.' },
  { title: 'Sales Excellence', text: 'Preparation, persistence and professionalism as everyday standards — not special occasions.' },
  { title: 'Resilience', text: 'Staying the course through setbacks, and growing stronger because of them.' },
  { title: 'Faith & Service', text: 'Leading with humility, gratitude and a heart for others.' },
  { title: 'Women in Leadership', text: 'Showing that ambition, family and purpose can grow together.' },
  { title: 'Mentorship & Legacy', text: 'Opening doors and sharing lessons with the next generation of leaders.' },
]

const practice = [
  { word: 'Prepare', text: 'Know the client, know the detail and arrive ready. Confidence is built before the meeting.' },
  { word: 'Commit', text: 'Decide that the goal is a must. Commitment removes the option of giving up halfway.' },
  { word: 'Execute', text: 'Follow through consistently. Results are the sum of small promises kept every day.' },
  { word: 'Serve', text: 'Measure success by the security and opportunity it creates for others.' },
]

const certificates = [
  { item: media.certLiberty2018, meta: 'Liberty · 2018', title: 'Certificate of Recognition — Academy Contest' },
  { item: media.certAaya2018, meta: 'Association of Kenya Insurers · 2018', title: 'Agents of the Year Awards — Qualifier' },
  { item: media.certAki2019, meta: 'Association of Kenya Insurers · 2019', title: 'AKI Awards — Life Assurance Qualifier' },
  { item: media.certAki2021, meta: 'Association of Kenya Insurers · 2021', title: 'Certificate of Commendation' },
]

const shownCertificates = certificates.filter((c) => hasImage(c.item))
const stagePhotos = onlyAvailable([media.speaking, media.speaking2, media.speaking3])

const formats = ['Keynotes', 'Panel conversations', 'Corporate team sessions', 'Mentorship & women’s forums']

export default function Leadership() {
  return (
    <>
      <PageHero
        dark
        eyebrow="Leadership & Impact"
        title={
          <>
            Excellence Is <span className="accent">Not an Accident.</span>
          </>
        }
        lede={
          <p>
            For Dorothy, excellence is a decision repeated daily — in how she prepares, how she serves and how she
            leads. This is the philosophy behind the results.
          </p>
        }
        image={media.seatedPortrait}
        imageAspect="aspect-[2/3]"
        imagePosition="50% 50%"
        actions={
          <>
            <ButtonLink to="#enquire" variant="gold">
              Invite Dorothy to Speak
            </ButtonLink>
            <ButtonLink to="#milestones" variant="outline-light">
              View Milestones
            </ButtonLink>
          </>
        }
      />

      {/* Power of Must in practice */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionIntro
                eyebrow="The Power of Must"
                title={
                  <>
                    From Intention <span className="accent">to Execution.</span>
                  </>
                }
              >
                <p>
                  The Power of Must began as a personal decision in Dorothy’s first months in insurance — and became
                  the operating system for everything she leads. It is a philosophy of ownership: moving beyond
                  intention, embracing responsibility and doing what it takes.
                </p>
              </SectionIntro>
            </div>
            <Reveal delay={2} className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="font-serif text-[clamp(2rem,3.4vw,3rem)] italic leading-[1.08] text-navy">
                Trying leaves room for excuses. <span className="text-gold-ink">A must does not.</span>
              </p>
              <p className="mt-4 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-slate">The principle at the heart of the Power of Must</p>
            </Reveal>
          </div>

          <ol className="mt-20 grid gap-px bg-navy/12 sm:grid-cols-2 lg:grid-cols-4">
            {practice.map((p, i) => (
              <Reveal as="li" key={p.word} delay={i} className="bg-ivory p-8 lg:p-10">
                <span className="text-[0.625rem] font-semibold tracking-[0.22em] text-gold-ink">STEP 0{i + 1}</span>
                <h3 className="mt-6 font-serif text-4xl text-navy">{p.word}</h3>
                <p className="body-copy mt-4">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x">
          <SectionIntro
            eyebrow="Leadership Principles"
            title={
              <>
                The Principles <span className="accent">Behind the Practice.</span>
              </>
            }
          >
            Eight convictions that shape how Dorothy leads her businesses, serves her clients and shows up for the
            people around her.
          </SectionIntro>

          <ol className="mt-16 grid md:grid-cols-2 md:gap-x-16">
            {pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i % 2}
                className="group grid grid-cols-[3.5rem_1fr] border-t border-navy/12 py-8"
              >
                <span className="font-serif text-3xl italic text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight text-navy transition-colors duration-500 group-hover:text-royal">
                    {p.title}
                  </h3>
                  <p className="body-copy mt-2">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Milestones timeline */}
      <section id="milestones" className="on-dark scroll-mt-20 bg-navy py-24 text-ivory md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionIntro eyebrow="Milestones" title="A Journey Measured in Commitments Kept.">
                From a first month that set the pace to the businesses and book that carry her philosophy forward.
              </SectionIntro>
            </div>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-gold via-ivory/20 to-transparent" />
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i % 2} className="relative pb-12 pl-12 last:pb-0">
                <span aria-hidden="true" className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-gold bg-navy">
                  <span className="absolute inset-[4px] rounded-full bg-gold" />
                </span>
                {m.when && (
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.26em] text-gold">{m.when}</p>
                )}
                <h3 className="mt-2 font-serif text-[1.75rem] leading-tight text-ivory md:text-[2rem]">{m.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-ivory/65">{m.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Recognition gallery */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <SectionIntro eyebrow="Recognition" title="Honours Along the Way." />
            </div>
            <Reveal delay={1} className="lg:col-span-5 lg:col-start-8">
              <ul className="flex flex-wrap gap-2">
                {honours.map((h) => (
                  <li key={h.title} className="rounded-full border border-navy/20 px-4 py-2 text-xs font-medium tracking-wide text-navy">
                    {h.title}
                    {h.year && <span className="text-gold-ink"> · {h.year}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          {shownCertificates.length > 0 && (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shownCertificates.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i}>
                <figure>
                  <div className="rounded-media bg-white p-3 shadow-[0_24px_40px_-28px_rgb(10_29_49/0.45)] ring-1 ring-navy/8 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5">
                    <MediaImage item={c.item} tone="light" fit="contain" rounded={false} className="aspect-[4/3] bg-white" />
                  </div>
                  <figcaption className="mt-5">
                    <p className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-gold-ink">{c.meta}</p>
                    <p className="mt-2 font-serif text-xl leading-snug text-navy">{c.title}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
          )}
        </div>
      </section>

      {/* Speaking */}
      <section id="speaking" className="scroll-mt-20 bg-white py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionIntro
                eyebrow="Speaking Topics"
                title={
                  <>
                    Invite Dorothy <span className="accent">to Your Stage.</span>
                  </>
                }
              >
                Practical, honest and grounded in lived experience — for conferences, corporate teams, sales
                organisations and women’s leadership forums.
              </SectionIntro>
              <Reveal delay={2}>
                <ul className="mt-10 flex flex-wrap gap-2">
                  {formats.map((f) => (
                    <li key={f} className="rounded-full bg-mist px-4 py-2 text-xs font-medium tracking-wide text-navy">
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={3} className="mt-10">
                <ButtonLink to="#enquire">Invite Dorothy to Speak</ButtonLink>
              </Reveal>
            </div>
            <Reveal delay={1} className="lg:col-span-7">
              {hasVideo(videos.speakingReel) ? (
                <VideoEmbed video={videos.speakingReel} />
              ) : (
                <figure className="on-dark relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-card bg-navy p-8 text-ivory md:p-12">
                  <div aria-hidden="true" className="drift absolute -right-24 -top-24 h-80 w-80 rounded-full bg-royal/60 blur-[90px]" />
                  <div aria-hidden="true" className="absolute -bottom-28 -right-28 h-72 w-72 rounded-full border border-gold/25" />
                  <blockquote className="relative font-serif text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1] tracking-[-0.02em]">
                    Don’t just try. <span className="italic text-gold">Make it a must.</span>
                  </blockquote>
                  <figcaption className="relative mt-8 text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-ivory/60">
                    The Power of Must — Dorothy’s philosophy
                  </figcaption>
                </figure>
              )}
            </Reveal>
          </div>

          {stagePhotos.length > 0 && (
            <div className={`mt-16 grid gap-4 md:mt-20 md:gap-6 ${['', '', 'grid-cols-2', 'grid-cols-2 md:grid-cols-3'][stagePhotos.length]}`}>
              {stagePhotos.map((m, i) => (
                <Reveal key={m.src} variant="clip" delay={i} className={stagePhotos.length === 3 && i === 0 ? 'col-span-2 md:col-span-1' : undefined}>
                  <MediaImage item={m} className="aspect-[4/5]" />
                </Reveal>
              ))}
            </div>
          )}

          <ol className="mt-20 grid gap-px bg-navy/12 md:grid-cols-2 lg:grid-cols-3">
            {speakingTopics.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i % 3} className="group bg-white p-8 transition-colors duration-500 hover:bg-ivory md:p-10">
                <span className="font-serif text-lg italic text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-serif text-[1.65rem] leading-tight text-navy">{t.title}</h3>
                <p className="body-copy mt-3">{t.description}</p>
              </Reveal>
            ))}
            <li className="on-dark flex flex-col justify-between bg-navy p-8 text-ivory md:p-10 lg:col-span-2">
              <p className="font-serif text-2xl italic leading-snug">Looking for a tailored session for your team?</p>
              <ButtonLink to="#enquire" variant="gold" className="mt-8 self-start">
                Enquire
              </ButtonLink>
            </li>
          </ol>
        </div>
      </section>

      <EnquirySection
        type="speaking"
        eyebrow="Invite Dorothy to Speak"
        title={
          <>
            Bring the Power of Must <span className="accent">to Your Organisation.</span>
          </>
        }
        points={['Keynotes and conference sessions', 'Panel conversations', 'Corporate team sessions', 'Mentorship and women’s leadership forums']}
      >
        Share a few details about your event and audience, and Dorothy’s team will be in touch.
      </EnquirySection>
    </>
  )
}
