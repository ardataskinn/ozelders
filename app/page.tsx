import About from '@/components/About'
import ExamResults from '@/components/ExamResults'
import Projects from '@/components/Projects'
import VolunteerWork from '@/components/VolunteerWork'
import Services from '@/components/Services'
import Achievements from '@/components/Achievements'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <main className="flex-1">
        <Navigation />
        <About />
        <ExamResults />
        <Projects />
        <VolunteerWork />
        <Services />
        <Achievements />
      </main>
      <footer className="w-full mt-8 border-t border-white/20 bg-gradient-to-r from-primary-900 via-slate-900 to-accent-900/90">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-200">
          <span className="tracking-wide">
            © {new Date().getFullYear()} <span className="font-semibold text-primary-200">Arda Taşkın</span>. Tüm hakları saklıdır.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <a
              href="https://odtubilgisayarkocluk.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 font-semibold transition-colors"
            >
              Koçluk (odtubilgisayarkocluk.org)
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/yks-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              YKS Koçluğu
            </a>
            <a
              href="https://odtubilgisayarkocluk.org/lgs-kocluk.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              LGS Koçluğu
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

