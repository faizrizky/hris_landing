'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FaqItem {
  readonly q: string
  readonly a: string
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-paper">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const panelId = `faq-panel-${idx}`
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-ink transition hover:bg-tint-sky/50"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={cn('h-5 w-5 shrink-0 text-ink-soft transition-transform', isOpen && 'rotate-180')}
              />
            </button>
            <div
              id={panelId}
              hidden={!isOpen}
              className="px-6 pb-5 text-sm leading-relaxed text-ink-soft"
            >
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
