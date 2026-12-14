import React from 'react';

const Activities = () => {
  const activities = [
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
        </svg>
      ),
      bgColor: 'bg-primary/10',
      title: 'Kegiatan Keagamaan',
      description: 'Mulai dari Iqra, tahsin, hingga murojaah Juz 30 yang dilaksanakan seminggu sekali.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
      ),
      bgColor: 'bg-success/10',
      title: 'Santunan Pendidikan',
      description: 'Terdiri dari SPP bulanan, uang kegiatan sekolah, seragam, sepatu, dan peralatan penunjang pendidikan lainnya dari tingkat SD, hingga SMA/sederajat.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
      ),
      bgColor: 'bg-warning/10',
      title: 'Pembagian Sembako',
      description: 'Paket untuk anak yayasan, sebagian pengurus, dan warga sekitar yang dilaksanakan setiap tiga bulan sekali.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
        </svg>
      ),
      bgColor: 'bg-accent/10',
      title: 'Santunan Hari Raya',
      description: 'Pembagian sembako dan santunan hari raya Idul Fitri untuk anak asuh tetap dan tidak tetap.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
      bgColor: 'bg-purple-500/10',
      title: 'Pemotongan Hewan Qurban',
      description: 'Pemotongan dan pembagian daging kurban pada hari raya Idul Adha.'
    }
  ];

  return (
    <section id="kegiatan" className="py-12 sm:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-primary">Kegiatan Kami</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {activities.map((activity, index) => (
            <div key={index} className="bg-gray-50 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className={`w-16 h-16 ${activity.bgColor} rounded-full flex items-center justify-center mb-4 sm:mb-6`}>
                {activity.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-4 font-primary">{activity.title}</h3>
              <p className="text-gray-600 leading-relaxed mobile-min">{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;