'use client'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#0b0b0c',
          color: '#f7f4ee',
          fontFamily: 'system-ui, sans-serif',
          padding: '2rem',
        }}
      >
        <div style={{ maxWidth: '28rem' }}>
          <p style={{ color: '#e3b04b', letterSpacing: '0.24em', fontSize: '0.65rem', textTransform: 'uppercase' }}>
            DSS
          </p>
          <h1 style={{ fontSize: '2rem', lineHeight: 1.05, margin: '1rem 0 0', letterSpacing: '-0.03em' }}>
            The site could not start.
          </h1>
          <p style={{ color: 'rgba(247,244,238,0.6)', lineHeight: 1.6 }}>
            An unexpected error prevented this page from rendering.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '1.5rem',
              padding: '0.9rem 1.5rem',
              borderRadius: '999px',
              border: '1px solid rgba(247,244,238,0.3)',
              background: 'transparent',
              color: 'inherit',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
