import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Headphones, MessageCircle, Minus, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { PricingEstimator } from '@/components/pricing-estimator'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Harga & Komparasi Paket — Sigi ATS, Sigi HR + Mobile & Sigi Suite',
  description:
    'Bandingkan paket Sigi ATS, Sigi HR + Sigi Mobile, dan Sigi Suite (All Bundle). Dilengkapi simulasi biaya otomatis dengan diskon volume untuk perusahaan di atas 100 karyawan.',
  alternates: { canonical: '/harga' },
}

const UNIFIED_PLANS = [
  {
    name: 'Sigi ATS',
    badge: 'Mulai Tanpa Ganti HRIS',
    price: 'Rp499.000',
    unit: '/bulan · 100 CV/bln',
    highlight: false,
    desc: 'Untuk tim HR & recruiter yang fokus mempercepat seleksi CV dan verifikasi kandidat.',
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
      'Absensi wajah on-device & antrean offline',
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
    desc: 'All Bundle: Sigi ATS + Sigi HR + Sigi Mobile dalam satu tagihan dan satu database terpadu.',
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

const COMPARISON_GROUPS: readonly {
  group: string
  rows: readonly { feature: string; ats: boolean | string; hris: boolean | string; suite: boolean | string }[]
}[] = [
  {
    group: 'Rekrutmen & Verifikasi (Sigi ATS)',
    rows: [
      { feature: 'Resume Screening deterministik 9 metrik', ats: true, hris: false, suite: true },
      { feature: 'Filter kualitas & red flags otomatis', ats: true, hris: false, suite: true },
      { feature: 'Preset level posisi & aturan wajib (knock-out)', ats: true, hris: false, suite: true },
      { feature: 'Background Check & sentimen (Consent UU PDP)', ats: 'Add-on', hris: false, suite: 'Bundling' },
      { feature: 'Unlimited lowongan aktif', ats: true, hris: false, suite: true },
    ],
  },
  {
    group: 'Operasional HR Harian (Sigi HR)',
    rows: [
      { feature: 'Database, profil & hak akses berbasis peran', ats: false, hris: true, suite: true },
      { feature: 'Shift, jadwal kerja, kebijakan cuti & hari libur', ats: false, hris: true, suite: true },
      { feature: 'Cuti, lembur, dinas luar/WFH & approval berjenjang', ats: false, hris: true, suite: true },
      { feature: 'Penggajian HR, slip gaji online, PPh 21 & BPJS', ats: false, hris: true, suite: true },
      { feature: 'Penilaian kinerja karyawan', ats: false, hris: 'Add-on', suite: true },
      { feature: 'Dokumen digital & pengumuman perusahaan', ats: false, hris: true, suite: true },
    ],
  },
  {
    group: 'Aplikasi Karyawan (Sigi Mobile)',
    rows: [
      { feature: 'Absensi wajah on-device (foto tidak disimpan)', ats: false, hris: true, suite: true },
      { feature: 'Anti-Fake GPS & antrean absen offline', ats: false, hris: true, suite: true },
      { feature: 'Pengajuan mandiri & approval satu ketukan', ats: false, hris: true, suite: true },
      { feature: 'Push notifikasi, profil & keamanan biometrik/PIN', ats: false, hris: true, suite: true },
    ],
  },
  {
    group: 'Keamanan & Layanan',
    rows: [
      { feature: 'Layanan onboarding & panduan setup gratis', ats: true, hris: true, suite: true },
      { feature: 'Integrasi otomatis pelamar → karyawan aktif', ats: false, hris: false, suite: true },
      { feature: 'Diskon volume (>100 karyawan hingga 20%)', ats: 'Custom', hris: true, suite: true },
    ],
  },
]

const FREE_INCLUDED_SERVICES = [
  {
    icon: Sparkles,
    title: 'Konsultasi & Sesi Demo',
    desc: 'Tim kami membantu memetakan paket yang paling sesuai dengan alur rekrutmen dan jumlah tim Anda.',
  },
  {
    icon: Users,
    title: 'Onboarding & Setup Awal',
    desc: 'Pendampingan pengaturan struktur organisasi, template kriteria lowongan, dan kebijakan cuti/shift.',
  },
  {
    icon: ShieldCheck,
    title: 'Bantuan Impor Data Awal',
    desc: 'Bantuan menyiapkan template data karyawan dari spreadsheet agar tim siap langsung berjalan.',
  },
  {
    icon: Headphones,
    title: 'Pelatihan Tim HR & Atasan',
    desc: 'Sesi singkat penggunaan praktis untuk tim HR, manajer lapangan, dan admin tanpa biaya tambahan.',
  },
] as const

function CellValue({ val }: { val: boolean | string }) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-tint-cyan text-ok">
        <Check className="h-3.5 w-3.5" />
      </span>
    )
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-ink-soft/40">
        <Minus className="h-4 w-4" />
      </span>
    )
  }
  return <span className="rounded-full bg-tint-sky px-2.5 py-0.5 text-[11px] font-semibold text-accent-deep">{val}</span>
}

