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
    <section id="tentang" className="relative overflow-hidden py-12 sm:py-20 bg-slate-50">
      <Glow />
      <div className="relative container mx-auto px-4">
        <SectionHeading
          title="Tentang Kami"
          intro="Sejak 1990 kami mendampingi anak yatim, piatu, dan dhuafa di Rawasari, Jakarta Pusat."
        />

        {/* Visi & Misi */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {visiMisi.map((item) => (
            <div key={item.label} className="glass-light rounded-3xl p-6 sm:p-8">
              <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 sm:mb-3 font-primary">{item.label}</h3>
              <p className="text-xl sm:text-2xl leading-snug text-gray-800 font-primary font-medium">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Legalitas */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 font-primary">Legalitas</h3>
          <p className="text-gray-600 mb-4 sm:mb-6 mobile-min">Yayasan terdaftar resmi dan diakui pemerintah.</p>
          <dl className="grid md:grid-cols-3 glass-light rounded-3xl divide-y md:divide-y-0 md:divide-x divide-blue-100">
            {legalitasDetails.map((item) => (
              <div key={item.title} className="p-4 sm:p-6">
                <dt className="text-sm text-gray-600 mb-1">{item.title}</dt>
                <dd className="text-base sm:text-lg font-semibold text-gray-800 font-primary">{item.description}</dd>
                {item.date && <dd className="text-sm text-gray-600 mt-1">{item.date}</dd>}
              </div>
            ))}
          </dl>
        </div>

        {/* Struktur Organisasi */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 font-primary">Struktur Organisasi</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {organizationStructure.map((section) => (
              <div key={section.group} className="glass-light rounded-3xl p-5 sm:p-6">
                <h4 className="text-sm font-semibold text-primary mb-2 sm:mb-3 pb-2 border-b border-blue-100 font-primary">{section.group}</h4>
                <ul className="space-y-3">
                  {section.people.map((person) => (
                    <li key={person.name}>
                      <p className="text-base sm:text-lg font-semibold text-gray-800 font-primary">{person.name}</p>
                      {person.role !== section.group && (
                        <p className="text-sm text-gray-600">{person.role}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
