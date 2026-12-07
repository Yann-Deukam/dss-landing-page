import { NextResponse } from 'next/server'

type Body = Record<string, unknown>

const asString = (value: unknown, max = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

/**
 * No database is connected yet. The route validates the enquiry and returns a
 * reference; wire `deliver()` to an email provider or a table when you are ready.
 */
async function deliver(payload: Record<string, string>) {
  // Intentionally a single seam. Replace with your provider call.
  if (process.env.NODE_ENV !== 'production') {
    console.info('[contact] enquiry received', {
      name: payload.name,
      email: payload.email,
      interest: payload.interest,
      messageLength: payload.message.length,
    })
  }
}

export async function POST(request: Request) {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  const payload = {
    name: `${asString(body.firstName, 80)} ${asString(body.lastName, 80)}`.trim(),
    email: asString(body.email, 160),
    phone: asString(body.phone, 60),
    interest: asString(body.interest, 120),
    message: asString(body.message, 3000),
  }

  const errors: Record<string, string> = {}
  if (payload.name.length < 2) errors.name = 'required'
  if (!EMAIL.test(payload.email)) errors.email = 'invalid'
  if (payload.message.length < 10) errors.message = 'short'
  if (body.consent !== true) errors.consent = 'required'

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 })
  }

  await deliver(payload)

  return NextResponse.json({
    ok: true,
    ref: `DSS-${Date.now().toString(36).toUpperCase().slice(-6)}`,
  })
}
