import { buildWhatsAppUrl } from '@/lib/pricingConfig'

export default function Achievements() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Arda Hocam, özel ders ve ilk tanışma dersi hakkında bilgi almak istiyorum.'
  )

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-14 text-center text-white shadow-[0_18px_48px_rgba(15,23,42,0.14)]">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300 mb-3">
            Hemen Başlayalım
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Aklındaki Soruları Sor veya İlk Dersi Planla
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Sınıf seviyesi, uygun günler ve indirimli tanışma dersi için WhatsApp&apos;tan kısa bir
            mesaj bırakman yeterli; aynı gün içinde dönüş yapıyorum.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              <span>WhatsApp ile Mesaj Gönder</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Paketlere Geri Dön
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
