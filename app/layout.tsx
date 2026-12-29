import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Senior Care RO – Îngrijire la domiciliu',
  description: 'Găsește îngrijitori verificați pentru părinți și bunici în România.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
