import { MotionSection } from './motion-section'
import { Check, Minus } from 'lucide-react'
import { Fragment } from 'react'

import type { SigiBlock } from './block-props'
import { SectionHeading } from './section-heading'

const CELL_INCLUDED = 'ya'
const CELL_EXCLUDED = 'tidak'

function CompareCell({ value }: { value: string | null | undefined }) {
  if (value === CELL_INCLUDED) return <Check className="mx-auto h-4 w-4 text-ok" aria-label="Termasuk" />
  if (!value || value === CELL_EXCLUDED) return <Minus className="mx-auto h-4 w-4 text-ink-soft/40" aria-label="Tidak termasuk" />

  return <span className="rounded-full bg-tint-sky px-2.5 py-0.5 text-[11px] font-semibold text-accent-deep">{value}</span>
}

export function SigiCompare({ header, columns, groups }: SigiBlock<'sigiCompare'>) {
  return (
    <MotionSection className="py-16 md:py-24">
      <div className="container" data-gsap-reveal>
        <SectionHeading header={header} />
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-paper">
          <table className="w-full border-collapse text-left text-xs sm:min-w-[640px] sm:text-sm">
            <thead>
              <tr className="border-b border-line bg-tint-sky/60">
                <th className="px-3 py-4 sm:px-6 font-bold text-ink">Fitur</th>
                {(columns ?? []).map((column, index) => (
                  <th key={column.id ?? index} className="px-1.5 py-4 text-center sm:px-4 font-bold text-ink">
                    {column.text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(groups ?? []).map((group, groupIndex) => (
                <Fragment key={group.id ?? groupIndex}>
                  <tr className="border-b border-line bg-tint-lavender/35">
                    <th colSpan={4} className="px-3 py-2.5 sm:px-6 text-xs font-bold uppercase tracking-wider text-ink">
                      {group.title}
                    </th>
                  </tr>
                  {(group.rows ?? []).map((row, rowIndex) => (
                    <tr key={row.id ?? rowIndex} className="border-b border-line/70">
                      <td className="px-3 py-3.5 sm:px-6 text-ink-soft">{row.feature}</td>
                      {[row.first, row.second, row.third].map((value, cellIndex) => (
                        <td key={cellIndex} className="px-1.5 py-3.5 text-center sm:px-4">
                          <CompareCell value={value} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MotionSection>
  )
}
