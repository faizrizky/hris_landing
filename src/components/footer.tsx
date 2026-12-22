import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo dan mengetahui lebih lanjut tentang Pilot Gratis 10–20 CV.',
  )

  return (
    <footer className="bg-night text-paper/80">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/">
              <BrandLogo name={siteConfig.name} tone="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Platform Rekrutmen AI, Background Check UU PDP, Core HRIS, dan Aplikasi Mobile untuk perusahaan
              Indonesia.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-paper">Produk</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/rekrutmen" className="hover:text-paper">
                  Sigi ATS
                </Link>
              </li>
              <li>
                <Link href="/hris" className="hover:text-paper">
                  Sigi HR
                </Link>
              </li>
              <li>
                <Link href="/mobile-app" className="hover:text-paper">
                  Sigi Mobile
                </Link>
              </li>
              <li>
                <Link href="/harga" className="hover:text-paper">
                  Harga
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-paper">Perusahaan</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tools" className="hover:text-paper">
                  Tools Gratis
                </Link>
              </li>
              <li>
                <Link href="/demo?interest=suite-enterprise" className="hover:text-paper">
                  Minta demo
                </Link>
              </li>
              <li>
                <Link href="/privasi" className="hover:text-paper">
                  Privasi (UU PDP)
                </Link>
              </li>
              <li>
                <Link href="/syarat-ketentuan" className="hover:text-paper">
                  Syarat dan ketentuan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-paper">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-paper"
                >
                  <MessageCircle className="h-4 w-4 text-accent-teal" />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-paper"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-xs text-paper/55">{siteConfig.city}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalEntity}.</p>
          <p>{siteConfig.responseSla} · Selaras UU PDP No. 27 Tahun 2022</p>
        </div>
      </div>
    </footer>
  )
}
