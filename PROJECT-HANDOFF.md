# PROJECT HANDOFF — BUKAN BOT (Free Resource)

Dokumen ringkasan lengkap proyek **BUKAN BOT — Free Resource** (`c:\Zulnan Fahrizan\WEBSITE\bukanbot`) sampai tahap terakhir yang sudah selesai dikerjakan dan diverifikasi. Cocok dibaca langsung oleh AI Agent di akun Antigravity baru agar langsung nyambung tanpa kehilangan konteks.

---

## 1. Identitas & Prinsip Proyek
- **Nama Brand:** `BUKAN BOT.` — Free Resource (`Bukan Sekadar Pakai AI. — Eksperimen. Bangun. Buktikan.`)
- **Kreator:** Zfahrizan (`@zfahrizan.id`)
- **Tautan Resmi (`BRAND_LINKS` di `index.html`):**
  - TikTok: `https://www.tiktok.com/@zfahrizan.id`
  - Instagram: `https://www.instagram.com/zfahrizan.id`
  - Threads: `https://www.threads.net/@zfahrizan.id`
  - WhatsApp: `https://api.whatsapp.com/send/?phone=62895626270070&text&type=phone_number&app_absent=0`
  - Komunitas WhatsApp: `https://chat.whatsapp.com/CWUbvLJFkTrIovqNHxypI2?s=cl&p=a&iam=2` *(aktif di banner Beranda + footer `// tautan`, warna hijau WhatsApp)*
- **Aturan Wajib (Jangan Dilanggar):**
  1. **Arsitektur Modular:** Jaga `index.html` tetap bersih & ringan untuk *vibecoding*. Jangan campur dataset raksasa ke dalam `index.html`; seluruh katalog berada di `./data/*.js` dan aplikasi/paket berat berada di `./assets/`.
  2. **Zero External Branding:** Bersih dari branding pihak luar (jangan ada nama/handle/watermark kreator referensi lain di teks, kode, maupun paket `.zip`). Pertahankan atribusi lisensi MIT pada kode Motion Prompt (`// Motion Prompt #ID · MIT License`).
  3. **Aman di Sandboxed Iframe & Lokal:** Lindungi akses `localStorage` dengan `try/catch` pada setiap template HTML.

---

## 2. Struktur Folder & Inventaris Aset Saat Ini

