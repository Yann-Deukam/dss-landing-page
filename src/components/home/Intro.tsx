import Link from 'next/link'
import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Reveal } from '@/components/motion/Reveal'
import { Parallax } from '@/components/motion/Parallax'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRight } from '@/components/ui/icons'

export function Intro({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.intro

  return (
    <section className="relative overflow-hidden bg-paper py-20 md:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading eyebrow={t.eyebrow} title={t.title} accent={t.accent} />
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid gap-6 sm:grid-cols-3">
              {t.pillars.map((pillar, index) => (
                <div key={pillar.title} className="border-t border-ink/12 pt-4">
                  <span className="text-[0.6rem] font-medium tracking-[0.16em] text-red">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-[0.95rem] font-semibold leading-tight">{pillar.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/55">{pillar.body}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="lg:pt-4">
            <Reveal delay={0.08} className="space-y-5">
              {t.body.map((paragraph) => (
                <p key={paragraph} className="text-[1rem] leading-[1.75] text-ink/70 md:text-[1.06rem]">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-10">
              <Link
                href={localePath(locale, '/about')}
                className="link-draw text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-red"
              >
                {t.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-[16/9]">
            <Parallax speed={0.08} className="h-full w-full">
              <img
                src="/images/hero-learning.jpg"
                alt=""
                className="photo h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </Parallax>
            <div className="absolute inset-0 bg-ink/10" />
          </div>
          <div className="flex flex-col justify-between border-t border-ink/12 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink/40">
              {locale === 'de' ? 'Douala · Deido' : locale === 'fr' ? 'Douala · Deido' : 'Douala · Deido'}
            </p>
            <blockquote className="mt-6 text-[1.35rem] leading-[1.25] tracking-[-0.02em] md:text-[1.6rem]">
              <em className="italic-accent">
                {locale === 'de'
                  ? '„Wir unterrichten nicht nur Deutsch. Wir bringen Menschen an einen Ort."'
                  : locale === 'fr'
                    ? '« Nous n’enseignons pas seulement l’allemand. Nous amenons des gens à un endroit. »'
                    : '“We do not only teach German. We bring people to a place.”'}
              </em>
            </blockquote>
            <p className="mt-6 text-[0.75rem] uppercase tracking-[0.14em] text-ink/45">DSS · {dict.common.since}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
