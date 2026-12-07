import Link from 'next/link'
import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Reveal } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRight } from '@/components/ui/icons'

export function Pathway({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.pathway

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28 lg:py-32">
      <div className="absolute inset-0 opacity-[0.12] dot-grid" />
      <div className="shell relative z-10">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.accent} body={t.body} tone="light" />
            </Reveal>
            <Reveal delay={0.1} className="mt-9">
              <Link
                href={localePath(locale, '/visa')}
                className="group inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-gold"
              >
                {t.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="mt-14 hidden border-l border-gold/30 pl-6 lg:block">
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-paper/35">
                {locale === 'de' ? 'Der Weg' : locale === 'fr' ? 'Le chemin' : 'The way'}
              </p>
              <p className="mt-3 text-[2.6rem] font-semibold leading-none tracking-[-0.05em] text-paper/20">
                01 — 04
              </p>
            </div>
          </div>

          <Reveal className="divide-y divide-paper/12 border-t border-paper/12" stagger={0.09}>
            {t.steps.map((step, index) => (
              <div key={step.title} className="group relative grid gap-4 py-8 md:grid-cols-[4rem_1fr] md:py-10">
                <span className="text-[0.68rem] font-medium tracking-[0.16em] text-gold/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1.35rem] font-medium tracking-[-0.025em] transition-colors duration-300 group-hover:text-gold md:text-[1.6rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-[0.92rem] leading-relaxed text-paper/55">{step.body}</p>
                </div>
                <span className="absolute left-0 top-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
