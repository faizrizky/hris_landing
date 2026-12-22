import { FLOW_TONES } from './block-props'

interface FlowCardsProps {
  steps: { id?: string | null; label?: string | null; title?: string | null; description?: string | null }[]
}

export function FlowCards({ steps }: FlowCardsProps) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {steps.map((step, index) => {
        const tone = FLOW_TONES[index % FLOW_TONES.length]

        return (
          <div key={step.id ?? index} data-gsap-reveal className={`rounded-3xl border p-6 ${tone.border} ${tone.bg}`}>
            <p className={`eyebrow ${tone.text}`}>{step.label}</p>
            <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.description}</p>
          </div>
        )
      })}
    </div>
  )
}
