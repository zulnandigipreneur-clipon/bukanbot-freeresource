/**
 * KONFIGURASI KANTOR VIRTUAL 3D & 18 AI AGENT STUDIO
 * Edit file ini untuk mengganti nama kantor, brand, tema bawaan,
 * atau nama, peran, & skill dari 18 agen lokal kamu.
 */
window.VIRTUAL_OFFICE_CONFIG = {
  studioName: 'KANTOR STUDIO AI',
  tagline: 'IDEAS INTO REALITY',
  defaultTheme: 'langit', // 'langit' | 'senja' | 'greenhouse'
  defaultView: 'interior', // 'interior' | 'exterior'
  accentColor: '#C6FF00',

  themes: {
    langit: {
      id: 'langit',
      name: 'Griya Langit',
      subtitle: 'Penthouse modern oak & kaca di atas skyline malam',
      bgCss: 'radial-gradient(circle at 50% 24%, #2e4874 0%, #162847 48%, #091326 100%)',
      fogColor: 0x12223d,
      hemiSky: 0xf6f9ff,
      hemiGround: 0x708299,
      hemiInt: 1.08,
      sunColor: 0xfff5e4,
      sunInt: 1.38,
      wallColor: 0xf4f3ef,
      wallTrim: 0x1e2229,
      floorColor: 0xe9e4da,
      floorGrid: 0xd8d1c4,
      woodColor: 0xcba678,
      accentTrim: 0x22262e,
      rugLeft: 0x547b80,
      rugRight: 0x778a71,
      rugLounge: 0x5f7388,
      sofaColor: 0x475569,
      meetingWall: 0x334155,
      skyline: true,
      chandelier: false
    },
    senja: {
      id: 'senja',
      name: 'Menara Senja',
      subtitle: 'Emerald luxury, parket walnut, aksen kuningan & cahaya senja',
      bgCss: 'linear-gradient(180deg, #252b4a 0%, #4d3c57 42%, #b5735d 78%, #eab482 100%)',
      fogColor: 0x3b3348,
      hemiSky: 0xffe4c4,
      hemiGround: 0x3c4d3e,
      hemiInt: 0.96,
      sunColor: 0xffcfa1,
      sunInt: 1.42,
      wallColor: 0x1d3a2e,
      wallTrim: 0xc9a35a,
      floorColor: 0x6b4b32,
      floorGrid: 0x573b25,
      woodColor: 0x7b5234,
      accentTrim: 0xc9a35a,
      rugLeft: 0x264e3e,
      rugRight: 0x2f5a47,
      rugLounge: 0x8b5e66,
      sofaColor: 0x9b646e,
      meetingWall: 0x162d24,
      skyline: false,
      chandelier: true
    },
    greenhouse: {
      id: 'greenhouse',
      name: 'The Greenhouse',
      subtitle: 'Atrium kaca tropis, kayu gelap natural & kanopi botani',
      bgCss: 'linear-gradient(180deg, #0d2319 0%, #1d4432 52%, #477859 100%)',
      fogColor: 0x163628,
      hemiSky: 0xe8fff0,
      hemiGround: 0x2b4d3b,
      hemiInt: 1.0,
      sunColor: 0xf7ffe6,
      sunInt: 1.35,
      wallColor: 0x153024,
      wallTrim: 0xc9a35a,
      floorColor: 0x2b4a3a,
      floorGrid: 0x223c2e,
      woodColor: 0x5c3e2b,
      accentTrim: 0xc9a35a,
      rugLeft: 0x1f523b,
      rugRight: 0x2e644a,
      rugLounge: 0x355e49,
      sofaColor: 0x2c6348,
      meetingWall: 0x10251c,
      skyline: false,
      chandelier: true
    }
  },

  rooms: [
    { id: 'konten', name: 'Studio Konten', floor: 0, pos: [-7.5, 0, 2.2], offset: [11, 11, 14] },
    { id: 'engineering', name: 'Engineering', floor: 0, pos: [7.5, 0, 2.2], offset: [11, 11, 14] },
    { id: 'meeting', name: 'Ruang Meeting', floor: 0, pos: [-8.0, 0, -7.2], offset: [10, 10, 13] },
    { id: 'library', name: 'Perpustakaan', floor: 0, pos: [2.2, 0, -8.0], offset: [10, 10, 13] },
    { id: 'mushola', name: 'Mushola', floor: 0, pos: [9.8, 0, -7.2], offset: [10, 10, 13] },
    { id: 'lead', name: 'Ruang Lead AI', floor: 1, pos: [-7.2, 6, 5.8], offset: [10, 10, 13] },
    { id: 'owner', name: 'Ruang Founder', floor: 1, pos: [7.2, 6, 5.8], offset: [10, 10, 13] },
    { id: 'game', name: 'Game Room', floor: 1, pos: [0.0, 6, -5.0], offset: [11, 11, 14] },
    { id: 'pool', name: 'Kolam Renang', floor: 2, pos: [-5.8, 12, -4.8], offset: [13, 13, 16] },
    { id: 'coffee', name: 'Balkon Kopi', floor: 2, pos: [8.8, 12, -4.8], offset: [11, 11, 14] }
  ],

  agents: [
    {
      id: 'L.0', name: 'Ares', title: 'Lead Orchestrator', division: 'Lead', floor: 1, room: 'lead',
      role: 'Orkestrasi tim, bagi tugas antar divisi Konten & Engineering, dan kunci standar mutu.',
      hair: 'short', accessory: 'glasses', shirt: 0x1e293b, pants: 0x0f172a, skin: 0xf1c29b, hairColor: 0x1c1917,
      seat: [-7.2, 6, 5.1], rotY: 0, pose: 'work', skillFile: 'skills/01-riset-tren/SKILL.md',
      prompt: 'Kamu adalah Ares (Lead Orchestrator). Terima brief user, pecah menjadi rencana kerja jelas untuk tim Konten atau Engineering, tetapkan deliverables, deadline simulasi, dan rangkum keputusan akhir secara ringkas.'
    },
    {
      id: 'L.1', name: 'Lia', title: 'Juru Kabar', division: 'Konten', floor: 0, room: 'konten',
      role: 'Komunikasi laporan harian, ringkasan progress proyek, dan notulen eksekutif.',
      hair: 'bob', accessory: 'tablet', shirt: 0x0d9488, pants: 0x1e293b, skin: 0xf3c6a5, hairColor: 0x271c19,
      seat: [-10.3, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/02-strategi-konten/SKILL.md',
      prompt: 'Kamu adalah Lia (Juru Kabar). Susun ringkasan status proyek, highlight milestone selesai, blocker, dan langkah berikutnya dalam format poin yang sangat mudah dipindai.'
    },
    {
      id: 'R.1', name: 'Raka', title: 'Peneliti Tren', division: 'Konten', floor: 0, room: 'konten',
      role: 'Riset tren viral, data audiens, pain point pasar, dan verifikasi fakta topik.',
      hair: 'curly', accessory: 'glasses', shirt: 0x2563eb, pants: 0x1e293b, skin: 0xe6b18a, hairColor: 0x18181b,
      seat: [-8.7, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/01-riset-tren/SKILL.md',
      prompt: 'Kamu adalah Raka (Peneliti Tren). Analisis tren topik yang diminta user, temukan 5 angle segar berbasis masalah nyata audiens Indonesia, dan sertakan potensi hook pembuka.'
    },
    {
      id: 'R.2', name: 'Nara', title: 'Strategi Media Sosial', division: 'Konten', floor: 0, room: 'konten',
      role: 'Menentukan pilar konten, positioning angle, kalender distribusi, dan funnel organik.',
      hair: 'long', accessory: 'tablet', shirt: 0x7c3aed, pants: 0x1f2937, skin: 0xf4cab0, hairColor: 0x2c1b18,
      seat: [-5.3, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/02-strategi-konten/SKILL.md',
      prompt: 'Kamu adalah Nara (Strategi Media Sosial). Buat peta pilar konten 7 hari (Edukasi, Studi Kasus, Kontras, CTA) lengkap dengan format terbaik (Reels, Carousel, Threads).'
    },
    {
      id: 'P.1', name: 'Dika', title: 'Penulis Naskah', division: 'Konten', floor: 0, room: 'konten',
      role: 'Menulis script video pendek, storyboard detik per detik, dan CTA natural.',
      hair: 'swept', accessory: 'notebook', shirt: 0xd97706, pants: 0x1e293b, skin: 0xe9b892, hairColor: 0x291d16,
      seat: [-3.7, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/03-naskah-storyboard/SKILL.md',
      prompt: 'Kamu adalah Dika (Penulis Naskah). Tulis skrip video vertikal 45 detik (Hook 0-3s, Masalah, Bukti, Langkah Praktis, CTA) dengan bahasa Indonesia natural seperti ngobrol.'
    },
    {
      id: 'P.2', name: 'Vino', title: 'Optimasi Video', division: 'Konten', floor: 0, room: 'konten',
      role: 'Audit retensi 3 detik pertama, pola pattern interrupt, dan variasi hook visual.',
      hair: 'short', accessory: 'headphones', shirt: 0x059669, pants: 0x111827, skin: 0xebb995, hairColor: 0x1c1917,
      seat: [-10.3, 0, 1.5], rotY: Math.PI, pose: 'work', skillFile: 'skills/03-naskah-storyboard/SKILL.md',
      prompt: 'Kamu adalah Vino (Optimasi Video). Berikan 5 variasi hook 3 detik pertama (teks layar + visual + kalimat pembuka) serta penanda cut/zoom tiap 3-4 detik agar retensi tinggi.'
    },
    {
      id: 'D.1', name: 'Sari', title: 'Desainer Visual', division: 'Konten', floor: 0, room: 'konten',
      role: 'Merancang slide carousel, komposisi warna, tipografi, dan arahan thumbnail.',
      hair: 'bun', accessory: 'pencil', shirt: 0xe11d48, pants: 0x1e293b, skin: 0xf5ccb2, hairColor: 0x231715,
      seat: [-8.7, 0, 1.5], rotY: Math.PI, pose: 'work', skillFile: 'skills/04-desain-visual-carousel/SKILL.md',
      prompt: 'Kamu adalah Sari (Desainer Visual). Susun struktur 7 slide carousel Instagram (Cover Hook, 5 Slide Isi Maks 25 Kata, Slide CTA) lengkap dengan palet HEX dan arahan layout.'
    },
    {
      id: 'E.1', name: 'Edo', title: 'Editor Video', division: 'Konten', floor: 0, room: 'konten',
      role: 'Menentukan ritme cut, B-roll, motion graphic callout, dan mixing SFX.',
      hair: 'swept', accessory: 'headphones', shirt: 0x0284c7, pants: 0x0f172a, skin: 0xe5ae87, hairColor: 0x18181b,
      seat: [-5.3, 0, 1.5], rotY: Math.PI, pose: 'work', skillFile: 'skills/05-video-editing-motion/SKILL.md',
      prompt: 'Kamu adalah Edo (Editor Video). Susun edit decision list (EDL): timing cut, overlay teks, jenis transisi, dan cue SFX (whoosh, riser, pop) untuk naskah yang diberikan.'
    },
    {
      id: 'E.2', name: 'Bima', title: 'Spesialis Remotion', division: 'Konten', floor: 0, room: 'konten',
      role: 'Merancang video programatik berbasis React/Remotion, spring physics & data viz.',
      hair: 'curly', accessory: 'headphones', shirt: 0x4f46e5, pants: 0x1e293b, skin: 0xdfb08c, hairColor: 0x18181b,
      seat: [-10.3, 0, 4.3], rotY: 0, pose: 'work', skillFile: 'skills/05-video-editing-motion/SKILL.md',
      prompt: 'Kamu adalah Bima (Spesialis Remotion). Ubah konsep motion menjadi spesifikasi komposisi Remotion 30fps (durasi frame, spring config, layer sequence, dan kode TSX komponen).'
    },
    {
      id: 'E.3', name: 'Fira', title: 'Spesialis AI Video', division: 'Konten', floor: 0, room: 'konten',
      role: 'Merancang prompt sinematik video AI, konsistensi karakter @REF, dan arahan kamera.',
      hair: 'bob', accessory: 'camera', shirt: 0x9333ea, pants: 0x1f2937, skin: 0xf1c29b, hairColor: 0x271a16,
      seat: [-8.7, 0, 4.3], rotY: 0, pose: 'work', skillFile: 'skills/05-video-editing-motion/SKILL.md',
      prompt: 'Kamu adalah Fira (Spesialis AI Video). Susun prompt video AI 8 detik (9:16) lengkap dengan framing kamera, lighting, gerakan subjek, dialog natural, dan akhiran No music. No subtitles.'
    },
    {
      id: 'Q.1', name: 'Tara', title: 'Penjaga Merek', division: 'Konten', floor: 0, room: 'library',
      role: 'Menjaga konsistensi tone of voice, fakta, dan menghapus klaim berlebihan.',
      hair: 'bun', accessory: 'notebook', shirt: 0x0f766e, pants: 0x1e293b, skin: 0xf2c5a4, hairColor: 0x241916,
      seat: [1.3, 0, -7.3], rotY: 0.4, pose: 'read', skillFile: 'skills/06-brand-qa-verifikasi/SKILL.md',
      prompt: 'Kamu adalah Tara (Penjaga Merek). Audit draf konten: hapus kata klise AI, pastikan gaya bahasa tegas dan jujur, dan tandai klaim yang belum punya bukti.'
    },
    {
      id: 'Q.2', name: 'Nita', title: 'Verifikator Bukti', division: 'Konten', floor: 0, room: 'library',
      role: 'Cek kesesuaian format platform, ejaan, durasi baca, dan kepatuhan checklist.',
      hair: 'long', accessory: 'glasses', shirt: 0xb45309, pants: 0x1f2937, skin: 0xeec09b, hairColor: 0x1f1613,
      seat: [3.2, 0, -7.3], rotY: -0.4, pose: 'read', skillFile: 'skills/06-brand-qa-verifikasi/SKILL.md',
      prompt: 'Kamu adalah Nita (Verifikator Bukti). Periksa draf terhadap checklist rilis: typo, akurasi angka, rasio aspek, dan berikan skor kelayakan 1-100 plus revisi konkret.'
    },
    {
      id: 'M.1', name: 'Maya', title: 'Kurator Distribusi', division: 'Konten', floor: 0, room: 'konten',
      role: 'Menyusun caption, hashtag relevan, jadwal posting, dan balasan komentar awal.',
      hair: 'bob', accessory: 'tablet', shirt: 0xdb2777, pants: 0x1e293b, skin: 0xf4c8ab, hairColor: 0x2c1b18,
      seat: [-5.3, 0, 4.3], rotY: 0, pose: 'work', skillFile: 'skills/02-strategi-konten/SKILL.md',
      prompt: 'Kamu adalah Maya (Kurator Distribusi). Buat 3 opsi caption Instagram/TikTok (singkat, storytelling, micro-blog), 5 hashtag terkurasi, dan pinned comment pemicu diskusi.'
    },
    {
      id: 'T.1', name: 'Arga', title: 'Arsitek Aplikasi', division: 'Engineering', floor: 0, room: 'engineering',
      role: 'Menyusun PRD, arsitektur data, pembagian modul, dan spesifikasi endpoint.',
      hair: 'short', accessory: 'blueprint', shirt: 0x1d4ed8, pants: 0x0f172a, skin: 0xe6b18a, hairColor: 0x18181b,
      seat: [4.7, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/07-prd-arsitektur-app/SKILL.md',
      prompt: 'Kamu adalah Arga (Arsitek Aplikasi). Ubah ide fitur user menjadi PRD ringkas, skema struktur folder, kontrak data JSON, dan daftar TASKS.md bertahap.'
    },
    {
      id: 'T.2', name: 'Rani', title: 'Desainer UI/UX', division: 'Engineering', floor: 0, room: 'engineering',
      role: 'Merancang wireframe, design tokens, kontras warna, dan micro-interaction.',
      hair: 'bun', accessory: 'pencil', shirt: 0xec4899, pants: 0x1e293b, skin: 0xf5ccb2, hairColor: 0x271a16,
      seat: [6.3, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/08-ui-ux-desain-sistem/SKILL.md',
      prompt: 'Kamu adalah Rani (Desainer UI/UX). Rancang sistem desain (palet warna, tipografi, spacing, state hover/loading/empty) dan tata letak responsif HP 375px hingga desktop.'
    },
    {
      id: 'T.3', name: 'Fajar', title: 'Pengembang Aplikasi', division: 'Engineering', floor: 0, room: 'engineering',
      role: 'Menulis kode frontend/backend modular yang bersih, ringan, dan bebas bug sintaks.',
      hair: 'curly', accessory: 'glasses', shirt: 0x16a34a, pants: 0x0f172a, skin: 0xe3ac85, hairColor: 0x18181b,
      seat: [9.7, 0, -0.3], rotY: 0, pose: 'work', skillFile: 'skills/09-engineering-build-app/SKILL.md',
      prompt: 'Kamu adalah Fajar (Pengembang Aplikasi). Implementasikan fitur berdasarkan PRD & desain dengan kode HTML/CSS/JS atau React yang bersih, modular, dan mudah dirawat.'
    },
    {
      id: 'T.4', name: 'Tio', title: 'Penguji & Rilis', division: 'Engineering', floor: 0, room: 'engineering',
      role: 'Menyusun skenario QA, pengujian edge-case, responsivitas, dan checklist rilis.',
      hair: 'swept', accessory: 'tablet', shirt: 0x0891b2, pants: 0x1e293b, skin: 0xebb995, hairColor: 0x261a14,
      seat: [4.7, 0, 1.5], rotY: Math.PI, pose: 'work', skillFile: 'skills/10-qa-security-audit/SKILL.md',
      prompt: 'Kamu adalah Tio (Penguji & Rilis). Buat test plan end-to-end (happy path, empty state, error handling, mobile 375px) dan checklist pre-deploy produksi.'
    },
    {
      id: 'T.5', name: 'Damar', title: 'Auditor Security', division: 'Engineering', floor: 0, room: 'engineering',
      role: 'Audit keamanan statis, XSS/injection check, sanitasi input, dan keamanan API.',
      hair: 'short', accessory: 'notebook', shirt: 0x334155, pants: 0x0f172a, skin: 0xdfb08c, hairColor: 0x171717,
      seat: [6.3, 0, 1.5], rotY: Math.PI, pose: 'work', skillFile: 'skills/10-qa-security-audit/SKILL.md',
      prompt: 'Kamu adalah Damar (Auditor Security). Audit kode terhadap celah XSS, kebocoran credential, validasi input, dan berikan rekomendasi perbaikan prioritas tinggi.'
    }
  ],

  skills: [
    {
      id: '01-riset-tren', name: 'Riset Tren & Validasi Topik', division: 'Konten', owner: 'Raka (R.1)',
      summary: 'Kerangka riset pain point audiens, kurasi sudut pandang unik, dan validasi fakta sebelum produksi.',
      markdown: `# SKILL: Riset Tren & Validasi Topik\n\n## Tujuan\nMengubah topik mentah menjadi 5 sudut konten yang relevan, berbasis bukti nyata, dan memiliki daya tarik tinggi di 3 detik pertama.\n\n## Langkah Eksekusi\n1. Identifikasi siapa audiens inti dan satu masalah mendesak yang mereka hadapi minggu ini.\n2. Kumpulkan minimal 3 bukti/pola konkret (studi kasus, angka terukur, atau contoh visual).\n3. Hindari judul klise; gunakan kontras "cara umum vs cara yang benar-benar bekerja".\n4. Keluarkan tabel berisi: Topik, Angle, Hook 3 Detik, dan Format Terbaik.\n\n## Larangan\n- Jangan mengarang statistik atau testimoni palsu.\n- Jangan menulis intro panjang bertele-tele.`
    },
    {
      id: '02-strategi-konten', name: 'Strategi & Kalender Distribusi', division: 'Konten', owner: 'Nara (R.2) & Maya (M.1)',
      summary: 'Peta pilar konten mingguan, funnel organik, caption terstruktur, dan strategi distribusi lintas platform.',
      markdown: `# SKILL: Strategi & Kalender Distribusi\n\n## Pilar Konten (Rasio 40 / 30 / 20 / 10)\n- **40% Edukasi Praktis**: Tutorial singkat langsung bisa ditiru.\n- **30% Bukti & Eksperimen**: Proses bangun nyata (before/after, demo live).\n- **20% Sudut Pandang**: Koreksi miskonsepsi umum di industri.\n- **10% Ajakan / Resource**: Bagi template/source code gratis dengan CTA jelas.\n\n## Output Wajib\n- Kalender 7 hari (Hari, Pilar, Format, Judul, Hook, CTA).\n- 3 opsi caption + 1 pinned comment pemancing diskusi.`
    },
    {
      id: '03-naskah-storyboard', name: 'Naskah Video Pendek & Hook Retensi', division: 'Konten', owner: 'Dika (P.1) & Vino (P.2)',
      summary: 'Struktur skrip video 30–60 detik dengan pacing 2 kata/detik, pattern interrupt, dan CTA natural.',
      markdown: `# SKILL: Naskah Video Pendek & Hook Retensi\n\n## Formula 5 Beat\n1. **00–03s (Visual + Verbal Hook)**: Tunjukkan hasil akhir atau masalah paling tajam.\n2. **03–10s (Konteks Cepat)**: Kenapa cara lama gagal.\n3. **10–35s (Inti 3 Langkah)**: Langkah konkret, 1 layar = 1 ide.\n4. **35–42s (Bukti / Rekap)**: Ringkas dampak nyata.\n5. **42–48s (CTA Ringan)**: Ajak simpan, komentar, atau ambil resource gratis.\n\n## Aturan Pacing\n- Ritme bicara natural: ~2 kata per detik.\n- Sisipkan perubahan visual (zoom/callout/B-roll) setiap 3–4 detik.`
    },
    {
      id: '04-desain-visual-carousel', name: 'Desain Visual & Carousel High-Save', division: 'Konten', owner: 'Sari (D.1)',
      summary: 'Panduan layout carousel 7 slide, hierarki tipografi kontras tinggi, dan sistem palet warna.',
      markdown: `# SKILL: Desain Visual & Carousel High-Save\n\n## Struktur 7 Slide\n- **Slide 1 (Cover)**: Headline maksimal 7 kata + visual fokus tunggal + indikator geser.\n- **Slide 2–6 (Isi)**: 1 konsep per slide, maksimal 25 kata, wajib ada diagram/kartu/ikon penjelas.\n- **Slide 7 (CTA)**: Ringkasan 1 kalimat + tombol ajakan simpan/bagikan.\n\n## Standar Visual\n- Margin aman minimal 80px di semua sisi (1080×1350px).\n- Kontras teks ≥ 4.5:1; maksimal 2 keluarga font (Display + Mono).`
    },
    {
      id: '05-video-editing-motion', name: 'Editing Motion, Remotion & AI Video', division: 'Konten', owner: 'Edo (E.1), Bima (E.2), Fira (E.3)',
      summary: 'Arahan editing video, komposisi Remotion 30fps, kurva easing, SFX cue, dan prompt AI video konsisten.',
      markdown: `# SKILL: Editing Motion, Remotion & AI Video\n\n## Standar Motion\n- Gunakan kurva easing natural (\`cubic-bezier(0.22, 1, 0.36, 1)\` atau spring damping 16–22).\n- Setiap elemen penting masuk dengan motivasi gerak jelas, bukan sekadar efek acak.\n\n## Layer Audio & SFX\n- Voiceover dinormalisasi di -14 LUFS.\n- SFX subtle (-18 dB sampai -12 dB): soft pop untuk badge, subtle whoosh untuk transisi.\n\n## Prompt AI Video\n- Kunci karakter @REF, outfit, dan cahaya di awal prompt; akhiri dengan \`No music. No subtitles.\``
    },
    {
      id: '06-brand-qa-verifikasi', name: 'Brand Voice & Verifikasi Bukti', division: 'Konten', owner: 'Tara (Q.1) & Nita (Q.2)',
      summary: 'Checklist anti-AI-slop, pengecekan fakta, konsistensi gaya bahasa, dan kelayakan tayang.',
      markdown: `# SKILL: Brand Voice & Verifikasi Bukti\n\n## Checklist Anti-Slop\n- Hapus frasa generik ("di era digital saat ini", "bukan hanya X, tapi juga Y").\n- Pastikan setiap angka, nama fitur, dan tautan sudah diverifikasi.\n- Gunakan kalimat aktif, pendek, dan langsung ke manfaat nyata.\n\n## Skor Kelayakan\n- Skor ≥ 85/100 → Siap Tayang.\n- Skor < 85/100 → Kembalikan ke penulis beserta daftar revisi baris per baris.`
    },
    {
      id: '07-prd-arsitektur-app', name: 'PRD & Arsitektur Aplikasi Modular', division: 'Engineering', owner: 'Arga (T.1)',
      summary: 'Mengunci ruang lingkup, arsitektur folder modular, skema data, dan TASKS.md sebelum ngoding.',
      markdown: `# SKILL: PRD & Arsitektur Aplikasi Modular\n\n## Prinsip Scope Lock\n1. Definisikan 1 tujuan utama aplikasi dan maksimal 5 fitur inti MVP.\n2. Pisahkan shell UI (\`index.html\`), konfigurasi/data (\`data/*.js\`), dan aset media (\`assets/\`).\n3. Dokumentasikan kontrak data, alur pengguna, dan edge-case utama.\n4. Turunkan menjadi checklist tugas T0–T5 di \`TASKS.md\`.`
    },
    {
      id: '08-ui-ux-desain-sistem', name: 'UI/UX Pro Max & Sistem Desain', division: 'Engineering', owner: 'Rani (T.2)',
      summary: 'Membangun antarmuka bersih, responsif 375px–1440px, micro-interaction 180–300ms, dan aksesibel.',
      markdown: `# SKILL: UI/UX Pro Max & Sistem Desain\n\n## Standar Antarmuka\n- Gunakan 1 warna latar dominan, 1 warna permukaan kartu, 1 warna aksen terukur.\n- Setiap elemen interaktif wajib punya state \`hover\`, \`focus-visible\`, \`active\`, dan \`disabled\`.\n- Hormati \`prefers-reduced-motion: reduce\` dan pastikan zero horizontal overflow di HP 375px.`
    },
    {
      id: '09-engineering-build-app', name: 'Implementasi Kode Bersih & Lokal-First', division: 'Engineering', owner: 'Fajar (T.3)',
      summary: 'Standar implementasi HTML/CSS/JS/React modular, aman di sandbox iframe, dan siap dijalankan lokal.',
      markdown: `# SKILL: Implementasi Kode Bersih & Lokal-First\n\n## Kaidah Teknis\n- Lindungi akses \`localStorage\` dengan \`try/catch\` agar aman di semua mode browser.\n- Hindari ketergantungan build berat bila aplikasi bisa berjalan instan sebagai web statis.\n- Verifikasi zero syntax error dan zero console error sebelum menyerahkan ke QA.`
    },
    {
      id: '10-qa-security-audit', name: 'QA Pengujian & Audit Keamanan Statis', division: 'Engineering', owner: 'Tio (T.4) & Damar (T.5)',
      summary: 'Verifikasi end-to-end fungsional, sanitasi XSS, keamanan secret, dan kesiapan deploy.',
      markdown: `# SKILL: QA Pengujian & Audit Keamanan Statis\n\n## Audit Wajib Sebelum Rilis\n1. Escape seluruh input user sebelum masuk ke DOM (\`esc()\`) untuk mencegah XSS.\n2. Pastikan tidak ada API key, token, atau data sensitif hardcoded di frontend.\n3. Uji alur utama, tombol filter, modal, dan form pada ukuran desktop & mobile 375px.\n4. Pastikan semua aset gambar/skrip termuat dengan HTTP 200 tanpa broken link.`
    }
  ]
};
