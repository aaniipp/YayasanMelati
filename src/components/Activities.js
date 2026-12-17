import React from 'react';
import Glow from './Glow';
import SectionHeading from './SectionHeading';

const Activities = () => {
  const activities = [
    {
      icon: (
        <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
        </svg>
      ),
      bgColor: 'bg-primary/10',
      title: 'Kegiatan Keagamaan',
      schedule: 'Seminggu sekali',
      description: 'Mulai dari Iqra, tahsin, hingga murojaah Juz 30 yang dilaksanakan seminggu sekali.'
    },
    {
      icon: (
        <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
      ),
      bgColor: 'bg-success/10',
      title: 'Santunan Pendidikan',
      schedule: 'Setiap bulan',
      description: 'Terdiri dari SPP bulanan, uang kegiatan sekolah, seragam, sepatu, dan peralatan penunjang pendidikan lainnya dari tingkat SD, hingga SMA/sederajat.'
    },
    {
      icon: (
        <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
      ),
      bgColor: 'bg-warning/10',
      title: 'Pembagian Sembako',
      schedule: 'Tiga bulan sekali',
      description: 'Paket untuk anak yayasan, sebagian pengurus, dan warga sekitar yang dilaksanakan setiap tiga bulan sekali.'
    },
    {
      icon: (
        <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
        </svg>
      ),
      bgColor: 'bg-accent/10',
      title: 'Santunan Hari Raya',
      schedule: 'Idul Fitri',
      description: 'Pembagian sembako dan santunan hari raya Idul Fitri untuk anak asuh tetap dan tidak tetap.'
    },
    {
      icon: (
        <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
      bgColor: 'bg-purple-500/10',
      title: 'Pemotongan Hewan Qurban',
      schedule: 'Idul Adha',
      description: 'Pemotongan dan pembagian daging kurban pada hari raya Idul Adha.'
    }
  ];

  return (
    <section id="kegiatan" className="relative overflow-hidden py-12 sm:py-20 bg-white">
      <Glow />
      <div className="relative container mx-auto px-4">
        <SectionHeading
          title="Kegiatan Kami"
          intro="Lima program rutin yang dibiayai dari donasi: pengajian, biaya sekolah, sembako, santunan hari raya, dan qurban."
        />
        
        <ul className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {activities.map((activity, i) => (
            <li
              key={activity.title}
              className={`glass-light rounded-3xl flex gap-4 sm:gap-5 p-5 sm:p-7 transition-transform duration-300 hover:-translate-y-1 ${
                i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              } ${i === activities.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 ${activity.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                {activity.icon}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 font-primary">{activity.title}</h3>
                  <span className="text-xs sm:text-sm font-semibold text-blue-900 bg-blue-100/80 rounded-full px-2.5 py-0.5">{activity.schedule}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mobile-min">{activity.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Activities;