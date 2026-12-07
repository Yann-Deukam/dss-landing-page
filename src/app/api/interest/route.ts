import { NextResponse } from 'next/server'

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

export async function POST(request: Request) {
  let body: { email?: unknown }
  try {
    body = (await request.json()) as { email?: unknown }
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : ''
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: 'invalid_email' }, { status: 422 })
  }

  // Storage for the DSS Car waiting list is not connected yet.
  if (process.env.NODE_ENV !== 'production') {
    console.info('[cars] interest registered')
  }

  return NextResponse.json({ ok: true })
}
