import type { Dictionary } from '@/i18n/en'
import { Reveal } from '@/components/motion/Reveal'
import { Accordion } from '@/components/ui/Accordion'

export function Faq({ dict }: { dict: Dictionary }) {
  const t = dict.home.faq

  return (
    <section className="relative bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-red">{t.eyebrow}</p>
              <h2 className="display-sm mt-5 max-w-sm">{t.title}</h2>
              <span className="tricolor mt-8 max-w-[9rem]" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion items={t.items} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
