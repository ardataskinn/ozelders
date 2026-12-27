'use client'

import { useEffect, useState } from 'react'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const NAV_ITEMS = [
  { id: 'pricing', label: 'Fiyatlar & Paketler' },
  { id: 'how-it-works', label: 'Nasıl İşliyor?' },
  { id: 'results', label: 'Sınav Sonuçları' },
  { id: 'about', label: 'Hakkımda' },
  { id: 'faq', label: 'SSS' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)

      const scrollPosition = window.scrollY + 140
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
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.05)]'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-sm font-bold tracking-tight transition-transform group-hover:scale-105">
              AT
            </div>
            <div className="leading-tight">
              <div className="text-[15px] font-semibold tracking-tight text-slate-900">
                Arda Taşkın
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Özel Ders &amp; Eğitim Koçu
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'text-slate-900 bg-slate-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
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
              className="ml-1 px-3 py-2 rounded-lg text-[13.5px] font-medium text-primary-700 hover:bg-primary-50 transition-colors"
            >
              Koçluk ↗
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 rounded-xl text-[13.5px] font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü aç veya kapat"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://odtubilgisayarkocluk.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full px-3 py-2.5 rounded-lg text-sm font-semibold text-primary-700 hover:bg-primary-50"
          >
            Koçluk Sayfası (odtubilgisayarkocluk.org) ↗
          </a>
        </div>
      )}
    </nav>
  )
}
