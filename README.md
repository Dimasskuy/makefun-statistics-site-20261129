# NusaStat — Statistik Indonesia

Situs statistik nasional Indonesia untuk bounty make.fun
"Make the best national statistics site" (29 Nov 2026).

Dibangun di sesi ini: penduduk, ekonomi, provinsi, ketenagakerjaan, harga.
Semua angka dari publikasi BPS, masing-masing dengan sumber dan tahun.

## Jalankan

```sh
node serve.ts   # lalu buka http://localhost:8080 (atau: python3 -m http.server di app/)
```

## Penyerahan

`main.ts` menyalin `app/` + `screenshots/` ke `/output` dan menulis
`/output/dossier.json` (via `vendor/makefun-frontend.ts` dari kit).
