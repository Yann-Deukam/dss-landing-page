import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  tone?: 'paper' | 'paper2' | 'ink'
  className?: string
  id?: string
  size?: 'regular' | 'tight'
}

export function Section({ children, tone = 'paper', className = '', id, size = 'regular' }: SectionProps) {
  const tones = {
    paper: 'bg-paper text-ink',
    paper2: 'bg-paper-2 text-ink',
    ink: 'bg-ink text-paper',
  }
  const spacing = size === 'tight' ? 'py-16 md:py-20' : 'py-20 md:py-28 lg:py-32'

  return (
    <section id={id} className={`relative ${tones[tone]} ${spacing} ${className}`}>
      <div className="shell relative z-10">{children}</div>
    </section>
  )
}
