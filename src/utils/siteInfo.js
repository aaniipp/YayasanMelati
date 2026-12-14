// Tahun berdiri yayasan (akta notaris 5 Agustus 1990)
export const FOUNDED_YEAR = 1990;

export const currentYear = () => new Date().getFullYear();

export const yearsOfService = () => currentYear() - FOUNDED_YEAR;
