import { MotionSection } from './motion-section'
import { firstButton } from '@/components/blocks/shared'

import type { SigiBlock } from './block-props'
import { CostEstimator } from './cost-estimator'

export function SigiEstimate({ anchor, header, plans, buttons }: SigiBlock<'sigiEstimate'>) {
  return (
    <MotionSection id={anchor ?? undefined} className="bg-tint-sky py-16 md:py-20">
      <div className="container" data-gsap-reveal>
        <CostEstimator
          title={header.title}
          description={header.description}
          plans={(plans ?? []).map((plan) => ({ name: plan.name ?? '', rate: plan.monthlyPerEmployee ?? 0 }))}
          action={firstButton(buttons)}
        />
      </div>
    </MotionSection>
  )
}
