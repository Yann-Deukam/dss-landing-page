'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Registered once per browser session. Guarded so the module stays SSR-safe.
let registered = false
if (typeof window !== 'undefined' && !registered) {
  gsap.registerPlugin(ScrollTrigger)
  registered = true
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger }
