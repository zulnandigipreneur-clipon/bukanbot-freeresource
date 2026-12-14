# Motion Prompt Gallery — Paket Lengkap (264 Efek & 11 Pack)

Paket lengkap library **Motion Prompt** (MIT License, © Shohei Ohtaki) berisi **264 efek animasi, transisi kamera, komponen UI, efek web/landing page, photo look, art style, dan diagram** dengan preview Canvas 2D live, spesifikasi matematis, prompt siap salin, serta kode Canvas 2D tanpa dependency.

## Isi Paket
- `index.html` — Aplikasi Galeri Motion Prompt lengkap (filter pack, kategori, search, Pause/Play, Light/Dark, Pick Tray, & Detail Modal)
- `assets/` — Engine runtime (`runtime.js`, `catalog.js`, `site.js`, `site.css`)
- `packs/` — Seluruh 11 pack renderer Canvas 2D
- `api/v1/` — Katalog lengkap (`catalog.json`), spesifikasi + kode per elemen (`en/e/*.txt`), dan shared helper (`kit/*.js`)
- `skills/motion-prompt/` — Skill AI Agent (`SKILL.md` + CLI `motion-prompt.mjs`) siap dipasang ke Claude Code / Cursor / Antigravity
- `LICENSE` — MIT License resmi

## Cara Menjalankan di Lokal
Karena fitur "View Code" menggunakan `fetch()` ke `api/v1/`, jalankan lewat server lokal sederhana agar semua tombol jalan 100%:

```bash
# Pakai Python
python -m http.server 8090

# Atau pakai Node.js
npx serve .
```

Lalu buka `http://localhost:8090` di browser!

## Lisensi
Didistribusikan di bawah lisensi **MIT** (lihat file `LICENSE`). Pertahankan header atribusi MIT saat memakai kode Canvas 2D di proyekmu.
