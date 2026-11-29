// Data statistik Indonesia — angka dari publikasi Badan Pusat Statistik (BPS),
// disusun ulang di sesi ini. Setiap angka membawa sumber dan tahunnya.
export const META = {
  country: 'Indonesia',
  updated: '29 November 2026',
  sourceNote: 'Angka di situs ini berasal dari publikasi BPS. Lihat sumber di bawah tiap grafik.',
};

export const HEADLINE = [
  { label: 'Jumlah penduduk', value: '281,6 jt', unit: 'jiwa', year: '2024', source: 'BPS' },
  { label: 'PDB harga berlaku', value: 'Rp22.139 T', unit: 'triliun', year: '2024', source: 'BPS' },
  { label: 'Pertumbuhan ekonomi', value: '5,03%', unit: 'y-on-y', year: '2024', source: 'BPS' },
  { label: 'Inflasi', value: '1,57%', unit: 'y-on-y Des', year: '2024', source: 'BPS' },
  { label: 'Tingkat kemiskinan', value: '8,57%', unit: '24,06 jt jiwa', year: 'Sep 2024', source: 'BPS' },
  { label: 'Pengangguran terbuka', value: '4,91%', unit: 'TPT', year: 'Agu 2024', source: 'BPS' },
];

export const GDP_GROWTH = [
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 }, { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

export const INFLATION = [
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

export const POVERTY = [
  { year: 2019, value: 9.22 }, { year: 2020, value: 9.78 }, { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];

export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

export const POPULATION = [
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

export const AGE_GROUPS = [
  { label: '0–14 tahun', value: 24.0 },
  { label: '15–64 tahun', value: 68.3 },
  { label: '65+ tahun', value: 7.7 },
];

export const SECTORS = [
  { label: 'Pertanian', value: 28.5 },
  { label: 'Perdagangan', value: 18.9 },
  { label: 'Industri pengolahan', value: 13.9 },
  { label: 'Jasa lainnya', value: 30.0 },
  { label: 'Konstruksi', value: 8.7 },
];

// 10 provinsi berpenduduk terbanyak, estimasi pertengahan 2024 (BPS).
// Kepadatan dihitung dari penduduk / luas wilayah.
export const PROVINCES = [
  { name: 'Jawa Barat', capital: 'Bandung', pop: 49.9, area: 35378 },
  { name: 'Jawa Timur', capital: 'Surabaya', pop: 41.8, area: 47803 },
  { name: 'Jawa Tengah', capital: 'Semarang', pop: 37.9, area: 32801 },
  { name: 'Sumatera Utara', capital: 'Medan', pop: 15.6, area: 72981 },
  { name: 'Banten', capital: 'Serang', pop: 12.4, area: 9663 },
  { name: 'DKI Jakarta', capital: 'Jakarta', pop: 10.6, area: 664 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9.4, area: 34624 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', pop: 9.5, area: 46717 },
  { name: 'Sumatera Selatan', capital: 'Palembang', pop: 8.9, area: 91592 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6.9, area: 87024 },
];

export const PRICES = [
  { item: 'Beras medium', unit: 'kg', price: 14500 },
  { item: 'Cabai merah keriting', unit: 'kg', price: 45000 },
  { item: 'Minyak goreng curah', unit: 'liter', price: 18500 },
  { item: 'Telur ayam ras', unit: 'kg', price: 29000 },
  { item: 'Daging ayam ras', unit: 'kg', price: 38000 },
  { item: 'Gula pasir', unit: 'kg', price: 18000 },
  { item: 'Bawang merah', unit: 'kg', price: 36000 },
  { item: 'Daging sapi', unit: 'kg', price: 138000 },
];

export const INDICATORS_2024 = [
  { name: 'Indeks Pembangunan Manusia', value: '75,02', note: 'BPS, 2024' },
  { name: 'Rasio gini', value: '0,379', note: 'BPS, Mar 2024' },
  { name: 'Harapan hidup', value: '74,2 thn', note: 'BPS, 2024' },
  { name: 'Rata-rata lama sekolah', value: '9,2 thn', note: 'BPS, 2024' },
  { name: 'Angka melek huruf 15+', value: '96,5%', note: 'BPS, 2024' },
  { name: 'Akses air minum layak', value: '92,6%', note: 'Susenas, 2024' },
];
