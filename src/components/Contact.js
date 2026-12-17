import React from 'react';
import Glow from './Glow';
import SectionHeading from './SectionHeading';

const Contact = () => {
  return (
    <section id="kontak" className="relative overflow-hidden py-12 sm:py-20 bg-slate-50">
      <Glow />
      <div className="relative container mx-auto px-4">
        <SectionHeading
          title="Kontak Kami"
          intro="Kunjungi kami di Rawasari, atau hubungi lewat telepon dan WhatsApp."
        />
        
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-5 grid md:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-8 content-start">
            {/* Contact Info Card */}
            <div className="glass-light p-6 sm:p-8 rounded-3xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 font-primary">Alamat</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mobile-min">
                Jl. Rawasari Timur Gang MHT No. 28A<br/>
                Cempaka Putih Timur, Jakarta Pusat<br/>
                DKI Jakarta 10510
              </p>
              <a 
                href="https://g.co/kgs/DiFZu16" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] mt-2 text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Lihat di Google Maps
              </a>
            </div>

            <div className="glass-light p-6 sm:p-8 rounded-3xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 font-primary">Telepon</h3>
              </div>
              <p className="text-gray-600 mb-4 mobile-min">Hubungi kami untuk informasi lebih lanjut:</p>
              <a 
                href="tel:+628128018272" 
                className="inline-flex items-center min-h-[44px] text-primary hover:text-primary/80 font-semibold transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +62 812 8018 272 (Rina)
              </a>
            </div>
          </div>

          {/* Peta lokasi */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden glass-light p-2 flex">
            <iframe
              title="Peta lokasi Yayasan Melati Rawasari"
              src="https://maps.google.com/maps?q=Jl.%20Rawasari%20Timur%20Gang%20MHT%20No.%2028A%2C%20Cempaka%20Putih%20Timur%2C%20Jakarta%20Pusat&z=16&output=embed"
              className="w-full h-64 sm:h-80 lg:h-auto lg:min-h-[24rem] border-0 block rounded-2xl bg-gray-200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* WhatsApp Contact */}
          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-green-700 to-green-800 p-6 sm:p-8 rounded-3xl shadow-xl text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 font-primary">Butuh Bantuan Cepat?</h3>
                <p className="mobile-min">Hubungi kami melalui WhatsApp untuk respons lebih cepat</p>
              </div>
              <a 
                href="https://wa.me/628128018272?text=Assalamu'alaikum,%20saya%20ingin%20bertanya%20tentang%20yayasan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 justify-center bg-white text-green-800 rounded-full font-bold font-primary hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
      </div>
    </section>
  );
};

export default Contact;