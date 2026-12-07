import Link from 'next/link'
import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Reveal } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRight } from '@/components/ui/icons'

export function Voices({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.voices

  return (
    <section className="relative overflow-hidden bg-paper-2 py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.accent} />
        </Reveal>

        <div className="mt-14 grid gap-px bg-ink/12 md:grid-cols-3">
          {t.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col justify-between bg-paper-2 p-7 md:p-9">
                <div>
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <span key={star} className="text-[0.7rem]">
                        ★
                      </span>
                    ))}
                  </div>
                  <blockquote className="mt-6 text-[1.02rem] leading-[1.5] tracking-[-0.015em] text-ink/80">
                    <em className="italic-accent">„{item.quote}"</em>
                  </blockquote>
                </div>
                <figcaption className="mt-8 border-t border-ink/12 pt-5">
                  <p className="text-[0.9rem] font-semibold">{item.name}</p>
                  <p className="mt-1 text-[0.72rem] uppercase tracking-[0.12em] text-ink/45">
                    {item.origin} · {item.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <Link
            href={localePath(locale, '/stories')}
            className="group inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-red"
          >
            {locale === 'de' ? 'Alle Geschichten' : locale === 'fr' ? 'Tous les témoignages' : 'All stories'}
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
