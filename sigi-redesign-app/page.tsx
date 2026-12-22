import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react'
import { FaqAccordion } from '@/components/faq-accordion'
import { HeroFloatingShowcase } from '@/components/hero-showcase'
import { JsonLd } from '@/components/json-ld'
import { SigiAtsStory } from '@/components/sigi-ats-story'
import { HOME_FAQS, MARKET_STATS } from '@/data/content'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android',
  inLanguage: 'id',
  description: siteConfig.description,
  url: siteConfig.url,
  offers: {
    '@type': 'Offer',
    price: '19900',
    priceCurrency: 'IDR',
    description: 'Sigi ATS, Sigi HR, dan Sigi Mobile tersedia modular maupun paket Suite terpadu.',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

const UNIFIED_PLANS = [
  {
    name: 'Sigi ATS',
    badge: 'Mulai Tanpa Ganti HRIS',
    price: 'Rp499.000',
    unit: '/bulan · 100 CV/bln',
    highlight: false,
    desc: 'Cocok untuk tim HR & recruiter yang ingin mempercepat seleksi CV dan verifikasi kandidat.',
    features: [
      'Unlimited lowongan aktif (kuota CV gabungan)',
      'Resume Screening deterministik 9 metrik',
      'Background Check & sentimen berbasis UU PDP',
      'CV duplikat atau rusak tidak memotong kuota',
    ],
    ctaLabel: 'Minta demo Sigi ATS',
    ctaHref: '/demo?interest=ats-starter',
  },
  {
    name: 'Sigi HR + Sigi Mobile',
    badge: 'Operasional Harian',
    price: 'Rp19.900',
    unit: '/karyawan/bln',
    highlight: false,
    desc: 'Solusi lengkap manajemen karyawan, absensi wajah anti-Fake GPS, cuti, lembur & slip gaji.',
    features: [
      'Database karyawan, shift & jadwal kerja',
      'Absensi wajah, geofencing & antrean offline',
      'Approval berjenjang langsung dari ponsel',
      'Slip gaji online, ringkasan PPh 21 & BPJS',
    ],
    ctaLabel: 'Minta demo HR & Mobile',
    ctaHref: '/demo?interest=hris-mobile',
  },
  {
    name: 'Sigi Suite',
    badge: 'Paling populer',
    price: 'Rp25.000',
    unit: '/karyawan/bln',
    highlight: true,
    desc: 'Satu ekosistem utuh: Sigi ATS + Sigi HR + Sigi Mobile dalam satu tagihan dan satu database.',
    features: [
      'Semua fitur Sigi HR & Sigi Mobile',
      'Bundling kuota Sigi ATS & Background Check',
      'Alur 1-ekosistem: Pelamar → Karyawan aktif',
      'Modul penilaian kinerja & prioritas onboarding',
    ],
    ctaLabel: 'Minta demo Sigi Suite',
    ctaHref: '/demo?interest=suite-enterprise',
  },
] as const

const SIGI_HR_ROW_1 = [
  { name: 'Absensi Online', desc: 'Catat hadir masuk & pulang real-time' },
  { name: 'Verifikasi Wajah', desc: 'Validasi biometrik anti titip absen' },
  { name: 'Koreksi Absensi', desc: 'Pengajuan & jejak revisi kehadiran' },
  { name: 'Tinjauan Absen', desc: 'Audit keterlambatan & anomali harian' },
  { name: 'Shift & Jadwal Kerja', desc: 'Atur pola kerja fleksibel & multi-shift' },
  { name: 'Kebijakan Cuti & Hari Libur', desc: 'Kalender libur nasional & jatah cuti' },
  { name: 'Dinas Luar & WFH', desc: 'Pencatatan kehadiran kerja jarak jauh' },
  { name: 'Pantau Tim', desc: 'Ringkasan status hadir tim untuk atasan' },
] as const

const SIGI_HR_ROW_2 = [
  { name: 'Cuti Online', desc: 'Kuota & pengajuan cuti tanpa formulir kertas' },
  { name: 'Lembur Online', desc: 'Pencatatan jam lembur & persetujuan' },
  { name: 'Approval Berjenjang', desc: 'Alur persetujuan atasan langsung hingga HR' },
  { name: 'Penggajian', desc: 'Kalkulasi komponen gaji karyawan rapi' },
  { name: 'Slip Gaji Online', desc: 'Distribusi slip gaji aman tiap bulan' },
  { name: 'Ringkasan Pajak & BPJS', desc: 'Rekap potongan PPh 21 & iuran BPJS' },
  { name: 'Penilaian Kinerja', desc: 'Evaluasi KPI & capaian karyawan' },
] as const

const SIGI_HR_ROW_3 = [
  { name: 'Database Karyawan', desc: 'Satu pusat data & riwayat kepegawaian' },
  { name: 'Profil & Data Karyawan', desc: 'Kontak, kontrak & biodata terstruktur' },
  { name: 'Hak Akses Berbasis Peran', desc: 'Pisahkan menu HR, manajer & karyawan' },
  { name: 'Dokumen Digital', desc: 'Arsip surat & dokumen HR mudah dicari' },
  { name: 'Pengumuman Perusahaan', desc: 'Sampaikan info internal ke seluruh tim' },
  { name: 'Notifikasi', desc: 'Pengingat pengajuan & status approval' },
  { name: 'Keamanan Akun', desc: 'Proteksi akses & sesi pengguna' },
  { name: 'Bahasa & Tampilan', desc: 'Pengaturan kenyamanan kerja harian' },
] as const

const MOBILE_SUBSECTIONS = [
  {
    eyebrow: '01 · Absensi',
    title: 'Absen dengan wajah, di mana pun',
    problem: 'Titip absen dan Fake GPS membuat jam kerja serta biaya lembur bocor setiap hari.',
    solution:
      'Verifikasi wajah (liveness), batas radius lokasi (anti-mock geofencing), dan antrean offline saat sinyal hilang di lapangan.',
    caseStudy:
      'Tim lapangan & multi-cabang tetap bisa absen saat sinyal hilang; data otomatis tersinkronisasi ke Sigi HR begitu online.',
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    requests: null as readonly string[] | null,
    reverse: false,
    delay: '0s',
  },
  {
    eyebrow: '02 · Pengajuan',
    title: 'Semua pengajuan, satu tempat',
    problem: 'Pengajuan cuti, lembur, dinas luar, dan koreksi absen tercecer di chat WhatsApp dan formulir kertas.',
    solution:
      'Karyawan mengajukan sendiri dari satu beranda yang bersih, lengkap dengan riwayat status dan sisa kuota cuti real-time.',
    caseStudy:
      'Seluruh 8 kebutuhan pengajuan & layanan mandiri karyawan langsung tersedia dalam satu aplikasi tanpa bolak-balik chat HR.',
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan pada Sigi Mobile',
    requests: [
      'Cuti Online',
      'Lembur Online',
      'Dinas Luar & WFH',
      'Koreksi Absensi',
      'Dokumen Digital',
      'Approval Berjenjang',
      'Slip Gaji Online',
      'Ringkasan Pajak & BPJS',
    ] as readonly string[],
    reverse: true,
    delay: '0.5s',
  },
  {
    eyebrow: '03 · Approval',
    title: 'Approval dalam satu ketukan',
    problem: 'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang lambat dan rumit.',
    solution:
      'Seluruh antrean persetujuan tim masuk ke satu kotak masuk ringkas agar keputusan cepat dan tercatat rapi di Sigi HR.',
    caseStudy:
      'Manajer dapat menyetujui cuti, lembur, dan koreksi absen sambil mobile sehingga rekap penggajian akhir bulan tidak tersendat.',
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    requests: null as readonly string[] | null,
    reverse: false,
    delay: '1s',
  },
] as const

export default function HomePage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo untuk Sigi ATS, Sigi HR, dan Sigi Mobile.',
  )

  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. HERO — Floating 3-product composition (no tabs), clean Geist headline & pill CTAs */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-12 pt-12 md:pb-16 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.2fr]">
          <div>
            <p className="eyebrow">Sigi ATS · Sigi HR · Sigi Mobile</p>

            <h1 className="t-display mt-4 text-ink">
              <span className="block">Satu Platform HR,</span>
              <span className="block text-brand">dari Seleksi hingga Harian.</span>
            </h1>

            <p className="t-body mt-5 max-w-xl text-ink-soft">
              Kelola rekrutmen kandidat dengan <strong>Sigi ATS</strong>, administrasi karyawan di{' '}
              <strong>Sigi HR</strong>, dan absensi serta approval harian lewat <strong>Sigi Mobile</strong> — mulai
              dari modul yang paling Anda butuhkan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=suite-enterprise" className="btn">
                Minta demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#tiga-produk" className="btn-outline">
                Pelajari selengkapnya
              </a>
            </div>
          </div>

          <HeroFloatingShowcase />
        </div>

        {/* 4 Trust Pillar Cards */}
        <div className="container-page relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Selaras UU PDP', desc: 'Persetujuan kandidat wajib sebelum cek jejak digital.', bg: 'bg-tint-cyan/70' },
            { icon: CheckCircle2, title: 'Skor Deterministik', desc: '9 metrik berbobot jelas, bukan kotak hitam AI.', bg: 'bg-tint-sky' },
            { icon: Layers, title: 'Adopsi Modular', desc: 'Pakai 1 produk dulu atau langsung satu Suite utuh.', bg: 'bg-tint-lavender' },
            { icon: Lock, title: 'Privasi Terjaga', desc: 'Data CV dan karyawan terlindungi hak akses peran.', bg: 'bg-tint-peach' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className={`rounded-2xl border border-line/70 ${item.bg} p-5`}>
                <Icon className="h-5 w-5 text-accent-deep" />
                <h2 className="mt-3 text-sm font-bold text-ink">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 2. VALIDASI PASAR */}
      <section className="bg-paper py-14 md:py-16">
        <div className="container-page" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Validasi Pasar</p>
            <h2 className="t-head mt-2 text-ink">
              Masalah rekrutmen, data HR, dan absensi saling terhubung
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_STATS.map((stat) => (
              <div key={stat.value + stat.label} className="rounded-2xl border border-line bg-tint-sky/40 p-5">
                <div className="text-3xl font-extrabold tracking-tight text-accent-deep">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-ink">{stat.label}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stat.detail}</p>
                <p className="mt-3 text-xs font-medium text-ink-soft/80">Sumber: {stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RINGKASAN 3 PRODUK SETARA */}
      <section id="tiga-produk" className="border-t border-line/70 bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="eyebrow">Ekosistem SigiHR</p>
            <h2 className="t-head mt-2 text-ink">3 produk saling terhubung</h2>
            <p className="t-body mt-3 text-ink-soft">
              Masing-masing dirancang untuk menyelesaikan masalah utama HR dari hulu hingga hilir.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3" data-reveal>
            <a
              href="#sigi-ats"
              className="group flex flex-col rounded-3xl border border-line bg-tint-sky p-7 transition hover:border-brand/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-brand">
                <FileSearch className="h-5 w-5" />
              </div>
              <p className="eyebrow mt-5">Produk 01</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Sigi ATS</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Screening CV deterministik 9 metrik &amp; Background Check berbasis persetujuan UU PDP.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-accent-deep group-hover:underline">
                Lihat alur <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#sigi-hr"
              className="group flex flex-col rounded-3xl border border-line bg-tint-lavender p-7 transition hover:border-accent-purple/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-accent-purple">
                <Users className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Produk 02</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Sigi HR</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Database karyawan, shift, cuti, lembur, slip gaji, ringkasan PPh 21 &amp; BPJS tanpa rumit ERP.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ink group-hover:underline">
                Lihat alur <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#sigi-mobile"
              className="group flex flex-col rounded-3xl border border-line bg-tint-cyan p-7 transition hover:border-ok/60"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-ok">
                <Smartphone className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-ok">Produk 03</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Sigi Mobile</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Absensi wajah, anti-Fake GPS, antrean offline tanpa sinyal, pengajuan &amp; approval di ponsel.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ok group-hover:underline">
                Lihat alur <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. PRODUK 01 · SIGI ATS — Sticky Scroll-Linked 3 Cards (Left) + Dynamic Swapping Visual (Right) */}
      <section id="sigi-ats" className="bg-tint-sky py-16 md:py-24">
        <div className="container-page">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">Produk 01 · Sigi ATS</p>
            <h2 className="t-head mt-2 text-ink">
              Saring ratusan CV objektif &amp; cek jejak digital sesuai UU PDP
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Gulir atau klik tiap tahap di bawah untuk melihat bagaimana Sigi ATS mengubah tumpukan CV menjadi
              shortlist kandidat yang transparan.
            </p>
          </div>

          <div className="mt-10">
            <SigiAtsStory />
          </div>

          <div className="mt-10">
            <Link href="/rekrutmen" className="btn">
              Detail Sigi ATS <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PRODUK 02 · SIGI HR — Horizontal 3 Cards (Problem -> Bridge -> Case Study) + 3-Col Feature Grid */}
      <section id="sigi-hr" className="bg-tint-lavender py-16 md:py-24">
        <div className="container-page">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Produk 02 · Sigi HR</p>
            <h2 className="t-head mt-2 text-ink">
              Satu sistem untuk keseharian operasional HR
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Dirancang fokus pada kebutuhan HR non-IT tanpa membebani tim dengan modul akuntansi atau finance ERP.
            </p>
          </div>

          {/* Horizontal 3-card flow: Problem (Orange) -> Solusi (Blue) -> Case Study (Green) */}
          <div className="mt-10 grid gap-5 md:grid-cols-3" data-reveal>
            <div className="rounded-3xl border border-accent-orange/30 bg-tint-peach p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">01 · Problem</p>
              <h3 className="mt-2 text-lg font-bold text-ink">Data HR tercecer di banyak file</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Database karyawan, jadwal shift, cuti, lembur, dan slip gaji tersebar di spreadsheet — sementara ERP
                besar terlalu rumit dipakai harian.
              </p>
            </div>
            <div className="rounded-3xl border border-brand/30 bg-tint-sky p-6">
              <p className="eyebrow">02 · Solusi</p>
              <h3 className="mt-2 text-lg font-bold text-ink">Terpusat &amp; berbasis peran</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Sigi HR merapikan seluruh alur HR harian dalam satu dashboard bersih yang menyesuaikan menu dengan
                peran HR, manajer, dan karyawan.
              </p>
            </div>
            <div className="rounded-3xl border border-ok/35 bg-tint-cyan p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ok">03 · Ilustrasi Case Study</p>
              <h3 className="mt-2 text-lg font-bold text-ink">Kandidat lolos → karyawan aktif</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Saat kandidat diterima di Sigi ATS, profilnya langsung mengalir ke Sigi HR untuk jadwal kerja,
                absensi, dan slip gaji tanpa input ulang.
              </p>
            </div>
          </div>

          {/* 3-Row Alternating Horizontal Auto-Scroll Marquee of ALL 23 Sigi HR Features */}
          <div className="mt-10 space-y-4" data-reveal>
            <p className="text-center text-xs font-medium text-ink-soft">
              23 fitur operasional Sigi HR · Arahkan kursor untuk menjeda
            </p>

            {/* Row 1 -> Left */}
            <div className="marquee-wrap">
              <div className="marquee-track-left">
                {[...SIGI_HR_ROW_1, ...SIGI_HR_ROW_1].map((item, idx) => (
                  <div
                    key={`${item.name}-r1-${idx}`}
                    className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-deep" />
                      <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 -> Right */}
            <div className="marquee-wrap">
              <div className="marquee-track-right">
                {[...SIGI_HR_ROW_2, ...SIGI_HR_ROW_2].map((item, idx) => (
                  <div
                    key={`${item.name}-r2-${idx}`}
                    className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-purple" />
                      <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 3 -> Left */}
            <div className="marquee-wrap">
              <div className="marquee-track-left" style={{ animationDuration: '44s' }}>
                {[...SIGI_HR_ROW_3, ...SIGI_HR_ROW_3].map((item, idx) => (
                  <div
                    key={`${item.name}-r3-${idx}`}
                    className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
                      <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/hris" className="btn">
              Detail Sigi HR <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PRODUK 03 · SIGI MOBILE — 3 Seamless Sub-Blocks Inside ONE Unified Cyan Section (No Tabs) */}
      <section id="sigi-mobile" className="bg-tint-cyan py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">Produk 03 · Sigi Mobile</p>
            <h2 className="t-head mt-2 text-ink">
              Pengalaman harian karyawan &amp; atasan dalam genggaman
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Dari absen wajah, semua pengajuan, hingga persetujuan dalam satu ketukan — semuanya tersambung langsung
              ke Sigi HR.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {MOBILE_SUBSECTIONS.map((block) => (
              <div
                key={block.title}
                className="grid items-center gap-10 lg:grid-cols-12"
                data-reveal
              >
                <div
                  className={
                    block.reverse
                      ? 'space-y-4 lg:order-2 lg:col-span-6'
                      : 'space-y-4 lg:col-span-6'
                  }
                >
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">{block.eyebrow}</p>
                  <h3 className="t-big text-ink">{block.title}</h3>

                  {/* Separate pastel cards matching Products 01 & 02 */}
                  <div className="space-y-3 text-sm">
                    <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">01 · Problem</p>
                      <p className="mt-1 text-ink-soft">{block.problem}</p>
                    </div>
                    <div className="rounded-2xl border border-brand/30 bg-tint-sky p-4">
                      <p className="eyebrow">02 · Solusi</p>
                      <p className="mt-1 text-ink">{block.solution}</p>
                    </div>
                    <div className="rounded-2xl border border-ok/35 bg-paper p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-ok">03 · Ilustrasi Case Study</p>
                      <p className="mt-1 text-ink-soft">{block.caseStudy}</p>
                    </div>
                  </div>

                  {block.requests && (
                    <div className="sr-only">
                      {block.requests.join(', ')}
                    </div>
                  )}
                </div>

                <div
                  className={
                    block.reverse
                      ? 'flex flex-col items-center gap-5 lg:order-1 lg:col-span-6'
                      : 'flex justify-center lg:col-span-6'
                  }
                >
                  {block.requests ? (
                    <div className="grid w-full max-w-lg items-center gap-4 sm:grid-cols-[1.05fr_0.95fr]">
                      {/* Floating stacked request cards visual matching baseline "Semua pengajuan, satu tempat" */}
                      <div
                        className="anim-float rounded-3xl border border-line bg-paper p-4 shadow-[0_24px_55px_-26px_rgba(17,17,20,0.28)]"
                        style={{ animationDuration: '5.2s', animationDelay: '0.2s' }}
                      >
                        <div className="flex items-center justify-between border-b border-line pb-2.5">
                          <span className="text-xs font-bold text-ink">Semua Pengajuan</span>
                          <span className="rounded-full bg-tint-cyan px-2 py-0.5 text-[10px] font-bold text-ok">
                            8 Layanan
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { name: 'Cuti Online', meta: 'Sisa 12 hari', badge: 'Disetujui', tone: 'bg-tint-cyan text-ok' },
                            { name: 'Lembur Online', meta: '2 jam · Proyek', badge: 'Menunggu', tone: 'bg-tint-peach text-accent-orange' },
                            { name: 'Dinas Luar & WFH', meta: 'Lokasi tervalidasi', badge: 'Aktif', tone: 'bg-tint-sky text-accent-deep' },
                            { name: 'Koreksi Absensi', meta: 'Revisi mandiri', badge: 'Diajukan', tone: 'bg-tint-lavender text-accent-purple' },
                            { name: 'Dokumen Digital', meta: 'Arsip & surat HR', badge: 'Tersedia', tone: 'bg-tint-sky text-ink' },
                            { name: 'Slip Gaji & PPh 21', meta: 'BPJS & rincian', badge: 'Siap Unduh', tone: 'bg-tint-cyan text-ok' },
                          ].map((req) => (
                            <div
                              key={req.name}
                              className="flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-canvas/35 px-3 py-2 text-[11px]"
                            >
                              <div>
                                <div className="font-bold text-ink">{req.name}</div>
                                <div className="text-[10px] text-ink-soft">{req.meta}</div>
                              </div>
                              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${req.tone}`}>
                                {req.badge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Companion floating phone screenshot */}
                      <div
                        className="anim-float mx-auto w-[190px] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[205px]"
                        style={{ animationDuration: '4.8s', animationDelay: '0.8s' }}
                      >
                        <img
                          src={block.img}
                          alt={block.alt}
                          loading="lazy"
                          className="aspect-[480/948] w-full rounded-[1.55rem] object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      className="anim-float w-[225px] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[255px]"
                      style={{ animationDuration: '4.8s', animationDelay: block.delay }}
                    >
                      <img
                        src={block.img}
                        alt={block.alt}
                        loading="lazy"
                        className="aspect-[480/948] w-full rounded-[1.75rem] object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/mobile-app" className="btn">
              Detail Sigi Mobile <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PRICING 1 BARIS SEJAJAR (FINAL — 3 Kartu Terpadu ala Baseline Rekan Kerja) */}
      <section className="bg-tint-sky py-16 md:py-20">
        <div className="container-page" data-reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Harga</p>
            <h2 className="t-head mt-2 text-ink">Paket sesuai kebutuhan</h2>
            <p className="t-body mt-3 text-ink-soft">
              Pilih satu produk untuk mulai, atau satukan <strong>Sigi ATS, Sigi HR, dan Sigi Mobile</strong> dalam
              satu paket Suite.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {UNIFIED_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'flex flex-col rounded-3xl border-2 border-brand bg-ink p-7 text-paper shadow-[0_24px_60px_-28px_rgba(22,104,184,0.45)]'
                    : 'flex flex-col rounded-3xl border border-line bg-paper p-7 text-ink'
                }
              >
                <span
                  className={
                    plan.highlight
                      ? 'w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-paper'
                      : 'w-fit rounded-full bg-tint-sky px-3 py-1 text-xs font-semibold text-accent-deep'
                  }
                >
                  {plan.badge}
                </span>

                <h3 className="mt-4 text-xl font-bold">{plan.name}</h3>
                <div className="mt-2 text-3xl font-extrabold tracking-tight">
                  {plan.price}
                  <span
                    className={
                      plan.highlight ? 'text-sm font-normal text-paper/70' : 'text-sm font-normal text-ink-soft'
                    }
                  >
                    {' '}
                    {plan.unit}
                  </span>
                </div>
                <p className={plan.highlight ? 'mt-3 text-sm text-paper/75' : 'mt-3 text-sm text-ink-soft'}>
                  {plan.desc}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2
                        className={
                          plan.highlight
                            ? 'mt-0.5 h-4 w-4 shrink-0 text-accent-teal'
                            : 'mt-0.5 h-4 w-4 shrink-0 text-ok'
                        }
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.ctaHref}
                  className={plan.highlight ? 'btn-on-dark mt-8 w-full' : 'btn mt-8 w-full'}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-center text-xs text-ink-soft">
            <p>
              Tersedia paket Enterprise (500+ karyawan / 2.000+ CV/bln) dan diskon 15% untuk pembayaran tahunan. CV
              duplikat atau file rusak tidak memotong kuota.
            </p>
            <Link href="/harga" className="btn-outline">
              Lihat rincian paket &amp; kalkulator biaya <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-4xl" data-reveal>
          <div className="text-center">
            <p className="eyebrow">FAQ</p>
            <h2 className="t-head mt-2 text-ink">Pertanyaan umum</h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. PENUTUP GELAP (#060608) */}
      <section className="home-cta relative overflow-hidden bg-night py-20 text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        />
        <div className="container-page relative text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Siap Mencoba?</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap lihat langsung cara kerja Sigi ATS, Sigi HR, dan Sigi Mobile?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Jadwalkan demo 20 menit bersama tim kami — sesuaikan mulai dari satu produk atau langsung satu ekosistem
            utuh.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=suite-enterprise" className="btn-on-dark">
              Minta demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-paper transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-accent-teal" />
              Chat WhatsApp ({siteConfig.whatsappDisplay})
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
