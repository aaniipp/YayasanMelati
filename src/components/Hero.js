import React from 'react';
import { smoothScrollTo } from '../utils/scrollUtils';
import { yearsOfService } from '../utils/siteInfo';

const Hero = () => {
  const handleDonasiClick = (e) => {
    e.preventDefault();
    smoothScrollTo('#donasi');
  };

  const handleTentangClick = (e) => {
    e.preventDefault();
    smoothScrollTo('#tentang');
  };

  const stats = [
    { number: '1990', label: 'Berdiri Sejak' },
    { number: '500+', label: 'Anak Asuh' },
    { number: '5', label: 'Program Aktif' }
  ];

  return (
    <section id="beranda" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-primary to-blue-700 text-white pt-24 pb-12 sm:py-0">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up px-2 sm:px-4">
          <p className="text-sm sm:text-base font-semibold text-blue-100 mb-3 sm:mb-4 font-primary">
            Yayasan Santunan Anak Yatim Piatu dan Dhuafa Melati Rawasari
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-primary leading-tight">
            {yearsOfService()} tahun mendampingi anak yatim dan dhuafa di Rawasari
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 font-secondary text-blue-50 leading-relaxed max-w-2xl mx-auto">
            Berbagi kebahagiaan, menebar harapan untuk masa depan yang lebih cerah
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 justify-center items-center">
            <a
              href="#donasi"
              className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-white text-primary hover:bg-blue-50 rounded-full font-bold font-primary text-base lg:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              onClick={handleDonasiClick}
            >
              Donasi Sekarang
            </a>
            <a
              href="#tentang"
              className="inline-flex items-center min-h-[44px] px-2 text-white font-semibold font-primary underline-offset-4 hover:underline"
              onClick={handleTentangClick}
            >
              Kenali kami lebih dulu
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </a>
          </div>
          
          {/* Additional Info Cards */}
          <dl className="grid grid-cols-3 mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-white/20 divide-x divide-white/20 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse px-2 text-center">
                <dt className="text-xs sm:text-base text-blue-100 leading-snug">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold font-primary mb-1 sm:mb-2">{stat.number}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Hero;