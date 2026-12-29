'use client'

import { useState } from 'react'
import {
  STANDARD_LESSON,
  buildWhatsAppUrl,
  type LessonMode,
} from '@/lib/pricingConfig'

export default function PricingSection() {
  const [mode, setMode] = useState<LessonMode>('online')
  const modeLabel = mode === 'online' ? 'Online' : 'Ankara Yüz Yüze'
  const standardPrice = STANDARD_LESSON.pricing[mode]

  const standardWhatsAppUrl = buildWhatsAppUrl(
    `Merhaba Arda Hocam, ${modeLabel} birebir özel ders (${standardPrice.price} / 50 dk) hakkında bilgi almak istiyorum.`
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

      <div className="relative max-w-5xl mx-auto">
        {/* Clean Header + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
              Ders Ücreti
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

        {/* Single Clean, Confident Per-Lesson Card */}
        <div className="relative overflow-hidden rounded-[32px] border-2 border-teal-500 bg-gradient-to-br from-teal-600 via-teal-600 to-emerald-700 text-white shadow-[0_22px_54px_rgba(13,148,136,0.24)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Details */}
            <div className="lg:col-span-7 p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="rounded-full bg-white/15 text-teal-50 px-3.5 py-1 text-xs sm:text-sm font-extrabold">
                  {STANDARD_LESSON.badge}
                </span>
                <span className="text-sm font-bold text-teal-100">
                  {modeLabel} · {STANDARD_LESSON.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight">
                {STANDARD_LESSON.title}
              </h3>
              <p className="mt-2.5 text-base sm:text-lg font-medium text-teal-50/95 leading-relaxed max-w-xl">
                {STANDARD_LESSON.subtitle}
              </p>

              <ul className="mt-6 space-y-2.5">
                {STANDARD_LESSON.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[15.5px] font-semibold">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-extrabold text-white">
                      ✓
                    </span>
                    <span className="text-white">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Price & Direct CTA */}
            <div className="lg:col-span-5 border-t-2 lg:border-t-0 lg:border-l-2 border-white/15 bg-black/10 p-7 sm:p-10 flex flex-col justify-center items-start lg:items-center lg:text-center">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl sm:text-6xl font-semibold">
                  {standardPrice.price}
                </span>
                <span className="text-lg font-bold text-teal-100">/ ders</span>
              </div>
              <p className="mt-2 text-sm sm:text-base font-bold text-amber-200">
                {standardPrice.unitNote}
              </p>

              <a
                href={standardWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-teal-800 py-4 px-6 text-base sm:text-lg font-extrabold shadow-[0_4px_0_rgba(15,23,42,0.18)] hover:bg-amber-50 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>{STANDARD_LESSON.ctaText}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Clean, Warm Sınav Koçluğu Card */}
        <div className="mt-8 rounded-[30px] border-2 border-orange-200/90 bg-gradient-to-br from-[#FFF9F2] via-white to-[#FFF3E3] p-7 sm:p-9 shadow-[0_14px_38px_rgba(249,115,22,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-orange-500 text-white px-3.5 py-1 text-xs font-extrabold mb-3">
              Sınav Koçluğu · YKS &amp; LGS
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Birebir Sınav Koçluğu
            </h3>
            <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              Özel ders yerine çalışmalarını takip edecek, sana moral verecek birini arıyorsan
              koçluk sayfama göz at.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Haftalık program', 'Deneme analizi', 'Günlük kontrol', 'Mental destek'].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-orange-200/80 px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-700"
                  >
                    <span className="text-orange-500 font-extrabold">✓</span>
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-2 flex-shrink-0">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 text-base font-extrabold text-white shadow-[0_4px_0_#c2410c] hover:bg-orange-400 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <span>odtubilgisayarkocluk.org</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span className="text-center lg:text-right text-xs font-bold text-slate-500">
              YKS &amp; LGS koçluk detayları
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
