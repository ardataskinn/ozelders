import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function Projects() {
  const projects = [
    {
      title: 'Soru Yazarlığı',
      description:
        'Büyük yayınevlerinde basılan özgün sorular ve birçok okulda kullanılan ücretsiz yazılılar hazırladım.',
      tag: 'Yayınevleri & Yazılılar',
      accent: 'border-teal-100 hover:border-teal-300',
      image: assetPath('/paper.png'),
      link: { label: 'Örnek sorular →', href: 'https://darajaokullari.blogspot.com/?m=1' },
    },
    {
      title: 'Daraja Okulları',
      description:
        'Deprem sonrası dönemde ücretsiz YouTube dersleri ve pratik odaklı materyallerle öğrencilere destek oldum.',
      tag: 'Ücretsiz YouTube Dersleri',
      accent: 'border-emerald-100 hover:border-emerald-300',
      image: assetPath('/IMG_2755.png'),
      link: null,
    },
    {
      title: 'Tavsiye Videoları (50.000+)',
      description:
        'YKS, LGS ve MSÜ strateji videolarım 50.000 üzerinde izlenmeye ulaştı ve hâlâ geri dönüş alıyor.',
      tag: 'Video Serisi',
      accent: 'border-orange-100 hover:border-orange-300',
      image: assetPath('/Youtube_logo.png'),
      link: null,
    },
    {
      title: 'Bire bir Sınav Koçluğu',
      description:
        'Sadece program yazmak değil; doğru iletişim ve sürdürülebilir çalışma alışkanlığı kazandırma odaklı mentorluk.',
      tag: 'YKS & LGS',
      accent: 'border-amber-100 hover:border-amber-300',
      image: assetPath('/mentoring.png'),
      link: { label: 'Koçluk sayfası ↗', href: 'https://odtubilgisayarkocluk.org/' },
    },
  ]

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F4FAF8] border-y-2 border-teal-100/80 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-white border border-teal-200/80 text-teal-800 px-4 py-1 text-sm font-extrabold mb-2.5">
            Eğitim Çalışmaları
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Projelerim
          </h2>
        </div>

        {/* Balanced 2x2 Projects Grid */}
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
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                    {project.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                  {project.description}
                </p>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center text-sm font-extrabold text-teal-700 hover:text-teal-800"
                  >
                    {project.link.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Academy Highlight Row */}
        <div className="mt-5 rounded-[26px] border-2 border-teal-200/80 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 flex-shrink-0 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-display text-xl font-semibold shadow-sm">
              AT
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  Arda Taşkın Akademi
                </h3>
                <span className="rounded-full bg-amber-300 text-slate-900 px-3 py-0.5 text-xs font-extrabold">
                  Yakında
                </span>
              </div>
              <p className="mt-1 text-sm sm:text-base font-medium text-slate-600">
                Konu anlatımları, özgün sorular ve çalışma takibini bir arada sunacak dijital eğitim
                platformum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
