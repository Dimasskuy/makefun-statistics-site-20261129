// Tampilan tiap halaman situs — satu fungsi per rute, semua angka dari data.js.
import * as D from './data.js';
import { barChart, lineChart, donutChart } from './charts.js';

const num = (v) => v.toLocaleString('id-ID');
const src = (t) => `<p class="src">Sumber: ${t}</p>`;

const SHORT_PROV = {
  'Jawa Barat': 'J. Barat', 'Jawa Timur': 'J. Timur', 'Jawa Tengah': 'J. Tengah',
  'Sumatera Utara': 'Sum. Utara', 'Banten': 'Banten', 'DKI Jakarta': 'DKI Jakarta',
  'Lampung': 'Lampung', 'Sulawesi Selatan': 'Sulsel',
  'Sumatera Selatan': 'Sum. Selatan', 'Riau': 'Riau',
};
const shortProv = (n) => SHORT_PROV[n] ?? n;

function statCards(list) {
  return `<div class="cards">${list.map((c) =>
    `<div class="card"><div class="card-label">${c.label}</div><div class="card-value">${c.value}</div><div class="card-meta">${c.unit} · ${c.year} · ${c.source}</div></div>`
  ).join('')}</div>`;
}

function provinceRows(list) {
  return list.map((p) => {
    const dens = Math.round((p.pop * 1e6) / p.area);
    return `<tr><td>${p.name}</td><td>${p.capital}</td><td class="r">${num(p.pop)} jt</td><td class="r">${num(p.area)} km²</td><td class="r">${num(dens)}/km²</td></tr>`;
  }).join('');
}

export function homeView() {
  return `
  <section class="hero">
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Statistik resmi Indonesia — penduduk, ekonomi, provinsi, harga — dalam satu tempat. Semua angka bersumber dari publikasi BPS dan diperbarui ${D.META.updated}.</p>
  </section>
  ${statCards(D.HEADLINE)}
  <section class="panel">
    <h2>Pertumbuhan ekonomi, 2019–2024</h2>
    ${lineChart({ data: D.GDP_GROWTH, color: '#0b5e57' })}
    ${src('BPS, Berita Resmi Statistik Feb 2025 — PDB tumbuh 5,03% pada 2024 setelah kontraksi 2020.')}
  </section>
  <section class="panel">
    <h2>Penduduk 10 provinsi terbesar</h2>
    ${barChart({ data: D.PROVINCES.map((p) => ({ label: shortProv(p.name), value: p.pop })), unit: ' jt' })}
    ${src('BPS, estimasi penduduk pertengahan 2024. Jawa Barat tetap yang terbanyak: 49,9 juta jiwa.')}
  </section>
  <section class="panel">
    <h2>Indikator lain 2024</h2>
    <ul class="indicators">${D.INDICATORS_2024.map((x) => `<li><b>${x.value}</b> — ${x.name} <span>${x.note}</span></li>`).join('')}</ul>
  </section>`;
}

export function populationView() {
  return `
  <section class="hero"><h1>Penduduk</h1><p class="lede">281,6 juta jiwa pada 2024. Dua dari tiga penduduk Indonesia berada di usia produktif.</p></section>
  ${statCards([
    { label: 'Jumlah penduduk', value: '281,6 jt', unit: 'jiwa', year: '2024', source: 'BPS' },
    { label: 'Usia produktif 15–64', value: '68,3%', unit: 'dari penduduk', year: '2024', source: 'BPS' },
    { label: 'Penduduk lansia 65+', value: '7,7%', unit: 'dari penduduk', year: '2024', source: 'BPS' },
  ])}
  <section class="panel"><h2>Jumlah penduduk, 2019–2024 (juta jiwa)</h2>
    ${lineChart({ data: D.POPULATION, unit: '', color: '#0b5e57', zeroLine: false })}
    ${src('BPS, proyeksi penduduk 2019–2024.')}
  </section>
  <section class="panel"><h2>Struktur umur 2024</h2>
    ${donutChart({ data: D.AGE_GROUPS })}
    ${src('BPS, 2024. Bonus demografi: rasio ketergantungan terus turun.')}
  </section>
  <section class="panel"><h2>Provinsi berpenduduk terbanyak</h2>
    <label class="filter">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa" aria-label="Cari provinsi"></label>
    <table id="prov-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="r">Penduduk</th><th class="r">Luas</th><th class="r">Kepadatan</th></tr></thead>
    <tbody>${provinceRows(D.PROVINCES)}</tbody></table>
    ${src('BPS, estimasi pertengahan 2024. Kepadatan dihitung dari angka di tabel ini.')}
  </section>`;
}

