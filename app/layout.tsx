import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../styles/globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Memento — Your Personal Memory System',
  description: 'A premium journaling app that grows with you. Track memories, discover patterns, understand yourself.',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-slate-900 text-text-primary dark:text-white`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
