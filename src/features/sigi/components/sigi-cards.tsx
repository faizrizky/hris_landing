import { MotionSection } from './motion-section'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { toneOf, type SigiBlock } from './block-props'
import { SectionHeading } from './section-heading'

type CardsProps = SigiBlock<'sigiCards'>

export function SigiCards({ variant, tone, anchor, header, items }: CardsProps) {
  const isStats = variant === 'stats'

  return (
    <MotionSection id={anchor ?? undefined} className={`py-16 md:py-20 ${toneOf(tone).bg}`}>
      <div className="container">
        <SectionHeading header={header} isCentered={!isStats} />
        <div className={`mt-10 grid gap-5 ${variant === 'products' ? 'lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
          {(items ?? []).map((item, index) => {
            const itemTone = toneOf(item.tone)
            const body = (
              <>
                {item.eyebrow && <p className={`eyebrow ${itemTone.text}`}>{item.eyebrow}</p>}
                <h3 className={isStats ? 'text-3xl font-extrabold tracking-tight text-accent-deep' : 'mt-1 text-xl font-bold text-ink'}>
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                {item.note && <p className="mt-3 text-xs font-medium text-ink-soft">{item.note}</p>}
                {item.linkLabel && (
                  <span className={`mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold ${itemTone.text}`}>
                    {item.linkLabel} <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </>
            )
            const className = `flex h-full flex-col rounded-3xl border border-line p-6 ${itemTone.bg}`

            return (
              <div key={item.id ?? index} data-gsap-reveal>
                {item.href ? (
              <Link href={item.href} className={`${className} transition hover:-translate-y-1 hover:border-brand/50`}>
                {body}
              </Link>
            ) : (
              <div className={className}>
                {body}
              </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </MotionSection>
  )
}
