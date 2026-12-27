'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/pricingConfig'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FBF8F3] border-y border-[#EFE6DA] scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-9">
          <span className="inline-block rounded-full bg-[#FBF0E4] border border-[#EDD8BE] text-[#9A421D] px-4 py-1 text-sm font-bold mb-2.5">
            Merak Edilenler
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A1E17]">
            Sıkça Sorulanlar
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={`rounded-[26px] border bg-white overflow-hidden transition-all ${
                  isOpen
                    ? 'border-[#E5C6A4] shadow-[0_10px_28px_rgba(42,30,23,0.06)]'
                    : 'border-[#EAE0D5] shadow-sm hover:border-[#DEC9B3]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-[#2A1E17]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xl font-bold transition-all ${
                      isOpen
                        ? 'bg-[#B84A27] text-white rotate-45'
                        : 'bg-[#F6F1EA] text-[#2A1E17]'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-base sm:text-lg font-medium text-[#6B5A4E] leading-relaxed border-t border-[#F2EBE2] pt-3.5">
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
