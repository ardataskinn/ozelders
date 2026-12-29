import type { Metadata, Viewport } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
import { FAQ_ITEMS } from '@/lib/pricingConfig'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
})

const fredoka = Fredoka({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0d9488',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://ardataskin.com'),
  title: {
    default: 'Arda Taşkın | LGS & Ortaokul Özel Ders — ODTÜ Bilgisayar (YKS 536.)',
    template: '%s | Arda Taşkın',
  },
  description:
    'YKS Sayısal Türkiye 536.sı ODTÜ Bilgisayar Mühendisliği öğrencisi Arda Taşkın’dan Ankara ve online LGS, ortaokul Matematik & Fen birebir özel ders. Derece öğrencisinden özel ders ve sınav koçluğu.',
  applicationName: 'Arda Taşkın Özel Ders',
  category: 'education',
  creator: 'Arda Taşkın',
  publisher: 'Arda Taşkın',
  manifest: '/site.webmanifest',
  keywords: [
    'Arda Taşkın',
    'Arda Taskin',
    'Arda Taşkın Özel Ders',
    'özel ders',
    'derece özel ders',
    'derece öğrencisinden özel ders',
    'LGS özel ders',
    'Ankara özel ders',
    'Çankaya özel ders',
    'Ankara LGS özel ders',
    'Ankara matematik özel ders',
    'online özel ders',
    'online LGS özel ders',
    'online matematik özel ders',
    'ortaokul özel ders',
    'ortaokul matematik özel ders',
    'LGS matematik özel ders',
    'LGS fen özel ders',
    'birebir özel ders',
    'yazılı hazırlık özel ders',
    'ODTÜ özel ders',
    'ODTÜ Bilgisayar özel ders',
    'ODTÜ derece özel ders',
    'YKS Türkiye 536',
    'YKS koçluğu',
    'LGS koçluğu',
    'Arda Taşkın Koçluk',
    'Arda Taşkın Akademi',
  ],
  authors: [{ name: 'Arda Taşkın', url: 'https://ardataskin.com/' }],
  alternates: {
    canonical: 'https://ardataskin.com/',
    languages: {
      'tr-TR': 'https://ardataskin.com/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://ardataskin.com/',
    siteName: 'Arda Taşkın — LGS & Ortaokul Özel Ders',
    title: 'Arda Taşkın | LGS & Ortaokul Birebir Özel Ders (ODTÜ Bilgisayar · YKS 536.)',
    description:
      'Derece öğrencisi Arda Taşkın’dan Online ve Ankara Yüz Yüze LGS & Ortaokul Matematik, Fen birebir özel ders. Online ilk tanışma dersi 500 ₺.',
    images: [
      {
        url: 'https://ardataskin.com/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Arda Taşkın — ODTÜ Bilgisayar Mühendisliği YKS Türkiye 536. LGS ve Ortaokul Birebir Özel Ders',
      },
      {
        url: 'https://ardataskin.com/resmim.jpg',
        width: 1439,
        height: 1350,
        alt: 'Arda Taşkın',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arda Taşkın | LGS & Ortaokul Birebir Özel Ders (ODTÜ · YKS 536.)',
    description:
      'ODTÜ Bilgisayar Mühendisliği (YKS Türkiye 536.) Arda Taşkın’dan Online & Ankara LGS, ortaokul Matematik ve Fen birebir özel ders.',
    images: ['https://ardataskin.com/og-card.png'],
  },
  other: {
    'geo.region': 'TR-06',
    'geo.placename': 'Çankaya, Ankara',
    'geo.position': '39.9008;32.8597',
    ICBM: '39.9008, 32.8597',
    'content-language': 'tr',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://ardataskin.com/#arda-taskin',
      name: 'Arda Taşkın',
      alternateName: [
        'Arda Taskin',
        'Arda Taşkın Özel Ders',
        'Arda Taşkın Koçluk',
        'Arda Taşkın Akademi',
      ],
      description:
        'ODTÜ Bilgisayar Mühendisliği 3. sınıf öğrencisi, YKS Sayısal Türkiye 536.sı ve LGS %1,37 derece öğrencisi. Ankara yüz yüze ve tüm Türkiye online LGS & ortaokul birebir Matematik ve Fen özel ders öğretmeni ve sınav koçu.',
      url: 'https://ardataskin.com/',
      image: {
        '@type': 'ImageObject',
        url: 'https://ardataskin.com/resmim.jpg',
        width: 1439,
        height: 1350,
      },
      telephone: '+905528276002',
      jobTitle: 'Özel Ders Öğretmeni & Eğitim Koçu',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Orta Doğu Teknik Üniversitesi (ODTÜ)',
        sameAs: 'https://www.metu.edu.tr/',
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Orta Doğu Teknik Üniversitesi (ODTÜ) — Bilgisayar Mühendisliği',
      },
      award: [
        'YKS Sayısal Türkiye 536.sı (2023)',
        'LGS %1,37 Yüzdelik Dilim (2019)',
        'MSÜ Sayısal Türkiye 2335.si (2023)',
        'ODTÜ EPE İngilizce Yeterlilik 91.5 (2024)',
      ],
      homeLocation: {
        '@type': 'Place',
        name: 'Çankaya, Ankara, Türkiye',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Çankaya',
          addressRegion: 'Ankara',
          addressCountry: 'TR',
        },
      },
      sameAs: [
        'https://odtubilgisayarkocluk.org/',
        'https://ardataskinakademi.com/',
        'https://www.instagram.com/odtubilgisayarkocluk',
        'https://www.tiktok.com/@odtubilgisayarkocluk',
        'https://darajaokullari.blogspot.com/?m=1',
      ],
      knowsAbout: [
        'LGS Özel Ders',
        'LGS Matematik Özel Ders',
        'LGS Fen Bilimleri Özel Ders',
        'Ortaokul Matematik Özel Ders',
        'Ortaokul Fen Bilimleri Özel Ders',
        'Yazılı Hazırlığı',
        'Deneme Analizi',
        'Derece Öğrencisinden Özel Ders',
        'Ankara Çankaya Yüz Yüze Özel Ders',
        'Online Birebir Özel Ders',
        'YKS Koçluğu',
        'LGS Koçluğu',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://ardataskin.com/#service',
      name: 'Arda Taşkın | LGS & Ortaokul Birebir Özel Ders',
      url: 'https://ardataskin.com/',
      image: 'https://ardataskin.com/og-card.png',
      telephone: '+905528276002',
      priceRange: '500 ₺ - 1000 ₺',
      description:
        'ODTÜ Bilgisayar Mühendisliği derece öğrencisi (YKS Türkiye 536.) Arda Taşkın tarafından 5–8. sınıf ve LGS öğrencilerine yönelik online ve Ankara içi yüz yüze birebir Matematik ve Fen özel dersleri.',
      provider: {
        '@id': 'https://ardataskin.com/#arda-taskin',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Çankaya',
        addressRegion: 'Ankara',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 39.9008,
        longitude: 32.8597,
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'Ankara',
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Çankaya, Ankara',
        },
        {
          '@type': 'Country',
          name: 'Türkiye',
        },
      ],
      serviceType: [
        'LGS Özel Ders',
        'Ortaokul Matematik Özel Ders',
        'Ortaokul Fen Bilimleri Özel Ders',
        'Derece Öğrencisinden Özel Ders',
        'Online Özel Ders',
        'Ankara Yüz Yüze Özel Ders',
        'Birebir Sınav Koçluğu',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Birebir Özel Ders Seçenekleri',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Online Tanışma & Seviye Tespit Dersi (İlk Derse Özel · 50 dk)',
            description:
              'İlk derse özel online 50 dakikalık tanışma ve seviye tespit dersi. Devam zorunluluğu yok.',
            price: '500',
            priceCurrency: 'TRY',
            availability: 'https://schema.org/InStock',
            url: 'https://ardataskin.com/#pricing',
          },
          {
            '@type': 'Offer',
            name: 'Online Birebir Özel Ders (50 dk)',
            description:
              '5–8. sınıf ve LGS Matematik & Fen online birebir özel ders. Canlı tahta ve ders sonu PDF ders notu dahil.',
            price: '1000',
            priceCurrency: 'TRY',
            availability: 'https://schema.org/InStock',
            url: 'https://ardataskin.com/#pricing',
          },
          {
            '@type': 'Offer',
            name: 'Ankara Yüz Yüze Birebir Özel Ders (50 dk)',
            description:
              'Ankara içi (Çankaya ve çevresi) yüz yüze LGS ve ortaokul birebir özel ders. Ücret konum ve programa göre iletişime geçilerek belirlenir.',
            availability: 'https://schema.org/InStock',
            url: 'https://ardataskin.com/#pricing',
          },
        ],
      },
      sameAs: [
        'https://odtubilgisayarkocluk.org/',
        'https://www.instagram.com/odtubilgisayarkocluk',
        'https://www.tiktok.com/@odtubilgisayarkocluk',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://ardataskin.com/#faq',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': 'https://ardataskin.com/#website',
      url: 'https://ardataskin.com/',
      name: 'Arda Taşkın | LGS & Ortaokul Birebir Özel Ders',
      inLanguage: 'tr-TR',
      publisher: {
        '@id': 'https://ardataskin.com/#arda-taskin',
      },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://ardataskin.com/#webpage',
      url: 'https://ardataskin.com/',
      name: 'Arda Taşkın | LGS & Ortaokul Özel Ders — ODTÜ Bilgisayar (YKS 536.)',
      isPartOf: {
        '@id': 'https://ardataskin.com/#website',
      },
      about: {
        '@id': 'https://ardataskin.com/#arda-taskin',
      },
      mainEntity: {
        '@id': 'https://ardataskin.com/#service',
      },
      inLanguage: 'tr-TR',
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: 'https://ardataskin.com/og-card.png',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={`${nunito.variable} ${fredoka.variable}`}>
      <body className="font-sans bg-white text-slate-900 selection:bg-amber-200 selection:text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  )
}
