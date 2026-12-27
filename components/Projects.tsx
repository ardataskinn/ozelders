import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function Projects() {
  const projects = [
    {
      title: 'Soru Yazarlığı',
      description:
        'Büyük yayınevlerinde basılan özgün sorular ve birçok okulda kullanılan ücretsiz yazılılar hazırladım.',
      tag: 'Yayınevleri & Yazılılar',
      tagStyle: 'bg-[#EEF4FF] text-[#4C6BB5]',
      image: assetPath('/paper.png'),
      link: { label: 'Örnek sorular →', href: 'https://darajaokullari.blogspot.com/?m=1' },
    },
    {
      title: 'Daraja Okulları',
      description:
        'Deprem sonrası dönemde ücretsiz YouTube dersleri ve pratik odaklı materyallerle öğrencilere destek oldum.',
      tag: 'Ücretsiz YouTube Dersleri',
      tagStyle: 'bg-[#EAF7F0] text-[#2B7A54]',
      image: assetPath('/IMG_2755.png'),
      link: null,
    },
    {
      title: 'Tavsiye Videoları (50.000+)',
      description:
        'YKS, LGS ve MSÜ strateji videolarım 50.000 üzerinde izlenmeye ulaştı ve hâlâ geri dönüş alıyor.',
      tag: 'Video Serisi',
      tagStyle: 'bg-[#FEF6DF] text-[#8A6518]',
      image: assetPath('/Youtube_logo.png'),
      link: null,
    },
    {
      title: 'Bire bir Sınav Koçluğu',
      description:
        'Sadece program yazmak değil; doğru iletişim ve sürdürülebilir çalışma alışkanlığı kazandırma odaklı mentorluk.',
      tag: 'YKS & LGS',
      tagStyle: 'bg-[#F3EEFF] text-[#6B5CC2]',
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
    <section id="projects" className="py-20 sm:py-24 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-[#F3EEFF] border border-[#E4DBFA] text-[#6B5CC2] px-4 py-1 text-sm font-bold mb-2.5">
            Ders Dışı Çalışmalar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2433]">
            Projeler &amp; Gönüllülük
          </h2>
        </div>

        {/* Ş6: Clean hairline 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-[26px] border border-slate-200/80 bg-white p-6 flex items-start gap-4 hover:border-indigo-200 hover:-translate-y-0.5 transition-all"
            >
              <div className="h-14 w-14 rounded-2xl border border-slate-100 bg-[#FAFBFD] flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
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
                  <h3 className="font-display text-xl font-semibold text-[#1E2433]">
                    {project.title}
                  </h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${project.tagStyle}`}>
                    {project.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-500 leading-relaxed">
                  {project.description}
                </p>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center text-sm font-bold text-[#525EC4] hover:text-[#3E49A6]"
                  >
                    {project.link.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Minimalist hairline 3-col Volunteer + Academy strip */}
        <div className="mt-5 grid md:grid-cols-3 gap-4">
          {volunteerWorks.map((work) => (
            <div
              key={work.title}
              className="rounded-[22px] border border-slate-200/75 bg-[#FAFBFD] p-5 flex items-center gap-3.5"
            >
              <div className="relative h-12 w-12 flex-shrink-0 rounded-xl border border-slate-200/70 bg-white p-1">
                <Image
                  src={assetPath(work.logo)}
                  alt={work.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-[#1E2433] truncate">
                  {work.title}
                </h3>
                <p className="text-[11px] font-semibold text-slate-400">{work.period}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 leading-snug">
                  {work.description}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-[22px] border border-[#EBDAA8]/90 bg-[#FFFDF5] p-5 flex items-center gap-3.5">
            <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-[#525EC4] text-white flex items-center justify-center font-display text-lg font-semibold">
              AT
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-base font-semibold text-[#1E2433] truncate">
                  Arda Taşkın Akademi
                </h3>
                <span className="rounded-full bg-[#FEF3C7] text-[#8A6518] px-2 py-0.5 text-[10px] font-bold">
                  Yakında
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500 leading-snug">
                Konu anlatımları, özgün sorular ve çalışma takibi platformum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
