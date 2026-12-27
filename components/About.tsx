import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

const TRAITS = [
  { label: 'Sabırlı & pozitif iletişim', style: 'bg-[#FAF2E1] text-[#7C5418]' },
  { label: 'Ezbersiz anlatım', style: 'bg-[#EEF2F9] text-[#172542]' },
  { label: 'Rahat soru sorma ortamı', style: 'bg-[#F5F4F0] text-stone-800' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 px-5 sm:px-8 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[34px] border border-stone-200/90 bg-gradient-to-br from-[#F8F7F4] via-white to-[#FDF9F0] p-7 sm:p-11 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#FAF2E1] border border-[#E8D8B8] text-[#8A5D1A] px-3.5 py-1 text-sm font-bold mb-3">
              Hakkımda
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111C33] mb-4">
              Merhaba, Ben Arda Taşkın
            </h2>
            <div className="space-y-3.5 text-base sm:text-lg font-medium text-stone-600 leading-relaxed">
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
                  className={`rounded-full px-4 py-1.5 text-sm font-bold ${t.style}`}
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
                className="absolute -inset-3 rounded-[38px] bg-gradient-to-tr from-[#EADCC1] via-[#E5E8F0] to-[#F3E6CC] rotate-2"
              />
              <div className="relative w-60 sm:w-72 aspect-square rounded-[32px] overflow-hidden border-4 border-white bg-stone-100 shadow-[0_18px_40px_rgba(17,28,51,0.12)]">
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
