import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-14 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#111C33] via-[#172542] to-[#1D3056] px-7 py-12 sm:px-14 sm:py-16 text-center text-white shadow-[0_26px_64px_rgba(17,28,51,0.28)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#E5C07B]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#60A5FA]/15 blur-3xl"
          />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-[#FDF8EE]">
              İlk Tanışma Dersi İçin Hemen Yaz
            </h2>
            <p className="mt-3 text-base sm:text-xl font-medium text-slate-300 max-w-xl mx-auto">
              Sınıf seviyesi ve uygun günler için kısa bir mesaj bırakman yeterli; aynı gün dönüyorum.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#E5C07B] px-8 py-4 text-base sm:text-lg font-extrabold text-[#111C33] shadow-[0_10px_28px_rgba(0,0,0,0.25)] hover:bg-[#ECCD92] hover:-translate-y-0.5 transition-all"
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
