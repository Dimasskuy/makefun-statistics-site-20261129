// Pembangun grafik SVG murni — tanpa pustaka. Setiap fungsi menerima data dan
// mengembalikan string SVG yang siap disisipkan ke halaman.
const TEAL = '#0b5e57';
const AMBER = '#e8a33d';
const INK = '#17302e';
const GRID = '#dfe7e4';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export function barChart({ data, width = 640, height = 300, unit = '', color = TEAL, horizontal = false }) {
  const max = Math.max(...data.map((d) => d.value));
  const padL = 44, padB = 26, padT = 24, padR = 10;
  const iw = width - padL - padR, ih = height - padT - padB;
  let bars = '';
  const bw = iw / data.length;
  data.forEach((d, i) => {
    const bh = (d.value / max) * ih;
    const x = padL + i * bw + bw * 0.15;
    const y = padT + ih - bh;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.7).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`;
    bars += `<text x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${(padT + ih - bh - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="${INK}">${d.value}</text>`;
    bars += `<text x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5a6b68">${esc(d.label)}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + ih * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#5a6b68">${(max * f).toFixed(0)}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang">${grid}${bars}</svg>`;
}

export function lineChart({ data, width = 640, height = 300, unit = '%', color = TEAL, zeroLine = true }) {
  const vals = data.map((d) => d.value);
  const min = Math.min(0, ...vals), max = Math.max(...vals);
  const padL = 46, padB = 26, padT = 26, padR = 14;
  const iw = width - padL - padR, ih = height - padT - padB;
  const X = (i) => padL + (i / (data.length - 1)) * iw;
  const Y = (v) => padT + (1 - (v - min) / (max - min)) * ih;
  let grid = '';
  for (let f = 0; f <= 4; f++) {
    const v = min + ((max - min) * f) / 4;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#5a6b68">${v.toFixed(1)}${unit}</text>`;
  }
  if (zeroLine && min < 0) {
    grid += `<line x1="${padL}" y1="${Y(0)}" x2="${width - padR}" y2="${Y(0)}" stroke="#9db3ae" stroke-dasharray="4 3"/>`;
  }
  const pts = data.map((d, i) => `${X(i).toFixed(1)},${Y(d.value).toFixed(1)}`).join(' ');
  const dots = data.map((d, i) => {
    const anchor = i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle';
    const tx = i === 0 ? X(i) + 6 : i === data.length - 1 ? X(i) - 6 : X(i);
    return `<circle cx="${X(i).toFixed(1)}" cy="${Y(d.value).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2"/>` +
    `<text x="${tx.toFixed(1)}" y="${(Y(d.value) - 9).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="${INK}">${d.value.toLocaleString('id-ID')}</text>` +
    `<text x="${X(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a6b68">${d.year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik garis"><polygon points="${padL},${Y(min)} ${pts} ${X(data.length - 1)},${Y(min)}" fill="${color}" opacity="0.08"/>${grid}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

const DONUT_COLORS = ['#0b5e57', '#e8a33d', '#3d8f86', '#c96f2e', '#7fb5ad'];
export function donutChart({ data, size = 260 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
  let a0 = -Math.PI / 2;
  let slices = '';
  data.forEach((d, i) => {
    const a1 = a0 + (d.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${DONUT_COLORS[i % DONUT_COLORS.length]}"/>`;
    a0 = a1;
  });
  const legend = data.map((d, i) =>
    `<li><span class="sw" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span>${esc(d.label)} — <b>${d.value.toLocaleString('id-ID')}%</b></li>`
  ).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat">${slices}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="${INK}">100%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5a6b68">pekerja</text></svg><ul class="legend">${legend}</ul></div>`;
}
