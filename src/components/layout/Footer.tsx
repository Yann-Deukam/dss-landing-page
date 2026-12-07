import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import type { Dictionary } from '@/i18n/en'
import { contact, socials } from '@/lib/site'
import { ArrowUpRight, Mail, Pin } from '@/components/ui/icons'
import { LocaleSwitcher } from './LocaleSwitcher'

type FooterProps = {
  locale: Locale
  dict: Dictionary
}

export function Footer({ locale, dict }: FooterProps) {
  const t = dict
  const p = (path: string) => localePath(locale, path)

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="shell relative z-10 pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow text-gold">{t.common.since}</p>
            <p className="display-sm mt-6 max-w-xl">
              {locale === 'de' ? 'Mit Deutsch' : locale === 'fr' ? 'Avec l’allemand' : 'With German'}
              <br />
              <em className="italic-accent text-gold">
                {locale === 'de' ? 'Zukunft gestalten.' : locale === 'fr' ? 'construire l’avenir.' : 'build a future.'}
              </em>
            </p>
            <p className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-paper/55">{t.meta.tagline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-paper/75 transition-colors hover:text-gold"
              >
                {t.common.whatsapp}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-paper/75 transition-colors hover:text-gold"
              >
                {t.common.email}
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-paper/35">
                {locale === 'de' ? 'Navigation' : locale === 'fr' ? 'Navigation' : 'Explore'}
              </h3>
              <ul className="mt-5 space-y-2.5 text-[0.86rem] text-paper/70">
                {[
                  { label: t.nav.about, path: '/about' },
                  { label: t.nav.courses, path: '/courses' },
                  { label: t.nav.stories, path: '/stories' },
                  { label: t.nav.blog, path: '/blog' },
                  { label: t.nav.contact, path: '/contact' },
                ].map((item) => (
                  <li key={item.path}>
                    <Link href={p(item.path)} className="link-draw transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-paper/35">
                {t.nav.offers}
              </h3>
              <ul className="mt-5 space-y-2.5 text-[0.86rem] text-paper/70">
                {[
                  { label: t.nav.ausbildung, path: '/ausbildung' },
                  { label: t.nav.studium, path: '/studium' },
                  { label: t.nav.health, path: '/health' },
                  { label: t.nav.visa, path: '/visa' },
                  { label: t.nav.cars, path: '/cars' },
                ].map((item) => (
                  <li key={item.path}>
                    <Link href={p(item.path)} className="link-draw transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-paper/35">
                {t.contact.details.title}
              </h3>
              <ul className="mt-5 space-y-3 text-[0.86rem] text-paper/70">
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-paper">
                    {contact.email}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Pin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    Deido, SCB · Douala
                    <br />
                    Cameroon
                  </span>
                </li>
                {contact.phones.map((phone) => (
                  <li key={phone.href}>
                    <a href={phone.whatsapp} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
                      {phone.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-paper/12" />

        <div className="mt-6 flex flex-col gap-5 text-[0.7rem] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} DSS Deutsche SprachSchule ·{' '}
            {locale === 'de' ? 'Alle Rechte vorbehalten.' : locale === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={p('/imprint')} className="transition-colors hover:text-paper">
              {t.legal.imprint.title}
            </Link>
            <Link href={p('/privacy')} className="transition-colors hover:text-paper">
              {t.legal.privacy.title}
            </Link>
            <Link href={p('/terms')} className="transition-colors hover:text-paper">
              {t.legal.terms.title}
            </Link>
            <LocaleSwitcher current={locale} label={t.nav.language} tone="light" className="ml-1" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-24 -right-10 select-none text-[16rem] font-bold leading-none tracking-[-0.08em] text-paper/[0.035] md:text-[24rem]">
        DSS
      </div>
      <span className="tricolor absolute inset-x-0 bottom-0 opacity-70" />
    </footer>
  )
}
