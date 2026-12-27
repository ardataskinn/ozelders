'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/pricingConfig'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-y border-slate-200/70 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            Merak Edilenler
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Ders işleyişi, online/yüz yüze seçenekler ve program hakkında en çok sorulanlar.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 text-sm transition-transform duration-200 ${
                      isOpen ? 'rotate-45 bg-slate-900 text-white border-slate-900' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
