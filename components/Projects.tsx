import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function Projects() {
  const projects = [
    {
      title: 'Soru Yazarlığı',
      description:
        'Lise dönemimden bu yana özgün sorular hazırlayıp YouTube üzerinden çözümlerini paylaştım. Sorularım büyük yayınevlerinde basıldı ve ücretsiz paylaştığım yazılılar birçok okulda kullanıldı.',
      tags: ['Soru Yazarlığı', 'Yazılı Hazırlama'],
      accent: 'border-sky-100 hover:border-sky-300',
      image: assetPath('/paper.png'),
      link: { label: 'Örnek Soruları Gör →', href: 'https://darajaokullari.blogspot.com/?m=1' },
    },
    {
      title: 'Daraja Okulları',
      description:
        'Deprem sonrası dönemde ücretsiz dersler hazırlayıp YouTube üzerinden paylaştım. Pratiğin öğrenmedeki etkisini merkeze alan materyallerle birçok öğrenciye ulaştım.',
      tags: ['Eğitim', 'YouTube', 'Ücretsiz İçerik'],
      accent: 'border-emerald-100 hover:border-emerald-300',
      image: assetPath('/IMG_2755.png'),
      link: null,
    },
    {
      title: 'Tavsiye Videoları (50.000+)',
      description:
        'YKS, LGS ve MSÜ süreçlerine dair strateji ve deneyim paylaştığım video serisi 50.000 üzerinde izlenmeye ulaştı ve hâlâ aktif geri dönüşler alıyor.',
      tags: ['Video', 'Sınav Stratejisi'],
      accent: 'border-rose-100 hover:border-rose-300',
      image: assetPath('/Youtube_logo.png'),
      link: null,
    },
    {
      title: 'Bire bir Koçluk',
      description:
        'Sınav koçluğunu sadece program yazmak değil; doğru iletişim, tükenmişlik yönetimi ve sürdürülebilir çalışma alışkanlığı kazandırmak olarak görüyorum.',
      tags: ['Koçluk', 'Mentorluk'],
      accent: 'border-violet-100 hover:border-violet-300',
      image: assetPath('/mentoring.png'),
      link: { label: 'Koçluk Sayfası ↗', href: 'https://odtubilgisayarkocluk.org/' },
    },
    {
      title: 'Arda Taşkın Akademi',
      description:
        'Konu anlatımları, özgün sorular, çalışma takibi ve rehberlik araçlarını tek çatı altında toplayacak dijital eğitim platformu projem yakında yayında.',
      tags: ['Eğitim Platformu', 'Yakında'],
      accent: 'border-amber-100 hover:border-amber-300',
      image: '',
      link: null,
    },
  ]

  const volunteerWorks = [
    {
      title: 'Toplum Gönüllüleri Vakfı (TOG)',
      period: 'Mayıs 2024 – Mart 2025',
      description:
        'Çevre, hayvan hakları, eğitim ve insan hakları alanlarında aktif gönüllü çalışmalarda yer aldım.',
      logo: '/tog.png',
    },
    {
      title: 'Ankara Gönüllü Takımı',
      period: 'Aralık 2023 – Devam ediyor',
      description:
        'Sosyoekonomik imkanları kısıtlı bölgelerdeki çocuklarla atölye ve eğitim çalışmaları düzenleyerek gelişimlerine destek oluyorum.',
      logo: '/agt.png',
    },
  ]

  return (
    <section id="projects" className="py-16 sm:py-24 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-violet-100 text-violet-800 px-4 py-1.5 text-sm font-extrabold mb-3">
            Ders Dışındaki Çalışmalar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Eğitim Projelerim &amp; Gönüllülük
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-[28px] border-2 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_22px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 transition-all ${project.accent}`}
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl border-2 border-slate-100 bg-slate-50/70 flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={42}
                        height={42}
                        className="object-contain"
                      />
                    ) : (
                      <span className="font-display text-lg font-semibold text-indigo-600">
                        AT
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-bold text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-base font-medium text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.link && (
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm sm:text-base font-extrabold text-indigo-600 hover:text-indigo-700"
                  >
                    {project.link.label}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Volunteer cards */}
        <div className="mt-6 grid md:grid-cols-2 gap-5">
          {volunteerWorks.map((work) => (
            <div
              key={work.title}
              className="rounded-[28px] border-2 border-amber-200/70 bg-gradient-to-br from-amber-50/60 to-white p-6 flex items-start gap-4"
            >
              <div className="relative h-14 w-14 flex-shrink-0 rounded-2xl border-2 border-amber-100 bg-white p-1.5">
                <Image
                  src={assetPath(work.logo)}
                  alt={work.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900">{work.title}</h3>
                <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">{work.period}</p>
                <p className="mt-2 text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
                  {work.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
