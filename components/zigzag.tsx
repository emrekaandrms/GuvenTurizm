import Image from 'next/image'

import FeatImage02 from '@/public/images/guven6.png'
import FeatImage01 from '@/public/images/IMG_8173.jpg'
import FeatImage03 from '@/public/images/guven1.png'
import FeatImage04 from '@/public/images/guven3.png'
import FeatImage05 from '@/public/images/guven4.jpg'
import FeatImage06 from '@/public/images/20221003_160753.jpg'

const CheckIcon = () => (
  <div className="check-icon">
    <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  </div>
)

export default function Zigzag() {
  return (
    <section className="relative py-24 md:py-32" id="hizmetler">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-navy-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-teal-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header" data-aos="fade-up">
          <span className="section-badge">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Hedefe Ulaşın
          </span>
          <h2 className="section-title">
            Hizmet Kalitemizle <br className="hidden md:block" />
            <span className="gradient-text">Fark Yaratıyoruz</span>
          </h2>
          <p className="section-description">
            Modern araç filomuz, tecrübeli sürücülerimiz ve titiz güvenlik politikamızla öğrenci ve şirket taşımacılığında sektörün öncülerinden biriyiz. Güvenli ve konforlu bir ortamda, esnek ve uygun fiyatlı çözümler sunarak, eğitim ve iş hayatına katkınızda bulunuyoruz.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-24 md:space-y-32">
          
          {/* 1. Öğrenci Taşımacılığı */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-aos="fade-up">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Öğrenci Taşımacılığı</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                Öğrenci taşımacılığında profesyonelleşen firmamızın amacı, en değerli varlığımız olan çocuklarımızın, değeri maddiyat ile ölçülmeyen ve telafisi mümkün olmayan hatalardan korumak, servis esnasında can güvenliğini sağlamak, okul ve ev arasındaki seyahatlerinde sağlıklı ulaşımlarını sağlamaktır. Güven Turizm olarak firmamız, öğrenci taşımacılığında gerekli olan bütün güvenlik ve kalite standartlarını uygulamaktadır.
              </p>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Güvenlik</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Süreklilik</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Kalite</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Koordinasyon</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage01}
                  alt="Öğrenci Taşımacılığı"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

          {/* 2. Personel Taşımacılığı */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-aos="fade-up">
            <div className="order-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Personel Taşımacılığı</h3>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Müşterilerimizin iş verimliliğini arttırmak için yolda geçen zamanlarını minimuma indirgereyerek önce zaman diyoruz.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Çalışanların iş yerlerine mutlu ve huzurlu bir şekilde ulaşmalarını sağlamaya özen göstererek hayat kalitelerine ve iş yerlerindeki verimliliklerine katkı sağlamaya çalışıyoruz.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>0-5 yaş arası konforlu araçlarla personellerinizin ulaşımına katma değer katıyoruz.</span>
                </li>
              </ul>
            </div>
            <div className="order-1">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage02}
                  alt="Personel Taşımacılığı"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

          {/* 3. Özel Tur Organizasyonları */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-aos="fade-up">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Özel Tur Organizasyonları</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                Firmamız Öğrenci ve Personel taşımacılığının yanı sıra aynı hizmet kalitesiyle uzun yolculuklarınızda tüm ihtiyaçlarınıza hitap edebilecek konfora ve güvenlik özelliklerine sahip araçlarımızla özel organizasyonlarınıza taşımacılık hizmeti vermektedir.
              </p>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Uzun yolculuklarınıza uygun konforlu araçlar</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Sertifikalı ve eğitimli çalışanlarla güvenlik konusunda tecrübe</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Lokasyon fark etmeksizin sınırsız hizmet</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage03}
                  alt="Özel Tur Organizasyonları"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

          {/* 4. Araçlarımız */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" id="aracpersonel" data-aos="fade-up">
            <div className="order-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Araçlarımız</h3>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Araçlarımız, 0-5 yaş aralığında, turizm paketli, üç noktadan emniyet kemerli, deprem çantalı ve avandalıkları tam araçlardır.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Araçlarımız, kendi tamirhane parkurumuzda profesyonel ustaların kontrolünde bakımları yapılmaktadır.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Araçlarımız, GPRS araç takip sistemleri ile takip edilmekte olup, anlık hız ve konumlarının takipi sağlanmaktadır.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Araç parkımızda D2 belgeli (şehirlerarası yolculuk yapmak için gerekli belge), şehir içi sosyal etkinlik ve havaalanı transfer hizmetleri için Turizm Belgeli araçlar mevcuttur.</span>
                </li>
              </ul>
            </div>
            <div className="order-1">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage04}
                  alt="Araçlarımız"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

          {/* 5. Şoförlerimiz */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-aos="fade-up">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Şoförlerimiz</h3>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Sürücü kadromuz, en az 5 yıl deneyimli, E ehliyet belgeli, sorumluluk sahibi, her ay değil hergün eğitim alan seçkin kişilerden oluşur.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Sürücü seçimi, okul öncesi belirlediğimiz sınavlar ve eğitimlerden geçerek seçilir.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Sürücülerimiz, etkili iletişim, defansif sürüş teknikleri, psikoteknik, ilk yardım eğitimlerinden geçerler.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Sürücülerimiz, tek tip kıyafetli, hergün sakal traşı olmuş kişilerdir.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Sürücülerimiz, profesyonel ve kendilerine bunu meslek edinmiş, her altı ayda bir sabıka kayıtları kontrol edilen kişilerdir.</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage05}
                  alt="Şoförlerimiz"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

          {/* 6. Rehberlerimiz */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-aos="fade-up">
            <div className="order-2">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-navy-600/20 text-navy-400 border border-navy-600/30 mb-4">
                Güvenle Taşıyoruz
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Rehberlerimiz</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                Firmamız Öğrenci ve Personel taşımacılığının yanı sıra aynı hizmet kalitesiyle uzun yolculuklarınızda tüm ihtiyaçlarınıza hitap edebilecek konfora ve güvenlik özelliklerine sahip araçlarımızla özel organizasyonlarınıza taşımacılık hizmeti vermektedir.
              </p>
              <ul className="check-list space-y-4">
                <li>
                  <CheckIcon />
                  <span>Rehber seçimi, okul öncesi belirlediğimiz sınavlar ve eğitimlerden geçerek seçilir.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Rehberlerimiz, sağlık raporları tam (bulaşıcı hastalık vb.) ve her altı ayda bir sabıka kayıtları kontrol edilen kişilerdir.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Rehberlerimiz, tek tip kıyafetli ve çağdaş giyimli kişilerdir.</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Rehberlerimiz, etkili iletişim ve ilk yardım eğitimlerinden geçerler.</span>
                </li>
              </ul>
            </div>
            <div className="order-1">
              <div className="image-overlay rounded-3xl overflow-hidden">
                <Image
                  src={FeatImage06}
                  alt="Rehberlerimiz"
                  className="w-full h-auto object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
