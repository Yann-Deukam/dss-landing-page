import Link from 'next/link'
import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Reveal } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRight, Clock, Globe } from '@/components/ui/icons'

export function Programmes({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.programmes

  return (
    <section className="relative overflow-hidden bg-paper-2 py-20 md:py-28 lg:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.accent} body={t.intro} />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href={localePath(locale, '/courses')}
              className="group flex items-center gap-2 whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-red"
            >
              {dict.common.allProgrammes}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px bg-ink/12 md:mt-16 md:grid-cols-3">
          {t.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="h-full">
              <Link
                href={localePath(locale, item.href)}
                className={`group relative flex h-full flex-col justify-between overflow-hidden p-7 transition-colors duration-500 md:p-9 ${
                  item.featured ? 'bg-ink text-paper' : 'bg-paper-2 text-ink hover:bg-ink hover:text-paper'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${
                        item.featured ? 'text-gold' : 'text-red'
                      }`}
                    >
                      {item.level}
                    </span>
                    {item.badge ? (
                      <span className="border border-gold/50 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-gold">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-8 text-[1.7rem] font-semibold leading-[0.98] tracking-[-0.035em] md:text-[2rem]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-xs text-[0.9rem] leading-relaxed ${
                      item.featured ? 'text-paper/60' : 'text-ink/60 group-hover:text-paper/60'
                    }`}
                  >
                    {item.body}
                  </p>
                </div>

                <div className="mt-10">
                  <div
                    className={`flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-[0.7rem] ${
                      item.featured ? 'border-paper/15 text-paper/50' : 'border-ink/12 text-ink/50 group-hover:border-paper/15 group-hover:text-paper/50'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {item.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5" />
                      {item.format}
                    </span>
                  </div>
                  <div
                    className={`mt-5 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
                      item.featured ? 'text-gold' : 'text-ink group-hover:text-gold'
                    }`}
                  >
                    {dict.common.learnMore}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45">
                      <ArrowRight className="h-3.5 w-3.5 -rotate-45" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
