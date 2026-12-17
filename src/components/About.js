import React from 'react';
import Glow from './Glow';
import SectionHeading from './SectionHeading';

const About = () => {
  const visiMisi = [
    {
      label: 'Visi',
      text: 'Menjadi yayasan terdepan dalam membantu anak yatim, piatu, dan dhuafa untuk mendapatkan pendidikan dan kehidupan yang lebih baik.'
    },
    {
      label: 'Misi',
      text: 'Menyelenggarakan program sosial, pendidikan, dan keagamaan untuk membantu anak-anak yang membutuhkan sejak tahun 1990.'
    }
  ];

  const legalitasDetails = [
    {
      title: 'Akta Pendirian',
      description: 'Ny. Anna Suhardi SH. No. 11',
      date: 'Tanggal 5 Agustus 1990'
    },
    {
      title: 'Keputusan Menteri Hukum & HAM',
      description: 'No. AHU-AH.01.06-0036669',
      date: null
    },
    {
      title: 'Nomor Induk Berusaha',
      description: '1902220027057',
      date: 'Tahun 2022'
    }
  ];

  const organizationStructure = [
    {
      group: 'Pengawas',
      people: [{ name: 'Abdil Kafi', role: 'Pengawas' }]
    },
    {
      group: 'Pembina',
      people: [
        { name: 'Wasi Kirana', role: 'Pembina' },
        { name: 'Norma Sanusi', role: 'Pembina' },
        { name: 'Surya Syahruzar', role: 'Pembina' }
      ]
    },
    {
      group: 'Pimpinan Eksekutif',
      people: [
        { name: 'Rina Helianti, C.A.', role: 'Ketua' },
        { name: 'Hj. Juhroni Zaenal', role: 'Wakil Ketua' }
      ]
    },
    {
      group: 'Staf Administrasi',
      people: [
        { name: 'Hj. Juliani', role: 'Bendahara' },
        { name: 'Siti Nuriyah', role: 'Pendidikan' }
      ]
    }
  ];

  return (
    <section id="tentang" className="relative overflow-hidden py-12 sm:py-20 bg-white">
      <Glow />
      <div className="relative container mx-auto px-4">
        <SectionHeading
          title="Tentang Kami"
          intro="Yayasan resmi yang sejak 1990 mendampingi anak yatim, piatu, dan dhuafa di Rawasari, Jakarta Pusat."
        />

        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Visi & Misi */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-6">
            {visiMisi.map((item) => (
              <div key={item.label} className="glass-light rounded-3xl p-6 sm:p-7">
                <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 font-primary">{item.label}</h3>
                <p className="text-lg sm:text-xl leading-snug text-gray-800 font-primary font-medium">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Legalitas */}
          <div className="lg:col-span-5 glass-light rounded-3xl p-6 sm:p-7">
            <h3 className="text-sm sm:text-base font-semibold text-primary mb-3 font-primary">Legalitas</h3>
            <dl className="space-y-3">
              {legalitasDetails.map((item) => (
                <div key={item.title} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                  <dt className="text-sm text-gray-600">{item.title}</dt>
                  <dd className="font-semibold text-gray-800 font-primary sm:text-right">
                    {item.description}
                    {item.date && <span className="block text-sm font-normal text-gray-600">{item.date}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Struktur Organisasi: dilipat supaya halaman tidak terlalu panjang */}
        <details className="group mt-4 sm:mt-6 glass-light rounded-3xl">
          <summary className="flex items-center justify-between gap-4 min-h-[44px] px-6 sm:px-7 py-4 cursor-pointer list-none rounded-3xl font-semibold text-gray-800 font-primary [&::-webkit-details-marker]:hidden">
            <span>
              Struktur organisasi
              <span className="block text-sm font-normal text-gray-600">Pengawas, pembina, dan pengurus yayasan</span>
            </span>
            <svg className="w-5 h-5 text-primary flex-shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </summary>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 px-6 sm:px-7 pb-6 sm:pb-7 pt-2 border-t border-blue-100">
            {organizationStructure.map((section) => (
              <div key={section.group} className="pt-4">
                <h4 className="text-sm font-semibold text-primary mb-2 font-primary">{section.group}</h4>
                <ul className="space-y-2">
                  {section.people.map((person) => (
                    <li key={person.name}>
                      <p className="font-semibold text-gray-800">{person.name}</p>
                      {person.role !== section.group && (
                        <p className="text-sm text-gray-600">{person.role}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
};

export default About;
