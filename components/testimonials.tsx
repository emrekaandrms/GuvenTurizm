import Image from 'next/image'

import TestimonialImage01 from '@/public/images/akpinar.jpg'

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32" id="hakkimizda">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-teal-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header" data-aos="fade-up">
          <span className="section-badge">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Hakkımızda
          </span>
          <h2 className="section-title">
            Vizyonumuz & <span className="gradient-text">Misyonumuz</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Founder Card */}
          <div className="lg:col-span-2 testimonial-card" data-aos="fade-up">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-navy-500/30">
                    <Image
                      src={TestimonialImage01}
                      alt="Vural Akpınar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-navy-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div>
                <blockquote className="text-lg text-slate-300 leading-relaxed mb-6">
                  2003 yılında taşımacılık sektörüne girdiğimizde, 10 yıllık faaliyet planı ile işimize dört elle sarılarak, sektörün ve Istanbul gibi avrupa metropolünün trafikteki sıkıntılarına rağmen güvenli ve kaliteli hizmet anlayışı ile 200 araçlık filoya ulaşmanın gururunu taşımaktayız. Amacımız, firmaların ve ailelerimizin bize emanet ettiği personel ve öğrencilerimizin, güvenli ve sağlıklı bir şekilde evlerinde iş yerlerine veya okullarına gidiş-dönüşlerini sağlamaktır. "Taşımacılık, ciddi kurumların işidir" olgusu ile işe başlyarak, önümüzdeki nesillere kadar bu ciddiyeti devretmenin onur ile bu güne kadar bize güvenen, aile ve firma sahiplerine teşekkürü bir borç bilirim.
                </blockquote>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-bold text-white">Yük. Müh. Vural AKPINAR</div>
                    <div className="text-sm text-slate-500">Kurucu</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="testimonial-card" data-aos="fade-up" data-aos-delay="100">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-navy-500/20 to-teal-500/20 border border-navy-500/30 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Misyonumuz</h3>
            <p className="text-slate-400 leading-relaxed">
              Tüm çalışanlarımızla beraber, yakalamış olduğumuz kalite ve üstün hizmet anlayışı ile müşterilerimizin beklentilerini yüksek düzeyde karşılayarak, sektörde yenilikleri takip edilen olmaktır.
            </p>
          </div>

          {/* Vision Card */}
          <div className="testimonial-card" data-aos="fade-up" data-aos-delay="200">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500/20 to-navy-500/20 border border-teal-500/30 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Vizyonumuz</h3>
            <p className="text-slate-400 leading-relaxed">
              Uluslararası platformlarda yer alarak sektöre öncülük etmek ve değişimlerin uygulayıcısı olmaktır.
            </p>
          </div>

          {/* Values Card */}
          <div className="lg:col-span-2 testimonial-card" data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-xl font-bold text-white mb-6">Değerlerimiz</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-navy-600/20 border border-navy-500/30 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="font-semibold text-white mb-1">Güvenilirlik</div>
                <div className="text-sm text-slate-500">Her zaman güvenli</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="font-semibold text-white mb-1">Dakiklik</div>
                <div className="text-sm text-slate-500">Zamana saygı</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-green-600/20 border border-green-500/30 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div className="font-semibold text-white mb-1">Kalite</div>
                <div className="text-sm text-slate-500">En yüksek standart</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="font-semibold text-white mb-1">Memnuniyet</div>
                <div className="text-sm text-slate-500">Mutlu müşteriler</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
