import Link from 'next/link'
import { cookies } from 'next/headers'
import { getDictionary, isLocale } from '@/i18n/config'
import { ArrowRight } from '@/components/ui/icons'
import { LOCALE_COOKIE } from '@/lib/site'

export default async function NotFound() {
  const stored = (await cookies()).get(LOCALE_COOKIE)?.value
  const locale = isLocale(stored) ? stored : 'de'
  const dict = getDictionary(locale)
  const t = dict.notFound

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 opacity-[0.12] dot-grid" />
      <div className="shell relative z-10 py-24">
        <div className="flex items-start gap-8">
          <p className="hidden text-[9rem] font-bold leading-none tracking-[-0.08em] text-paper/10 md:block">404</p>
          <div className="max-w-xl">
            <p className="eyebrow text-gold">404</p>
            <h1 className="display-sm mt-6">
              {t.title.slice(0, Math.ceil(t.title.length / 2))}{' '}
              <em className="italic-accent text-gold">{t.title.slice(Math.ceil(t.title.length / 2))}</em>
            </h1>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-paper/55">{t.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/${locale}`} className="btn btn--gold">
                <span>
                  {t.cta}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link href={`/${locale}/courses`} className="btn btn--ghost-light">
                <span>{t.secondary}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <span className="tricolor absolute inset-x-0 bottom-0 opacity-70" />
    </section>
  )
}
