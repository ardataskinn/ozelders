import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const SUBJECT_CHIPS = [
  'Matematik',
  'Fen Bilimleri',
  'LGS Hazırlık',
  '5–8. Sınıf',
  'Yazılı Provası',
]

const TRUST_CARDS = [
  {
    value: 'Türkiye 536.',
    label: 'YKS Sayısal Derecesi',
    card: 'bg-indigo-50/85 border-indigo-200/80 text-indigo-950',
    iconBg: 'bg-indigo-600 text-white',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V4H7v8zm-2-6H4a1 1 0 00-1 1v1a3 3 0 003 3h1m12-5h1a1 1 0 011 1v1a3 3 0 01-3 3h-1" />
      </svg>
    ),
  },
  {
    value: 'ODTÜ',
    label: 'Bilgisayar Mühendisliği',
    card: 'bg-emerald-50/85 border-emerald-200/80 text-emerald-950',
    iconBg: 'bg-emerald-500 text-white',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    value: '%1,37',
    label: 'LGS Yüzdelik Dilim',
    card: 'bg-amber-50/90 border-amber-200/80 text-amber-950',
    iconBg: 'bg-amber-400 text-slate-900',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    value: 'Online & Ankara',
    label: 'Esnek Birebir Ders',
    card: 'bg-rose-50/80 border-rose-200/80 text-rose-950',
    iconBg: 'bg-rose-500 text-white',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi kampanyası hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 bg-white overflow-hidden">
      {/* Cheerful soft ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[860px] rounded-full bg-gradient-to-r from-indigo-100/75 via-amber-100/65 to-emerald-100/60 blur-3xl"
      />

      {/* Subtle floating math symbols for warm subject personality */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <span className="animate-float-slow absolute left-[8%] top-36 font-display text-4xl font-semibold text-indigo-300/60 select-none">
          π
        </span>
        <span className="animate-float-slow-delayed absolute right-[9%] top-40 font-display text-4xl font-semibold text-amber-400/60 select-none">
          √x
        </span>
        <span className="animate-float-slow-delayed absolute left-[12%] bottom-32 font-display text-3xl font-semibold text-emerald-400/55 select-none">
          +
        </span>
        <span className="animate-float-slow absolute right-[12%] bottom-36 font-display text-3xl font-semibold text-rose-300/65 select-none">
          ÷
        </span>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Warm welcome badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 border-2 border-amber-200/80 px-4 py-1.5 text-sm sm:text-[15px] font-extrabold text-amber-900 mb-7 shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>İlk tanışma dersinde %50 indirim · Devam zorunluluğu yok</span>
        </div>

        {/* Big joyful rounded headline with curved sunny underline */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="relative inline-block text-indigo-600">
            <span className="relative z-10">birlikte kolaylaştıralım.</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 320 18"
              fill="none"
              className="absolute -bottom-1.5 left-0 w-full h-3.5 text-amber-300/90"
              preserveAspectRatio="none"
            >
              <path
                d="M3 13C76 3 238 2 317 12"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl font-medium text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Merhaba, ben Arda! LGS ve ortaokul öğrencileriyle ezbersiz, sabırlı ve keyifli birebir
          dersler yapıyorum. Ücretler açık, paketler esnek, ilk ders ise tanışma fiyatıyla.
        </p>

        {/* Quick subject/grade chips */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {SUBJECT_CHIPS.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-slate-200 bg-white/90 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-600 shadow-sm"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Big tactile 3D-lip pill CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-base sm:text-lg font-extrabold text-white shadow-[0_5px_0_#3730a3] hover:bg-indigo-500 active:translate-y-1 active:shadow-none transition-all"
          >
            <span>Paketleri &amp; Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-base sm:text-lg font-extrabold text-slate-800 shadow-[0_4px_0_#e2e8f0] hover:border-slate-300 hover:bg-slate-50 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <span>İlk Ders Kampanyasını Sor</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Upgraded 4-card trust strip with crisp icon badges */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {TRUST_CARDS.map((item) => (
            <div
              key={item.label}
              className={`rounded-[26px] border-2 p-4 sm:p-5 text-left flex items-center gap-3.5 ${item.card}`}
            >
              <div
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl shadow-sm ${item.iconBg}`}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="font-display text-lg sm:text-xl font-semibold leading-tight truncate">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs sm:text-[13px] font-bold opacity-75 truncate">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
