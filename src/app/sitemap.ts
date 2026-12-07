import type { MetadataRoute } from 'next'
import { getDictionary, locales } from '@/i18n/config'
import { SITE_URL } from '@/lib/site'

const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/courses', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/ausbildung', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/studium', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/visa', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/health', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/stories', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.75, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/cars', priority: 0.6, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path === '/' ? '' : route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: Object.fromEntries(
            locales.map((code) => [code, `${SITE_URL}/${code}${route.path === '/' ? '' : route.path}`]),
          ),
        },
      })
    }

    for (const post of getDictionary(locale).blog.posts) {
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'yearly',
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map((code) => [code, `${SITE_URL}/${code}/blog/${post.slug}`]),
          ),
        },
      })
    }
  }

  return entries
}
