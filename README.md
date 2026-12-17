# BUKAN BOT — Free Resource (Modular Pack)

Pusat resource gratis **BUKAN BOT** dengan arsitektur modular agar super ringan di browser, nyaman untuk *vibecoding*, dan siap deploy langsung ke **GitHub + Vercel + Upstash Redis**.

## Ringkasan Konten
- **648 Prompt** (Website, AI Agent & 643 Prompt Video AI dengan pratinjau gambaran hasil)
- **79 Source Code, AI Agent & Template WebApp** (3 Produk MVP Unggulan: *Motion Studio 135*, *Kantor Virtual 3D AI Studio*, *Motion Prompt 264 Efek* + 4 paket lokal lainnya + 42 Template WebApp asli Frontend & Backend + 30 Template UMKM)
- **17 Gaya Video Editing** (MP4 9:16 asli + dokumentasi `SKILL.md` & bundel `.zip`)
- **123 Skill** (4 flagship `bukanbot/*`, 7 skill lokal WebApp Builder, 112 repo GitHub open-source + 6 bundle 1-command)
- **34 Preset Pembuat PRD & `TASKS.md`** (wizard 7 tahap, pilihan pola arsitektur & model penyimpanan, pratinjau blueprint live, upload hingga 4 gambar referensi desain)
- **Komunitas WhatsApp:** `https://chat.whatsapp.com/CWUbvLJFkTrIovqNHxypI2?s=cl&p=a&iam=2`

## Struktur Folder
```text
bukanbot/
├── index.html                 # UI shell, 6 menu, Studio Kustom, Popup Support & UI/UX Pro Max motion
├── api/
│   └── stats.js               # Vercel Serverless API (Upstash Redis: kunjungan, dilihat, disalin, diunduh)
├── data/
│   ├── prompts.js             # 648 Prompt
│   ├── codes.js               # 79 Source Code, AI Agent & Template WebApp
│   ├── video-styles.js        # 17 Gaya Video Editing
│   ├── skills.js              # 123 Skill + 6 Bundle 1-Command
│   └── presets.js             # 34 Preset Pembuat PRD & TASKS.md
├── assets/
│   ├── apps/                  # Aplikasi live (remotion-studio, virtual-office-3d, motion-prompt, 42 lms-templates)
│   ├── downloads/             # Paket .zip siap unduh (flagship + 42 LMS Frontend/Backend + 17 Video Skill)
│   ├── thumbs/                # Thumbnail HD kartu flagship
│   └── videos/                # 17 video referensi 9:16 MP4
├── creator-photo.jpg          # Foto profil kreator
├── vercel.json                # Header cache & keamanan (X-Frame-Options: SAMEORIGIN untuk live preview)
├── package.json               # Konfigurasi ESM ("type": "module") untuk Vercel Serverless API
├── .env.example               # Template Environment Variables Upstash Redis
├── .gitignore                 # Abaikan file lokal, .env, .vercel, & arsip sementara
└── PROJECT-HANDOFF.md         # Dokumentasi handoff arsitektur lengkap
```

## Cara Menjalankan Lokal
```bash
python -m http.server 8080 --bind 127.0.0.1
```
Atau dengan Node.js:
```bash
npm run dev
```
Lalu buka `http://127.0.0.1:8080` di browser. Di lokal tanpa Upstash, counter otomatis berjalan dalam mode **`● LOKAL`** (`localStorage`).

## Langkah Deploy ke GitHub + Vercel + Upstash Redis

### 1. Push ke GitHub
1. Buat repository baru di GitHub (misalnya `bukanbot-free-resource`), **jangan** centang *Add README* / *.gitignore* agar tidak konflik.
2. Sambungkan folder proyek ini lalu push branch `main`:
   ```bash
   git remote add origin https://github.com/<USERNAME_GITHUB_KAMU>/<NAMA_REPO>.git
   git push -u origin main
   ```

### 2. Import & Deploy ke Vercel
1. Buka [vercel.com/new](https://vercel.com/new) → login dengan GitHub → pilih repository `bukanbot-free-resource`.
2. Pengaturan build biarkan default (**Framework Preset: `Other`**, **Build Command: kosong**, **Output Directory: kosong** / root).
3. Klik **Deploy** — situs langsung live dalam ±1 menit.

### 3. Aktifkan Live Statistik (`● LIVE`) dengan Upstash Redis
1. Buat database Redis gratis di **Upstash** (`https://upstash.com` → Create Database → salin `UPSTASH_REDIS_REST_URL` dan `UPSTASH_REDIS_REST_TOKEN`), atau tambahkan langsung dari **Vercel → Storage / Marketplace → Upstash Redis**.
2. Di **Vercel → Project Settings → Environment Variables**, tambahkan 2 variabel berikut (lihat contoh di `.env.example`):
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. Lakukan **Redeploy** dari tab **Deployments** di Vercel.
4. Setelah aktif, pil kiri-bawah otomatis berubah menjadi **`● LIVE`** dan mencatat secara real-time terpisah di semua pengunjung:
   - Total **Kunjungan**, **Dilihat**, **Disalin**, dan **Diunduh**
   - Breakdown per kategori (`MVP`, `Prompt`, `Source Code`, `Gaya Video`, `Skill`, `PRD`)
   - Counter terpisah **per produk/item** di setiap kartu
