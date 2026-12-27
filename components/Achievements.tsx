import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-14 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#2A1E17] via-[#40261A] to-[#8F371B] px-7 py-12 sm:px-14 sm:py-16 text-center text-white shadow-[0_26px_64px_rgba(42,30,23,0.28)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#F3C27A]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#E07A5F]/20 blur-3xl"
          />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#FFF7ED]">
              İlk Tanışma Dersi İçin Hemen Yaz
            </h2>
            <p className="mt-3 text-base sm:text-xl font-medium text-[#ECD9C7] max-w-xl mx-auto">
              Sınıf seviyesi ve uygun günler için kısa bir mesaj bırakman yeterli; aynı gün dönüyorum.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#F3C27A] px-8 py-4 text-base sm:text-lg font-extrabold text-[#2A1E17] shadow-[0_10px_28px_rgba(0,0,0,0.25)] hover:bg-[#F7D196] hover:-translate-y-0.5 transition-all"
              >
                <span>WhatsApp&apos;tan Yaz</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 py-4 text-base sm:text-lg font-bold text-white hover:bg-white/15 transition-colors"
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
