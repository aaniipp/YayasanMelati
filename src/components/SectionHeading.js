import React from 'react';

// Judul bagian yang dipakai di semua section: rata kiri, dengan kalimat pengantar opsional.
const SectionHeading = ({ title, intro, dark = false, className = '' }) => (
  <div className={`mb-8 sm:mb-12 ${className}`}>
    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold font-primary leading-tight ${dark ? 'text-white' : 'text-gray-800'}`}>
      {title}
    </h2>
    {intro && (
      <p className={`mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg leading-relaxed font-secondary ${dark ? 'text-white/90' : 'text-gray-600'}`}>
        {intro}
      </p>
    )}
  </div>
);

export default SectionHeading;
