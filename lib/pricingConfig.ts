export type LessonMode = 'online' | 'inPerson'

export const CONTACT = {
  whatsappNumber: '905528276002',
  locationNote:
    'Okul dönemlerinde Ankara Çankaya\'da ikamet ediyorum, yaz aylarında genellikle Mersin veya Ankara\'da oluyorum. Yüz yüze derslerde Ankara içi ulaşımı kendim sağlıyorum; online derslerde Türkiye\'nin her yerinden çalışabiliyoruz.',
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * NOT: Aşağıdaki fiyatlar örnek başlangıç değerleridir.
 * İstediğin zaman sadece bu dosyadaki rakamları ve metinleri güncelleyebilirsin.
 */
export const FIRST_LESSON_CAMPAIGN = {
  badge: 'İlk Ders Kampanyası',
  title: 'Tanışma & Seviye Tespit Dersi',
  subtitle:
    'Önce birbirimizi tanıyalım, öğrencinin mevcut durumunu ve eksik konularını birlikte analiz edelim. Devam etme zorunluluğu yok.',
  duration: '50 dk',
  highlights: [
    'Seviye ve konu eksiği analizi',
    'Öğrenciye uygun çalışma planı taslağı',
    'Ders sonrası veliye kısa geri bildirim',
  ],
  pricing: {
    online: {
      price: '450 ₺',
      originalPrice: '900 ₺',
      discountLabel: '%50 Tanışma İndirimi',
    },
    inPerson: {
      price: '650 ₺',
      originalPrice: '1.200 ₺',
      discountLabel: 'İlk Derse Özel',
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
    name: 'Tek Ders / Sınav Provası',
    tagline: 'Yazılı öncesi hızlı tekrar, takılınan tek bir konu veya soru çözümü için.',
    lessonCountLabel: '1 Ders',
    durationPerLesson: '60 dk',
    pricing: {
      online: {
        total: '900 ₺',
        perLesson: 'Tek seferlik esnek rezervasyon',
      },
      inPerson: {
        total: '1.200 ₺',
        perLesson: 'Ankara içi ulaşım dahil',
      },
    },
    features: [
      'İhtiyaca göre konu anlatımı veya soru çözümü',
      'Yazılı sınav öncesi prova ve eksik kapatma',
      'Ders notlarının PDF paylaşımı',
      'Taahhüt veya paket zorunluluğu yok',
    ],
    ctaText: 'Tek Ders Planla',
  },
  {
    id: 'monthly-4',
    name: 'Aylık Düzenli Paket',
    tagline: 'Haftada 1 düzenli dersle kalıcı temel kurmak ve okul başarısını yükseltmek için.',
    badge: 'En Popüler',
    highlighted: true,
    lessonCountLabel: '4 Ders / Ay',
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
      'Haftalık düzenli birebir ders (LGS / Ortaokul)',
      'Kişiye özel ödev ve tekrar takvimi',
      'Deneme ve yazılı sonuçlarının düzenli analizi',
      'Ders dışı kısa soru desteği (WhatsApp)',
      'Aylık veli gelişim özeti',
    ],
    ctaText: 'Bu Paketi Seç',
  },
  {
    id: 'intensive-8',
    name: 'Yoğun LGS / Sınav Paketi',
    tagline: 'Haftada 2 dersle eksikleri hızla kapatmak ve derece hedefiyle ilerlemek için.',
    badge: 'En Avantajlı',
    lessonCountLabel: '8 Ders / Ay',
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
      'Haftada 2 birebir yoğun konu + soru çözümü',
      'Detaylı deneme analizi ve nokta atışı eksik tespiti',
      'Sınav stratejisi, süre yönetimi ve hız kazanımı',
      'Öncelikli ders günü ve saat seçimi',
      'Düzenli veli bilgilendirmesi',
    ],
    ctaText: 'Yoğun Paketi Seç',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Kısa Ön Görüşme',
    description:
      'WhatsApp üzerinden öğrencinin sınıfını, hedeflerini ve müsait günleri 2 dakikada konuşuyoruz.',
  },
  {
    step: '02',
    title: 'İndirimli Tanışma Dersi',
    description:
      'İlk derste konuları işleyip seviye tespiti yapıyoruz. Memnun kalmazsan devam etme zorunluluğu yok.',
  },
  {
    step: '03',
    title: 'Kişiye Özel Plan & Takip',
    description:
      'Uyum sağlarsak haftalık düzenli programa geçiyor, ödev ve denemelerle gelişimi somut takip ediyoruz.',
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
      'Online dersleri grafik tablet ve canlı etkileşimli tahta üzerinden işliyoruz. Öğrenci ekranı net biçimde görüyor, çözdüğümüz tüm soru ve notlar ders sonunda PDF olarak paylaşılıyor.',
  },
  {
    question: 'Ankara yüz yüze derslerde ulaşım nasıl sağlanıyor?',
    answer:
      'Okul dönemlerinde Ankara Çankaya\'da bulunuyorum ve Ankara içi yüz yüze derslerde ulaşımı kendim sağlıyorum. Semt ve saat uygunluğunu WhatsApp üzerinden hızlıca netleştirebiliriz.',
  },
  {
    question: 'İlk ders kampanyasından sonra pakete geçmek zorunlu mu?',
    answer:
      'Kesinlikle hayır. İlk dersin amacı öğrencinin anlatım tarzıma alışması, benim de öğrencinin seviyesini görmemdir. Uyum yakalarsak birlikte devam ederiz.',
  },
  {
    question: 'Ders iptali, erteleme veya ödeme nasıl yapılıyor?',
    answer:
      'Ders saatinden en az 12 saat önce haber verildiğinde dersi uygun başka bir güne ücretsiz erteleyebiliyoruz. Ödemeler tek derste ders sonrası, paketlerde ise paket başlangıcında havale/EFT ile yapılabilir.',
  },
]
