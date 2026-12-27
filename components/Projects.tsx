import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function Projects() {
  const projects = [
    {
      title: 'Soru Yazarlığı',
      description:
        'Lise dönemimden bu yana soru yazarlığı yaptım; kendi platformumda ve YouTube üzerinde çözümler yayınladım. Sorularım bazı büyük yayınevlerinde basıldı ve ücretsiz paylaştığım yazılılar birçok okulda kullanıldı.',
      tags: ['Soru Yazarlığı', 'Yazılı Hazırlama'],
      image: assetPath('/paper.png'),
      links: [{ label: 'Örnek Soruları Gör →', href: 'https://darajaokullari.blogspot.com/?m=1' }],
    },
    {
      title: 'Daraja Okulları',
      description:
        'Deprem sonrası dönemde ücretsiz dersler hazırlayıp YouTube üzerinden paylaştım. Pratiğin öğrenmedeki etkisini merkeze alan materyallerle birçok öğrenciye ulaştım.',
      tags: ['Eğitim', 'YouTube', 'Ücretsiz İçerik'],
      image: assetPath('/IMG_2755.png'),
      links: [],
    },
    {
      title: 'Tavsiye Videoları (50.000+ İzlenme)',
      description:
        'YKS, LGS ve MSÜ süreçlerine dair strateji ve deneyim paylaştığım video serisi 50.000 üzerinde izlenmeye ulaştı ve öğrencilerden hâlâ aktif geri dönüşler alıyor.',
      tags: ['Video', 'Sınav Stratejisi'],
      image: assetPath('/Youtube_logo.png'),
      links: [],
    },
    {
      title: 'Bire bir Koçluk',
      description:
        'Sınav koçluğunu sadece program yazmak değil; doğru iletişim, tükenmişlik yönetimi ve sürdürülebilir çalışma alışkanlığı kazandırmak olarak görüyorum.',
      tags: ['Koçluk', 'Mentorluk'],
      image: assetPath('/mentoring.png'),
      links: [{ label: 'Koçluk Sayfası ↗', href: 'https://odtubilgisayarkocluk.org/' }],
    },
    {
      title: 'Arda Taşkın Akademi',
      description:
        'Konu anlatımları, özgün sorular, çalışma takibi ve rehberlik araçlarını tek çatı altında toplayacak dijital eğitim platformu projem yakında yayında.',
      tags: ['Eğitim Platformu', 'Yakında'],
      image: '',
      links: [],
    },
  ]

  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            Eğitim Deneyimi
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Eğitim Projelerim &amp; Çalışmalarım
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Özel derslerin yanında içerik üretimi, soru yazarlığı ve eğitim girişimleriyle
            öğrencilere destek oluyorum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl border border-slate-100 bg-slate-50 flex-shrink-0 flex items-center justify-center overflow-hidden p-1.5">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    ) : (
                      <span className="text-base font-bold text-primary-600">AT</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.links.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-semibold text-primary-600 hover:text-primary-700"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
