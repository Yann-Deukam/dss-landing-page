'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/en'
import { ArrowDown, ArrowRight } from '@/components/ui/icons'

type HeroProps = {
  locale: Locale
  slides: Dictionary['home']['hero']['slides']
  labels: { scrollCue: string; next: string; previous: string; slide: string; of: string; statsLabel: string }
  stats: Dictionary['home']['stats']
}

const DURATION = 8200

export function Hero({ locale, slides, labels, stats }: HeroProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const copyRef = useRef<HTMLDivElement | null>(null)
  const touchStart = useRef<number | null>(null)

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  )

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => go(index + 1), DURATION)
    return () => window.clearTimeout(timer)
  }, [index, paused, go])

  useLayoutEffect(() => {
    if (!copyRef.current || prefersReducedMotion()) return
    const items = copyRef.current.querySelectorAll('[data-hero-line]')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, ease: 'power4.out', stagger: 0.075 },
      )
    }, copyRef)
    return () => ctx.revert()
  }, [index])

  const slide = slides[index]
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-paper"
      aria-roledescription="carousel"
      aria-label={labels.slide}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current
        if (Math.abs(delta) > 48) go(index + (delta < 0 ? 1 : -1))
        touchStart.current = null
      }}
    >
      {/* media */}
      <div className="absolute inset-0 -z-10">
        {slides.map((item, i) => (
          <div
            key={item.image}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              quality={82}
              className={`photo object-cover transition-transform duration-[9000ms] ease-out ${
                i === index ? 'scale-100' : 'scale-[1.06]'
              }`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/50" />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay dot-grid" />
      </div>

      <div className="shell relative w-full pb-10 pt-32 md:pb-12 md:pt-40">
        <div ref={copyRef} className="max-w-3xl">
          <div data-hero-line className="flex flex-wrap items-center gap-3">
            {/* <span className="h-px w-8 bg-gold" /> */}
            {/* <p className="text-[0.66rem] font-medium uppercase tracking-[0.24em] text-paper/70">{slide.kicker}</p> */}
          </div>

          <h1 className="display mt-6">
            <span data-hero-line className="block">
              {slide.title}
            </span>
            <span data-hero-line className="block">
              <em className="italic-accent text-gold">{slide.accent}</em>
            </span>
          </h1>

          <p data-hero-line className="mt-7 max-w-lg text-[1rem] leading-relaxed text-paper/65 md:text-[1.06rem]">
            {slide.body}
          </p>

          <div data-hero-line className="mt-9 flex flex-wrap items-center gap-4 md:gap-6">
            <Link href={localePath(locale, slide.href)} className="btn btn--light">
              <span>
                {slide.cta}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href={localePath(locale, '/stories')}
              className="group flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-paper/70 transition-colors hover:text-paper"
            >
              {locale === 'de' ? 'Erfolgsgeschichten' : locale === 'fr' ? 'Témoignages' : 'Success stories'}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* controls */}
        <div className="mt-14 flex items-center justify-between gap-6 border-t border-paper/15 pt-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {slides.map((item, i) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${labels.slide} ${i + 1} ${labels.of} ${slides.length}`}
                  aria-current={i === index}
                  className="group relative h-6 py-2"
                >
                  <span
                    className={`block h-px transition-all duration-700 ${
                      i === index ? 'w-12 bg-gold' : 'w-6 bg-paper/30 group-hover:bg-paper/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="font-mono text-[0.66rem] tracking-[0.12em] text-paper/45">
              {pad(index + 1)} <span className="text-paper/25">/</span> {pad(slides.length)}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-4 sm:flex">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="border-l border-paper/15 pl-4">
                  <p className="text-[0.95rem] font-semibold leading-none">{stat.value}</p>
                  <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-paper/40">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label={labels.previous}
                className="flex h-9 w-9 items-center justify-center border border-paper/20 transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label={labels.next}
                className="flex h-9 w-9 items-center justify-center border border-paper/20 transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-44 right-8 hidden flex-col items-center gap-3 xl:flex">
        <span className="text-[0.56rem] uppercase tracking-[0.28em] text-paper/35 [writing-mode:vertical-rl]">
          {labels.scrollCue}
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce text-gold/70" />
      </div>
    </section>
  )
}
