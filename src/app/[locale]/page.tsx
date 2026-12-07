import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { StatsBand } from '@/components/home/StatsBand'
import { Intro } from '@/components/home/Intro'
import { Programmes } from '@/components/home/Programmes'
import { Pathway } from '@/components/home/Pathway'
import { CarTeaser } from '@/components/home/CarTeaser'
import { Voices } from '@/components/home/Voices'
import { Faq } from '@/components/home/Faq'
import { ClosingCta } from '@/components/home/ClosingCta'
import { Marquee } from '@/components/ui/Marquee'
import { getDictionary } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { faqSchema, JsonLd } from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return pageMetadata({ locale, path: '/', ...dict.home.seo })
}

export default async function HomePage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const hero = dict.home.hero

  const marquee = [
    dict.nav.courses,
    dict.nav.ausbildung,
    dict.nav.studium,
    dict.nav.health,
    dict.nav.visa,
    dict.nav.cars,
  ]

  return (
    <>
      <Hero
        locale={locale}
        slides={hero.slides}
        stats={dict.home.stats}
        labels={{
          scrollCue: hero.scrollCue,
          next: dict.common.next,
          previous: dict.common.previous,
          slide: dict.common.slide,
          of: dict.common.of,
          statsLabel: hero.statsLabel,
        }}
      />
      <StatsBand stats={dict.home.stats} label={hero.statsLabel} />
      <Marquee items={marquee} tone="light" />
      <Intro dict={dict} locale={locale} />
      <Programmes dict={dict} locale={locale} />
      <Pathway dict={dict} locale={locale} />
      <Voices dict={dict} locale={locale} />
      <CarTeaser dict={dict} locale={locale} />
      <Faq dict={dict} />
      <ClosingCta dict={dict} locale={locale} />
      <JsonLd data={faqSchema(dict.home.faq.items)} />
    </>
  )
}
