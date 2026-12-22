import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import { CALCULATORS, UPCOMING_CALCULATORS } from '@/features/tools/registry'

export const metadata: Metadata = {
  title: 'Kalkulator HR Gratis — SigiHR Tools',
  description:
    'Kumpulan kalkulator HR gratis untuk membantu tim HR menghitung hemat waktu screening CV, lembur, THR, upah harian, PKWT, pesangon, cuti proporsional, bonus, cost per hire, dan turnover.',
  alternates: { canonical: '/tools' },
}

const ACCENTS = [
  { bg: 'bg-tint-sky', dot: 'bg-brand', text: 'text-accent-deep' },
  { bg: 'bg-tint-lavender', dot: 'bg-accent-purple', text: 'text-accent-purple' },
  { bg: 'bg-tint-cyan', dot: 'bg-ok', text: 'text-ok' },
  { bg: 'bg-tint-peach', dot: 'bg-accent-orange', text: 'text-accent-orange' },
] as const

export default function ToolsPage() {
  return (
    <>
      {/* Hero with floating PanelVisual chips matching baseline */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-lavender/75 via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[460px] w-[460px] rounded-full bg-accent-purple/15 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Tools Gratis</p>
            <h1 className="t-display mt-4 text-ink">
              <span className="block">Kalkulator HR,</span>
              <span className="block text-brand">langsung pakai.</span>
            </h1>
            <p className="t-body mt-5 max-w-xl text-ink-soft">
              Hitung otomatis tanpa daftar dan tanpa tombol ribet. Hasil, rumus, dan dasar ketentuannya tampil
              seketika saat Anda mengetik.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#daftar-kalkulator" className="btn">
                Pilih kalkulator
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/demo?interest=suite-enterprise" className="btn-outline">
                Coba Ekosistem SigiHR
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="anim-float rounded-3xl border border-line bg-tint-lavender p-6 shadow-[0_24px_60px_-34px_rgba(123,123,240,0.45)] md:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-accent-purple shadow-sm">
                  <Calculator className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink">{CALCULATORS.length} Kalkulator Siap Pakai</p>
                  <p className="text-xs text-ink-soft">Live calculation · Dasar hukum Indonesia</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {CALCULATORS.map((calc, idx) => (
                  <span
                    key={calc.slug}
                    className="anim-float rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink shadow-sm"
                    style={{ animationDuration: `${4.6 + (idx % 4) * 0.55}s`, animationDelay: `${(idx % 3) * 0.25}s` }}
                  >
                    {calc.title.replace(/^Kalkulator /, '')}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AccentCard Grid matching baseline ToolsListBlock */}
      <section id="daftar-kalkulator" className="bg-paper py-16 md:py-20">
        <div className="container-page" data-reveal>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CALCULATORS.map((calculator, index) => {
              const accent = ACCENTS[index % ACCENTS.length]
              return (
                <li key={calculator.slug}>
                  <Link
                    href={`/tools/${calculator.slug}`}
                    className={`group flex h-full flex-col rounded-3xl border border-line/80 ${accent.bg} p-6 transition hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-28px_rgba(17,17,20,0.28)]`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                    </div>
                    <h2 className="mt-4 text-lg font-extrabold text-ink">{calculator.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{calculator.summary}</p>
                    <span className={`mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold ${accent.text}`}>
                      Buka kalkulator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              )
            })}

            {UPCOMING_CALCULATORS.map((calculator, index) => {
              const accent = ACCENTS[(CALCULATORS.length + index) % ACCENTS.length]
              return (
                <li key={calculator.slug} className="opacity-80">
                  <div className={`flex h-full flex-col rounded-3xl border border-line/80 ${accent.bg} p-6`}>
                    <div className="flex items-center justify-between">
                      <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                      <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft">
                        Segera hadir
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-extrabold text-ink">{calculator.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{calculator.summary}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
