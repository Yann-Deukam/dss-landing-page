import type { ReactNode } from 'react'
import './globals.css'

/**
 * The document shell lives in `src/app/[locale]/layout.tsx` so the `<html lang>`
 * attribute can follow the active language. This root layout only forwards.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}