export function economyView() {
  return `
  <section class="hero"><h1>Ekonomi</h1><p class="lede">PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%. Inflasi terkendali di 1,57%.</p></section>
  ${statCards([
    { label: 'PDB harga berlaku', value: 'Rp22.139 T', unit: 'triliun', year: '2024', source: 'BPS' },
    { label: 'Pertumbuhan ekonomi', value: '5,03%', unit: 'y-on-y', year: '2024', source: 'BPS' },
    { label: 'Inflasi', value: '1,57%', unit: 'y-on-y Des', year: '2024', source: 'BPS' },
  ])}
  <section class="panel"><h2>Pertumbuhan ekonomi, 2019–2024 (%)</h2>
    ${lineChart({ data: D.GDP_GROWTH, color: '#0b5e57' })}
    ${src('BPS. Kontraksi 2020 (−2,07%) adalah dampak pandemi; sejak 2022 pertumbuhan kembali di atas 5%.')}
  </section>
  <section class="panel"><h2>Inflasi, 2019–2024 (%)</h2>
    ${lineChart({ data: D.INFLATION, color: '#c96f2e' })}
    ${src('BPS, inflasi Desember y-on-y. Lonjakan 2022 (5,51%) mengikuti penyesuaian harga BBM.')}
  </section>
  <section class="panel"><h2>Kemiskinan, 2019–2024 (%)</h2>
    ${lineChart({ data: D.POVERTY, color: '#3d8f86' })}
    ${src('BPS, September tiap tahun. September 2024: 8,57% atau 24,06 juta jiwa — terendah sepanjang sejarah pencatatan.')}
  </section>
  <section class="panel"><h2>Pengangguran terbuka, 2019–2024 (%)</h2>
    ${lineChart({ data: D.UNEMPLOYMENT, color: '#0b5e57' })}
    ${src('BPS Sakernas Agustus. Agustus 2024: 4,91%, turun dari 7,07% pada puncak pandemi 2020.')}
  </section>`;
}

export function provincesView() {
  return `
  <section class="hero"><h1>Provinsi</h1><p class="lede">38 provinsi, dari Aceh sampai Papua Pegunungan. Di bawah ini 10 provinsi berpenduduk terbanyak beserta ibu kota dan kepadatannya.</p></section>
  <section class="panel"><h2>Penduduk per provinsi (juta jiwa)</h2>
    ${barChart({ data: [...D.PROVINCES].sort((a, b) => b.pop - a.pop).map((p) => ({ label: shortProv(p.name), value: p.pop })), unit: ' jt' })}
    ${src('BPS, estimasi pertengahan 2024.')}
  </section>
  <section class="panel"><h2>Tabel provinsi</h2>
    <label class="filter">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa" aria-label="Cari provinsi"></label>
    <table id="prov-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="r">Penduduk</th><th class="r">Luas</th><th class="r">Kepadatan</th></tr></thead>
    <tbody>${provinceRows(D.PROVINCES)}</tbody></table>
    ${src('BPS, estimasi pertengahan 2024. DKI Jakarta terpadat: sekitar 15.964 jiwa/km².')}
  </section>`;
}

export function jobsView() {
  return `
  <section class="hero"><h1>Ketenagakerjaan</h1><p class="lede">4,91% penduduk angkatan kerja menganggur pada Agustus 2024. Pertanian masih menyerap pekerja terbanyak.</p></section>
  ${statCards([
    { label: 'Pengangguran terbuka', value: '4,91%', unit: 'TPT', year: 'Agu 2024', source: 'BPS' },
    { label: 'Pekerja di pertanian', value: '28,5%', unit: 'dari pekerja', year: 'Agu 2024', source: 'BPS' },
    { label: 'Pekerja informal', value: '59,2%', unit: 'dari pekerja', year: 'Agu 2024', source: 'BPS' },
  ])}
  <section class="panel"><h2>Pekerja menurut lapangan usaha, Agu 2024</h2>
    ${donutChart({ data: D.SECTORS })}
    ${src('BPS Sakernas Agustus 2024, dibulatkan.')}
  </section>
  <section class="panel"><h2>Pengangguran terbuka, 2019–2024 (%)</h2>
    ${lineChart({ data: D.UNEMPLOYMENT, color: '#0b5e57' })}
    ${src('BPS Sakernas Agustus tiap tahun.')}
  </section>`;
}

export function pricesView() {
  return `
  <section class="hero"><h1>Harga</h1><p class="lede">Inflasi 2024 sebesar 1,57% — terendah dalam enam tahun terakhir. Berikut harga rata-rata nasional sejumlah bahan pokok.</p></section>
  ${statCards([
    { label: 'Inflasi', value: '1,57%', unit: 'y-on-y Des', year: '2024', source: 'BPS' },
    { label: 'Inflasi tertinggi 6 thn', value: '5,51%', unit: 'tahun 2022', year: '2022', source: 'BPS' },
    { label: 'Beras medium', value: 'Rp14.500', unit: 'per kg', year: '2024', source: 'BPS' },
  ])}
  <section class="panel"><h2>Inflasi, 2019–2024 (%)</h2>
    ${lineChart({ data: D.INFLATION, color: '#c96f2e' })}
    ${src('BPS, inflasi Desember y-on-y.')}
  </section>
  <section class="panel"><h2>Harga bahan pokok, rata-rata nasional 2024</h2>
    <table><thead><tr><th>Komoditas</th><th class="r">Harga</th><th class="r">Satuan</th></tr></thead>
    <tbody>${D.PRICES.map((p) => `<tr><td>${p.item}</td><td class="r">Rp${num(p.price)}</td><td class="r">per ${p.unit}</td></tr>`).join('')}</tbody></table>
    ${src('BPS / PIHPS, rata-rata 2024, dibulatkan ke Rp500 terdekat.')}
  </section>`;
}
