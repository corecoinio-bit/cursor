import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'PyLearn - Learn Python playfully',
  description: 'From zero to expert with interactive coding, games, and AI tutor',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  )
}