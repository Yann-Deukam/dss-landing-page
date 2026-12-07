import { de } from './de'
import { en } from './en'
import { fr } from './fr'
import type { Dictionary } from './en'

export const locales = ['de', 'en', 'fr'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'de'

export const dictionaries: Record<Locale, Dictionary> = { de, en, fr }

export const htmlLang: Record<Locale, string> = {
  de: 'de-DE',
  en: 'en',
  fr: 'fr-FR',
}

export const localeName: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
}

export const localeShort: Record<Locale, string> = {
  de: 'DE',
  en: 'EN',
  fr: 'FR',
}

export function isLocale(value: string | undefined | null): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

/** Prefix a path with the active locale: `/courses` → `/fr/courses`. */
export function localePath(locale: Locale, path = '/'): string {
  if (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) {
    return path
  }
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `/${locale}${clean}`
}

/** Strip a locale prefix so links can be swapped into another language. */
export function stripLocale(pathname: string): string {
  const parts = pathname.split('/')
  if (isLocale(parts[1])) {
    const rest = parts.slice(2).join('/')
    return rest ? `/${rest}` : '/'
  }
  return pathname || '/'
}
