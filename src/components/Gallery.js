import React, { useState, useEffect, useRef } from 'react';
import { yearsOfService } from '../utils/siteInfo';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const slideshowRef = useRef(null);
  const autoPlayInterval = useRef(null);

  const slides = [
    {
      id: 1,
      bgColor: 'from-primary to-blue-900',
      category: 'Program Utama',
      title: 'Santunan Hari Raya Idul Fitri',
      description: 'Pembagian santunan dan paket sembako untuk 150+ anak asuh dan warga dhuafa menyambut lebaran 1446 H dengan penuh kebahagiaan.',
      date: 'April 2024',
      beneficiaries: '150+ Penerima Manfaat',
      image: 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=Santunan+Idul+Fitri+1446H',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
        </svg>
      ),
      gallery: [
        'https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=Idul+Fitri+1',
        'https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=Idul+Fitri+2',
        'https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=Idul+Fitri+3'
      ]
    },
    {
      id: 2,
      bgColor: 'from-green-700 to-green-800',
      category: 'Pendidikan',
      title: 'Beasiswa Pendidikan',
      description: 'Dukungan pendidikan lengkap untuk 75 anak yatim mulai dari SD hingga SMA, meliputi SPP, seragam, dan peralatan sekolah.',
      date: 'Tahun Ajaran 2023/2024',
      beneficiaries: '75 Anak Penerima Beasiswa',
      image: 'https://via.placeholder.com/600x400/10B981/FFFFFF?text=Beasiswa+Pendidikan',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
      ),
      gallery: [
        'https://via.placeholder.com/400x300/10B981/FFFFFF?text=Beasiswa+1',
        'https://via.placeholder.com/400x300/10B981/FFFFFF?text=Beasiswa+2',
        'https://via.placeholder.com/400x300/10B981/FFFFFF?text=Beasiswa+3'
      ]
    },
    {
      id: 3,
      bgColor: 'from-amber-700 to-amber-800',
      category: 'Kesejahteraan',
      title: 'Pembagian Sembako',
      description: 'Program rutin setiap 3 bulan dengan distribusi 200 paket sembako untuk anak yayasan, pengurus, dan warga sekitar yang membutuhkan.',
      date: 'Setiap Kuartal',
      beneficiaries: '200+ Paket Sembako',
      image: 'https://via.placeholder.com/600x400/F59E0B/FFFFFF?text=Pembagian+Sembako',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
      ),
      gallery: [
        'https://via.placeholder.com/400x300/F59E0B/FFFFFF?text=Sembako+1',
        'https://via.placeholder.com/400x300/F59E0B/FFFFFF?text=Sembako+2',
        'https://via.placeholder.com/400x300/F59E0B/FFFFFF?text=Sembako+3'
      ]
    },
    {
      id: 4,
      bgColor: 'from-purple-700 to-purple-800',
      category: 'Keagamaan',
      title: 'Kegiatan Keagamaan',
      description: 'Program pembelajaran Al-Qur\'an meliputi Iqra, tahsin, hingga murojaah Juz 30 yang dilaksanakan seminggu sekali secara rutin.',
      date: 'Setiap Minggu',
      beneficiaries: '50+ Santri Aktif',
      image: 'https://via.placeholder.com/600x400/A855F7/FFFFFF?text=Kegiatan+Keagamaan',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
        </svg>
      ),
      gallery: [
        'https://via.placeholder.com/400x300/A855F7/FFFFFF?text=Keagamaan+1',
        'https://via.placeholder.com/400x300/A855F7/FFFFFF?text=Keagamaan+2',
        'https://via.placeholder.com/400x300/A855F7/FFFFFF?text=Keagamaan+3'
      ]
    },
    {
      id: 5,
      bgColor: 'from-red-700 to-red-800',
      category: 'Qurban',
      title: 'Qurban Idul Adha',
      description: 'Pelaksanaan pemotongan hewan qurban dan distribusi daging kepada 300+ penerima manfaat di wilayah Jakarta Pusat dan sekitarnya.',
      date: 'Idul Adha 1444 H',
      beneficiaries: '8 Ekor Sapi & 15 Kambing',
      image: 'https://via.placeholder.com/600x400/DC2626/FFFFFF?text=Qurban+Idul+Adha',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
      gallery: [
        'https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Qurban+1',
        'https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Qurban+2',
        'https://via.placeholder.com/400x300/DC2626/FFFFFF?text=Qurban+3'
      ]
    }
  ];

  const programStats = [
    {
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      ),
      bgColor: 'bg-primary/10',
      number: '500+',
      label: 'Anak Asuh'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
      ),
      bgColor: 'bg-success/10',
      number: '75',
      label: 'Beasiswa Aktif'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
      ),
      bgColor: 'bg-warning/10',
      number: '800+',
      label: 'Paket Sembako/Tahun'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
      ),
      bgColor: 'bg-purple-500/10',
      number: `${yearsOfService()}`,
      label: 'Tahun Pengabdian'
    }
  ];

  const startAutoPlay = () => {
    if (autoPlayInterval.current) clearInterval(autoPlayInterval.current);
    autoPlayInterval.current = setInterval(() => {
      goToNextSlide();
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (autoPlayInterval.current) {
      clearInterval(autoPlayInterval.current);
      autoPlayInterval.current = null;
    }
  };

  const toggleAutoPlay = () => {
    if (isAutoPlay) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
    setIsAutoPlay(!isAutoPlay);
  };


  const goToSlide = (slideIndex) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentSlide(slideIndex);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 450); // Optimized duration for smoother transitions
  };

  const goToPrevSlide = () => {
    const newSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    goToSlide(newSlide);
  };

  const goToNextSlide = () => {
    const newSlide = (currentSlide + 1) % slides.length;
    goToSlide(newSlide);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
    stopAutoPlay();
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      goToNextSlide();
    }
    if (isRightSwipe) {
      goToPrevSlide();
    }
    
    if (isAutoPlay) {
      startAutoPlay();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        goToPrevSlide();
        stopAutoPlay();
      } else if (e.key === 'ArrowRight') {
        goToNextSlide();
        stopAutoPlay();
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleAutoPlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    if (isAutoPlay) {
      startAutoPlay();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      stopAutoPlay();
    };
  }, [currentSlide, isAutoPlay]);

  return (
    <section id="galeri" className="py-12 sm:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-primary">Galeri Kegiatan</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto font-secondary mobile-min">
            Lihat langsung program-program yang telah kami jalankan dan dampak positif yang dihasilkan untuk anak-anak yatim dan dhuafa.
          </p>
        </div>

        {/* Activity Slideshow */}
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Enhanced Controls Bar */}
            <div className="flex justify-between items-center mb-4 px-2">
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleAutoPlay}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  title={isAutoPlay ? 'Jeda' : 'Putar'}
                  aria-label={isAutoPlay ? 'Jeda slideshow' : 'Putar slideshow'}
                >
                  {isAutoPlay ? (
                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  )}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={goToPrevSlide} aria-label="Slide sebelumnya">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <div className="min-w-[3rem] text-center text-sm text-gray-600 font-secondary font-medium">
                  <span className="sr-only">Slide</span>
                  {currentSlide + 1} <span aria-hidden="true">/</span> {slides.length}
                </div>
                <button className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={goToNextSlide} aria-label="Slide berikutnya">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Enhanced Slideshow Container */}
            <div
              ref={slideshowRef}
              className="relative bg-gray-100 rounded-2xl overflow-hidden shadow-xl touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseEnter={stopAutoPlay}
              onMouseLeave={() => isAutoPlay && startAutoPlay()}
              role="region"
              aria-label="Gallery slideshow"
              aria-roledescription="carousel"
            >
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`slide ${index === currentSlide ? 'active' : ''} ${index === currentSlide - 1 || (currentSlide === 0 && index === slides.length - 1) ? 'prev' : ''}`}
                >
                  <div className="grid md:grid-cols-2 gap-0 h-full">
                    <div className={`bg-gradient-to-br ${slide.bgColor} p-4 sm:p-6 md:p-8 lg:p-12 text-white flex items-center slide-content-left`}>
                      <div className="animate-fade-in-up w-full">
                        <div className="flex items-center mb-4">
                          <div className="w-8 h-8 sm:w-10 sm:h-12 bg-white/20 rounded-full flex items-center justify-center mr-2 sm:mr-3 animate-scale-in">
                            {slide.icon}
                          </div>
                          <span className="bg-white/20 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">{slide.category}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 font-primary">{slide.title}</h3>
                        <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 font-secondary opacity-90 leading-relaxed mobile-min">
                          {slide.description}
                        </p>
                        <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                          <div className="flex items-center">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                            </svg>
                            <span>{slide.date}</span>
                          </div>
                          <div className="flex items-center">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <span>{slide.beneficiaries}</span>
                          </div>
                        </div>
                        
                        {/* Enhanced Thumbnail Gallery */}
                        <div className="mt-4 sm:mt-6">
                          <p className="text-xs sm:text-sm font-semibold mb-2 opacity-80">Galeri Foto:</p>
                          <div className="grid grid-cols-3 gap-1 sm:gap-2">
                            {slide.gallery.map((img, imgIndex) => (
                              <div key={imgIndex}>
                                <img
                                  src={img}
                                  alt={`${slide.title} ${imgIndex + 1}`}
                                  className="w-full h-16 sm:h-20 object-cover rounded-lg"
                                  loading="lazy"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-200 h-48 sm:h-64 md:h-auto flex items-center justify-center slide-content-right">
                      <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced Slide Indicators */}
            <div className="flex justify-center mt-2 sm:mt-4" role="tablist" aria-label="Pilih slide">
              {slides.map((slide, index) => (
                <button
                  key={index}
                  className="group w-11 h-11 flex items-center justify-center touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
                  onClick={() => goToSlide(index)}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  aria-selected={index === currentSlide}
                  role="tab"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'w-8 bg-primary' : 'w-2.5 bg-gray-300 group-hover:bg-gray-400'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Program Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-8 md:mt-12">
            {programStats.map((stat, index) => (
              <div key={index} className="program-stat text-center bg-white p-3 sm:p-4 md:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] transform hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50">
                <div className={`w-10 h-10 sm:w-12 md:w-16 h-10 sm:h-12 md:h-16 ${stat.bgColor} rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4`}>
                  {stat.icon}
                </div>
                <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-1 sm:mb-2 font-primary">{stat.number}</h4>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 mobile-min">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;