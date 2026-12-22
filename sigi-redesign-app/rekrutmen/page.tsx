import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck, SlidersHorizontal, Sparkles, Users } from 'lucide-react'
import { AtsCaseVisual, type AtsCaseId } from '@/components/ats-case-visual'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Sigi ATS — Resume Screening & Background Check UU PDP',
  description:
    'Kenali bagaimana Sigi ATS membantu tim HR menyaring ratusan CV secara objektif, mendeteksi tanda bahaya kandidat, dan menjalankan Background Check sesuai UU PDP.',
  alternates: { canonical: '/rekrutmen' },
}

const ATS_BREAKDOWNS: readonly {
  number: string
  caseId: AtsCaseId
  icon: typeof FileSearch
  problemTitle: string
  problem: string
  benefitTitle: string
  benefit: string
  featureTitle: string
  features: readonly string[]
}[] = [
  {
    number: '01',
    caseId: 'tsunami',
    icon: FileSearch,
    problemTitle: 'Tsunami CV & jebakan format kreatif',
    problem:
      'HR lelah menyortir ratusan bundel CV satu per satu. Kandidat berpotensi sering terbuang hanya karena layout kreatif dua kolom, sementara CV penuh kata kunci palsu justru lolos.',
    benefitTitle: 'Kurasi objektif dalam hitungan menit',
    benefit:
      'Tim HR langsung mendapatkan urutan kandidat terbaik berdasarkan substansi kompetensi nyata — bukan sekadar tampilan atau trik kata kunci.',
    featureTitle: 'Pembaca CV Cerdas & Penilaian Kualifikasi Inti',
    features: [
      'Menilai kesesuaian keahlian, pengalaman kerja, pendidikan, dan sertifikasi sesuai kriteria lowongan',
      'Mendukung dokumen PDF & Word dari berbagai gaya layout standar maupun kreatif',
      'Menjaga konsistensi standar penilaian untuk setiap pelamar pada posisi yang sama',
    ],
  },
  {
    number: '02',
    caseId: 'redflags',
    icon: SlidersHorizontal,
    problemTitle: 'Risiko salah rekrut & biaya turnover tinggi',
    problem:
      'Banyak kandidat terlihat cocok di atas kertas, tetapi memiliki riwayat sering berpindah kerja dalam waktu singkat, menulis deskripsi pasif tanpa hasil nyata, atau kurang teliti.',
    benefitTitle: 'Tanda bahaya terlihat sebelum tahap wawancara',
    benefit:
      'HR dapat menghemat waktu wawancara dengan langsung mengetahui kandidat mana yang perlu didalami karakter, kestabilan kerja, atau ketelitiannya.',
    featureTitle: 'Filter Kualitas & Red Flags Otomatis',
    features: [
      'Mendeteksi indikasi perpindahan kerja terlalu sering (job hopping)',
      'Menandai CV yang tidak memuat dampak atau pencapaian kerja terukur',
      'Memantau kerapian bahasa/salah ketik serta keringkasan isi dokumen',
      'Kendali sederhana berupa tombol aktif/nonaktif sesuai kebutuhan posisi',
    ],
  },
  {
    number: '03',
    caseId: 'preset',
    icon: Users,
    problemTitle: 'Satu standar tidak cocok untuk semua level posisi',
    problem:
      'Menilai lulusan baru dengan ekspektasi manajer senior itu tidak adil. Di sisi lain, profesi teregulasi menuntut syarat lisensi wajib yang tidak boleh terlewat.',
    benefitTitle: 'Penilaian adil sesuai jenjang & aman secara regulasi',
    benefit:
      'HR tidak perlu mengatur aturan dari nol setiap kali membuka lowongan — cukup pilih profil posisi dan kandidat tidak memenuhi syarat wajib langsung tersaring.',
    featureTitle: 'Preset Level Kandidat & Aturan Gugur Wajib',
    features: [
      'Preset siap pakai untuk Entry-Level, Junior/Mid, Senior/Manager, hingga C-Level/Peneliti',
      'Prioritas penilaian otomatis menyesuaikan kebutuhan tiap jenjang',
      'Aturan gugur otomatis (knock-out) untuk profesi berlisensi seperti akuntansi, teknik, medis, hukum, dan K3',
    ],
  },
  {
    number: '04',
    caseId: 'tier',
    icon: Sparkles,
    problemTitle: 'Sulit menjelaskan alasan lolos atau gugur ke Hiring Manager',
    problem:
      'Keputusan seleksi awal sering terasa subjektif dan memicu perdebatan bolak-balik antara tim HR dan user divisi saat menentukan siapa yang layak diwawancarai.',
    benefitTitle: 'Keputusan cepat, transparan & mudah disepakati',
    benefit:
      'Hiring Manager langsung memahami alasan di balik urutan prioritas kandidat tanpa harus membaca ulang puluhan CV dari awal.',
    featureTitle: 'Papan Peringkat & Klasifikasi Tier Kandidat',
    features: [
      'Mengelompokkan pelamar secara jelas ke dalam kategori: Sangat Direkomendasikan, Layak Wawancara, Cadangan, dan Belum Sesuai',
      'Menampilkan ringkasan kelebihan, kekurangan, serta poin yang perlu dikonfirmasi saat interview',
      'Mempermudah kolaborasi HR dan user divisi dalam memilih shortlist',
    ],
  },
  {
    number: '05',
    caseId: 'bgc',
    icon: ShieldCheck,
    problemTitle: 'Kekhawatiran privasi data & risiko reputasi kandidat',
    problem:
      'Pemeriksaan latar belakang sembarangan berisiko melanggar regulasi perlindungan data pribadi (UU PDP) dan salah menilai kandidat akibat informasi tanpa konteks.',
    benefitTitle: 'Ketenangan hukum & penilaian yang adil bagi kandidat',
    benefit:
      'Perusahaan terlindungi secara kepatuhan dan kandidat diperlakukan secara etis — keputusan tetap sepenuhnya berada di tangan tim HR.',
    featureTitle: 'Background Check Berbasis Consent & Verifikasi Manusia',
    features: [
      'Pengecekan jejak digital hanya berjalan setelah kandidat menyetujui tautan consent resmi (UU PDP No. 27 Tahun 2022)',
      'Temuan diberi konteks dan status tinjauan agar tidak terjadi penolakan otomatis yang keliru',
      'Riwayat persetujuan dan keputusan HR tercatat rapi untuk kebutuhan audit',
    ],
  },
  {
    number: '06',
    caseId: 'queue',
    icon: CheckCircle2,
    problemTitle: 'Antrean macet akibat file rusak, scan, atau bahasa asing',
    problem:
      'Saat ratusan pelamar mengirim CV bersamaan, selalu ada file berpassword, hasil foto/scan buram, atau dokumen berbahasa di luar cakupan yang membuat proses terhenti.',
    benefitTitle: 'Proses tetap lancar tanpa membebani tim HR',
    benefit:
      'HR tidak perlu mengulang unggahan dari awal — file yang tidak terbaca dipisahkan otomatis agar langsung bisa ditinjau manual.',
    featureTitle: 'Antrean Pemrosesan Massal & Penyaring File Otomatis',
    features: [
      'Mendukung pemrosesan banyak CV sekaligus di latar belakang dengan status progres yang jelas',
      'File rusak, terkunci password, atau hasil gambar scan otomatis dipindahkan ke daftar tinjauan manual',
      'Deteksi bahasa otomatis memastikan penilaian hanya dijalankan pada dokumen yang didukung (Indonesia & Inggris)',
    ],
  },
] as const

