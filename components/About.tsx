import Image from 'next/image'
import { assetPath } from '@/lib/basePath'

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
              Eğitmen Hakkında
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-5">
              Merhaba, Ben Arda Taşkın
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              <p>
                Orta Doğu Teknik Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim.
                Eğitimin öğretim kısmı ile uzun süredir alakalıyım; öğrendiklerimi çevremdeki
                insanlara aktarmayı ve paylaşmayı seviyorum. Konu ne kadar karmaşık olursa olsun
                basit, anlaşılır ve pratik hale getirip karşımdakine öğretmenin yollarını bulmaya
                çalışırım.
              </p>
              <p>
                Sabırlı, enerjik ve pozitif iletişim kuran biriyim. Öğrencinin soru sormaktan
                çekinmediği, panik ya da stres hissetmediği rahat bir ders ortamı kurmaya özen
                gösteririm. Anlatmaktan sıkılmam; bir yöntem işe yaramazsa farklı bir yaklaşımla
                konunun gerçekten oturmasını sağlarım.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-64 sm:w-72 md:w-80 aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-[0_12px_32px_rgba(15,23,42,0.08)]">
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
