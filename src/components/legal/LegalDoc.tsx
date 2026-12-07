import { Reveal } from '@/components/motion/Reveal'

type LegalDocProps = {
  title: string
  body: string[]
  note?: string
}

export function LegalDoc({ title, body, note }: LegalDocProps) {
  return (
    <section className="bg-paper pb-24 pt-[8.5rem] md:pt-[10rem]">
      <div className="shell max-w-3xl">
        <Reveal>
          <p className="eyebrow text-red">DSS · Rechtliches</p>
          <h1 className="display-sm mt-6">{title}</h1>
          <span className="tricolor mt-8 max-w-[7rem]" />
        </Reveal>
        <div className="mt-12 space-y-6">
          {body.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 20)} delay={index * 0.03}>
              <p className="whitespace-pre-line text-[0.98rem] leading-[1.8] text-ink/70">{paragraph}</p>
            </Reveal>
          ))}
        </div>
        {note ? <p className="mt-12 border-t border-ink/12 pt-6 text-[0.75rem] text-ink/40">{note}</p> : null}
      </div>
    </section>
  )
}
