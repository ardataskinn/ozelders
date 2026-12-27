export type LessonMode = 'online' | 'inPerson'

export const CONTACT = {
  whatsappNumber: '905528276002',
  locationShort:
    'Okul döneminde Ankara Çankaya (yüz yüze ulaşım bana ait) · Yazın Ankara & Mersin · Online her yerden.',
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const FIRST_LESSON_CAMPAIGN = {
  badge: 'İlk Ders',
  title: 'Tanışma & Seviye Tespit Dersi',
  subtitle:
    'Önce bir ders yapıp seviyeyi ve ders işleyişimizi görelim. Devam etme zorunluluğu yok.',
  duration: '50 dk',
  highlights: ['Seviye tespiti', 'Çalışma önerisi', 'Veli geri bildirimi'],
  pricing: {
    online: {
      price: '500 ₺',
      originalPrice: '1.000 ₺',
      discountLabel: '%50 İndirim',
    },
    inPerson: {
      price: '500 ₺',
      originalPrice: '1.000 ₺',
      discountLabel: '%50 İndirim',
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
    tagline: 'Tek bir konu veya yazılı öncesi hazırlık için.',
    lessonCountLabel: '1 Ders',
    durationPerLesson: '50 dk',
    pricing: {
      online: {
        total: '1.000 ₺',
        perLesson: 'Tek seferlik ders',
      },
      inPerson: {
        total: '1.000 ₺',
        perLesson: 'Ankara içi ulaşım dahil',
      },
    },
    features: [
      'Konu anlatımı / soru çözümü',
      'Ders notları PDF olarak paylaşılır',
      'Devam zorunluluğu yok',
    ],
    ctaText: 'Tek Ders İçin Yaz',
  },
  {
    id: 'monthly-4',
    name: 'Aylık 4 Ders',
    tagline: 'Haftada 1 gün düzenli ilerlemek isteyenler için.',
    badge: 'En Çok Tercih Edilen',
    highlighted: true,
    lessonCountLabel: 'Haftada 1 · 4 Ders',
    durationPerLesson: '50 dk',
    pricing: {
      online: {
        total: '3.600 ₺',
        perLesson: '900 ₺ / ders',
        savingsNote: '400 ₺ avantaj',
      },
      inPerson: {
        total: '3.600 ₺',
        perLesson: '900 ₺ / ders',
        savingsNote: '400 ₺ avantaj',
      },
    },
    features: [
      'Haftada 1 birebir ders (50 dk)',
      'Ödev ve konu takibi',
      'Yazılı ve deneme kontrolü',
      'Ders dışı soru desteği',
    ],
    ctaText: '4 Derslik Paket İçin Yaz',
  },
  {
    id: 'intensive-8',
    name: 'Aylık 8 Ders',
    tagline: 'Eksiklerini hızla kapatmak veya LGS\'ye yakın hızlanmak için.',
    badge: 'Haftada 2 Ders',
    lessonCountLabel: 'Haftada 2 · 8 Ders',
    durationPerLesson: '50 dk',
    pricing: {
      online: {
        total: '7.000 ₺',
        perLesson: '875 ₺ / ders',
        savingsNote: '1.000 ₺ avantaj',
      },
      inPerson: {
        total: '7.000 ₺',
        perLesson: '875 ₺ / ders',
        savingsNote: '1.000 ₺ avantaj',
      },
    },
    features: [
      'Haftada 2 birebir ders (50 dk)',
      'Düzenli ödev ve deneme takibi',
      'Eksik konulara öncelikli plan',
      'Ders dışı soru desteği',
    ],
    ctaText: '8 Derslik Paket İçin Yaz',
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
