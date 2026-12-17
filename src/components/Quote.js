import React from 'react';
import Glow from './Glow';

const Quote = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 bg-slate-50" aria-label="Hadits tentang sedekah">
      <Glow />
      <div className="relative container mx-auto px-4">
        <figure className="max-w-4xl mx-auto text-center glass-light rounded-3xl p-6 sm:p-12">
          <figcaption className="text-sm sm:text-base font-semibold text-blue-800 mb-4 font-primary">Hadits tentang sedekah</figcaption>
          <blockquote className="text-xl sm:text-2xl leading-snug text-gray-800 font-primary font-medium">
            <p>&ldquo;Nabi shallallahu 'alaihi wa sallam adalah orang yang paling gemar bersedekah. Semangat beliau dalam bersedekah lebih membara lagi ketika bulan Ramadhan tatkala itu Jibril menemui beliau. Jibril menemui beliau setiap malamnya di bulan Ramadhan. Jibril mengajarkan Al-Qur'an kala itu. Dan Rasul shallallahu 'alaihi wa sallam adalah yang paling semangat dalam melakukan kebaikan bagai angin yang bertiup&rdquo;</p>
          </blockquote>
          <p className="mt-5 text-gray-600">HR. Bukhari no. 3554 dan Muslim no. 2337</p>
        </figure>
      </div>
    </section>
  );
};

export default React.memo(Quote);
