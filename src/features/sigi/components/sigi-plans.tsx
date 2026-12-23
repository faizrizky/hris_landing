import { MotionSection } from './motion-section'
import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

import { BlockButtons } from './block-buttons'
import type { SigiBlock } from './block-props'
import { SectionHeading } from './section-heading'

export function SigiPlans({ anchor, header, plans, footnote, buttons }: SigiBlock<'sigiPlans'>) {
  return (
    <MotionSection id={anchor ?? undefined} className="bg-tint-sky py-16 md:py-20">
      <div className="container">
        <SectionHeading header={header} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {(plans ?? []).map((plan, index) => {
            const isDark = Boolean(plan.isHighlighted)
            const soft = isDark ? 'text-white/75' : 'text-ink-soft'

            return (
              <div
                key={plan.id ?? index}
                data-gsap-reveal
                className={`flex flex-col rounded-3xl p-7 ${isDark ? 'border-2 border-brand bg-ink text-white' : 'border border-line bg-paper text-ink'}`}
              >
                {plan.badge && (
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${isDark ? 'bg-brand text-white' : 'bg-tint-sky text-accent-deep'}`}>
                    {plan.badge}
                  </span>
                )}
                <h3 className="mt-4 text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">
                  {plan.price} <span className={`mt-1 block text-sm font-normal tracking-normal ${soft}`}>{plan.unit}</span>
                </p>
                <p className={`mt-3 text-sm ${soft}`}>{plan.description}</p>
                <ul className="mb-8 mt-6 space-y-2.5 text-sm">
                  {(plan.features ?? []).map((feature, featureIndex) => (
                    <li key={feature.id ?? featureIndex} className="flex items-start gap-2">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-accent-teal' : 'text-ok'}`} />
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                {plan.ctaLabel && plan.ctaHref && (
                  <Link href={plan.ctaHref} className={`mt-auto w-full ${isDark ? 'btn btn-on-dark' : 'btn'}`}>
                    {plan.ctaLabel}
                  </Link>
                )}
              </div>
            )
          })}
        </div>
        {footnote && <p className="mt-8 text-center text-xs text-ink-soft">{footnote}</p>}
        <BlockButtons buttons={buttons} className="mt-4 justify-center" />
      </div>
    </MotionSection>
  )
}
