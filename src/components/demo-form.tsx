'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { contactSchema, type ContactField } from '@/lib/contact-schema'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

const INTEREST_OPTIONS = [
  { value: 'suite-enterprise', label: 'Sigi Suite — All Bundle (ATS + HR + Mobile)' },
  { value: 'ats-starter', label: 'Sigi ATS (Resume Screening & Background Check)' },
  { value: 'hris-mobile', label: 'Sigi HR + Sigi Mobile (Core HRIS & Aplikasi)' },
  { value: 'sigi-hr', label: 'Sigi HR (Core HRIS)' },
  { value: 'sigi-mobile', label: 'Sigi Mobile (Absensi Wajah & Approval)' },
]

const FIELD_ERROR: Partial<Record<ContactField, string>> = {
  fullName: 'Isi nama lengkap minimal 2 huruf.',
  organization: 'Isi nama perusahaan Anda.',
  email: 'Masukkan alamat email kerja yang valid.',
  phone: 'Masukkan nomor WhatsApp 8–15 angka (boleh diawali +).',
  message: 'Pesan terlalu panjang (maksimal 2000 karakter).',
}

const cleanPhone = (value: string) => {
  const trimmed = value.trimStart()
  return ((trimmed.startsWith('+') ? '+' : '') + trimmed.replace(/\D/g, '')).slice(0, 16)
}

export function DemoForm({ initialInterest = 'suite-enterprise' }: { initialInterest?: string }) {
  const validInitial = INTEREST_OPTIONS.some((o) => o.value === initialInterest)
    ? initialInterest
    : 'suite-enterprise'

  const [startedAt] = useState(() => Date.now())
  const [interest, setInterest] = useState(validInitial)
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [result, setResult] = useState<{ mode: 'cms' | 'whatsapp' | 'accepted'; waUrl: string } | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return
    setServerError(null)

    const formData = new FormData(e.currentTarget)
    const raw = {
      fullName: String(formData.get('fullName') ?? ''),
      organization: String(formData.get('organization') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      employeeCount: String(formData.get('employeeCount') ?? ''),
      industry: String(formData.get('industry') ?? ''),
      interest: String(formData.get('interest') ?? ''),
      message: String(formData.get('message') ?? ''),
    }
    const website = String(formData.get('website') ?? '')

    const parsed = contactSchema.safeParse(raw)
    if (!parsed.success) {
      const nextErrors: Partial<Record<ContactField, string>> = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactField | undefined
        if (key && !nextErrors[key]) {
          nextErrors[key] = FIELD_ERROR[key] ?? 'Periksa kembali isian ini.'
        }
      }
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitting(true)

    const selectedLabel =
      INTEREST_OPTIONS.find((o) => o.value === parsed.data.interest)?.label ?? parsed.data.interest
    const waUrl = buildWhatsAppUrl(
      [
        `Halo tim SigiHR, saya ingin menjadwalkan demo.`,
        `• Nama: ${parsed.data.fullName}`,
        `• Perusahaan: ${parsed.data.organization}`,
        `• Email: ${parsed.data.email}`,
        `• WhatsApp: ${parsed.data.phone}`,
        parsed.data.employeeCount ? `• Jumlah Karyawan: ${parsed.data.employeeCount}` : null,
        `• Kebutuhan: ${selectedLabel}`,
        parsed.data.message ? `• Catatan: ${parsed.data.message}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    )

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website, startedAt }),
      })

      if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { fields?: ContactField[] }
        const nextErrors: Partial<Record<ContactField, string>> = {}
        for (const field of body.fields ?? []) {
          nextErrors[field] = FIELD_ERROR[field] ?? 'Periksa kembali isian ini.'
        }
        setErrors(nextErrors)
        setSubmitting(false)
        return
      }

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string }
        setServerError(body.error ?? 'Pesan belum terkirim. Silakan coba lagi atau hubungi WhatsApp.')
        setSubmitting(false)
        return
      }

      const data = (await res.json().catch(() => ({}))) as { mode?: 'cms' | 'whatsapp' | 'accepted' }
      setResult({ mode: data.mode ?? 'whatsapp', waUrl })
    } catch {
      setServerError('Koneksi terganggu. Anda tetap dapat melanjutkan langsung lewat WhatsApp di bawah.')
      setResult({ mode: 'whatsapp', waUrl })
    } finally {
      setSubmitting(false)
    }
  }

  if (result) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)] md:p-8"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-ink">
          {result.mode === 'cms' ? 'Permintaan Demo Terkirim!' : 'Permintaan Siap Dikirim!'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {result.mode === 'cms'
            ? `Data Anda sudah masuk ke tim SigiHR (${siteConfig.responseSla.toLowerCase()}). Ingin respons lebih cepat? Lanjutkan lewat WhatsApp.`
            : `Klik tombol di bawah untuk langsung meneruskan detail demo Anda ke WhatsApp tim SigiHR (${siteConfig.responseSla.toLowerCase()}).`}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={result.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-ok text-paper hover:bg-accent-deep"
          >
            <MessageCircle className="h-4 w-4" />
            Lanjutkan ke WhatsApp
          </a>
          <button type="button" onClick={() => setResult(null)} className="btn-outline">
            Ubah Data
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.24)] md:p-8"
    >
      {/* Honeypot anti-spam field matching hris_landing */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Jangan diisi
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-ink">
            Nama Lengkap <span className="text-brand">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Nadia Pratama"
            required
            className="field mt-1.5"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="organization" className="block text-sm font-semibold text-ink">
            Nama Perusahaan <span className="text-brand">*</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder="Contoh: PT Maju Bersama"
            required
            className="field mt-1.5"
          />
          {errors.organization && <p className="mt-1 text-xs font-medium text-red-600">{errors.organization}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email Kerja <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.co.id"
            required
            className="field mt-1.5"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink">
            Nomor WhatsApp <span className="text-brand">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+62812xxxxxxx"
            required
            onInput={(e) => {
              const input = e.currentTarget
              const cleaned = cleanPhone(input.value)
              if (cleaned !== input.value) input.value = cleaned
            }}
            className="field mt-1.5"
          />
          {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="interest" className="block text-sm font-semibold text-ink">
            Yang Ingin Anda Coba <span className="text-brand">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="field mt-1.5"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="employeeCount" className="block text-sm font-semibold text-ink">
            Jumlah Karyawan (Opsional)
          </label>
          <select id="employeeCount" name="employeeCount" defaultValue="" className="field mt-1.5">
            <option value="">Pilih rentang</option>
            <option value="1–25">1–25 karyawan</option>
            <option value="26–100">26–100 karyawan</option>
            <option value="101–500">101–500 karyawan</option>
            <option value="500+">500+ karyawan</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Tantangan HR yang Ingin Anda Selesaikan (Opsional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Contoh: Ingin merapikan rekrutmen, absensi karyawan lapangan, dan slip gaji dalam satu sistem..."
          className="field mt-1.5"
        />
        {errors.message && <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>}
      </div>

      {serverError && (
        <p role="alert" className="rounded-xl bg-tint-peach px-4 py-2.5 text-xs font-semibold text-accent-orange">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn w-full disabled:opacity-60">
        {submitting ? 'Mengirim…' : 'Kirim & Jadwalkan Demo'}
      </button>

      <p className="text-center text-xs text-ink-soft">
        {siteConfig.responseSla} · Tanpa kartu kredit · Data terlindungi UU PDP No. 27 Tahun 2022
      </p>
    </form>
  )
}