```text
c:\Zulnan Fahrizan\WEBSITE\bukanbot\
├── index.html                           # UI shell utama (max-w-7xl, 6 menu, Studio Kustom, UI/UX Pro Max motion, Support Popup)
├── creator-photo.jpg                    # Foto profil kreator (blended tanpa kartu menyatu ke #121212)
├── api/
│   └── stats.js                         # Vercel serverless endpoint (Upstash Redis: kunjungan, dilihat, disalin, diunduh — global, per kategori & per item)
├── data/
│   ├── prompts.js       (1.19 MB)       # 648 Prompt (5 Website/AI Agent + 643 Prompt Video AI 6 kategori) + gambaran hasil preview
│   ├── codes.js         (235 KB)        # 79 Source Code, AI Agent & Template WebApp (7 Flagship + 42 Template LMS Asli + 30 Template UMKM)
│   ├── video-styles.js  (296 KB)        # 17 Gaya Video Editing (MP4 asli + SKILL.md, Visual Spec, SFX QC, Cara Pakai)
│   ├── skills.js        (59 KB)         # 112 Repo GitHub Open-Source + 6 Bundle 1-Command + 7 Skill Lokal WebApp Builder
│   └── presets.js       (43 KB)         # 34 Preset Pembuat PRD & TASKS.md
├── assets/
│   ├── apps/
│   │   ├── remotion-studio/             # Aplikasi live Motion Studio 135 (135 effect, 14 kategori, 61 paket, 7 workflow, render MP4/WebM & .tsx)
│   │   ├── virtual-office-3d/           # Aplikasi live Kantor Virtual 3D WebGL (Three.js r147 + OrbitControls offline, 3 lantai, 3 tema, 18 agen, 10 skill)
│   │   ├── motion-prompt/               # Aplikasi live Motion Prompt Gallery (lengkap 264 efek, 11 pack, Canvas 2D, MIT License)
│   │   └── lms-templates/               # 42 aplikasi live asli dari LMS WebApp Builder (GAS/Blogger, Firebase, Supabase, Tema Blogger XML)
│   ├── downloads/
│   │   ├── remotion-motion-studio-complete.zip    (55.7 KB)   # 1 paket lokal Motion Studio 135 + SKILL.md
│   │   ├── creative-studio-virtual-office-kit.zip (205.1 KB)  # 1 paket lokal Kantor 3D offline + 18 agen (.md) + 10 SKILL.md
│   │   ├── motion-prompt-gallery-complete.zip     (2.91 MB)   # 1 paket lokal Motion Prompt 264 efek + API + CLI skill + MIT LICENSE
│   │   ├── social-media-agent-team.zip            (116.3 KB)  # 1 paket Tim 6 AI Agent Sosmed + 28 SKILL.md + team.md
│   │   ├── semua-17-skill-editing-video.zip       (161.0 KB)  # Bundel lengkap 17 paket SKILL.md gaya video editing
│   │   └── lms-lms-01-*.zip ... lms-lms-42-*.zip  (42 ZIP)    # 42 bundel lengkap Frontend HTML + Backend Code.gs / schema.sql / Firebase Rules / XML
│   ├── thumbs/
│   │   ├── motion-studio-135.png                  (186 KB)    # Thumbnail HD kartu code-01 (agar grid 60fps tanpa beban CPU)
│   │   ├── virtual-office-3d.png                  (388 KB)    # Thumbnail HD kartu code-04
│   │   └── motion-prompt-264.svg                  (7.3 KB)    # Thumbnail HD kartu code-03
│   └── videos/
│       └── 01-video-powerwords-proof.mp4 ... 17-video-monochrome-editorial-explainer.mp4 (17 MP4 referensi 9:16 asli)
├── README.md                            # Dokumentasi jalankan lokal & deploy Vercel + Upstash Redis
└── PROJECT-HANDOFF.md                   # File handoff ini
```

> **Status Siap Deploy:** Kedua arsip mentah besar lama sudah dihapus (`-107 MB`), total folder proyek kini **±111 MB** (file terbesar hanya **23.98 MB**, aman dari batas 100 MB GitHub), serta sudah dilengkapi `.gitignore`, `vercel.json`, `package.json`, dan `.env.example`.

---

## 3. Ringkasan Semua Fitur yang Sudah Selesai & Terverifikasi

### A. Beranda (`#home`) & UI/UX Pro Max Motion
- **Hero:** Headline tajam, foto profil kreator menyatu halus ke latar `#121212` tanpa bingkai kartu + ambient breathing lime rim-glow, dan bar live statistik (`kunjungan · dilihat · disalin · diunduh`).
- **Banner Komunitas WhatsApp:** Aktif di atas MVP (`Gabung Komunitas WhatsApp`, hijau WhatsApp, status `BUKA`, langsung ke `https://chat.whatsapp.com/CWUbvLJFkTrIovqNHxypI2?s=cl&p=a&iam=2`) + tercantum di footer `// tautan`.
- **3 Kartu Produk MVP Unggulan** (layout 2 kolom besar + 3 tile aksi: Jalankan Web / Paket `.zip` / Studio Kustom + badge statistik terpisah `dilihat` & `diunduh`):
  1. Motion Studio 135 (Render MP4 9:16 langsung di browser)
  2. Kantor Virtual 3D AI Studio (18 Agen & 10 Skill offline)
  3. Motion Prompt 264 Efek (MIT Canvas 2D + CLI Skill)
- **5 Kartu KPI Kategori** dengan animated count-up + counter terpisah per kategori.
- **Animasi UI/UX Pro Max:** Top scroll progress bar neon lime, ambient dot-grid parallax (`--bg-shift`), hero portrait depth parallax, sticky header reaktif (`.is-scrolled`), cursor spotlight glow (`.pro-card`), CTA shimmer, modal spring, floating scroll-to-top (kanan bawah), dan floating pill **`● LIVE` / `● LOKAL`** permanen (kiri bawah).

