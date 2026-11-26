import { useEffect, useRef, useState } from 'react'
import type { MediaItem } from '../content/media'
import { cn } from '../lib/cn'

type Props = {
  item: MediaItem
  /** Wordmark shown until the real logo file is added */
  wordmark: string
  sub?: string
  className?: string
  tone?: 'light' | 'dark'
}

/** Shows the business logo when available, otherwise a refined typographic wordmark. */
export function BrandLogo({ item, wordmark, sub, className, tone = 'dark' }: Props) {
  const ref = useRef<HTMLImageElement>(null)
  const [ok, setOk] = useState<boolean | null>(null)

  useEffect(() => {
    const img = ref.current
    if (img?.complete) setOk(img.naturalWidth > 0)
  }, [item.src])

  if (ok === false) {
    return (
      <span className={cn('inline-flex flex-col leading-none', className)}>
        <span className={cn('font-serif text-2xl font-medium', tone === 'light' ? 'text-ivory' : 'text-navy')}>
          {wordmark}
        </span>
        {sub && (
          <span
            className={cn(
              'mt-2 text-[0.5625rem] font-semibold uppercase tracking-[0.3em]',
              tone === 'light' ? 'text-gold' : 'text-gold-ink',
            )}
          >
            {sub}
          </span>
        )}
      </span>
    )
  }

  return (
    <img
      ref={ref}
      src={item.src}
      alt={item.alt}
      onLoad={() => setOk(true)}
      onError={() => setOk(false)}
      className={cn('h-12 w-auto object-contain', ok !== true && 'opacity-0', className)}
    />
  )
}
