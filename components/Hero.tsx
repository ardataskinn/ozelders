import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const SUBJECT_CHIPS = [
  'Matematik',
  'Fen Bilimleri',
  'LGS Hazırlık',
  '5–8. Sınıf',
  'Yazılı Provası',
]

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 bg-white bg-math-grid overflow-hidden">
      {/* Smooth fade-out at bottom of math grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      {/* Fresh Ocean Teal & Warm Apricot ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[820px] rounded-full bg-gradient-to-r from-teal-100/75 via-amber-50/80 to-orange-100/60 blur-3xl"
      />

      {/* Subtle floating math accents */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <span className="animate-float-slow absolute left-[9%] top-36 font-display text-4xl font-semibold text-teal-300/65 select-none">
          π
        </span>
        <span className="animate-float-slow-delayed absolute right-[10%] top-40 font-display text-4xl font-semibold text-orange-300/70 select-none">
          √x
        </span>
        <span className="animate-float-slow-delayed absolute left-[13%] bottom-20 font-display text-3xl font-semibold text-amber-400/60 select-none">
          +
        </span>
        <span className="animate-float-slow absolute right-[13%] bottom-24 font-display text-3xl font-semibold text-teal-400/50 select-none">
          ÷
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Single crisp identity & trust pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-sm border-2 border-teal-100 px-4 py-1.5 text-sm font-extrabold text-teal-800 mb-7 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-teal-500" />
          <span>ODTÜ Bilgisayar Müh. · YKS Türkiye 536.</span>
        </div>

        {/* Punchy big rounded headline + hand-drawn warm highlighter sweep */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="relative inline-block text-teal-600">
            <span className="relative z-10">birlikte çözelim.</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 290 22"
              fill="none"
              className="absolute -bottom-1 left-0 w-full h-4 text-amber-300/85"
              preserveAspectRatio="none"
            >
              <path
                d="M4 15C58 8 190 4 286 13"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-5 text-lg sm:text-xl font-medium text-slate-600 max-w-xl mx-auto leading-relaxed">
          LGS ve ortaokul için sabırlı, ezbersiz birebir Matematik &amp; Fen özel dersleri.
        </p>

        {/* Compact subject chips from v4 */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {SUBJECT_CHIPS.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-teal-100 bg-white/90 backdrop-blur-sm px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-600 shadow-sm"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Tactile 3D-lip pill CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 text-base sm:text-lg font-extrabold text-white shadow-[0_5px_0_#115e59] hover:bg-teal-500 active:translate-y-1 active:shadow-none transition-all"
          >
            <span>Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-orange-200 bg-orange-50/90 px-8 py-4 text-base sm:text-lg font-extrabold text-orange-900 shadow-[0_4px_0_#fed7aa] hover:bg-orange-100/80 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <span>İlk Ders (%50 İndirimli)</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Clean single-line summary */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-[15px] font-bold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-teal-600">✓</span> Online &amp; Ankara Yüz Yüze
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-teal-600">✓</span> Şeffaf ücretler
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-teal-600">✓</span> İlk derste devam zorunluluğu yok
          </span>
        </div>
      </div>
    </section>
  )
}
