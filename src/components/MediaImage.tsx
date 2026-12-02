import { useEffect, useRef, useState } from 'react'
import { ImageIcon } from 'lucide-react'
import type { MediaItem } from '../content/media'
import { cn } from '../lib/cn'
import { Monogram } from './Monogram'

type Props = {
  item: MediaItem
  className?: string
  /** Above-the-fold images load eagerly with high priority */
  priority?: boolean
  /** CSS object-position, e.g. "50% 20%" for portraits */
  position?: string
  fit?: 'cover' | 'contain'
  tone?: 'dark' | 'light'
  sizes?: string
  /** Hide the descriptive placeholder text (for very small frames) */
  compact?: boolean
  /** Soft rounded corners (default). Pass false for full-bleed or framed images. */
  rounded?: boolean
}

/**
 * Renders a photograph from /public/images. If the file has not been added yet,
 * a refined, labelled placeholder is shown instead — simply drop in a file with
 * the matching name to replace it.
 */
export function MediaImage({
  item,
  className,
  priority,
  position = '50% 30%',
  fit = 'cover',
  tone = 'dark',
  sizes,
  compact,
  rounded = true,
}: Props) {
  const ref = useRef<HTMLImageElement>(null)
  const [state, setState] = useState<'loading' | 'loaded' | 'missing'>('loading')

  useEffect(() => {
    const img = ref.current
    if (img?.complete) setState(img.naturalWidth > 0 ? 'loaded' : 'missing')
  }, [item.src])

  const file = item.src.split('/').pop()

  return (
    <div
      className={cn(
        !/\b(absolute|fixed)\b/.test(className ?? '') && 'relative',
        'isolate overflow-hidden',
        rounded && 'rounded-media',
        className,
      )}
    >
      {state !== 'loaded' && (
        <div
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center',
            tone === 'dark' ? 'placeholder-dark text-ivory' : 'placeholder-light text-navy',
          )}
          aria-hidden={state === 'loading' ? true : undefined}
          role={state === 'missing' ? 'img' : undefined}
          aria-label={state === 'missing' ? item.alt : undefined}
        >
          <div className="placeholder-lines absolute inset-0" />
          {state === 'missing' && (
            <div className="relative flex flex-col items-center gap-3">
              {compact ? (
                <ImageIcon className="h-6 w-6 opacity-50" strokeWidth={1.2} />
              ) : (
                <>
                  <Monogram className={cn('w-14 text-xl', tone === 'dark' ? 'text-gold' : 'text-gold-ink')} />
                  <p className="font-serif text-xl italic leading-tight opacity-90">{item.label}</p>
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] opacity-60">{item.spec}</p>
                  <p className="max-w-full truncate rounded-full border border-current/20 px-3 py-1 font-mono text-[0.625rem] opacity-60">
                    images/{file}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      )}
      {state !== 'missing' && (
        <img
          ref={ref}
          src={item.src}
          alt={item.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('missing')}
          className={cn(
            'media-img absolute inset-0 h-full w-full',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            state === 'loaded' && 'is-loaded',
          )}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  )
}
