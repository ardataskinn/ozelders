import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 px-5 sm:px-8 bg-white bg-math-grid overflow-hidden">
      {/* Ş2 fade-out mask at bottom of math grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
      />

      {/* Ş3 + R6: Soft muted pastel sky, lavender & sunlight watercolor clouds */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-20 left-[12%] h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#DCEAFF]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow-delayed pointer-events-none absolute top-4 right-[10%] h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#EAE2FF]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-56 w-[480px] rounded-full bg-[#FEF3C7]/65 blur-3xl"
      />

      {/* Delicate floating math doodles */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <span className="animate-float-slow absolute left-[10%] top-36 font-display text-3xl text-[#7B88D8]/35 select-none">
          π
        </span>
        <span className="animate-float-slow-delayed absolute right-[11%] top-40 font-display text-3xl text-[#D4A64A]/45 select-none">
          √x
        </span>
        <span className="animate-float-slow-delayed absolute left-[14%] bottom-24 font-display text-2xl text-[#9B8AD6]/40 select-none">
          +
        </span>
        <span className="animate-float-slow absolute right-[14%] bottom-28 font-display text-2xl text-[#73A7E3]/45 select-none">
          ÷
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Ş3 + Ş6: Frosted hairline credential pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/75 backdrop-blur-md border border-indigo-200/60 px-4 py-1.5 text-sm font-bold text-[#525CA8] mb-8">
          <span className="h-2 w-2 rounded-full bg-[#7C88E0]" />
          <span>ODTÜ Bilgisayar Müh. · YKS Türkiye 536.</span>
        </div>

        {/* Big rounded Fredoka headline + Ş4 hand-drawn highlighter brush stroke */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#1E2433] leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="relative inline-block text-[#4F5CBF]">
            <span className="relative z-10">birlikte çözelim.</span>
            {/* Ş4: Hand-drawn warm sunlight highlighter sweep */}
            <svg
              aria-hidden="true"
              viewBox="0 0 290 22"
              fill="none"
              className="absolute -bottom-1 left-0 w-full h-4 text-[#FBE192]/90"
              preserveAspectRatio="none"
            >
              <path
                d="M4 15C58 8 190 4 286 13"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl font-medium text-slate-500 max-w-xl mx-auto leading-relaxed">
          LGS ve ortaokul için sabırlı, ezbersiz birebir Matematik &amp; Fen özel dersleri.
        </p>

        {/* Ş6: Clean hairline-minimal CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#525EC4] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_10px_28px_rgba(82,94,196,0.22)] hover:bg-[#4551B2] hover:-translate-y-0.5 transition-all"
          >
            <span>Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white/80 backdrop-blur-md px-8 py-4 text-base sm:text-lg font-bold text-[#1E2433] hover:border-indigo-200 hover:bg-white transition-all"
          >
            <span>İlk Ders (%50 İndirimli)</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Hairline quiet summary */}
        <div className="mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full bg-white/65 backdrop-blur-md border border-slate-200/60 px-6 py-2.5 text-sm font-bold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#5B68C9]">✓</span> 5–8. Sınıf &amp; LGS
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#5B68C9]">✓</span> Online &amp; Ankara Yüz Yüze
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#5B68C9]">✓</span> İlk derste devam zorunluluğu yok
          </span>
        </div>
      </div>
    </section>
  )
}
