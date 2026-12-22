import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lock,
  ScanFace,
  ShieldCheck,
} from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Sigi Mobile — Absensi Wajah On-Device, Pengajuan & Approval',
  description:
    'Aplikasi mobile Employee & HR yang terhubung langsung ke Sigi HR: verifikasi wajah tanpa menyimpan foto, anti-Fake GPS, mode offline, pengajuan mandiri, approval, slip gaji, dan pengumuman.',
  alternates: { canonical: '/mobile-app' },
}

const MOBILE_CASES = [
  {
    number: '01',
    icon: ScanFace,
    audience: 'Employee',
    problemTitle: 'Titip absen, Fake GPS & kendala sinyal di lapangan',
    problem:
      'Jam kerja dan biaya lembur rawan bocor karena manipulasi lokasi atau titip absen. Di sisi lain, karyawan lapangan sering gagal check-in saat koneksi internet tidak stabil.',
    benefitTitle: 'Kehadiran valid, privasi terjaga & tetap jalan offline',
    benefit:
      'Perusahaan mendapat data absensi akurat tanpa perlu khawatir kebocoran foto wajah karyawan, bahkan di lokasi kerja minim sinyal.',
    featureTitle: 'Absensi Wajah On-Device, Geofencing & Offline Queue',
    features: [
      'Verifikasi wajah & anti-spoofing langsung di perangkat — foto wajah tidak disimpan',
      'Validasi radius lokasi kerja dan perlindungan dari aplikasi Fake GPS',
      'Antrean absen offline yang tersinkronisasi otomatis saat perangkat kembali online',
      'Dukungan jadwal shift & pemindaian QR/barcode area kerja',
    ],
    visualType: 'phone' as const,
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    delay: '0s',
  },
  {
    number: '02',
    icon: FileText,
    audience: 'Employee',
    problemTitle: 'Pengajuan mandiri tercecer di chat & formulir kertas',
    problem:
      'Karyawan harus bolak-balik menghubungi HR lewat WhatsApp hanya untuk mengajukan cuti, lembur, WFH, dinas luar, atau memperbaiki absen yang terlewat.',
    benefitTitle: 'Karyawan mandiri, beban admin HR berkurang drastis',
    benefit:
      'Semua jenis pengajuan harian tercatat rapi dengan riwayat status yang jelas sehingga karyawan tidak perlu menanyakan progres berulang kali.',
    featureTitle: 'Pusat Pengajuan Mandiri Karyawan',
    features: [
      'Cuti online dengan pemantauan sisa kuota langsung dari aplikasi',
      'Pengajuan lembur, dinas luar/perjalanan dinas, dan kerja jarak jauh (WFH)',
      'Koreksi absensi mandiri agar data kehadiran bersih sebelum payroll',
      'Akses riwayat pengajuan & status persetujuan secara transparan',
    ],
    visualType: 'phone' as const,
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan mandiri pada Sigi Mobile',
    delay: '0.5s',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    audience: 'HR & Atasan',
    problemTitle: 'Approval menumpuk & sulit memantau kehadiran tim',
    problem:
      'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang rumit, menyebabkan rekap absensi dan penggajian akhir bulan ikut tertunda.',
    benefitTitle: 'Keputusan cepat sambil bergerak & tim lebih terpantau',
    benefit:
      'HR dan manajer dapat menuntaskan antrean persetujuan dalam satu ketukan langsung dari ponsel tanpa kehilangan jejak audit.',
    featureTitle: 'Approval Berjenjang & Pantau Tim',
    features: [
      'Kotak masuk persetujuan cuti, lembur, dinas luar, WFH, dan koreksi absensi',
      'Alur approval berjenjang dari atasan langsung hingga HR sesuai kebijakan perusahaan',
      'Ringkasan status hadir anggota tim bagi manajer dan HR',
      'Seluruh keputusan otomatis tersinkronisasi ke Sigi HR',
    ],
    visualType: 'phone' as const,
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    delay: '0.9s',
  },
  {
    number: '04',
    icon: ShieldCheck,
    audience: 'Employee & HR',
    problemTitle: 'Permintaan slip gaji, pajak & dokumen HR berulang',
    problem:
      'Setiap bulan tim HR kewalahan mengirim ulang file slip gaji, bukti potongan pajak/BPJS, atau surat kerja ke puluhan hingga ratusan karyawan.',
    benefitTitle: 'Layanan mandiri aman & arsip selalu siap diakses',
    benefit:
      'Karyawan dapat mengunduh dokumen haknya kapan saja tanpa menunggu balasan HR, sehingga waktu HR fokus ke pekerjaan strategis.',
    featureTitle: 'Slip Gaji, Ringkasan Pajak/BPJS & Dokumen Digital',
    features: [
      'Akses dan unduh slip gaji bulanan secara pribadi dari aplikasi',
      'Ringkasan informasi pajak (PPh 21) dan iuran BPJS yang mudah dipahami',
      'Penyimpanan dan akses dokumen kepegawaian digital yang rapi',
    ],
    visualType: 'card' as const,
    cardTitle: 'Dokumen & Hak Karyawan',
    cardItems: [
      { title: 'Slip Gaji Online', meta: 'Unduh bulanan pribadi', status: 'Siap Unduh' },
      { title: 'Ringkasan Pajak & BPJS', meta: 'Transparan & terstruktur', status: 'Tersedia' },
      { title: 'Dokumen Digital', meta: 'Surat kerja & arsip HR', status: 'Tersimpan' },
    ],
    delay: '0.3s',
  },
  {
    number: '05',
    icon: Bell,
    audience: 'Employee & HR',
    problemTitle: 'Pengumuman penting tenggelam di grup chat',
    problem:
      'Kebijakan baru perusahaan, pengingat jadwal, atau tindak lanjut penilaian kinerja sering tidak terbaca karena bercampur dengan pesan percakapan harian.',
    benefitTitle: 'Komunikasi internal lebih terarah & tidak terlewat',
    benefit:
      'Setiap pembaruan HR, status pengajuan, dan agenda kinerja sampai langsung ke perangkat karyawan yang bersangkutan.',
    featureTitle: 'Pengumuman, Push Notifikasi & Kinerja',
    features: [
      'Saluran pengumuman resmi perusahaan langsung di dalam aplikasi',
      'Notifikasi push otomatis untuk status pengajuan dan antrean approval',
      'Dukungan informasi dan tindak lanjut penilaian kinerja karyawan',
    ],
    visualType: 'card' as const,
    cardTitle: 'Pusat Info & Notifikasi',
    cardItems: [
      { title: 'Pengumuman Perusahaan', meta: 'Info resmi dari HR', status: 'Terbaca' },
      { title: 'Push Notifikasi', meta: 'Pengajuan & approval real-time', status: 'Aktif' },
      { title: 'Penilaian Kinerja', meta: 'Akses informasi evaluasi', status: 'Terhubung' },
    ],
    delay: '0.7s',
  },
  {
    number: '06',
    icon: Lock,
    audience: 'Employee & HR',
    problemTitle: 'Data pribadi rentan & akses akun merepotkan',
    problem:
      'Karyawan dan HR membutuhkan akses cepat ke profil kepegawaian, namun tetap harus terlindungi agar data sensitif tidak terbuka jika ponsel berpindah tangan.',
    benefitTitle: 'Masuk praktis namun tetap terlindungi keamanan perangkat',
    benefit:
      'Pengguna merasakan pengalaman harian semudah aplikasi konsumen tanpa mengorbankan standar keamanan akun perusahaan.',
    featureTitle: 'Profil Employee & HR serta Keamanan Akun',
    features: [
      'Manajemen profil employee dan HR secara terpusat (biodata, kontak, dan pengaturan akun)',
      'Dukungan kunci biometrik (Face ID / sidik jari) dan PIN keamanan aplikasi',
      'Penyimpanan kredensial lokal terenkripsi untuk melindungi sesi pengguna',
    ],
    visualType: 'card' as const,
    cardTitle: 'Profil & Proteksi Akses',
    cardItems: [
      { title: 'Profil Employee & HR', meta: 'Biodata & pengaturan terpadu', status: 'Terpusat' },
      { title: 'Biometrik & PIN', meta: 'Face ID / sidik jari perangkat', status: 'Aktif' },
      { title: 'Sesi Terenkripsi', meta: 'Proteksi data di perangkat', status: 'Aman' },
    ],
    delay: '1.1s',
  },
] as const

