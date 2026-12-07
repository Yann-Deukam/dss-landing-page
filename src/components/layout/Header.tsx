'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import type { Locale } from '@/i18n/config'
import { localePath } from '@/i18n/config'
import { LocaleSwitcher } from './LocaleSwitcher'
import { ArrowRight, Close, Menu } from '@/components/ui/icons'

type NavChild = { label: string; path: string; description?: string }
type NavItem = { label: string; path: string; children?: NavChild[] }

type HeaderProps = {
  locale: Locale
  nav: NavItem[]
  labels: {
    menu: string
    close: string
    language: string
    cta: string
    cars: string
  }
}

export function Header({ locale, nav, labels }: HeaderProps) {
  const pathname = usePathname() || '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const overlay = useRef<HTMLDivElement | null>(null)
  const bars = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 32))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.dataset.locking = open ? 'true' : 'false'
    return () => {
      document.body.dataset.locking = 'false'
    }
  }, [open])

  useLayoutEffect(() => {
    if (!open || !overlay.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'expo.inOut' },
      )
      gsap.fromTo(
        overlay.current!.querySelectorAll('[data-menu-item]'),
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.055, delay: 0.18 },
      )
    })
    return () => ctx.revert()
  }, [open])

  const isActive = (href: string) =>
    href === localePath(locale, '/') ? pathname === href : pathname.startsWith(href)

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ${
          solid ? 'border-b bg-paper/92 text-ink backdrop-blur-md hairline' : 'border-b border-transparent text-paper'
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Link
            href={localePath(locale, '/')}
            className="group flex items-baseline gap-2.5"
            aria-label="DSS Deutsche SprachSchule"
          >
            <span className="text-[1.55rem] font-bold leading-none tracking-[-0.06em]">DSS</span>
            <span className="hidden text-[0.58rem] font-medium uppercase leading-[1.3] tracking-[0.2em] opacity-55 sm:block">
              Deutsche
              <br />
              SprachSchule
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active = isActive(item.path)
              if (!item.children) {
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`text-[0.78rem] font-medium tracking-[0.02em] transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        className={`absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-500 ${
                          active ? 'w-full' : 'w-0'
                        }`}
                      />
                    </span>
                  </Link>
                )
              }
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={`flex items-center gap-1.5 text-[0.78rem] font-medium transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                    <span className={`block h-1 w-1 rounded-full bg-gold transition-opacity ${servicesOpen ? 'opacity-100' : 'opacity-0'}`} />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full w-[19rem] -translate-x-1/2 pt-4 transition-all duration-300 ${
                      servicesOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                    }`}
                  >
                    <div className="border bg-paper p-2 text-ink shadow-[0_24px_60px_-30px_rgba(11,11,12,0.5)] hairline">
                      {item.children.map((child, index) => (
                        <Link
                          key={child.path}
                          href={child.path}
                          className="group flex items-center justify-between gap-3 px-4 py-3 text-[0.82rem] transition-colors duration-300 hover:bg-ink hover:text-paper"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="text-[0.6rem] font-medium tracking-[0.1em] text-gold">
                              0{index + 1}
                            </span>
                            {child.label}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <LocaleSwitcher current={locale} label={labels.language} tone="dark" className="hidden sm:flex" />
            <Link
              href={localePath(locale, '/cars')}
              className="hidden items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] xl:flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              {labels.cars}
            </Link>
            <Link
              href={localePath(locale, '/contact')}
              className={`hidden items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 md:flex ${
                solid ? 'text-ink hover:text-red' : 'text-paper hover:text-gold'
              }`}
            >
              {labels.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? labels.close : labels.menu}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span ref={bars} className="relative block h-5 w-5">
                {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={overlay}
          className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pb-10 pt-24 text-paper lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-1 flex-col justify-center gap-1">
            {nav.map((item, index) => (
              <div key={item.path} data-menu-item className="border-b border-paper/10 py-1">
                <Link
                  href={item.path}
                  className="flex items-baseline gap-4 py-3 text-[2rem] font-medium leading-none tracking-[-0.04em]"
                >
                  <span className="text-[0.6rem] text-gold">0{index + 1}</span>
                  {item.label}
                </Link>
                {item.children ? (
                  <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1 pl-7">
                    {item.children.map((child) => (
                      <Link key={child.path} href={child.path} className="text-[0.85rem] text-paper/55">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div data-menu-item className="mt-4">
              <Link href={localePath(locale, '/cars')} className="flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.18em] text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {labels.cars}
              </Link>
            </div>
          </div>

          <div data-menu-item className="mt-8 flex items-center justify-between">
            <LocaleSwitcher current={locale} label={labels.language} tone="light" />
            <Link href={localePath(locale, '/contact')} className="btn btn--gold">
              <span>{labels.cta}</span>
            </Link>
          </div>
        </div>
      ) : null}
    </>
  )
}
