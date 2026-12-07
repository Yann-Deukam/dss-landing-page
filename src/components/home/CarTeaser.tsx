import Link from 'next/link'
import type { Dictionary } from '@/i18n/en'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { Parallax } from '@/components/motion/Parallax'
import { ArrowUpRight } from '@/components/ui/icons'

export function CarTeaser({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.home.car

  return (
    <section className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="relative grid overflow-hidden bg-ink text-paper lg:grid-cols-2">
          <div className="relative z-10 order-2 flex flex-col justify-between p-8 md:p-12 lg:order-1">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-gold">{t.eyebrow}</p>
                <span className="flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  {t.badge}
                </span>
              </div>

              <h2 className="display-sm mt-7">
                {t.title}
                <br />
                <em className="italic-accent text-gold">{t.accent}</em>
              </h2>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper/60">{t.body}</p>
            </div>

            <Link
              href={localePath(locale, '/cars')}
              className="group mt-10 inline-flex items-center gap-3 self-start border-b border-paper/25 pb-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-gold hover:text-gold"
            >
              {t.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative order-1 aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[30rem]">
            <Parallax speed={0.1} className="h-full w-full">
              <img
                src="/images/car-hero.jpg"
                alt=""
                className="photo h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </Parallax>
            <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/10 to-transparent lg:from-ink/60" />
            <span className="absolute bottom-6 right-6 text-[0.58rem] uppercase tracking-[0.24em] text-paper/50">
              DSS Car · 2027
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
