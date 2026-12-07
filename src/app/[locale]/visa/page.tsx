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
  return pageMetadata({ locale, path: '/visa', ...getDictionary(locale).visa.seo })
}

export default async function VisaPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.visa

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} accent={t.hero.accent} body={t.hero.body}>
        <Cta href={localePath(locale, '/contact')}>{dict.nav.cta}</Cta>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-red">{t.types.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-lg">{t.types.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/12 sm:grid-cols-2">
            {t.types.items.map((type, index) => (
              <Reveal key={type.title} delay={index * 0.05} className="bg-paper">
                <div className="h-full p-8">
                  <span className="text-[0.6rem] tracking-[0.18em] text-red">0{index + 1}</span>
                  <h3 className="mt-5 text-[1.3rem] font-medium tracking-[-0.025em]">{type.title}</h3>
                  <p className="mt-2.5 max-w-sm text-[0.9rem] leading-relaxed text-ink/60">{type.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {type.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.08em] text-ink/40">
                        <Check className="h-3 w-3 text-red" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold">{t.process.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-sm">
              {t.process.title} <em className="italic-accent text-gold">{t.process.accent}</em>
            </h2>
          </Reveal>
          <Reveal className="divide-y divide-paper/12 border-t border-paper/12" stagger={0.07}>
            {t.process.steps.map((step, index) => (
              <div key={step.title} className="grid gap-3 py-6 md:grid-cols-[3rem_1fr]">
                <span className="text-[0.62rem] tracking-[0.16em] text-gold/70">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.08rem] font-medium">{step.title}</h3>
                  <p className="mt-1.5 max-w-lg text-[0.9rem] leading-relaxed text-paper/55">{step.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-red">{t.arrival.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-xl">
              {t.arrival.title} <em className="italic-accent text-red">{t.arrival.accent}</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {t.arrival.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="bg-paper-2">
                <div className="h-full p-7">
                  <span className="text-[0.6rem] tracking-[0.18em] text-red">0{index + 1}</span>
                  <h3 className="mt-6 text-[1.05rem] font-medium">{item.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Cta href={localePath(locale, '/contact')}>{t.arrival.cta}</Cta>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/visa' }])} />
    </>
  )
}
