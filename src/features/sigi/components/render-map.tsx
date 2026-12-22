import type { BlockContext } from '@/components/blocks/types'

import type { SigiBlock } from './block-props'
import { SigiCards } from './sigi-cards'
import { SigiCases } from './sigi-cases'
import { SigiCompare } from './sigi-compare'
import { SigiCta } from './sigi-cta'
import { SigiEstimate } from './sigi-estimate'
import { SigiFlow } from './sigi-flow'
import { SigiHero } from './sigi-hero'
import { SigiPhones } from './sigi-phones'
import { SigiPlans } from './sigi-plans'
import { SigiStory } from './sigi-story'

/** blockType Sigi → komponen, digabung ke peta blok di RenderBlocks. */
export const sigiBlockComponents = {
  sigiHero: ({ block }: { block: SigiBlock<'sigiHero'> }) => <SigiHero {...block} />,
  sigiCards: ({ block }: { block: SigiBlock<'sigiCards'> }) => <SigiCards {...block} />,
  sigiStory: ({ block }: { block: SigiBlock<'sigiStory'> }) => <SigiStory {...block} />,
  sigiFlow: ({ block }: { block: SigiBlock<'sigiFlow'> }) => <SigiFlow {...block} />,
  sigiPhones: ({ block }: { block: SigiBlock<'sigiPhones'> }) => <SigiPhones {...block} />,
  sigiCases: ({ block }: { block: SigiBlock<'sigiCases'> }) => <SigiCases {...block} />,
  sigiPlans: ({ block }: { block: SigiBlock<'sigiPlans'> }) => <SigiPlans {...block} />,
  sigiEstimate: ({ block }: { block: SigiBlock<'sigiEstimate'> }) => <SigiEstimate {...block} />,
  sigiCompare: ({ block }: { block: SigiBlock<'sigiCompare'> }) => <SigiCompare {...block} />,
  sigiCta: ({ block, ctx }: { block: SigiBlock<'sigiCta'>; ctx: BlockContext }) => (
    <SigiCta {...block} whatsappNumber={ctx.data.settings?.contact.whatsappNumber} />
  ),
}
