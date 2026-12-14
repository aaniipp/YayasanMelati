import React from 'react';
import Glow from './Glow';
import SectionHeading from './SectionHeading';
import CopyButton from './CopyButton';
import { bankAccounts } from '../utils/siteInfo';

const CONFIRM_FORMAT = 'Nama#Jumlah#Program#Tanggal Transfer';

const Donation = () => {
  return (
    <section id="donasi" className="relative overflow-hidden py-14 sm:py-20 bg-blue-950 text-white">
      <Glow variant="dark" />
      <div className="relative container mx-auto px-4">
        <SectionHeading
          dark
          title="Donasi Sekarang"
          intro="Setiap rupiah yang Anda sumbangkan adalah investasi untuk masa depan mereka, membuka pintu harapan bagi generasi yang lebih cerah."
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Rekening */}
          <div className="lg:col-span-7">
            <h3 className="text-lg sm:text-xl font-bold mb-4 font-primary text-blue-50">Transfer ke rekening yayasan</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {bankAccounts.map((bank) => (
                <div key={bank.shortName} className="glass-dark rounded-3xl p-5 sm:p-6 flex flex-col">
                  <p className="text-sm text-blue-50">{bank.name} · kode {bank.code}</p>
                  <p className="text-2xl sm:text-3xl font-bold font-primary text-white tabular-nums mt-1">{bank.number}</p>
                  <p className="text-sm text-blue-50 mt-1 mb-4">a.n. {bank.accountName}</p>
                  <CopyButton
                    value={bank.number}
                    label="Salin nomor rekening"
                    className="mt-auto inline-flex justify-center items-center min-h-[44px] px-4 rounded-xl font-semibold text-blue-950 bg-white hover:bg-blue-50 transition-colors"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Konfirmasi */}
          <div className="lg:col-span-5">
            <h3 className="text-lg sm:text-xl font-bold mb-4 font-primary text-blue-50">Konfirmasi lewat WhatsApp</h3>
            <div className="glass-dark rounded-3xl p-5 sm:p-6">
              <p className="leading-relaxed mb-3">
                Setelah transfer, kirim pesan WhatsApp dengan format:
              </p>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <code className="font-mono text-sm sm:text-base bg-white/10 rounded-lg px-3 py-2 break-all">{CONFIRM_FORMAT}</code>
                <CopyButton
                  value={CONFIRM_FORMAT}
                  className="inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                />
              </div>
              <p className="text-blue-50 leading-relaxed mb-5">
                Kami akan mengirimkan bukti terima kasih dan laporan donasi Anda.
              </p>
              <a
                href="https://wa.me/628128018272?text=Assalamu'alaikum,%20saya%20ingin%20konfirmasi%20donasi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center w-full sm:w-auto min-h-[44px] px-6 py-3 bg-green-700 hover:bg-green-800 text-white rounded-full font-semibold transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Konfirmasi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donation;
