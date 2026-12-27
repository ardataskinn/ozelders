'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/basePath'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const NAV_ITEMS = [
  { id: 'pricing', label: 'Fiyatlar' },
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
      setIsScrolled(window.scrollY > 20)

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
              ? 'bg-white/95 backdrop-blur-xl border border-stone-200/90 shadow-[0_12px_36px_rgba(17,28,51,0.08)]'
              : 'bg-white/90 backdrop-blur-md border border-stone-200/75 shadow-[0_6px_22px_rgba(17,28,51,0.05)]'
          }`}
        >
          {/* Left: Circular avatar + name */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full hover:bg-stone-50 transition-colors group"
          >
            <div className="relative h-10 w-10 flex-shrink-0">
              <div className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-[#E8DEC8] group-hover:ring-[#C48B32] transition-all">
                <Image
                  src={assetPath('/resmim.jpg')}
                  alt="Arda Taşkın"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span
                title="Yeni dönem müsait"
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white"
              />
            </div>
            <div className="text-left leading-tight">
              <div className="font-display text-[17px] font-semibold text-[#111C33]">
                Arda Taşkın
              </div>
              <div className="text-[11px] font-bold text-[#9A6B22]">
                Özel Ders &amp; Koçluk
              </div>
            </div>
          </button>

          {/* Center: Clean pill tabs */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-[#F5F4F0] p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[14.5px] font-bold transition-all ${
                    isActive
                      ? 'bg-white text-[#111C33] shadow-sm'
                      : 'text-stone-600 hover:text-[#111C33]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Right: Champagne Koçluk + Midnight Navy WhatsApp */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-[14px] font-bold text-[#8A5D1A] bg-[#FAF2E1] hover:bg-[#F3E4C4] transition-colors"
            >
              Koçluk ↗
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[14.5px] font-bold bg-[#111C33] text-white shadow-[0_6px_18px_rgba(17,28,51,0.18)] hover:bg-[#1C2D4F] transition-all"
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
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#111C33] text-white"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#F5F4F0] text-[#111C33] hover:bg-stone-200 transition-colors"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2.5 rounded-[28px] border border-stone-200 bg-white/98 backdrop-blur-xl p-3 shadow-[0_18px_40px_rgba(17,28,51,0.12)] space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-base font-bold transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#F5F4F0] text-[#111C33]'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-3 rounded-2xl text-base font-bold text-[#8A5D1A] bg-[#FAF2E1]"
            >
              Koçluk Sayfası (odtubilgisayarkocluk.org) ↗
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
