import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

type Variant = 'primary' | 'gold' | 'outline' | 'outline-light'

type Props = {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  arrow?: boolean
}

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to)

export function ButtonLink({ to, children, variant = 'primary', className, arrow = true }: Props) {
  const classes = cn('btn', `btn-${variant}`, className)
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />}
    </>
  )
  if (isExternal(to)) {
    return (
      <a href={to} className={classes} {...(to.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
        {content}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  )
}

export function ArrowLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn('link-arrow group', className)}>
      {children}
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
    </Link>
  )
}
