import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Reveal } from './Reveal'

type Props = {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  align?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionIntro({ eyebrow, title, children, align = 'left', className, as: H = 'h2' }: Props) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-3xl', className)}>
      {eyebrow && (
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={1}>
        <H className={cn('h-section', eyebrow && 'mt-6')}>{title}</H>
      </Reveal>
      {children && (
        <Reveal delay={2}>
          <div className={cn('lede mt-7', align === 'center' && 'mx-auto max-w-2xl')}>{children}</div>
        </Reveal>
      )}
    </div>
  )
}
