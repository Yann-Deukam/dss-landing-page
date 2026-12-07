import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'

type Params = Promise<{ locale: string }>

/** Resolve the locale segment, 404ing anything that is not a supported language. */
export async function resolveLocale(params: Params): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}
