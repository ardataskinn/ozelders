import Image from 'next/image'
import { assetPath } from '@/lib/basePath'
import { buildWhatsAppUrl } from '@/lib/pricingConfig'

const SUBJECT_CHIPS = [
  'Matematik',
  'Fen Bilimleri',
  'LGS Hazırlık',
  '5–8. Sınıf',
  'Yazılı Provası',
]

const TRAITS = [
  { label: 'Sabırlı & pozitif iletişim', style: 'bg-amber-100/90 text-amber-900' },
  { label: 'Ezbersiz anlatım', style: 'bg-teal-100/90 text-teal-900' },
  { label: 'Rahat soru sorma ortamı', style: 'bg-orange-100/90 text-orange-900' },
]

export default function Hero() {
  const trialUrl = buildWhatsAppUrl(
    'Merhaba Arda Hocam, 500 TL ilk tanışma ve seviye tespit dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section
      id="about"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8 bg-white bg-math-grid overflow-hidden scroll-mt-20"
    >
      {/* Smooth fade-out at bottom of math grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      {/* Fresh Ocean Teal & Warm Apricot ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[400px] w-[860px] rounded-full bg-gradient-to-r from-teal-100/70 via-amber-50/80 to-orange-100/55 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 cols: Warm About Intro + Headline + CTAs */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border-2 border-teal-100 px-4 py-1.5 text-sm font-extrabold text-teal-800 mb-5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              <span>ODTÜ Bilgisayar Müh. · YKS Türkiye 536.</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-slate-900 leading-[1.12] text-balance">
              Merhaba, ben Arda — dersleri{' '}
              <span className="relative inline-block text-teal-600">
                <span className="relative z-10">birlikte çözelim.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 290 22"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-4 text-amber-300/85"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 15C58 8 190 4 286 13"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <div className="mt-5 space-y-3 text-base sm:text-lg font-medium text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              <p>
                ODTÜ Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Karmaşık görünen Matematik ve
                Fen konularını sadeleştirip ezbersiz, pratik mantıkla anlatmayı seviyorum.
              </p>
              <p>
                Sabırlı, enerjik ve sıcak bir ders ortamı kurarım; öğrenci çekinmeden her sorusunu
                sorar. Bir yöntem oturmazsa sıkılmadan farklı bir yolla konuyu netleştiririm.
              </p>
            </div>

            {/* Subject chips */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {SUBJECT_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-teal-100 bg-white/90 backdrop-blur-sm px-3.5 py-1 text-xs sm:text-sm font-bold text-slate-600 shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Tactile CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 text-base sm:text-lg font-extrabold text-white shadow-[0_5px_0_#115e59] hover:bg-teal-500 active:translate-y-1 active:shadow-none transition-all"
              >
                <span>Paketleri &amp; Fiyatları Gör</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-orange-200 bg-orange-50/90 px-7 py-4 text-base sm:text-lg font-extrabold text-orange-900 shadow-[0_4px_0_#fed7aa] hover:bg-orange-100/80 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span>İlk Ders · 500 ₺</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right 5 cols: Portrait + warm traits right at the top */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[40px] bg-gradient-to-tr from-teal-200/80 via-amber-200/75 to-orange-200/70 rotate-3"
              />
              <div className="relative w-64 sm:w-80 aspect-square rounded-[34px] overflow-hidden border-4 border-white bg-slate-100 shadow-[0_18px_42px_rgba(15,23,42,0.12)]">
                <Image
                  src={assetPath('/resmim.jpg')}
                  alt="Arda Taşkın"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-sm">
              {TRAITS.map((t) => (
                <span
                  key={t.label}
                  className={`rounded-full px-3.5 py-1 text-xs sm:text-sm font-extrabold ${t.style}`}
                >
                  ✓ {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
