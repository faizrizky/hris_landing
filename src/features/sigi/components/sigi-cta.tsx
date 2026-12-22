import { MotionSection } from './motion-section'
import { MessageCircle } from 'lucide-react'

import { BlockButtons } from './block-buttons'
import type { SigiBlock } from './block-props'

type CtaProps = SigiBlock<'sigiCta'> & { whatsappNumber: string | null | undefined }

export function SigiCta({ eyebrow, header, buttons, whatsappMessage, whatsappNumber }: CtaProps) {
  return (
    <MotionSection className="relative overflow-hidden bg-night py-20 text-white">
      <div aria-hidden="true" data-parallax="0.4" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
      <div className="container relative text-center" data-gsap-reveal>
        {eyebrow && <p className="eyebrow text-brand">{eyebrow}</p>}
        <h2 className="t-big mx-auto mt-3 max-w-2xl">{header.title}</h2>
        {header.description && <p className="mx-auto mt-4 max-w-xl text-white/75">{header.description}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <BlockButtons buttons={buttons} isOnDark className="justify-center" />
          {whatsappNumber && whatsappMessage && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-accent-teal" />
              Chat WhatsApp
            </a>
          )}
        </div>
      </div>
    </MotionSection>
  )
}
