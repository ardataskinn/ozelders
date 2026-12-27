import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

const TRAITS = [
  { label: 'Sabırlı & pozitif iletişim', style: 'bg-[#FEF6DF] text-[#8A6518]' },
  { label: 'Ezbersiz anlatım', style: 'bg-[#EEF4FF] text-[#4C6BB5]' },
  { label: 'Rahat soru sorma ortamı', style: 'bg-[#F3EEFF] text-[#6B5CC2]' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 px-5 sm:px-8 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/75 bg-gradient-to-br from-[#F7FAFF] via-white to-[#FBF9FF] p-7 sm:p-12 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Subtle glass cloud accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 rounded-full bg-[#FEF3C7]/60 blur-3xl"
          />

          <div className="relative md:col-span-7 order-2 md:order-1">
            <span className="inline-block rounded-full bg-[#F3EEFF] border border-[#E4DBFA] text-[#6B5CC2] px-3.5 py-1 text-sm font-bold mb-3">
              Hakkımda
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2433] mb-4">
              Merhaba, Ben Arda Taşkın
            </h2>
            <div className="space-y-3.5 text-base sm:text-lg font-medium text-slate-500 leading-relaxed">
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

          <div className="relative md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[34px] bg-gradient-to-tr from-[#DCEAFF] via-[#EAE2FF] to-[#FEF3C7] rotate-2"
              />
              <div className="relative w-60 sm:w-72 aspect-square rounded-[30px] overflow-hidden border-2 border-white bg-slate-100 shadow-[0_14px_34px_rgba(30,36,51,0.08)]">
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
