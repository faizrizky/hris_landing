'use client'

/**
 * Komposisi Hero 3 Produk melayang naik-turun perlahan bersama-sama (tanpa tab),
 * dilengkapi 3 badge benefit/pain point yang dihilangkan di atas semua elemen (z-40).
 */
export function HeroFloatingShowcase() {
  const benefitBadges = [
    { dot: 'bg-brand', text: 'Hemat 75% waktu sortir CV' },
    { dot: 'bg-accent-purple', text: 'Data HR rapi tanpa spreadsheet' },
    { dot: 'bg-ok', text: 'Bebas titip absen & Fake GPS' },
  ]

  return (
    <div className="anim-hero-rise relative mx-auto w-full max-w-[660px] pb-6 pt-2 sm:pb-10">
      {/* 3 floating benefit badges aligned cleanly in ONE horizontal row above all visuals */}
      <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
        {benefitBadges.map((badge, idx) => (
          <div
            key={badge.text}
            className="anim-float inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink shadow-md lg:text-xs"
            style={{ animationDuration: `${4.6 + idx * 0.5}s`, animationDelay: `${idx * 0.35}s` }}
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${badge.dot}`} />
            {badge.text}
          </div>
        ))}
      </div>

      <div className="relative">
        {/* Main back card: Sigi ATS dashboard */}
        <div
          className="anim-float relative z-10 w-[88%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)]"
          style={{ animationDuration: '5.6s' }}
        >
          <div className="flex items-center justify-between border-b border-line bg-tint-sky/70 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
            </div>
            <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-bold text-accent-deep">
              Sigi ATS
            </span>
          </div>
          <img
            src="/screenshots/sigi-ats-dashboard.png"
            alt="Tampilan asli dashboard Sigi ATS untuk screening resume dan background check"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>

        {/* Bottom-left overlapping card: Sigi HR */}
        <div
          className="anim-float relative z-20 -mt-14 ml-2 w-[56%] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_22px_50px_-24px_rgba(123,123,240,0.42)] sm:-mt-20 sm:ml-4"
          style={{ animationDuration: '6.4s', animationDelay: '0.8s' }}
        >
          <div className="flex items-center justify-between border-b border-line bg-tint-lavender/80 px-3 py-1.5">
            <span className="text-[10px] font-bold text-accent-purple">Sigi HR</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-purple" />
          </div>
          <img
            src="/screenshots/sigi-bgc-overview.png"
            alt="Tampilan asli modul Sigi HR dan verifikasi data karyawan"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>

        {/* Right overlapping phone mockup: Sigi Mobile */}
        <div
          className="anim-float absolute right-0 top-10 z-30 w-[128px] overflow-hidden rounded-[1.5rem] border-[5px] border-ink bg-ink p-0.5 shadow-[0_28px_60px_-22px_rgba(17,17,20,0.5)] sm:top-6 sm:w-[170px] sm:rounded-[2rem] sm:border-[6px]"
          style={{ animationDuration: '5.1s', animationDelay: '0.35s' }}
        >
          <div className="relative overflow-hidden rounded-[1.15rem] bg-paper sm:rounded-[1.55rem]">
            <img
              src="/screenshots/mobile-home.webp"
              alt="Tampilan asli aplikasi Sigi Mobile"
              className="aspect-[480/948] w-full object-cover object-top"
            />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/85 px-2.5 py-0.5 text-[9px] font-semibold text-paper backdrop-blur">
              Sigi Mobile
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
