import { useEffect, useRef, useState } from 'react'
import { media } from '../content/media'
import { cn } from '../lib/cn'
import { hasImage } from '../content/available'

/**
 * Book presented as a subtle 3D object. Uses /images/book-cover.jpg when
 * available; otherwise a typographic design of the title stands in.
 */
export function BookCover({ className }: { className?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const item = media.bookCover
  const [state, setState] = useState<'loading' | 'loaded' | 'missing'>(hasImage(item) ? 'loading' : 'missing')

  useEffect(() => {
    const img = ref.current
    if (img?.complete) setState(img.naturalWidth > 0 ? 'loaded' : 'missing')
  }, [])

  return (
    <figure className={cn('relative mx-auto w-full max-w-[340px]', className)}>
      <div className="relative [perspective:1600px]">
        <div className="relative aspect-[2/3] shadow-[0_40px_60px_-25px_rgb(10_29_49/0.55),0_18px_30px_-20px_rgb(10_29_49/0.5)] transition-transform duration-1000 [transform:rotateY(-14deg)] hover:[transform:rotateY(-4deg)] motion-reduce:[transform:none]">
          {/* spine shading */}
          <div aria-hidden="true" className="absolute inset-y-0 left-0 z-20 w-4 bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
          {state !== 'missing' && (
            <img
              ref={ref}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onLoad={() => setState('loaded')}
              onError={() => setState('missing')}
              className={cn('media-img absolute inset-0 h-full w-full object-cover', state === 'loaded' && 'is-loaded')}
            />
          )}
          {state !== 'loaded' && (
            <div
              role="img"
              aria-label="The Blue Future: Grit, Growth, and the Giving Heart, by Dorothy “Dhottie” Osango"
              className="placeholder-dark absolute inset-0 flex flex-col justify-between p-7 text-ivory"
            >
              <div className="placeholder-lines absolute inset-0" />
              <p className="relative text-[0.55rem] font-semibold uppercase tracking-[0.34em] text-gold">A Memoir</p>
              <div className="relative">
                <p className="font-serif text-[2.6rem] font-medium leading-[0.9]">
                  The
                  <br />
                  Blue
                  <br />
                  Future
                </p>
                <div className="my-5 h-px w-12 bg-gold" />
                <p className="font-serif text-lg italic leading-snug text-ivory/85">
                  Grit, Growth, and
                  <br />
                  the Giving Heart
                </p>
              </div>
              <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ivory/80">Dorothy “Dhottie” Osango</p>
            </div>
          )}
        </div>
      </div>
    </figure>
  )
}
