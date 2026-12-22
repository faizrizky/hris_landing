'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, FileText, ShieldCheck, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    id: 'problem',
    label: '01 · Problem',
    accent: 'text-accent-orange',
    bgPastel: 'bg-tint-peach border-accent-orange/30',
    ringActive: 'border-accent-orange bg-tint-peach shadow-[0_18px_48px_-28px_rgba(242,115,59,0.45)]',
    title: 'Tsunami CV & bias format saat lowongan dibuka',
    body: 'HR harus membaca ratusan bundel CV satu per satu. Kandidat berkualitas sering terlewat karena layout kreatif, sementara keyword stuffing justru lolos.',
  },
  {
    id: 'bridge',
    label: '02 · Solusi',
    accent: 'text-accent-deep',
    bgPastel: 'bg-tint-sky border-brand/30',
    ringActive: 'border-brand bg-tint-sky shadow-[0_18px_48px_-28px_rgba(22,104,184,0.45)]',
    title: 'Upload batch CV, skoring otomatis & cek jejak digital',
    body: 'Cukup unggah banyak CV sekaligus di Sigi ATS. Sistem langsung mengurutkan kandidat berdasarkan 9 metrik deterministik dan menandai status persetujuan Background Check.',
  },
  {
    id: 'case',
    label: '03 · Ilustrasi Case Study',
    accent: 'text-ok',
    bgPastel: 'bg-tint-cyan border-ok/35',
    ringActive: 'border-ok bg-tint-cyan shadow-[0_18px_48px_-28px_rgba(26,168,157,0.4)]',
    title: '1 kandidat ditinjau lengkap: skor, alasan & hasil BGC',
    body: 'Pada simulasi 150 CV Customer Service (±7,5 jam bila manual), HR cukup membuka kandidat teratas untuk melihat rincian skor, gap skill, serta hasil verifikasi jejak digital yang wajib ditinjau manusia.',
  },
] as const

type StepId = (typeof STEPS)[number]['id']

