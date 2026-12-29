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
      isContactOnly: false,
      note: 'İlk derse özel · Online',
    },
    inPerson: {
      price: 'İletişime geçin*',
      originalPrice: null,
      isContactOnly: true,
      note: '* Ankara yüz yüze ücret bilgisi için WhatsApp’tan yazabilirsiniz.',
    },
  },
}

export const STANDARD_LESSON = {
  badge: 'Birebir Ders',
  title: 'Birebir Özel Ders',
  subtitle:
    'İster haftalık düzenli takip, ister yazılı veya tek konu öncesi — ihtiyacına göre ilerliyoruz.',
  duration: '50 dk',
  pricing: {
    online: {
      price: '1.000 ₺',
      isContactOnly: false,
      unitNote: '50 dk · Canlı tahta + PDF ders notu',
    },
    inPerson: {
      price: 'İletişime geçin*',
      isContactOnly: true,
      unitNote: '* Ankara yüz yüze ücret bilgisi için iletişime geçebilirsiniz.',
    },
  },
  features: {
    online: [
      'Konu anlatımı, soru çözümü ve yazılı hazırlığı',
      'Çözülen tüm notlar ders sonunda PDF olarak paylaşılır',
      'Paket veya peşin zorunluluğu yok, ödeme ders sonrası',
    ],
    inPerson: [
      'Konu anlatımı, soru çözümü ve yazılı hazırlığı',
      'Ankara içi yüz yüze birebir ders',
      'Paket veya peşin zorunluluğu yok, ödeme ders sonrası',
    ],
  },
  ctaText: 'Ders İçin Yaz',
}

export const ANKARA_PRICE_FOOTNOTE =
  '* Ankara içi yüz yüze ders ücretleri konum ve programa göre değişmektedir; bilgi almak için WhatsApp’tan iletişime geçebilirsiniz.'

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
      'Evet, kesinlikle. Dershanede sıra beklemek ya da teneffüste hoca aramak çok vakit kaybettiriyor. Yapamadığın soruları dersten önce bana fotoğraf olarak atabilirsin; derste hiç vakit kaybetmeden doğrudan onların üzerinden geçip mantığını oturturuz. Düzenli devam ettiğimizde ders dışında da kısa sorularını WhatsApp\'tan gönderebilirsin.',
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
      'Düzenli derslerde ödev ve deneme takibini zaten yapıyoruz. Ama konu anlatımından çok haftalık program, günlük kontrol, deneme analizi ve moral/mental destek arıyorsan bunun için ayrı bir birebir koçluk sistemim var.',
    link: {
      label: 'Koçluk sayfama göz at (odtubilgisayarkocluk.org) ↗',
      href: 'https://odtubilgisayarkocluk.org/',
    },
  },
  {
    question: 'Online dersler nasıl işliyor, Ankara yüz yüze nasıl oluyor?',
    answer:
      'Online dersleri grafik tablet ve canlı tahta üzerinden yapıyoruz; çözdüğümüz tüm soru ve notlar ders sonunda PDF olarak elinde kalıyor. Okul döneminde Ankara Çankaya\'dayım; Ankara içi yüz yüze derslerin programı ve ücreti için WhatsApp\'tan iletişime geçebilirsin.',
  },
  {
    question: 'İlk dersten sonra devam zorunlu mu? İptal ve ödeme nasıl?',
    answer:
      'İlk dersten sonra devam etme zorunluluğu yok; amacımız birbirimizi tanıyıp seviyeyi görmek. Ders saatini değiştirmen gerekirse uygun bir vakit önceden haber verirsen saati birlikte güncelleyebiliriz. Paket veya peşin ödeme zorunluluğu yok; ödemeler ders sonrası havale/EFT ile yapılıyor.',
  },
]
