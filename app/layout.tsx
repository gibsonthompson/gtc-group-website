import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import LayoutWrapper from '@/components/LayoutWrapper'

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
  metadataBase: new URL('https://www.globaltransportconsultinggroup.com'),
  title: 'The GTC Group | Carrier Advisory for Established Fleets',
  description:
    'The GTC Group renegotiates lane rates, lowers insurance, fuel and maintenance costs through pooled purchasing, and builds direct shipper contracts for established trucking fleets.',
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
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  )
}
