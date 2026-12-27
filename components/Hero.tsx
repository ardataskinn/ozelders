import Image from 'next/image'
import { assetPath } from '@/lib/basePath'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const TRUST_PILLS = [
  { value: 'Türkiye 536.', label: 'YKS Sayısal', bg: 'bg-blue-50 text-blue-900 border-blue-100' },
  { value: 'ODTÜ', label: 'Bilgisayar Müh.', bg: 'bg-emerald-50 text-emerald-900 border-emerald-100' },
  { value: '%1,37', label: 'LGS Dilimi', bg: 'bg-amber-50 text-amber-900 border-amber-100' },
  { value: 'Online & Ankara', label: 'Birebir Ders', bg: 'bg-violet-50 text-violet-900 border-violet-100' },
]

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi kampanyası hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 bg-white overflow-hidden">
      {/* Soft warm sky-blue & amber glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-gradient-to-r from-blue-100/60 via-amber-50/70 to-emerald-100/50 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Friendly personal greeting pill */}
        <div className="inline-flex items-center gap-3 rounded-full border-2 border-slate-100 bg-white pl-2 pr-5 py-2 shadow-sm mb-8">
          <div className="relative h-9 w-9 rounded-full overflow-hidden ring-2 ring-primary-100 flex-shrink-0">
            <Image
              src={assetPath('/resmim.jpg')}
              alt="Arda Taşkın"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="text-sm sm:text-base font-bold text-slate-700">
            Selam, ben <span className="text-slate-900">Arda Taşkın</span> · ODTÜ Bilgisayar Müh.
          </span>
        </div>

        {/* Big, warm, rounded headline */}
        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.12] text-balance">
          Dersleri gözünde büyütme,{' '}
          <span className="text-primary-600">birlikte kolaylaştıralım.</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl font-medium text-slate-600 max-w-2xl mx-auto leading-relaxed">
          LGS ve ortaokul öğrencileri için samimi, sabırlı ve ezbersiz birebir matematik &amp; fen
          özel dersleri. Fiyatlar açık, ilk tanışma dersi indirimli ve devam zorunluluğu yok.
        </p>

        {/* Big, tactile pill buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:bg-primary-700 hover:-translate-y-0.5 transition-all"
          >
            <span>Paketleri &amp; Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-base sm:text-lg font-bold text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition-all"
          >
            <span>İlk Ders Kampanyasını Sor</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Soft pastel rounded trust chips */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {TRUST_PILLS.map((item) => (
            <div
              key={item.label}
              className={`rounded-3xl border-2 px-4 py-4 ${item.bg}`}
            >
              <div className="font-display text-xl sm:text-2xl font-semibold">
                {item.value}
              </div>
              <div className="mt-0.5 text-sm font-bold opacity-75">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
