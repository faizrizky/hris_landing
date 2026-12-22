import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import type { CmsButton } from '@/components/blocks/shared'

interface BlockButtonsProps {
  buttons: CmsButton[] | null | undefined
  isOnDark?: boolean
  className?: string
}

export function BlockButtons({ buttons, isOnDark = false, className = 'mt-10' }: BlockButtonsProps) {
  if (!buttons?.length) return null

  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      {buttons.map((button) => (
        <Link
          key={button.href + button.label}
          href={button.href}
          className={button.style === 'stroke' ? 'btn-outline' : isOnDark ? 'btn btn-on-dark' : 'btn'}
        >
          {button.label}
          {button.style !== 'stroke' && <ArrowRight className="h-4 w-4" />}
        </Link>
      ))}
    </div>
  )
}
