interface ListCardProps {
  title?: string | null
  productLabel?: string | null
  rows: { id?: string | null; title?: string | null; meta?: string | null; badge?: string | null }[]
}

export function ListCard({ title, productLabel, rows }: ListCardProps) {
  return (
    <div data-enter="tilt" className="w-full max-w-md rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)]">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="text-sm font-bold text-ink">{title}</span>
        {productLabel && (
          <span className="rounded-full bg-tint-sky px-2.5 py-0.5 text-[10px] font-bold text-accent-deep">{productLabel}</span>
        )}
      </div>
      <div className="mt-4 space-y-3">
        {rows.map((row, index) => (
          <div
            key={row.id ?? index}
            className="flex items-center justify-between gap-2 rounded-2xl border border-line/80 bg-tint-sky/40 px-4 py-3 text-xs"
          >
            <div>
              <p className="font-bold text-ink">{row.title}</p>
              <p className="text-[11px] text-ink-soft">{row.meta}</p>
            </div>
            <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-semibold text-ok">{row.badge}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
