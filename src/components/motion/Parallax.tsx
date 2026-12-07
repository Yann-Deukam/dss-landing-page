'use client'

import { type ReactNode, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

type ParallaxProps = {
  children: ReactNode
  /** Positive moves the layer up as you scroll. 0.12–0.25 is plenty. */
  speed?: number
  /** Extra scale so edges never expose the gap. */
  scale?: number
  className?: string
}

export function Parallax({ children, speed = 0.12, scale = 1.08, className }: ParallaxProps) {
  const frame = useRef<HTMLDivElement | null>(null)
  const layer = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!frame.current || !layer.current) return
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer.current,
        { yPercent: -speed * 50, scale },
        {
          yPercent: speed * 50,
          scale,
          ease: 'none',
          scrollTrigger: {
            trigger: frame.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, frame)

    return () => ctx.revert()
  }, [scale, speed])

  return (
    <div ref={frame} className={className} style={{ overflow: 'hidden' }}>
      <div ref={layer} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  )
}
