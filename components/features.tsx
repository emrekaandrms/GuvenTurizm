export default function Features() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: 'Sertifikalı Hizmet',
      description: 'ISO 9001 - OHSAS 18001 - ISO 10002 sertifikaları belgeli ve kaliteli hizmet vermekteyiz.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: 'Eğitimli Çalışanlar',
      description: 'Profesyonel ve eğitimli çalışanlarımızla, iletişim ve hizmet konusunda memnuniyet seviyenizi en üst seviyede tutuyoruz.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
      title: 'Araç Kapasitesi',
      description: '100+ araç kapasitesiyle anında çözüm sağlıyoruz.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: '7/24 Hizmet',
      description: 'Proje sorumlularımızla 7/24 iletişim sağlayarak daima yanınızdayız.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Anket',
      description: 'Hazırladığımız memnuniyet anketimizi dağıtarak sene sonu ortalama %98 üzerinde olumlu sonuç alıyoruz.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: 'Görüşleriniz',
      description: 'Bizimle paylaştığınız görüşleri dikkate alıyor ve uygun önerilerle ilerleme kaydetmeye devam ediyoruz.',
    },
  ]

  return (
    <section className="relative py-24 md:py-32" id="kurumsal">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-navy-600/10 rounded-full blur-[100px] -translate-y-1/2" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-teal-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header" data-aos="fade-up">
          <span className="section-badge">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Kurumsal Kimliğimiz
          </span>
          <h2 className="section-title">
            Güvenilir Taşımacılığın <br className="hidden md:block" />
            <span className="gradient-text">Adresi</span>
          </h2>
          <p className="section-description">
            Güven Turizm 2002 yılında sektöre personel taşımacılığı işi ile başlayıp ulaşımda sorun yaşayan firmalara çözüm ortağı olma amacıyla kurulmuştur. 2005 yılından itibaren okullardaki taşıma sorunlarını tespit ederek güvenli ve dakik taşımacılık amacıyla öğrenci taşımacılığı işine adım atmıştır.
          </p>
          <p className="section-description mt-4">
            Öğrenci taşımacılığı işi ile beraber profesyonelleşme adı altında daha yüksek kalitede hizmet verme ve sektöründe öncü olma yolunda ilerlemek için İSO 9001, OHSAS 18001, İSO 10002 ve TSE 12257 belgelerini almıştır. Taşımacılığın profesyonel yapılması, hizmetin kalitesi ve yapılan işte sağlanılan güveni en yüksek standartlarda sağlamak amacıyla hizmetine hız kesmeden devam etmektedir.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="feature-icon group-hover:scale-110 transition-transform duration-500">
                <div className="text-navy-400 group-hover:text-navy-300 transition-colors">
                  {feature.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Certificates */}
        <div className="mt-20" data-aos="fade-up" data-aos-delay="300">
          <div className="glass-card p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Sertifikalarımız</h3>
                <p className="text-slate-400">Uluslararası standartlarda hizmet kalitesi</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6">
                {['ISO 9001', 'OHSAS 18001', 'ISO 10002', 'TSE 12257'].map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-28 h-28 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-navy-500/50 transition-all duration-300"
                  >
                    <span className="text-sm font-bold text-slate-300 text-center">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
