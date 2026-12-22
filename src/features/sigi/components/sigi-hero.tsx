import { MotionSection } from './motion-section'
import { mediaAlt, mediaUrl } from '@/lib/cms/media'

import { BlockButtons } from './block-buttons'
import { toneOf, type SigiBlock } from './block-props'
import { PhoneShot } from './phone-shot'

type HeroProps = SigiBlock<'sigiHero'>

const PILL_DOTS = ['bg-brand', 'bg-accent-purple', 'bg-ok']

/** Tangkapan layar web bertumpuk (ATS/HR/beranda), ditambah HP untuk beranda. */
function WebShots({ images, hasPhone }: { images: NonNullable<HeroProps['images']>; hasPhone: boolean }) {
  const [main, second, phone] = images

  return (
    <div className="relative">
      {[main, second].map((shot, index) => {
        const url = shot && mediaUrl(shot.image)
        if (!url) return null

        return (
          <div
            key={shot.id ?? index}
            data-enter={index === 0 ? 'rise' : 'tilt'}
            className={`overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)] ${
              index === 0 ? 'relative z-10 w-[88%]' : 'relative z-20 -mt-14 ml-2 w-[58%] sm:-mt-20'
            } ${index === 1 && !hasPhone ? '!ml-auto' : ''}`}
          >
            <div className="border-b border-line bg-tint-sky/70 px-3.5 py-2 text-[10px] font-bold text-accent-deep">
              {shot.label}
            </div>
            <img src={url} alt={mediaAlt(shot.image)} className="aspect-[16/10] w-full object-cover object-top" />
          </div>
        )
      })}
      {hasPhone && phone && (
        <div className="absolute right-0 top-8 z-30">
          <PhoneShot image={phone.image} className="w-[128px] sm:w-[170px]" />
        </div>
      )}
    </div>
  )
}

export function SigiHero(props: HeroProps) {
  const { variant, eyebrow, titleLineOne, titleLineTwo, description, buttons, pills, images, cards } = props
  const tone = toneOf(props.tone)
  const isCentered = variant === 'center'

  return (
    <MotionSection className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-32">
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 -z-10 h-full ${tone.bg} [mask-image:linear-gradient(to_bottom,black,transparent)]`} />
      <div aria-hidden="true" data-parallax="0.35" className={`pointer-events-none absolute -right-24 top-8 -z-10 h-[480px] w-[480px] rounded-full blur-3xl ${tone.glow}`} />
      <div className={`container relative grid items-center gap-12 [&>*]:min-w-0 ${isCentered ? '' : 'lg:grid-cols-[0.9fr_1.2fr]'}`}>
        <div className={isCentered ? 'mx-auto max-w-3xl text-center' : ''}>
          {eyebrow && <p data-hero-fade className={`eyebrow ${tone.text}`}>{eyebrow}</p>}
          <h1 className="t-display mt-4 text-ink">
            <span className="block overflow-hidden pb-1">
              <span data-hero-word className="block">{titleLineOne}</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-word className="block text-brand">{titleLineTwo}</span>
            </span>
          </h1>
          {description && <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">{description}</p>}
          <div data-hero-fade>
            <BlockButtons buttons={buttons} className={`mt-8 ${isCentered ? 'justify-center' : ''}`} />
          </div>
        </div>

        {!isCentered && (
          <div data-parallax="0.12" className="relative mx-auto w-full max-w-[660px] pb-6">
            <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2">
              {(pills ?? []).map((pill, index) => (
                <span key={pill.id ?? index} data-enter="pop" className="inline-block">
                <span
                  data-float
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink shadow-md"
                >
                  <span className={`h-2 w-2 rounded-full ${PILL_DOTS[index % PILL_DOTS.length]}`} />
                  {pill.text}
                </span>
                </span>
              ))}
            </div>
            {variant === 'mobile' ? (
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                {(images ?? []).map((shot, index) => (
                  <PhoneShot key={shot.id ?? index} image={shot.image} className="w-[31%] sm:w-[190px]" />
                ))}
              </div>
            ) : (
              <WebShots images={images ?? []} hasPhone={variant === 'home'} />
            )}
          </div>
        )}
      </div>

      {Boolean(cards?.length) && (
        <div className="container mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards?.map((card, index) => (
            <div key={card.id ?? index} data-gsap-reveal className={`rounded-2xl border border-line/70 ${toneOf(card.tone).bg} p-5`}>
              <h2 className="text-sm font-bold text-ink">{card.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{card.description}</p>
            </div>
          ))}
        </div>
      )}
    </MotionSection>
  )
}
