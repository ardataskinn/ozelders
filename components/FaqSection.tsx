'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/pricingConfig'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FAFBFD] border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block rounded-full bg-white border border-slate-200/80 text-[#525EC4] px-4 py-1 text-sm font-bold mb-2.5">
            Merak Edilenler
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2433]">
            Sıkça Sorulanlar
          </h2>
        </div>

        {/* Ş6: Clean hairline-divided accordion */}
        <div className="rounded-[28px] border border-slate-200/75 bg-white/80 backdrop-blur-xl divide-y divide-slate-200/70 overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left hover:bg-[#FAFBFD]/70 transition-colors"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-[#1E2433]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all ${
                      isOpen
                        ? 'bg-[#525EC4] text-white rotate-45'
                        : 'bg-[#F3F5FC] text-[#525EC4]'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 text-base sm:text-lg font-medium text-slate-500 leading-relaxed">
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
