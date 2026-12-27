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
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-y border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
              Şeffaf Ücretlendirme
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Özel Ders Paketleri &amp; Fiyatlar
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Tüm dersler birebir işlenir. İhtiyacına göre tek seferlik yazılı desteği ya da düzenli
              aylık program seçebilirsin.
            </p>
          </div>

          {/* Segmented Toggle: Online / Ankara Yüz Yüze */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  mode === 'online'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Online Ders
              </button>
              <button
                type="button"
                onClick={() => setMode('inPerson')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ankara Yüz Yüze
              </button>
            </div>
            <span className="text-xs text-slate-500">
              {mode === 'online'
                ? 'Grafik tablet + canlı tahta + PDF ders notu'
                : 'Ankara içi ulaşımı kendim sağlıyorum (Çankaya ve çevresi)'}
            </span>
          </div>
        </div>

        {/* First Lesson Campaign Banner */}
        <div className="mb-8 rounded-2xl border border-amber-200/90 bg-gradient-to-r from-amber-50/80 via-white to-white p-6 sm:p-7 shadow-[0_2px_16px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  {campaignPrice.discountLabel}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-slate-700">
                    <span className="text-emerald-600 font-bold">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-amber-200/60 flex-shrink-0">
              <div className="flex items-baseline gap-2.5">
                <span className="text-sm font-medium text-slate-400 line-through">
                  {campaignPrice.originalPrice}
                </span>
                <span className="text-3xl font-bold tracking-tight text-slate-900">
                  {campaignPrice.price}
                </span>
              </div>
              <a
                href={campaignWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors shadow-sm"
              >
                <span>İlk Ders Randevusu Al</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Lesson Packages Grid */}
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
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all ${
                  isHighlighted
                    ? 'bg-slate-900 text-white border border-slate-900 shadow-[0_14px_36px_rgba(15,23,42,0.16)]'
                    : 'bg-white text-slate-900 border border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isHighlighted
                            ? 'bg-primary-500 text-white'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold tracking-tight">{pkg.name}</h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Price block */}
                  <div
                    className={`mt-6 pb-6 border-b ${
                      isHighlighted ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-bold tracking-tight">
                        {p.total}
                      </span>
                      {p.savingsNote && (
                        <span
                          className={`text-xs font-semibold rounded-md px-2 py-0.5 ${
                            isHighlighted
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1 text-xs font-medium ${
                          isHighlighted ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 font-bold ${
                            isHighlighted ? 'text-primary-400' : 'text-primary-600'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={isHighlighted ? 'text-slate-200' : 'text-slate-700'}>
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
                  className={`mt-8 block w-full text-center rounded-xl py-3 px-4 text-sm font-semibold transition-colors ${
                    isHighlighted
                      ? 'bg-white text-slate-900 hover:bg-slate-100'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Dedicated Coaching Banner */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1.5">
              <span>Birebir Sınav Koçluğu</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 normal-case font-medium">odtubilgisayarkocluk.org</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Özel ders yerine haftalık takip ve YKS / LGS koçluğu mu arıyorsun?
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Haftalık kişiye özel ders programı, deneme analizi, sınav stratejisi ve motivasyon
              takibini ayrı koçluk sitem üzerinden detaylarıyla inceleyebilirsin.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <a
              href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              LGS Koçluğu ↗
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
            >
              YKS Koçluğu ↗
            </a>
          </div>
        </div>

        {/* How it works (3 clean steps) */}
        <div id="how-it-works" className="mt-16 pt-12 border-t border-slate-200/80 scroll-mt-20">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
              Süreç
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              Derslere Nasıl Başlıyoruz?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/80 bg-white p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-700">
                  {item.step}
                </span>
                <h4 className="mt-4 text-base font-bold text-slate-900">{item.title}</h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Concise Location & Schedule note */}
          <div className="mt-6 rounded-xl border border-slate-200/80 bg-white px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700">
              i
            </span>
            <p className="leading-relaxed">
              <strong className="font-semibold text-slate-800">Konum &amp; Program Notu:</strong>{' '}
              {CONTACT.locationNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
