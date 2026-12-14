import React from 'react';
import Glow from './Glow';
import { smoothScrollTo } from '../utils/scrollUtils';
import { yearsOfService, bankAccounts } from '../utils/siteInfo';
import CopyButton from './CopyButton';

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
              Berbagi kebahagiaan, menebar harapan untuk masa depan yang lebih cerah.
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
                href="#tentang"
                onClick={scrollTo('#tentang')}
                className="inline-flex justify-center items-center min-h-[44px] px-2 font-semibold font-primary text-white underline-offset-4 hover:underline"
              >
                Kenali kami lebih dulu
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

          {/* Panel rekening donasi */}
          <aside className="lg:col-span-5 glass-dark rounded-3xl p-6 sm:p-8" aria-labelledby="hero-rekening">
            <h2 id="hero-rekening" className="text-xl sm:text-2xl font-bold font-primary mb-1">Salurkan donasi</h2>
            <p className="text-blue-50 mb-5">Transfer ke salah satu rekening yayasan:</p>
            <ul className="divide-y divide-white/15">
              {bankAccounts.map((bank) => (
                <li key={bank.shortName} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-blue-50">{bank.name} · kode {bank.code}</p>
                      <p className="text-2xl font-bold font-primary tracking-wide text-white tabular-nums">{bank.number}</p>
                      <p className="text-sm text-blue-50">a.n. {bank.accountName}</p>
                    </div>
                    <CopyButton
                      value={bank.number}
                      className="flex-shrink-0 inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors"
                    />
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="#donasi"
              onClick={scrollTo('#donasi')}
              className="mt-2 inline-flex items-center min-h-[44px] text-sm font-semibold text-white hover:underline underline-offset-4"
            >
              Cara konfirmasi transfer
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
