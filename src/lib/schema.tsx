import { contact, SITE_URL, ORG_ID } from '@/lib/site'
import { htmlLang, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/en'

/** EducationalOrganisation + WebSite, emitted once per page. */
export function organizationSchema(locale: Locale, dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LanguageSchool'],
        '@id': ORG_ID,
        name: dict.meta.siteName,
        alternateName: 'DSS',
        url: `${SITE_URL}/${locale}`,
        description: dict.home.seo.description,
        email: contact.email,
        telephone: contact.phones.map((phone) => phone.label),
        foundingDate: String(contact.foundingYear),
        slogan: dict.meta.tagline,
        inLanguage: htmlLang[locale],
        image: `${SITE_URL}/images/hero-classroom.jpg`,
        logo: `${SITE_URL}/icon.svg`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.address.street,
          addressLocality: contact.address.city,
          addressCountry: contact.address.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: contact.geo.lat,
          longitude: contact.geo.lng,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '21:00',
          },
        ],
        areaServed: ['Cameroon', 'Germany', 'West Africa'],
        sameAs: contact.phones.map((phone) => phone.whatsapp),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: dict.nav.offers,
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Course', name: dict.nav.courses } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: dict.nav.ausbildung } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: dict.nav.studium } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: dict.nav.visa } },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: dict.meta.siteName,
        inLanguage: ['de-DE', 'en', 'fr-FR'],
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function breadcrumbSchema(locale: Locale, trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export function courseSchema(
  locale: Locale,
  dict: Dictionary,
  input: { name: string; description: string; path: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}/${locale}${input.path}`,
    inLanguage: htmlLang[locale],
    provider: { '@id': ORG_ID },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['onsite', 'online'],
      courseWorkload: 'P8W',
      location: {
        '@type': 'Place',
        name: dict.meta.siteName,
        address: {
          '@type': 'PostalAddress',
          addressLocality: contact.address.city,
          addressCountry: contact.address.countryCode,
        },
      },
    },
  }
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
