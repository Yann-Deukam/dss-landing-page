'use client'

import { type ElementType, type ReactNode, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  y?: number
  /** Stagger direct children instead of the wrapper. */
  stagger?: number
  start?: string
  id?: string
}

/**
 * A quiet, once-only entrance. No bounce, no rotation — just weight settling.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  y = 26,
  stagger,
  start = 'top 90%',
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) return

    const targets = stagger ? Array.from(el.children) : [el]
    const ctx = gsap.context(() => {
      gsap.set(targets, { y, opacity: 0 })
      gsap.to(targets, {
        y: 0,
        opacity: 1,
        duration: 1.05,
        ease: 'power3.out',
        stagger: stagger ?? 0,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      })
    }, el)

    return () => ctx.revert()
  }, [delay, stagger, start, y])

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  )
}
