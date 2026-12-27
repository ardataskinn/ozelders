'use client'

import { useEffect, useState } from 'react'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const NAV_ITEMS = [
  { id: 'pricing', label: 'Fiyatlar' },
  { id: 'how-it-works', label: 'Nasıl İşliyor?' },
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
      setIsScrolled(window.scrollY > 12)

      const scrollPosition = window.scrollY + 150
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.05)]'
          : 'bg-white/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex justify-between items-center h-[72px]">
          {/* Friendly rounded brand */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-3 text-left group"
          >
            <div className="h-10 w-10 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-display text-lg font-semibold shadow-sm transition-transform group-hover:scale-105">
              AT
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold text-slate-900">
                Arda Taşkın
              </div>
              <div className="text-xs font-semibold text-slate-500">
                Özel Ders &amp; Koçluk
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full text-[15px] font-bold transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-[15px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors"
            >
              Koçluk ↗
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1.5 px-5 py-2.5 rounded-full text-[15px] font-bold bg-emerald-500 text-white hover:bg-emerald-600 transition-colors shadow-sm"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm font-bold bg-emerald-500 text-white"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="inline-flex items-center justify-center p-2.5 rounded-full text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-5 pt-3 pb-5 space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="block w-full text-left px-4 py-3 rounded-2xl text-base font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://odtubilgisayarkocluk.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full px-4 py-3 rounded-2xl text-base font-bold text-amber-700 bg-amber-50"
          >
            Koçluk Sayfası (odtubilgisayarkocluk.org) ↗
          </a>
        </div>
      )}
    </nav>
  )
}
