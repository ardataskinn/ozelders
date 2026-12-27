export type LessonMode = 'online' | 'inPerson'

export const CONTACT = {
  whatsappNumber: '905528276002',
  locationShort:
    'Okul döneminde Ankara Çankaya (yüz yüze ulaşım bana ait) · Yazın Ankara & Mersin · Online her yerden.',
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * NOT: Aşağıdaki fiyatlar örnek başlangıç değerleridir.
 * İstediğin zaman sadece bu dosyadaki rakamları ve metinleri güncelleyebilirsin.
 */
export const FIRST_LESSON_CAMPAIGN = {
  badge: 'İlk Derse Özel',
  title: 'Tanışma & Seviye Dersi',
  subtitle:
    'Önce tek ders yapalım, anlatımımı görün. Beğenmezseniz devam zorunluluğu yok.',
  duration: '50 dk',
  highlights: ['Seviye tespiti', 'Çalışma önerisi', 'Veli geri bildirimi'],
  pricing: {
    online: {
      price: '450 ₺',
      originalPrice: '900 ₺',
      discountLabel: '%50 İndirim',
    },
    inPerson: {
      price: '650 ₺',
      originalPrice: '1.200 ₺',
      discountLabel: 'Tanışma Fiyatı',
    },
  },
}

export interface LessonPackage {
  id: string
  name: string
  tagline: string
  badge?: string
  highlighted?: boolean
  lessonCountLabel: string
  durationPerLesson: string
  pricing: Record<
    LessonMode,
    {
      total: string
      perLesson?: string
      savingsNote?: string
    }
  >
  features: string[]
  ctaText: string
}

export const LESSON_PACKAGES: LessonPackage[] = [
  {
    id: 'single',
    name: 'Tek Ders',
    tagline: 'Yazılı öncesi prova veya tek konu desteği.',
    lessonCountLabel: '1 Ders',
    durationPerLesson: '60 dk',
    pricing: {
      online: {
        total: '900 ₺',
        perLesson: 'Taahhütsüz tek ders',
      },
      inPerson: {
        total: '1.200 ₺',
        perLesson: 'Ankara ulaşım dahil',
      },
    },
    features: [
      'Konu anlatımı veya soru çözümü',
      'Yazılı öncesi hızlı tekrar',
      'PDF ders notu paylaşımı',
    ],
    ctaText: 'Tek Ders Planla',
  },
  {
    id: 'monthly-4',
    name: 'Aylık 4 Ders',
    tagline: 'Haftada 1 düzenli dersle sağlam temel.',
    badge: 'En Çok Seçilen',
    highlighted: true,
    lessonCountLabel: 'Haftada 1 · 4 Ders',
    durationPerLesson: '60 dk',
    pricing: {
      online: {
        total: '3.200 ₺',
        perLesson: '800 ₺ / ders',
        savingsNote: '400 ₺ avantaj',
      },
      inPerson: {
        total: '4.400 ₺',
        perLesson: '1.100 ₺ / ders',
        savingsNote: '400 ₺ avantaj',
      },
    },
    features: [
      'Haftalık birebir ders (LGS / Ortaokul)',
      'Kişiye özel ödev ve tekrar planı',
      'Deneme & yazılı analizi',
      'Ders dışı WhatsApp soru desteği',
    ],
    ctaText: 'Bu Paketle Başla',
  },
  {
    id: 'intensive-8',
    name: 'Aylık 8 Ders',
    tagline: 'Haftada 2 dersle hızlı net artışı.',
    badge: 'Yoğun Tempo',
    lessonCountLabel: 'Haftada 2 · 8 Ders',
    durationPerLesson: '60 dk',
    pricing: {
      online: {
        total: '6.000 ₺',
        perLesson: '750 ₺ / ders',
        savingsNote: '1.200 ₺ avantaj',
      },
      inPerson: {
        total: '8.400 ₺',
        perLesson: '1.050 ₺ / ders',
        savingsNote: '1.200 ₺ avantaj',
      },
    },
    features: [
      'Haftada 2 yoğun konu + soru pratiği',
      'Nokta atışı hata & deneme analizi',
      'Sınav stratejisi ve hız kazanımı',
      'Öncelikli gün ve saat seçimi',
    ],
    ctaText: 'Yoğun Paketi Seç',
  },
]

export const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Kısa mesaj',
    description: 'Sınıfı ve uygun günleri WhatsApp\'tan 2 dakikada konuşalım.',
  },
  {
    step: '2',
    title: 'Tanışma dersi',
    description: 'İndirimli ilk derste seviyeyi ve uyumumuzu görelim.',
  },
  {
    step: '3',
    title: 'Düzenli takip',
    description: 'Memnun kalırsanız haftalık programa geçelim.',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Hangi sınıflara ve derslere özel ders veriyorsun?',
    answer:
      'Ortaokul (5–7. sınıf) ve LGS (8. sınıf) Matematik ile Fen Bilimleri. YKS ve LGS için ayrıca birebir sınav koçluğu veriyorum.',
  },
  {
    question: 'Online dersler nasıl işliyor?',
    answer:
      'Grafik tablet ve canlı tahta üzerinden işliyoruz. Çözdüğümüz tüm soru ve notlar ders sonunda PDF olarak paylaşılıyor.',
  },
  {
    question: 'Ankara yüz yüze derslerde ulaşım nasıl oluyor?',
    answer:
      'Okul döneminde Ankara Çankaya\'dayım ve Ankara içi ulaşımı kendim sağlıyorum. Semt ve saat uygunluğunu mesajla netleştirebiliriz.',
  },
  {
    question: 'İlk dersten sonra devam etmek zorunlu mu?',
    answer:
      'Hayır. İlk ders tamamen tanışma ve seviye tespiti amaçlıdır; içinize sinerse devam ederiz.',
  },
  {
    question: 'İptal, erteleme ve ödeme nasıl yapılıyor?',
    answer:
      '12 saat önceden haber verildiğinde dersi ücretsiz erteleyebiliyoruz. Ödeme havale/EFT ile (tek derste ders sonrası, paketlerde başlangıçta) yapılır.',
  },
]
