import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { StoreProvider } from '@/lib/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'User dashboard | Learning Next.js',
  description: 'Admin-style dashboard with ReqRes API, Redux Toolkit, and TypeScript',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
