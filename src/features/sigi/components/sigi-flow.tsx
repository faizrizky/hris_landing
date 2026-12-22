import { MotionSection } from './motion-section'
import { CheckCircle2 } from 'lucide-react'

import { BlockButtons } from './block-buttons'
import type { SigiBlock } from './block-props'
import { FlowCards } from './flow-cards'
import { SectionHeading } from './section-heading'

export function SigiFlow({ anchor, header, steps, note, rows, buttons }: SigiBlock<'sigiFlow'>) {
  return (
    <MotionSection id={anchor ?? undefined} className="bg-tint-lavender py-16 md:py-24">
      <div className="container">
        <SectionHeading header={header} isCentered={false} eyebrowClassName="text-accent-purple" />
        <FlowCards steps={steps ?? []} />

        <div className="mt-10 space-y-4" data-gsap-reveal>
          {note && <p className="text-center text-xs font-medium text-ink-soft">{note}</p>}
          {(rows ?? []).map((row, rowIndex) => (
            <div key={row.id ?? rowIndex} className="marquee-wrap">
              <div className={rowIndex % 2 === 0 ? 'marquee-track-left' : 'marquee-track-right'}>
                {/* Digandakan agar putarannya mulus; salinan kedua disembunyikan dari pembaca layar. */}
                {[0, 1].map((copy) =>
                  (row.items ?? []).map((item, index) => (
                    <div
                      key={`${copy}-${item.id ?? index}`}
                      aria-hidden={copy === 1}
                      className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-deep" />
                        <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                      </div>
                      <p className="mt-1 text-xs text-ink-soft">{item.description}</p>
                    </div>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>

        <BlockButtons buttons={buttons} />
      </div>
    </MotionSection>
  )
}
