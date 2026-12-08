'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localePath, localeShort, locales, stripLocale, type Locale } from '@/i18n/config'
import { LOCALE_COOKIE } from '@/lib/site'

type LocaleSwitcherProps = {
  current: Locale
  label: string
  tone?: 'dark' | 'light'
  className?: string
}

export function LocaleSwitcher({ current, label, tone = 'light', className = '' }: LocaleSwitcherProps) {
  const pathname = usePathname() || '/'
  const rest = stripLocale(pathname)

  // The active language is baked into the path, so every switch is a plain link.
  const remember = (locale: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`
  }

  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={label}>
      {locales.map((locale, index) => {
        const active = locale === current
        return (
          <span key={locale} className="flex items-center">
            {index > 0 ? (
              <span className={`px-1 text-[0.6rem] ${tone === 'dark' ? 'text-ink/25' : 'text-paper/25'}`}>/</span>
            ) : null}
            <Link
              href={localePath(locale, rest)}
              hrefLang={locale}
              onClick={() => remember(locale)}
              aria-current={active ? 'true' : undefined}
              className={`px-1 py-1 text-[0.7rem] font-semibold tracking-[0.16em] transition-colors duration-300 ${
                active
                  ? tone === 'dark'
                    ? 'text-red'
                    : 'text-gold'
                  : tone === 'dark'
                    ? 'text-gold/70 hover:text-gold'
                    : 'text-paper/45 hover:text-paper'
              }`}
            >
              {localeShort[locale]}
            </Link>
          </span>
        )
      })}
    </div>
  )
}
