import type { ReactNode } from 'react'
import type { MediaItem } from '../content/media'
import { cn } from '../lib/cn'
import { MediaImage } from './MediaImage'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  lede: ReactNode
  image?: MediaItem
  imagePosition?: string
  /** Tailwind aspect class for the hero image */
  imageAspect?: string
  dark?: boolean
  actions?: ReactNode
  aside?: ReactNode
}

/** Editorial split hero used across inner pages. */
export function PageHero({ eyebrow, title, lede, image, imagePosition, imageAspect = 'aspect-[4/5]', dark, actions, aside }: Props) {
  return (
    <section
      className={cn(
        'relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40',
        dark ? 'on-dark bg-navy text-ivory' : 'bg-ivory',
      )}
    >
      {dark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_10%,rgb(29_79_145/0.55),transparent_70%)]"
        />
      )}
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className={cn(image || aside ? 'lg:col-span-7' : 'lg:col-span-10')}>
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="display mt-6">{title}</h1>
          </Reveal>
          <Reveal delay={2}>
            <div className="lede mt-8 max-w-2xl">{lede}</div>
          </Reveal>
          {actions && (
            <Reveal delay={3}>
              <div className="mt-10 flex flex-wrap gap-4">{actions}</div>
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal delay={2} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className={cn('absolute -bottom-5 -right-5 left-8 top-8 border', dark ? 'border-gold/40' : 'border-gold/60')}
              />
              <MediaImage item={image} priority position={imagePosition} className={cn('relative', imageAspect)} />
            </div>
          </Reveal>
        )}
        {aside && !image && (
          <Reveal delay={2} className="lg:col-span-5">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  )
}