### B. Menu Prompt (`#prompts`) — 648 Prompt
- 5 prompt Website/AI Agent + 643 prompt Video AI (Studio & Talking Head, Motion Logo, UGC Realistic, Iklan, Visual Hook, Editing Style).
- Setiap kartu punya preview kasar hasil (`Gambaran Hasil`), form isi variabel dinamis, pencarian tanpa hilang fokus, filter populer, dan badge terpisah `dilihat` & `disalin`.

### C. Menu Source Code & AI Agent (`#kode`) — 79 Paket
- **Layout 2 kolom lebar (`max-w-7xl`)** dengan preview besar & jernih `aspect-[16/10]` (~`567×354px`, skala `70%`), pill `GRATIS` + `BISA DIKUSTOM`, floating filter bar dengan angka jumlah kategori, serta **Studio Kustom** (ubah nama brand, warna aksen, tema desain asli/terang/gelap, font, radius kartu, toggle Laptop vs HP 375px).
- **Paket Unggulan (`code-01` s/d `code-07` — tidak tersentuh):**
  - `code-01`: **Motion Studio 135 & Remotion Composer** — lengkap 135 effect (14 kategori), 61 paket, 7 workflow (Faceless, Talking Head, Campur, Effect, Paket, Racik Sendiri, Cara Pakai), Brand/Footage/Chroma Key, render MP4/WebM langsung di browser + ekspor `.tsx` Remotion + `.zip`.
  - `code-02`: **Portal Digital Kas & Iuran Warga RT/RW** — live app dengan switcher peran & proteksi `localStorage`.
  - `code-03`: **Motion Prompt Gallery 264 Efek** — lengkap `#001–#264` across 11 pack Canvas 2D MIT + Multi-Pick Tray + `.zip`.
  - `code-04`: **Kantor Virtual 3D AI Studio** — Three.js WebGL offline 3 lantai (Studio Konten, Engineering, Meeting U-Table, Perpustakaan, Mushola, Mezzanine, Game Room, Executive Offices, Rooftop Kolam Renang & Balkon Kopi), 3 tema (`Griya Langit`, `Menara Senja`, `Greenhouse`), 18 avatar agen animasi + 10 `SKILL.md` + 1 paket `.zip`.
  - `code-05`: **Absensi Siswa & Verifikasi Lokasi GPS** — gaya espresso glassmorphism.
  - `code-06`: **AI Agent Sosial Media (6 Agen + 28 SKILL.md)** — customizer `team.md` + `.zip`.
  - `code-07`: **AI Agent CS & FAQ Builder Lokal**.
- **42 Template WebApp Asli LMS (`lms-01` s/d `lms-42`):** Diambil langsung dari folder Google Drive asli masing-masing template (`LMS`, `Absen QR`, `Absen Selfie`, `Aset Digital`, `Adm Guru dan Wali`, `CBT Form`, `POS Kasir Barcode`, `Portofolio Digital`, `Absen Wajah`, `Simple Kelulusan Online`, `Kalender Akademik`, `Absen QR WA Auto`, `PPDB WA Gateway`, `Surat Masuk Keluar`, `Buku Tamu WA Auto`, `PERPUS QR CODE`, `ASET QR UPLOAD`, `ABSEN CEKLIST PRO`, `e-Voting`, `TWIBBON`, `ADM GURU AI`, `Generator Soal`, `Firebase Absen QR`, `BUKU INDUK`, `ABSEN COMBO WA`, `EVOTE OSIS QR CODE`, `RPM Generator`, `Generator LKPD`, `Generator Surat`, `LMS Pembelajaran`, `E Sarpras KIB A-F`, `E Perpus eBook QR`, `Portofolio Pribadi CMS`, `Tema Blogger 1 App`, `ADM Guru Clay`, `CBT Soal Gambar`, `Manajemen Ujian`, `LJK Scanner`, `Adm Guru + Guru Wali`, `Generator Soal Gform`, `Simulasi TKA`, `CBT Form Supabase`). Masing-masing punya live HTML di `assets/apps/lms-templates/` dan bundel `.zip` lengkap (Frontend + Backend `Code.gs` / `schema.sql` / Firebase / XML) di `assets/downloads/`, bersih dari branding luar & lolos `node --check` (0 error).
- **30 Template Non-LMS UMKM (`code-32` s/d `code-61`):** Tetap utuh tidak disentuh.

