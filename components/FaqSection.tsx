'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/pricingConfig'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-9">
          <span className="inline-block rounded-full bg-teal-100 text-teal-800 px-4 py-1 text-sm font-extrabold mb-2.5">
            Merak Edilenler
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Sıkça Sorulanlar
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={`rounded-[26px] border-2 bg-white overflow-hidden transition-all ${
                  isOpen
                    ? 'border-teal-300 shadow-[0_10px_28px_rgba(13,148,136,0.08)]'
                    : 'border-slate-200/80 shadow-sm hover:border-teal-200'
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
                        ? 'bg-teal-600 text-white rotate-45'
                        : 'bg-teal-50 text-teal-700'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-base sm:text-lg font-medium text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                    <p>{item.answer}</p>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center text-sm sm:text-base font-extrabold text-orange-600 hover:text-orange-700"
                      >
                        {item.link.label}
                      </a>
                    )}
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
