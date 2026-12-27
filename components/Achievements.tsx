import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 px-7 py-12 sm:px-14 sm:py-16 text-center text-white shadow-[0_24px_60px_rgba(79,70,229,0.28)]">
          {/* Soft joyful background glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-60 w-60 rounded-full bg-amber-300/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl"
          />

          <div className="relative">
            <span className="inline-block rounded-full bg-white/15 border border-white/20 px-4 py-1.5 text-sm font-extrabold text-amber-200 mb-4">
              Hemen Konuşalım
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight">
              Aklındaki Soruları Sor veya İlk Dersi Planla
            </h2>
            <p className="mt-4 text-base sm:text-xl font-medium text-indigo-100 max-w-2xl mx-auto leading-relaxed">
              Sınıf seviyesi, uygun günler ve indirimli tanışma dersi için WhatsApp&apos;tan kısa
              bir mesaj bırakman yeterli; aynı gün içinde dönüş yapıyorum.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-8 py-4 text-base sm:text-lg font-extrabold text-slate-900 shadow-[0_5px_0_#d97706] hover:bg-amber-200 active:translate-y-1 active:shadow-none transition-all"
              >
                <span>WhatsApp ile Mesaj Gönder</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base sm:text-lg font-extrabold text-white hover:bg-white/20 transition-colors"
              >
                Paketlere Geri Dön
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
