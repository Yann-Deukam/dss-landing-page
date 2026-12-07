import type { ReactNode } from 'react'
import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'

type PageHeroProps = {
  eyebrow: string
  title: string
  accent?: string
  body?: string
  image?: { src: string; alt: string }
  aside?: ReactNode
  children?: ReactNode
  badge?: string
}

export function PageHero({ eyebrow, title, accent, body, image, aside, children, badge }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[7.5rem] text-paper md:pt-[9.5rem]">
      <div className="shell relative z-10 pb-16 md:pb-24">
        <div className={`grid items-end gap-12 ${image ? 'lg:grid-cols-[1.05fr_0.75fr]' : ''}`}>
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-gold">{eyebrow}</p>
                {badge ? (
                  <span className="rounded-full border border-gold/40 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">
                    {badge}
                  </span>
                ) : null}
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="display mt-7 max-w-4xl">
                {title}
                {accent ? (
                  <>
                    {' '}
                    <em className="italic-accent text-gold">{accent}</em>
                  </>
                ) : null}
              </h1>
            </Reveal>
            {body ? (
              <Reveal delay={0.12}>
                <p className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-paper/60">{body}</p>
              </Reveal>
            ) : null}
            {children ? (
              <Reveal delay={0.18}>
                <div className="mt-9 flex flex-wrap items-center gap-4">{children}</div>
              </Reveal>
            ) : null}
            {aside}
          </div>

          {image ? (
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[3/4]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="photo object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>
              <span className="absolute -left-px top-8 h-16 w-px bg-gold" />
            </div>
          ) : null}
        </div>
      </div>
      <div className="absolute inset-0 dot-grid opacity-[0.16]" />
      <span className="tricolor absolute inset-x-0 bottom-0 opacity-80" />
    </section>
  )
}
