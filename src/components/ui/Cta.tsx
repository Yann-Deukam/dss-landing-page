import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { ArrowRight } from './icons'

type Variant = 'solid' | 'gold' | 'outline' | 'light' | 'ghostLight'

type CtaProps = {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: ReactNode
  external?: boolean
} & Omit<ComponentProps<'a'>, 'href' | 'children' | 'className'>

const variants: Record<Variant, string> = {
  solid: '',
  gold: 'btn--gold',
  outline: 'btn--outline',
  light: 'btn--light',
  ghostLight: 'btn--ghost-light',
}

export function Cta({ href, children, variant = 'solid', className = '', icon, external, ...rest }: CtaProps) {
  const classes = `btn ${variants[variant]} ${className}`
  const content = (
    <span>
      {children}
      {icon ?? <ArrowRight className="h-4 w-4" />}
    </span>
  )

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  )
}
