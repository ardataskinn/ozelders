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

        {/* Clean 2x2 Projects Grid (zero grey tags, natural copy) */}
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

        {/* Soft, Theme-Harmonious Featured Card: Arda Taşkın Akademi (below the 4 cards) */}
        <div className="relative overflow-hidden mt-6 rounded-[30px] border-2 border-teal-200/90 bg-gradient-to-br from-[#ECF9F6] via-white to-[#FFF7EC] p-7 sm:p-9 shadow-[0_14px_38px_rgba(13,148,136,0.10)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-52 w-52 rounded-full bg-amber-200/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-teal-200/45 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="flex flex-col sm:flex-row items-start gap-5 max-w-2xl">
              <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center font-display text-2xl font-bold shadow-[0_10px_24px_rgba(13,148,136,0.25)]">
                AT
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-200/90 text-slate-900 px-3.5 py-0.5 text-xs font-extrabold">
                    <span>✦</span> YAKINDA
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-teal-700">
                    ardataskinakademi.com
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
                  Arda Taşkın Akademi
                </h3>
                <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
                  LGS ve YKS hazırlığını daha düzenli ve interaktif hale getirmek için sıfırdan
                  kurduğum öğrenme platformum. Açılıştan ilk haberdar olmak için ön kayıt
                  bırakabilirsin.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-1.5 flex-shrink-0">
              <a
                href="https://ardataskinakademi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 text-base sm:text-lg font-extrabold text-white shadow-[0_5px_0_#115e59] hover:bg-teal-500 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>Ön Kayıt Ol</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="text-center lg:text-right text-xs font-bold text-slate-500">
                LGS &amp; YKS İnteraktif Platform
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
