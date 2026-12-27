import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        {/* Ş3 + R6: Soft pastel sky-lavender-sunlight frosted banner */}
        <div className="relative overflow-hidden rounded-[34px] border border-[#C7D2F5] bg-gradient-to-br from-[#EEF4FF] via-[#F3EEFF] to-[#FFF8E6] px-7 py-12 sm:px-14 sm:py-16 text-center">
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-[#DCEAFF]/80 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow-delayed pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#FEF3C7]/85 blur-3xl"
          />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#1E2433]">
              İlk Tanışma Dersi İçin Hemen Yaz
            </h2>
            <p className="mt-3 text-base sm:text-xl font-medium text-slate-600 max-w-xl mx-auto">
              Sınıf seviyesi ve uygun günler için kısa bir mesaj bırakman yeterli; aynı gün dönüyorum.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#525EC4] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-[0_10px_28px_rgba(82,94,196,0.24)] hover:bg-[#4551B2] hover:-translate-y-0.5 transition-all"
              >
                <span>WhatsApp&apos;tan Yaz</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-slate-300/80 bg-white/80 backdrop-blur-md px-8 py-4 text-base sm:text-lg font-bold text-[#1E2433] hover:bg-white transition-colors"
              >
                Paketleri İncele
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
