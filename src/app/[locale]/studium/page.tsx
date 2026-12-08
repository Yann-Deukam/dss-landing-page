import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Cta } from '@/components/ui/Cta'
import { getDictionary, localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  return pageMetadata({ locale, path: '/studium', ...getDictionary(locale).studium.seo })
}

export default async function StudiumPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.studium

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        accent={t.hero.accent}
        body={t.hero.body}
      >
        <Cta href={localePath(locale, '/contact')}>{t.timeline.cta}</Cta>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              {/* <p className="eyebrow text-red">{t.intro.eyebrow}</p> */}
              <h2 className="display-sm mt-5 max-w-xl">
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
          <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden lg:mt-4">
            <img
              src="/images/hero-arrival.jpg"
              alt=""
              className="photo h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-gold">{t.services.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-xl">{t.services.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-paper/12 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04} className="bg-ink">
                <div className="h-full p-7 md:p-8">
                  <span className="text-[0.6rem] tracking-[0.18em] text-gold/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 text-[1.08rem] font-medium tracking-[-0.02em]">{service.title}</h3>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-paper/55">{service.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-red">{t.timeline.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-lg">{t.timeline.title}</h2>
          </Reveal>

          <div className="mt-14 grid gap-px bg-ink/12 md:grid-cols-4">
            {t.timeline.items.map((item, index) => (
              <Reveal key={item.when} delay={index * 0.06} className="bg-paper">
                <div className="flex h-full flex-col p-7">
                  <span className="text-[0.62rem] uppercase tracking-[0.16em] text-red">{item.when}</span>
                  <span className="my-5 h-px w-8 bg-ink/20" />
                  <p className="text-[0.9rem] leading-relaxed text-ink/70">{item.what}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-ink/12 pt-8 md:flex-row md:items-center">
            <p className="max-w-xl text-[0.95rem] text-ink/60">
              <em className="italic-accent">{t.timeline.note}</em>
            </p>
            <Cta href={localePath(locale, '/contact')}>{t.timeline.cta}</Cta>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/studium' }])} />
    </>
  )
}
