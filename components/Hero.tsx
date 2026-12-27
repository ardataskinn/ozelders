import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 bg-white overflow-hidden">
      {/* Sunlit warm peach, honey, and linen ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[400px] w-[860px] rounded-full bg-gradient-to-r from-[#FCEEE3] via-[#FDF6E4] to-[#F7ECE1] blur-3xl opacity-95"
      />

      {/* Delicate warm floating math accents */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <span className="animate-float-slow absolute left-[9%] top-36 font-display text-4xl font-semibold text-[#B84A27]/15 select-none">
          π
        </span>
        <span className="animate-float-slow-delayed absolute right-[10%] top-40 font-display text-4xl font-semibold text-[#D99B4E]/30 select-none">
          √x
        </span>
        <span className="animate-float-slow-delayed absolute left-[13%] bottom-20 font-display text-3xl font-semibold text-[#D99B4E]/25 select-none">
          +
        </span>
        <span className="animate-float-slow absolute right-[13%] bottom-24 font-display text-3xl font-semibold text-[#B84A27]/15 select-none">
          ÷
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Warm prestige pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF2E6] border border-[#EDD8BE] px-4 py-1.5 text-sm font-bold text-[#8A4121] mb-7">
          <span className="h-2 w-2 rounded-full bg-[#B84A27]" />
          <span>ODTÜ Bilgisayar Müh. · YKS Türkiye 536.</span>
        </div>

        {/* Big warm rounded headline */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#2A1E17] leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="relative inline-block text-[#B84A27]">
            <span className="relative z-10">birlikte çözelim.</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 280 18"
              fill="none"
              className="absolute -bottom-1.5 left-0 w-full h-3.5 text-[#F3C27A]"
              preserveAspectRatio="none"
            >
              <path
                d="M3 13C66 3 206 2 277 12"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-5 text-lg sm:text-xl font-medium text-[#6B5A4E] max-w-xl mx-auto leading-relaxed">
          LGS ve ortaokul için sabırlı, ezbersiz birebir Matematik &amp; Fen özel dersleri.
        </p>

        {/* Warm inviting CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#B84A27] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_12px_28px_rgba(184,74,39,0.26)] hover:bg-[#A03E1F] hover:-translate-y-0.5 transition-all"
          >
            <span>Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#E7D4BD] bg-[#FFF8F0] px-8 py-4 text-base sm:text-lg font-bold text-[#7A381B] hover:bg-[#FBEAD6] hover:-translate-y-0.5 transition-all"
          >
            <span>İlk Ders (%50 İndirimli)</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Clean subtle meta strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-[15px] font-bold text-[#7B695D]">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#B84A27]">✓</span> 5–8. Sınıf &amp; LGS
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#B84A27]">✓</span> Online &amp; Ankara Yüz Yüze
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#B84A27]">✓</span> İlk derste devam zorunluluğu yok
          </span>
        </div>
      </div>
    </section>
  )
}