export default function MobileAppPage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo dan mencoba Sigi Mobile (Android Early Access).',
  )

  return (
    <>
      {/* HERO — Matches Home & Sigi ATS layout with floating phone visuals */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-cyan/70 via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-ok/15 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">Produk 03 · Sigi Mobile</p>
            <h1 className="t-display mt-4 text-ink">
              <span className="block">Kerja Harian Lebih Mudah,</span>
              <span className="block text-brand">Langsung dari Ponsel.</span>
            </h1>
            <p className="t-body mt-5 max-w-xl text-ink-soft">
              Dirancang untuk <strong>Employee</strong> dan <strong>HR / Atasan</strong> — absensi wajah on-device
              tanpa menyimpan foto, pengajuan mandiri, approval satu ketukan, slip gaji, hingga pengumuman perusahaan
              yang tersambung langsung ke <strong>Sigi HR</strong>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=hris-mobile" className="btn">
                Minta demo Sigi Mobile
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#kasus-mobile" className="btn-outline">
                Pelajari selengkapnya
              </a>
            </div>
          </div>

          <div className="anim-hero-rise relative mx-auto w-full max-w-[640px] pb-6 pt-2">
            {/* Horizontal aligned benefit pills */}
            <div className="relative z-40 mb-6 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
              {[
                { dot: 'bg-ok', text: 'Foto wajah tidak disimpan' },
                { dot: 'bg-brand', text: 'Tetap jalan tanpa sinyal' },
                { dot: 'bg-accent-purple', text: 'Approval cepat dari HP' },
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

            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <div
                className="anim-float w-[150px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:w-[175px]"
                style={{ animationDuration: '5.5s', animationDelay: '0.4s' }}
              >
                <img
                  src="/screenshots/mobile-face-recognition.webp"
                  alt="Tampilan asli verifikasi wajah Sigi Mobile"
                  className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
                />
              </div>
              <div
                className="anim-float -mt-6 w-[170px] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_65px_-24px_rgba(22,104,184,0.45)] sm:w-[205px]"
                style={{ animationDuration: '4.9s' }}
              >
                <img
                  src="/screenshots/mobile-home.webp"
                  alt="Tampilan asli beranda Sigi Mobile"
                  className="aspect-[480/948] w-full rounded-[1.55rem] object-cover object-top"
                />
              </div>
              <div
                className="anim-float hidden w-[150px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:block sm:w-[175px]"
                style={{ animationDuration: '6s', animationDelay: '0.9s' }}
              >
                <img
                  src="/screenshots/mobile-approvals.webp"
                  alt="Tampilan asli kotak persetujuan Sigi Mobile"
                  className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 ZIG-ZAG CASES: Problem (Orange) -> Benefit (Blue) -> Fitur Sigi Mobile (Green) */}
      <section id="kasus-mobile" className="bg-paper py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">Alur Utama Employee &amp; HR</p>
            <h2 className="t-head mt-2 text-ink">
              Setiap kebutuhan ketenagakerjaan harian dalam satu aplikasi
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Seluruh fitur utama dari aplikasi Sigi Mobile dirancang agar karyawan maupun HR tidak lagi terjebak
              pekerjaan manual berulang.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {MOBILE_CASES.map((item, idx) => {
              const Icon = item.icon
              const reverse = idx % 2 === 1
              return (
                <article key={item.number} data-reveal className="grid items-center gap-10 lg:grid-cols-12">
                  <div className={reverse ? 'space-y-4 lg:order-2 lg:col-span-6' : 'space-y-4 lg:col-span-6'}>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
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
                        <p className="text-xs font-bold uppercase tracking-wider text-ok">Fitur Sigi Mobile</p>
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
                    {item.visualType === 'phone' ? (
                      <div
                        className="anim-float w-[225px] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[260px]"
                        style={{ animationDuration: '4.9s', animationDelay: item.delay }}
                      >
                        <img
                          src={item.img}
                          alt={item.alt}
                          loading="lazy"
                          className="aspect-[480/948] w-full rounded-[1.75rem] object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        className="anim-float w-full max-w-md rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)]"
                        style={{ animationDuration: '5.4s', animationDelay: item.delay }}
                      >
                        <div className="flex items-center justify-between border-b border-line pb-3">
                          <span className="text-sm font-bold text-ink">{item.cardTitle}</span>
                          <span className="rounded-full bg-tint-cyan px-2.5 py-0.5 text-[10px] font-bold text-ok">
                            Sigi Mobile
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
                    )}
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
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-ok/20 blur-3xl"
        />
        <div className="container-page relative text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-teal">Sigi Mobile</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap mencoba Sigi Mobile bersama tim Anda?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Tersedia dalam tahap Android Early Access dan langsung terhubung ke ekosistem Sigi HR.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=hris-mobile" className="btn-on-dark">
              Minta demo Sigi Mobile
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
