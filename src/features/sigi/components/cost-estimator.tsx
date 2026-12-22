'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

interface CostEstimatorProps {
  title: string
  description?: string | null
  plans: { name: string; rate: number }[]
  action: { label: string; href: string } | null
}

function getVolumeDiscount(employees: number): { rate: number; label: string } {
  if (employees > 500) return { rate: 0.2, label: 'Diskon Volume 20% (500+ karyawan)' }
  if (employees > 250) return { rate: 0.15, label: 'Diskon Volume 15% (251–500 karyawan)' }
  if (employees > 100) return { rate: 0.1, label: 'Diskon Volume 10% (101–250 karyawan)' }
  return { rate: 0, label: 'Harga standar (10–100 karyawan)' }
}

export function CostEstimator({ title, description, plans, action }: CostEstimatorProps) {
  const [employees, setEmployees] = useState(120)
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual')
  const [planIndex, setPlanIndex] = useState(plans.length - 1)

  const plan = plans[planIndex]
  if (!plan) return null

  const billableEmployees = Math.max(10, employees)
  const baseMonthly = billableEmployees * plan.rate
  const volume = getVolumeDiscount(billableEmployees)
  const afterVolume = baseMonthly * (1 - volume.rate)
  const annualFactor = billing === 'annual' ? 0.85 : 1
  const finalMonthly = Math.round(afterVolume * annualFactor)
  const totalSaved = Math.round(baseMonthly - finalMonthly)

  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-34px_rgba(22,104,184,0.28)] md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-ink">{title}</h3>
          <p className="mt-1 text-sm text-ink-soft">
            {description}
          </p>
        </div>
        <div className="inline-flex rounded-full border border-line bg-tint-sky p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={
              billing === 'monthly'
                ? 'rounded-full bg-paper px-3.5 py-2 text-ink shadow-sm'
                : 'px-3.5 py-2 text-ink-soft'
            }
          >
            Bulanan
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={
              billing === 'annual'
                ? 'rounded-full bg-ink px-3.5 py-2 text-white shadow-sm'
                : 'px-3.5 py-2 text-ink-soft'
            }
          >
            Tahunan (-15%)
          </button>
        </div>
      </div>

      {/* Volume discount tier buttons (clickable to jump slider & price!) */}
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        {[
          { label: '10–100: Normal', target: 50, active: employees <= 100 },
          { label: '101–250: Diskon 10%', target: 150, active: employees > 100 && employees <= 250 },
          { label: '251–500: Diskon 15%', target: 350, active: employees > 250 && employees <= 500 },
          { label: '501+: Diskon 20%', target: 600, active: employees > 500 },
        ].map((tier) => (
          <button
            key={tier.label}
            type="button"
            onClick={() => setEmployees(tier.target)}
            aria-pressed={tier.active}
            className={
              tier.active
                ? 'rounded-full border border-brand bg-tint-sky px-3 py-1.5 font-bold text-accent-deep transition'
                : 'rounded-full border border-line bg-paper px-3 py-1.5 font-medium text-ink-soft transition hover:border-brand/50 hover:text-ink'
            }
          >
            {tier.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label htmlFor="emp-range" className="flex items-center justify-between text-sm font-semibold text-ink">
              <span>Jumlah Karyawan</span>
              <span className="rounded-full bg-tint-sky px-3 py-0.5 text-accent-deep">
                {employees} karyawan
              </span>
            </label>
            <input
              id="emp-range"
              type="range"
              min={10}
              max={750}
              step={10}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="mt-3 w-full accent-[#2490ef]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-ink-soft">
              <span>10</span>
              <span>100</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
            </div>
          </div>

          <div>
            <label htmlFor="plan-select" className="block text-sm font-semibold text-ink">
              Pilih paket (harga per karyawan / bulan)
            </label>
            <select
              id="plan-select"
              value={planIndex}
              onChange={(e) => setPlanIndex(Number(e.target.value))}
              className="field mt-2"
            >
              {plans.map((p, index) => (
                <option key={p.name} value={index}>
                  {p.name} — {formatRupiah(p.rate)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-3xl bg-ink p-6 text-white">
          <div className="flex items-center justify-between gap-2 text-xs text-white/65">
            <span className="uppercase tracking-[0.1em]">Estimasi per Bulan</span>
            {volume.rate > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold text-white">
                <Sparkles className="h-3 w-3" />
                Hemat {Math.round(volume.rate * 100)}%
              </span>
            )}
          </div>

          <div className="mt-2 text-3xl font-extrabold">{formatRupiah(finalMonthly)}</div>

          <div className="mt-2 space-y-1 text-xs text-white/75">
            <p>
              Harga dasar: <span className={totalSaved > 0 ? 'line-through' : ''}>{formatRupiah(baseMonthly)}</span>
            </p>
            <p>{volume.label}</p>
            {billing === 'annual' && <p>+ Tambahan hemat 15% pembayaran tahunan.</p>}
            {totalSaved > 0 && (
              <p className="font-semibold text-accent-teal">Total hemat {formatRupiah(totalSaved)} / bulan</p>
            )}
          </div>

          {action && (
            <Link href={action.href} className="btn btn-on-dark mt-5 w-full">
              {action.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
