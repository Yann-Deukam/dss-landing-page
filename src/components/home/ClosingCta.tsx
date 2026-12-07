import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Reveal } from '@/components/motion/Reveal'
import { Cta } from '@/components/ui/Cta'
import { WhatsApp } from '@/components/ui/icons'
import { contact } from '@/lib/site'

export function ClosingCta({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.cta

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div className="absolute inset-0 opacity-[0.14] dot-grid" />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 -z-0 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #c1121f 0%, transparent 65%)' }}
      />
      <div className="shell relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold">{t.eyebrow}</p>
            <h2 className="display mt-6 max-w-2xl">
              {t.title}
              <br />
              <em className="italic-accent text-gold">{t.accent}</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-paper/60">{t.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Cta href={localePath(locale, '/contact')} variant="gold">
                {t.primary}
              </Cta>
              <Cta
                href={contact.phones[0].whatsapp}
                variant="ghostLight"
                external
                icon={<WhatsApp className="h-4 w-4" />}
              >
                {t.secondary}
              </Cta>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
