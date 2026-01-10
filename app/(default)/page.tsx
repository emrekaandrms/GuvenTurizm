export const metadata = {
  title: 'Güven Turizm | Profesyonel Öğrenci ve Personel Taşımacılığı',
  description: '2002 yılından beri güvenli ve kaliteli taşımacılık hizmeti. Öğrenci servisi, personel taşımacılığı ve özel tur organizasyonları.',
}

import Hero from '@/components/hero'
import Features from '@/components/features'
import Newsletter from '@/components/newsletter'
import Zigzag from '@/components/zigzag'
import Testimonials from '@/components/testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Zigzag />
      <Testimonials />
      <Newsletter />
    </>
  )
}
