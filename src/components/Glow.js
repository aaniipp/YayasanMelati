import React from 'react';

// Bentuk warna buram di belakang panel kaca. variant: 'dark' (di atas biru tua) atau 'light'.
const presets = {
  dark: [
    'w-[28rem] h-[28rem] -top-24 -left-24 bg-blue-500/40',
    'w-[24rem] h-[24rem] top-1/3 -right-20 bg-indigo-500/40',
    'w-[20rem] h-[20rem] -bottom-24 left-1/3 bg-sky-500/30'
  ],
  light: [
    'w-[26rem] h-[26rem] -top-16 -right-16 bg-blue-300/50',
    'w-[24rem] h-[24rem] bottom-0 -left-20 bg-indigo-300/40',
    'w-[22rem] h-[22rem] top-1/3 left-1/3 bg-sky-300/35'
  ]
};

const Glow = ({ variant = 'light' }) => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
    {presets[variant].map((cls) => (
      <div key={cls} className={`glow ${cls}`} />
    ))}
  </div>
);

export default Glow;