function VisualProblem() {
  const files = [
    { name: 'CV_Pelamar_01_Canva.pdf', tag: 'Format 2 kolom' },
    { name: 'CV_Pelamar_02_Scan.pdf', tag: 'Dokumen scan' },
    { name: 'CV_Pelamar_03_Word.docx', tag: 'Keyword padat' },
    { name: 'CV_Pelamar_04_CS.pdf', tag: 'Belum dibaca' },
    { name: 'CV_Pelamar_05_Ref.pdf', tag: 'Belum dibaca' },
  ]
  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(17,17,20,0.2)]">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-wait">Inbox Rekrutmen</p>
          <p className="mt-0.5 text-base font-bold text-ink">150+ Bundel CV Menumpuk</p>
        </div>
        <span className="rounded-full bg-tint-peach px-3 py-1 text-xs font-bold text-wait">
          ±7,5 jam manual
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {files.map((f, i) => (
          <div
            key={f.name}
            className="flex items-center justify-between rounded-xl border border-line bg-tint-sky/35 px-3.5 py-2.5 text-xs"
            style={{ transform: `translateX(${i % 2 === 0 ? '0px' : '4px'})` }}
          >
            <span className="flex items-center gap-2 font-medium text-ink">
              <FileText className="h-4 w-4 shrink-0 text-ink-soft" />
              {f.name}
            </span>
            <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
              {f.tag}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-ink-soft">+ 145 file CV lain menunggu disortir satu per satu…</p>
    </div>
  )
}

function VisualBridge() {
  const candidates = [
    { name: 'Kandidat A', role: 'Customer Service', score: '88', bgc: 'Consent OK', tone: 'text-ok bg-tint-cyan' },
    { name: 'Kandidat B', role: 'Customer Service', score: '81', bgc: 'Menunggu Consent', tone: 'text-wait bg-tint-peach' },
    { name: 'Kandidat C', role: 'Customer Service', score: '74', bgc: 'Belum Dicek', tone: 'text-ink-soft bg-tint-sky' },
    { name: 'Kandidat D', role: 'Customer Service', score: '58', bgc: 'Perlu Review', tone: 'text-accent-deep bg-tint-lavender' },
  ]
  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)]">
      <div className="flex items-center justify-between rounded-2xl border border-dashed border-brand/50 bg-tint-sky/60 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-paper">
            <Upload className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-ink">Upload Batch CV (PDF / DOCX)</p>
            <p className="text-[11px] text-ink-soft">150 file diproses · Duplikat tidak memotong kuota</p>
          </div>
        </div>
        <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-bold text-ok">Selesai</span>
      </div>

      <div className="mt-4 space-y-2.5">
        {candidates.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between gap-2 rounded-xl border border-line px-3.5 py-2.5 text-xs"
          >
            <div>
              <p className="font-bold text-ink">{c.name}</p>
              <p className="text-[11px] text-ink-soft">{c.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${c.tone}`}>{c.bgc}</span>
              <span className="w-12 rounded-full bg-ink py-0.5 text-center text-[11px] font-bold text-paper">
                {c.score}/100
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function VisualCase() {
  const metrics = [
    { label: 'Relevansi Skill', val: '88%' },
    { label: 'Pengalaman Kerja', val: '85%' },
    { label: 'Konsistensi Tanggal', val: '92%' },
    { label: 'Kelengkapan Info', val: '90%' },
  ]
  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(26,168,157,0.3)]">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ok">Hasil Screening &amp; Jejak Digital</p>
          <p className="mt-0.5 text-base font-bold text-ink">Kandidat A · Shortlist Interview</p>
        </div>
        <span className="rounded-full bg-tint-cyan px-3.5 py-1 text-sm font-extrabold text-ok">88 / 100</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl bg-tint-sky/60 p-3">
            <div className="text-[11px] text-ink-soft">{m.label}</div>
            <div className="mt-0.5 text-base font-extrabold text-ink">{m.val}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-ok/30 bg-tint-cyan/50 p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-ok">
          <ShieldCheck className="h-4 w-4" />
          Ringkasan Jejak Digital (Consent UU PDP: Disetujui)
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
          Tidak ditemukan indikasi risiko berat pada sumber publik yang dicek.{' '}
          <strong className="text-ink">Status akhir: Direkomendasikan untuk verifikasi HR.</strong>
        </p>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-ink-soft">
        <CheckCircle2 className="h-3.5 w-3.5 text-ok" />
        Ilustrasi laporan Sigi ATS (tanpa data pribadi nyata)
      </div>
    </div>
  )
}

function StepVisual({ step }: { step: StepId }) {
  if (step === 'problem') return <VisualProblem />
  if (step === 'bridge') return <VisualBridge />
  return <VisualCase />
}

export function SigiAtsStory() {
  const [active, setActive] = useState<StepId>('problem')
  const cardRefs = useRef<Record<StepId, HTMLButtonElement | null>>({
    problem: null,
    bridge: null,
    case: null,
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-step-id') as StepId | null
            if (id) setActive(id)
          }
        })
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 },
    )

    STEPS.forEach((s) => {
      const el = cardRefs.current[s.id]
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div>
      {/* Desktop: Sticky scroll-linked (3 vertical cards on left, smooth swapping visual on right) */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          {STEPS.map((step) => {
            const isActive = active === step.id
            return (
              <button
                key={step.id}
                ref={(el) => {
                  cardRefs.current[step.id] = el
                }}
                type="button"
                data-step-id={step.id}
                onClick={() => setActive(step.id)}
                className={cn(
                  'block w-full rounded-3xl border p-6 text-left transition-all duration-300',
                  isActive
                    ? step.ringActive
                    : cn(step.bgPastel, 'opacity-75 hover:opacity-100'),
                )}
              >
                <p className={cn('text-xs font-bold uppercase tracking-wider', step.accent)}>{step.label}</p>
                <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </button>
            )
          })}
        </div>

        <div className="sticky top-28 lg:col-span-7">
          <div className="anim-float" style={{ animationDuration: '6.2s' }}>
            <div key={active} className="anim-hero-rise">
              <StepVisual step={active} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean vertical flow (card -> visual paired naturally) */}
      <div className="space-y-8 lg:hidden">
        {STEPS.map((step) => (
          <div key={step.id} className="space-y-4">
            <div className={cn('rounded-3xl border p-5', step.bgPastel)}>
              <p className={cn('text-xs font-bold uppercase tracking-wider', step.accent)}>{step.label}</p>
              <h3 className="mt-1.5 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
            <StepVisual step={step.id} />
          </div>
        ))}
      </div>
    </div>
  )
}
