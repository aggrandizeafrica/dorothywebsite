import { useCallback, useMemo, useState } from 'react'
import { Expand } from 'lucide-react'
import { gallery as allItems, galleryCategories, type GalleryCategory } from '../content/gallery'
import { hasImage } from '../content/available'
import { ButtonLink } from '../components/Button'
import { CTASection } from '../components/CTASection'
import { Lightbox } from '../components/Lightbox'
import { MediaImage } from '../components/MediaImage'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'

/** Only photographs that have been added are shown; empty categories are left out. */
const gallery = allItems.filter((g) => hasImage(g.item))
const categories = galleryCategories.filter((c) => gallery.some((g) => g.category === c))

const shapeClass = { portrait: 'aspect-[4/5]', landscape: 'aspect-[3/2]', square: 'aspect-square' }

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | 'All'>('All')
  const [open, setOpen] = useState<number | null>(null)

  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter])
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <section className="bg-ivory pb-14 pt-32 md:pb-20 md:pt-40">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Gallery</p>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="display mt-6">
                Moments That <span className="accent">Tell the Story.</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={2} className="lg:col-span-4 lg:col-start-9">
            <p className="lede">Portraits, stages, milestones and the people along the way — a visual record of a journey still being written.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-24 md:pb-36">
        <div className="container-x">
          {categories.length > 1 && (
          <div role="group" aria-label="Filter photos by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {(['All', ...categories] as const).map((c) => {
              const n = c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                  className={cn(
                    'shrink-0 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-colors',
                    filter === c ? 'bg-navy text-ivory' : 'text-navy/70 hover:bg-white hover:text-navy',
                  )}
                >
                  {c} <span className={filter === c ? 'text-gold' : 'text-slate'}>{n}</span>
                </button>
              )
            })}
          </div>
          )}

          <ul className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.item.src} className="mb-6 break-inside-avoid">
                <Reveal delay={i % 3}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group relative block w-full overflow-hidden rounded-media text-left"
                    aria-label={`View larger: ${g.caption ?? g.item.alt}`}
                  >
                    <MediaImage
                      item={g.item}
                      tone={g.category === 'Recognition' ? 'light' : 'dark'}
                      fit={g.category === 'Recognition' ? 'contain' : 'cover'}
                      className={cn(shapeClass[g.shape], 'zoom-on-hover', g.category === 'Recognition' && 'bg-white')}
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-ivory">{g.category}</span>
                      <Expand className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </button>
                  {g.caption && <p className="mt-3 text-sm leading-relaxed text-ink/65">{g.caption}</p>}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox items={items} index={open} onClose={close} onNavigate={setOpen} />

      <CTASection
        eyebrow="Media & Events"
        title={
          <>
            Planning an Event <span className="italic text-gold">or a Feature?</span>
          </>
        }
        actions={
          <>
            <ButtonLink to="/contact?topic=speaking" variant="gold">
              Invite Dorothy to Speak
            </ButtonLink>
            <ButtonLink to="/contact?topic=book" variant="outline-light">
              Media Enquiries
            </ButtonLink>
          </>
        }
      >
        High-resolution photographs are available for media and event use on request.
      </CTASection>
    </>
  )
}
