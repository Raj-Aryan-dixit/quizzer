import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Test Your Knowledge - Quiz App',
  description: 'Interactive quiz application to test your knowledge',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}