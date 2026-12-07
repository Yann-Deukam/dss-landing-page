type MarqueeProps = {
  items: string[]
  tone?: 'dark' | 'light'
  className?: string
}

export function Marquee({ items, tone = 'dark', className = '' }: MarqueeProps) {
  const row = [...items, ...items]
  return (
    <div
      className={`marquee relative overflow-hidden border-y py-5 ${
        tone === 'dark' ? 'border-ink/12 bg-paper-2 text-ink' : 'border-paper/12 bg-ink text-paper'
      } ${className}`}
      aria-hidden="true"
    >
      <div className="marquee-track items-center gap-10">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="text-[0.78rem] font-medium uppercase tracking-[0.22em] opacity-70">{item}</span>
            <span className={`h-1 w-1 rounded-full ${tone === 'dark' ? 'bg-red' : 'bg-gold'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}
