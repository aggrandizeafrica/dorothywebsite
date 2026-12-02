import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../content/gallery'
import { MediaImage } from './MediaImage'

type Props = {
  items: GalleryItem[]
  index: number | null
  onClose: () => void
  onNavigate: (i: number) => void
}

/** Accessible full-screen photo viewer: Esc closes, ← → navigate, focus is kept inside. */
export function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const count = items.length

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      opener?.focus()
    }
  }, [open])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNavigate((index + 1) % count)
      else if (e.key === 'ArrowLeft') onNavigate((index - 1 + count) % count)
      else if (e.key === 'Tab' && dialogRef.current) {
        const els = [...dialogRef.current.querySelectorAll<HTMLElement>('button')]
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, count, onClose, onNavigate])

  if (index === null) return null
  const current = items[index]
  const aspect = current.shape === 'landscape' ? 'aspect-[3/2]' : current.shape === 'square' ? 'aspect-square' : 'aspect-[2/3]'

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}`}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-navy-deep/97 text-ivory backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-gold">
          {current.category} <span className="text-ivory/50">· {index + 1} / {count}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <figure className="flex max-h-full w-full flex-col items-center">
          <div
            className={`${aspect} relative max-h-[calc(100dvh-12rem)] w-auto max-w-full`}
            style={{ height: 'calc(100dvh - 12rem)' }}
          >
            <MediaImage
              key={current.item.src}
              item={current.item}
              fit="contain"
              rounded={false}
              priority
              tone={current.category === 'Recognition' ? 'light' : 'dark'}
              className={`absolute inset-0 ${current.category === 'Recognition' ? 'bg-white ring-1 ring-ivory/15' : ''}`}
            />
          </div>
          <figcaption className="mt-4 max-w-2xl px-4 text-center text-sm text-ivory/75">{current.caption ?? current.item.alt}</figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onNavigate((index - 1 + count) % count)}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-navy-deep/60 transition-colors hover:border-gold hover:text-gold sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => onNavigate((index + 1) % count)}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-navy-deep/60 transition-colors hover:border-gold hover:text-gold sm:right-6"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
