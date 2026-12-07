import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { getDictionary, localePath } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'
import { ArrowRight } from '@/components/ui/icons'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  return pageMetadata({ locale, path: '/blog', ...getDictionary(locale).blog.seo })
}

function readingTime(body: string[]) {
  const words = body.join(' ').split(/\s+/).length
  return Math.max(2, Math.round(words / 180))
}

export default async function BlogPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.blog

  const dateFormat = new Intl.DateTimeFormat(locale === 'de' ? 'de-DE' : locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} accent={t.hero.accent} body={t.hero.body} />

      <section className="bg-paper py-16 md:py-24">
        <div className="shell">
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {t.posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <article className="group grid gap-5 py-10 md:grid-cols-[10rem_1fr_auto] md:items-start md:gap-10">
                  <div className="flex items-center gap-3 md:block">
                    <span className="text-[0.62rem] uppercase tracking-[0.16em] text-red">{post.tag}</span>
                    <p className="mt-0 text-[0.7rem] text-ink/40 md:mt-2">
                      {dateFormat.format(new Date(post.date))}
                    </p>
                  </div>

                  <div>
                    <h2 className="max-w-2xl text-[1.4rem] font-medium leading-[1.15] tracking-[-0.03em] transition-colors duration-300 group-hover:text-red md:text-[1.9rem]">
                      <Link href={localePath(locale, `/blog/${post.slug}`)}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ink/60">{post.excerpt}</p>
                    <p className="mt-4 text-[0.65rem] uppercase tracking-[0.14em] text-ink/35">
                      {readingTime(post.body)} {t.readTime}
                    </p>
                  </div>

                  <Link
                    href={localePath(locale, `/blog/${post.slug}`)}
                    aria-label={post.title}
                    className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:border-red group-hover:bg-red group-hover:text-paper md:flex"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(locale, [{ name: dict.nav.home, path: '/' }, { name: t.hero.eyebrow, path: '/blog' }])} />
    </>
  )
}
