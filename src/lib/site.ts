import type { Locale } from '@/i18n/config'

export const SITE_URL = 'https://dss-institut.com'
export const LOCALE_COOKIE = 'dss_locale'

export const contact = {
  email: 'Kontakt.deutschesprache@gmail.com',
  phones: [
    { label: '+237 689 337 992', href: 'tel:+237689337992', whatsapp: 'https://wa.me/237689337992' },
    { label: '+49 177 448 0274', href: 'tel:+491774480274', whatsapp: 'https://wa.me/491774480274' },
  ],
  address: {
    street: 'Deido, opposite the COAF bakery, SCB building',
    city: 'Douala',
    country: 'Cameroon',
    countryCode: 'CM',
  },
  geo: { lat: 4.0611, lng: 9.7075 },
  hours: 'Mo-Fr 08:00-21:00',
  foundingYear: 2014,
} as const

export const socials = {
  whatsapp: 'https://wa.me/237689337992',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  tiktok: 'https://www.tiktok.com/',
} as const

export type NavItem = {
  label: string
  path: string
  children?: { label: string; path: string; description?: string }[]
}

/** Main navigation, in dictionary order, resolved per language. */
export function mainNav(locale: Locale, labels: {
  home: string
  about: string
  offers: string
  courses: string
  ausbildung: string
  studium: string
  health: string
  visa: string
  stories: string
  blog: string
  contact: string
}): NavItem[] {
  const p = (path: string) => `/${locale}${path === '/' ? '' : path}`
  return [
    { label: labels.home, path: p('/') },
    { label: labels.about, path: p('/about') },
    {
      label: labels.offers,
      path: p('/courses'),
      children: [
        { label: labels.courses, path: p('/courses') },
        { label: labels.ausbildung, path: p('/ausbildung') },
        { label: labels.studium, path: p('/studium') },
        { label: labels.health, path: p('/health') },
        { label: labels.visa, path: p('/visa') },
      ],
    },
    { label: labels.stories, path: p('/stories') },
    { label: labels.blog, path: p('/blog') },
    { label: labels.contact, path: p('/contact') },
  ]
}

export const ORG_ID = `${SITE_URL}/#organization`
