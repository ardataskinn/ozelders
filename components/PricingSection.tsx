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
      className="py-16 sm:py-24 px-5 sm:px-8 bg-[#F6F8FF] border-y-2 border-indigo-100/70 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header + Icon Pill Toggle */}
        <div className="text-center max-w-2xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-indigo-100 text-indigo-700 px-4 py-1.5 text-sm font-extrabold mb-3">
            Net ve Şeffaf Fiyatlar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Ders Paketleri &amp; Ücretler
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-slate-600">
            İster yazılı öncesi tek bir ders, ister haftalık düzenli program — ihtiyacına göre seç.
          </p>

          {/* Enhanced Mode Switch */}
          <div className="mt-7 inline-flex flex-col items-center gap-2.5">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border-2 border-indigo-100 bg-white p-1.5 shadow-[0_6px_20px_rgba(79,70,229,0.08)]"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-base font-extrabold transition-all ${
                  mode === 'online'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Online Ders</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('inPerson')}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-base font-extrabold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Ankara Yüz Yüze</span>
              </button>
            </div>
            <span className="text-sm font-bold text-slate-500">
              {mode === 'online'
                ? 'Grafik tablet + canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşımı kendim sağlıyorum (Çankaya ve çevresi)'}
            </span>
          </div>
        </div>

        {/* Sunny First-Lesson Campaign Card with cheerful sticker badge */}
        <div className="relative mb-10 rounded-[30px] border-2 border-amber-300/90 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFF7E6] p-7 sm:p-9 shadow-[0_14px_38px_rgba(245,158,11,0.12)]">
          {/* Playful tilted discount sticker */}
          <div className="hidden sm:inline-flex items-center rounded-full bg-rose-500 text-white px-4 py-1.5 text-xs font-extrabold tracking-wide shadow-md rotate-[3deg] absolute -top-3.5 right-8">
            {campaignPrice.discountLabel.toUpperCase()}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="rounded-full bg-amber-400 text-slate-900 px-3.5 py-1 text-xs sm:text-sm font-extrabold">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="rounded-full bg-white border-2 border-amber-200 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-700">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
                <span className="sm:hidden text-xs font-extrabold text-rose-600">
                  {campaignPrice.discountLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-700"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-base font-extrabold text-slate-900 shadow-[0_4px_0_#d97706] hover:bg-amber-300 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>İlk Ders Randevusu Al</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Elevated Rounded Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-stretch">
          {LESSON_PACKAGES.map((pkg, idx) => {
            const p = pkg.pricing[mode]
            const waHref = buildWhatsAppUrl(
              `Merhaba Arda Hocam, ${modeLabel} "${pkg.name}" (${p.total}) hakkında bilgi almak istiyorum.`
            )
            const isHighlighted = Boolean(pkg.highlighted)

            const accentPill =
              idx === 0
                ? 'bg-sky-100 text-sky-800'
                : idx === 2
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-300 text-slate-900'

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[30px] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1.5 ${
                  isHighlighted
                    ? 'bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 text-white border-2 border-indigo-500 shadow-[0_22px_50px_rgba(79,70,229,0.28)]'
                    : 'bg-white text-slate-900 border-2 border-slate-200/85 shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:border-indigo-200 hover:shadow-[0_14px_34px_rgba(79,70,229,0.08)]'
                }`}
              >
                {/* Floating straddling top badge for the highlighted card */}
                {isHighlighted && pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-300 text-slate-900 px-4 py-1 text-xs font-extrabold shadow-md border-2 border-white">
                    ★ {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        isHighlighted ? 'bg-white/15 text-blue-50' : accentPill
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {!isHighlighted && pkg.badge && (
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 text-xs font-extrabold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight mt-2">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-base font-medium leading-relaxed ${
                      isHighlighted ? 'text-indigo-100' : 'text-slate-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Price block */}
                  <div
                    className={`mt-6 pb-6 border-b-2 ${
                      isHighlighted ? 'border-white/15' : 'border-slate-100'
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
                              ? 'bg-emerald-400/25 text-emerald-100'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1.5 text-sm font-bold ${
                          isHighlighted ? 'text-indigo-100' : 'text-slate-500'
                        }`}
                      >
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold">
                        <span
                          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isHighlighted
                              ? 'bg-white/20 text-white'
                              : 'bg-indigo-50 text-indigo-600'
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
                  className={`mt-8 block w-full text-center rounded-full py-3.5 px-5 text-base font-extrabold transition-all active:translate-y-0.5 ${
                    isHighlighted
                      ? 'bg-white text-indigo-700 shadow-[0_4px_0_rgba(15,23,42,0.18)] hover:bg-amber-50 active:shadow-none'
                      : 'bg-slate-900 text-white shadow-[0_4px_0_#020617] hover:bg-slate-800 active:shadow-none'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Dedicated Coaching Banner */}
        <div className="mt-8 rounded-[30px] border-2 border-violet-200/80 bg-gradient-to-r from-violet-50/80 via-white to-indigo-50/70 p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-violet-600 text-white px-3.5 py-1 text-xs font-extrabold mb-2.5">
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
              className="rounded-full border-2 border-violet-200 bg-white px-5 py-3 text-sm sm:text-base font-extrabold text-violet-900 hover:border-violet-300 hover:bg-violet-50 transition-colors"
            >
              LGS Koçluğu ↗
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-violet-600 px-5 py-3 text-sm sm:text-base font-extrabold text-white shadow-[0_4px_0_#5b21b6] hover:bg-violet-500 active:translate-y-0.5 active:shadow-none transition-all"
            >
              YKS Koçluğu ↗
            </a>
          </div>
        </div>

        {/* Connected 3-Step Friendly Timeline */}
        <div id="how-it-works" className="mt-16 pt-12 border-t-2 border-indigo-100/80 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="inline-block rounded-full bg-white border-2 border-indigo-100 text-indigo-700 px-4 py-1 text-sm font-extrabold mb-3">
              3 Basit Adım
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
              Derslere Nasıl Başlıyoruz?
            </h3>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Subtle dashed connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-12 left-[18%] right-[18%] border-t-2 border-dashed border-indigo-200 pointer-events-none"
            />

            {PROCESS_STEPS.map((item, idx) => {
              const badgeColor =
                idx === 0
                  ? 'bg-indigo-600 text-white'
                  : idx === 1
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-emerald-500 text-white'
              return (
                <div
                  key={item.step}
                  className="relative rounded-[28px] border-2 border-white bg-white p-7 shadow-[0_8px_24px_rgba(79,70,229,0.06)] text-center"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl font-display text-2xl font-semibold shadow-sm ${badgeColor}`}
                  >
                    {item.step}
                  </span>
                  <h4 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-base font-medium text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-7 rounded-3xl border-2 border-indigo-100 bg-white px-6 py-5 text-sm sm:text-base font-semibold text-slate-600 leading-relaxed text-center">
            <strong className="font-extrabold text-slate-900">Konum &amp; Program Notu:</strong>{' '}
            {CONTACT.locationNote}
          </div>
        </div>
      </div>
    </section>
  )
}
