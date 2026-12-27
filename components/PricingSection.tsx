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
      className="relative py-20 sm:py-24 px-5 sm:px-8 bg-[#F6F8FD] bg-math-grid border-y border-slate-200/70 scroll-mt-20 overflow-hidden"
    >
      {/* Ş3 + R6: Soft drifting pastel glass backdrop clouds */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute top-16 -left-16 h-80 w-80 rounded-full bg-[#DCEAFF]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow-delayed pointer-events-none absolute bottom-20 -right-16 h-96 w-96 rounded-full bg-[#EDE5FF]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#FEF5DC]/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header + Frosted Hairline Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block rounded-full bg-white/80 backdrop-blur-sm border border-indigo-200/60 text-[#525EC4] px-3.5 py-1 text-xs sm:text-sm font-bold mb-2.5">
              Şeffaf Ücretler
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2433]">
              Ders Paketleri
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border border-slate-200/80 bg-white/80 backdrop-blur-md p-1"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-all ${
                  mode === 'online'
                    ? 'bg-[#525EC4] text-white shadow-sm'
                    : 'text-slate-500 hover:text-[#1E2433]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Online</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('inPerson')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-bold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-[#525EC4] text-white shadow-sm'
                    : 'text-slate-500 hover:text-[#1E2433]'
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Ankara Yüz Yüze</span>
              </button>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-500">
              {mode === 'online'
                ? 'Canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşım bana ait'}
            </span>
          </div>
        </div>

        {/* Ş5: Perforated Coupon / Voucher Card (with real semicircular notches & dashed tear line) + Ş4 hand-drawn circle around price */}
        <div className="relative mb-12">
          <div className="relative rounded-[28px] border border-[#EBDAA8]/90 bg-white/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(82,94,196,0.06)] overflow-visible">
            <div className="grid lg:grid-cols-12 relative">
              {/* Left Coupon Body */}
              <div className="lg:col-span-8 p-6 sm:p-8 lg:pr-10">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] border border-[#F5DF9B] text-[#8A6518] px-3.5 py-0.5 text-xs sm:text-sm font-bold">
                    <span>✦</span> {FIRST_LESSON_CAMPAIGN.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-500">
                    {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                  </span>
                  <span className="text-xs font-bold text-[#525EC4]">
                    · {campaignPrice.discountLabel}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2433]">
                  {FIRST_LESSON_CAMPAIGN.title}
                </h3>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-slate-500">
                  {FIRST_LESSON_CAMPAIGN.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200/70 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-600"
                    >
                      <span className="text-[#5B68C9]">✓</span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ş5: Perforated vertical tear seam + semicircular coupon notches */}
              <div className="relative lg:col-span-4 border-t lg:border-t-0 lg:border-l border-dashed border-[#DFC98A] bg-[#FFFCF2]/80 rounded-b-[28px] lg:rounded-b-none lg:rounded-r-[28px] p-6 sm:p-8 flex flex-col justify-center items-start lg:items-center">
                {/* Desktop top & bottom coupon cutout notches */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -top-3 -left-3 h-6 w-6 rounded-full bg-[#F6F8FD] border-b border-[#EBDAA8]/90"
                />
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-[#F6F8FD] border-t border-[#EBDAA8]/90"
                />
                {/* Mobile left & right coupon cutout notches */}
                <span
                  aria-hidden="true"
                  className="lg:hidden absolute -top-3 -left-3 h-6 w-6 rounded-full bg-[#F6F8FD] border-r border-[#EBDAA8]/90"
                />
                <span
                  aria-hidden="true"
                  className="lg:hidden absolute -top-3 -right-3 h-6 w-6 rounded-full bg-[#F6F8FD] border-l border-[#EBDAA8]/90"
                />

                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9C7A2F] mb-2">
                  Tanışma Kuponu
                </span>

                {/* Ş4: Hand-drawn organic circle around campaign price */}
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-slate-400 line-through">
                    {campaignPrice.originalPrice}
                  </span>
                  <div className="relative inline-flex items-center justify-center px-3.5 py-1.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 150 68"
                      fill="none"
                      className="pointer-events-none absolute inset-0 h-full w-full text-[#E5B852]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M16 14C46 2 118 3 137 19C152 32 140 54 108 61C72 68 18 63 8 44C1 30 14 14 36 10"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="relative font-display text-4xl font-semibold text-[#1E2433]">
                      {campaignPrice.price}
                    </span>
                  </div>
                </div>

                <a
                  href={campaignWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E2433] px-6 py-3 text-sm sm:text-base font-bold text-white hover:bg-[#313B52] transition-colors"
                >
                  <span>Kuponu Kullan</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ş3 + Ş6: 3 Frosted Hairline Package Cards + Ş4 Hand-drawn arrow pointing to "En Çok Seçilen" */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {LESSON_PACKAGES.map((pkg) => {
            const p = pkg.pricing[mode]
            const waHref = buildWhatsAppUrl(
              `Merhaba Arda Hocam, ${modeLabel} "${pkg.name}" (${p.total}) hakkında bilgi almak istiyorum.`
            )
            const isHighlighted = Boolean(pkg.highlighted)

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-white/95 via-[#F5F3FF]/90 to-[#EEF4FF]/90 border border-[#A5B0EE] shadow-[0_18px_46px_rgba(82,94,196,0.12)]'
                    : 'bg-white/75 border border-slate-200/75 shadow-[0_4px_20px_rgba(30,36,51,0.03)] hover:bg-white/90 hover:border-indigo-200/70'
                }`}
              >
                {/* Ş4: Cute hand-drawn curved arrow + handwritten-feel label above featured card */}
                {isHighlighted && pkg.badge && (
                  <div className="absolute -top-9 right-5 flex items-end gap-1 pointer-events-none select-none">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 42 32"
                      fill="none"
                      className="h-7 w-9 text-[#7C88E0] translate-y-1"
                    >
                      <path
                        d="M36 5C23 4 12 11 9 25M9 25L4 19M9 25L15 21"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="rounded-full bg-[#FEF3C7] border border-[#F3DC96] px-3 py-0.5 text-xs font-bold text-[#8A6518] -translate-y-1">
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isHighlighted
                          ? 'bg-[#EAEFFF] text-[#4C58B5]'
                          : 'bg-slate-100/80 text-slate-600'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {!isHighlighted && pkg.badge && (
                      <span className="rounded-full bg-[#F3EEFF] text-[#6B5CC2] px-3 py-1 text-xs font-bold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#1E2433] leading-tight mt-1">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-slate-500">{pkg.tagline}</p>

                  {/* Hairline Price Divider */}
                  <div className="mt-6 pb-5 border-b border-slate-200/70">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-4xl sm:text-5xl font-semibold text-[#1E2433]">
                        {p.total}
                      </span>
                      {p.savingsNote && (
                        <span className="rounded-full bg-[#EAF7F0] text-[#2B7A54] px-2.5 py-0.5 text-xs font-bold">
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div className="mt-1 text-sm font-semibold text-slate-400">
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Clean Features */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold text-slate-600">
                        <span className="mt-0.5 text-[#5B68C9] font-bold">✓</span>
                        <span>{feat}</span>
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
                      ? 'bg-[#525EC4] text-white shadow-[0_8px_22px_rgba(82,94,196,0.24)] hover:bg-[#4551B2]'
                      : 'border border-slate-300/90 bg-white text-[#1E2433] hover:border-[#525EC4] hover:text-[#525EC4]'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Frosted Hairline Coaching + 3-Step Strip */}
        <div className="mt-8 grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-[26px] border border-slate-200/75 bg-white/75 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#F3EEFF] text-[#6B5CC2] px-3 py-1 text-xs font-bold mb-2.5">
                Sınav Koçluğu · odtubilgisayarkocluk.org
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#1E2433]">
                YKS &amp; LGS Birebir Koçluk
              </h3>
              <p className="mt-1.5 text-base font-medium text-slate-500">
                Haftalık program, deneme analizi ve motivasyon takibi için ayrı koçluk sayfam.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-200/90 bg-white px-4 py-2 text-sm font-bold text-[#1E2433] hover:border-[#6B5CC2] hover:text-[#6B5CC2] transition-colors"
              >
                LGS Koçluğu ↗
              </a>
              <a
                href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#6B5CC2] px-4 py-2 text-sm font-bold text-white hover:bg-[#5B4DB2] transition-colors"
              >
                YKS Koçluğu ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[26px] border border-slate-200/75 bg-white/75 backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#EEF4FF] text-[#4C6BB5] px-3 py-1 text-xs font-bold mb-4">
                Nasıl Başlıyoruz?
              </span>
              <div className="grid sm:grid-cols-3 gap-5">
                {PROCESS_STEPS.map((item, idx) => {
                  const badge =
                    idx === 0
                      ? 'bg-[#EEF4FF] text-[#4C6BB5]'
                      : idx === 1
                        ? 'bg-[#FEF3C7] text-[#8A6518]'
                        : 'bg-[#F3EEFF] text-[#6B5CC2]'
                  return (
                    <div key={item.step}>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-base font-semibold ${badge}`}
                      >
                        {item.step}
                      </span>
                      <h4 className="mt-2.5 font-display text-lg font-semibold text-[#1E2433]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-slate-500 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-slate-200/60 text-xs sm:text-sm font-semibold text-slate-500">
              {CONTACT.locationShort}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
