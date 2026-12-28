import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function Projects() {
  const projects = [
    {
      title: 'Soru Yazarlığı',
      description:
        'Liseden beri soru yazıyorum. Bazı sorularım büyük yayınevlerinde basıldı; hazırladığım ücretsiz yazılılar da birçok okulda kullanıldı.',
      accent: 'border-teal-100 hover:border-teal-300',
      image: assetPath('/paper.png'),
      link: { label: 'Örnek sorulara bak →', href: 'https://darajaokullari.blogspot.com/?m=1' },
    },
    {
      title: 'Daraja Okulları',
      description:
        'Deprem sonrası dönemde ücretsiz YouTube dersleri ve pratik odaklı materyaller hazırlayıp birçok öğrenciye ulaştığım eğitim projem.',
      accent: 'border-emerald-100 hover:border-emerald-300',
      image: assetPath('/IMG_2755.png'),
      link: null,
    },
    {
      title: 'Tavsiye Videoları',
      description:
        'YKS, LGS ve MSÜ deneyimlerimi paylaştığım videolar 50.000\'den fazla izlendi; öğrencilerden hâlâ çok güzel dönüşler alıyorum.',
      accent: 'border-orange-100 hover:border-orange-300',
      image: assetPath('/Youtube_logo.png'),
      link: null,
    },
    {
      title: 'Bire bir Koçluk & Mentorluk',
      description:
        'Liseden beri alan seçimi, ders çalışma düzeni ve sınav stresi gibi konularda öğrencilerle birebir çalışıp yol arkadaşlığı yapıyorum.',
      accent: 'border-amber-100 hover:border-amber-300',
      image: assetPath('/mentoring.png'),
      link: { label: 'Koçluk sayfasına bak ↗', href: 'https://odtubilgisayarkocluk.org/' },
    },
  ]

  return (
    <section id="projects" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 px-4 py-1 text-sm font-extrabold mb-2.5">
            Eğitim Çalışmaları
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Projelerim
          </h2>
        </div>

        {/* Clean 2x2 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-[26px] border-2 bg-white p-6 flex items-start gap-4 shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 transition-all ${project.accent}`}
            >
              <div className="h-14 w-14 rounded-2xl border-2 border-slate-100 bg-slate-50/70 flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={38}
                  height={38}
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                  {project.description}
                </p>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-sm sm:text-base font-extrabold text-teal-700 hover:text-teal-800"
                  >
                    {project.link.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Clean Notebook-Themed Arda Taşkın Akademi Card (using real ardataskinakademi.com logo) */}
        <div className="mt-6 rounded-[28px] border-2 border-slate-200/90 bg-white bg-math-grid p-6 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:border-teal-300 transition-colors">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5 max-w-2xl">
              <div className="h-16 w-16 flex-shrink-0 rounded-2xl border-2 border-slate-200/80 bg-white p-1 shadow-sm overflow-hidden">
                <Image
                  src={assetPath('/akademi-logo.svg')}
                  alt="Arda Taşkın Akademi"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-0.5 text-xs font-extrabold">
                    Yakında
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-500">
                    ardataskinakademi.com
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
                  Arda Taşkın Akademi
                </h3>
                <p className="mt-1.5 text-base font-medium text-slate-600 leading-relaxed">
                  LGS ve YKS hazırlığı için konu anlatımları, interaktif sorular ve çalışma takibini
                  bir araya getirdiğim platformum yayına hazırlanıyor.
                </p>
              </div>
            </div>

            <div className="flex-shrink-0">
              <a
                href="https://ardataskinakademi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 text-base font-extrabold text-white shadow-[0_4px_0_#115e59] hover:bg-teal-500 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>Ön Kayıt Ol</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
