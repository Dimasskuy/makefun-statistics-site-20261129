// Router hash + interaksi halaman: ganti tampilan saat hash berubah, dan
// saring tabel provinsi saat pengguna mengetik di kotak cari.
import { homeView, populationView, economyView, provincesView, jobsView, pricesView } from './views.js';

const ROUTES = {
  '/': { title: 'Beranda', view: homeView },
  '/penduduk': { title: 'Penduduk', view: populationView },
  '/ekonomi': { title: 'Ekonomi', view: economyView },
  '/provinsi': { title: 'Provinsi', view: provincesView },
  '/tenaga-kerja': { title: 'Ketenagakerjaan', view: jobsView },
  '/harga': { title: 'Harga', view: pricesView },
};

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ?? ROUTES['/'];
}

function bindProvinceSearch() {
  const input = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  if (!input || !table) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    for (const row of table.tBodies[0].rows) {
      row.style.display = row.cells[0].textContent.toLowerCase().includes(q) ? '' : 'none';
    }
  });
}

function render() {
  const route = currentRoute();
  app.innerHTML = route.view();
  document.title = `${route.title} — NusaStat, Statistik Indonesia`;
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    a.setAttribute('aria-current', href === `#${location.hash.replace(/^#/, '') || '/'}` ? 'page' : 'false');
  });
  bindProvinceSearch();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
