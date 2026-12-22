import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { JsonLd } from '@/components/json-ld'
import { RevealObserver } from '@/components/reveal-observer'
import { ScrollProgressBar } from '@/components/scroll-progress'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const MARK_SCRIPT_READY = "document.documentElement.classList.add('js')"

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'SigiHR',
    'AI Resume Screening Indonesia',
    'ATS Indonesia',
    'Background Check UU PDP',
    'Analisis Sentimen Kandidat',
    'HRIS Indonesia',
    'Aplikasi Absensi Wajah',
    'Anti Fake GPS',
    'Software HR Startup',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/sigi-mark.png', type: 'image/png' },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#eef8ff',
  width: 'device-width',
  initialScale: 1,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: `+${siteConfig.whatsappDigits}`,
  areaServed: 'ID',
  description: siteConfig.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MARK_SCRIPT_READY }} />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased" suppressHydrationWarning>
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Lewati ke konten utama
        </a>
        <JsonLd data={organizationSchema} />
        <ScrollProgressBar />
        <Navbar />
        <main id="konten-utama">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  )
}
