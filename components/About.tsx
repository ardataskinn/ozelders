import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

const TRAITS = [
  { label: 'Sabırlı & pozitif iletişim', style: 'bg-amber-100/90 text-amber-900' },
  { label: 'Ezbersiz, mantık odaklı anlatım', style: 'bg-indigo-100/90 text-indigo-900' },
  { label: 'Rahat soru sorma ortamı', style: 'bg-emerald-100/90 text-emerald-900' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[34px] border-2 border-amber-100 bg-gradient-to-br from-[#FFFDF7] via-white to-[#F6F8FF] p-7 sm:p-12 grid md:grid-cols-12 gap-9 lg:gap-12 items-center shadow-[0_12px_36px_rgba(15,23,42,0.04)]">
          <div className="md:col-span-7 order-2 md:order-1">
            <span className="inline-block rounded-full bg-amber-200/80 text-amber-950 px-4 py-1.5 text-sm font-extrabold mb-3">
              Beni Yakından Tanı
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 mb-5">
              Merhaba, Ben Arda Taşkın
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              <p>
                Orta Doğu Teknik Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim.
                Eğitimin öğretim kısmı ile uzun süredir alakalıyım; öğrendiklerimi çevremdeki
                insanlara aktarmayı ve paylaşmayı çok seviyorum. Konu ne kadar karmaşık görünürse
                görünsün basit, anlaşılır ve pratik hale getirip öğretmenin yollarını bulmaya
                çalışırım.
              </p>
              <p>
                Sabırlı, neşeli ve enerjik biriyim. Derslerde öğrencide utangaçlık, çekinme ya da
                panik gibi öğrenmeye engel olacak duygular oluşmaz. Anlatmaktan yorulmam veya
                sıkılmam; bir yol işe yaramazsa farklı bir yaklaşımla konunun gerçekten oturmasını
                sağlarım.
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
              {/* Soft playful sunny backdrop behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[38px] bg-gradient-to-tr from-amber-200/80 via-indigo-200/60 to-emerald-200/70 rotate-3"
              />
              <div className="relative w-64 sm:w-72 md:w-80 aspect-square rounded-[32px] overflow-hidden border-4 border-white bg-slate-100 shadow-xl">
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
