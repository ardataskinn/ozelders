'use client'

import { useState } from 'react'
import {
  FIRST_LESSON_CAMPAIGN,
  LESSON_PACKAGES,
  buildWhatsAppUrl,
  type LessonMode,
} from '@/lib/pricingConfig'

export default function PricingSection() {
  const [mode, setMode] = useState<LessonMode>('online')
  const modeLabel = mode === 'online' ? 'Online' : 'Ankara Yüz Yüze'
  const campaignPrice = FIRST_LESSON_CAMPAIGN.pricing[mode]

  const campaignWhatsAppUrl = buildWhatsAppUrl(
    `Merhaba Arda Hocam, ${modeLabel} "${FIRST_LESSON_CAMPAIGN.title}" (${campaignPrice.price}) için uygun günleri konuşabilir miyiz?`
  )

  return (
    <section
      id="pricing"
      className="relative py-16 sm:py-20 px-5 sm:px-8 bg-[#F4FAF8] bg-math-grid border-y-2 border-teal-100/80 scroll-mt-20 overflow-hidden"
    >
      {/* Soft ambient glass clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-16 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-16 h-80 w-80 rounded-full bg-amber-100/55 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Clean Header + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
              Ders Paketleri
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div
              role="group"
              aria-label="Ders formatı seçimi"
              className="inline-flex rounded-full border-2 border-teal-100 bg-white/95 backdrop-blur-sm p-1.5 shadow-[0_6px_20px_rgba(13,148,136,0.08)]"
            >
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-extrabold transition-all ${
                  mode === 'online'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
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
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-extrabold transition-all ${
                  mode === 'inPerson'
                    ? 'bg-teal-600 text-white shadow-sm'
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
            <span className="text-xs sm:text-sm font-bold text-slate-500">
              {mode === 'online'
                ? 'Canlı tahta + PDF ders notu dahil'
                : 'Ankara içi ulaşım bana ait'}
            </span>
          </div>
        </div>

        {/* Clean, Natural First-Lesson Card (non-ecommerce look) */}
        <div className="relative mb-12 rounded-[30px] border-2 border-orange-200/90 bg-white/95 backdrop-blur-xl shadow-[0_12px_34px_rgba(249,115,22,0.08)]">
          <div className="grid lg:grid-cols-12">
            {/* Left content */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:pr-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="rounded-full bg-amber-200/90 text-slate-900 px-3.5 py-0.5 text-xs sm:text-sm font-extrabold">
                  {FIRST_LESSON_CAMPAIGN.badge}
                </span>
                <span className="text-sm font-bold text-slate-500">
                  {modeLabel} · {FIRST_LESSON_CAMPAIGN.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                {FIRST_LESSON_CAMPAIGN.title}
              </h3>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-slate-600">
                {FIRST_LESSON_CAMPAIGN.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {FIRST_LESSON_CAMPAIGN.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F2] border border-orange-200/70 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-700"
                  >
                    <span className="text-teal-600 font-extrabold">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right price & direct CTA */}
            <div className="lg:col-span-4 border-t-2 lg:border-t-0 lg:border-l-2 border-orange-100 bg-gradient-to-br from-[#FFF9F2] to-[#FFFDF7] rounded-b-[28px] lg:rounded-b-none lg:rounded-r-[28px] p-6 sm:p-8 flex flex-col justify-center items-start lg:items-center">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-slate-400 line-through">
                  {campaignPrice.originalPrice}
                </span>
                <div className="relative inline-flex items-center justify-center px-3.5 py-1.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 150 68"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full text-amber-400"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M16 14C46 2 118 3 137 19C152 32 140 54 108 61C72 68 18 63 8 44C1 30 14 14 36 10"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="relative font-display text-4xl font-semibold text-slate-900">
                    {campaignPrice.price}
                  </span>
                </div>
              </div>

              <a
                href={campaignWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-base font-extrabold text-white shadow-[0_4px_0_#c2410c] hover:bg-orange-400 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>İlk Ders İçin Yaz</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Concrete, Clean Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {LESSON_PACKAGES.map((pkg, idx) => {
            const p = pkg.pricing[mode]
            const waHref = buildWhatsAppUrl(
              `Merhaba Arda Hocam, ${modeLabel} "${pkg.name}" (${p.total}) hakkında bilgi almak istiyorum.`
            )
            const isHighlighted = Boolean(pkg.highlighted)

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[30px] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1.5 ${
                  isHighlighted
                    ? 'bg-gradient-to-br from-teal-600 via-teal-600 to-emerald-700 text-white border-2 border-teal-500 shadow-[0_22px_50px_rgba(13,148,136,0.26)]'
                    : 'bg-white/90 backdrop-blur-md text-slate-900 border-2 border-slate-200/80 shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:border-teal-200 hover:bg-white'
                }`}
              >
                {/* Hand-drawn arrow pointing to featured package */}
                {isHighlighted && pkg.badge && (
                  <div className="absolute -top-9 right-5 flex items-end gap-1 pointer-events-none select-none">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 42 32"
                      fill="none"
                      className="h-7 w-9 text-teal-600 translate-y-1"
                    >
                      <path
                        d="M36 5C23 4 12 11 9 25M9 25L4 19M9 25L15 21"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="rounded-full bg-amber-300 text-slate-900 px-3.5 py-0.5 text-xs font-extrabold shadow-sm -translate-y-1">
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        isHighlighted
                          ? 'bg-white/15 text-teal-50'
                          : idx === 0
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-teal-50 text-teal-800'
                      }`}
                    >
                      {pkg.lessonCountLabel} · {pkg.durationPerLesson}
                    </span>
                    {!isHighlighted && pkg.badge && (
                      <span className="rounded-full bg-orange-50 border border-orange-200 text-orange-700 px-3 py-1 text-xs font-extrabold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight mt-1">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-base font-medium ${
                      isHighlighted ? 'text-teal-100' : 'text-slate-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div
                    className={`mt-6 pb-5 border-b-2 ${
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
                              ? 'bg-amber-300/25 text-amber-100'
                              : 'bg-teal-50 text-teal-700'
                          }`}
                        >
                          {p.savingsNote}
                        </span>
                      )}
                    </div>
                    {p.perLesson && (
                      <div
                        className={`mt-1 text-sm font-bold ${
                          isHighlighted ? 'text-teal-100' : 'text-slate-500'
                        }`}
                      >
                        {p.perLesson}
                      </div>
                    )}
                  </div>

                  {/* Concrete Features */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold">
                        <span
                          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isHighlighted
                              ? 'bg-white/20 text-white'
                              : 'bg-teal-50 text-teal-700'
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
                  className={`mt-7 block w-full text-center rounded-full py-3.5 px-5 text-base font-extrabold transition-all active:translate-y-0.5 ${
                    isHighlighted
                      ? 'bg-white text-teal-800 shadow-[0_4px_0_rgba(15,23,42,0.16)] hover:bg-amber-50 active:shadow-none'
                      : 'bg-slate-900 text-white shadow-[0_4px_0_#020617] hover:bg-slate-800 active:shadow-none'
                  }`}
                >
                  {pkg.ctaText} →
                </a>
              </div>
            )
          })}
        </div>

        {/* Prominent Sınav Koçluğu Showcase */}
        <div className="mt-10 rounded-[32px] border-2 border-orange-200/90 bg-gradient-to-br from-[#FFF9F2] via-white to-[#FFF4E6] p-7 sm:p-9 shadow-[0_14px_38px_rgba(249,115,22,0.08)]">
          <div className="grid lg:grid-cols-12 gap-7 items-center">
            {/* Left: Clear explanation of what Coaching is */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-orange-500 text-white px-3.5 py-1 text-xs font-extrabold mb-3">
                Sınav Koçluğu · odtubilgisayarkocluk.org
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
                YKS &amp; LGS Birebir Sınav Koçluğu
              </h3>
              <p className="mt-2.5 text-base font-medium text-slate-600 leading-relaxed">
                Özel ders yerine tüm çalışma sürecini planlamak isteyen öğrenciler için haftalık
                birebir takip, program ve mentorluk.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  'Haftalık kişisel program',
                  'Deneme & net analizi',
                  'Stres yönetimi',
                  'Birebir haftalık görüşme',
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200/80 px-3 py-1 text-xs sm:text-sm font-bold text-slate-700"
                  >
                    <span className="text-orange-500 font-extrabold">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: 2 Dedicated Coaching Cards (LGS & YKS) */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <a
                href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[24px] border-2 border-orange-200/80 bg-white p-6 flex flex-col justify-between hover:border-orange-400 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-0.5 text-xs font-extrabold">
                    8. Sınıf
                  </span>
                  <h4 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    LGS Koçluğu
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                    Haftalık çalışma planı, konu ve deneme analizi, sınav kaygısıyla başa çıkma.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-orange-600 group-hover:text-orange-700">
                  <span>Detayları İncele</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </a>

              <a
                href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[24px] border-2 border-slate-900 bg-slate-900 text-white p-6 flex flex-col justify-between hover:bg-slate-800 hover:-translate-y-0.5 transition-all shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-orange-500 text-white px-3 py-0.5 text-xs font-extrabold">
                    TYT &amp; AYT
                  </span>
                  <h4 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-white">
                    YKS Koçluğu
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
                    Sınav stratejileri, ders–sosyal hayat dengesi, deneme analizi ve haftalık takip.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-amber-300 group-hover:text-amber-200">
                  <span>Detayları İncele</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
