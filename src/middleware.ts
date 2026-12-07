import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { LOCALE_COOKIE } from '@/lib/site'

const ONE_YEAR = 60 * 60 * 24 * 365

/** Pick the best language from the browser's Accept-Language header. */
function negotiate(header: string | null): Locale {
  if (!header) return defaultLocale
  const parsed = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)

  for (const { tag } of parsed) {
    const base = tag.split('-')[0]
    const match = locales.find((locale) => locale === base)
    if (match) return match
  }
  return defaultLocale
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const first = pathname.split('/')[1]

  // Already localized: remember the choice so the next visit lands there.
  if (locales.includes(first as Locale)) {
    const response = NextResponse.next()
    if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
      response.cookies.set(LOCALE_COOKIE, first, {
        path: '/',
        maxAge: ONE_YEAR,
        sameSite: 'lax',
      })
    }
    return response
  }

  const remembered = request.cookies.get(LOCALE_COOKIE)?.value
  const locale: Locale =
    locales.includes(remembered as Locale) ? (remembered as Locale) : negotiate(request.headers.get('accept-language'))

  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search

  const response = NextResponse.redirect(url)
  response.cookies.set(LOCALE_COOKIE, locale, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' })
  return response
}

export const config = {
  matcher: ['/((?!api|_next|images|fonts|favicon|robots.txt|sitemap|llms.txt|opengraph-image).*)'],
}
