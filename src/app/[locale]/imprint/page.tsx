import type { Metadata } from 'next'
import { LegalDoc } from '@/components/legal/LegalDoc'
import { getDictionary } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const doc = getDictionary(locale).legal.imprint
  return pageMetadata({
    locale,
    path: '/imprint',
    title: doc.seoTitle,
    description: doc.seoDescription,
    noIndex: true,
  })
}

export default async function ImprintPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const doc = getDictionary(locale).legal.imprint
  return <LegalDoc title={doc.title} body={doc.body} />
}