### D. Menu Gaya Video (`#video`) — 17 Gaya Video Editing
- Pemutar `<video>` MP4 9:16 asli per kartu (play/pause + mute/unmute), modal 4 tab dokumentasi (`SKILL.md`, `Visual & Motion Spec`, `Render & SFX QC`, `Cara Pakai`), unduh `.zip` satuan (JSZip) maupun semua 17 paket sekaligus.

### E. Menu Skill (`#skill`) — 123 Skill (4 Flagship + 7 Lokal + 112 GitHub)
- Grid 3 kolom bergaya katalog modern: avatar pemilik repo asli dari GitHub (`https://github.com/<owner>.png?size=96`) + link `github.com/<owner>/<repo>`, atau foto kreator untuk skill `bukanbot/*`, kotak salin perintah terintegrasi, tombol pil `Unduh skill (.zip/.md)`, badge terpisah `diunduh` & `disalin`, plus 6 paket bundle 1-command install.

### F. Menu Pembuat PRD (`#prd`) — 34 Preset + Blueprint Arsitektur & Desain
- Wizard 7 tahap lengkap dengan 6 tipe output (`website`, `app`, `saas`, `ai-agent`, `reels`, `deck`), 5 pola arsitektur (`modular-static`, `single-html`, `react-vite`, `apps-script`, `ai-agent-kit`), dan 5 model penyimpanan (`localstorage`, `upstash-redis`, `supabase`, `google-sheets`, `none`).
- Tahap 5 mendukung 4 gaya visual (auto-isi palet HEX & arah layout), kontrol layout & radius kartu, serta **upload hingga 4 gambar referensi desain** (otomatis ekstrak palet HEX via canvas).
- Dilengkapi kartu **Pratinjau Arsitektur & Token Desain** (`#prdBlueprintCard`) secara live dan generator dinamis `PRD.md` (termasuk struktur folder target, design tokens, acceptance criteria) + `TASKS.md` (`T0–T5` yang sinkron penuh dengan arsitektur & fitur permintaan pengguna).

### G. Popup Support Ramah & Live Analytics Terpisah
- **Popup Support (`#followGateModal`):** Muncul pada **setiap aksi Salin maupun Unduh** di seluruh kategori/produk dengan kata-kata sopan tanpa memaksa — tombol lanjut (`Lanjut Unduh Sekarang ↓` / `Tutup & Lanjut Eksplor ✓`) selalu langsung aktif.
- **Live Analytics Terpisah (`api/stats.js` + `index.html`):**
  - Memisahkan secara penuh `kunjungan`, `dilihat` (biru langit), `disalin` (lime), dan `diunduh` (emerald) secara global, per kategori, dan per produk.
  - Otomatis berjalan dalam mode **`● LOKAL`** (`localStorage`) di `127.0.0.1:8080` dan berubah menjadi **`● LIVE`** (Upstash Redis global) setelah deploy ke Vercel.

---

## 4. Langkah Deploy ke GitHub + Vercel + Upstash Redis
1. **Push ke GitHub:** Repository lokal sudah diinisialisasi & dicommit bersih di branch `main`. Tinggal buat repo baru di GitHub lalu jalankan:
   ```bash
   git remote add origin https://github.com/<USERNAME>/<NAMA_REPO>.git
   git push -u origin main
   ```
2. **Import ke Vercel + Upstash Redis:**
   - Buka `vercel.com/new` → Import repo GitHub → Framework Preset `Other` (Build Command & Output Directory kosong) → **Deploy**.
   - Buat database Redis gratis di **Upstash** (atau Vercel Marketplace → Upstash Redis).
   - Isi 2 Environment Variable di Vercel: `UPSTASH_REDIS_REST_URL` dan `UPSTASH_REDIS_REST_TOKEN`, lalu **Redeploy** agar live stats menjadi `● LIVE` untuk semua pengunjung.
3. **Jalankan Preview Lokal Kapan Saja:**
   ```bash
   cd "c:\Zulnan Fahrizan\WEBSITE\bukanbot"
   python -m http.server 8080 --bind 127.0.0.1
   ```
   Lalu buka `http://127.0.0.1:8080`.
