import type { Dictionary } from '@/i18n/en'
import { Reveal } from '@/components/motion/Reveal'

export function StatsBand({ stats, label }: { stats: Dictionary['home']['stats']; label: string }) {
  return (
    <section className="relative bg-ink pb-14 pt-2 text-paper md:pb-20">
      <div className="shell">
        <Reveal className="grid grid-cols-2 gap-y-8 border-t border-paper/12 pt-8 md:grid-cols-4 md:gap-0" stagger={0.08}>
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-0 md:px-8 ${index > 0 ? 'md:border-l md:border-paper/12' : 'md:pl-0'}`}
            >
              <p className="text-[1.9rem] font-semibold leading-none tracking-[-0.03em] md:text-[2.4rem]">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[0.78rem] text-paper/60">{stat.label}</p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-gold/60">{stat.note}</p>
            </div>
          ))}
        </Reveal>
        <span className="sr-only">{label}</span>
      </div>
    </section>
  )
}
