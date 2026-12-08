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
  return pageMetadata({ locale, path: '/health', ...getDictionary(locale).health.seo })
}

export default async function HealthPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.health

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} accent={t.hero.accent} body={t.hero.body}>
        <Cta href={localePath(locale, '/contact')}>{t.process.cta}</Cta>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            {/* <p className="eyebrow text-red">{t.intro.eyebrow}</p> */}
            <h2 className="display-sm mt-5 max-w-md">
              {t.intro.title} <em className="italic-accent text-red">{t.intro.accent}</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-ink/65">{t.intro.body}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="divide-y divide-ink/12 border-y border-ink/12">
              {t.intro.points.map((point) => (
                <li key={point} className="flex items-start gap-3 py-4 text-[0.95rem] text-ink/70">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">{t.jobs.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-lg">{t.jobs.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-paper/12 sm:grid-cols-2">
            {t.jobs.items.map((job, index) => (
              <Reveal key={job.title} delay={index * 0.05} className="bg-ink">
                <div className="flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[0.6rem] tracking-[0.18em] text-gold/70">0{index + 1}</span>
                    <span className="text-[0.62rem] uppercase tracking-[0.14em] text-paper/40">{job.level}</span>
                  </div>
                  <div className="mt-9">
                    <h3 className="max-w-xs text-[1.2rem] font-medium leading-snug tracking-[-0.02em]">{job.title}</h3>
                    <p className="mt-3 max-w-sm text-[0.88rem] leading-relaxed text-paper/55">{job.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-red">{t.process.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-sm">{t.process.title}</h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink/60">{t.process.body}</p>
            <div className="mt-8">
              <Cta href={localePath(locale, '/contact')}>{t.process.cta}</Cta>
            </div>
          </Reveal>
          <Reveal className="divide-y divide-ink/12 border-t border-ink/12" stagger={0.07}>
            {t.process.steps.map((step, index) => (
              <div key={step.title} className="grid gap-3 py-6 md:grid-cols-[3rem_1fr]">
                <span className="text-[0.62rem] tracking-[0.16em] text-red">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.05rem] font-medium">{step.title}</h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink/60">{step.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/health' }])} />
    </>
  )
}
