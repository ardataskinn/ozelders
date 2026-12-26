import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Arda Taşkın - Öğretmen & ODTÜ Eğitim Koçu',
  description:
    'Arda Taşkın - ODTÜ Bilgisayar Mühendisliği öğrencisi ve YKS Sayısal Türkiye 536.sı eğitim koçu. ODTÜ koçluk, YKS & LGS derece koçluğu, mentorluk ve özel ders hizmetleri.',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arda Taşkın',
  url: 'https://ardataskin.com/',
  jobTitle: 'ODTÜ Bilgisayar Mühendisliği Öğrencisi, Öğretmen ve YKS & LGS Eğitim Koçu',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Orta Doğu Teknik Üniversitesi (ODTÜ)',
  },
  sameAs: [
    'https://odtubilgisayarkocluk.org/',
    'https://www.tiktok.com/@odtubilgisayarkocluk',
    'https://www.instagram.com/odtubilgisayarkocluk',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
