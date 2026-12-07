import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { ContactForm } from '@/components/forms/ContactForm'
import { getDictionary } from '@/i18n/config'
import { resolveLocale } from '@/lib/page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema, JsonLd } from '@/lib/schema'
import { contact } from '@/lib/site'
import { Clock, Mail, Pin, WhatsApp } from '@/components/ui/icons'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params)
  return pageMetadata({ locale, path: '/contact', ...getDictionary(locale).contact.seo })
}

export default async function ContactPage({ params }: PageProps) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const t = dict.contact
  const d = t.details

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} accent={t.hero.accent} body={t.hero.body} />

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <h2 className="text-[0.66rem] uppercase tracking-[0.2em] text-ink/40">{t.form.title}</h2>
            <div className="mt-8">
              <ContactForm copy={t.form} />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-ink/12 p-7 md:p-9">
              <h2 className="text-[0.66rem] uppercase tracking-[0.2em] text-ink/40">{d.title}</h2>

              <div className="mt-8 space-y-7">
                <div className="flex gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/40">{d.emailLabel}</p>
                    <a href={`mailto:${contact.email}`} className="mt-1 block break-all text-[0.95rem] hover:text-red">
                      {d.emailValue}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <WhatsApp className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/40">{d.phoneLabel}</p>
                    <div className="mt-1 space-y-0.5">
                      {contact.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-[0.95rem] hover:text-red"
                        >
                          {phone.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/40">{d.hoursLabel}</p>
                    <p className="mt-1 text-[0.95rem]">{d.hoursValue}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Pin className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/40">{d.addressLabel}</p>
                    <p className="mt-1 max-w-xs text-[0.95rem] leading-relaxed">{d.addressValue}</p>
                  </div>
                </div>
              </div>

              <a
                href={contact.phones[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-9 w-full"
              >
                <span>{d.whatsappCta}</span>
              </a>
              <p className="mt-4 text-[0.7rem] text-ink/40">{d.responseNote}</p>
            </div>

            <div className="relative mt-6 h-44 overflow-hidden border border-ink/12 bg-paper-2 dot-grid-ink">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-10 w-10 items-center justify-center">
                  <span className="absolute h-10 w-10 animate-ping rounded-full bg-red/20" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-red text-paper">
                    <Pin className="h-4 w-4" />
                  </span>
                </span>
              </div>
              <div className="absolute bottom-3 left-3 text-[0.6rem] uppercase tracking-[0.16em] text-ink/45">
                Deido · Douala · {contact.geo.lat.toFixed(3)}, {contact.geo.lng.toFixed(3)}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: '/' },
          { name: t.hero.eyebrow, path: '/contact' },
        ])}
      />
    </>
  )
}
