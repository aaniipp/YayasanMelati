import React from 'react';
import Glow from './Glow';
import { smoothScrollTo } from '../utils/scrollUtils';
import { yearsOfService } from '../utils/siteInfo';

const Hero = () => {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    smoothScrollTo(id);
  };

  const stats = [
    { number: '1990', label: 'Berdiri sejak' },
    { number: '500+', label: 'Anak asuh' },
    { number: '5', label: 'Program rutin' }
  ];

  return (
    <section id="beranda" className="relative overflow-hidden bg-blue-950 text-white pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      <Glow variant="dark" />
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Pesan utama */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <p className="text-sm sm:text-base font-semibold text-blue-50 mb-4 font-primary">
              Yayasan Santunan Anak Yatim Piatu dan Dhuafa Melati Rawasari
            </p>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-primary leading-[1.05] mb-5 sm:mb-6">
              {yearsOfService()} tahun mendampingi anak yatim dan dhuafa di Rawasari
            </h1>
            <p className="text-lg sm:text-xl text-blue-50 leading-relaxed max-w-xl mb-8">
              Biaya sekolah, pengajian, sembako, dan santunan hari raya untuk anak yatim, piatu, dan dhuafa di Jakarta Pusat.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <a
                href="#donasi"
                onClick={scrollTo('#donasi')}
                className="inline-flex justify-center items-center px-8 py-4 bg-white text-blue-950 hover:bg-blue-50 rounded-full font-bold font-primary text-base lg:text-lg shadow-lg transition-colors"
              >
                Donasi Sekarang
              </a>
              <a
                href="#kegiatan"
                onClick={scrollTo('#kegiatan')}
                className="inline-flex justify-center items-center min-h-[44px] px-2 font-semibold font-primary text-white underline-offset-4 hover:underline"
              >
                Lihat program kami
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </a>
            </div>

            <dl className="grid grid-cols-3 gap-2 sm:gap-3 mt-10 sm:mt-14 max-w-xl">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-dark rounded-2xl px-3 py-3 sm:px-5 sm:py-4 flex flex-col-reverse">
                  <dt className="text-xs sm:text-sm text-blue-50">{stat.label}</dt>
                  <dd className="text-2xl sm:text-4xl font-bold font-primary mb-1">{stat.number}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Foto */}
          <figure className="lg:col-span-5 relative glass-dark rounded-3xl p-2">
            <img
              src={`${process.env.PUBLIC_URL}/images/hero-mengaji.jpg`}
              alt="Seorang guru mengaji membimbing dua anak membaca Al-Qur'an"
              className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover rounded-2xl"
              width="1200"
              height="800"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
              <span className="glass-dark rounded-2xl px-4 py-3 text-sm text-white">
                <span className="block font-semibold font-primary">Pengajian rutin</span>
                Iqra, tahsin, dan murojaah setiap minggu
              </span>
              <span className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white flex-shrink-0">Foto ilustrasi</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
