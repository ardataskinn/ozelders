import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

const TRAITS = [
  { label: 'Sabırlı & pozitif iletişim', style: 'bg-amber-100/90 text-amber-900' },
  { label: 'Ezbersiz anlatım', style: 'bg-teal-100/90 text-teal-900' },
  { label: 'Rahat soru sorma ortamı', style: 'bg-orange-100/90 text-orange-900' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 px-5 sm:px-8 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[34px] border-2 border-teal-100 bg-gradient-to-br from-[#F4FAF8] via-white to-[#FFF8F1] p-7 sm:p-11 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <span className="inline-block rounded-full bg-orange-100 text-orange-800 px-3.5 py-1 text-sm font-extrabold mb-3">
              Hakkımda
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
              Merhaba, Ben Arda Taşkın
            </h2>
            <div className="space-y-3.5 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              <p>
                ODTÜ Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Karmaşık görünen konuları
                sadeleştirip pratik mantıkla aktarmayı seviyorum.
              </p>
              <p>
                Sabırlı, enerjik ve sıcak bir ders ortamı kurarım; öğrenci çekinmeden her sorusunu
                sorar. Bir yöntem oturmazsa sıkılmadan farklı bir yolla anlatır, konuyu netleştiririm.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {TRAITS.map((t) => (
                <span
                  key={t.label}
                  className={`rounded-full px-4 py-1.5 text-sm font-extrabold ${t.style}`}
                >
                  ✓ {t.label}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[38px] bg-gradient-to-tr from-teal-200/80 via-amber-200/70 to-orange-200/70 rotate-3"
              />
              <div className="relative w-60 sm:w-72 aspect-square rounded-[32px] overflow-hidden border-4 border-white bg-slate-100 shadow-xl">
                <Image
                  src={assetPath('/resmim.jpg')}
                  alt="Arda Taşkın"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