export default function HargaPage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin berkonsultasi mengenai paket dan diskon volume untuk perusahaan kami.',
  )

  return (
    <>
      {/* HERO & 3 UNIFIED CARDS — same format as Homepage */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-16 pt-12 md:pb-20 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[460px] w-[460px] rounded-full bg-accent-blue/10 blur-3xl"
        />
        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Harga</p>
            <h1 className="t-display mt-3 text-ink">
              <span className="block">Paket sesuai kebutuhan,</span>
              <span className="block text-brand">skalabel untuk tim Anda.</span>
            </h1>
            <p className="t-body mt-4 text-ink-soft">
              Mulai dari <strong>Sigi ATS</strong> saja, <strong>Sigi HR + Sigi Mobile</strong>, atau gabungkan
              seluruhnya dalam <strong>Sigi Suite</strong> dengan diskon volume otomatis di atas 100 karyawan.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3" data-reveal>
            {UNIFIED_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'anim-float flex flex-col rounded-3xl border-2 border-brand bg-ink p-7 text-paper shadow-[0_24px_60px_-28px_rgba(22,104,184,0.45)]'
                    : 'flex flex-col rounded-3xl border border-line bg-paper p-7 text-ink'
                }
                style={plan.highlight ? { animationDuration: '5.5s' } : undefined}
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

                <h2 className="mt-4 text-xl font-bold">{plan.name}</h2>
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
                      <Check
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
        </div>
      </section>

      {/* INTERACTIVE ESTIMATOR (with Volume Discounts >100) */}
      <section id="hris-pricing" className="bg-tint-sky py-16 md:py-20">
        <div className="container-page" data-reveal>
          <PricingEstimator />
        </div>
      </section>

      {/* COMPARISON MATRIX */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-page" data-reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Komparasi Paket</p>
            <h2 className="t-head mt-2 text-ink">Bandingkan apa yang Anda dapatkan</h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-paper">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-tint-sky/60">
                  <th className="px-6 py-4 font-bold text-ink">Fitur</th>
                  <th className="px-4 py-4 text-center font-bold text-ink">Sigi ATS</th>
                  <th className="px-4 py-4 text-center font-bold text-ink">Sigi HR + Mobile</th>
                  <th className="bg-ink px-4 py-4 text-center font-bold text-paper">Sigi Suite</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_GROUPS.map((group) => (
                  <>
                    <tr key={group.group} className="border-b border-line bg-tint-lavender/35">
                      <td colSpan={4} className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-ink">
                        {group.group}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.feature} className="border-b border-line/70 last:border-b-0">
                        <td className="px-6 py-3.5 text-ink-soft">{row.feature}</td>
                        <td className="px-4 py-3.5 text-center">
                          <CellValue val={row.ats} />
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <CellValue val={row.hris} />
                        </td>
                        <td className="bg-tint-sky/35 px-4 py-3.5 text-center">
                          <CellValue val={row.suite} />
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FREE INCLUDED SERVICES (adapted from baseline "Demo gratis untuk temukan paket...") */}
      <section className="bg-tint-cyan/60 py-16 md:py-20">
        <div className="container-page" data-reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">Termasuk di Semua Paket</p>
            <h2 className="t-head mt-2 text-ink">
              Layanan gratis setiap kali Anda memilih paket Sigi mana pun
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Tidak ada biaya setup tersembunyi — tim kami mendampingi sampai sistem benar-benar berjalan lancar di
              perusahaan Anda.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FREE_INCLUDED_SERVICES.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-3xl border border-line bg-paper p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA PENUTUP */}
      <section className="home-cta relative overflow-hidden bg-night py-20 text-paper">
        <div className="container-page relative text-center" data-reveal>
          <h2 className="t-big mx-auto max-w-2xl">Butuh penawaran khusus atau paket Enterprise?</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Diskusikan jumlah karyawan, volume rekrutmen, dan target diskon volume bersama tim kami.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=suite-enterprise" className="btn-on-dark">
              Minta demo &amp; penawaran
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
