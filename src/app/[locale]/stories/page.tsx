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
  return pageMetadata({ locale, path: '/stories', ...getDictionary(locale).stories.seo })
}

export default async function StoriesPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.stories
  const [lead, ...rest] = t.items

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} accent={t.hero.accent} body={t.hero.body} />

      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <figure className="grid gap-10 border-b border-ink/12 pb-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <blockquote className="max-w-3xl text-[1.5rem] leading-[1.3] tracking-[-0.03em] md:text-[2rem]">
                <em className="italic-accent">„{lead.quote}"</em>
              </blockquote>
              <figcaption className="flex items-end justify-between gap-6 border-t border-ink/12 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="text-[1rem] font-semibold">{lead.name}</p>
                  <p className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-ink/45">
                    {lead.origin} · {lead.role}
                  </p>
                </div>
                <span className="text-[2.2rem] font-semibold leading-none text-ink/15">{lead.year}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((story, index) => (
              <Reveal key={story.name} delay={index * 0.05}>
                <figure className="flex h-full flex-col justify-between border-t border-ink/15 pt-6">
                  <blockquote className="text-[0.98rem] leading-[1.6] text-ink/75">
                    <em className="italic-accent">„{story.quote}"</em>
                  </blockquote>
                  <figcaption className="mt-7 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[0.9rem] font-semibold">{story.name}</p>
                      <p className="mt-1 text-[0.68rem] uppercase tracking-[0.12em] text-ink/45">
                        {story.origin} · {story.role}
                      </p>
                    </div>
                    <span className="text-[1.4rem] font-medium leading-none text-ink/15">{story.year}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-24">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <h2 className="display-sm max-w-xl">
              {t.cta.title} <em className="italic-accent text-gold">{t.cta.accent}</em>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] text-paper/55">{t.cta.body}</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-3">
            <Cta href={localePath(locale, '/contact')} variant="gold">
              {t.cta.primary}
            </Cta>
            <Cta href={localePath(locale, '/blog')} variant="ghostLight">
              {t.cta.secondary}
            </Cta>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/stories' }])} />
    </>
  )
}
