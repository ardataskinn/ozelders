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
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FBF8F3] border-y border-[#EFE6DA] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <span className="inline-block rounded-full bg-[#FBF0E4] border border-[#EDD8BE] text-[#9A421D] px-3.5 py-1 text-xs sm:text-sm font-bold mb-2.5">
              Şeffaf Ücretler
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A1E17]">
              Ders Paketleri
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border border-[#E8DDD0] bg-white p-1.5 shadow-[0_6px_20px_rgba(42,30,23,0.05)]"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-all ${
                  mode === 'online'
                    ? 'bg-[#2A1E17] text-white shadow-sm'
                    : 'text-[#6E5C50] hover:text-[#2A1E17]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Online</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('inPerson')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-[#2A1E17] text-white shadow-sm'
                    : 'text-[#6E5C50] hover:text-[#2A1E17]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Ankara Yüz Yüze</span>
              </button>
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#7B695D]">
              {mode === 'online'
                ? 'Canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşım bana ait'}
            </span>
          </div>
        </div>

        {/* Warm Honey & Apricot First-Lesson Campaign Card */}
        <div className="relative mb-9 rounded-[30px] border border-[#ECD3B5] bg-gradient-to-br from-[#FFF9F2] via-white to-[#FDF1E2] p-6 sm:p-8 shadow-[0_14px_38px_rgba(184,74,39,0.08)]">
          <div className="hidden sm:inline-flex items-center rounded-full bg-[#2A1E17] text-[#F5CFA0] px-4 py-1 text-xs font-extrabold tracking-wide shadow-md rotate-[2deg] absolute -top-3.5 right-8">
            {campaignPrice.discountLabel.toUpperCase()}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="rounded-full bg-[#D9822B] text-white px-3.5 py-0.5 text-xs sm:text-sm font-bold">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="text-sm font-bold text-[#7B695D]">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E17]">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-[#6B5A4E]">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#EDE0D1] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#4D3D33]"
                  >
                    <span className="text-[#B84A27] font-extrabold">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3.5 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EEDBC6] flex-shrink-0">
              <div className="flex items-baseline gap-2.5">
                <span className="text-lg font-bold text-[#A59387] line-through">
                  {campaignPrice.originalPrice}
                </span>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-[#2A1E17]">
                  {campaignPrice.price}
                </span>
              </div>
              <a
                href={campaignWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#B84A27] px-7 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(184,74,39,0.28)] hover:bg-[#A03E1F] hover:-translate-y-0.5 transition-all"
              >
                <span>İlk Dersi Planla</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Warm Classy Package Cards (Featured: Rich Roasted Terracotta-Copper) */}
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
                className={`relative flex flex-col justify-between rounded-[30px] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-gradient-to-br from-[#B84A27] via-[#A33D1D] to-[#873015] text-white border border-[#C95E3B] shadow-[0_24px_54px_rgba(163,61,29,0.28)]'
                    : 'bg-white text-[#2A1E17] border border-[#EAE0D5] shadow-[0_6px_22px_rgba(42,30,23,0.04)] hover:border-[#DEC9B3]'
                }`}
              >
                {isHighlighted && pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F5CFA0] text-[#2A1E17] px-4 py-1 text-xs font-extrabold shadow-md">
                    ★ {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isHighlighted
                          ? 'bg-white/15 text-[#FDE8CC]'
                          : 'bg-[#F6F1EA] text-[#6E5C50]'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {!isHighlighted && pkg.badge && (
                      <span className="rounded-full bg-[#FBF0E4] border border-[#EDD8BE] text-[#9A421D] px-3 py-1 text-xs font-bold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight mt-1">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-base font-medium ${
                      isHighlighted ? 'text-[#FCE2CE]' : 'text-[#6B5A4E]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div
                    className={`mt-6 pb-5 border-b ${
                      isHighlighted ? 'border-white/15' : 'border-[#F2EBE2]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-4xl sm:text-5xl font-semibold">
                        {p.total}
                      </span>
                      {p.savingsNote && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            isHighlighted
                              ? 'bg-[#F5CFA0]/25 text-[#FFF2DF]'
                              : 'bg-[#EDF5EE] text-[#35633E]'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1 text-sm font-bold ${
                          isHighlighted ? 'text-[#F9D8BF]' : 'text-[#7B695D]'
                        }`}
                      >
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold">
                        <span
                          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isHighlighted
                              ? 'bg-white/20 text-[#FDE8CC]'
                              : 'bg-[#FBF0E4] text-[#B84A27]'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={isHighlighted ? 'text-white' : 'text-[#4D3D33]'}>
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
                  className={`mt-7 block w-full text-center rounded-full py-3.5 px-5 text-base font-bold transition-all ${
                    isHighlighted
                      ? 'bg-[#FFF8F0] text-[#8E3317] hover:bg-[#FDEBD6] shadow-[0_8px_20px_rgba(0,0,0,0.16)]'
                      : 'bg-[#2A1E17] text-white hover:bg-[#3F2E24]'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Coaching + 3-Step Strip */}
        <div className="mt-8 grid lg:grid-cols-12 gap-5">
          {/* Coaching Card */}
          <div className="lg:col-span-5 rounded-[28px] border border-[#EAE0D5] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_20px_rgba(42,30,23,0.03)]">
            <div>
              <span className="inline-block rounded-full bg-[#FBF0E4] text-[#9A421D] px-3 py-1 text-xs font-bold mb-2.5">
                Sınav Koçluğu · odtubilgisayarkocluk.org
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#2A1E17]">
                YKS &amp; LGS Birebir Koçluk
              </h3>
              <p className="mt-1.5 text-base font-medium text-[#6B5A4E]">
                Haftalık program, deneme analizi ve motivasyon takibi için ayrı koçluk sayfam.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#DFD2C3] bg-white px-4 py-2 text-sm font-bold text-[#2A1E17] hover:border-[#2A1E17] transition-colors"
              >
                LGS Koçluğu ↗
              </a>
              <a
                href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#2A1E17] px-4 py-2 text-sm font-bold text-white hover:bg-[#3F2E24] transition-colors"
              >
                YKS Koçluğu ↗
              </a>
            </div>
          </div>

          {/* 3-Step Box + Location */}
          <div className="lg:col-span-7 rounded-[28px] border border-[#EAE0D5] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_20px_rgba(42,30,23,0.03)]">
            <div>
              <span className="inline-block rounded-full bg-[#F6F1EA] text-[#5C4B40] px-3 py-1 text-xs font-bold mb-4">
                Nasıl Başlıyoruz?
              </span>
              <div className="grid sm:grid-cols-3 gap-5">
                {PROCESS_STEPS.map((item, idx) => {
                  const numColor =
                    idx === 0
                      ? 'bg-[#B84A27] text-white'
                      : idx === 1
                        ? 'bg-[#F3C27A] text-[#2A1E17]'
                        : 'bg-[#2A1E17] text-white'
                  return (
                    <div key={item.step}>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl font-display text-base font-semibold ${numColor}`}
                      >
                        {item.step}
                      </span>
                      <h4 className="mt-2.5 font-display text-lg font-semibold text-[#2A1E17]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#6B5A4E] leading-snug">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-[#F2EBE2] text-xs sm:text-sm font-bold text-[#7B695D]">
              {CONTACT.locationShort}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
