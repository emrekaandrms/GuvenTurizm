'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://emrekaandurmus.s3.eu-central-1.amazonaws.com/3.jpg"
          alt="Güven Turizm Araç Filosu"
          className="w-full h-full object-cover"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/50" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 bg-navy-500/20 rounded-full blur-[100px] transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
        <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-[80px] transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-slate-300">2002'den beri güvenilir hizmet</span>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="block">GÜVEN'LE</span>
            <span className="gradient-text">TAŞIYORUZ</span>
          </h1>

          {/* Description */}
          <p
            className={`max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            2002 yılından bugüne aynı iş disiplinini koruyarak hizmetimizin en önemli önceliği ve ana sloganımız olan 
            <span className="text-white font-medium"> "GÜVEN'le taşıyoruz" </span> 
            anlayışıyla sektörde varlığımızı genişleterek devam etmekteyiz. Profesyonel taşımacılığı benimsemiş, hizmet ve kalite standartlarımızı her zaman daha üst seviyeye yükseltip, henüz okula yeni adım atacak olan en kıymetlilerimizden; iş ortamına huzurlu, konforlu ve dakik bir şekilde ulaşımını sağladığımız sizlerin de gösterdiği memnuniyetin gururunu taşımaktayız.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a href="#iletisim" className="btn-primary group">
              <span>Teklif Alın</span>
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#hizmetler" className="btn-secondary group">
              <span>Hizmetlerimiz</span>
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/10 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">20+</div>
              <div className="text-sm text-slate-400">Yıllık Deneyim</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">100+</div>
              <div className="text-sm text-slate-400">Araç Kapasitesi</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">%98</div>
              <div className="text-sm text-slate-400">Memnuniyet Oranı</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">7/24</div>
              <div className="text-sm text-slate-400">Destek Hizmeti</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#kurumsal"
          className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Keşfedin</span>
          <div className="w-6 h-10 rounded-full border-2 border-current p-1">
            <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce mx-auto" />
          </div>
        </a>
      </div>
    </section>
  )
}
