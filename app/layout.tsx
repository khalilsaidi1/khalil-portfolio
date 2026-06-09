import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Khalil Saidi — Software Engineering Student',
  description:
    'Portfolio of Khalil Saidi, Software Engineering student at ESPRIT. Building modern web applications, desktop software, and innovative digital experiences.',
  generator: 'v0.app',
  openGraph: {
    title: 'Khalil Saidi — Software Engineering Student',
    description:
      'Building modern web applications, desktop software, and innovative digital experiences.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#0c0e16',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
