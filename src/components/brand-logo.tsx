export function BrandLogo({ name = 'SigiHR', tone = 'dark' }: { name?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/sigi-mark.png"
        alt="Logo SigiHR"
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 rounded-[7px] object-contain"
      />
      <span
        className={`text-lg font-extrabold tracking-tight ${
          tone === 'light' ? 'text-paper' : 'text-ink'
        }`}
      >
        {name}
      </span>
    </span>
  )
}
