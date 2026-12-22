import type { Metadata } from 'next'
import { CheckCircle2, Layers, MessageCircle, ShieldCheck } from 'lucide-react'
import { DemoForm } from '@/components/demo-form'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Minta Demo — Sigi ATS, Sigi HR, Sigi Mobile & Sigi Suite',
  description:
    'Jadwalkan sesi demo 20 menit bersama tim SigiHR untuk mengenal Sigi ATS, Sigi HR, Sigi Mobile, maupun paket Sigi Suite sesuai kebutuhan perusahaan Anda.',
  alternates: { canonical: '/demo' },
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>
}) {
  const params = await searchParams
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo untuk produk Sigi (Sigi ATS, Sigi HR, Sigi Mobile, atau Sigi Suite).',
  )

  return (
    <div className="bg-gradient-to-b from-tint-sky via-paper to-paper py-12 lg:py-16">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:order-2 lg:col-span-7">
          <DemoForm initialInterest={params.interest} />
        </div>

        <div className="lg:order-1 lg:col-span-5">
          <span className="inline-block rounded-full bg-tint-sky px-3 py-1 text-xs font-semibold text-accent-deep">
            Minta Demo
          </span>
          <h1 className="t-head mt-4 text-ink">
            Lihat Langsung Cara Kerja Ekosistem SigiHR
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            Pilih satu produk untuk mulai atau langsung lihat keseluruhan alur{' '}
            <strong>Sigi ATS</strong>, <strong>Sigi HR</strong>, dan <strong>Sigi Mobile</strong> dalam satu sesi
            demo ringkas bersama tim kami.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <span>Sesi demo 20 menit disesuaikan dengan kebutuhan rekrutmen &amp; HR Anda.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-accent-deep" />
              <span>Bisa fokus ke Sigi ATS, Sigi HR + Sigi Mobile, atau langsung Sigi Suite.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <span>Konsultasi awal, panduan setup &amp; estimasi diskon volume gratis.</span>
            </li>
          </ul>

          <div className="mt-8 rounded-2xl border border-ok/30 bg-tint-cyan/70 p-5">
            <p className="text-sm font-bold text-ink">Lebih cepat lewat WhatsApp?</p>
            <p className="mt-1 text-xs text-ink-soft">Hubungi tim kami langsung untuk memilih jadwal demo.</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-ok px-5 text-sm font-semibold text-paper hover:bg-accent-deep"
            >
              <MessageCircle className="h-4 w-4" />
              Chat {siteConfig.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
