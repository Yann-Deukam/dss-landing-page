import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/motion/Reveal'
import { Cta } from '@/components/ui/Cta'
import { getDictionary, locales, localePath, type Locale } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'
import { ArrowRight } from '@/components/ui/icons'
import { SITE_URL } from '@/lib/site'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getDictionary(locale).blog.posts.map((post) => ({ locale, slug: post.slug })),
  )
}

function findPost(locale: Locale, slug: string) {
  return getDictionary(locale).blog.posts.find((post) => post.slug === slug)
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const locale = await resolveLocale(params)
  const post = findPost(locale, slug)
  if (!post) return {}
  return pageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    type: 'article',
    publishedTime: post.date,
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const post = findPost(locale, slug)
  if (!post) notFound()

  const related = dict.blog.posts.filter((item) => item.slug !== post.slug).slice(0, 2)
  const dateFormat = new Intl.DateTimeFormat(locale === 'de' ? 'de-DE' : locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <article className="bg-paper pt-[7.5rem] md:pt-[9.5rem]">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 text-[0.66rem] uppercase tracking-[0.16em]">
              <span className="text-red">{post.tag}</span>
              <span className="h-px w-6 bg-ink/20" />
              <time dateTime={post.date} className="text-ink/40">
                {dateFormat.format(new Date(post.date))}
              </time>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-7 max-w-4xl text-[2.1rem] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[3.4rem]">
              {post.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-2xl border-l-2 border-gold pl-5 text-[1.05rem] leading-relaxed text-ink/60 md:text-[1.15rem]">
              {post.excerpt}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-12 border-t border-ink/12 pt-10 lg:grid-cols-[0.28fr_0.72fr]">
            <div className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-[0.6rem] uppercase tracking-[0.18em] text-ink/35">DSS · {dict.nav.blog}</p>
                <Link
                  href={localePath(locale, '/blog')}
                  className="mt-4 inline-flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.12em] text-ink/60 transition-colors hover:text-red"
                >
                  <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                  {dict.nav.blog}
                </Link>
              </div>
            </div>

            <div className="max-w-2xl space-y-6">
              {post.body.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.03}>
                  <p
                    className={`text-[1.02rem] leading-[1.8] text-ink/75 ${
                      index === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:text-[3.2rem] first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-red' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}

              <div className="mt-10 border-t border-ink/12 pt-8">
                <Cta href={localePath(locale, '/contact')}>{dict.nav.cta}</Cta>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="mt-20 bg-paper-2 py-16 md:py-20">
        <div className="shell">
          <p className="eyebrow text-red">{dict.blog.hero.eyebrow}</p>
          <div className="mt-8 grid gap-px bg-ink/12 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={localePath(locale, `/blog/${item.slug}`)}
                className="group bg-paper-2 p-7 transition-colors hover:bg-ink hover:text-paper"
              >
                <span className="text-[0.6rem] uppercase tracking-[0.16em] text-red group-hover:text-gold">
                  {item.tag}
                </span>
                <h2 className="mt-4 max-w-sm text-[1.2rem] font-medium leading-snug tracking-[-0.02em]">
                  {item.title}
                </h2>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em]">
                  {dict.common.readMore}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          inLanguage: locale,
          articleBody: post.body.join(' '),
          author: { '@type': 'Organization', name: dict.meta.siteName },
          publisher: { '@type': 'Organization', name: dict.meta.siteName, url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/${locale}/blog/${post.slug}`,
        }}
      />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: '/' },
          { name: dict.nav.blog, path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
    </>
  )
}
