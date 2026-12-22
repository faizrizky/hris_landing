import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Database,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Sigi HR — Core HRIS Terpusat, Shift, Approval & Penggajian HR',
  description:
    'Core HRIS fokus operasional HR non-IT: database karyawan, absensi & koreksi, shift, cuti/lembur, approval berjenjang, slip gaji, ringkasan PPh 21 & BPJS, dokumen digital, dan penilaian kinerja.',
  alternates: { canonical: '/hris' },
}

const HRIS_CASES = [
  {
    number: '01',
    icon: Database,
    audience: 'Data & Akses',
    problemTitle: 'Data karyawan tercecer & siapa pun bisa melihat data sensitif',
    problem:
      'Riwayat kontrak, jabatan, kontak darurat, dan biodata karyawan tersebar di banyak file spreadsheet tanpa kontrol akses yang jelas antar peran.',
    benefitTitle: 'Satu sumber data resmi yang rapi dan aman sesuai peran',
    benefit:
      'HR memiliki pusat data kepegawaian yang selalu mutakhir, sementara manajer dan karyawan hanya dapat mengakses informasi yang sesuai kewenangannya.',
    featureTitle: 'Database Karyawan, Profil & Hak Akses Peran',
    features: [
      'Database karyawan terpusat lengkap dengan riwayat kepegawaian',
      'Profil & data karyawan terstruktur yang mudah diperbarui',
      'Hak akses berbasis peran (HR, manajer, dan karyawan)',
    ],
    cardTitle: 'Pusat Data Kepegawaian',
    cardItems: [
      { title: 'Database Karyawan', meta: 'Satu sumber data resmi', status: 'Terpusat' },
      { title: 'Profil & Riwayat Kerja', meta: 'Kontak, kontrak & jabatan', status: 'Rapi' },
      { title: 'Hak Akses Peran', meta: 'Pisahkan menu HR & staf', status: 'Aman' },
    ],
    delay: '0s',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    audience: 'Kehadiran',
    problemTitle: 'Rekap absensi manual rawan selisih dan memicu revisi berulang',
    problem:
      'Menjelang tutup buku bulanan, tim HR menghabiskan waktu mencocokkan log hadir, keterlambatan, lupa absen, dan keluhan karyawan dari banyak sumber.',
    benefitTitle: 'Data kehadiran bersih setiap hari tanpa lembur rekap',
    benefit:
      'Anomali absensi langsung terdeteksi dan diselesaikan sejak hari kejadian sehingga data akhir bulan siap dipakai untuk penggajian.',
    featureTitle: 'Absensi Online, Verifikasi Wajah, Koreksi & Tinjauan Absen',
    features: [
      'Pencatatan absensi online terhubung langsung dengan Sigi Mobile',
      'Verifikasi wajah untuk membantu mencegah titip absen',
      'Alur koreksi absensi dan tinjauan anomali hadir harian oleh HR',
    ],
    cardTitle: 'Kontrol Kehadiran Harian',
    cardItems: [
      { title: 'Absensi & Verifikasi Wajah', meta: 'Tersinkron dari mobile', status: 'Valid' },
      { title: 'Koreksi Absensi', meta: 'Jejak revisi jelas', status: 'Tercatat' },
      { title: 'Tinjauan Absen', meta: 'Filter anomali harian', status: 'Bersih' },
    ],
    delay: '0.4s',
  },
  {
    number: '03',
    icon: CalendarClock,
    audience: 'Jadwal & Cuti',
    problemTitle: 'Atur shift, hari libur & kebijakan cuti bikin spreadsheet kacau',
    problem:
      'Perusahaan dengan jam kerja beragam sering bingung menghitung jatah cuti tahunan, jadwal shift, dan penyesuaian libur nasional secara konsisten.',
    benefitTitle: 'Aturan kerja jelas dan otomatis diterapkan ke seluruh tim',
    benefit:
      'HR cukup menetapkan kebijakan satu kali — seluruh perhitungan jatah cuti dan jadwal tim berjalan konsisten tanpa hitung manual.',
    featureTitle: 'Shift, Jadwal Kerja, Kebijakan Cuti & Hari Libur',
    features: [
      'Pengaturan pola kerja kantor, hybrid, maupun multi-shift',
      'Kebijakan kuota cuti & kalender hari libur perusahaan yang terpusat',
      'Tampilan pantau tim agar atasan mengetahui ketersediaan anggota',
    ],
    cardTitle: 'Penjadwalan & Kebijakan',
    cardItems: [
      { title: 'Shift & Jadwal Kerja', meta: 'Multi-shift & fleksibel', status: 'Terjadwal' },
      { title: 'Kebijakan Cuti & Libur', meta: 'Kalender perusahaan', status: 'Otomatis' },
      { title: 'Pantau Tim', meta: 'Status hadir & cuti tim', status: 'Real-time' },
    ],
    delay: '0.8s',
  },
  {
    number: '04',
    icon: ShieldCheck,
    audience: 'Pengajuan & Approval',
    problemTitle: 'Persetujuan cuti, lembur & dinas luar macet tanpa kejelasan',
    problem:
      'Pengajuan dari chat atau email sering terlewat, tidak diketahui sudah sampai tahap atasan mana, dan membuat karyawan terus menanyakan statusnya ke HR.',
    benefitTitle: 'Alur persetujuan tertib dan bisa diaudit kapan saja',
    benefit:
      'Setiap pengajuan memiliki jalur persetujuan yang jelas sehingga atasan dan HR bekerja selaras tanpa kehilangan jejak keputusan.',
    featureTitle: 'Cuti, Lembur, Dinas Luar/WFH & Approval Berjenjang',
    features: [
      'Pengelolaan terpadu cuti online, lembur online, dinas luar & WFH',
      'Konfigurasi approval berjenjang sesuai struktur organisasi',
      'Riwayat persetujuan lengkap untuk kebutuhan pemeriksaan internal',
    ],
    cardTitle: 'Alur Persetujuan Terpadu',
    cardItems: [
      { title: 'Cuti & Lembur Online', meta: 'Terhubung ke kuota & jam', status: 'Terintegrasi' },
      { title: 'Dinas Luar & WFH', meta: 'Pencatatan kerja jarak jauh', status: 'Tercatat' },
      { title: 'Approval Berjenjang', meta: 'Atasan langsung → HR', status: 'Transparan' },
    ],
    delay: '0.3s',
  },
  {
    number: '05',
    icon: Wallet,
    audience: 'Penggajian HR',
    problemTitle: 'Distribusi slip gaji & rekap pajak/BPJS menyita waktu bulanan',
    problem:
      'Tim HR sering harus memformat dan mengirim slip gaji satu per satu sambil menjawab pertanyaan karyawan terkait potongan pajak dan BPJS.',
    benefitTitle: 'Payroll HR lebih rapi dan mudah dipahami karyawan',
    benefit:
      'Slip gaji dan ringkasan pajak/BPJS tersedia terstruktur dan dapat diakses aman oleh masing-masing karyawan tanpa repot kirim file manual.',
    featureTitle: 'Penggajian, Slip Gaji Online & Ringkasan Pajak/BPJS',
    features: [
      'Pengelolaan komponen penggajian HR (fokus HR, bukan akuntansi ERP)',
      'Penerbitan slip gaji online yang siap diakses karyawan lewat Sigi Mobile',
      'Ringkasan informasi pajak (PPh 21) & BPJS yang rapi dan transparan',
    ],
    cardTitle: 'Kompensasi & Slip Gaji',
    cardItems: [
      { title: 'Penggajian HR', meta: 'Terkait absensi & lembur', status: 'Terstruktur' },
      { title: 'Slip Gaji Online', meta: 'Distribusi aman bulanan', status: 'Siap Akses' },
      { title: 'Ringkasan Pajak & BPJS', meta: 'PPh 21 & iuran BPJS', status: 'Jelas' },
    ],
    delay: '0.6s',
  },
  {
    number: '06',
    icon: TrendingUp,
    audience: 'Tata Kelola & Tim',
    problemTitle: 'Dokumen HR, pengumuman & evaluasi kinerja tidak terdokumentasi',
    problem:
      'Surat kerja sulit dicari saat dibutuhkan, pengumuman internal terlewat, dan evaluasi kinerja karyawan hanya mengandalkan catatan terpisah.',
    benefitTitle: 'Tata kelola HR tertib dalam satu ruang kerja modern',
    benefit:
      'Seluruh arsip, komunikasi internal, notifikasi penting, dan penilaian kinerja terkumpul rapi dengan pengalaman pengguna yang sederhana.',
    featureTitle: 'Kinerja, Dokumen Digital, Komunikasi & Keamanan',
    features: [
      'Penilaian kinerja karyawan untuk mendukung keputusan pengembangan tim',
      'Arsip dokumen digital, pengumuman perusahaan, dan notifikasi otomatis',
      'Keamanan akun serta dukungan pengaturan bahasa dan tampilan',
    ],
    cardTitle: 'Arsip, Kinerja & Keamanan',
    cardItems: [
      { title: 'Penilaian Kinerja', meta: 'Evaluasi KPI terstruktur', status: 'Aktif' },
      { title: 'Dokumen & Pengumuman', meta: 'Arsip digital & info resmi', status: 'Tersimpan' },
      { title: 'Keamanan & Tampilan', meta: 'Proteksi akun & preferensi', status: 'Terjaga' },
    ],
    delay: '1s',
  },
] as const

