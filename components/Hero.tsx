import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 bg-white overflow-hidden">
      {/* Subtle luxury warm champagne & pale slate-blue ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[400px] w-[860px] rounded-full bg-gradient-to-r from-[#EEF2F9] via-[#FDF6E7] to-[#F3F4F6] blur-3xl opacity-90"
      />

      {/* Delicate floating math symbols in muted champagne & slate */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <span className="animate-float-slow absolute left-[9%] top-36 font-display text-4xl font-semibold text-[#111C33]/10 select-none">
          π
        </span>
        <span className="animate-float-slow-delayed absolute right-[10%] top-40 font-display text-4xl font-semibold text-[#C48B32]/25 select-none">
          √x
        </span>
        <span className="animate-float-slow-delayed absolute left-[13%] bottom-20 font-display text-3xl font-semibold text-[#C48B32]/20 select-none">
          +
        </span>
        <span className="animate-float-slow absolute right-[13%] bottom-24 font-display text-3xl font-semibold text-[#111C33]/10 select-none">
          ÷
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Refined prestige credential pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EC] border border-[#E8D8B8] px-4 py-1.5 text-sm font-bold text-[#7C5418] mb-7">
          <span className="h-2 w-2 rounded-full bg-[#C48B32]" />
          <span>ODTÜ Bilgisayar Müh. · YKS Türkiye 536.</span>
        </div>

        {/* Big rounded headline with burnished champagne-gold accent */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#111C33] leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="relative inline-block text-[#1E3A6D]">
            <span className="relative z-10">birlikte çözelim.</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 280 18"
              fill="none"
              className="absolute -bottom-1.5 left-0 w-full h-3.5 text-[#E5C07B]"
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

        <p className="mt-5 text-lg sm:text-xl font-medium text-stone-600 max-w-xl mx-auto leading-relaxed">
          LGS ve ortaokul için sabırlı, ezbersiz birebir Matematik &amp; Fen özel dersleri.
        </p>

        {/* Classy refined pill CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111C33] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_12px_28px_rgba(17,28,51,0.22)] hover:bg-[#1C2D4F] hover:-translate-y-0.5 transition-all"
          >
            <span>Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#DFCCA6] bg-[#FDF8EE] px-8 py-4 text-base sm:text-lg font-bold text-[#6F4A14] hover:bg-[#F7EBD2] hover:-translate-y-0.5 transition-all"
          >
            <span>İlk Ders (%50 İndirimli)</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Clean subtle meta strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-[15px] font-bold text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#C48B32]">✓</span> 5–8. Sınıf &amp; LGS
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#C48B32]">✓</span> Online &amp; Ankara Yüz Yüze
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#C48B32]">✓</span> İlk derste devam zorunluluğu yok
          </span>
        </div>
      </div>
    </section>
  )
}
