import type { Metadata } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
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

export const metadata: Metadata = {
  metadataBase: new URL('https://ardataskin.com'),
  title: 'Arda Taşkın | ODTÜ Bilgisayar Mühendisliği - Özel Ders & Eğitim Koçu',
  description:
    'Arda Taşkın (ODTÜ Bilgisayar Mühendisliği, YKS Sayısal Türkiye 536.sı) — Ankara ve online LGS, ortaokul özel ders, YKS & LGS eğitim koçluğu, akademik mentorluk ve eğitim projeleri.',
  keywords: [
    'Arda Taşkın',
    'Arda Taskin',
    'Arda Taşkın Özel Ders',
    'Arda Taşkın Akademi',
    'Arda Taşkın Koçluk',
    'Arda Taşkın ODTÜ',
    'ODTÜ özel ders',
    'Ankara özel ders',
    'Çankaya özel ders',
    'LGS özel ders',
    'ortaokul özel ders',
    'online matematik özel ders',
    'YKS koçluğu',
    'LGS koçluğu',
    'ODTÜ Bilgisayar Mühendisliği',
    'YKS Türkiye 536',
  ],
  authors: [{ name: 'Arda Taşkın', url: 'https://ardataskin.com/' }],
  alternates: {
    canonical: 'https://ardataskin.com/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://ardataskin.com/',
    siteName: 'Arda Taşkın',
    title: 'Arda Taşkın | ODTÜ Bilgisayar Mühendisliği - Özel Ders & Eğitim Koçu',
    description:
      'YKS Sayısal Türkiye 536.sı ve ODTÜ Bilgisayar Mühendisliği öğrencisi Arda Taşkın — Ankara & online LGS, ortaokul özel ders ve birebir koçluk.',
    images: [
      {
        url: 'https://ardataskin.com/resmim.jpg',
        alt: 'Arda Taşkın - ODTÜ Bilgisayar Mühendisliği Özel Ders ve Eğitim Koçu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arda Taşkın | Özel Ders & ODTÜ Eğitim Koçu',
    description:
      'ODTÜ Bilgisayar Mühendisliği & YKS 536.sı Arda Taşkın — LGS, ortaokul özel ders ve birebir koçluk.',
    images: ['https://ardataskin.com/resmim.jpg'],
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://ardataskin.com/#arda-taskin',
      name: 'Arda Taşkın',
      alternateName: ['Arda Taskin', 'Arda Taşkın Akademi', 'Arda Taşkın Özel Ders', 'Arda Taşkın Koçluk'],
      url: 'https://ardataskin.com/',
      image: 'https://ardataskin.com/resmim.jpg',
      telephone: '+905528276002',
      jobTitle: 'ODTÜ Bilgisayar Mühendisliği Öğrencisi, Özel Ders Öğretmeni ve Eğitim Koçu',
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Orta Doğu Teknik Üniversitesi (ODTÜ)',
        department: 'Bilgisayar Mühendisliği',
      },
      sameAs: [
        'https://odtubilgisayarkocluk.org/',
        'https://www.tiktok.com/@odtubilgisayarkocluk',
        'https://www.instagram.com/odtubilgisayarkocluk',
      ],
      knowsAbout: [
        'LGS Özel Ders',
        'Ortaokul Matematik ve Fen Özel Ders',
        'YKS Koçluğu',
        'LGS Koçluğu',
        'Ankara Çankaya Yüz Yüze Özel Ders',
        'Online Özel Ders',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://ardataskin.com/#website',
      url: 'https://ardataskin.com/',
      name: 'Arda Taşkın | Özel Ders & Eğitim Koçluğu',
      inLanguage: 'tr-TR',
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
