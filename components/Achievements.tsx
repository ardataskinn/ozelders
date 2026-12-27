import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-[34px] bg-gradient-to-br from-primary-600 via-primary-600 to-blue-700 px-7 py-12 sm:px-14 sm:py-16 text-center text-white shadow-[0_20px_50px_rgba(37,99,235,0.22)]">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold text-blue-50 mb-4">
            Hemen Konuşalım
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight">
            Aklındaki Soruları Sor veya İlk Dersi Planla
          </h2>
          <p className="mt-4 text-base sm:text-xl font-medium text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Sınıf seviyesi, uygun günler ve indirimli tanışma dersi için WhatsApp&apos;tan kısa bir
            mesaj bırakman yeterli; aynı gün içinde dönüş yapıyorum.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-8 py-4 text-base sm:text-lg font-extrabold text-slate-900 hover:bg-amber-200 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <span>WhatsApp ile Mesaj Gönder</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-base sm:text-lg font-bold text-white hover:bg-white/20 transition-colors"
            >
              Paketlere Geri Dön
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
