import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Cta } from '@/components/ui/Cta'
import { getDictionary, localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, courseSchema, JsonLd } from '@/lib/schema'
import { ArrowRight, Clock } from '@/components/ui/icons'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return pageMetadata({ locale, path: '/courses', ...dict.courses.seo })
}

export default async function CoursesPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.courses

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        accent={t.hero.accent}
        body={t.hero.body}
      >
        <Cta href={localePath(locale, '/contact')}>{dict.common.apply}</Cta>
        <Cta href={localePath(locale, '/visa')} variant="ghostLight">
          {dict.nav.visa}
        </Cta>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-red">{t.levels.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-2xl">{t.levels.title}</h2>
          </Reveal>

          <div className="mt-12 divide-y divide-ink/12 border-y border-ink/12">
            {t.levels.items.map((level, index) => (
              <Reveal key={level.code} delay={index * 0.04}>
                <div className="group grid gap-4 py-7 md:grid-cols-[6rem_1fr_auto] md:items-baseline md:gap-8">
                  <p className="text-[2rem] font-semibold leading-none tracking-[-0.05em] text-ink/25 transition-colors duration-500 group-hover:text-red md:text-[2.4rem]">
                    {level.code}
                  </p>
                  <div>
                    <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] md:text-[1.3rem]">{level.title}</h3>
                    <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ink/60">{level.body}</p>
                  </div>
                  <p className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-ink/40 md:justify-end">
                    <Clock className="h-3.5 w-3.5" />
                    {level.hours}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">{t.formats.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-xl">{t.formats.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-paper/12 sm:grid-cols-2 lg:grid-cols-4">
            {t.formats.items.map((format, index) => (
              <Reveal key={format.title} delay={index * 0.05} className="bg-ink">
                <div className="flex h-full flex-col justify-between p-7">
                  <span className="text-[0.6rem] font-medium tracking-[0.18em] text-gold/70">
                    0{index + 1}
                  </span>
                  <div className="mt-8">
                    <h3 className="text-[1.1rem] font-medium">{format.title}</h3>
                    <p className="mt-2.5 text-[0.85rem] leading-relaxed text-paper/55">{format.body}</p>
                    <p className="mt-4 text-[0.62rem] uppercase tracking-[0.16em] text-paper/30">
                      {format.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-red">{t.pricing.eyebrow}</p>
              <h2 className="display-sm mt-5">
                {t.pricing.title} <em className="italic-accent text-red">{t.pricing.accent}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-lg text-[0.95rem] leading-relaxed text-ink/55 lg:ml-auto">{t.pricing.body}</p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px bg-ink/12 md:grid-cols-3">
            {t.pricing.plans.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 0.06} className={`h-full ${plan.featured ? 'bg-ink text-paper' : 'bg-paper-2'}`}>
                <div className="flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className={`text-[0.68rem] uppercase tracking-[0.16em] ${plan.featured ? 'text-gold' : 'text-ink/45'}`}>
                        {plan.note}
                      </p>
                      {plan.badge ? (
                        <span className="border border-gold/50 px-2 py-0.5 text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-gold">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-5 text-[1.45rem] font-medium tracking-[-0.03em]">{plan.name}</h3>
                    <p className={`mt-2 text-[0.85rem] ${plan.featured ? 'text-paper/50' : 'text-ink/45'}`}>
                      {plan.price}
                    </p>
                    <ul className={`mt-7 space-y-2.5 border-t pt-6 text-[0.85rem] ${plan.featured ? 'border-paper/15 text-paper/70' : 'border-ink/12 text-ink/65'}`}>
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-2.5">
                          <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${plan.featured ? 'bg-gold' : 'bg-red'}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={localePath(locale, '/contact')}
                    className={`group mt-8 flex items-center justify-between border-t pt-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${
                      plan.featured ? 'border-paper/15 text-gold' : 'border-ink/12 text-ink group-hover:text-red'
                    }`}
                  >
                    {dict.common.apply}
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[0.75rem] text-ink/45">{t.pricing.pricingNote}</p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="shell flex flex-col items-start justify-between gap-8 border border-ink/12 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow text-red">{t.cta.eyebrow}</p>
            <h2 className="display-sm mt-4 max-w-lg">
              {t.cta.title} <em className="italic-accent text-red">{t.cta.accent}</em>
            </h2>
            <p className="mt-4 max-w-md text-[0.92rem] text-ink/55">{t.cta.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Cta href={localePath(locale, '/contact')}>{t.cta.primary}</Cta>
            <Cta href={localePath(locale, '/contact')} variant="outline">
              {t.cta.secondary}
            </Cta>
          </div>
        </div>
      </section>

      <JsonLd
        data={courseSchema(locale, dict, {
          name: dict.courses.hero.title,
          description: dict.courses.seo.description,
          path: '/courses',
        })}
      />
      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/courses' }])} />
    </>
  )
}
