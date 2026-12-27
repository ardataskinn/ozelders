import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-white border-t border-slate-100 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[32px] border-2 border-slate-100 bg-slate-50/60 p-7 sm:p-11 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <span className="inline-block rounded-full bg-amber-100 text-amber-800 px-4 py-1.5 text-sm font-bold mb-3">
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
          </div>

          <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-64 sm:w-72 md:w-80 aspect-square rounded-[32px] overflow-hidden border-4 border-white bg-slate-100 shadow-[0_14px_36px_rgba(15,23,42,0.1)]">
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
    </section>
  )
}
