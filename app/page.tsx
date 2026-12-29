import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import PricingSection from '@/components/PricingSection'
import About from '@/components/About'
import ExamResults from '@/components/ExamResults'
import Projects from '@/components/Projects'
import VolunteerWork from '@/components/VolunteerWork'
import FaqSection from '@/components/FaqSection'
import Achievements from '@/components/Achievements'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <PricingSection />
        <About />
        <ExamResults />
        <Projects />
        <VolunteerWork />
        <FaqSection />
        <Achievements />
      </main>
      <footer className="w-full border-t border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-semibold text-slate-500">
          <span>
            © {new Date().getFullYear()}{' '}
            <strong className="font-extrabold text-slate-800">Arda Taşkın</strong>. Tüm hakları
            saklıdır.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a
              href="https://www.instagram.com/odtubilgisayarkocluk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-teal-600 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>@odtubilgisayarkocluk</span>
            </a>
            <a
              href="https://www.tiktok.com/@odtubilgisayarkocluk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-teal-600 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
              </svg>
              <span>TikTok</span>
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-600 transition-colors"
            >
              odtubilgisayarkocluk.org
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
