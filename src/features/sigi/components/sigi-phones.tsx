import { MotionSection } from './motion-section'
import { BlockButtons } from './block-buttons'
import { FLOW_TONES, type SigiBlock } from './block-props'
import { ListCard } from './list-card'
import { PhoneShot } from './phone-shot'
import { SectionHeading } from './section-heading'

const FLOW_LABELS = ['01 · Problem', '02 · Solusi', '03 · Ilustrasi Case Study']

export function SigiPhones({ anchor, header, items, buttons }: SigiBlock<'sigiPhones'>) {
  return (
    <MotionSection id={anchor ?? undefined} className="bg-tint-cyan py-16 md:py-24">
      <div className="container">
        <SectionHeading header={header} eyebrowClassName="text-ok" />
        <div className="mt-14 space-y-20">
          {(items ?? []).map((item, index) => (
            <div key={item.id ?? index} className="grid items-center gap-10 lg:grid-cols-2" data-gsap-reveal>
              <div className={`space-y-4 ${index % 2 ? 'lg:order-2' : ''}`}>
                <p className="eyebrow text-ok">{item.eyebrow}</p>
                <h3 className="t-big text-ink">{item.title}</h3>
                {[item.problem, item.solution, item.caseStudy].map((text, step) => (
                  <div key={step} className={`rounded-2xl border bg-paper p-4 text-sm ${FLOW_TONES[step].border}`}>
                    <p className={`eyebrow ${FLOW_TONES[step].text}`}>{FLOW_LABELS[step]}</p>
                    <p className="mt-1 text-ink-soft">{text}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {Boolean(item.list?.length) && (
                  <div className="w-full max-w-xs">
                    <ListCard title={item.listTitle} rows={item.list ?? []} />
                  </div>
                )}
                <PhoneShot image={item.image} className="w-[205px] sm:w-[230px]" />
              </div>
            </div>
          ))}
        </div>
        <BlockButtons buttons={buttons} className="mt-14 justify-center" />
      </div>
    </MotionSection>
  )
}
