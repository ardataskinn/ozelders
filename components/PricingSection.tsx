'use client'

import { useState } from 'react'
import {
  CONTACT,
  FIRST_LESSON_CAMPAIGN,
  LESSON_PACKAGES,
  PROCESS_STEPS,
  buildWhatsAppUrl,
  type LessonMode,
} from '@/lib/pricingConfig'

export default function PricingSection() {
  const [mode, setMode] = useState<LessonMode>('online')
  const modeLabel = mode === 'online' ? 'Online' : 'Ankara Yüz Yüze'
  const campaignPrice = FIRST_LESSON_CAMPAIGN.pricing[mode]

  const campaignWhatsAppUrl = buildWhatsAppUrl(
    `Merhaba Arda Hocam, ${modeLabel} "${FIRST_LESSON_CAMPAIGN.title}" (${campaignPrice.price}) kampanyasından yararlanmak istiyorum.`
  )

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-50/80 border-y border-slate-100 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header + Big Pill Mode Toggle */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-primary-100 text-primary-700 px-4 py-1.5 text-sm font-bold mb-3">
            Net ve Şeffaf Fiyatlar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Ders Paketleri &amp; Ücretler
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-slate-600">
            İster yazılı öncesi tek bir ders, ister haftalık düzenli program — ihtiyacına göre seç.
          </p>

          {/* Big rounded segmented toggle */}
          <div className="mt-7 inline-flex flex-col items-center gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border-2 border-slate-200 bg-white p-1.5 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`px-6 py-2.5 rounded-full text-base font-bold transition-all ${
                  mode === 'online'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Online Ders
              </button>
              <button
                type="button"
                onClick={() => setMode('inPerson')}
                className={`px-6 py-2.5 rounded-full text-base font-bold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ankara Yüz Yüze
              </button>
            </div>
            <span className="text-sm font-semibold text-slate-500">
              {mode === 'online'
                ? 'Grafik tablet + canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşımı kendim sağlıyorum (Çankaya ve çevresi)'}
            </span>
          </div>
        </div>

        {/* Cheerful First-Lesson Campaign Card */}
        <div className="mb-8 rounded-[28px] border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50/60 p-7 sm:p-9 shadow-[0_8px_30px_rgba(245,158,11,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="rounded-full bg-amber-400 text-slate-900 px-3.5 py-1 text-xs sm:text-sm font-extrabold">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="rounded-full bg-white border border-amber-200 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-700">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
                <span className="text-sm font-extrabold text-emerald-700">
                  {campaignPrice.discountLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-700"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">
                      ✓
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 pt-5 lg:pt-0 border-t-2 lg:border-t-0 border-amber-200/70 flex-shrink-0">
              <div className="flex items-baseline gap-3">
                <span className="text-lg font-bold text-slate-400 line-through">
                  {campaignPrice.originalPrice}
                </span>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-slate-900">
                  {campaignPrice.price}
                </span>
              </div>
              <a
                href={campaignWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-base font-extrabold text-slate-900 hover:bg-amber-300 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <span>İlk Ders Randevusu Al</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Big, Friendly, Rounded Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {LESSON_PACKAGES.map((pkg) => {
            const p = pkg.pricing[mode]
            const waHref = buildWhatsAppUrl(
              `Merhaba Arda Hocam, ${modeLabel} "${pkg.name}" (${p.total}) hakkında bilgi almak istiyorum.`
            )
            const isHighlighted = Boolean(pkg.highlighted)

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-primary-600 text-white border-2 border-primary-600 shadow-[0_18px_40px_rgba(37,99,235,0.24)]'
                    : 'bg-white text-slate-900 border-2 border-slate-200/90 shadow-[0_4px_18px_rgba(15,23,42,0.04)] hover:border-primary-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-sm font-bold ${
                        isHighlighted ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                          isHighlighted
                            ? 'bg-amber-300 text-slate-900'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-base font-medium leading-relaxed ${
                      isHighlighted ? 'text-blue-100' : 'text-slate-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Big rounded price */}
                  <div
                    className={`mt-6 pb-6 border-b-2 ${
                      isHighlighted ? 'border-blue-500/70' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-4xl sm:text-5xl font-semibold">
                        {p.total}
                      </span>
                      {p.savingsNote && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                            isHighlighted
                              ? 'bg-white/20 text-white'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1.5 text-sm font-bold ${
                          isHighlighted ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Generous readable features */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold">
                        <span
                          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isHighlighted
                              ? 'bg-white/20 text-white'
                              : 'bg-primary-50 text-primary-600'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={isHighlighted ? 'text-white' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block w-full text-center rounded-full py-3.5 px-5 text-base font-extrabold transition-all ${
                    isHighlighted
                      ? 'bg-white text-primary-700 hover:bg-blue-50'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Friendly Coaching Card */}
        <div className="mt-7 rounded-[28px] border-2 border-blue-100 bg-white p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-violet-100 text-violet-800 px-3.5 py-1 text-xs font-extrabold mb-2.5">
              Birebir Sınav Koçluğu · odtubilgisayarkocluk.org
            </span>
            <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-slate-900">
              Özel ders yerine haftalık takip ve YKS / LGS koçluğu mu arıyorsun?
            </h3>
            <p className="mt-2 text-base font-medium text-slate-600 leading-relaxed">
              Kişiye özel haftalık çalışma programı, deneme analizi ve motivasyon takibini ayrı
              koçluk sayfamdan inceleyebilirsin.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-slate-200 bg-white px-5 py-3 text-sm sm:text-base font-bold text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              LGS Koçluğu ↗
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-violet-600 px-5 py-3 text-sm sm:text-base font-bold text-white hover:bg-violet-700 transition-colors"
            >
              YKS Koçluğu ↗
            </a>
          </div>
        </div>

        {/* How it works — Big Friendly 3 Steps */}
        <div id="how-it-works" className="mt-16 pt-12 border-t border-slate-200/80 scroll-mt-20">
          <div className="text-center max-w-xl mx-auto mb-9">
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
              Derslere Nasıl Başlıyoruz?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[26px] border-2 border-slate-200/80 bg-white p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 font-display text-xl font-semibold text-primary-700">
                  {item.step}
                </span>
                <h4 className="mt-4 font-display text-xl font-semibold text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-2 text-base font-medium text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border-2 border-slate-200/70 bg-white px-6 py-5 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
            <strong className="font-extrabold text-slate-900">Konum &amp; Program Notu:</strong>{' '}
            {CONTACT.locationNote}
          </div>
        </div>
      </div>
    </section>
  )
}
