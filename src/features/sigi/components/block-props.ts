import type { Page } from '@/types/cms'

export type SigiBlock<T extends Page['layout'][number]['blockType']> = Extract<
  Page['layout'][number],
  { blockType: T }
>

/** Kelas warna per nada; dipakai semua blok Sigi. */
export const TONE = {
  sky: { bg: 'bg-tint-sky', text: 'text-accent-deep', border: 'border-brand/30', glow: 'bg-accent-blue/10' },
  lavender: { bg: 'bg-tint-lavender', text: 'text-accent-purple', border: 'border-accent-purple/30', glow: 'bg-accent-purple/15' },
  cyan: { bg: 'bg-tint-cyan', text: 'text-ok', border: 'border-ok/35', glow: 'bg-ok/15' },
  peach: { bg: 'bg-tint-peach', text: 'text-accent-orange', border: 'border-accent-orange/30', glow: 'bg-accent-orange/10' },
  white: { bg: 'bg-paper', text: 'text-accent-deep', border: 'border-line', glow: 'bg-accent-blue/10' },
} as const

export const toneOf = (tone: string | null | undefined) => TONE[(tone ?? 'sky') as keyof typeof TONE] ?? TONE.sky

/** Urutan problem → solusi → hasil. */
export const FLOW_TONES = [TONE.peach, TONE.sky, TONE.cyan] as const
