import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'UniCampus | Multi-Role Hub & Developer Portfolio',
  description: 'Unified ecosystem platform for Vaishnavi Dhavan’s digital developer profile, student portfolios, active recruitment drives, and academic collaboration.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="en" 
      className={`dark bg-zinc-950 ${geistSans.variable} ${geistMono.variable}`} 
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning 
    >
      <body className="font-sans antialiased bg-zinc-950 text-zinc-50 min-h-screen selection:bg-zinc-800 selection:text-zinc-100">
        {children}
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}