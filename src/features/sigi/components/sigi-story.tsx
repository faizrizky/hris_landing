import { MotionSection } from './motion-section'
import { AtsStory } from './ats-story'
import { BlockButtons } from './block-buttons'
import type { SigiBlock } from './block-props'
import { SectionHeading } from './section-heading'

export function SigiStory({ anchor, header, steps, buttons }: SigiBlock<'sigiStory'>) {
  return (
    <MotionSection id={anchor ?? undefined} className="bg-tint-sky py-16 md:py-24">
      <div className="container">
        <SectionHeading header={header} isCentered={false} />
        <div className="mt-10">
          <AtsStory steps={steps ?? []} />
        </div>
        <BlockButtons buttons={buttons} />
      </div>
    </MotionSection>
  )
}
