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
    { number: `${yearsOfService()}`, label: 'Tahun Pengabdian' },
    { number: '500+', label: 'Anak Asuh' },
    { number: '5', label: 'Program Aktif' }
  ];

  return (
    <section id="beranda" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-primary to-blue-700 text-white pt-24 pb-12 sm:py-0">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center animate-fade-in-up px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 font-primary leading-tight">
            Yayasan Santunan Anak Yatim Piatu dan Dhuafa Melati Rawasari
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 font-secondary opacity-90 leading-relaxed px-2">
            Berbagi kebahagiaan, menebar harapan untuk masa depan yang lebih cerah
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <a
              href="#donasi"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary hover:bg-gray-100 rounded-full font-bold font-primary text-sm sm:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg mobile-min"
              onClick={handleDonasiClick}
            >
              Donasi Sekarang
            </a>
            <a
              href="#tentang"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary rounded-full font-bold font-primary text-sm sm:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 mobile-min"
              onClick={handleTentangClick}
            >
              Tentang Kami
            </a>
          </div>
          
          {/* Additional Info Cards */}
          <dl className="grid grid-cols-3 gap-2 sm:gap-4 mt-10 sm:mt-16 sm:px-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-white/10 rounded-xl px-2 py-3 sm:p-6 text-center">
                <dt className="text-xs sm:text-base opacity-90 leading-snug">{stat.label}</dt>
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