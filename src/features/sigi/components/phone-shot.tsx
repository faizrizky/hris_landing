import { mediaAlt, mediaUrl, type MediaField } from '@/lib/cms/media'

interface PhoneShotProps {
  image: MediaField
  className?: string
}

/** Screenshot aplikasi dalam bingkai HP yang melayang. */
export function PhoneShot({ image, className = 'w-[225px] sm:w-[255px]' }: PhoneShotProps) {
  const url = mediaUrl(image)
  if (!url) return null

  return (
    <div data-enter="rise" className={className}>
      <div
      data-float
      className={`overflow-hidden rounded-[2.2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)]`}
    >
      <img src={url} alt={mediaAlt(image)} loading="lazy" className="aspect-[480/948] w-full rounded-[1.75rem] object-cover object-top" />
      </div>
    </div>
  )
}
