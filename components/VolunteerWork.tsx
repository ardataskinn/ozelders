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
        'Sosyoekonomik imkanları kısıtlı bölgelerdeki çocuklarla düzenli atölye ve eğitim çalışmaları düzenleyerek gelişimlerine destek oluyorum.',
      logo: '/agt.png',
    },
  ]

  return (
    <section
      id="volunteer"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F4FAF8] border-y-2 border-teal-100/80 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-orange-100 text-orange-800 px-4 py-1 text-sm font-extrabold mb-2.5">
            Sosyal Sorumluluk
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Gönüllü Çalışmalarım
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {volunteerWorks.map((work) => (
            <div
              key={work.title}
              className="rounded-[26px] border-2 border-amber-200/70 bg-gradient-to-br from-[#FFFDF7] to-white p-6 sm:p-7 flex items-start gap-4 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
            >
              <div className="relative h-14 w-14 flex-shrink-0 rounded-2xl border-2 border-amber-100 bg-white p-1.5">
                <Image
                  src={assetPath(work.logo)}
                  alt={work.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold text-slate-900">
                  {work.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-slate-400 mt-0.5">{work.period}</p>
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
