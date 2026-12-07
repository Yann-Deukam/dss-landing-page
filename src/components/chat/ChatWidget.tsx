'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'
import { ArrowRight, Chat, Close, Spark } from '@/components/ui/icons'

type Labels = {
  title: string
  intro: string
  placeholder: string
  send: string
  thinking: string
  sources: string
  fallback: string
  disclaimer: string
  suggestions: string[]
}

type Source = { label: string; href: string }
type Message = { role: 'user' | 'assistant'; content: string; sources?: Source[] }

export function ChatWidget({ locale, labels }: { locale: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const inputRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const panelId = useId()

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 240)
      return () => window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, busy])

  async function ask(question: string) {
    const text = question.trim()
    if (!text || busy) return
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: text }])
    setBusy(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, message: text }),
      })
      if (!response.ok) throw new Error('request failed')
      const data = (await response.json()) as { answer: string; sources: Source[] }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer, sources: data.sources }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: labels.fallback }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-controls={panelId}
        aria-expanded={open}
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-ink px-4 py-3 text-paper shadow-[0_18px_40px_-18px_rgba(11,11,12,0.8)] transition-all duration-500 hover:bg-red sm:px-5 ${
          open ? 'pointer-events-none translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gold text-ink">
          <Chat className="h-4 w-4" />
        </span>
        <span className="hidden text-[0.72rem] font-semibold uppercase tracking-[0.12em] sm:block">
          {labels.title}
        </span>
        <span className="sr-only sm:hidden">{labels.title}</span>
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-modal="false"
        aria-label={labels.title}
        className={`fixed bottom-4 right-4 z-50 flex w-[min(24.5rem,calc(100vw-2rem))] origin-bottom-right flex-col border border-paper/12 bg-ink text-paper shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          open ? 'pointer-events-auto translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-6 scale-[0.98] opacity-0'
        }`}
        style={{ height: 'min(32rem, calc(100dvh - 2rem))' }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-paper/12 px-5 pb-4 pt-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em]">{labels.title}</p>
            </div>
            <p className="mt-2 max-w-[17rem] text-[0.74rem] leading-snug text-paper/45">{labels.disclaimer}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper/40 hover:text-paper"
            aria-label={labels.title}
          >
            <Close className="h-4 w-4" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite">
          {messages.length === 0 ? (
            <div>
              <p className="text-[0.86rem] leading-relaxed text-paper/60">{labels.intro}</p>
              <div className="mt-5 space-y-2">
                {labels.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => ask(suggestion)}
                    className="group flex w-full items-center justify-between gap-3 border border-paper/12 px-3.5 py-2.5 text-left text-[0.78rem] text-paper/70 transition-colors hover:border-gold/50 hover:text-paper"
                  >
                    {suggestion}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    message.role === 'user'
                      ? 'max-w-[85%] bg-gold px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-ink'
                      : 'max-w-[92%] border-l border-gold/40 pl-3.5 text-[0.82rem] leading-relaxed text-paper/80'
                  }
                >
                  <p>{message.content}</p>
                  {message.sources && message.sources.length > 0 ? (
                    <div className="mt-3">
                      <p className="text-[0.58rem] uppercase tracking-[0.18em] text-paper/35">{labels.sources}</p>
                      <ul className="mt-1.5 space-y-1">
                        {message.sources.map((source) => (
                          <li key={source.href}>
                            <Link
                              href={source.href}
                              className="inline-flex items-center gap-1 text-[0.74rem] text-gold transition-opacity hover:opacity-75"
                            >
                              <ArrowRight className="h-3 w-3" />
                              {source.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          )}

          {busy ? (
            <div className="flex items-center gap-2 pl-1 text-[0.74rem] text-paper/40">
              <Spark className="h-3.5 w-3.5 animate-pulse text-gold" />
              {labels.thinking}
            </div>
          ) : null}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            void ask(input)
          }}
          className="border-t border-paper/12 p-3"
        >
          <div className="flex items-center gap-2 border border-paper/15 px-3 py-2 focus-within:border-gold/60">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={labels.placeholder}
              maxLength={500}
              aria-label={labels.placeholder}
              className="w-full bg-transparent text-[0.84rem] text-paper outline-none placeholder:text-paper/30"
            />
            <button
              type="submit"
              disabled={busy || input.trim().length < 2}
              aria-label={labels.send}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-opacity disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
