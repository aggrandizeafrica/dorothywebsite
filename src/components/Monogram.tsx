import { cn } from '../lib/cn'

/** Typographic "DO" monogram used as the personal mark until a logo is supplied. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid aspect-square place-items-center rounded-full border border-current font-serif leading-none',
        className,
      )}
    >
      <span className="translate-y-[0.04em] tracking-[-0.04em]">DO</span>
    </span>
  )
}
