import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const DEFAULT_CMS_URL = 'http://localhost:3001'
const cmsUrl = new URL(process.env.CMS_PUBLIC_URL ?? DEFAULT_CMS_URL)

/** Alamat jaringan lokal yang boleh membuka server dev (HP, laptop lain). Tanpa ini JS dev diblokir dan animasi mati. */
const DEV_ALLOWED_ORIGINS = ['192.168.*.*', '10.*.*.*', '172.16.*.*', '*.local']

/** Alamat CMS yang dipakai server landing untuk mengambil file media. */
const CMS_SERVER_ORIGIN = new URL(process.env.MEDIA_PROXY_ORIGIN ?? process.env.CMS_URL ?? DEFAULT_CMS_URL).origin

// Halaman hanya boleh dibingkai oleh CMS (live preview).
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  {
    key: 'Content-Security-Policy',
    value: `frame-ancestors 'self' ${cmsUrl.origin}; base-uri 'self'; object-src 'none'; form-action 'self'`,
  },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }]
    : []),
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  allowedDevOrigins: DEV_ALLOWED_ORIGINS,
  async rewrites() {
    return [{ source: '/api/media/file/:path*', destination: `${CMS_SERVER_ORIGIN}/api/media/file/:path*` }]
  },
  images: {
    qualities: [100],
    remotePatterns: [
      // File media di produksi disimpan di Vercel Blob.
      { hostname: '*.public.blob.vercel-storage.com', protocol: 'https' },
      {
        hostname: cmsUrl.hostname,
        port: cmsUrl.port,
        protocol: cmsUrl.protocol.replace(':', '') as 'http' | 'https',
      },
    ],
  },
  reactStrictMode: true,
  devIndicators: false,
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default nextConfig
