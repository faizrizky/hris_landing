import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi (UU PDP) — Sigi ATS, Sigi HR & Sigi Mobile',
  description:
    'Komitmen SigiHR dalam melindungi data pribadi kandidat dan karyawan di seluruh ekosistem Sigi ATS, Sigi HR, dan Sigi Mobile sesuai UU PDP No. 27 Tahun 2022.',
  alternates: { canonical: '/privasi' },
}

export default function PrivasiPage() {
  return (
    <div className="bg-gradient-to-b from-tint-sky/70 via-paper to-paper py-14 lg:py-20">
      <div className="container-page max-w-3xl space-y-8 text-sm leading-relaxed text-ink-soft">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-cyan px-3 py-1 text-xs font-semibold text-ok">
            <ShieldCheck className="h-3.5 w-3.5" />
            UU PDP No. 27 Tahun 2022
          </span>
          <h1 className="t-head mt-4 text-ink">Kebijakan Privasi Ekosistem {siteConfig.name}</h1>
          <p className="mt-3 text-base text-ink-soft">
            Dokumen ini menjelaskan bagaimana <strong>{siteConfig.legalEntity}</strong> mengelola data pribadi yang
            diproses melalui ketiga produk kami — <strong>Sigi ATS</strong>, <strong>Sigi HR</strong>, dan{' '}
            <strong>Sigi Mobile</strong> — sesuai prinsip Pelindungan Data Pribadi (UU No. 27 Tahun 2022).
          </p>
        </div>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">1. Data yang Diproses per Produk</h2>
          <ul className="space-y-2 pt-1">
            <li>
              <strong className="text-ink">Sigi ATS:</strong> dokumen CV/resume, identitas kontak pelamar, riwayat
              pendidikan &amp; pekerjaan, skor evaluasi berbasis kriteria lowongan, serta catatan persetujuan (
              <em>consent</em>) dan temuan indikatif Background Check dari sumber publik.
            </li>
            <li>
              <strong className="text-ink">Sigi HR:</strong> database profil karyawan, jadwal shift, riwayat cuti,
              lembur, dinas luar/WFH, dokumen kepegawaian digital, data penilaian kinerja, serta komponen slip gaji dan
              ringkasan PPh 21 / BPJS.
            </li>
            <li>
              <strong className="text-ink">Sigi Mobile:</strong> lokasi kerja saat check-in/check-out (validasi radius
              kantor), verifikasi kehadiran wajah secara lokal di perangkat (<strong>foto wajah tidak disimpan</strong>),
              serta riwayat pengajuan dan persetujuan.
            </li>
          </ul>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">2. Persetujuan Kandidat &amp; Verifikasi Manusia</h2>
          <p>
            Pada <strong>Sigi ATS</strong>, pemeriksaan jejak digital kandidat hanya dirancang berjalan setelah
            kandidat menyetujui tautan persetujuan resmi. Seluruh skor screening maupun temuan Background Check bersifat
            pendukung keputusan dan wajib ditinjau oleh manusia (tim HR).
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">3. Keamanan Akses &amp; Pemrosesan Lokal</h2>
          <p>
            Akses ke data kandidat dan karyawan dibatasi menggunakan <strong>hak akses berbasis peran</strong> (HR,
            atasan, dan karyawan). Pada <strong>Sigi Mobile</strong>, verifikasi wajah diproses langsung di perangkat
            pengguna dan aplikasi mendukung kunci biometrik (Face ID / sidik jari) maupun PIN.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">4. Retensi, Masa Uji Coba &amp; Penghapusan Data</h2>
          <p>
            Untuk masa demo atau uji coba ekosistem, perusahaan dapat meminta perjanjian kerahasiaan &amp; pemrosesan
            data (<strong>NDA / DPA</strong>). Jika setelah masa uji coba perusahaan memutuskan tidak berlangganan,
            seluruh dokumen uji dapat dihapus secara permanen (<em>hard delete</em>) atas permintaan tertulis.
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-line bg-paper p-6">
          <h2 className="text-lg font-bold text-ink">5. Hak Subjek Data &amp; Kontak Privasi</h2>
          <p>
            Kandidat maupun karyawan berhak mengajukan permintaan akses, perbaikan, atau penghapusan data pribadi
            melalui perusahaan pengguna sebagai pengendali data, atau menghubungi tim kami di{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-accent-deep underline">
              {siteConfig.email}
            </a>{' '}
            dan WhatsApp <strong>{siteConfig.whatsappDisplay}</strong>.
          </p>
        </section>

        <div className="rounded-3xl bg-ink p-6 text-paper sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold">Ingin mendiskusikan keamanan data &amp; ekosistem SigiHR?</p>
            <p className="mt-1 text-xs text-paper/75">Jadwalkan demo langsung untuk Sigi ATS, Sigi HR, dan Sigi Mobile.</p>
          </div>
          <Link href="/demo?interest=suite-enterprise" className="btn-on-dark mt-4 shrink-0 sm:mt-0">
            Coba Ekosistem SigiHR
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
