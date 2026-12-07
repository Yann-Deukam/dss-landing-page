import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { PageLoader } from '@/components/motion/PageLoader'
import { getDictionary, htmlLang, locales } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { baseMetadata, pageMetadata } from '@/lib/seo'
import { organizationSchema, JsonLd } from '@/lib/schema'
import { mainNav } from '@/lib/site'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

type LayoutProps = {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return {
    ...baseMetadata,
    ...pageMetadata({
      locale,
      path: '/',
      title: dict.home.seo.title,
      description: dict.home.seo.description,
    }),
    title: {
      default: dict.home.seo.title,
      template: `%s · DSS`,
    },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f4ee' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0c' },
  ],
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const nav = mainNav(locale, dict.nav)

  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/Satoshi-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Satoshi-VariableItalic.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          {locale === 'de' ? 'Zum Inhalt springen' : locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}
        </a>
        <Header
          locale={locale}
          nav={nav}
          labels={{
            menu: dict.nav.menu,
            close: dict.nav.close,
            language: dict.nav.language,
            cta: dict.nav.cta,
            cars: dict.nav.cars,
          }}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
        <ChatWidget
          locale={locale}
          labels={{
            title: dict.common.chatTitle,
            intro: dict.common.chatIntro,
            placeholder: dict.common.chatPlaceholder,
            send: dict.common.chatSend,
            thinking: dict.common.chatThinking,
            sources: dict.common.chatSources,
            fallback: dict.common.chatFallback,
            disclaimer: dict.common.chatDisclaimer,
            suggestions: dict.common.chatSuggestions,
          }}
        />
        <PageLoader />
        <JsonLd data={organizationSchema(locale, dict)} />
      </body>
    </html>
  )
}