export default function RekrutmenPage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo detail untuk Sigi ATS (Resume Screening & Background Check).',
  )

  return (
    <>
      {/* HERO — Matches Home layout with smooth floating Sigi ATS FE visuals */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
          <div>
            <p className="eyebrow">Produk 01 · Sigi ATS</p>
            <h1 className="t-display mt-4 text-ink">
              <span className="block">Saring CV Objektif,</span>
              <span className="block text-brand">Verifikasi Lebih Aman.</span>
            </h1>
            <p className="t-body mt-5 max-w-xl text-ink-soft">
              Dari daftar kandidat yang sudah di-screen, ringkasan hasil penilaian, hingga hasil Background Check
              berbasis persetujuan UU PDP — semua dirancang agar tim HR mengambil keputusan lebih cepat dan percaya diri.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=ats-starter" className="btn">
                Minta demo Sigi ATS
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#breakdown-ats" className="btn-outline">
                Pelajari selengkapnya
              </a>
            </div>
          </div>

          {/* 3 Floating Sigi ATS Frontend Visuals: Daftar Kandidat, Hasil Screen, Hasil Background Check */}
          <div className="anim-hero-rise relative mx-auto w-full max-w-[660px] pb-6 pt-2 sm:pb-10">
            {/* Horizontal aligned benefit pills */}
            <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
              {[
                { dot: 'bg-brand', text: 'Daftar kandidat terurut' },
                { dot: 'bg-accent-purple', text: 'Alasan skor transparan' },
                { dot: 'bg-ok', text: 'BGC wajib consent UU PDP' },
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
              {/* Main Visual 1: Daftar Kandidat / Dashboard Sigi ATS */}
              <div
                className="anim-float relative z-10 w-[86%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)]"
                style={{ animationDuration: '5.6s' }}
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-sky/70 px-3.5 py-2">
                  <span className="text-[10px] font-bold text-accent-deep">Daftar Kandidat &amp; Screening</span>
                  <span className="h-2 w-2 rounded-full bg-ok" />
                </div>
                <img
                  src="/screenshots/sigi-ats-dashboard.png"
                  alt="Tampilan asli daftar kandidat dan dashboard screening Sigi ATS"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {/* Overlapping Visual 2: Hasil Background Check */}
              <div
                className="anim-float relative z-20 -mt-14 ml-auto mr-0 w-[62%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_55px_-24px_rgba(26,168,157,0.38)] sm:-mt-20"
                style={{ animationDuration: '6.3s', animationDelay: '0.8s' }}
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-cyan/80 px-3 py-1.5">
                  <span className="text-[10px] font-bold text-ok">Hasil Background Check</span>
                  <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] font-semibold text-ok">UU PDP</span>
                </div>
                <img
                  src="/screenshots/sigi-bgc-overview.png"
                  alt="Tampilan asli hasil Background Check dan status persetujuan pada Sigi ATS"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {/* Overlapping Visual 3: Ringkasan Hasil Screening CV */}
              <div
                className="anim-float absolute -left-2 bottom-4 z-30 hidden w-[215px] rounded-2xl border border-line bg-paper p-3.5 shadow-[0_22px_50px_-24px_rgba(17,17,20,0.35)] sm:block"
                style={{ animationDuration: '5s', animationDelay: '0.4s' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent-deep">Hasil Screening</span>
                  <span className="rounded-full bg-tint-cyan px-2 py-0.5 text-[10px] font-bold text-ok">Layak</span>
                </div>
                <div className="mt-2 space-y-1.5 text-[11px]">
                  <div className="flex justify-between rounded-lg bg-tint-sky/70 px-2.5 py-1">
                    <span className="text-ink-soft">Keahlian</span>
                    <span className="font-bold text-ink">Sesuai</span>
                  </div>
                  <div className="flex justify-between rounded-lg bg-tint-sky/70 px-2.5 py-1">
                    <span className="text-ink-soft">Pengalaman</span>
                    <span className="font-bold text-ink">Memenuhi</span>
                  </div>
                  <div className="flex justify-between rounded-lg bg-tint-cyan/60 px-2.5 py-1">
                    <span className="text-ink-soft">Red Flags</span>
                    <span className="font-bold text-ok">Bersih</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BREAKDOWN DETAIL: PROBLEM (Orange) -> BENEFIT (Blue) -> FITUR SIGI ATS (Green) */}
      <section id="breakdown-ats" className="bg-paper py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="eyebrow">Bedah Kemampuan Sigi ATS</p>
            <h2 className="t-head mt-2 text-ink">
              Setiap masalah HR diterjemahkan menjadi benefit &amp; fitur nyata
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Dirancang untuk orang HR non-IT: tidak ada rumus rumit yang perlu dipelajari, fokus pada kejelasan hasil
              dan kemudahan mengambil keputusan.
            </p>
          </div>

          <div className="mt-14 space-y-20">
            {ATS_BREAKDOWNS.map((item, idx) => {
              const Icon = item.icon
              const reverse = idx % 2 === 1
              return (
                <article
                  key={item.number}
                  data-reveal
                  className="grid items-center gap-10 lg:grid-cols-12"
                >
                  <div className={reverse ? 'space-y-4 lg:order-2 lg:col-span-6' : 'space-y-4 lg:col-span-6'}>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-sky text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Kasus {item.number}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm">
                      {/* Problem — Pastel Orange */}
                      <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">Problem</p>
                        <h3 className="mt-1.5 text-base font-bold text-ink">{item.problemTitle}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink-soft">{item.problem}</p>
                      </div>

                      {/* Benefit — Pastel Blue */}
                      <div className="rounded-2xl border border-brand/30 bg-tint-sky p-5">
                        <p className="eyebrow">Benefit / Masalah yang Hilang</p>
                        <h3 className="mt-1.5 text-base font-bold text-ink">{item.benefitTitle}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink">{item.benefit}</p>
                      </div>

                      {/* Features — Pastel Green */}
                      <div className="rounded-2xl border border-ok/35 bg-tint-cyan p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-ok">Fitur Sigi ATS</p>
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

                  <div className={reverse ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'}>
                    <AtsCaseVisual caseId={item.caseId} />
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
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        />
        <div className="container-page relative text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Sigi ATS</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap melihat hasil Sigi ATS pada lowongan nyata Anda?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Jadwalkan demo singkat 20 menit bersama tim kami atau hubungi langsung lewat WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=ats-starter" className="btn-on-dark">
              Minta demo Sigi ATS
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
