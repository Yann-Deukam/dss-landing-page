import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Cta } from '@/components/ui/Cta'
import { getDictionary, localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'
import { Check } from '@/components/ui/icons'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  return pageMetadata({ locale, path: '/ausbildung', ...getDictionary(locale).ausbildung.seo })
}

export default async function AusbildungPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.ausbildung

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        accent={t.hero.accent}
        body={t.hero.body}
        image={{ src: '/images/hero-arrival.jpg', alt: dict.home.hero.slides[2].alt }}
      >
        <Cta href={localePath(locale, '/contact')}>{dict.common.apply}</Cta>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              {/* <p className="eyebrow text-red">{t.intro.eyebrow}</p> */}
              <h2 className="display-sm mt-5 max-w-lg">
                {t.intro.title} <em className="italic-accent text-red">{t.intro.accent}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5">
              {t.intro.body.map((paragraph) => (
                <p key={paragraph} className="max-w-xl text-[1rem] leading-[1.75] text-ink/70">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-ink/12 border-y border-ink/12">
              {t.intro.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-5">
                  <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-ink/45">{fact.label}</dt>
                  <dd className="text-[1.05rem] font-medium tracking-[-0.02em]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">{t.sectors.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-xl">{t.sectors.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-paper/12 sm:grid-cols-2">
            {t.sectors.items.map((sector, index) => (
              <Reveal key={sector.title} delay={index * 0.05} className="bg-ink">
                <div className="flex h-full flex-col justify-between p-8 md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[0.6rem] tracking-[0.18em] text-gold/70">0{index + 1}</span>
                    <span className="border border-paper/15 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.14em] text-paper/50">
                      {sector.demand}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] md:text-[1.4rem]">{sector.title}</h3>
                    <p className="mt-3 max-w-sm text-[0.9rem] leading-relaxed text-paper/55">{sector.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-red">{t.steps.eyebrow}</p>
            <h2 className="display-sm mt-5">
              {t.steps.title} <em className="italic-accent text-red">{t.steps.accent}</em>
            </h2>
          </Reveal>

          <Reveal className="divide-y divide-ink/12 border-t border-ink/12" stagger={0.08}>
            {t.steps.steps.map((step, index) => (
              <div key={step.title} className="grid gap-3 py-7 md:grid-cols-[3.5rem_1fr]">
                <span className="text-[0.65rem] font-medium tracking-[0.16em] text-red">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1.15rem] font-medium tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2 max-w-lg text-[0.9rem] leading-relaxed text-ink/60">{step.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-red">{t.requirements.eyebrow}</p>
            <h2 className="display-sm mt-5">{t.requirements.title}</h2>
            <ul className="mt-8 space-y-3">
              {t.requirements.items.map((item) => (
                <li key={item} className="flex gap-3 border-b border-ink/10 pb-3 text-[0.92rem] text-ink/70">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-red" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end">
            <p className="max-w-md text-[1.02rem] leading-relaxed text-ink/70">
              <em className="italic-accent">{t.requirements.note}</em>
            </p>
            <div className="mt-8">
              <Cta href={localePath(locale, '/contact')}>{t.requirements.cta}</Cta>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/ausbildung' }])} />
    </>
  )
}
