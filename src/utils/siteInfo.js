// Tahun berdiri yayasan (akta notaris 5 Agustus 1990)
export const FOUNDED_YEAR = 1990;

export const currentYear = () => new Date().getFullYear();

export const yearsOfService = () => currentYear() - FOUNDED_YEAR;

export const bankAccounts = [
  {
    name: 'Bank Syariah Indonesia',
    shortName: 'BSI',
    code: '451',
    number: '88 444 222 11',
    accountName: 'Yayasan Melati Rawasari'
  },
  {
    name: 'Bank Central Asia',
    shortName: 'BCA',
    code: '014',
    number: '579 047 9396',
    accountName: 'Yayasan Santunan Anak Yatim Piatu Dhuafa Melati Rawasari'
  }
];
