import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function VolunteerWork() {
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
        'Sosyoekonomik imkanları kısıtlı bölgelerdeki çocuklarla atölye ve eğitim çalışmaları düzenleyerek kişisel gelişimlerine destek oluyorum.',
      logo: '/agt.png',
    },
  ]

  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
            Sosyal Sorumluluk
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Gönüllü Çalışmalarım
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {volunteerWorks.map((work) => (
            <div
              key={work.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 flex items-start gap-4"
            >
              <div className="relative h-14 w-14 flex-shrink-0 rounded-xl border border-slate-100 bg-white p-1.5">
                <Image
                  src={assetPath(work.logo)}
                  alt={work.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900">{work.title}</h3>
                <p className="text-xs font-medium text-slate-400 mt-0.5">{work.period}</p>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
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
