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

  const volunteerWorks = [
    {
      title: 'Toplum Gönüllüleri Vakfı (TOG)',
      period: '2024 – 2025',
      description: 'Eğitim, çevre ve insan hakları odaklı gönüllü projeler.',
      logo: '/tog.png',
    },
    {
      title: 'Ankara Gönüllü Takımı',
      period: '2023 – Devam ediyor',
      description: 'Çocuklarla düzenli atölye ve eğitim çalışmaları.',
      logo: '/agt.png',
    },
  ]

  return (
    <section id="projects" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-orange-100 text-orange-800 px-4 py-1 text-sm font-extrabold mb-2.5">
            Ders Dışı Çalışmalar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Projeler &amp; Gönüllülük
          </h2>
        </div>

        {/* Balanced 2x2 Grid (zero orphan 5th card!) */}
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

        {/* Compact Volunteer + Upcoming Academy Strip */}
        <div className="mt-5 grid md:grid-cols-3 gap-4">
          {volunteerWorks.map((work) => (
            <div
              key={work.title}
              className="rounded-[24px] border-2 border-amber-100 bg-[#FFFDF7] p-5 flex items-center gap-3.5"
            >
              <div className="relative h-12 w-12 flex-shrink-0 rounded-xl border border-amber-100 bg-white p-1">
                <Image
                  src={assetPath(work.logo)}
                  alt={work.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-slate-900 truncate">
                  {work.title}
                </h3>
                <p className="text-[11px] font-bold text-slate-400">{work.period}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 leading-snug">
                  {work.description}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-[24px] border-2 border-teal-100 bg-[#F4FAF8] p-5 flex items-center gap-3.5">
            <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-teal-600 text-white flex items-center justify-center font-display text-lg font-semibold">
              AT
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-base font-semibold text-slate-900 truncate">
                  Arda Taşkın Akademi
                </h3>
                <span className="rounded-full bg-amber-300 text-slate-900 px-2 py-0.5 text-[10px] font-extrabold">
                  Yakında
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600 leading-snug">
                Konu anlatımları, özgün sorular ve çalışma takibi platformum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