export default function HrisPage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo detail untuk Sigi HR (Core HRIS).',
  )

  return (
    <>
      {/* HERO — Matches Home, Sigi ATS & Sigi Mobile */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-lavender via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-purple/15 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Produk 02 · Sigi HR</p>
            <h1 className="t-display mt-4 text-ink">
              <span className="block">Core HRIS Rapi,</span>
              <span className="block text-brand">Tanpa Rumit ERP.</span>
            </h1>
            <p className="t-body mt-5 max-w-xl text-ink-soft">
              Seluruh operasional HR harian — dari database karyawan, kehadiran, jadwal shift, approval berjenjang,
              hingga slip gaji dan penilaian kinerja — dalam satu platform bersih untuk tim HR non-IT.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=hris-mobile" className="btn">
                Minta demo Sigi HR
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#kasus-hris" className="btn-outline">
                Pelajari selengkapnya
              </a>
            </div>
          </div>

          <div className="anim-hero-rise relative mx-auto w-full max-w-[660px] pb-6 pt-2">
            {/* Horizontal aligned benefit pills */}
            <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
              {[
                { dot: 'bg-accent-purple', text: 'Satu sumber data HR' },
                { dot: 'bg-brand', text: 'Fokus HR, tanpa ERP rumit' },
                { dot: 'bg-ok', text: 'Terhubung Sigi ATS & Mobile' },
              ].map((b, idx) => (
                <div
                  key={b.text}
                  className="anim-float inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink shadow-md lg:text-xs"
                  style={{ animationDuration: `${4.6 + idx * 0.5}s`, animationDelay: `${idx * 0.3}s` }}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${b.dot}`} />
                  {b.text}
                </div>
              ))}
            </div>

            <div className="relative">
              <div
                className="anim-float relative z-10 w-[88%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(123,123,240,0.38)]"
                style={{ animationDuration: '5.5s' }}
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-lavender/80 px-3.5 py-2">
                  <span className="text-[10px] font-bold text-accent-purple">Sigi HR · Dashboard</span>
                  <span className="h-2 w-2 rounded-full bg-ok" />
                </div>
                <img
                  src="/screenshots/sigi-ats-dashboard.png"
                  alt="Tampilan asli dashboard dan pipeline pada platform Sigi HR"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div
                className="anim-float relative z-20 -mt-14 ml-auto w-[62%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_55px_-24px_rgba(22,104,184,0.32)] sm:-mt-20"
                style={{ animationDuration: '6.2s', animationDelay: '0.7s' }}
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-sky px-3 py-1.5">
                  <span className="text-[10px] font-bold text-accent-deep">Profil &amp; Verifikasi</span>
                  <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] font-semibold text-ok">Terpusat</span>
                </div>
                <img
                  src="/screenshots/sigi-bgc-overview.png"
                  alt="Tampilan asli pengelolaan data dan verifikasi pada Sigi HR"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 ZIG-ZAG CASES: Problem (Orange) -> Benefit (Blue) -> Fitur Sigi HR (Green) */}
      <section id="kasus-hris" className="bg-paper py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">23 Fitur Inti Sigi HR</p>
            <h2 className="t-head mt-2 text-ink">
              Setiap tantangan operasional HR diterjemahkan menjadi solusi nyata
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Fokus pada alur ketenagakerjaan utama — tanpa menu akuntansi atau ERP finance yang membingungkan tim.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {HRIS_CASES.map((item, idx) => {
              const Icon = item.icon
              const reverse = idx % 2 === 1
              return (
                <article key={item.number} data-reveal className="grid items-center gap-10 lg:grid-cols-12">
                  <div className={reverse ? 'space-y-4 lg:order-2 lg:col-span-6' : 'space-y-4 lg:col-span-6'}>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-lavender text-accent-purple">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Kasus {item.number} · {item.audience}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">Problem</p>
                        <h3 className="mt-1.5 text-base font-bold text-ink">{item.problemTitle}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink-soft">{item.problem}</p>
                      </div>

                      <div className="rounded-2xl border border-brand/30 bg-tint-sky p-5">
                        <p className="eyebrow">Benefit / Masalah yang Hilang</p>
                        <h3 className="mt-1.5 text-base font-bold text-ink">{item.benefitTitle}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink">{item.benefit}</p>
                      </div>

                      <div className="rounded-2xl border border-ok/35 bg-tint-cyan p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-ok">Fitur Sigi HR</p>
                        <h3 className="mt-1.5 text-base font-bold text-ink">{item.featureTitle}</h3>
                        <ul className="mt-2 space-y-1.5 text-ink-soft">
                          {item.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div
                    className={
                      reverse
                        ? 'flex justify-center lg:order-1 lg:col-span-6'
                        : 'flex justify-center lg:col-span-6'
                    }
                  >
                    <div
                      className="anim-float w-full max-w-md rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(123,123,240,0.3)]"
                      style={{ animationDuration: '5.3s', animationDelay: item.delay }}
                    >
                      <div className="flex items-center justify-between border-b border-line pb-3">
                        <span className="text-sm font-bold text-ink">{item.cardTitle}</span>
                        <span className="rounded-full bg-tint-lavender px-2.5 py-0.5 text-[10px] font-bold text-accent-purple">
                          Sigi HR
                        </span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {item.cardItems.map((ci) => (
                          <div
                            key={ci.title}
                            className="flex items-center justify-between gap-2 rounded-2xl border border-line/80 bg-tint-sky/40 px-4 py-3 text-xs"
                          >
                            <div>
                              <p className="font-bold text-ink">{ci.title}</p>
                              <p className="text-[11px] text-ink-soft">{ci.meta}</p>
                            </div>
                            <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-semibold text-ok">
                              {ci.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA PENUTUP */}
      <section className="home-cta relative overflow-hidden bg-night py-20 text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-accent-purple/25 blur-3xl"
        />
        <div className="container-page relative text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Sigi HR</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap merapikan operasional HR Anda dengan Sigi HR?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Terhubung langsung dengan Sigi ATS dan Sigi Mobile dalam satu ekosistem yang ringan dipakai.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=hris-mobile" className="btn-on-dark">
              Minta demo Sigi HR
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-paper transition hover:bg-white/10"
            >
              Chat WhatsApp ({siteConfig.whatsappDisplay})
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
