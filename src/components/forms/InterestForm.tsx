'use client'

import { useState } from 'react'
import type { Dictionary } from '@/i18n/en'
import { ArrowRight, Check } from '@/components/ui/icons'

export function InterestForm({ copy }: { copy: Dictionary['cars']['interest'] }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('/api/interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) throw new Error('failed')
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="flex items-center gap-3 border border-gold/40 px-5 py-4 text-[0.9rem] text-paper">
        <Check className="h-4 w-4 text-gold" />
        {copy.success}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="flex items-center gap-0 border-b border-paper/25 pb-2 focus-within:border-gold">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.placeholder}
          aria-label={copy.placeholder}
          className="w-full bg-transparent py-2 text-[0.95rem] text-paper outline-none placeholder:text-paper/30"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="flex items-center gap-2 whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold disabled:opacity-40"
        >
          {copy.cta}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-3 text-[0.68rem] text-paper/35">{copy.privacy}</p>
      {status === 'error' ? <p className="mt-2 text-[0.7rem] text-red">…</p> : null}
    </form>
  )
}
