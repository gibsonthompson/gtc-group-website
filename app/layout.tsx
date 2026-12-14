import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import LayoutWrapper from '@/components/LayoutWrapper'
import JsonLd from '@/components/JsonLd'
import { SITE, organizationSchema, websiteSchema } from '@/lib/site'

// Matched to the logo: Garamond-style wordmark over a light geometric sans.
// Self-hosted from app/fonts so builds never depend on downloading from Google.
const garamond = localFont({
  src: [
    { path: './fonts/eb-garamond-latin-wght-normal.woff2', weight: '400 800', style: 'normal' },
    { path: './fonts/eb-garamond-latin-wght-italic.woff2', weight: '400 800', style: 'italic' },
  ],
  variable: '--font-garamond',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
})

const jost = localFont({
  src: [{ path: './fonts/jost-latin-wght-normal.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-jost',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Logistics Consulting for Trucking Fleets | The GTC Group, Gainesville, GA',
  description:
    'The GTC Group is a logistics consulting firm in Gainesville, Georgia. We renegotiate freight lane rates, cut insurance, fuel and maintenance costs, and win direct shipper contracts for trucking fleets on U.S. and international routes.',
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_US',
    url: SITE.url,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  category: 'business',
  icons: {
    icon: '/logo.png',
    apple: '/icons/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'GTC Admin',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#0B1628',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${garamond.variable} ${jost.variable}`}>
      <body className="font-body">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  )
}
