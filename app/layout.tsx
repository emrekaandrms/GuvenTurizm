import './css/style.css'

import { Outfit, Syne } from 'next/font/google'

import Header from '@/components/ui/header'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata = {
  title: 'Güven Turizm | Profesyonel Öğrenci ve Personel Taşımacılığı',
  description: '2002 yılından beri güvenli ve kaliteli taşımacılık hizmeti. Öğrenci servisi, personel taşımacılığı ve özel tur organizasyonları.',
  keywords: 'güven turizm, öğrenci servisi, personel taşımacılığı, istanbul servis, okul servisi',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${outfit.variable} ${syne.variable} font-sans antialiased`}>
        <div className="flex flex-col min-h-screen overflow-hidden bg-slate-950">
          <Header />
          {children}
        </div>
      </body>
    </html>
  )
}
