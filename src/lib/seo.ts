import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { htmlLang, locales, localePath, type Locale } from '@/i18n/config'

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'DSS Deutsche SprachSchule',
  authors: [{ name: 'DSS Deutsche SprachSchule' }],
  creator: 'DSS Deutsche SprachSchule',
  publisher: 'DSS Deutsche SprachSchule',
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: '/apple-icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

type PageMetaInput = {
  locale: Locale
  path: string
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  noIndex?: boolean
}

/** Canonical + hreflang + social cards for one page in one language. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = '/images/hero-classroom.jpg',
  type = 'website',
  publishedTime,
  noIndex,
}: PageMetaInput): Metadata {
  const slug = path === '/' ? '' : path
  const canonical = `${SITE_URL}/${locale}${slug}`

  const languages = Object.fromEntries([
    ...locales.map((code) => [htmlLang[code], `${SITE_URL}${localePath(code, path)}`]),
    ['x-default', `${SITE_URL}${localePath('de', path)}`],
  ])

  return {
    title,
    description,
    alternates: { canonical, languages },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url: canonical,
      siteName: 'DSS Deutsche SprachSchule',
      title,
      description,
      locale: htmlLang[locale].replace('-', '_'),
      alternateLocale: locales.filter((code) => code !== locale).map((code) => htmlLang[code].replace('-', '_')),
      images: [{ url: image, width: 1392, height: 752, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
