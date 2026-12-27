'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/pricingConfig'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 px-5 sm:px-8 bg-[#F6F8FF] border-y-2 border-indigo-100/70 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block rounded-full bg-indigo-100 text-indigo-700 px-4 py-1.5 text-sm font-extrabold mb-3">
            Aklına Takılanlar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={`rounded-[26px] border-2 bg-white overflow-hidden transition-all ${
                  isOpen
                    ? 'border-indigo-300 shadow-[0_10px_28px_rgba(79,70,229,0.08)]'
                    : 'border-white shadow-sm hover:border-indigo-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-slate-900">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xl font-bold transition-all ${
                      isOpen
                        ? 'bg-indigo-600 text-white rotate-45'
                        : 'bg-indigo-50 text-indigo-600'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-base sm:text-lg font-medium text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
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
