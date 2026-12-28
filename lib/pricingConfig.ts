export type LessonMode = 'online' | 'inPerson'

export const CONTACT = {
  whatsappNumber: '905528276002',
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

export interface FaqItem {
  question: string
  answer: string
  link?: {
    label: string
    href: string
  }
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Yapamadığımız soruları sorabilir miyiz?',
    answer:
      'Evet, kesinlikle. Dershanede sıra beklemek ya da teneffüste hoca aramak çok vakit kaybettiriyor. Yapamadığın soruları dersten önce bana fotoğraf olarak atabilirsin; derste hiç vakit kaybetmeden doğrudan onların üzerinden geçip mantığını oturturuz. Düzenli paketlerde ders dışında da kısa sorularını WhatsApp\'tan gönderebilirsin.',
  },
  {
    question: 'Okul yazılılarından önce çalıştırıyor musun?',
    answer:
      'Evet! İlla uzun dönemli ders almak zorunda değilsin. Yazılı haftası öncesinde tek seferlik ders ayarlayıp örnek yazılılar çözebilir, çıkabilecek soru tiplerinin üzerinden geçerek sınava eksiksiz girebiliriz.',
  },
  {
    question: 'Hangi sınıflara ve derslere özel ders veriyorsun?',
    answer:
      'Ortaokul (5, 6, 7. sınıf) ve LGS (8. sınıf) öğrencileriyle ağırlıklı olarak Matematik ve Fen Bilimleri çalışıyorum. Konu anlatımı, soru çözümü veya deneme analizi — neye ihtiyacın varsa ona göre ilerliyoruz.',
  },
  {
    question: 'Özel dersin yanında koçluk veya çalışma programı da yapıyor musun?',
    answer:
      'Düzenli ders paketlerinde ödev ve deneme takibini zaten yapıyoruz. Ama konu anlatımından çok haftalık program, günlük kontrol, deneme analizi ve moral/mental destek arıyorsan bunun için ayrı bir birebir koçluk sistemim var.',
    link: {
      label: 'Koçluk sayfama göz at (odtubilgisayarkocluk.org) ↗',
      href: 'https://odtubilgisayarkocluk.org/',
    },
  },
  {
    question: 'Online dersler nasıl işliyor, Ankara yüz yüze nasıl oluyor?',
    answer:
      'Online dersleri grafik tablet ve canlı tahta üzerinden yapıyoruz; çözdüğümüz tüm soru ve notlar ders sonunda PDF olarak elinde kalıyor. Okul döneminde Ankara Çankaya\'dayım ve Ankara içi yüz yüze derslerde ulaşımı kendim sağlıyorum.',
  },
  {
    question: 'İlk dersten sonra devam zorunlu mu? İptal ve ödeme nasıl?',
    answer:
      'İlk dersten sonra devam etme zorunluluğu yok; amacımız birbirimizi tanıyıp seviyeyi görmek. Ders saatini değiştirmen gerekirse uygun bir vakit önceden haber verirsen saati birlikte güncelleyebiliriz. Ödemeler tek derste ders sonrası, paketlerde ise başlangıçta havale/EFT ile yapılıyor.',
  },
]
