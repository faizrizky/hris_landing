'use client'

import { useRef } from 'react'

import { useFloat } from '@/features/home/hooks/use-float'
import { useHeroIntro } from '@/features/home/hooks/use-hero-intro'
import { useParallax } from '@/features/home/hooks/use-parallax'
import { useRevealOnScroll } from '@/features/home/hooks/use-reveal-on-scroll'
import { useVisualEntrance } from '@/features/home/hooks/use-visual-entrance'

/**
 * `<section>` dengan animasi GSAP situs: `data-gsap-reveal`, `data-enter`, `data-parallax`,
 * `data-float`, `data-hero-word`, dan `data-hero-fade`. Satu elemen jangan memakai dua atribut gerak.
 */
export function MotionSection({ children, ...props }: React.ComponentProps<'section'>) {
  const rootRef = useRef<HTMLElement>(null)

  useHeroIntro(rootRef)
  useRevealOnScroll(rootRef)
  useVisualEntrance(rootRef)
  useParallax(rootRef)
  useFloat(rootRef)

  return (
    <section ref={rootRef} {...props}>
      {children}
    </section>
  )
}
