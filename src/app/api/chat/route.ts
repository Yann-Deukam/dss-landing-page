import { NextResponse } from 'next/server'
import { getDictionary, isLocale, type Locale } from '@/i18n/config'
import { buildIndex } from '@/lib/chat/knowledge'
import { search } from '@/lib/chat/retrieve'

type Body = { locale?: string; message?: string }

// A tiny in-memory limiter keeps casual abuse off the endpoint without a store.
const hits = new Map<string, { count: number; reset: number }>()

function limited(ip: string): boolean {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 })
    return false
  }
  entry.count += 1
  return entry.count > 24
}

export async function POST(request: Request) {
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'local'
  if (limited(ip)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
  }

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const locale: Locale = isLocale(body.locale) ? body.locale : 'de'

  if (message.length < 2 || message.length > 500) {
    return NextResponse.json({ error: 'invalid_message' }, { status: 400 })
  }

  let matches = search(buildIndex(locale), message)

  // A visitor may type English while browsing the German site. If the chosen
  // language has nothing solid, try the others before giving up.
  if (!matches.length || matches[0].score < 5) {
    for (const other of ['de', 'en', 'fr'] as const) {
      if (other === locale) continue
      const alternative = search(buildIndex(other), message)
      if (alternative.length && (!matches.length || alternative[0].score > matches[0].score)) {
        matches = alternative
      }
    }
  }

  const dict = getDictionary(locale)

  // Below this, the passage is adjacent at best — say so instead of guessing.
  if (matches.length === 0 || matches[0].score < 2.4) {
    return NextResponse.json({
      answer: dict.common.chatFallback,
      sources: matches.slice(0, 1).map((match) => ({ label: match.chunk.label, href: match.chunk.href })),
      matched: false,
    })
  }

  const threshold = matches[0].score * 0.6
  const sources = matches
    .filter((match) => match.score >= threshold)
    .filter((match, index, all) => all.findIndex((other) => other.chunk.href === match.chunk.href) === index)
    .slice(0, 2)
    .map((match) => ({ label: match.chunk.label, href: match.chunk.href }))

  return NextResponse.json({
    answer: matches[0].chunk.text,
    sources,
    matched: true,
  })
}

export async function GET() {
  return NextResponse.json({ ok: true })
}
