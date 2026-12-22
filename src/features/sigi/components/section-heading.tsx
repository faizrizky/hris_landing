interface SectionHeadingProps {
  header: { eyebrow?: string | null; title: string; description?: string | null }
  isCentered?: boolean
  eyebrowClassName?: string
}

export function SectionHeading({ header, isCentered = true, eyebrowClassName = 'text-accent-deep' }: SectionHeadingProps) {
  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {header.eyebrow && <p data-gsap-reveal className={`eyebrow ${eyebrowClassName}`}>{header.eyebrow}</p>}
      <h2 data-gsap-reveal className="t-head mt-2 text-ink">{header.title}</h2>
      {header.description && <p data-gsap-reveal className="t-body mt-3 text-ink-soft">{header.description}</p>}
    </div>
  )
}
