# NusaStat — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dimasskuy/makefun-statistics-site-20261129/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dimasskuy/makefun-statistics-site-20261129/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia untuk bounty make.fun
"[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)" (29 Nov 2026).

Dibangun di sesi ini: penduduk, ekonomi, provinsi, ketenagakerjaan, harga.
Semua angka dari publikasi BPS, masing-masing dengan sumber dan tahun.

## Jalankan

```sh
cd app && python3 -m http.server 8080   # lalu buka http://localhost:8080
```

## Penyerahan

`main.ts` menyalin `app/` + `screenshots/` ke `/output` dan menulis
`/output/dossier.json` (via `vendor/makefun-frontend.ts` dari kit).
