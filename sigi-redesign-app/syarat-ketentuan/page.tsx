import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan — Sigi ATS, Sigi HR & Sigi Mobile',
  description:
    'Ketentuan penggunaan seluruh ekosistem SigiHR (Sigi ATS, Sigi HR, dan Sigi Mobile), masa demo/uji coba, kalkulator HR gratis, dan tanggung jawab pengguna.',
  alternates: { canonical: '/syarat-ketentuan' },
}

export default function SyaratKetentuanPage() {
  return (
    <div className="bg-gradient-to-b from-tint-sky/70 via-paper to-paper py-14 lg:py-20">
      <div className="container-page max-w-3xl space-y-8 text-sm leading-relaxed text-ink-soft">
        <div>
          <span className="inline-block rounded-full bg-tint-sky px-3 py-1 text-xs font-semibold text-accent-deep">
            Ketentuan Layanan
          </span>
          <h1 className="t-head mt-4 text-ink">Syarat &amp; Ketentuan {siteConfig.name}</h1>
          <p className="mt-3 text-base text-ink-soft">
            Ketentuan ini mengatur penggunaan situs, kalkulator HR gratis, serta seluruh layanan ekosistem{' '}
            <strong>{siteConfig.name}</strong> yang mencakup <strong>Sigi ATS</strong>, <strong>Sigi HR</strong>, dan{' '}
            <strong>Sigi Mobile</strong>.
          </p>
        </div>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">1. Cakupan Layanan &amp; Masa Uji Coba</h2>
          <p>
            Pengguna dapat mencoba ekosistem <strong>Sigi ATS</strong>, <strong>Sigi HR</strong>, dan{' '}
            <strong>Sigi Mobile</strong> secara terpisah maupun dalam paket <strong>Sigi Suite</strong> sesuai jadwal
            demo dan ketentuan uji coba yang disepakati bersama tim {siteConfig.name}.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">2. Kewenangan &amp; Legalitas Data</h2>
          <p>
            Perusahaan pengguna bertanggung jawab memastikan bahwa setiap dokumen CV kandidat, data karyawan, maupun
            permintaan Background Check diunggah dan diproses atas dasar kewenangan serta persetujuan yang sah sesuai
            peraturan perundang-undangan yang berlaku di Indonesia.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">3. Keputusan Rekrutmen &amp; Operasional HR</h2>
          <p>
            Skor resume, penanda risiko, hasil Background Check di <strong>Sigi ATS</strong>, serta ringkasan
            kehadiran/penggajian di <strong>Sigi HR</strong> dan <strong>Sigi Mobile</strong> berfungsi sebagai alat
            bantu keputusan. Keputusan akhir ketenagakerjaan sepenuhnya menjadi tanggung jawab manajemen perusahaan
            pengguna.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">4. Kalkulator HR Gratis</h2>
          <p>
            Seluruh kalkulator pada halaman <code>/tools</code> disediakan sebagai estimasi awal berbasis rumus umum
            dan acuan regulasi ketenagakerjaan Indonesia, bukan sebagai nasihat hukum atau pajak resmi.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">5. Langganan, Diskon Volume &amp; Perubahan Ketentuan</h2>
          <p>
            Tarif berlangganan, kuota CV, ketentuan diskon volume di atas 100 karyawan, dan syarat pembayaran diatur
            secara rinci dalam penawaran resmi (<em>Order Form</em> / perjanjian kerja sama) saat perusahaan beralih ke
            paket berbayar.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">6. Kontak Resmi</h2>
          <p>
            Pertanyaan mengenai syarat dan ketentuan ini dapat dikirim melalui{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-accent-deep underline">
              {siteConfig.email}
            </a>{' '}
            atau WhatsApp <strong>{siteConfig.whatsappDisplay}</strong>.
          </p>
        </section>

        <div className="rounded-3xl bg-ink p-6 text-paper sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold">Siap mencoba seluruh ekosistem SigiHR?</p>
            <p className="mt-1 text-xs text-paper/75">Jadwalkan demo 20 menit untuk Sigi ATS, Sigi HR &amp; Sigi Mobile.</p>
          </div>
          <Link href="/demo?interest=suite-enterprise" className="btn-on-dark mt-4 shrink-0 sm:mt-0">
            Minta Demo Ekosistem
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
