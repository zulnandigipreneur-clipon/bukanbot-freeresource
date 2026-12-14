# Paket Lengkap Kantor Virtual 3D + 18 AI Agent + 10 Skill Studio

Satu paket siap pakai dan bebas dikustom berisi:
1. **Desain Kantor Virtual 3D Interaktif (Three.js WebGL — 100% Jalan Offline)**
   - 3 Lantai arsitektural lengkap:
     - **Lantai 01 (Studio):** Studio Konten, Engineering Wing, Ruang Meeting (Meja U), Perpustakaan, Mushola, Resepsionis.
     - **Lantai 02 (Mezzanine):** Rest Room, Game Room, Ruang Santai, Ruang Lead AI, Ruang Founder.
     - **Lantai 03 (Rooftop):** Kolam Renang animasi riak air + Sunbed + Balkon Kopi Pergola.
   - 3 Tema visual: **Griya Langit** (penthouse skyline malam), **Menara Senja** (emerald & kuningan), **The Greenhouse** (atrium botani).
   - Mode **Dalam Studio** (cutaway interior) & **Gedung** (fasad kaca menara), kontrol kamera orbit, fokus ruangan, dan **Kamera Ikut Agen**.
2. **18 Profil & System Prompt AI Agent (`agents/`)**
   - `AGENTS-18.md` + 18 file markdown per agen (Lead Orchestrator, Konten, Riset, Naskah, Visual, Video/Remotion, Brand QA, Arsitek App, UI/UX, Developer, QA, Security).
3. **10 Modular Agent Skills (`skills/*/SKILL.md`)**
   - Siap langsung ditempel atau dipasang ke Claude Code, Cursor, Codex, Antigravity, atau ChatGPT Projects.

## Cara Menjalankan di Lokal (Tanpa Install Apapun)
1. Ekstrak file `.zip` ini ke folder mana saja.
2. Klik ganda `index.html` di browser, **atau** jalankan server lokal ringan:
   ```bash
   python -m http.server 8091
   ```
   lalu buka `http://localhost:8091`.

## Cara Kustom Brand, Nama Kantor, Tema & Agen
- Buka `office-config.js` di editor teks / VS Code.
- Ubah `studioName`, `tagline`, `defaultTheme`, atau nama/peran/prompt di array `agents` dan `skills`.
- Simpan lalu refresh browser — papan nama 3D, daftar agen, dan badge di atas kepala avatar langsung ikut berubah!
