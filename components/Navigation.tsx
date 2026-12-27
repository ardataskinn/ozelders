'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/basePath'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const NAV_ITEMS = [
  { id: 'pricing', label: 'Fiyatlar' },
  { id: 'how-it-works', label: 'Süreç' },
  { id: 'results', label: 'Sonuçlar' },
  { id: 'about', label: 'Hakkımda' },
  { id: 'faq', label: 'SSS' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)

      const scrollPosition = window.scrollY + 160
      if (window.scrollY < 100) {
        setActiveSection('')
        return
      }

      let current = ''
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id)
        if (el && scrollPosition >= el.offsetTop) {
          current = NAV_ITEMS[i].id
          break
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk ders kampanyası hakkında bilgi almak istiyorum.'
  )

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <nav
          className={`flex items-center justify-between gap-2 rounded-full px-2.5 sm:px-3.5 py-2 transition-all duration-300 ${
            isScrolled || mobileOpen
              ? 'bg-white/95 backdrop-blur-xl border-2 border-indigo-100/90 shadow-[0_12px_36px_rgba(37,99,235,0.10)]'
              : 'bg-white/90 backdrop-blur-md border-2 border-slate-200/75 shadow-[0_8px_24px_rgba(15,23,42,0.06)]'
          }`}
        >
          {/* Left: Friendly circular avatar with live status dot */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full hover:bg-slate-50 transition-colors group"
          >
            <div className="relative h-10 w-10 flex-shrink-0">
              <div className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-indigo-100 group-hover:ring-indigo-300 transition-all">
                <Image
                  src={assetPath('/resmim.jpg')}
                  alt="Arda Taşkın"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span
                title="Yeni dönem ders alımı açık"
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-white"
              />
            </div>
            <div className="text-left leading-tight">
              <div className="font-display text-[17px] font-semibold text-slate-900">
                Arda Taşkın
              </div>
              <div className="text-[11px] font-bold text-indigo-600/80">
                Özel Ders &amp; Koçluk
              </div>
            </div>
          </button>

          {/* Center: Floating pill links */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-slate-100/80 p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[14.5px] font-bold transition-all ${
                    isActive
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Right: Koçluk chip + tactile WhatsApp button */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-[14px] font-extrabold text-amber-800 bg-amber-100/80 hover:bg-amber-200/80 transition-colors"
            >
              Koçluk ↗
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[14.5px] font-extrabold bg-emerald-500 text-white shadow-[0_3px_0_#059669] hover:bg-emerald-400 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-1.5 md:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-xs font-extrabold bg-emerald-500 text-white shadow-[0_2px_0_#059669]"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile floating card menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2.5 rounded-[28px] border-2 border-indigo-100 bg-white/98 backdrop-blur-xl p-3 shadow-[0_18px_40px_rgba(15,23,42,0.12)] space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-base font-bold transition-colors ${
                  activeSection === item.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-3 rounded-2xl text-base font-extrabold text-amber-800 bg-amber-50 hover:bg-amber-100"
            >
              Koçluk Sayfası (odtubilgisayarkocluk.org) ↗
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
