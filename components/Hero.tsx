import Image from 'next/image'
import { assetPath } from '@/lib/basePath'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const TRUST_METRICS = [
  { value: 'Türkiye 536.', label: 'YKS Sayısal Derecesi' },
  { value: 'ODTÜ', label: 'Bilgisayar Mühendisliği' },
  { value: '%1,37', label: 'LGS Yüzdelik Dilim' },
  { value: 'Online & Ankara', label: 'Esnek Ders Seçeneği' },
]

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, indirimli ilk tanışma dersi kampanyası hakkında bilgi almak istiyorum.'
  )

  return (
    <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.06),_transparent_70%)]"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Compact instructor identity pill — modest, high-trust */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white pl-1.5 pr-4 py-1.5 shadow-sm mb-7">
          <div className="relative h-7 w-7 rounded-full overflow-hidden ring-1 ring-slate-200 flex-shrink-0">
            <Image
              src={assetPath('/resmim.jpg')}
              alt="Arda Taşkın"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="text-xs sm:text-[13px] font-medium text-slate-700">
            <strong className="font-semibold text-slate-900">Arda Taşkın</strong>
            <span className="mx-1.5 text-slate-300">·</span>
            ODTÜ Bilgisayar Müh.
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
          LGS ve Ortaokulda Eksikleri Kapat,{' '}
          <span className="text-primary-600">Sistemli İlerle.</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Ezber yerine mantığı kavratan birebir matematik ve fen özel dersleri. Şeffaf ücretler,
          kişiye özel takip ve devam zorunluluğu olmayan indirimli ilk tanışma dersiyle hemen başla.
        </p>

        {/* Primary actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <span>Paketleri &amp; Fiyatları Gör</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors"
          >
            <span>İlk Ders Kampanyasını Sor</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Compact credibility bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-slate-100 pt-8">
          {TRUST_METRICS.map((item) => (
            <div key={item.label} className="px-2">
              <div className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
