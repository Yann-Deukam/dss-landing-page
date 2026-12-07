'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowRight } from '@/components/ui/icons'

const copy = {
  de: {
    label: 'Fehler',
    title: 'Etwas hat uns unterbrochen.',
    accent: 'Die Seite lädt gerade nicht.',
    body: 'Ein unerwarteter Fehler ist aufgetreten. Sie trifft keine Schuld.',
    retry: 'Erneut versuchen',
    home: 'Zur Startseite',
    contact: 'Kontakt',
  },
  en: {
    label: 'Error',
    title: 'Something interrupted us.',
    accent: 'This page is not loading.',
    body: 'An unexpected error occurred. Nothing you did caused it.',
    retry: 'Try again',
    home: 'Back to home',
    contact: 'Contact',
  },
  fr: {
    label: 'Erreur',
    title: 'Quelque chose nous a interrompus.',
    accent: 'Cette page ne charge pas.',
    body: 'Une erreur inattendue est survenue. Vous n’y êtes pour rien.',
    retry: 'Réessayer',
    home: 'Retour à l’accueil',
    contact: 'Contact',
  },
}

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ locale: string }>()
  const locale = (params?.locale as keyof typeof copy) ?? 'de'
  const t = copy[locale] ?? copy.de

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 opacity-[0.12] dot-grid" />
      <div className="shell relative z-10 py-24">
        <p className="eyebrow text-gold">{t.label}</p>
        <h1 className="display-sm mt-6 max-w-xl">
          {t.title} <em className="italic-accent text-gold">{t.accent}</em>
        </h1>
        <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-paper/55">{t.body}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn--gold">
            <span>
              {t.retry}
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
          <Link href={`/${locale}`} className="btn btn--ghost-light">
            <span>{t.home}</span>
          </Link>
          <Link href={`/${locale}/contact`} className="btn btn--ghost-light">
            <span>{t.contact}</span>
          </Link>
        </div>
      </div>
      <span className="tricolor absolute inset-x-0 bottom-0 opacity-70" />
    </section>
  )
}
