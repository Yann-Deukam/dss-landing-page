import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Parallax } from '@/components/motion/Parallax'
import { InterestForm } from '@/components/forms/InterestForm'
import { getDictionary, localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'
import { ArrowRight } from '@/components/ui/icons'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  return pageMetadata({ locale, path: '/cars', ...getDictionary(locale).cars.seo })
}

export default async function CarsPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.cars

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        accent={t.hero.accent}
        body={t.hero.body}
        badge={t.hero.badge}
        image={{ src: t.hero.image, alt: t.hero.alt }}
      >
        <a href="#interest" className="btn btn--gold">
          <span>
            {t.hero.cta}
            <ArrowRight className="h-4 w-4" />
          </span>
        </a>
        <a href="#vision" className="btn btn--ghost-light">
          <span>{t.hero.secondary}</span>
        </a>
      </PageHero>

      <section id="vision" className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-red">{t.manifesto.eyebrow}</p>
              <h2 className="display-sm mt-5 max-w-lg">
                {t.manifesto.title} <em className="italic-accent text-red">{t.manifesto.accent}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5">
              {t.manifesto.body.map((paragraph) => (
                <p key={paragraph} className="max-w-xl text-[1rem] leading-[1.75] text-ink/70">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Parallax speed={0.1} className="relative aspect-[4/5]">
              <img
                src={t.hero.image}
                alt=""
                className="photo h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </Parallax>
            <p className="mt-4 text-[0.62rem] uppercase tracking-[0.18em] text-ink/40">
              {locale === 'de' ? 'Deutschland · in Vorbereitung' : locale === 'fr' ? 'Allemagne · en préparation' : 'Germany · in preparation'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">{t.pillars.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-lg">{t.pillars.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-paper/12 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="bg-ink">
                <div className="flex h-full flex-col justify-between p-7">
                  <span className="text-[0.6rem] tracking-[0.18em] text-gold/70">0{index + 1}</span>
                  <div className="mt-10">
                    <h3 className="text-[1.05rem] font-medium">{item.title}</h3>
                    <p className="mt-2.5 text-[0.85rem] leading-relaxed text-paper/55">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="eyebrow text-red">{t.fleet.eyebrow}</p>
              <h2 className="display-sm mt-5">{t.fleet.title}</h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-xs text-[0.75rem] uppercase tracking-[0.12em] text-ink/40">{t.fleet.note}</p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {t.fleet.items.map((car, index) => (
              <Reveal key={car.name} delay={index * 0.05}>
                <div className="group relative overflow-hidden border border-ink/12 bg-paper p-7 transition-colors duration-500 hover:border-ink/30 md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[1.3rem] font-medium tracking-[-0.025em] md:text-[1.5rem]">{car.name}</h3>
                    <span className="mt-1 text-[0.58rem] uppercase tracking-[0.16em] text-red">{t.hero.badge}</span>
                  </div>
                  <p className="mt-3 max-w-sm text-[0.9rem] leading-relaxed text-ink/60">{car.body}</p>
                  <div className="mt-8 flex items-center gap-5 border-t border-ink/10 pt-4 text-[0.68rem] uppercase tracking-[0.12em] text-ink/40">
                    <span>{car.seats}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/20" />
                    <span>{car.transmission}</span>
                  </div>
                  <span className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[5rem] font-bold leading-none tracking-[-0.06em] text-ink/[0.04]">
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-red">{t.timeline.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-sm">{t.timeline.title}</h2>
          </Reveal>
          <div className="divide-y divide-ink/12 border-t border-ink/12">
            {t.timeline.items.map((item) => (
              <Reveal key={item.when}>
                <div className="grid gap-3 py-6 md:grid-cols-[9rem_1fr]">
                  <span className="text-[0.66rem] uppercase tracking-[0.16em] text-red">{item.when}</span>
                  <p className="max-w-lg text-[0.95rem] text-ink/70">{item.what}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="interest" className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
        <div
          className="pointer-events-none absolute -left-20 top-0 h-[26rem] w-[26rem] rounded-full opacity-25 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #e3b04b 0%, transparent 65%)' }}
        />
        <div className="shell relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold">DSS Car</p>
            <h2 className="display-sm mt-5 max-w-lg">
              {t.interest.title.split(' ').slice(0, -1).join(' ')}{' '}
              <em className="italic-accent text-gold">{t.interest.title.split(' ').slice(-1)}</em>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-paper/55">{t.interest.body}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <InterestForm copy={t.interest} />
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: '/' },
          { name: dict.nav.cars, path: '/cars' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'DSS Car',
          serviceType: 'Premium car rental',
          description: t.seo.description,
          areaServed: 'Germany',
          provider: { '@type': 'Organization', name: dict.meta.siteName },
          url: `https://dss-institut.com${localePath(locale, '/cars')}`,
        }}
      />
    </>
  )
}
