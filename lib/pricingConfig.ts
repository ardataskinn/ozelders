export type LessonMode = 'online' | 'inPerson'

export const CONTACT = {
  whatsappNumber: '905528276002',
  locationNote:
    'Okul dönemlerinde Ankara Çankaya\'dayım, yaz aylarında genellikle Mersin veya Ankara\'da oluyorum. Ankara içi yüz yüze derslerde ulaşımı kendim sağlıyorum; online derslerde Türkiye\'nin her yerinden birlikte çalışabiliyoruz.',
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * NOT: Aşağıdaki fiyatlar örnek başlangıç değerleridir.
 * İstediğin zaman sadece bu dosyadaki rakamları ve metinleri güncelleyebilirsin.
 */
export const FIRST_LESSON_CAMPAIGN = {
  badge: 'İlk Derse Özel Kampanya',
  title: 'Tanışma & Seviye Tespit Dersi',
  subtitle:
    'Önce tek bir ders yapalım; öğrencinin anlatımıma ısınıp ısınmadığını ve eksiklerini birlikte görelim. Beğenmezseniz devam etme zorunluluğu yok.',
  duration: '50 dk',
  highlights: [
    'Seviye ve konu eksiği tespiti',
    'Öğrenciye uygun çalışma önerisi',
    'Ders sonrası veliye kısa geri bildirim',
  ],
  pricing: {
    online: {
      price: '450 ₺',
      originalPrice: '900 ₺',
      discountLabel: '%50 İndirimli',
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
    tagline: 'Yazılı sınav öncesi prova, takılınan tek bir konu ya da hızlı soru çözümü için.',
    lessonCountLabel: '1 Ders',
    durationPerLesson: '60 dk',
    pricing: {
      online: {
        total: '900 ₺',
        perLesson: 'Tek seferlik, taahhütsüz',
      },
      inPerson: {
        total: '1.200 ₺',
        perLesson: 'Ankara içi ulaşım dahil',
      },
    },
    features: [
      'Konu anlatımı veya soru çözümü',
      'Yazılı öncesi eksik kapatma',
      'Ders notlarının PDF paylaşımı',
      'Paket zorunluluğu yok',
    ],
    ctaText: 'Tek Ders Planla',
  },
  {
    id: 'monthly-4',
    name: 'Aylık 4 Ders',
    tagline: 'Haftada 1 düzenli dersle kalıcı temel kurmak ve notları istikrarlı yükseltmek için.',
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
      'Haftalık düzenli birebir ders',
      'Kişiye özel ödev ve tekrar takvimi',
      'Deneme ve yazılı analizi',
      'Ders dışı WhatsApp soru desteği',
      'Aylık veli gelişim özeti',
    ],
    ctaText: 'Bu Paketle Başla',
  },
  {
    id: 'intensive-8',
    name: 'Aylık 8 Ders',
    tagline: 'Haftada 2 dersle eksikleri hızla kapatmak ve LGS\'ye güçlü hazırlanmak için.',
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
      'Detaylı deneme ve hata analizi',
      'Sınav stratejisi ve hız kazanımı',
      'Öncelikli gün ve saat seçimi',
    ],
    ctaText: 'Yoğun Paketi Seç',
  },
]

export const PROCESS_STEPS = [
  {
    step: '1',
    title: 'WhatsApp\'tan kısa mesaj',
    description: 'Sınıf seviyesini, hedefi ve müsait günleri 2 dakikada konuşuyoruz.',
  },
  {
    step: '2',
    title: 'İndirimli tanışma dersi',
    description: 'İlk derste hem konuyu işliyor hem de uyumumuzu görüyoruz. Zorunluluk yok.',
  },
  {
    step: '3',
    title: 'Keyifli ve düzenli takip',
    description: 'İçinize sinerse haftalık programa geçip gelişimi birlikte takip ediyoruz.',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Hangi sınıf seviyeleri ve dersler için özel ders veriyorsun?',
    answer:
      'Ağırlıklı olarak ortaokul (5, 6, 7. sınıflar) ve LGS (8. sınıf) Matematik ve Fen Bilimleri derslerinde birebir çalışıyorum. YKS ve LGS öğrencileri için ayrıca tam kapsamlı sınav koçluğu sunuyorum.',
  },
  {
    question: 'Online dersler nasıl işliyor, verimli oluyor mu?',
    answer:
      'Grafik tablet ve canlı etkileşimli tahta üzerinden işliyoruz. Öğrenci tahtayı çok net takip ediyor, çözdüğümüz tüm sorular ve notlar ders sonunda PDF olarak paylaşılıyor.',
  },
  {
    question: 'Ankara yüz yüze derslerde ulaşım nasıl sağlanıyor?',
    answer:
      'Okul dönemlerinde Ankara Çankaya\'da ikamet ediyorum ve Ankara içi yüz yüze derslerde ulaşımı kendim sağlıyorum. Semt ve saat uygunluğunu mesajla hızlıca netleştirebiliriz.',
  },
  {
    question: 'İlk tanışma dersinden sonra pakete geçmek zorunlu mu?',
    answer:
      'Kesinlikle hayır. İlk dersin amacı öğrencinin anlatım tarzıma alışması, benim de öğrencinin seviyesini görmemdir. Uyum yakalarsak birlikte devam ederiz.',
  },
  {
    question: 'Ders erteleme ve ödeme nasıl yapılıyor?',
    answer:
      'Ders saatinden en az 12 saat önce haber verildiğinde dersi uygun başka bir güne ücretsiz kaydırabiliyoruz. Ödemeler tek derste ders sonrası, paketlerde paket başlangıcında havale/EFT ile yapılabilir.',
  },
]
