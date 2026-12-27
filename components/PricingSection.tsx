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
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F8F7F4] border-y border-stone-200/80 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <span className="inline-block rounded-full bg-[#FAF2E1] border border-[#E8D8B8] text-[#8A5D1A] px-3.5 py-1 text-xs sm:text-sm font-bold mb-2.5">
              Şeffaf Ücretler
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#111C33]">
              Ders Paketleri
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border border-stone-200 bg-white p-1.5 shadow-[0_6px_20px_rgba(17,28,51,0.05)]"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-all ${
                  mode === 'online'
                    ? 'bg-[#111C33] text-white shadow-sm'
                    : 'text-stone-600 hover:text-[#111C33]'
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
                    ? 'bg-[#111C33] text-white shadow-sm'
                    : 'text-stone-600 hover:text-[#111C33]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Ankara Yüz Yüze</span>
              </button>
            </div>
            <span className="text-xs sm:text-sm font-bold text-stone-500">
              {mode === 'online'
                ? 'Canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşım bana ait'}
            </span>
          </div>
        </div>

        {/* Champagne-Gold Luxury First-Lesson Campaign Card */}
        <div className="relative mb-9 rounded-[30px] border border-[#E6D3AD] bg-gradient-to-br from-[#FDF9F0] via-white to-[#FAF3E4] p-6 sm:p-8 shadow-[0_14px_38px_rgba(17,28,51,0.06)]">
          <div className="hidden sm:inline-flex items-center rounded-full bg-[#111C33] text-[#F5D693] px-4 py-1 text-xs font-extrabold tracking-wide shadow-md rotate-[2deg] absolute -top-3.5 right-8">
            {campaignPrice.discountLabel.toUpperCase()}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="rounded-full bg-[#C48B32] text-white px-3.5 py-0.5 text-xs sm:text-sm font-bold">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="text-sm font-bold text-stone-500">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111C33]">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-stone-600">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#EAE0CC] px-3.5 py-1 text-xs sm:text-sm font-bold text-stone-700"
                  >
                    <span className="text-[#B47B2B] font-extrabold">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3.5 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EADCC1] flex-shrink-0">
              <div className="flex items-baseline gap-2.5">
                <span className="text-lg font-bold text-stone-400 line-through">
                  {campaignPrice.originalPrice}
                </span>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-[#111C33]">
                  {campaignPrice.price}
                </span>
              </div>
              <a
                href={campaignWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#C48B32] px-7 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(196,139,50,0.28)] hover:bg-[#B07A26] hover:-translate-y-0.5 transition-all"
              >
                <span>İlk Dersi Planla</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Refined Package Cards (Center: Prestigious Midnight Navy + Champagne Gold) */}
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
                    ? 'bg-gradient-to-br from-[#111C33] via-[#172542] to-[#1D3056] text-white border border-[#2A3F6B] shadow-[0_24px_54px_rgba(17,28,51,0.26)]'
                    : 'bg-white text-[#111C33] border border-stone-200/90 shadow-[0_6px_22px_rgba(17,28,51,0.04)] hover:border-stone-300'
                }`}
              >
                {isHighlighted && pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#E5C07B] text-[#111C33] px-4 py-1 text-xs font-extrabold shadow-md">
                    ★ {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isHighlighted
                          ? 'bg-white/10 text-[#E5C07B]'
                          : 'bg-[#F5F4F0] text-stone-600'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {!isHighlighted && pkg.badge && (
                      <span className="rounded-full bg-[#FAF2E1] border border-[#E8D8B8] text-[#8A5D1A] px-3 py-1 text-xs font-bold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight mt-1">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-base font-medium ${
                      isHighlighted ? 'text-slate-300' : 'text-stone-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div
                    className={`mt-6 pb-5 border-b ${
                      isHighlighted ? 'border-white/15' : 'border-stone-100'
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
                              ? 'bg-[#E5C07B]/20 text-[#F5D693]'
                              : 'bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1 text-sm font-bold ${
                          isHighlighted ? 'text-slate-300' : 'text-stone-500'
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
                              ? 'bg-[#E5C07B]/20 text-[#E5C07B]'
                              : 'bg-[#FAF2E1] text-[#A27024]'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={isHighlighted ? 'text-slate-100' : 'text-stone-700'}>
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
                      ? 'bg-[#E5C07B] text-[#111C33] hover:bg-[#ECCD92] shadow-[0_8px_20px_rgba(0,0,0,0.2)]'
                      : 'bg-[#111C33] text-white hover:bg-[#1C2D4F]'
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
          <div className="lg:col-span-5 rounded-[28px] border border-stone-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_20px_rgba(17,28,51,0.03)]">
            <div>
              <span className="inline-block rounded-full bg-[#FAF2E1] text-[#8A5D1A] px-3 py-1 text-xs font-bold mb-2.5">
                Sınav Koçluğu · odtubilgisayarkocluk.org
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#111C33]">
                YKS &amp; LGS Birebir Koçluk
              </h3>
              <p className="mt-1.5 text-base font-medium text-stone-600">
                Haftalık program, deneme analizi ve motivasyon takibi için ayrı koçluk sayfam.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-[#111C33] hover:border-[#111C33] transition-colors"
              >
                LGS Koçluğu ↗
              </a>
              <a
                href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#111C33] px-4 py-2 text-sm font-bold text-white hover:bg-[#1C2D4F] transition-colors"
              >
                YKS Koçluğu ↗
              </a>
            </div>
          </div>

          {/* 3-Step Box + Location */}
          <div className="lg:col-span-7 rounded-[28px] border border-stone-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_20px_rgba(17,28,51,0.03)]">
            <div>
              <span className="inline-block rounded-full bg-[#F5F4F0] text-stone-700 px-3 py-1 text-xs font-bold mb-4">
                Nasıl Başlıyoruz?
              </span>
              <div className="grid sm:grid-cols-3 gap-5">
                {PROCESS_STEPS.map((item, idx) => {
                  const numColor =
                    idx === 0
                      ? 'bg-[#111C33] text-white'
                      : idx === 1
                        ? 'bg-[#E5C07B] text-[#111C33]'
                        : 'bg-[#1E3A6D] text-white'
                  return (
                    <div key={item.step}>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl font-display text-base font-semibold ${numColor}`}
                      >
                        {item.step}
                      </span>
                      <h4 className="mt-2.5 font-display text-lg font-semibold text-[#111C33]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-stone-600 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-stone-100 text-xs sm:text-sm font-bold text-stone-500">
              {CONTACT.locationShort}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
