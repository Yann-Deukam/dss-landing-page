'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

const SESSION_KEY = 'dss:entered'

/**
 * A single, short entry transition per browser session. It never wraps route
 * changes, so navigation stays instant.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true)
  const [count, setCount] = useState(0)
  const root = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let already = true
    try {
      already = sessionStorage.getItem(SESSION_KEY) === '1'
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      already = true
    }

    if (already || prefersReducedMotion()) {
      setVisible(false)
      return
    }

    const state = { value: 0 }
    const tl = gsap.timeline()
    tl.to(state, {
      value: 100,
      duration: 0.85,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(state.value)),
    })
      .to('[data-loader-rule]', { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 0)
      .to('[data-loader-word]', { yPercent: -110, opacity: 0, duration: 0.5, ease: 'power3.in' }, 0.8)
      .to('[data-loader-rule]', { scaleX: 0, transformOrigin: 'right', duration: 0.4, ease: 'power2.in' }, 0.8)
      .to(root.current, {
        yPercent: -100,
        duration: 0.75,
        ease: 'expo.inOut',
        onComplete: () => setVisible(false),
      })

    return () => {
      tl.kill()
    }
  }, [])

  useLayoutEffect(() => {
    if (!visible) {
      document.body.style.removeProperty('overflow')
    } else {
      document.body.style.setProperty('overflow', 'hidden')
    }
  }, [visible])

  if (!visible) return null

  return (
    <div ref={root} className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-6 py-8 text-paper md:px-10">
      <div className="flex items-center justify-between text-[0.6rem] uppercase tracking-[0.24em] text-paper/40">
        <span>DSS · Douala</span>
        <span>Deutsch · Français · English</span>
      </div>

      <div data-loader-word className="overflow-hidden">
        <p className="text-[15vw] font-bold leading-[0.8] tracking-[-0.06em] md:text-[10vw]">
          DSS<span className="text-gold">.</span>
        </p>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="text-[0.6rem] uppercase tracking-[0.24em] text-paper/40">
            Deutsche SprachSchule
          </span>
          <span className="font-mono text-[0.7rem] tabular-nums text-paper/60">{String(count).padStart(3, '0')}</span>
        </div>
        <span
          data-loader-rule
          className="mt-3 block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-paper/30 via-gold to-red"
        />
      </div>
    </div>
  )
}
