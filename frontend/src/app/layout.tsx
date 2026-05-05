import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Inter, Lobster, Nunito } from 'next/font/google'
import { Providers } from './providers'
import { siteConfig } from '@/config/site'
import { env } from '@/config/env'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
})

const lobster = Lobster({
  variable: '--font-lobster',
  subsets: ['latin'],
  weight: '400',
})

// Site-wide SEO defaults. Individual pages (e.g. PDP) override title/description/og.
export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: env.NEXT_PUBLIC_SITE_URL,
    siteName: siteConfig.name,
    type: 'website',
  },
}

// Mobile-first responsive defaults
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${lobster.variable} ${nunito.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
