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
              ? 'bg-white/75 backdrop-blur-2xl border border-indigo-200/50 shadow-[0_10px_36px_rgba(99,102,241,0.08)]'
              : 'bg-white/65 backdrop-blur-xl border border-slate-200/60 shadow-[0_4px_20px_rgba(30,36,51,0.04)]'
          }`}
        >
          {/* Left: Circular avatar + name */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full hover:bg-white/70 transition-colors group"
          >
            <div className="relative h-10 w-10 flex-shrink-0">
              <div className="relative h-10 w-10 rounded-full overflow-hidden ring-1 ring-indigo-200/80 group-hover:ring-indigo-300 transition-all">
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
                className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white"
              />
            </div>
            <div className="text-left leading-tight">
              <div className="font-display text-[17px] font-semibold text-[#1E2433]">
                Arda Taşkın
              </div>
              <div className="text-[11px] font-semibold text-[#6E67B8]">
                Özel Ders &amp; Koçluk
              </div>
            </div>
          </button>

          {/* Center: Frosted hairline pill tabs */}
          <div className="hidden md:flex items-center gap-0.5 rounded-full bg-[#F3F5FC]/80 border border-slate-200/50 p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-bold transition-all ${
                    isActive
                      ? 'bg-white text-[#1E2433] shadow-sm'
                      : 'text-slate-500 hover:text-[#1E2433]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Right: Soft Sunlight Koçluk + Muted Lavender-Indigo WhatsApp */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-[13.5px] font-bold text-[#8A6920] bg-[#FEF6DF]/90 border border-[#F3E2B3]/80 hover:bg-[#FDEEC4] transition-colors"
            >
              Koçluk ↗
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[14px] font-bold bg-[#5B68C9] text-white hover:bg-[#4D5AB8] transition-colors"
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
              className="px-3.5 py-2 rounded-full text-xs font-bold bg-[#5B68C9] text-white"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#F3F5FC] text-[#1E2433] hover:bg-indigo-50 transition-colors"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile frosted menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2.5 rounded-[26px] border border-indigo-100/80 bg-white/90 backdrop-blur-2xl p-3 shadow-[0_18px_40px_rgba(30,36,51,0.09)] space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-base font-bold transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#EEF2FF] text-[#4C58B5]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-3 rounded-2xl text-base font-bold text-[#8A6920] bg-[#FEF6DF]"
            >
              Koçluk Sayfası (odtubilgisayarkocluk.org) ↗
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
