import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  accent?: string
  body?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  body,
  align = 'left',
  tone = 'dark',
  className = '',
  children,
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? (
        <p className={`eyebrow ${tone === 'light' ? 'text-gold' : 'text-red'}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className="display-sm mt-5">
        {title}
        {accent ? (
          <>
            {' '}
            <em className={`italic-accent ${tone === 'light' ? 'text-gold' : 'text-red'}`}>{accent}</em>
          </>
        ) : null}
      </h2>
      {body ? (
        <p className={`mt-6 max-w-2xl text-[1.0625rem] leading-relaxed ${tone === 'light' ? 'text-paper/65' : 'text-ink/65'} ${centered ? 'mx-auto' : ''}`}>
          {body}
        </p>
      ) : null}
      {children}
    </div>
  )
}
