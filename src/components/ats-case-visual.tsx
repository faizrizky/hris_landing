'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, FileWarning, ShieldCheck, SlidersHorizontal, Sparkles, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'

export type AtsCaseId = 'tsunami' | 'redflags' | 'preset' | 'tier' | 'bgc' | 'queue'

const STEP_LABELS: Record<AtsCaseId, readonly [string, string, string]> = {
  tsunami: ['Upload PDF/DOCX', 'Baca struktur CV', 'Urutkan otomatis'],
  redflags: ['Periksa riwayat', 'Deteksi tanda bahaya', 'Siapkan poin interview'],
  preset: ['Pilih level posisi', 'Aktifkan syarat wajib', 'Saring adil'],
  tier: ['Papan peringkat', 'Alasan jelas', 'Sepakati shortlist'],
  bgc: ['Kirim link consent', 'Cek sumber publik', 'Verifikasi HR'],
  queue: ['Antrean berjalan', 'Filter file rusak', 'Lanjut tinjau manual'],
}

export function AtsCaseVisual({ caseId }: { caseId: AtsCaseId }) {
  const [step, setStep] = useState(0)

  // Auto-cycle smoothly like a crisp, lightweight GIF (zero video/GIF bloat!)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 3)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  const labels = STEP_LABELS[caseId]

  return (
    <div className="anim-float rounded-3xl border border-line bg-paper p-5 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.3)] md:p-6">
      {/* Mini animated step bar (click to jump) */}
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-line pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {labels.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition',
                step === idx ? 'bg-ink text-paper' : 'bg-tint-sky text-ink-soft hover:text-ink',
              )}
            >
              {idx + 1}. {label}
            </button>
          ))}
        </div>
      </div>

      {/* Case-specific live animated preview */}
      {caseId === 'tsunami' && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 rounded-2xl bg-tint-sky/70 p-3 text-xs">
            <Upload className="h-4 w-4 shrink-0 text-brand" />
            <span className="font-semibold text-ink">
              {step === 0
                ? '150 file PDF & DOCX masuk sekaligus…'
                : step === 1
                  ? 'Membaca kompetensi tanpa bias layout 2 kolom…'
                  : 'Urutan kandidat terbaik siap ditinjau HR'}
            </span>
          </div>
          {[
            { name: 'CV Desain 2 Kolom', state: step === 2 ? 'Terurut #1' : 'Terbaca', ok: step === 2 },
            { name: 'CV Standar PDF', state: step === 2 ? 'Terurut #2' : 'Terbaca', ok: step === 2 },
            { name: 'CV Keyword Stuffing', state: step === 2 ? 'Diturunkan' : 'Diperiksa', ok: false },
          ].map((row) => (
            <div
              key={row.name}
              className={cn(
                'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition',
                row.ok ? 'border-ok/40 bg-tint-cyan/50' : 'border-line bg-paper',
              )}
            >
              <span className="font-medium text-ink">{row.name}</span>
              <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-bold', row.ok ? 'bg-paper text-ok' : 'bg-tint-sky text-ink-soft')}>
                {row.state}
              </span>
            </div>
          ))}
        </div>
      )}

      {caseId === 'redflags' && (
        <div className="space-y-2.5">
          {[
            { label: 'Indikasi pindah kerja singkat (Job Hopping)', active: step === 0, state: 'Aktif' },
            { label: 'Minim bukti dampak / pencapaian terukur', active: step === 1, state: 'Aktif' },
            { label: 'Rasio salah ketik & keringkasan CV', active: step === 2, state: 'Aktif' },
          ].map((flag) => (
            <div
              key={flag.label}
              className={cn(
                'flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs transition',
                flag.active ? 'border-accent-orange bg-tint-peach' : 'border-line bg-paper',
              )}
            >
              <div className="flex items-center gap-2">
                <SlidersHorizontal className={cn('h-4 w-4 shrink-0', flag.active ? 'text-accent-orange' : 'text-ink-soft')} />
                <span className="font-semibold text-ink">{flag.label}</span>
              </div>
              <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-bold text-accent-orange">
                {flag.state}
              </span>
            </div>
          ))}
          <p className="pt-1 text-center text-[11px] text-ink-soft">
            HR cukup mengaktifkan / mematikan toggle sesuai kebutuhan posisi.
          </p>
        </div>
      )}

      {caseId === 'preset' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {['Entry-Level', 'Junior / Mid', 'Senior / Manager', 'Profesi Berlisensi'].map((p, idx) => (
              <div
                key={p}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition',
                  idx === (step % 4) || (step === 2 && idx === 3)
                    ? 'border-brand bg-tint-sky text-accent-deep'
                    : 'border-line bg-paper text-ink-soft',
                )}
              >
                {p}
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-tint-cyan/60 p-3.5 text-xs text-ink">
            <strong>{step === 2 ? 'Aturan Wajib (Knock-Out):' : 'Penyesuaian Otomatis:'}</strong>{' '}
            {step === 0
              ? 'Untuk Entry-Level, pendidikan & potensi skill dasar mendapat porsi lebih besar.'
              : step === 1
                ? 'Untuk Senior/Manager, pengalaman & dampak bisnis menjadi prioritas utama.'
                : 'Kandidat tanpa lisensi wajib (Akuntansi / Medis / Hukum / K3) otomatis ditandai.'}
          </div>
        </div>
      )}

      {caseId === 'tier' && (
        <div className="space-y-2.5">
          {[
            { tier: 'Sangat Direkomendasikan', tone: 'bg-tint-cyan text-ok border-ok/35', idx: 0 },
            { tier: 'Layak Wawancara', tone: 'bg-tint-sky text-accent-deep border-brand/30', idx: 1 },
            { tier: 'Cadangan', tone: 'bg-tint-lavender text-accent-purple border-accent-purple/30', idx: 2 },
            { tier: 'Belum Sesuai', tone: 'bg-tint-peach text-accent-orange border-accent-orange/30', idx: 3 },
          ].map((t) => (
            <div
              key={t.tier}
              className={cn(
                'flex items-center justify-between rounded-2xl border px-4 py-2.5 text-xs font-bold transition',
                t.tone,
                step === t.idx && 'scale-[1.02] shadow-sm',
              )}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" />
                {t.tier}
              </span>
              <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] text-ink">Siap dibahas</span>
            </div>
          ))}
        </div>
      )}

      {caseId === 'bgc' && (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-2xl border border-line">
            <img
              src="/screenshots/sigi-bgc-overview.png"
              alt="Tampilan asli modul Background Check UU PDP Sigi ATS"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-ok/30 bg-tint-cyan/60 px-3.5 py-2.5 text-xs text-ink">
            <ShieldCheck className="h-4 w-4 shrink-0 text-ok" />
            <span>
              {step === 0
                ? 'Langkah 1: Kandidat menerima link persetujuan UU PDP.'
                : step === 1
                  ? 'Langkah 2: Pengecekan hanya berjalan setelah Consent disetujui.'
                  : 'Langkah 3: Temuan wajib ditinjau manusia (bukan penolakan otomatis).'}
            </span>
          </div>
        </div>
      )}

      {caseId === 'queue' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-xl bg-tint-sky/70 px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-ink">Progres Antrean Batch CV</span>
            <span className="font-bold text-accent-deep">{step === 0 ? '42%' : step === 1 ? '78%' : '100%'}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-tint-sky">
            <div
              className="h-full rounded-full bg-brand transition-all duration-700"
              style={{ width: step === 0 ? '42%' : step === 1 ? '78%' : '100%' }}
            />
          </div>
          <div className="grid gap-2 pt-1 text-xs sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-xl border border-ok/30 bg-tint-cyan/50 p-3">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
              <span className="font-medium text-ink">PDF/DOCX Valid (ID/EN)</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-accent-orange/30 bg-tint-peach p-3">
              <FileWarning className="h-4 w-4 shrink-0 text-accent-orange" />
              <span className="font-medium text-ink">Rusak/Scan → Manual</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
