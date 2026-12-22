import { MotionSection } from './motion-section'
import { CheckCircle2 } from 'lucide-react'

import { AtsCaseVisual } from './ats-case-visual'
import { toneOf, type SigiBlock } from './block-props'
import { ListCard } from './list-card'
import { PhoneShot } from './phone-shot'
import { SectionHeading } from './section-heading'

type CasesProps = SigiBlock<'sigiCases'>
type CaseItem = NonNullable<CasesProps['items']>[number]

function CaseVisual({ item, productLabel }: { item: CaseItem; productLabel: CasesProps['productLabel'] }) {
  const visual = item.visual ?? 'card'

  if (visual === 'phone') return <PhoneShot image={item.image} />
  if (visual === 'card') return <ListCard title={item.cardTitle} productLabel={productLabel} rows={item.cardItems ?? []} />

  return (
    <div data-enter="rise" className="w-full">
      <AtsCaseVisual caseId={visual} />
    </div>
  )
}

export function SigiCases({ anchor, header, tone, productLabel, items }: CasesProps) {
  const accent = toneOf(tone)

  return (
    <MotionSection id={anchor ?? undefined} className="py-16 md:py-24">
      <div className="container">
        <SectionHeading header={header} eyebrowClassName={accent.text} />
        <div className="mt-14 space-y-20">
          {(items ?? []).map((item, index) => (
            <article key={item.id ?? index} data-gsap-reveal className="grid items-center gap-10 lg:grid-cols-2">
              <div className={`space-y-3 text-sm ${index % 2 ? 'lg:order-2' : ''}`}>
                <p className={`eyebrow ${accent.text}`}>
                  Kasus {String(index + 1).padStart(2, '0')}
                  {item.audience ? ` · ${item.audience}` : ''}
                </p>
                <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-5">
                  <p className="eyebrow text-accent-orange">Problem</p>
                  <h3 className="mt-1.5 text-base font-bold text-ink">{item.problemTitle}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{item.problem}</p>
                </div>
                <div className="rounded-2xl border border-brand/30 bg-tint-sky p-5">
                  <p className="eyebrow">Benefit / Masalah yang Hilang</p>
                  <h3 className="mt-1.5 text-base font-bold text-ink">{item.benefitTitle}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink">{item.benefit}</p>
                </div>
                <div className="rounded-2xl border border-ok/35 bg-tint-cyan p-5">
                  <p className="eyebrow text-ok">Fitur {productLabel}</p>
                  <h3 className="mt-1.5 text-base font-bold text-ink">{item.featureTitle}</h3>
                  <ul className="mt-2 space-y-1.5 text-ink-soft">
                    {(item.features ?? []).map((feature, featureIndex) => (
                      <li key={feature.id ?? featureIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex justify-center">
                <CaseVisual item={item} productLabel={productLabel} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
