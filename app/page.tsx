import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import PricingSection from '@/components/PricingSection'
import ExamResults from '@/components/ExamResults'
import About from '@/components/About'
import FaqSection from '@/components/FaqSection'
import Projects from '@/components/Projects'
import VolunteerWork from '@/components/VolunteerWork'
import Achievements from '@/components/Achievements'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <PricingSection />
        <ExamResults />
        <About />
        <FaqSection />
        <Projects />
        <VolunteerWork />
        <Achievements />
      </main>
      <footer className="w-full border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <span>
            © {new Date().getFullYear()}{' '}
            <strong className="font-semibold text-slate-800">Arda Taşkın</strong>. Tüm hakları
            saklıdır.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 font-medium transition-colors"
            >
              Koçluk (odtubilgisayarkocluk.org)
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              YKS Koçluğu
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              LGS Koçluğu
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
