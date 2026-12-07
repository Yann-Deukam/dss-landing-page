'use client'

import { useState } from 'react'
import type { Dictionary } from '@/i18n/en'
import { Check } from '@/components/ui/icons'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm({ copy }: { copy: Dictionary['contact']['form'] }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)

    const payload = {
      firstName: String(data.get('firstName') || ''),
      lastName: String(data.get('lastName') || ''),
      email: String(data.get('email') || ''),
      phone: String(data.get('phone') || ''),
      interest: String(data.get('interest') || ''),
      message: String(data.get('message') || ''),
      consent: data.get('consent') === 'on',
    }

    setStatus('sending')
    setErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (response.status === 422) {
        const result = (await response.json()) as { errors?: Record<string, string> }
        setErrors(result.errors ?? {})
        setStatus('idle')
        return
      }

      if (!response.ok) throw new Error('failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex items-start gap-4 border border-ink/15 bg-paper p-8">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red text-paper">
          <Check className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[1rem] font-medium">{copy.submit}</p>
          <p className="mt-2 text-[0.9rem] text-ink/60">DSS · Douala</p>
        </div>
      </div>
    )
  }

  const fieldError = (key: string) =>
    errors[key] ? <span className="mt-1 block text-[0.7rem] text-red">{errors[key]}</span> : null

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" noValidate>
      <div>
        <label className="field-label" htmlFor="firstName">
          {copy.firstName}
        </label>
        <input id="firstName" name="firstName" required className="field" autoComplete="given-name" />
        {fieldError('name')}
      </div>
      <div>
        <label className="field-label" htmlFor="lastName">
          {copy.lastName}
        </label>
        <input id="lastName" name="lastName" className="field" autoComplete="family-name" />
      </div>
      <div>
        <label className="field-label" htmlFor="email">
          {copy.email}
        </label>
        <input id="email" name="email" type="email" required className="field" autoComplete="email" />
        {fieldError('email')}
      </div>
      <div>
        <label className="field-label" htmlFor="phone">
          {copy.phone}
        </label>
        <input id="phone" name="phone" type="tel" className="field" autoComplete="tel" />
      </div>
      <div className="sm:col-span-2">
        <label className="field-label" htmlFor="interest">
          {copy.interest}
        </label>
        <select id="interest" name="interest" className="field cursor-pointer bg-transparent">
          {copy.interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="field-label" htmlFor="message">
          {copy.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder={copy.messagePlaceholder}
          className="field resize-none"
        />
        {fieldError('message')}
      </div>

      <label className="flex items-start gap-3 text-[0.78rem] leading-relaxed text-ink/60 sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 h-3.5 w-3.5 accent-[#c1121f]" />
        {copy.consent}
      </label>
      {fieldError('consent')}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn" disabled={status === 'sending'}>
          <span>{status === 'sending' ? '…' : copy.submit}</span>
        </button>
        {status === 'error' ? (
          <p className="text-[0.78rem] text-red">
            {copy.submit === 'Nachricht senden' ? 'Das hat nicht geklappt. Bitte per E-Mail schreiben.' : 'Please try again or email us directly.'}
          </p>
        ) : null}
      </div>
    </form>
  )
}
