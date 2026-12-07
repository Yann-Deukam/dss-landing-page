import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Parallax } from '@/components/motion/Parallax'
import { Cta } from '@/components/ui/Cta'
import { getDictionary } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return pageMetadata({ locale, path: '/about', ...dict.about.seo })
}

export default async function AboutPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.about

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        accent={t.hero.accent}
        body={t.hero.body}
        image={{ src: '/images/hero-classroom.jpg', alt: dict.home.hero.slides[0].alt }}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-red">{t.story.eyebrow}</p>
              <h2 className="display-sm mt-5 max-w-xl">
                {t.story.title}{' '}
                <em className="italic-accent text-red">{t.story.accent}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5">
              {t.story.body.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl text-[1rem] leading-[1.75] text-ink/70">
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.14} className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-red" />
              <p className="text-[0.75rem] uppercase tracking-[0.16em] text-ink/45">{t.story.signature}</p>
            </Reveal>
          </div>

          <div className="relative">
            <Parallax speed={0.08} className="relative aspect-[4/5] w-full">
              <img
                src="/images/hero-learning.jpg"
                alt=""
                className="photo h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </Parallax>
            <div className="mt-6 grid grid-cols-2 gap-6">
              {t.numbers.slice(0, 2).map((item) => (
                <div key={item.label} className="border-t border-ink/15 pt-4">
                  <p className="text-[1.7rem] font-semibold leading-none">{item.value}</p>
                  <p className="mt-2 text-[0.7rem] uppercase tracking-[0.12em] text-ink/45">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <div className="grid gap-y-10 md:grid-cols-4">
            {t.numbers.map((item) => (
              <Reveal key={item.label} className="border-l border-paper/15 pl-6">
                <p className="text-[2.2rem] font-semibold leading-none tracking-[-0.03em] md:text-[2.8rem]">
                  {item.value}
                </p>
                <p className="mt-3 text-[0.74rem] uppercase tracking-[0.14em] text-paper/45">{item.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-red">{t.values.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-2xl">{t.values.title}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/12 sm:grid-cols-2">
            {t.values.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="bg-paper-2">
                <div className="h-full p-8 md:p-10">
                  <span className="text-[0.62rem] font-medium tracking-[0.18em] text-red">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-[1.25rem] font-medium tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-ink/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-red">{t.team.eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-lg">
              {t.team.title} <em className="italic-accent text-red">{t.team.accent}</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink/55">{t.team.body}</p>
            <div className="mt-9">
              <Cta href={localePath(locale, '/contact')}>{dict.common.learnMore}</Cta>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="divide-y divide-ink/12 border-y border-ink/12">
            {t.team.roles.map((role, index) => (
              <div key={role.role} className="flex items-baseline justify-between gap-6 py-6">
                <div className="flex items-baseline gap-5">
                  <span className="text-[0.6rem] tracking-[0.16em] text-red">0{index + 1}</span>
                  <p className="text-[1.05rem] font-medium">{role.role}</p>
                </div>
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-ink/40">{role.note}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/about' }])} />
    </>
  )
}
