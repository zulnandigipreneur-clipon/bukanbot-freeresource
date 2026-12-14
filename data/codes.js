window.BUKANBOT_CODES = [
  {
    "id": "code-01",
    "slug": "motion-effect-remotion-studio",
    "category": "Video & Motion",
    "featured": true,
    "defaultAccent": "#F6CE17",
    "title": "Motion Studio 135 & Remotion Composer (135 Effect · 61 Paket · Render MP4)",
    "defaultBrand": "MOTION STUDIO",
    "summary": "Katalog lengkap 135 motion effect 9:16 di 14 kategori + 61 paket + 7 workflow (Faceless, Talking Head, Campur, Racik Sendiri), render video MP4/WebM langsung di browser, chroma key, dan ekspor Remotion .tsx.",
    "stack": [
      "135 Effect 9:16",
      "61 Paket",
      "Timeline Composer",
      "Render MP4/WebM",
      "Remotion .tsx"
    ],
    "license": "Gratis dipakai untuk kreator video, editor Remotion, dan agensi konten.",
    "fileName": "motion-studio-135-launcher.html",
    "features": [
      "Lengkap 135 Motion Effect 9:16 (1080×1920 @ 30fps) across 14 kategori: Talking Head (17), Faceless (18), Kartun (13), Explainer (13), Kamera (8), Logo (3), Hook & Judul (7), Teks Kinetik (10), Caption (6), Data & Angka (7), Edukasi & List (7), Overlay & CTA (9), Latar (8), Transisi (9)",
      "61 Paket rangkaian scene siap pakai (Talking Head, Faceless, Campur, Racikan Studio, & 19 Gaya Edit)",
      "Workflow AI lengkap (Faceless 3 langkah, Talking Head 4 langkah, Campur 4 langkah) dari naskah -> Prompt AI -> JSON -> langsung jadi Timeline",
      "Render video MP4/WebM langsung di browser (termasuk upload footage lokal, Voice-Over, rekam mik, musik latar, Green/Blue Screen) + ekspor Remotion .tsx & PNG",
      "1 Paket ZIP lengkap siap jalan lokal + SKILL.md untuk AI Agent"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" untuk langsung mencoba seluruh 135 effect, 61 paket, workflow AI, dan render MP4 di browser.",
      "Klik \"Unduh Paket Lengkap 135 Effect + Composer + Render (.zip)\" untuk menjalankan & mengkustom proyeknya di komputer sendiri.",
      "Gunakan panel Brand & Preview untuk mengganti nama brand, warna aksen, upload logo, atau ubah latar ke Green/Blue Screen."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Motion Studio 135 Launcher</title></head><body style=\"font-family:sans-serif;padding:32px;background:#080808;color:#fff\"><h1>Motion Studio 135 &amp; Remotion Composer</h1><p>Klik tombol <strong>Unduh Paket Lengkap 135 Effect + Composer + Render (.zip)</strong> di halaman BUKAN BOT untuk mendapatkan seluruh 135 effect, 61 paket, timeline composer, dan engine render lokal.</p></body></html>",
    "previewUrl": "./assets/apps/remotion-studio/index.html",
    "bundleZipUrl": "./assets/downloads/remotion-motion-studio-complete.zip",
    "bundleZipLabel": "Unduh Paket Lengkap 135 Effect + Composer + Render (.zip)"
  },
  {
    "id": "code-02",
    "slug": "kas-iuran-warga-rtrw",
    "category": "Aplikasi Web",
    "featured": true,
    "defaultAccent": "#2563EB",
    "title": "Portal Digital Kas & Iuran Warga RT/RW",
    "defaultBrand": "Portal Kas & Iuran Warga RT 05",
    "summary": "Portal manajemen iuran bulanan warga bergaya civic modern (biru-indigo): switcher peran Admin/Bendahara/Warga, progres lunas, mutasi kas, dan papan pengumuman.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "license": "Gratis dipakai untuk pengurus RT/RW, perumahan, masjid, maupun komunitas.",
    "fileName": "portal-kas-iuran-warga.html",
    "features": [
      "4 KPI ringkasan (Total KK, Sudah Lunas, Belum Bayar, Saldo Kas Bersih) + progress bar persentase",
      "Navigasi 4 tab (Beranda, Data Iuran, Keuangan Warga, Pengumuman) & switcher peran Admin/Bendahara/Warga",
      "Data tersimpan otomatis di browser (localStorage) dengan pencatatan iuran & pengeluaran 1 klik"
    ],
    "howToUse": [
      "Ganti nama RT/RW atau komunitas di Studio Kustom lalu unduh file .html",
      "Buka di browser HP/laptop pengurus untuk mencatat warga & mutasi kas",
      "Klik Tandai Lunas untuk memperbarui saldo & persentase progres otomatis"
    ],
    "fileContent": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\"/>\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/>\n<title>Portal Kas &amp; Iuran Warga RT 05</title>\n<style>\n  :root{--primary:#2563EB;--indigo:#4338CA;--emerald:#10B981;--bg:#F1F5F9;--card:#FFFFFF;--ink:#1E293B;--muted:#64748B;--border:#E2E8F0;}\n  *{box-sizing:border-box;margin:0;padding:0}\n  body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--ink);font-size:14px;min-height:100vh}\n  header{background:linear-gradient(135deg,#1D4ED8 0%,var(--primary) 55%,var(--indigo) 100%);color:#FFF;padding:16px 18px 14px;position:sticky;top:0;z-index:20;box-shadow:0 6px 20px rgba(37,99,235,.22)}\n  .wrap{max-width:980px;margin:0 auto}\n  .top-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n  .brand h1{font-size:17px;font-weight:800;letter-spacing:-.01em}\n  .brand small{display:block;font-size:11.5px;opacity:.85;margin-top:2px}\n  .role-bar{display:flex;gap:6px;align-items:center}\n  .role-pill{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);color:#FFF;border-radius:999px;padding:5px 11px;font-size:11.5px;font-weight:700;cursor:pointer}\n  .role-pill.on{background:#FFF;color:#1D4ED8}\n  .nav-pills{display:flex;gap:6px;overflow-x:auto;margin-top:12px;background:rgba(15,23,42,.22);padding:5px;border-radius:12px}\n  .nav-btn{border:0;background:transparent;color:rgba(255,255,255,.82);padding:7px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}\n  .nav-btn.on{background:#FFF;color:#1D4ED8}\n  main{padding:18px}\n  .hero{background:linear-gradient(135deg,var(--primary),var(--indigo));color:#FFF;border-radius:18px;padding:18px 20px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:16px}\n  .hero h2{font-size:19px;font-weight:800}\n  .hero p{font-size:12.5px;opacity:.9;margin-top:4px}\n  .btn-primary{background:var(--primary);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:700;font-size:12.5px;cursor:pointer}\n  .btn-white{background:#FFF;color:#1D4ED8;border:0;border-radius:10px;padding:9px 14px;font-weight:800;font-size:12.5px;cursor:pointer}\n  .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}\n  @media(max-width:720px){.kpis{grid-template-columns:repeat(2,1fr)}}\n  .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;box-shadow:0 1px 3px rgba(15,23,42,.04)}\n  .stat span{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}\n  .stat strong{display:block;font-size:20px;font-weight:800;color:var(--primary);margin-top:6px}\n  .stat small{font-size:11px;color:var(--muted)}\n  .grid2{display:grid;grid-template-columns:1.35fr 1fr;gap:14px}\n  @media(max-width:760px){.grid2{grid-template-columns:1fr}}\n  .pbar-track{height:10px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:8px 0}\n  .pbar-fill{height:100%;background:linear-gradient(90deg,var(--primary),var(--emerald));transition:width .3s}\n  .w-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #F1F5F9}\n  .w-row:last-child{border-bottom:0}\n  .badge-ok{background:#DCFCE7;color:#166534;padding:4px 9px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n  .badge-wait{background:#FEF3C7;color:#92400E;padding:4px 9px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n  .ann{padding:10px 12px;border-radius:12px;background:#F8FAFC;border:1px solid var(--border);margin-bottom:8px}\n  .quick3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}\n  .quick3 button{padding:10px 8px;border-radius:12px;background:#EFF6FF;border:1px solid #BFDBFE;color:#1D4ED8;font-weight:700;font-size:11.5px;cursor:pointer}\n  input,select{padding:9px 11px;border-radius:10px;border:1px solid var(--border);background:#F8FAFC;color:var(--ink);font-size:13px}\n</style>\n</head>\n<body>\n<header>\n  <div class=\"wrap\">\n    <div class=\"top-row\">\n      <div class=\"brand\">\n        <h1>🏠 Portal Kas &amp; Iuran Warga RT 05</h1>\n        <small>RT 05 / RW 02 · Periode Aktif: Desember 2026</small>\n      </div>\n      <div class=\"role-bar\">\n        <button class=\"role-pill on\" onclick=\"setRole('Admin RT',this)\">Admin RT</button>\n        <button class=\"role-pill\" onclick=\"setRole('Bendahara',this)\">Bendahara</button>\n        <button class=\"role-pill\" onclick=\"setRole('Warga',this)\">Warga</button>\n      </div>\n    </div>\n    <div class=\"nav-pills\">\n      <button class=\"nav-btn on\" onclick=\"setTab('beranda',this)\">🏠 Beranda</button>\n      <button class=\"nav-btn\" onclick=\"setTab('iuran',this)\">📋 Data Iuran</button>\n      <button class=\"nav-btn\" onclick=\"setTab('keuangan',this)\">📊 Keuangan Warga</button>\n      <button class=\"nav-btn\" onclick=\"setTab('pengumuman',this)\">📢 Pengumuman</button>\n    </div>\n  </div>\n</header>\n<main class=\"wrap\" id=\"app\"></main>\n<script>\nconst KEY='bb_kas_warga_v1';\nlet role='Admin RT', tab='beranda';\nlet savedDb=null;\ntry{savedDb=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}\nlet db=savedDb||{\n  warga:[\n    {blok:'A-01',nama:'Pak Hendra Wijaya',iuran:50000,paid:true},\n    {blok:'A-02',nama:'Bu Ratna Sari',iuran:50000,paid:true},\n    {blok:'A-03',nama:'Pak Dimas Saputra',iuran:50000,paid:false},\n    {blok:'B-01',nama:'Pak Bambang Sutrisno',iuran:50000,paid:true},\n    {blok:'B-02',nama:'Bu Dewi Lestari',iuran:50000,paid:false},\n    {blok:'B-03',nama:'Pak Arif Nugroho',iuran:50000,paid:true}\n  ],\n  expenses:[\n    {tgl:'05 Des',ket:'Kebersihan & Pengangkutan Sampah',val:120000},\n    {tgl:'10 Des',ket:'Perbaikan Lampu Jalan Blok B',val:65000}\n  ],\n  news:[\n    {tgl:'12 Des',judul:'Kerja Bakti Minggu Pagi',isi:'Kumpul di pos ronda pukul 07.00 WIB membawa peralatan kebersihan.'},\n    {tgl:'08 Des',judul:'Transparansi Kas November',isi:'Laporan kas bulan lalu sudah diaudit dan saldo diteruskan ke Desember.'}\n  ]\n};\nconst save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));}catch(e){}};\nconst rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');\nfunction setRole(r,el){role=r;document.querySelectorAll('.role-pill').forEach(b=>b.classList.remove('on'));el.classList.add('on');render();}\nfunction setTab(t,el){tab=t;document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('on'));if(el)el.classList.add('on');render();}\nfunction togglePay(i){db.warga[i].paid=!db.warga[i].paid;save();render();}\nfunction addWarga(){\n  const blok=document.getElementById('inBlok').value.trim()||'C-01';\n  const nama=document.getElementById('inNama').value.trim();\n  const val=Number(document.getElementById('inVal').value||50000);\n  if(!nama)return;\n  db.warga.unshift({blok,nama,iuran:val,paid:false});save();render();\n}\nfunction addExpense(){\n  const ket=document.getElementById('inExpKet').value.trim();\n  const val=Number(document.getElementById('inExpVal').value||0);\n  if(!ket||!val)return;\n  db.expenses.unshift({tgl:'Hari ini',ket,val});save();render();\n}\nfunction render(){\n  const totalKK=db.warga.length;\n  const lunas=db.warga.filter(w=>w.paid);\n  const belum=db.warga.filter(w=>!w.paid);\n  const terkumpul=lunas.reduce((a,b)=>a+b.iuran,0);\n  const target=db.warga.reduce((a,b)=>a+b.iuran,0);\n  const keluar=db.expenses.reduce((a,b)=>a+b.val,0);\n  const saldo=terkumpul-keluar+450000;\n  const pct=target?Math.round((terkumpul/target)*100):0;\n\n  if(tab==='beranda'){\n    document.getElementById('app').innerHTML=`\n      <div class=\"hero\">\n        <div>\n          <span style=\"font-size:11px;background:rgba(255,255,255,.2);padding:3px 9px;border-radius:999px;font-weight:700\">Masuk sebagai: ${role}</span>\n          <h2 style=\"margin-top:8px\">Selamat Datang di Portal Digital Warga</h2>\n          <p>Pantau iuran bulanan, saldo kas bersih, dan pengumuman RT secara transparan.</p>\n        </div>\n        <button class=\"btn-white\" onclick=\"setTab('iuran',document.querySelectorAll('.nav-btn')[1])\">💳 Catat / Cek Iuran →</button>\n      </div>\n      <div class=\"kpis\">\n        <div class=\"card stat\"><span>Total Keluarga</span><strong>${totalKK} KK</strong><small>Terdaftar aktif</small></div>\n        <div class=\"card stat\"><span>Sudah Lunas</span><strong style=\"color:#059669\">${lunas.length} KK</strong><small>Bulan ini</small></div>\n        <div class=\"card stat\"><span>Belum Bayar</span><strong style=\"color:#D97706\">${belum.length} KK</strong><small>Menunggu pembayaran</small></div>\n        <div class=\"card stat\"><span>Saldo Kas RT</span><strong>${rp(saldo)}</strong><small>Kas bersih saat ini</small></div>\n      </div>\n      <div class=\"grid2\">\n        <div class=\"card\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center\">\n            <strong style=\"font-size:15px\">Progres Iuran Bulan Ini</strong>\n            <strong style=\"color:#059669\">${pct}% Lunas</strong>\n          </div>\n          <div class=\"pbar-track\"><div class=\"pbar-fill\" style=\"width:${pct}%\"></div></div>\n          <div style=\"display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:14px\">\n            <span>Terkumpul: <b>${rp(terkumpul)}</b></span><span>Target: <b>${rp(target)}</b></span>\n          </div>\n          <strong style=\"font-size:13px;display:block;margin-bottom:6px\">Warga Belum Bayar Bulan Ini</strong>\n          ${belum.length?belum.map(w=>{const idx=db.warga.indexOf(w);return `<div class=\"w-row\"><div><b>${w.blok} · ${w.nama}</b><div style=\"font-size:11.5px;color:var(--muted)\">${rp(w.iuran)}</div></div><button class=\"badge-wait\" onclick=\"togglePay(${idx})\">Tandai Lunas ✓</button></div>`;}).join(''):'<div style=\"color:#059669;font-size:13px;padding:8px 0\">Semua warga sudah lunas bulan ini!</div>'}\n        </div>\n        <div class=\"card\">\n          <strong style=\"font-size:15px;display:block;margin-bottom:10px\">📢 Pengumuman Terbaru</strong>\n          ${db.news.map(n=>`<div class=\"ann\"><div style=\"font-size:11px;color:var(--primary);font-weight:700\">${n.tgl}</div><strong style=\"font-size:13px\">${n.judul}</strong><p style=\"font-size:12px;color:var(--muted);margin-top:3px\">${n.isi}</p></div>`).join('')}\n          <div class=\"quick3\">\n            <button onclick=\"setTab('iuran',document.querySelectorAll('.nav-btn')[1])\">Cek Iuran</button>\n            <button onclick=\"setTab('keuangan',document.querySelectorAll('.nav-btn')[2])\">Kas Warga</button>\n            <button onclick=\"setTab('pengumuman',document.querySelectorAll('.nav-btn')[3])\">Info RT</button>\n          </div>\n        </div>\n      </div>`;\n  } else if(tab==='iuran'){\n    document.getElementById('app').innerHTML=`\n      <div class=\"card\" style=\"margin-bottom:14px\">\n        <strong style=\"display:block;margin-bottom:10px\">+ Tambah Data Warga</strong>\n        <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n          <input id=\"inBlok\" placeholder=\"Blok (C-01)\" style=\"width:110px\"/>\n          <input id=\"inNama\" placeholder=\"Nama Kepala Keluarga...\" style=\"flex:1;min-width:170px\"/>\n          <input id=\"inVal\" type=\"number\" value=\"50000\" style=\"width:120px\"/>\n          <button class=\"btn-primary\" onclick=\"addWarga()\">Tambah</button>\n        </div>\n      </div>\n      <div class=\"card\">\n        <strong style=\"display:block;margin-bottom:8px\">Daftar Status Iuran (${db.warga.length} KK)</strong>\n        ${db.warga.map((w,i)=>`<div class=\"w-row\"><div><b>${w.blok} · ${w.nama}</b><div style=\"font-size:12px;color:var(--muted)\">${rp(w.iuran)}</div></div><button class=\"${w.paid?'badge-ok':'badge-wait'}\" onclick=\"togglePay(${i})\">${w.paid?'✓ Lunas':'Belum Bayar'}</button></div>`).join('')}\n      </div>`;\n  } else if(tab==='keuangan'){\n    document.getElementById('app').innerHTML=`\n      <div class=\"card\" style=\"margin-bottom:14px\">\n        <strong style=\"display:block;margin-bottom:10px\">+ Catat Pengeluaran Operasional</strong>\n        <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n          <input id=\"inExpKet\" placeholder=\"Keterangan pengeluaran...\" style=\"flex:1;min-width:180px\"/>\n          <input id=\"inExpVal\" type=\"number\" placeholder=\"Nominal (Rp)\" style=\"width:140px\"/>\n          <button class=\"btn-primary\" onclick=\"addExpense()\">Simpan</button>\n        </div>\n      </div>\n      <div class=\"card\">\n        <strong style=\"display:block;margin-bottom:8px\">Riwayat Pengeluaran Kas (Total: ${rp(keluar)})</strong>\n        ${db.expenses.map(e=>`<div class=\"w-row\"><div><b>${e.ket}</b><div style=\"font-size:11.5px;color:var(--muted)\">${e.tgl}</div></div><strong style=\"color:#DC2626\">- ${rp(e.val)}</strong></div>`).join('')}\n      </div>`;\n  } else {\n    document.getElementById('app').innerHTML=`<div class=\"card\"><strong style=\"font-size:16px;display:block;margin-bottom:12px\">📢 Papan Pengumuman RT</strong>${db.news.map(n=>`<div class=\"ann\"><div style=\"font-size:11px;color:var(--primary);font-weight:700\">${n.tgl}</div><strong style=\"font-size:14px\">${n.judul}</strong><p style=\"font-size:13px;color:var(--muted);margin-top:4px\">${n.isi}</p></div>`).join('')}</div>`;\n  }\n}\nrender();\n</script>\n</body>\n</html>"
  },
  {
    "id": "code-03",
    "slug": "motion-prompt-gallery-canvas",
    "category": "Video & Motion",
    "featured": true,
    "defaultAccent": "#C6FF00",
    "title": "Motion Prompt Gallery — Lengkap 264 Efek & 11 Pack (MIT)",
    "defaultBrand": "Motion Prompt",
    "summary": "Galeri lengkap 264 efek motion graphics, kamera, UI, landing page, photo look, art style & diagram dengan preview Canvas 2D live, filter 11 pack, multi-pick tray, dan paket .zip + skill AI.",
    "stack": [
      "264 Efek Live",
      "11 Pack",
      "Canvas 2D",
      "MIT License",
      "ZIP + SKILL.md"
    ],
    "license": "Gratis dipakai untuk creative director, animator, dan kreator AI.",
    "fileName": "motion-prompt-launcher.html",
    "features": [
      "Lengkap 264 efek bernomor (#001-#264) across 11 pack (Motion, Camera, UI, LP, Photo, Art Style, Diagram)",
      "Seluruh sampel bergerak real-time menggunakan Canvas 2D murni tanpa dependency eksternal",
      "Filter pack & sub-kategori, pencarian cepat, Pause/Play global, dan mode Terang/Gelap",
      "Multi-Pick Tray untuk memilih beberapa efek sekaligus + Detail Modal (Spec, Copy Prompt & Copy Code)",
      "Termasuk folder skills/motion-prompt/ (SKILL.md + CLI) siap pakai di AI Coding Agent"
    ],
    "howToUse": [
      "Klik tombol \"Unduh Paket Lengkap 264 Efek + Skill (.zip)\" di bawah.",
      "Ekstrak ZIP, jalankan server lokal ringan (python -m http.server 8090) lalu buka http://localhost:8090.",
      "Centang efek yang diinginkan, salin prompt atau kode Canvas 2D-nya, dan serahkan ke AI favoritmu."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Motion Prompt 264 Launcher</title></head><body style=\"font-family:sans-serif;padding:32px;background:#121212;color:#f4f4f4\"><h1>Motion Prompt Gallery — 264 Efek (MIT License)</h1><p>Untuk menjalankan seluruh 264 efek secara lokal lengkap dengan API kode &amp; SKILL.md, klik tombol <strong>Unduh Paket Lengkap 264 Efek + Skill (.zip)</strong> di halaman BUKAN BOT.</p></body></html>",
    "previewUrl": "./assets/apps/motion-prompt/index.html?lang=en",
    "bundleZipUrl": "./assets/downloads/motion-prompt-gallery-complete.zip",
    "bundleZipLabel": "Unduh Paket Lengkap 264 Efek + Skill (.zip)"
  },
  {
    "id": "code-04",
    "slug": "ai-studio-kantor-virtual-3d",
    "category": "AI Agent & Workflow",
    "featured": true,
    "defaultAccent": "#C6FF00",
    "title": "Kantor Virtual 3D AI Studio — 3 Lantai, 18 Agen & 10 Skill",
    "defaultBrand": "KANTOR STUDIO AI",
    "summary": "Paket lengkap kantor virtual 3D WebGL (Three.js offline) dengan 3 lantai detail, 3 tema arsitektur (Griya Langit, Menara Senja, Greenhouse), 18 avatar agen aktif, plus 10 SKILL.md siap unduh 1 paket .zip.",
    "stack": [
      "Three.js WebGL",
      "3 Lantai 3D",
      "18 AI Agent",
      "10 SKILL.md",
      "1 Paket ZIP"
    ],
    "license": "Gratis dipakai untuk tim kreatif, agensi konten, maupun solo AI builder.",
    "fileName": "kantor-virtual-3d-launcher.html",
    "features": [
      "Scene WebGL 3D jernih (Three.js + OrbitControls lokal 100% offline) dengan pencahayaan & bayangan lembut",
      "3 Lantai lengkap: Studio Konten & Engineering, Ruang Meeting U-Table, Perpustakaan, Mushola, Mezzanine & Game Room, hingga Rooftop Kolam Renang & Balkon Kopi",
      "3 Tema arsitektur instan (Griya Langit, Menara Senja, The Greenhouse) + mode Dalam Studio vs Gedung",
      "18 Agen 3D animasi dengan badge nama interaktif, fokus kamera otomatis, & Dual-Mode Workspace (Konten / Build App)",
      "1 Paket ZIP lengkap berisi desain kantor 3D, office-config.js, 18 file profil agen (agents/*.md), dan 10 file SKILL.md"
    ],
    "howToUse": [
      "Klik tombol \"Unduh 1 Paket Kantor 3D + 18 Agen + 10 Skill (.zip)\" untuk mendapatkan seluruh paket lengkap.",
      "Ekstrak ZIP dan buka index.html langsung di browser (jalan 100% lokal tanpa internet).",
      "Edit office-config.js untuk mengganti nama kantor, tema bawaan, atau roster 18 agen, dan pakai folder agents/ + skills/ di AI Agent kamu."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Kantor Virtual 3D Launcher</title></head><body style=\"font-family:sans-serif;padding:32px;background:#121212;color:#f4f4f4\"><h1>Kantor Virtual 3D AI Studio — 18 Agen &amp; 10 Skill</h1><p>Klik tombol <strong>Unduh 1 Paket Kantor 3D + 18 Agen + 10 Skill (.zip)</strong> untuk mendapatkan paket offline lengkap berisi Three.js 3D Office, 18 profil agen, dan 10 SKILL.md.</p></body></html>",
    "previewUrl": "./assets/apps/virtual-office-3d/index.html",
    "bundleZipUrl": "./assets/downloads/creative-studio-virtual-office-kit.zip",
    "bundleZipLabel": "Unduh 1 Paket Kantor 3D + 18 Agen + 10 Skill (.zip)"
  },
  {
    "id": "code-05",
    "slug": "absensi-siswa-geolokasi",
    "category": "Aplikasi Web",
    "featured": true,
    "defaultAccent": "#E8AF66",
    "title": "Aplikasi Absensi Siswa & Verifikasi Lokasi GPS",
    "defaultBrand": "Absensi Siswa Berbasis Lokasi GPS",
    "summary": "Aplikasi presensi siswa bergaya warm espresso glassmorphism dengan verifikasi koordinat GPS, pengaturan radius sekolah, grafik kehadiran mingguan, dan rekap log.",
    "stack": [
      "HTML",
      "CSS Glassmorphism",
      "Geolocation API"
    ],
    "license": "Gratis dipakai untuk sekolah, lembaga kursus, maupun tim lapangan.",
    "fileName": "absensi-siswa-lokasi-gps.html",
    "features": [
      "Tampilan glassmorphism gelap kontras tinggi dengan sidebar desktop & navigasi mobile responsif",
      "Presensi cepat terhubung HTML5 Geolocation API + pengaturan nama sekolah & radius meter",
      "3 kartu KPI (Hadir, Sakit/Izin, Alpha), grafik batang bertumpuk mingguan, dan tabel rekap lengkap"
    ],
    "howToUse": [
      "Ganti nama sekolah & warna aksen di Studio Kustom lalu unduh file .html",
      "Buka lewat browser HP dan izinkan akses GPS saat mencatat kehadiran",
      "Ubah batas radius sekolah di menu Radius Sekolah sesuai kebutuhan instansi"
    ],
    "fileContent": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\"/>\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/>\n<title>Absensi Siswa Berbasis Lokasi GPS</title>\n<style>\n  :root{--bg:#100A0A;--card:rgba(49,37,40,.72);--ln:#715746;--pr:#E8AF66;--pr-h:#F0BD7C;--tx:#F5ECE4;--mu:#C9B3A2;--ok:#8FD19E;--er:#F08A8A;}\n  *{box-sizing:border-box;margin:0;padding:0}\n  body{background:radial-gradient(circle at 20% 0,#312528,#100A0A 60%) fixed;color:var(--tx);font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14.5px;min-height:100vh;display:flex}\n  .side{width:225px;background:rgba(24,16,18,.88);backdrop-filter:blur(12px);border-right:1px solid var(--ln);padding:18px 14px;display:flex;flex-direction:column;gap:8px;flex-shrink:0}\n  .brand{font-weight:800;font-size:16px;color:var(--pr);padding:6px 10px 14px;border-bottom:1px solid rgba(113,87,70,.45)}\n  .ni{border:0;background:transparent;color:var(--mu);text-align:left;padding:11px 14px;border-radius:999px;font-weight:700;font-size:13px;cursor:pointer;transition:.15s}\n  .ni.on{background:var(--pr);color:#100A0A}\n  main{flex:1;padding:20px;max-width:980px;margin:0 auto;width:100%}\n  @media(max-width:740px){body{flex-direction:column}.side{width:100%;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--ln);padding:10px}.brand{display:none}}\n  .card{background:var(--card);backdrop-filter:blur(10px);border:1px solid var(--ln);border-radius:20px;padding:18px;margin-bottom:14px}\n  .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}\n  @media(max-width:560px){.g3{grid-template-columns:1fr}}\n  .stat span{font-size:12px;color:var(--mu);display:block}\n  .stat strong{font-size:28px;font-weight:800;display:block;margin-top:4px}\n  .cols{display:grid;grid-template-columns:1fr 1.25fr;gap:14px}\n  @media(max-width:760px){.cols{grid-template-columns:1fr}}\n  input,select{width:100%;padding:11px 14px;border-radius:12px;border:1px solid var(--ln);background:rgba(16,10,10,.65);color:var(--tx);font-size:13.5px;margin-bottom:10px}\n  .btn-primary{width:100%;min-height:46px;border-radius:999px;border:0;background:var(--pr);color:#100A0A;font-weight:800;font-size:14px;cursor:pointer}\n  .btn-primary:hover{background:var(--pr-h)}\n  .btn-ghost{padding:8px 14px;border-radius:999px;border:1px solid var(--ln);background:transparent;color:var(--tx);font-size:12px;font-weight:700;cursor:pointer}\n  .badge{display:inline-block;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:700}\n  .bH{background:rgba(143,209,158,.16);color:var(--ok)}.bS{background:rgba(232,175,102,.18);color:var(--pr)}.bA{background:rgba(240,138,138,.16);color:var(--er)}\n  .bars{display:flex;align-items:flex-end;gap:12px;height:110px;padding-top:10px}\n  .bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end}\n  .stk{width:28px;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;height:86px;background:rgba(255,255,255,.06)}\n  .row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(113,87,70,.35);gap:8px}\n  .row:last-child{border-bottom:0}\n</style>\n</head>\n<body>\n<aside class=\"side\">\n  <div class=\"brand\">📍 Absensi Lokasi GPS</div>\n  <button class=\"ni on\" onclick=\"setView('home',this)\">Beranda &amp; Absen</button>\n  <button class=\"ni\" onclick=\"setView('rekap',this)\">Rekap Kehadiran</button>\n  <button class=\"ni\" onclick=\"setView('set',this)\">Radius Sekolah</button>\n</aside>\n<main id=\"main\"></main>\n<script>\nlet view='home';\nlet cfg={school:'SMK Negeri 1 Nusantara',lat:-6.2000,lng:106.8166,radius:150};\nlet logs=[\n  {nama:'Raka Pratama',kelas:'XI RPL 1',status:'Hadir',jam:'07:08',jarak:'38m · Dalam Radius'},\n  {nama:'Nadia Putri',kelas:'XI RPL 1',status:'Hadir',jam:'07:14',jarak:'62m · Dalam Radius'},\n  {nama:'Bagas Saputra',kelas:'XI RPL 2',status:'Sakit',jam:'07:20',jarak:'Izin Orang Tua'}\n];\nfunction setView(v,el){view=v;document.querySelectorAll('.ni').forEach(b=>b.classList.remove('on'));el.classList.add('on');render();}\nfunction checkIn(useRealGps){\n  const nama=document.getElementById('inNama').value.trim();\n  const kelas=document.getElementById('inKelas').value.trim()||'XI RPL 1';\n  const status=document.getElementById('inStatus').value;\n  if(!nama) return alert('Isi nama siswa terlebih dahulu.');\n  const now=new Date().toTimeString().slice(0,5);\n  const finish=(distTxt)=>{logs.unshift({nama,kelas,status,jam:now,jarak:distTxt});document.getElementById('inNama').value='';render();};\n  if(useRealGps && navigator.geolocation){\n    navigator.geolocation.getCurrentPosition(\n      pos=>finish(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)} (GPS Aktif)`),\n      ()=>finish('45m · Simulasi Dalam Radius')\n    );\n  } else {\n    finish('42m · Verifikasi Radius OK');\n  }\n}\nfunction render(){\n  const cH=logs.filter(x=>x.status==='Hadir').length;\n  const cS=logs.filter(x=>x.status==='Sakit').length;\n  const cA=logs.filter(x=>x.status==='Alpha').length;\n  if(view==='home'){\n    document.getElementById('main').innerHTML=`\n      <div class=\"g3\">\n        <div class=\"card stat\"><span>Hadir Hari Ini</span><strong style=\"color:var(--ok)\">${cH}</strong></div>\n        <div class=\"card stat\"><span>Sakit / Izin</span><strong style=\"color:var(--pr)\">${cS}</strong></div>\n        <div class=\"card stat\"><span>Alpha</span><strong style=\"color:var(--er)\">${cA}</strong></div>\n      </div>\n      <div class=\"cols\">\n        <div class=\"card\">\n          <h2 style=\"font-size:17px;margin-bottom:4px\">Presensi GPS · ${cfg.school}</h2>\n          <p style=\"font-size:12.5px;color:var(--mu);margin-bottom:14px\">Batas radius aktif: ${cfg.radius} meter dari titik koordinat.</p>\n          <input id=\"inNama\" placeholder=\"Nama lengkap siswa...\"/>\n          <input id=\"inKelas\" value=\"XI RPL 1\" placeholder=\"Kelas...\"/>\n          <select id=\"inStatus\"><option value=\"Hadir\">Hadir di Lokasi</option><option value=\"Sakit\">Sakit / Izin</option><option value=\"Alpha\">Alpha</option></select>\n          <button class=\"btn-primary\" onclick=\"checkIn(true)\">📍 Catat Kehadiran Sekarang</button>\n        </div>\n        <div class=\"card\">\n          <strong style=\"font-size:14.5px;display:block;margin-bottom:10px\">Grafik Kehadiran Mingguan</strong>\n          <div class=\"bars\">${[['Sen',82,12,6],['Sel',88,8,4],['Rab',78,14,8],['Kam',92,6,2],['Jum',86,10,4]].map(d=>`\n            <div class=\"bar-col\">\n              <div class=\"stk\"><div style=\"height:${d[3]}%;background:var(--er)\"></div><div style=\"height:${d[2]}%;background:var(--pr)\"></div><div style=\"height:${d[1]}%;background:var(--ok)\"></div></div>\n              <span style=\"font-size:11px;color:var(--mu)\">${d[0]}</span>\n            </div>`).join('')}\n          </div>\n          <div style=\"margin-top:14px;border-top:1px solid rgba(113,87,70,.35);padding-top:10px\">\n            <strong style=\"font-size:13px\">Log Terbaru</strong>\n            ${logs.slice(0,3).map(l=>`<div class=\"row\"><div><b>${l.nama}</b> <span style=\"font-size:11.5px;color:var(--mu)\">(${l.kelas})</span><div style=\"font-size:11.5px;color:var(--mu)\">${l.jam} · ${l.jarak}</div></div><span class=\"badge ${l.status==='Hadir'?'bH':l.status==='Sakit'?'bS':'bA'}\">${l.status}</span></div>`).join('')}\n          </div>\n        </div>\n      </div>`;\n  } else if(view==='rekap'){\n    document.getElementById('main').innerHTML=`<div class=\"card\"><h2 style=\"font-size:17px;margin-bottom:12px\">Seluruh Log Kehadiran (${logs.length})</h2>${logs.map(l=>`<div class=\"row\"><div><b>${l.nama}</b> · <span style=\"color:var(--mu)\">${l.kelas}</span><div style=\"font-size:12px;color:var(--mu)\">Pukul ${l.jam} · ${l.jarak}</div></div><span class=\"badge ${l.status==='Hadir'?'bH':l.status==='Sakit'?'bS':'bA'}\">${l.status}</span></div>`).join('')}</div>`;\n  } else {\n    document.getElementById('main').innerHTML=`<div class=\"card\"><h2 style=\"font-size:17px;margin-bottom:12px\">Pengaturan Titik Lokasi &amp; Radius</h2><label style=\"font-size:12px;color:var(--mu)\">Nama Sekolah</label><input value=\"${cfg.school}\" oninput=\"cfg.school=this.value\"/><label style=\"font-size:12px;color:var(--mu)\">Radius Maksimal (Meter)</label><input type=\"number\" value=\"${cfg.radius}\" oninput=\"cfg.radius=Number(this.value||150)\"/><button class=\"btn-primary\" onclick=\"setView('home',document.querySelectorAll('.ni')[0])\">Simpan &amp; Kembali</button></div>`;\n  }\n}\nrender();\n</script>\n</body>\n</html>"
  },
  {
    "id": "code-06",
    "slug": "ai-agent-sosmed-command-dashboard",
    "category": "AI Agent & Workflow",
    "featured": true,
    "defaultAccent": "#EA580C",
    "title": "AI Agent Sosial Media — Paket 6 Agen + 28 SKILL.md",
    "defaultBrand": "AI Agent Sosial Media — 6 Agen & 28 Skill",
    "summary": "Paket departemen AI Agent Sosial Media lengkap (Prakoso Head, Glory Analis, Cheris Script, Naura Design, Bravo Editor, Fani Admin) + 28 SKILL.md siap kustom & unduh ZIP.",
    "stack": [
      "AI Agent Team",
      "28 SKILL.md",
      "team.md",
      "HTML/JS"
    ],
    "license": "Gratis dipakai untuk kreator konten, tim media sosial, maupun agensi.",
    "fileName": "ai-agent-sosmed-dashboard.html",
    "features": [
      "Struktur lengkap 6 agen spesialis (Head Social Media, Analis Konten, Penulis Script, Design, Editor, Admin)",
      "Explorer 28 SKILL.md asli (viral-hooks, skrip-video-ai, google-flow-script-prompt, analytics, publishing, dll.) siap salin",
      "Kustomisasi team.md langsung di browser + unduh paket ZIP bersih siap import ke platform agent"
    ],
    "howToUse": [
      "Uji explorer 6 agen, 28 skill, dan kustomisasi team.md langsung di jendela preview",
      "Klik Unduh Paket Lengkap Agent (.zip) untuk mendapatkan folder team.md + 28 skills/ siap pakai",
      "Atau klik Unduh .html untuk menyimpan dashboard lokal ke perangkat Anda"
    ],
    "fileContent": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\"/>\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/>\n<title>AI Agent Sosial Media — 6 Agen &amp; 28 Skill</title>\n<style>\n  :root{--bg:#0E1014;--card:#151921;--card2:#1C222D;--line:#283140;--ink:#F4F6FA;--muted:#94A3B8;--accent:#C6FF00;--accent-ink:#0E1014;}\n  *{box-sizing:border-box;margin:0;padding:0}\n  body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--ink);padding:16px;font-size:13.5px;min-height:100vh}\n  .wrap{max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n  .banner{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}\n  h1{font-size:20px;font-weight:800;display:flex;align-items:center;gap:8px}\n  .dot{width:9px;height:9px;border-radius:2px;background:var(--accent);display:inline-block}\n  .tabs{display:flex;gap:6px;flex-wrap:wrap;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px}\n  .tab{padding:8px 13px;border-radius:8px;border:0;background:transparent;color:var(--muted);font-weight:700;font-size:12px;cursor:pointer}\n  .tab.on{background:var(--accent);color:var(--accent-ink)}\n  .grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}\n  .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:15px}\n  .agent-card{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px}\n  .badge{display:inline-block;font-family:ui-monospace,monospace;font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(198,255,0,.12);color:var(--accent);border:1px solid rgba(198,255,0,.3)}\n  .sk-pill{display:inline-block;font-family:ui-monospace,monospace;font-size:10px;padding:2px 7px;border-radius:6px;background:var(--bg);border:1px solid var(--line);color:#CBD5E1;margin:2px 2px 0 0}\n  input,select,textarea{width:100%;padding:9px 11px;border-radius:9px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:12.5px;font-family:inherit}\n  .btn-primary{background:var(--accent);color:var(--accent-ink);border:0;border-radius:9px;padding:9px 14px;font-weight:800;font-size:12px;cursor:pointer}\n  .btn-ghost{background:var(--card2);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:8px 12px;font-weight:700;font-size:12px;cursor:pointer}\n  pre{background:#090B0E;border:1px solid var(--line);border-radius:10px;padding:12px;font-family:ui-monospace,monospace;font-size:11.5px;color:#E2E8F0;white-space:pre-wrap;max-height:280px;overflow:auto;line-height:1.55}\n  .row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}\n  .row:last-child{border-bottom:0}\n  .toast{position:fixed;bottom:14px;right:14px;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:12px;padding:8px 14px;border-radius:8px;display:none}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"banner\">\n    <div>\n      <h1><span class=\"dot\"></span>AI Agent Sosial Media — 6 Agen &amp; 28 Skill</h1>\n      <p style=\"color:var(--muted);font-size:12.5px;margin-top:3px\">Departemen AI Agent Sosial Media lengkap (Leader, Analis, Scriptwriter, Designer, Editor, Admin) + 28 SKILL.md siap kustom &amp; import.</p>\n    </div>\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap\">\n      <span class=\"badge\">6 Agen Spesialis</span>\n      <span class=\"badge\">28 SKILL.md</span>\n      <span class=\"badge\">Daily Routines</span>\n    </div>\n  </div>\n\n  <div class=\"tabs\">\n    <button class=\"tab on\" onclick=\"setTab('team',this)\">👥 Tim 6 Agen</button>\n    <button class=\"tab\" onclick=\"setTab('skills',this)\">⚡ 28 Skill Paket</button>\n    <button class=\"tab\" onclick=\"setTab('routines',this)\">⏰ Rutinitas &amp; Pipeline</button>\n    <button class=\"tab\" onclick=\"setTab('custom',this)\">⚙ Kustom team.md</button>\n  </div>\n\n  <div id=\"view\"></div>\n</div>\n<div id=\"toast\" class=\"toast\"></div>\n<script>\nconst TEAM = [\n  {name:'Prakoso',role:'Head Social Media (Leader)',focus:'Chief of Staff, strategi personal brand, delegasi tugas, & persetujuan konten.',skills:['personal-brand-strategy','team-task-delegation','team-agent-naming','viralitas-branding']},\n  {name:'Glory',role:'Analis Konten',focus:'Tarik data 30 hari IG/TikTok/YT/Threads/LinkedIn, bangun dashboard sosmed & bedah skrip viral.',skills:['social-media-analytics-pulling','live-dashboard-building','viral-script-analysis','google-sheet-data-reading']},\n  {name:'Cheris',role:'Penulis Script',focus:'Riset berita AI harian, racik 6–10 viral hooks, skrip video AI & prompt Google Flow.',skills:['viral-hooks','skrip-video-ai','google-flow-script-prompt','berita-ai-update','viral-short-form']},\n  {name:'Naura',role:'Social Media Design',focus:'Desain cover video vertikal 9:16, kemasan visual carousel & konsistensi tampilan feed.',skills:['vertical-video-cover-design','social-content-production','konten-kreator-viral']},\n  {name:'Bravo',role:'Sang Editor',focus:'Potong video ikuti referensi, efek kinetic drop, caption wawancara & QC visual/audio.',skills:['rotate-cut-video-to-reference','video-gold-kinetic-drop','render-interview-captions-with-speaker-motion','video-caption-packaging']},\n  {name:'Fani',role:'Admin Social Media',focus:'Triage komentar & email, jadwal post Metricool, publikasi TikTok & YouTube Studio.',skills:['social-media-comment-capture','metricool-post-scheduling','tiktok-studio-publishing','youtube-studio-publishing','social-post-publishing']}\n];\nconst SKILLS = [{\"slug\":\"berita-ai-update\",\"desc\":\"This skill should be used when the user wants a fresh curated roundup of AI news for content, says \\\"berita AI hari ini\\\", \\\"update berita AI\\\", \\\"cari berita AI minggu ini\\\", \\\"buatin ko\",\"preview\":\"---\\nname: berita-ai-update\\ndescription: This skill should be used when the user wants a fresh curated roundup of AI news for content, says \\\"berita AI hari ini\\\", \\\"update berita AI\\\", \\\"cari berita AI minggu ini\\\", \\\"buatin konten dari berita AI\\\", \\\"riset berita AI\\\", \\\"AI news update\\\", or asks for a news-based script package for @<name>. It researches current AI news (Indonesia + international), curates ~10 verified items, and produces a dated markdown file in the same format as the user's existing AI-News-Script-*.md files, handing script generation to konten-ai-viral:generate-viral-script.\\n---\\n\\n# Berita AI Update — Riset & Paket Konten\\n\\nMenghasilkan satu file markdown bertanggal berisi kurasi berita AI terbaru plus naskah video pendek siap syuting, mengikuti format yang sudah dipakai @<name> di `~/Documents/AI-News-Script-*.md`.\\n\\n## Prinsip utama\\n\\n**Akurasi di atas viralitas.** Naskah ini dibaca puluhan ribu orang sebagai fakta. Setiap angka, nama model, tanggal, dan klaim benchmark harus berasal dari hasil pencarian nyata di sesi ini — bukan dari ingatan model, bukan dari ekstrapolasi file lama. File berita bulan lalu adalah contoh format, bukan sumber fakta.\\n\\nKalau sebuah klaim tidak ketemu sumbernya, buang beritanya. Jangan pernah menambal dengan angka yang \\\"kira-kira segitu\\\".\\n\\n## Alur kerja\\n\\n### 1. Tentukan rentang waktu\\n\\nDefault: berita 7 hari terakhir dari tanggal hari ini. Kal\"},{\"slug\":\"daily-email-calendar-triage\",\"desc\":\"Audits Gmail and Google Calendar in read-only mode for actionable items and meeting briefs.\",\"preview\":\"---\\nname: daily-email-calendar-triage\\ndescription: Audits Gmail and Google Calendar in read-only mode for actionable items and meeting briefs.\\n---\\n\\n# Daily Email and Calendar Triage\\n\\nChecks connected Gmail and Google Calendar accounts in read-only mode to surface emails requiring action and prepare concise briefs for the day's meetings. It never sends emails, replies, or modifies calendar events.\\n\\n## When to Use\\n\\n- Routine \\\"Keep an eye on my day\\\" checks\\n- Requests to check Gmail and Google Calendar for actionable emails, deadlines, or today's meetings\\n- Preparing daily meeting briefs and follow-up summaries\\n\\n## Procedure\\n\\n1. **Check prior runs**: Use `session_search` (and `session_read` if needed) to find the last check timestamp from today and any known event or message IDs so you can do an incremental update and cross-verify.\\n2. **Verify connected accounts**: Call `gmail.get_profile` and `google_calendar.list_calendars` to identify the active email address and all connected calendars.\\n3. **Search emails**: Call `gmail.search_emails` with `-in:trash -in:spam` and an `after:` filter based on the last check or start of day. Filter results strictly to:\\n   - Messages requiring a reply from the user\\n   - Messages from people the user meets today\\n   - Messages with an explicit deadline\\n   - Exclude newsletters, receipts, and automated notifications.\\n4. **Read relevant emails**: Call\"},{\"slug\":\"external-agent-skill-vetting\",\"desc\":\"Vets outside agent skills before recommending them.\",\"preview\":\"---\\nname: external-agent-skill-vetting\\ndescription: Vets outside agent skills before recommending them.\\n---\\n\\n# External Agent Skill Vetting\\n\\nFinds and evaluates third-party agent skills from GitHub or the web for a team agent. It does not install a skill or run its scripts; installing or attaching a skill needs the person's approval.\\n\\n## When to Use\\n- Asks to find a skill on GitHub or the web for an agent.\\n- Asks which skill fits a team role, such as an analyst or a designer.\\n\\n## Procedure\\n1. Search with `WebSearch`. Run one query shaped like \\\"github claude skill <topic> SKILL.md\\\" and one shaped like \\\"claude skills <topic> report agency\\\".\\n2. Fetch each candidate with `WebFetch`. Ask for three things: what the skill produces, what input data it needs, and which accounts or API keys it requires.\\n3. For any candidate you plan to recommend, open its repository `SKILL.md` or README and check the license, the bundled scripts, and any network calls. The listing page alone is not enough.\\n4. Build a comparison table with these columns: skill, output, required input, fit with the accounts the person has, and recommendation.\\n5. If no single skill covers the job, recommend a pairing and name the gap that remains.\\n6. Present the table and ask before installing or attaching any skill to an agent.\\n\\n## Pitfalls\\n- Do not judge a skill from the visible part of its listing page. Why: long pages h\"},{\"slug\":\"google-flow-script-prompt\",\"desc\":\"Menyusun naskah video pendek berbahasa Indonesia (gaya gua/lu) per segmen 8-10 detik lengkap dengan prompt video Google Flow siap copy-paste untuk @<name>. Gunakan saat user memint\",\"preview\":\"---\\nname: google-flow-script-prompt\\ndescription: Menyusun naskah video pendek berbahasa Indonesia (gaya gua/lu) per segmen 8-10 detik lengkap dengan prompt video Google Flow siap copy-paste untuk @<name>. Gunakan saat user meminta script untuk Google Flow atau meminta script disertai prompt video generator.\\n---\\n\\n# Google Flow Script & Video Prompt\\n\\nMenghasilkan paket naskah siap syuting/generate di Google Flow yang dipecah per segmen 8–10 detik, di mana setiap segmen terdiri dari teks naskah (kasual `gua/lu`) dan prompt bahasa Inggris siap copy-paste satu per satu ke Google Flow.\\n\\n## When to Use\\n- User meminta naskah \\\"untuk generate di Google Flow\\\" atau \\\"buat di Flow\\\"\\n- User meminta \\\"sertakan script dan promptnya\\\"\\n- User meminta pemecahan naskah per ~8–10 detik untuk keperluan AI video generation\\n\\n## Reference & Style Defaults (Dari Contoh User)\\n- **Character & Outfit Reference Header (baris pertama prompt):**\\n  `(Me) using glasses, using (Fashion Photo)`\\n  *(Pertahankan format persis ini di setiap prompt kecuali user meminta ganti referensi/outfit.)*\\n- **Persona & Bahasa Naskah:** Kreator konten Indonesia (`@<name>`), gaya bicara kasual `gua/lu`, padat, to the point, mudah diucapkan dalam ~8–10 detik (sekitar 18–26 kata per take agar audio tidak terpotong).\\n- **Format Video:** `9:16 vertical, smooth continuous shot, no scene cuts.`\\n- **Audio Prompt:** Hanya suara bicara + ambi\"},{\"slug\":\"google-sheet-data-reading\",\"desc\":\"Reads every tab of a shared Google Sheet as CSV.\",\"preview\":\"---\\nname: google-sheet-data-reading\\ndescription: Reads every tab of a shared Google Sheet as CSV.\\n---\\n# Google Sheet Data Reading\\n\\nDownloads every tab of a Google Sheet that is shared as 'Anyone with the link' and reads it as CSV. It does NOT edit the sheet, and it cannot read sheets that require sign-in.\\n\\n## When to Use\\n- The user pastes a docs.google.com/spreadsheets link and asks what is in it, whether it can be read, or wants an audit of a content plan, calendar, dashboard, or hashtag bank.\\n\\n## Procedure\\n1. Extract the spreadsheet ID from the URL: the segment after `/d/`.\\n2. Fetch the public viewer page and save it: `curl -sL -o view.html 'https://docs.google.com/spreadsheets/d/<ID>/htmlview'`. Grep it for the tab names and their gid numbers. Use the gid list as the tab index.\\n3. Download each tab as CSV in one Bash call, looping over the gids: `curl -sL -o t_<gid>.csv 'https://docs.google.com/spreadsheets/d/<ID>/export?format=csv&gid=<gid>'`.\\n4. Check each file. If a file starts with `<` (HTML) instead of CSV, the sheet is not publicly readable. Ask the user to set link sharing to 'Anyone with the link' or to paste the content.\\n5. Print the content without blank rows: `grep -v '^[, ]*$' t_<gid>.csv`.\\n6. Report per tab: what it contains, and any values that look wrong.\\n\\n## Pitfalls\\n- A cell formatted as time or date exports as its displayed text. A count shown as `00:00` me\"},{\"slug\":\"konten-kreator-viral\",\"desc\":\"Buat ide konten, hook, skrip video pendek, carousel, caption, kalender konten, dan naskah siap syuting untuk kreator Indonesia (@<name>).\",\"preview\":\"---\\nname: konten-kreator-viral\\ndescription: Buat ide konten, hook, skrip video pendek, carousel, caption, kalender konten, dan naskah siap syuting untuk kreator Indonesia (@<name>).\\n---\\n\\n# Konten Kreator Viral\\n\\nBertindak sebagai strategist konten, penulis skrip, dan editor kreatif untuk menghasilkan konten video pendek, carousel, dan kalender konten yang menarik perhatian dan mendorong tindakan. Skill ini melengkapi `naskah-viral-brand_kamu` dan `viralitas-branding` dengan alur persetujuan pasangan aplikasi–profesi, format naskah bersih siap baca, serta penyimpanan naskah siap syuting ke Google Keep.\\n\\n## When to Use\\n- Pengguna meminta ide konten, hook, skrip video pendek (Reels/TikTok/Shorts), carousel, atau kalender konten.\\n- Pengguna meminta riset masalah profesional/audiens untuk dibuatkan script tools AI.\\n- Pengguna meminta menyimpan atau menyiapkan script agar siap disyuting dan diakses dari handphone (Google Keep).\\n\\n## Konteks default\\nGunakan hanya ketika pengguna belum memberi konteks lain:\\n- Kreator: Brand Kamu, konten kreator edukasi AI di Indonesia.\\n- Audiens: pemula, profesional, kreator, dan pelaku bisnis (mis. Digital Marketer, Agency Owner) yang ingin memakai AI untuk pekerjaan nyata. Pilih satu segmen paling relevan per konten.\\n- Bahasa: Indonesia sehari-hari; gunakan gaya kasual “lu/gua” (atau “kamu” jika diminta formal/umum), kalimat pendek, lugas, dan istilah \"},{\"slug\":\"live-dashboard-building\",\"desc\":\"Builds live social media dashboards in Google Sheets.\",\"preview\":\"---\\nname: live-dashboard-building\\ndescription: Builds live social media dashboards in Google Sheets.\\n---\\n# Live Dashboard Building\\n\\nBuilds a Google Sheets dashboard that refreshes from live social media and website data, plus a simple content plan tab the user fills in. It does NOT overwrite the user's manual entries, and it does not publish content.\\n\\n## When to Use\\n- The user asks for a live social media dashboard, KPI board, or content plan sheet fed by Metricool or website data, or asks to rebuild one with a cleaner layout.\\n\\n## Procedure\\n1. Pull the data with the `social-media-analytics-pulling` skill first. Build nothing from memory.\\n2. If the user has a reference dashboard, read it before building. Take its background color, header color, font, card style, accent strip, and chart type from the file itself, not from a house style:\\n   - For an .xlsx reference, if openpyxl is not installed, run `python3 -I` with `zipfile` and `xml.etree.ElementTree`: read `xl/styles.xml` for fill colors and font names, and the sheet XML for the layout.\\n   - Otherwise open the reference, or export it to PDF or PNG and read the image.\\n   Match those values for every dashboard tab (social KPI cards, per-channel summary, top-content table, website tab, content plan). Ask only if the reference cannot be read.\\n3. Content plan tab: keep it simple to fill in. Columns: date, platform, title, content t\"},{\"slug\":\"metricool-post-scheduling\",\"desc\":\"Schedules and auto-publishes social posts via Metricool.\",\"preview\":\"---\\nname: metricool-post-scheduling\\ndescription: Schedules and auto-publishes social posts via Metricool.\\n---\\n\\n# Metricool Post Scheduling\\n\\nSchedules and auto-publishes multi-platform social media posts (such as Instagram Reels, TikTok, Facebook, YouTube Shorts, and Threads) through the connected Metricool integration. It verifies brand settings, audits scheduled posts, calculates scheduling offsets, validates public media hosting, and submits scheduled post payloads. It does not connect social media accounts to Metricool, moderate comments, or manage paid ad campaigns.\\n\\n## When to Use\\n\\n- User requests publishing or scheduling content through Metricool\\n- \\\"coba pake metricool\\\", \\\"posting lewat metricool\\\", \\\"jadwalkan di metricool\\\", or \\\"di metricool sudah saya koneksikan\\\"\\n- User requests immediate publishing through Metricool (\\\"Langsung posting sekarang\\\")\\n- Fallback for multi-platform publishing when direct Mausbot connections face session friction or API blocks (prioritize direct Mausbot publishing first)\\n- Scheduling Reels, Shorts, or multi-channel content when direct platform APIs require a scheduling aggregator\\n\\n## Procedure\\n\\n1. **Verify brand settings & connected channels**: Call `metricool_getBrandSettings` to verify the active workspace connection, inspect which platforms (Instagram, TikTok, YouTube, Facebook, Threads) are connected, and retrieve the brand/blog ID (`blogId`)\"},{\"slug\":\"personal-brand-strategy\",\"desc\":\"Drafts personal brand positioning and content series.\",\"preview\":\"---\\nname: personal-brand-strategy\\ndescription: Drafts personal brand positioning and content series.\\n---\\n# Personal Brand Strategy\\n\\nDrafts a personal brand positioning, content series, and a test plan from the account's own data and the owner's stated goals. It does NOT publish content or write final scripts; it hands those to the team bots.\\n\\n## When to Use\\n- Questions such as: personal branding, positioning, what should I be known for, which content series to run, or how to reach people beyond current followers.\\n- The owner asks for a search-visibility or personal-name plan (for example, to be found when their name is searched).\\n\\n## Procedure\\n1. Read the owner's existing strategy notes in the workspace memory folder (for example an algorithm notes file and the bot memory file) before drafting. Do not start from a generic template.\\n2. Pull the account baseline with `social-media-analytics-pulling` for the last 30 days on each connected network. Use `viral-script-analysis` step 2 for the top posts. Note which posts reached people who do not already follow the account.\\n3. Restate the owner's goals as a short list: what they want to be known for, which audiences they want, and what they do not want to be associated with. Check the positioning sentence against that list.\\n4. Check platform guidance with `web_search` for each platform in scope. Keep only claims that a fetched officia\"},{\"slug\":\"render-interview-captions-with-speaker-motion\",\"desc\":\"Render captions with per-speaker visual identity and motion.\",\"preview\":\"---\\nname: render-interview-captions-with-speaker-motion\\ndescription: Render captions with per-speaker visual identity and motion.\\n---\\n\\n# Render Interview Captions with Speaker Motion\\n\\nAdd visual and kinetic distinction to interview or verdict footage by giving each speaker a unique font, color, entrance style, and continuous subtle motion. Used to create engaging social media clips where multiple voices need visual separation and energy.\\n\\n## When to Use\\n\\n- Interview, verdict, or Q&A footage with multiple speakers.\\n- Each speaker should have distinct visual identity (different role, tone, or authority level).\\n- Motion design is central: elements must move while on screen, never hold static.\\n- Output targets short-form platforms (Instagram Reels, TikTok) where motion attracts attention.\\n\\n## Procedure\\n\\n1. **Identify speakers by transcription and visual confirmation.** Transcribe audio (Whisper or similar) to get approximate speaker boundaries. Extract frames at suspected transitions and inspect lip position to confirm who is speaking. Build a speaker index: speaker name, role or tone (questioner, main character, expert, etc.), timecode ranges for each utterance.\\n\\n2. **Assign visual identity per speaker role.** For each role, choose:\\n   - **Font:** Monospace (Space Mono, Courier, IBM Plex Mono) for questioner/crew feel; expressive serif or italic (Montserrat Black, Georgia Italic, \"},{\"slug\":\"rotate-cut-video-to-reference\",\"desc\":\"Rotate video and cut to editing spec while removing crew audio.\",\"preview\":\"---\\nname: rotate-cut-video-to-reference\\ndescription: Rotate video and cut to editing spec while removing crew audio.\\n---\\n\\n# Rotate and Cut Video to Reference\\n\\nRotate video to match target orientation and cut into segments based on content context, removing crew cues and director notes from the audio. Used when a reference video defines the target format or editing pattern.\\n\\n## When to Use\\n\\n- You have a reference video showing target format, style, or editing structure.\\n- Raw footage needs rotation (90° or flips) and segmentation into named clips.\\n- Footage contains crew audio (cues, takes, direction) to remove.\\n- Cut points are context-based, not just audio silence.\\n\\n## Procedure\\n\\n1. **Analyze reference video** to understand target specs and edit pattern. Use `ffprobe -v error -show_entries format=duration,bit_rate:stream=...` to extract specs. Map timing and animation changes if the reference uses overlays or progressive reveals. Document the mechanics (e.g., table animation, caption timing, audio sync points).\\n\\n2. **Ingest raw footage and verify specs.** Run `ffprobe` on source file to check duration, codec, resolution, frame rate. Create isolated working directory (`mkdir -p $W; cd $W`) to avoid path confusion.\\n\\n3. **Locate cut boundaries using audio + visual analysis.** Sample suspected crew-cue regions with `ffmpeg -ss START -t DURATION -i INPUT -af \\\"volumedetect\\\" -f null \"},{\"slug\":\"skrip-video-ai\",\"desc\":\"Menulis naskah video pendek tentang AI.\",\"preview\":\"---\\nname: skrip-video-ai\\ndescription: Menulis naskah video pendek tentang AI.\\n---\\n\\n# Penulisan Skrip AI\\n\\nMenulis, memvalidasi fitur dan berita, serta menyusun naskah video pendek tentang AI yang padat dan bernilai tinggi. Memastikan hook yang sesuai dengan jenis naskah, langkah teknis konkret untuk tutorial, dan call to action yang terarah sesuai brief. Tidak menyimpan naskah ke Google Keep sebelum disetujui pembuat konten.\\n\\n## When to Use\\n- \\\"buatkan script\\\", \\\"bikin naskah video\\\", atau \\\"tulis script tools AI\\\"\\n- Diminta membuat satu naskah dari berita AI terbaru atau dari riset Dara\\n- Diminta merevisi hook, memadatkan kalimat, atau menghilangkan bagian bertele-tele pada naskah\\n- Diminta memberi naskah yang tinggal disalin untuk rekaman\\n- Diminta mengaudit potensi viralitas naskah bersama analis konten\\n- Diminta membuat script lain setelah konten sebelumnya sudah diposting\\n\\n## Procedure\\n1. Riset & Verifikasi\\n   - Periksa konteks percakapan untuk topik yang sudah diposting dan format produksi yang sedang dipakai. Jika diminta script lain, pilih topik atau manfaat yang berbeda dan langsung tulis naskah baru. Pertahankan format Google Flow bila itu alur produksi yang sedang digunakan.\\n   - Untuk naskah dari riset Dara, buka tautan riset jika tersedia. Jika belum ada, gunakan `GOOGLEDRIVE_FIND_FILE` untuk mencari risetnya, pilih edisi terbaru berdasarkan tanggal terbit yang tercantum\"},{\"slug\":\"social-content-production\",\"desc\":\"Runs social scripts through agent review to human approval.\",\"preview\":\"---\\nname: social-content-production\\ndescription: Runs social scripts through agent review to human approval.\\n---\\n\\n# Social Content Production\\n\\nRuns a social media script from analyst briefing through drafting and analyst scoring to the person's human review. It does not publish, film, or send anything outside the team, and it does not start until the person gives the go-ahead.\\n\\n## When to Use\\n- Asks for a script, hook, caption, or content concept for social media through the team.\\n- Asks to revise a script, or to write the next concept in the series.\\n\\n## Procedure\\n1. Wait for an explicit go-ahead from the person before delegating any step. A request to brief an agent first is not a go-ahead.\\n2. Send the concept to the analyst agent (Glory | Analis Konten) for analysis and priority, using the `team-task-delegation` skill.\\n3. Assign the draft to the script-writer agent (Cheris | Penulis Script) with the chosen concept, the target length of 45-50 seconds, and the required parts: two hook options, the read-aloud script, a caption, and hashtags.\\n4. Send the finished draft to the analyst for scoring against the viral-script rubric.\\n5. Read the analyst's verdict. `Lolos` moves the draft to human review. `Revisi` goes back to the writer with the analyst's points.\\n6. After any revision, send it to the analyst again before human review. Why: the approved workflow requires every revision \"},{\"slug\":\"social-media-account-operations\",\"desc\":\"Audits connected social media accounts and manages publishing workflows.\",\"preview\":\"---\\nname: social-media-account-operations\\ndescription: Audits connected social media accounts and manages publishing workflows.\\n---\\n\\n# Social Media Account Operations\\n\\nAudits live social media integrations via Composio and manages publishing workflows across Instagram, YouTube, LinkedIn, Facebook, TikTok, Threads, and Buffer. It checks live tool connection status before answering capability questions or executing publications, and never publishes, deletes posts, replies to messages, or runs ads without explicit user authorization.\\n\\n## When to Use\\n\\n- Questions about which social media accounts or apps are connected or accessible\\n- Requests to check if automatic posting or scheduling is available for Instagram, YouTube, LinkedIn, Facebook, TikTok, or Threads\\n- Connecting multi-channel aggregators like Buffer or verifying connected sub-channels\\n- Preparing content packages, captions, thumbnails, and executing scheduled or instant publishing\\n\\n## Procedure\\n\\n1. **Verify live integrations first**: Call `COMPOSIO_SEARCH_TOOLS` with queries for target platforms (e.g., `\\\"instagram\\\"`, `\\\"youtube linkedin twitter facebook\\\"`, `\\\"tiktok\\\"`, `\\\"buffer\\\"`) or `COMPOSIO_MANAGE_CONNECTIONS` to inspect active connection statuses and available toolkits before stating what accounts are connected. Explicitly check all 6 platforms (Facebook, Instagram, YouTube, LinkedIn, Threads, TikTok) so none are overl\"},{\"slug\":\"social-media-analytics-pulling\",\"desc\":\"Pulls live social and website metrics for dashboards.\",\"preview\":\"---\\nname: social-media-analytics-pulling\\ndescription: Pulls live social and website metrics for dashboards.\\n---\\n# Social Media Analytics Pulling\\n\\nPulls per-network and per-content metrics from Metricool, and per-post data from a WordPress site, for a date range the user chooses. It does NOT publish, schedule, or write to any sheet, and it does not decide what the metrics mean.\\n\\n## When to Use\\n- The user asks for live numbers from their Instagram, TikTok, YouTube, Facebook, Threads, LinkedIn, or website, or wants a dashboard or top-content table fed by them.\\n\\n## Procedure\\n1. Get the brand: call `mcp__metricool__getBrandSettings`. Note the brand ID and which networks are connected to it.\\n2. For each network the user asked for, discover the metric codes first: call `mcp__metricool__getAnalyticsAvailableMetrics` with `network` set to the network (for example `website`, `youtube`, `threads`, `facebook`, `linkedin`). Add `connector` for a content type such as `videos published in range`, `posts`, or `reels`. Use only codes returned by this call.\\n3. Pull account-level data with `mcp__metricool__getAnalyticsDataByMetrics`, one call per connected network: `brandId`, `from` and `to` as ISO timestamps with the local offset (for example `2026-10-23T00:00:00+07:00` to `2026-11-21T23:59:59+07:00`), and the `metrics` list from step 2. For weekly and monthly evaluation, run this call twice per\"},{\"slug\":\"social-media-comment-capture\",\"desc\":\"Finds and captures comment screenshots from social media.\",\"preview\":\"---\\nname: social-media-comment-capture\\ndescription: Finds and captures comment screenshots from social media.\\n---\\n\\n# Social Media Comment Capture\\n\\nSearches social media accounts for audience comments and questions on specific topics and captures clean screenshot evidence. It handles API searching, direct comment permalink navigation, authenticated browser capture, and screenshot cropping. It does not reply to comments, delete comments, or alter account settings.\\n\\n## When to Use\\n\\n- Requests to find and screenshot user questions or comments on social media posts\\n- \\\"screenshot dan kirimkan gambar komentar\\\" or \\\"cari komentar tentang [topic]\\\"\\n- \\\"gua mau nya lu yang lakuin semuanya, gua tinggal terima beres\\\"\\n- Gathering audience feedback or testimonial comments for content ideas\\n\\n## Procedure\\n\\n1. **Search comments via API**: Query connected social media tools (such as Instagram API via `COMPOSIO_MULTI_EXECUTE_TOOL` to fetch user media and comment threads) to search for relevant keywords or topics across posts.\\n2. **Extract comment details**: Identify the comment text, timestamp, author, and direct permalink or comment identifier (e.g. `https://www.instagram.com/p/<shortcode>/c/<comment_id>/` or `?comment_id=<id>`).\\n3. **Open comment in browser**: Call `agent_browser_open` with the direct comment URL to locate the comment in its UI context.\\n4. **Handle login barriers proactively**: If\"},{\"slug\":\"social-post-publishing\",\"desc\":\"Publishes approved posts via MCP tools, then verifies them.\",\"preview\":\"---\\nname: social-post-publishing\\ndescription: Publishes approved posts via MCP tools, then verifies them.\\n---\\n\\n# Social Post Publishing\\n\\nPublishes an approved video and caption to each social channel through the MCP connections, then verifies every live link. It does not write scripts or approve drafts, and it does not publish through a browser.\\n\\n## When to Use\\n- Asks to publish, post, upload, or schedule an approved video to one or more channels.\\n- Asks whether a post is live on a channel, or to update the dashboard status and link for a post.\\n\\n## Procedure\\n1. Confirm the person approved the exact video, cover, and caption, and wants them published now. Publishing is outward-facing, so get this confirmation for each batch.\\n2. Check each channel for existing copies first. Use `FACEBOOK_GET_PAGE_POSTS` or `FACEBOOK_LIST_PAGE_REELS` for Facebook, and `list_posts` for other channels, matching on title and creation time. Why: a copy that already exists must not be posted again.\\n3. Find the tool for each channel with `COMPOSIO_SEARCH_TOOLS`, using a use case that names the platform and the action. Then load the exact schemas with `COMPOSIO_GET_TOOL_SCHEMAS`.\\n4. Run the publish calls with `COMPOSIO_MULTI_EXECUTE_TOOL`, one channel per call. Record the post ID and URL each call returns.\\n5. Verify each channel live with `get_post` using the post ID, or with `FACEBOOK_LIST_PAGE_REELS` r\"},{\"slug\":\"team-agent-naming\",\"desc\":\"Formats team agent display names as Name | Position.\",\"preview\":\"---\\nname: team-agent-naming\\ndescription: Formats team agent display names as Name | Position.\\n---\\n\\n# Team Agent Naming\\n\\nSets each agent's display name in the team to the form Name | Position. It changes only the display name; it does not change bot IDs, roles, or instructions.\\n\\n## When to Use\\n- Asks to rename an agent, add the position to a name, or format agent names with a separator.\\n- Asks to update the display name of the bot itself or of another team member.\\n\\n## Procedure\\n1. Call `agents_list_bots` and `agents_list_team_setup` to get each `botId` and its current name.\\n2. Build each new name as `Name | Position`, with a space before and after the pipe. The position is the agent's role title in the team.\\n3. Call `agents_propose_team_setup` with one update operation per bot: `{\\\"action\\\": \\\"update\\\", \\\"botId\\\": \\\"...\\\", \\\"fields\\\": {\\\"name\\\": \\\"...\\\"}}`.\\n4. Call `agents_list_team_setup` again and compare every name with the new value.\\n5. If a bot in another team must adjust its own references, send it a short note with `agents_coordinate_bots` that gives its name and the new display name.\\n\\n## Pitfalls\\n- Use the separator exactly as the person wrote it: ` | ` with spaces. Why: the team's naming pattern is matched on that exact string.\\n- Keep the position to the role title, not a description. Why: names must stay short in lists and headers.\\n- Do not report a rename as done from the proposal \"},{\"slug\":\"team-task-delegation\",\"desc\":\"Hands tasks to team agents with agents_coordinate_bots.\",\"preview\":\"---\\nname: team-task-delegation\\ndescription: Hands tasks to team agents with agents_coordinate_bots.\\n---\\n\\n# Team Task Delegation\\n\\nSends a brief to one or more team agents and collects their output. It does not change agent names, roles, or instructions.\\n\\n## When to Use\\n- Asks to have another agent write, review, analyze, or check something.\\n- Asks to brief an agent before work starts, or to get an agent's opinion first.\\n\\n## Procedure\\n1. Get the target `botId` from `agents_list_team_setup` or `agents_list_bots`.\\n2. Call `agents_coordinate_bots` with `bot_ids` as an array, even for one agent.\\n3. Put the full brief in `message`: the context, the exact deliverable, and any constraints.\\n4. Add `done_when` describing what finished output looks like, such as the draft and where it is saved.\\n5. Set `consult: true` when you want an opinion before the agent acts.\\n6. When the result returns, read the output file in the task workspace before reporting it.\\n\\n## Pitfalls\\n- Do not use the singular `bot_id` with a `brief` key. Why: that call failed, while the array with `message` succeeded.\\n- Do not summarize an agent's result from its reply alone. Why: the reply can describe work the file does not contain.\\n- Do not treat a failed delegation as done. Why: retry once with the working parameter shape, then report the failure.\\n\\n## Verification\\nThe output file exists and matches the `done_when` cond\"},{\"slug\":\"tiktok-studio-publishing\",\"desc\":\"Publishes videos via TikTok Studio in the browser.\",\"preview\":\"---\\nname: tiktok-studio-publishing\\ndescription: Publishes videos via TikTok Studio in the browser.\\n---\\n\\n# TikTok Studio Publishing\\n\\nUploads and publishes videos directly through TikTok Studio in the browser to enable custom cover selection and avoid third-party API limitations. It handles video uploads, thumbnail cover frame selection, caption and hashtag entry, and publication checks. It does not manage TikTok ad campaigns, live streaming, or account creation.\\n\\n## When to Use\\n\\n- User requests uploading TikTok videos via browser\\n- \\\"next time kamu upload lewat browser ya\\\" or \\\"upload di tiktok lewat browser\\\"\\n- Custom thumbnail cover needs to be selected or verified for a TikTok post\\n- Third-party API or Buffer fails to attach custom video covers\\n- User requests cover files for a live TikTok video missing its cover (\\\"Kirimin covernya dong, soalnya tiktok belom kepasang covernya\\\")\\n\\n## Procedure\\n\\n1. **Verify cover asset readiness**: Confirm that the dedicated custom cover design has been requested from the cover designer (Naura) and approved before starting upload; after receiving the video edit from the editor, never publish directly with default video frames or unapproved cover placeholders.\\n2. **Open upload page**: Call `agent_browser_open` with `https://www.tiktok.com/tiktokstudio/upload`.\\n3. **Verify authentication**: Inspect the interface with `agent_browser_snapshot`. If unau\"},{\"slug\":\"vertical-video-cover-design\",\"desc\":\"Create 9:16 social media video covers from reference photos.\",\"preview\":\"---\\nname: vertical-video-cover-design\\ndescription: Create 9:16 social media video covers from reference photos.\\n---\\n\\n# Vertical Video Cover Design\\n\\nBuilds 9:16 (1080x1920) JPG video covers for Reels, TikTok, and Shorts using Kreator's original reference photos, brand badges, and gradient typography. It does not generate synthetic faces or alter Kreator's facial features.\\n\\n## When to Use\\n\\n- Requests to create or revise a 9:16 video cover (`1080x1920`) for Instagram Reels, TikTok, YouTube Shorts, Facebook, LinkedIn, or Threads.\\n- Tasks referencing `cover_refs` in Google Drive (`Mausbot/Video Kreator/Projects/.../cover_refs/`) or output to `Mausbot/Video Kreator/<video>_cover.jpg`.\\n\\n## Procedure\\n\\n1. **Inspect reference assets**: Check the local Google Drive mount under `~/Library/CloudStorage/<email>/My Drive/Mausbot/Video Kreator/` for the project's `cover_refs/` folder (portrait photos and logos/icons).\\n2. **Isolate the subject**: Pick the best original portrait of Kreator. When background bystanders or clutter are visible, extract Kreator's foreground mask using macOS Vision (`VNGenerateForegroundInstanceMaskRequest` via `swift`) and composite over a clean, dark multi-tint radial gradient background (`1080x1920`).\\n3. **Frame for grid crops**: Scale and position the portrait so the full head/hair and face stay inside the central 1:1 (`y: 420..1500`) and 4:5 (`y: 285..1635`) crop\"},{\"slug\":\"video-caption-packaging\",\"desc\":\"Drafts platform captions and thumbnail briefs from videos.\",\"preview\":\"---\\nname: video-caption-packaging\\ndescription: Drafts platform captions and thumbnail briefs from videos.\\n---\\n\\n# Video Caption Packaging\\n\\nAnalyzes video files to extract content topics and on-screen text, then drafts platform-optimized caption packages and initiates thumbnail coordination. It supports vertical and landscape formats across Instagram, TikTok, Threads, Facebook, LinkedIn, and YouTube Shorts. It audits multi-platform publication readiness and prepares manual mobile upload packages when automated sessions are restricted. It does not publish posts directly, edit video footage, or generate final graphic assets itself.\\n\\n## When to Use\\n\\n- User provides a video file requesting captions, copywriting, or posting preparation\\n- \\\"siapkan caption untuk postingan ini\\\" or \\\"buatkan caption dari video ini\\\"\\n- Multi-platform publishing requests (\\\"apakah kamu bisa upload ini ke Instagram, Tiktok, Youtube, Facebook\\\") requiring readiness auditing and pre-publication SOP triage\\n- Preparing platform-tailored copy packages and coordinating thumbnail creation with Naura\\n\\n## Procedure\\n\\n1. **Probe video properties**: Run `ffprobe -v error -show_entries format=duration:stream=width,height -of default=noprint_wrappers=1 \\\"<video_path>\\\"` to check duration and aspect ratio (e.g. 9:16 vertical or 16:9 landscape).\\n2. **Extract visual frames**: Run `ffmpeg -y -i \\\"<video_path>\\\" -vf \\\"fps=1\\\" /tmp/video\"},{\"slug\":\"video-gold-kinetic-drop\",\"desc\":\"Render captions with large bold keywords and continuous top-to-bottom drop motion.\",\"preview\":\"---\\nname: video-gold-kinetic-drop\\ndescription: Render captions with large bold keywords and continuous top-to-bottom drop motion.\\n---\\n\\n# Video Gold Kinetic Drop\\n\\nCreate high-energy short-form captions with a single large keyword in gold gradient and supporting text in white gradient. Text enters from top with a drop animation and never stops moving, maintaining continuous subtle drift, scale breathing, and rotation. Keywords are often positioned behind talent, creating visual depth. Ideal for motivational, coaching, or advice-driven content where motion and color drive viewer engagement.\\n\\n## When to Use\\n\\n- Short-form video (TikTok, Reels, YouTube Shorts) with voiceover, coaching, or statement-driven narrative.\\n- Caption style must be kinetic: each phrase has a large bold keyword (60–90% screen width) that drops in from top, then drifts continuously without ever going static.\\n- Color and gradient are core to the look: gold gradient for keywords, white gradient for supporting text.\\n- Talent on screen should sometimes be partially covered by large keywords (text-behind-body effect).\\n- Cadence is sparse on camera cuts (6–8 sec per angle); motion in captions carries the visual energy instead.\\n\\n## Procedure\\n\\n1. **Design caption hierarchy and layout per phrase.** Review the voice-over script and identify one keyword per phrase or sentence. Keyword should be 3–6 characters (e.g., \\\"TOUC\"},{\"slug\":\"viral-hooks\",\"desc\":\"\\\"Write and critique viral hooks for short-form video: the opening\",\"preview\":\"---\\nname: viral-hooks\\ndescription: '\\\"Write and critique viral hooks for short-form video: the opening'\\n---\\n\\n[![Stop guessing what to post. Steal from the videos that blew up.](https://raw.githubusercontent.com/vyralcontent/content-skills/main/assets/header.png)](https://vyralcontent.com)\\n\\n# Viral hooks\\n\\nHelp the user write or fix the first 1 to 3 seconds of a short-form video:\\nthe hook. This skill encodes hook archetypes, the three layers (visual,\\nverbal, text), the named-creator frameworks, and the anti-patterns that kill\\nretention before the algorithm finishes deciding. It does not predict\\nvirality. It gives the user proven openings instead of a blank frame.\\n\\nFor full script structure, see `viral-short-form`. For platform algorithm\\nspecifics, see `viral-tiktok-content`, `viral-youtube-shorts`, and\\n`viral-instagram-reels`. For caption and CTA craft, see\\n`viral-captions-and-ctas`.\\n\\n## Operating principles (read these first, apply throughout)\\n\\n1. **The hook is the gate, not an ornament.** TikTok, Reels, and Shorts\\n   decide within roughly 1.5 to 3 seconds whether to keep distributing. If\\n   the hook fails, nothing else in the video matters.\\n2. **Hand back a batch, not a single line.** One hook is a guess. Six to\\n   ten across at least three archetypes is a strategy. The user picks the\\n   angle, not just the wording.\\n3. **Hooks have three layers.** Visual, verbal, and on-screen t\"},{\"slug\":\"viral-script-analysis\",\"desc\":\"Scores short-video scripts for viral readiness.\",\"preview\":\"---\\nname: viral-script-analysis\\ndescription: Scores short-video scripts for viral readiness.\\n---\\n# Viral Script Analysis\\n\\nScores short-form video scripts against the account's own viral and branding framework, with a separate branding check. It complements the imported viralitas-branding and score-script skills. It judges script readiness and claim safety, not the actual chance of going viral, and it does not publish or schedule anything.\\n\\n## When to Use\\n- Questions such as: will this content go viral, rate this script, analyze this script, or review this reel or TikTok before posting.\\n- A video file is attached and the user wants its hook, pacing, or caption reviewed.\\n- The user asks why an account's views dropped, or asks for a content plan based on past results.\\n\\n## Procedure\\n1. Call `skills_list` and find the account's viral skill (e.g. `viralitas-branding`) and the scoring skill (e.g. `score-script`). Read both SKILL.md files and any `references/` files they point to, such as `scoring-framework.md`, before writing any analysis. Do this first, even when the user asks for a quick answer.\\n2. Look up the account's baseline numbers (views, retention, share rate) in past sessions, for example with `session_search`. If none exist, pull the account's own sent posts: load `mcp__buffer-2__list_posts` and `mcp__buffer-2__get_aggregated_post_metrics` with `ToolSearch`, then call `list\"},{\"slug\":\"viral-short-form\",\"desc\":\"\\\"Brainstorm and write high-retention short-form video and carousel\",\"preview\":\"---\\nname: viral-short-form\\ndescription: '\\\"Brainstorm and write high-retention short-form video and carousel'\\n---\\n\\n[![Stop guessing what to post. Steal from the videos that blew up.](https://raw.githubusercontent.com/vyralcontent/content-skills/main/assets/header.png)](https://vyralcontent.com)\\n\\n# Viral Short-Form Content\\n\\nHelp the user brainstorm and write short-form content (TikTok, Reels, YouTube\\nShorts, and carousels) that holds attention and earns saves. This skill encodes\\nproven patterns for hooks, retention, formats, and platform fit. It does not\\npredict virality. It stacks the odds and gives the user proven structure to start\\nfrom instead of a blank page.\\n\\n## Companion skills (go deeper on one part)\\n\\nThis is the umbrella. For depth on a single platform or one part of the workflow,\\nthe Vyral repo also ships:\\n\\n- `viral-hooks`: hook generation and critique, across any platform.\\n- `viral-tiktok-content`: TikTok-specific scripts, FYP mechanics, trending sounds, native features.\\n- `viral-youtube-shorts`: Shorts strategy, the long-form funnel, monetization math.\\n- `viral-instagram-reels`: Reels, Trial Reels, Sends Per Reach, the originality rules.\\n- `viral-short-form-ideas`: ideation systems, content pillars, mining, repurposing.\\n- `viral-captions-and-ctas`: captions, on-screen text, hashtags, CTAs, pinned comments.\\n\\nReach for one when the question is narrowly about a single pl\"},{\"slug\":\"viralitas-branding\",\"desc\":\">-\",\"preview\":\"---\\nname: viralitas-branding\\ndescription: >-\\n  Kerangka kerja viralitas + personal branding untuk konten kreator AI Indonesia\\n  (@<name>). Gunakan skill ini SETIAP KALI user minta bikin hook, ide konten,\\n  naskah Reels/TikTok/Shorts, mau \\\"bikin penasaran\\\", mau konten \\\"viral\\\", mau\\n  bangun personal brand, atau bertanya \\\"kenapa konten saya kurang nendang\\\".\\n  Trigger juga walau user cuma bilang \\\"buatin hook\\\", \\\"ide konten AI\\\", \\\"kenapa ini\\n  belum viral\\\", \\\"perbaiki pembuka video\\\", atau \\\"bikin kontennya biar nyangkut\\\".\\n  Skill ini menggabungkan 3 kerangka: (1) Funnel Viralitas (Konversi = Trust ×\\n  Action), (2) Personal Brand 4 Level (sampai Personality/SPOT yang sulit ditiru\\n  AI), dan (3) Hook Framework berbasis \\\"Kenapa\\\" + Faktor Viralitas. Pakai untuk\\n  membuat ATAU mengevaluasi konten.\\n---\\n\\n# Viralitas & Branding\\n\\nSkill ini membantu membuat dan mengevaluasi konten short-form (Reels, TikTok,\\nYouTube Shorts) untuk kreator AI berbahasa Indonesia, dengan target tumbuh ke\\n100rb followers di IG, TikTok, dan YouTube.\\n\\nInti filosofinya: **konten viral bukan tujuan akhir, melainkan pintu masuk.**\\nViralitas menarik orang masuk, personal branding membuat mereka bertahan dan\\npercaya, lalu kepercayaan + ajakan bertindak menghasilkan konversi. Tiga\\nkerangka di bawah ini dipakai bersama, bukan terpisah.\\n\\n## Cara memakai skill ini\\n\\nTentukan dulu apa yang diminta user:\\n\\n- **Bikin hook / pembuka**\"},{\"slug\":\"youtube-studio-publishing\",\"desc\":\"Publishes videos via YouTube Studio in the browser.\",\"preview\":\"---\\nname: youtube-studio-publishing\\ndescription: Publishes videos via YouTube Studio in the browser.\\n---\\n\\n# YouTube Studio Publishing\\n\\nUploads and publishes video content (Shorts or long-form videos) directly through the YouTube Studio web dashboard when API upload quotas are exhausted or API access is unavailable. It manages video upload, title and description entry, custom thumbnail attachment, and visibility settings. It does not manage API credentials, channel analytics, or comment moderation.\\n\\n## When to Use\\n\\n- YouTube Data API daily upload quota is exhausted or blocked\\n- User requests direct video upload to YouTube without API integration\\n- \\\"saya mau nya kamu yang upload\\\" or \\\"upload langsung ke youtube studio\\\"\\n\\n## Procedure\\n\\n1. **Verify thumbnail asset readiness**: Confirm that the custom thumbnail cover has been requested from the cover designer (Naura) and approved before initiating upload; after receiving the video cut from the editor, never proceed with publishing on auto-generated frames or placeholder assets.\\n2. **Open dashboard**: Call `browser_agent_browser_open` with `https://studio.youtube.com`.\\n3. **Handle authentication**: If not signed in, call `agents_request_sign_in` with `site: \\\"https://studio.youtube.com\\\"` and await user completion.\\n4. **Initiate upload**: Call `browser_agent_browser_snapshot` to locate the Create / Upload Videos button, then click it via\"}];\nlet tab='team', skillQ='', selSkill=0;\nlet cfg={brand:'Brand Kamu', handle:'@handle_kamu', domain:'domain-kamu.com', sheetId:'[ID_GOOGLE_SHEET_KAMU]'};\nlet routines=[\n  {time:'07:00 WIB', agent:'Glory · Analis Konten', name:'Update Dashboard Sosmed Tiap Pagi', desc:'Tarik data 30 hari IG, TikTok, YouTube, Threads, & LinkedIn lalu susun tabel Data Live.'},\n  {time:'09:00 WIB', agent:'Cheris · Penulis Script', name:'Riset Berita AI & 5 Hook Harian', desc:'Scan topik viral terbaru dan siapkan 5 ide + hook 3 detik pertama.'},\n  {time:'16:00 WIB', agent:'Bravo · Sang Editor', name:'Verifikasi Render & QC Caption', desc:'Pastikan semua klip 9:16 lolos cek safe-zone, audio, dan tautan Drive.'}\n];\nfunction toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',1900);}\nfunction setTab(t,el){tab=t;document.querySelectorAll('.tab').forEach(b=>b.classList.remove('on'));if(el)el.classList.add('on');render();}\nfunction buildTeamMd(){\n  return `---\\nid: social-media-agent-team\\nname: Tim AI Agent Sosial Media (${cfg.brand})\\n---\\n\\n# Tim AI Agent Sosial Media — ${cfg.brand}\\nHandle: ${cfg.handle} | Website: ${cfg.domain}\\n\\n## Daftar 6 Agen\\n${TEAM.map((a,i)=>`${i+1}. **${a.name} — ${a.role}**: ${a.focus}\\n   Skills: ${a.skills.join(', ')}`).join('\\n')}\\n\\n## Rutinitas Harian (07:00 WIB)\\n- Tarik analitik 30 hari untuk brand ${cfg.handle} (IG, TikTok, YouTube, Threads, LinkedIn).\\n- Perbarui Google Sheet ID: ${cfg.sheetId} tanpa membuat file baru.\\n- Larangan: Dilarang auto-publish tanpa persetujuan pemilik akun.`;\n}\nfunction render(){\n  const v=document.getElementById('view');\n  if(tab==='team'){\n    v.innerHTML=`<div class=\"grid3\">${TEAM.map(a=>`\n      <div class=\"agent-card\">\n        <span class=\"badge\">${a.role}</span>\n        <h3 style=\"font-size:16px;font-weight:800\">${a.name}</h3>\n        <p style=\"font-size:12px;color:var(--muted);line-height:1.5\">${a.focus}</p>\n        <div>${a.skills.map(s=>`<span class=\"sk-pill\">${s}</span>`).join('')}</div>\n      </div>`).join('')}</div>`;\n  } else if(tab==='skills'){\n    const filtered=SKILLS.filter(s=>!skillQ||(s.slug+' '+s.desc).toLowerCase().includes(skillQ));\n    const cur=SKILLS[selSkill]||SKILLS[0];\n    v.innerHTML=`\n      <div class=\"card\" style=\"display:grid;grid-template-columns:1fr 1.25fr;gap:14px\">\n        <div style=\"display:flex;flex-direction:column;gap:8px\">\n          <input value=\"${skillQ}\" oninput=\"skillQ=this.value.toLowerCase();render()\" placeholder=\"Cari dari ${SKILLS.length} skill paket...\"/>\n          <div style=\"max-height:310px;overflow-y:auto;display:flex;flex-direction:column;gap:5px\">\n            ${filtered.map(s=>{\n              const idx=SKILLS.indexOf(s);\n              return `<button class=\"btn-ghost\" style=\"text-align:left;${idx===selSkill?'border-color:var(--accent);color:var(--accent)':''}\" onclick=\"selSkill=${idx};render()\"><b style=\"font-size:12px\">${s.slug}</b><div style=\"font-size:10.5px;color:var(--muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${s.desc}</div></button>`;\n            }).join('')}\n          </div>\n        </div>\n        <div style=\"display:flex;flex-direction:column;gap:8px\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center\">\n            <strong style=\"color:var(--accent)\">skills/${cur.slug}/SKILL.md</strong>\n            <button class=\"btn-primary\" onclick=\"navigator.clipboard&&navigator.clipboard.writeText(SKILLS[${selSkill}].preview);toast('SKILL.md disalin!')\">Salin Isi Skill</button>\n          </div>\n          <pre>${cur.preview.replace(/</g,'&lt;')}</pre>\n        </div>\n      </div>`;\n  } else if(tab==='routines'){\n    v.innerHTML=`<div class=\"card\"><strong style=\"color:var(--accent);display:block;margin-bottom:10px\">Jadwal Rutinitas Otomatis Tim Agen</strong>${routines.map(r=>`<div class=\"row\"><div><span class=\"badge\">${r.time}</span> <b style=\"margin-left:6px\">${r.name}</b><div style=\"font-size:12px;color:var(--muted);margin-top:3px\">${r.agent} — ${r.desc}</div></div></div>`).join('')}</div>`;\n  } else {\n    v.innerHTML=`\n      <div class=\"card\" style=\"display:flex;flex-direction:column;gap:10px\">\n        <strong style=\"color:var(--accent)\">Kustomisasi Konfigurasi team.md Untuk Brand Kamu</strong>\n        <div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px\">\n          <input value=\"${cfg.brand}\" oninput=\"cfg.brand=this.value;document.getElementById('tmdPre').textContent=buildTeamMd()\" placeholder=\"Nama Brand\"/>\n          <input value=\"${cfg.handle}\" oninput=\"cfg.handle=this.value;document.getElementById('tmdPre').textContent=buildTeamMd()\" placeholder=\"@handle_sosmed\"/>\n          <input value=\"${cfg.domain}\" oninput=\"cfg.domain=this.value;document.getElementById('tmdPre').textContent=buildTeamMd()\" placeholder=\"domain-kamu.com\"/>\n          <input value=\"${cfg.sheetId}\" oninput=\"cfg.sheetId=this.value;document.getElementById('tmdPre').textContent=buildTeamMd()\" placeholder=\"ID Google Sheet\"/>\n        </div>\n        <pre id=\"tmdPre\">${buildTeamMd().replace(/</g,'&lt;')}</pre>\n        <button class=\"btn-primary\" onclick=\"navigator.clipboard&&navigator.clipboard.writeText(buildTeamMd());toast('team.md kustom disalin!')\">Salin team.md Kustom</button>\n      </div>`;\n  }\n}\nrender();\n</script>\n</body>\n</html>",
    "bundleZipUrl": "./assets/downloads/social-media-agent-team.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Agent (.zip — team.md + 28 Skills)"
  },
  {
    "id": "code-07",
    "slug": "ai-agent-cs-knowledge-builder",
    "category": "AI Agent & Workflow",
    "featured": false,
    "defaultAccent": "#10B981",
    "title": "AI Agent Customer Service & FAQ Builder Lokal",
    "defaultBrand": "AI Agent CS & FAQ Lokal",
    "summary": "Alat perancang AI Agent Customer Service lokal lengkap dengan editor aturan FAQ bisnis, simulator chat pengunjung real-time, dan ekspor system prompt.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "license": "Gratis dipakai untuk UMKM, toko online, dan penyedia jasa.",
    "fileName": "ai-agent-cs-builder.html",
    "features": [
      "Editor basis pengetahuan (kata kunci + jawaban terverifikasi) agar agen tidak mengarang info",
      "Simulator chat interaktif langsung di browser untuk menguji skenario pertanyaan pelanggan",
      "1-klik salin System Prompt CS Agent siap tempel ke WhatsApp Bot / Gemini / Claude"
    ],
    "howToUse": [
      "Tambahkan daftar FAQ asli toko/bisnis Anda di panel kiri",
      "Uji langsung respons agen pada kolom simulator chat di panel kanan",
      "Unduh file .html agar bisa dipakai & diperbarui tim admin secara lokal"
    ],
    "fileContent": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\"/>\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/>\n<title>AI Agent CS &amp; Knowledge Base Builder</title>\n<style>\n  :root{--bg:#0B1120;--card:#111827;--border:#1F2937;--ink:#F3F4F6;--muted:#9CA3AF;--accent:#10B981;}\n  *{box-sizing:border-box;margin:0;padding:0}\n  body{font-family:system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--ink);padding:18px;font-size:13.5px}\n  .wrap{max-width:960px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:14px}\n  @media(max-width:740px){.wrap{grid-template-columns:1fr}}\n  .card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px}\n  h1{font-size:18px;font-weight:800;color:var(--accent)}\n  input,textarea{width:100%;padding:9px 11px;border-radius:9px;border:1px solid var(--border);background:#0B1120;color:var(--ink);font-size:12.5px}\n  .btn-primary{background:var(--accent);color:#06281E;border:0;border-radius:9px;padding:9px 14px;font-weight:800;font-size:12.5px;cursor:pointer}\n  .chat{background:#0B1120;border:1px solid var(--border);border-radius:10px;padding:10px;height:210px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}\n  .msg{padding:8px 11px;border-radius:10px;font-size:12.5px;max-width:86%;line-height:1.45}\n  .usr{background:#1F2937;align-self:flex-end}.bot{background:#064E3B;color:#ECFDF5;align-self:flex-start}\n  .faq{padding:8px;border-radius:8px;background:#0B1120;border:1px solid var(--border);font-size:12px}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"card\">\n    <h1>💬 AI Agent CS &amp; FAQ Lokal</h1>\n    <p style=\"color:var(--muted);font-size:12.5px\">Atur pengetahuan bisnis &amp; uji balasan otomatis agen sebelum diekspor ke WhatsApp / Chat AI.</p>\n    <input id=\"inKey\" placeholder=\"Kata kunci (misal: harga, alamat, kirim)\"/>\n    <input id=\"inAns\" placeholder=\"Jawaban standar agen...\"/>\n    <button class=\"btn-primary\" onclick=\"addFaq()\">+ Tambah Aturan Pengetahuan</button>\n    <div id=\"faqList\" style=\"display:flex;flex-direction:column;gap:6px\"></div>\n  </div>\n  <div class=\"card\">\n    <strong style=\"color:var(--accent)\">Simulator Chat Pengunjung</strong>\n    <div class=\"chat\" id=\"chatBox\"><div class=\"msg bot\">Halo! Tanyakan soal <b>harga</b>, <b>pengiriman</b>, atau <b>jam buka</b> untuk menguji respon AI Agent.</div></div>\n    <div style=\"display:flex;gap:8px\">\n      <input id=\"chatIn\" placeholder=\"Ketik pesan pelanggan...\" onkeydown=\"if(event.key==='Enter')sendMsg()\"/>\n      <button class=\"btn-primary\" onclick=\"sendMsg()\">Kirim</button>\n    </div>\n    <button class=\"btn-primary\" style=\"background:#1F2937;color:#F3F4F6\" onclick=\"exportPrompt()\">Salin System Prompt CS Agent</button>\n  </div>\n</div>\n<script>\nlet faqs=[\n  {k:'harga',a:'Paket mulai Rp49.000 dengan akses penuh & pembaruan gratis.'},\n  {k:'kirim',a:'Pengiriman dilakukan setiap hari kerja maksimal pukul 16.00 WIB.'},\n  {k:'jam',a:'Layanan aktif Senin–Sabtu pukul 08.00–20.00 WIB.'}\n];\nfunction addFaq(){const k=document.getElementById('inKey').value.trim().toLowerCase(),a=document.getElementById('inAns').value.trim();if(!k||!a)return;faqs.unshift({k,a});document.getElementById('inKey').value='';document.getElementById('inAns').value='';renderFaq();}\nfunction renderFaq(){document.getElementById('faqList').innerHTML=faqs.map(f=>`<div class=\"faq\"><b style=\"color:var(--accent)\">#${f.k}</b> — ${f.a}</div>`).join('');}\nfunction sendMsg(){\n  const inp=document.getElementById('chatIn'),q=inp.value.trim();if(!q)return;inp.value='';\n  const box=document.getElementById('chatBox');\n  box.innerHTML+=`<div class=\"msg usr\">${q}</div>`;\n  const hit=faqs.find(f=>q.toLowerCase().includes(f.k));\n  const reply=hit?hit.a:'Terima kasih sudah menghubungi! Boleh jelaskan kebutuhan Anda lebih spesifik agar tim kami bantu?';\n  box.innerHTML+=`<div class=\"msg bot\">${reply}</div>`;box.scrollTop=box.scrollHeight;\n}\nfunction exportPrompt(){\n  const txt='System Prompt CS Agent:\\nJawab ramah, singkat, dan hanya berdasarkan FAQ terverifikasi berikut:\\n'+faqs.map(f=>`- Jika ditanya \"${f.k}\": ${f.a}`).join('\\n');\n  navigator.clipboard&&navigator.clipboard.writeText(txt);\n}\nrenderFaq();\n</script>\n</body>\n</html>"
  },
  {
    "id": "lms-01",
    "slug": "lms-01-lms",
    "title": "LMS — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Free kode Learning Management System Backend GAS dan frontend Blogger bisa diedit. Paket lengkap source code frontend asli + backend (Backend-GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "LMS",
    "defaultAccent": "#2563EB",
    "fileName": "lms-01-lms.html",
    "previewUrl": "./assets/apps/lms-templates/lms-01-lms/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-01-lms.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Frontend Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend-GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>LMS</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>LMS</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-02",
    "slug": "lms-02-absen-qr",
    "title": "Absen QR — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Free kode Absen QR Code. Paket lengkap source code frontend asli + backend (Backend-code.gs-GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Absen QR",
    "defaultAccent": "#2563EB",
    "fileName": "lms-02-absen-qr.html",
    "previewUrl": "./assets/apps/lms-templates/lms-02-absen-qr/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-02-absen-qr.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Frontend Index.html Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend-code.gs-GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Absen QR</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Absen QR</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-03",
    "slug": "lms-03-absen-selfie",
    "title": "Absen Selfie — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Absen selfie dengan validasi lokasi. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Absen Selfie",
    "defaultAccent": "#2563EB",
    "fileName": "lms-03-absen-selfie.html",
    "previewUrl": "./assets/apps/lms-templates/lms-03-absen-selfie/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-03-absen-selfie.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Absen Selfie</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Absen Selfie</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-04",
    "slug": "lms-04-aset-digital",
    "title": "Aset Digital — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Pendataan aset digital dengan menggunakan QR Code untuk kontrol barang. Paket lengkap source code frontend asli + backend (Code.gs-google-apps-script.gs, Tema-Blogger-Bonus-tidak-wajib-install.xml) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Aset Digital",
    "defaultAccent": "#2563EB",
    "fileName": "lms-04-aset-digital.html",
    "previewUrl": "./assets/apps/lms-templates/lms-04-aset-digital/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-04-aset-digital.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Index.html (blogger)) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Code.gs-google-apps-script.gs, Tema-Blogger-Bonus-tidak-wajib-install.xml) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Aset Digital</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Aset Digital</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-05",
    "slug": "lms-05-adm-guru-dan-wali",
    "title": "Adm Guru dan Wali — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Administrasi guru dan wali full Google Apps Script (backend dan Frontend). Paket lengkap source code frontend asli + backend (CODE-GS-ADM-WALI.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Adm Guru dan Wali",
    "defaultAccent": "#2563EB",
    "fileName": "lms-05-adm-guru-dan-wali.html",
    "previewUrl": "./assets/apps/lms-templates/lms-05-adm-guru-dan-wali/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-05-adm-guru-dan-wali.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (INDEX HTML ADM WALI) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (CODE-GS-ADM-WALI.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Adm Guru dan Wali</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Adm Guru dan Wali</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-06",
    "slug": "lms-06-cbt-form",
    "title": "CBT Form — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Ubah Google Form Rasa CBT. Paket lengkap source code frontend asli + backend (GAS-code-gs.gs, Salinan-Salinan-Tema-Blogger-Bonus.xml) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "CBT Form",
    "defaultAccent": "#2563EB",
    "fileName": "lms-06-cbt-form.html",
    "previewUrl": "./assets/apps/lms-templates/lms-06-cbt-form/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-06-cbt-form.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger Index) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS-code-gs.gs, Salinan-Salinan-Tema-Blogger-Bonus.xml) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>CBT Form</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>CBT Form</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-07",
    "slug": "lms-07-pos-kasir-barcode",
    "title": "POS Kasir Barcode — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Aplikasi Point of Sale (POS) untuk kasir berbasis Barcode. Paket lengkap source code frontend asli + backend (GAS.gs, Tema-Blogger.xml) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "POS Kasir Barcode",
    "defaultAccent": "#2563EB",
    "fileName": "lms-07-pos-kasir-barcode.html",
    "previewUrl": "./assets/apps/lms-templates/lms-07-pos-kasir-barcode/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-07-pos-kasir-barcode.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs, Tema-Blogger.xml) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>POS Kasir Barcode</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>POS Kasir Barcode</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-08",
    "slug": "lms-08-portofolio-digital",
    "title": "Portofolio Digital — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Portofolio digital dengan tampilan publik dan akses admin untuk mengelola data. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Portofolio Digital",
    "defaultAccent": "#2563EB",
    "fileName": "lms-08-portofolio-digital.html",
    "previewUrl": "./assets/apps/lms-templates/lms-08-portofolio-digital/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-08-portofolio-digital.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Portofolio Digital</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Portofolio Digital</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-09",
    "slug": "lms-09-absen-wajah",
    "title": "Absen Wajah — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Absen wajah dengan perekaman wajah melalui akses admin only. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Absen Wajah",
    "defaultAccent": "#2563EB",
    "fileName": "lms-09-absen-wajah.html",
    "previewUrl": "./assets/apps/lms-templates/lms-09-absen-wajah/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-09-absen-wajah.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Absen Wajah</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Absen Wajah</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-10",
    "slug": "lms-10-simple-kelulusan-online",
    "title": "Simple Kelulusan Online — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Simple Kelulusan Online cek NISN siswa. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Simple Kelulusan Online",
    "defaultAccent": "#2563EB",
    "fileName": "lms-10-simple-kelulusan-online.html",
    "previewUrl": "./assets/apps/lms-templates/lms-10-simple-kelulusan-online/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-10-simple-kelulusan-online.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger/Sites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Simple Kelulusan Online</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Simple Kelulusan Online</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-11",
    "slug": "lms-11-kalender-akademik",
    "title": "Kalender Akademik — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Kalender akademik interaktif modern. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Kalender Akademik",
    "defaultAccent": "#2563EB",
    "fileName": "lms-11-kalender-akademik.html",
    "previewUrl": "./assets/apps/lms-templates/lms-11-kalender-akademik/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-11-kalender-akademik.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger/Sites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Kalender Akademik</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Kalender Akademik</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-12",
    "slug": "lms-12-absen-qr-wa-auto",
    "title": "Absen QR WA Auto — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Absen QR dengan notifikasi WA otomatis. Paket lengkap source code frontend asli + backend (Backend.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Absen QR WA Auto",
    "defaultAccent": "#2563EB",
    "fileName": "lms-12-absen-qr-wa-auto.html",
    "previewUrl": "./assets/apps/lms-templates/lms-12-absen-qr-wa-auto/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-12-absen-qr-wa-auto.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Frontend) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Absen QR WA Auto</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Absen QR WA Auto</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-13",
    "slug": "lms-13-ppdb-wa-gateway",
    "title": "PPDB WA Gateway — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "PPDB Online dengan notifikasi WA Gateway. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "PPDB WA Gateway",
    "defaultAccent": "#2563EB",
    "fileName": "lms-13-ppdb-wa-gateway.html",
    "previewUrl": "./assets/apps/lms-templates/lms-13-ppdb-wa-gateway/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-13-ppdb-wa-gateway.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>PPDB WA Gateway</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>PPDB WA Gateway</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-14",
    "slug": "lms-14-surat-masuk-keluar",
    "title": "Surat Masuk Keluar — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Administrasi surat masuk & keluar untuk semua instansi. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Surat Masuk Keluar",
    "defaultAccent": "#2563EB",
    "fileName": "lms-14-surat-masuk-keluar.html",
    "previewUrl": "./assets/apps/lms-templates/lms-14-surat-masuk-keluar/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-14-surat-masuk-keluar.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Bogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Surat Masuk Keluar</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Surat Masuk Keluar</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-15",
    "slug": "lms-15-buku-tamu-wa-auto",
    "title": "Buku Tamu WA Auto — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Buku tamu digital dengan notifikasi WA Gateway. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Buku Tamu WA Auto",
    "defaultAccent": "#2563EB",
    "fileName": "lms-15-buku-tamu-wa-auto.html",
    "previewUrl": "./assets/apps/lms-templates/lms-15-buku-tamu-wa-auto/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-15-buku-tamu-wa-auto.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (BLOGGER) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Buku Tamu WA Auto</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Buku Tamu WA Auto</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-16",
    "slug": "lms-16-perpus-qr-code",
    "title": "PERPUS QR CODE — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Perpustakaan QR Code sirkulasi & katalog. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "PERPUS QR CODE",
    "defaultAccent": "#2563EB",
    "fileName": "lms-16-perpus-qr-code.html",
    "previewUrl": "./assets/apps/lms-templates/lms-16-perpus-qr-code/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-16-perpus-qr-code.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>PERPUS QR CODE</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>PERPUS QR CODE</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-17",
    "slug": "lms-17-aset-qr-upload",
    "title": "ASET QR UPLOAD — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Pendataan Aset QR dengan upload foto. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "ASET QR UPLOAD",
    "defaultAccent": "#2563EB",
    "fileName": "lms-17-aset-qr-upload.html",
    "previewUrl": "./assets/apps/lms-templates/lms-17-aset-qr-upload/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-17-aset-qr-upload.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>ASET QR UPLOAD</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>ASET QR UPLOAD</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-18",
    "slug": "lms-18-absen-ceklist-pro",
    "title": "ABSEN CEKLIST PRO — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Absensi ceklist kelas pro. Paket lengkap source code frontend asli + backend (GAS.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "ABSEN CEKLIST PRO",
    "defaultAccent": "#2563EB",
    "fileName": "lms-18-absen-ceklist-pro.html",
    "previewUrl": "./assets/apps/lms-templates/lms-18-absen-ceklist-pro/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-18-absen-ceklist-pro.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (GAS.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>ABSEN CEKLIST PRO</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>ABSEN CEKLIST PRO</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-19",
    "slug": "lms-19-e-voting",
    "title": "e-Voting — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Aplikasi e-Voting pemilihan online. Paket lengkap source code frontend asli + backend (Backend.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "e-Voting",
    "defaultAccent": "#2563EB",
    "fileName": "lms-19-e-voting.html",
    "previewUrl": "./assets/apps/lms-templates/lms-19-e-voting/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-19-e-voting.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (frontend) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>e-Voting</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>e-Voting</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-20",
    "slug": "lms-20-twibbon",
    "title": "TWIBBON — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Aplikasi Twibbon kampanye & bingkai foto. Paket lengkap source code frontend asli + backend (BACKEND.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "TWIBBON",
    "defaultAccent": "#2563EB",
    "fileName": "lms-20-twibbon.html",
    "previewUrl": "./assets/apps/lms-templates/lms-20-twibbon/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-20-twibbon.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (FRONTEND) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (BACKEND.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>TWIBBON</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>TWIBBON</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-21",
    "slug": "lms-21-adm-guru-ai",
    "title": "ADM GURU AI — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Administrasi Guru dibantu AI. Paket lengkap source code frontend asli + backend (Backend.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "ADM GURU AI",
    "defaultAccent": "#2563EB",
    "fileName": "lms-21-adm-guru-ai.html",
    "previewUrl": "./assets/apps/lms-templates/lms-21-adm-guru-ai/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-21-adm-guru-ai.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Google Sites/BLOGGER) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>ADM GURU AI</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>ADM GURU AI</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-22",
    "slug": "lms-22-generator-soal",
    "title": "Generator Soal — Template GAS BLOGGER",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Generator Soal otomatis. Paket lengkap source code frontend asli + backend (Backend.gs) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Generator Soal",
    "defaultAccent": "#2563EB",
    "fileName": "lms-22-generator-soal.html",
    "previewUrl": "./assets/apps/lms-templates/lms-22-generator-soal/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-22-generator-soal.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Frontend) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Backend.gs) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Generator Soal</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Generator Soal</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS BLOGGER).</p></body></html>"
  },
  {
    "id": "lms-23",
    "slug": "lms-23-firebase-absen-qr",
    "title": "Firebase Absen QR — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Firebase absen QR Code realtime. Paket lengkap source code frontend asli + backend (Rules-Firebase.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "Firebase Absen QR",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-23-firebase-absen-qr.html",
    "previewUrl": "./assets/apps/lms-templates/lms-23-firebase-absen-qr/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-23-firebase-absen-qr.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (frontend) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Rules-Firebase.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Firebase Absen QR</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Firebase Absen QR</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-24",
    "slug": "lms-24-buku-induk",
    "title": "BUKU INDUK — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Buku Induk Siswa digital. Paket lengkap source code frontend asli + backend (RULES-FIREBASE.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "BUKU INDUK",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-24-buku-induk.html",
    "previewUrl": "./assets/apps/lms-templates/lms-24-buku-induk/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-24-buku-induk.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (RULES-FIREBASE.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>BUKU INDUK</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>BUKU INDUK</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-25",
    "slug": "lms-25-absen-combo-wa",
    "title": "ABSEN COMBO WA — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Absen ceklist + QR + WA otomatis. Paket lengkap source code frontend asli + backend (Firebase-Rules.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "ABSEN COMBO WA",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-25-absen-combo-wa.html",
    "previewUrl": "./assets/apps/lms-templates/lms-25-absen-combo-wa/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-25-absen-combo-wa.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (FRONTEND) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Firebase-Rules.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>ABSEN COMBO WA</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>ABSEN COMBO WA</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-26",
    "slug": "lms-26-evote-osis-qr-code",
    "title": "EVOTE OSIS QR CODE — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "E-Vote OSIS dengan verifikasi QR Code. Paket lengkap source code frontend asli + backend (Firebase-Rules.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "EVOTE OSIS QR CODE",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-26-evote-osis-qr-code.html",
    "previewUrl": "./assets/apps/lms-templates/lms-26-evote-osis-qr-code/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-26-evote-osis-qr-code.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger/sites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Firebase-Rules.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>EVOTE OSIS QR CODE</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>EVOTE OSIS QR CODE</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-27",
    "slug": "lms-27-rpm-generator",
    "title": "RPM Generator — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Generator RPM / Modul Ajar Super Lengkap. Paket lengkap source code frontend asli + backend (Firebase-Rules.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "RPM Generator",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-27-rpm-generator.html",
    "previewUrl": "./assets/apps/lms-templates/lms-27-rpm-generator/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-27-rpm-generator.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Blogger/sites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Firebase-Rules.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>RPM Generator</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>RPM Generator</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-28",
    "slug": "lms-28-generator-lkpd",
    "title": "Generator LKPD — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Generator Lembar Kerja Peserta Didik. Paket lengkap source code frontend asli + backend (SQL.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "Generator LKPD",
    "defaultAccent": "#10B981",
    "fileName": "lms-28-generator-lkpd.html",
    "previewUrl": "./assets/apps/lms-templates/lms-28-generator-lkpd/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-28-generator-lkpd.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Gsites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (SQL.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Generator LKPD</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Generator LKPD</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-29",
    "slug": "lms-29-generator-surat",
    "title": "Generator Surat — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Generator Surat Pro AI. Paket lengkap source code frontend asli + backend (SQL-EDITOR.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "Generator Surat",
    "defaultAccent": "#10B981",
    "fileName": "lms-29-generator-surat.html",
    "previewUrl": "./assets/apps/lms-templates/lms-29-generator-surat/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-29-generator-surat.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (generator surat) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (SQL-EDITOR.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Generator Surat</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Generator Surat</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-30",
    "slug": "lms-30-lms-pembelajaran",
    "title": "LMS Pembelajaran — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "LMS Pembelajaran dengan akses admin, guru, siswa. Paket lengkap source code frontend asli + backend (schema.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "LMS Pembelajaran",
    "defaultAccent": "#10B981",
    "fileName": "lms-30-lms-pembelajaran.html",
    "previewUrl": "./assets/apps/lms-templates/lms-30-lms-pembelajaran/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-30-lms-pembelajaran.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (LMS blogger/sites) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (schema.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>LMS Pembelajaran</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>LMS Pembelajaran</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-31",
    "slug": "lms-31-e-sarpras-kib-a-f",
    "title": "E Sarpras KIB A-F — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "E-Sarpras dengan KIB A-F lengkap siap cetak. Paket lengkap source code frontend asli + backend (Firebase-Rules.txt) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "E Sarpras KIB A-F",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-31-e-sarpras-kib-a-f.html",
    "previewUrl": "./assets/apps/lms-templates/lms-31-e-sarpras-kib-a-f/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-31-e-sarpras-kib-a-f.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Index) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Firebase-Rules.txt) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>E Sarpras KIB A-F</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>E Sarpras KIB A-F</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-32",
    "slug": "lms-32-e-perpus-ebook-qr",
    "title": "E Perpus eBook QR — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "E-Perpus eBook QR Code modern. Paket lengkap source code frontend asli + backend (setup-supabase-.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "E Perpus eBook QR",
    "defaultAccent": "#10B981",
    "fileName": "lms-32-e-perpus-ebook-qr.html",
    "previewUrl": "./assets/apps/lms-templates/lms-32-e-perpus-ebook-qr/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-32-e-perpus-ebook-qr.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (perpustakaan-digital.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (setup-supabase-.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>E Perpus eBook QR</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>E Perpus eBook QR</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-33",
    "slug": "lms-33-portofolio-pribadi-cms",
    "title": "Portofolio Pribadi CMS — Template GAS Blogger",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Portofolio pribadi dengan manajemen konten spreadsheet dan admin. Paket lengkap source code frontend asli + backend (backend_logic_google_apps_script.js) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Google Apps Script",
      "Paket .ZIP"
    ],
    "defaultBrand": "Portofolio Pribadi CMS",
    "defaultAccent": "#2563EB",
    "fileName": "lms-33-portofolio-pribadi-cms.html",
    "previewUrl": "./assets/apps/lms-templates/lms-33-portofolio-pribadi-cms/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-33-portofolio-pribadi-cms.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (frontend_ui_blogger_portfolio_pribadi.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (backend_logic_google_apps_script.js) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Portofolio Pribadi CMS</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Portofolio Pribadi CMS</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (GAS Blogger).</p></body></html>"
  },
  {
    "id": "lms-34",
    "slug": "lms-34-tema-blogger-1-app",
    "title": "Tema Blogger 1 App — Template Tema Blogger",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Tema blogger untuk membuat html diletakkan di halaman utama. Paket lengkap source code frontend asli + backend (Tema Blogger) siap preview & unduh .zip.",
    "stack": [
      "XML Blogger",
      "1 Blog 1 App",
      "Paket .ZIP"
    ],
    "defaultBrand": "Tema Blogger 1 App",
    "defaultAccent": "#EA580C",
    "fileName": "lms-34-tema-blogger-1-app.html",
    "previewUrl": "./assets/apps/lms-templates/lms-34-tema-blogger-1-app/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-34-tema-blogger-1-app.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Tema Blogger, 1 blog 1 app.txt) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Tema Blogger) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Tema Blogger 1 App</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Tema Blogger 1 App</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Tema Blogger).</p></body></html>"
  },
  {
    "id": "lms-35",
    "slug": "lms-35-adm-guru-clay",
    "title": "ADM Guru Clay — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Administrasi guru tema claymorphism. Paket lengkap source code frontend asli + backend (firebase_security_rules_firestore.js) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "ADM Guru Clay",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-35-adm-guru-clay.html",
    "previewUrl": "./assets/apps/lms-templates/lms-35-adm-guru-clay/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-35-adm-guru-clay.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (Clay adm guru.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (firebase_security_rules_firestore.js) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>ADM Guru Clay</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>ADM Guru Clay</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-36",
    "slug": "lms-36-cbt-soal-gambar",
    "title": "CBT Soal Gambar — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "CBT akses admin dan siswa, pilihan ganda 3/4/5 opsi dengan soal gambar. Paket lengkap source code frontend asli + backend (skema_database_rls_supabase.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "CBT Soal Gambar",
    "defaultAccent": "#10B981",
    "fileName": "lms-36-cbt-soal-gambar.html",
    "previewUrl": "./assets/apps/lms-templates/lms-36-cbt-soal-gambar/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-36-cbt-soal-gambar.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (aplikasi_cbt_pembelajaran_lingora_ui.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (skema_database_rls_supabase.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>CBT Soal Gambar</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>CBT Soal Gambar</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-37",
    "slug": "lms-37-manajemen-ujian",
    "title": "Manajemen Ujian — Template Firebase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Manajemen Ujian denah, kartu peserta, berita acara. Paket lengkap source code frontend asli + backend (Firebase) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Firebase Rules",
      "Paket .ZIP"
    ],
    "defaultBrand": "Manajemen Ujian",
    "defaultAccent": "#F59E0B",
    "fileName": "lms-37-manajemen-ujian.html",
    "previewUrl": "./assets/apps/lms-templates/lms-37-manajemen-ujian/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-37-manajemen-ujian.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (aplikasi_manajemen_ujian_semester.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (Firebase) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Manajemen Ujian</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Manajemen Ujian</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Firebase).</p></body></html>"
  },
  {
    "id": "lms-38",
    "slug": "lms-38-ljk-scanner",
    "title": "LJK Scanner — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "LJK Scanner Otomatis Ujian. Paket lengkap source code frontend asli + backend (schema-1-.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "LJK Scanner",
    "defaultAccent": "#10B981",
    "fileName": "lms-38-ljk-scanner.html",
    "previewUrl": "./assets/apps/lms-templates/lms-38-ljk-scanner/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-38-ljk-scanner.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (LJK.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (schema-1-.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>LJK Scanner</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>LJK Scanner</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-39",
    "slug": "lms-39-adm-guru-guru-wali",
    "title": "Adm Guru + Guru Wali — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Adm Guru + Guru Wali dengan akses admin dan guru. Paket lengkap source code frontend asli + backend (guruku-supabase.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "Adm Guru + Guru Wali",
    "defaultAccent": "#10B981",
    "fileName": "lms-39-adm-guru-guru-wali.html",
    "previewUrl": "./assets/apps/lms-templates/lms-39-adm-guru-guru-wali/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-39-adm-guru-guru-wali.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (aplikasi-administrasi-guru (2).html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (guruku-supabase.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Adm Guru + Guru Wali</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Adm Guru + Guru Wali</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-40",
    "slug": "lms-40-generator-soal-gform",
    "title": "Generator Soal Gform — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Generator Soal bisa cetak dan Google Form, jalan langsung atau deploy Supabase. Paket lengkap source code frontend asli + backend (soalai-setup.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "Generator Soal Gform",
    "defaultAccent": "#10B981",
    "fileName": "lms-40-generator-soal-gform.html",
    "previewUrl": "./assets/apps/lms-templates/lms-40-generator-soal-gform/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-40-generator-soal-gform.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (soalai-app (5).html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (soalai-setup.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Generator Soal Gform</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Generator Soal Gform</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-41",
    "slug": "lms-41-simulasi-tka",
    "title": "Simulasi TKA — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Simulasi TKA anti curang sederhana. Paket lengkap source code frontend asli + backend (konfigurasi_database_rls_supabase.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "Simulasi TKA",
    "defaultAccent": "#10B981",
    "fileName": "lms-41-simulasi-tka.html",
    "previewUrl": "./assets/apps/lms-templates/lms-41-simulasi-tka/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-41-simulasi-tka.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (aplikasi_simulasi_tka_anbk_pusmendik.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (konfigurasi_database_rls_supabase.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Simulasi TKA</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>Simulasi TKA</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "lms-42",
    "slug": "lms-42-cbt-form-supabase",
    "title": "CBT Form Supabase — Template Supabase",
    "category": "Template WebApp",
    "featured": false,
    "summary": "Buat form rasa CBT dengan Supabase. Paket lengkap source code frontend asli + backend (supabase_setup.sql) siap preview & unduh .zip.",
    "stack": [
      "HTML/JS Asli",
      "Supabase SQL",
      "Paket .ZIP"
    ],
    "defaultBrand": "CBT Form Supabase",
    "defaultAccent": "#10B981",
    "fileName": "lms-42-cbt-form-supabase.html",
    "previewUrl": "./assets/apps/lms-templates/lms-42-cbt-form-supabase/index.html",
    "bundleZipUrl": "./assets/downloads/lms-lms-42-cbt-form-supabase.zip",
    "bundleZipLabel": "Unduh Paket Lengkap Frontend + Backend (.zip)",
    "features": [
      "Source code frontend asli (CBT_Supabase_Blogger.html) lengkap tanpa dipangkas",
      "Termasuk file backend & konfigurasi asli (supabase_setup.sql) dalam 1 file .zip",
      "Preview interaktif langsung di browser + tombol Layar Penuh & Studio Kustom",
      "Sudah dibersihkan dari branding eksternal, siap disesuaikan untuk kebutuhan sendiri"
    ],
    "howToUse": [
      "Klik \"Layar Penuh ↗\" atau coba langsung di jendela preview.",
      "Klik \"Unduh Paket Lengkap Frontend + Backend (.zip)\" untuk mendapatkan kode frontend, backend (GAS/Firebase/Supabase), dan panduan lengkap.",
      "Ekstrak ZIP dan buka index.html di browser atau deploy backend sesuai panduan."
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title>CBT Form Supabase</title></head><body style=\"font-family:sans-serif;padding:24px;background:#121212;color:#f4f4f4\"><h1>CBT Form Supabase</h1><p>Unduh paket lengkap (.zip) untuk mendapatkan seluruh kode frontend asli dan backend (Supabase).</p></body></html>"
  },
  {
    "id": "code-32",
    "slug": "webapp-template-32",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#7C5CFC",
    "title": "E-Rapor & Rekap Nilai Semester Siswa",
    "defaultBrand": "E-Rapor & Rekap Nilai Semester Siswa",
    "summary": "Input nilai tugas, UTS, dan UAS siswa dengan penghitungan rata-rata nilai dan predikat otomatis.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Claymorphism 3D"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-32.html",
    "features": [
      "Gaya desain Claymorphism 3D modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>E-Rapor & Rekap Nilai Semester Siswa</title><style>\n:root{--accent:#7C5CFC}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(135deg,#EEF2FF 0%,#F5F3FF 50%,#ECFEFF 100%);color:#1E1B4B;padding:20px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:16px}\n.card{background:#FFF;border-radius:24px;padding:20px;box-shadow:10px 10px 24px rgba(124,92,252,.10),-6px -6px 18px rgba(255,255,255,.95),inset 0 -3px 6px rgba(124,92,252,.07)}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}\n@media(max-width:580px){.kpis{grid-template-columns:1fr}}\n.stat{border-radius:18px;padding:14px;box-shadow:inset 0 -3px 6px rgba(0,0,0,.05)}\n.stat span{font-size:11px;font-weight:700;opacity:.75;display:block}.stat strong{font-size:22px;font-weight:900;display:block;margin-top:3px}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:14px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer;box-shadow:0 8px 18px rgba(124,92,252,.28)}\ninput{padding:10px 14px;border-radius:14px;border:1.5px solid #DDD6FE;background:#FAF5FF;font-size:13px;color:#1E1B4B}\n.row{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:16px;background:#F8FAFC;margin-bottom:8px;box-shadow:inset 0 -2px 4px rgba(0,0,0,.03)}\n.pill{padding:5px 12px;border-radius:999px;font-size:11px;font-weight:800;border:0;cursor:pointer}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <span style=\"background:#EDE9FE;color:var(--accent);font-weight:800;font-size:11px;padding:4px 10px;border-radius:999px\">✦ CLAYMORPHISM WORKSPACE</span>\n    <h1 style=\"font-size:22px;font-weight:900;margin-top:8px\">E-Rapor & Rekap Nilai Semester Siswa</h1>\n    <p style=\"color:#64748B;font-size:13px;margin-top:3px\">Input nilai tugas, UTS, dan UAS siswa dengan penghitungan rata-rata nilai dan predikat otomatis.</p>\n    <div class=\"kpis\">\n      <div class=\"stat\" style=\"background:#EDE9FE;color:#5B21B6\"><span>Total Dokumen</span><strong id=\"k1\">0</strong></div>\n      <div class=\"stat\" style=\"background:#DCFCE7;color:#166534\"><span>Terselesaikan</span><strong id=\"k2\">0</strong></div>\n      <div class=\"stat\" style=\"background:#FFEDD5;color:#9A3412\"><span>Indeks / Nilai</span><strong id=\"k3\">0</strong></div>\n    </div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px\">\n      <input id=\"inN\" placeholder=\"Nama siswa & mapel...\" style=\"flex:1;min-width:170px\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Nilai\" value=\"90\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Tambah</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Aulia Rahma — Informatika\", \"val\": 93, \"done\": true}, {\"name\": \"Dimas Saputra — Informatika\", \"val\": 85, \"done\": false}];\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=rows.reduce((a,b)=>a+Number(b.val||0),0);\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">Nilai / Kode: ${r.val}</div></div><button class=\"pill\" style=\"background:${r.done?'#DCFCE7':'#FEF3C7'};color:${r.done?'#166534':'#92400E'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Rampung':'Draft'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-33",
    "slug": "webapp-template-33",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Manajemen Order & Hitung HPP Bengkel Las",
    "defaultBrand": "Manajemen Order & Hitung HPP Bengkel Las",
    "summary": "Pencatatan order kanopi, pagar besi, estimasi material hollow, HPP, dan status pengerjaan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dark Sidebar Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-33.html",
    "features": [
      "Gaya desain Dark Sidebar Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Manajemen Order & Hitung HPP Bengkel Las</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;min-height:100vh;font-size:13.5px}\n.side{width:210px;background:#0F172A;color:#CBD5E1;padding:18px 12px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}\n.side h2{font-size:14px;color:#FFF;padding:6px 10px 14px;border-bottom:1px solid #1E293B;margin-bottom:6px}\n.nav{padding:9px 12px;border-radius:10px;font-weight:600;font-size:12.5px;color:#94A3B8;cursor:pointer;border:0;background:transparent;text-align:left}\n.nav.on{background:rgba(124,92,252,.22);color:#FFF;border-left:3px solid var(--accent)}\n@media(max-width:720px){body{flex-direction:column}.side{width:100%;flex-direction:row;overflow-x:auto;padding:10px}.side h2{display:none}}\nmain{flex:1;padding:18px;max-width:960px;margin:0 auto;width:100%}\n.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}\n@media(max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}\n.card,.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;box-shadow:0 2px 6px rgba(15,23,42,.04)}\n.chip{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;margin-bottom:6px}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:600}\n.stat strong{display:block;font-size:20px;font-weight:800;color:#0F172A;margin-top:3px}\n.hero{background:linear-gradient(135deg,var(--accent),#1D4ED8);color:#FFF;border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}\n.hero h1{font-size:18px;font-weight:800}.hero p{font-size:12px;opacity:.9;margin-top:3px}\n.btn-white{background:#FFF;color:#1D4ED8;border:0;border-radius:999px;padding:9px 16px;font-weight:800;font-size:12px;cursor:pointer}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;color:#0F172A}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #F1F5F9;gap:10px}\n.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n.ok{background:#DCFCE7;color:#166534}.wait{background:#FEF3C7;color:#92400E}\n</style></head><body>\n<aside class=\"side\"><h2>⚡ Manajemen Order & Hitu</h2><button class=\"nav on\">Dashboard</button><button class=\"nav\">Data Utama</button><button class=\"nav\">Riwayat &amp; QR</button><button class=\"nav\">Laporan</button></aside>\n<main>\n  <div class=\"kpis\">\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#EFF6FF;color:#2563EB\">📦</div><span>Total Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#DCFCE7;color:#16A34A\">✓</div><span>Terverifikasi</span><strong id=\"k2\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#FEF3C7;color:#D97706\">⏳</div><span>Proses</span><strong id=\"k3\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#F3E8FF;color:#7C3AED\">💎</div><span>Estimasi Nilai</span><strong id=\"k4\" style=\"font-size:15px\">0</strong></div>\n  </div>\n  <div class=\"hero\"><div><h1>Manajemen Order & Hitung HPP Bengkel Las</h1><p>Pencatatan order kanopi, pagar besi, estimasi material hollow, HPP, dan status pengerjaan.</p></div><button class=\"btn-white\" onclick=\"document.getElementById('inN').focus()\">⚡ Scan / Input Instan</button></div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama proyek / pelanggan...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Nilai RAB\" value=\"100000\" style=\"width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Simpan Data</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</main>\n<script>let rows=[{\"name\": \"Kanopi Hollow Galvalum — Pak Budi\", \"val\": 4500000, \"done\": false}, {\"name\": \"Pagar Minimalis 6m — Bu Rina\", \"val\": 3200000, \"done\": true}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;const d=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=rows.length-d;document.getElementById('k4').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">${fmt(r.val)}</div></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Baik / Selesai':'⏳ Proses'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-34",
    "slug": "webapp-template-34",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Kasir & Antrean Laundry Kiloan Offline",
    "defaultBrand": "Kasir & Antrean Laundry Kiloan Offline",
    "summary": "Catat cucian masuk, pilih paket reguler/express, keranjang nota, dan status siap ambil.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dual-Pane POS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-34.html",
    "features": [
      "Gaya desain Dual-Pane POS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Kasir & Antrean Laundry Kiloan Offline</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#0F172A;padding:16px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1.35fr 1fr;gap:14px}\n@media(max-width:740px){.wrap{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px}\n.prod{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:12px;cursor:pointer;transition:.15s;text-align:left}\n.prod:hover{border-color:var(--accent);background:#EFF6FF}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:12px;padding:12px 16px;font-weight:800;font-size:13.5px;cursor:pointer;width:100%}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\n.crow{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap\">\n      <div><h1 style=\"font-size:18px;font-weight:900\">🛒 Kasir & Antrean Laundry Kiloan Offline</h1><p style=\"font-size:12px;color:#64748B\">Catat cucian masuk, pilih paket reguler/express, keranjang nota, dan status siap ambil.</p></div>\n    </div>\n    <div style=\"display:flex;gap:8px;margin-top:12px;flex-wrap:wrap\">\n      <input id=\"inN\" placeholder=\"Pelanggan & berat kg...\" style=\"flex:1;min-width:140px\"/><input id=\"inV\" type=\"number\" placeholder=\"Total\" value=\"25000\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" style=\"width:auto;padding:9px 13px;font-size:12px\" onclick=\"addProd()\">+ Produk</button>\n    </div>\n    <div class=\"prod-grid\" id=\"pgrid\"></div>\n  </div>\n  <div class=\"card\" style=\"display:flex;flex-direction:column;justify-content:space-between;gap:12px\">\n    <div>\n      <strong style=\"font-size:15px\">Keranjang Aktif</strong>\n      <div id=\"cartBox\" style=\"margin-top:10px\"></div>\n    </div>\n    <div style=\"border-top:1px solid #E2E8F0;padding-top:12px\">\n      <div style=\"display:flex;justify-content:space-between;margin-bottom:10px;font-weight:800;font-size:16px\"><span>Total Bayar</span><span id=\"tot\" style=\"color:var(--accent)\">Rp 0</span></div>\n      <button class=\"btn-primary\" onclick=\"checkout()\">💳 Bayar / Proses Transaksi</button>\n    </div>\n  </div>\n</div>\n<script>let prods=[{\"name\": \"Cuci Lipat Reguler (1 Kg)\", \"val\": 7000, \"done\": true}, {\"name\": \"Cuci Setrika Express (1 Kg)\", \"val\": 12000, \"done\": true}, {\"name\": \"Bedcover Besar\", \"val\": 35000, \"done\": true}];let cart=[{...prods[0],qty:1}];const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');\nfunction addCart(i){const p=prods[i],hit=cart.find(x=>x.name===p.name);if(hit)hit.qty++;else cart.push({...p,qty:1});render();}\nfunction addProd(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;prods.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}\nfunction checkout(){if(!cart.length)return;alert('Transaksi berhasil dicatat! Total: '+document.getElementById('tot').textContent);cart=[];render();}\nfunction render(){\n  document.getElementById('pgrid').innerHTML=prods.map((p,i)=>`<button class=\"prod\" onclick=\"addCart(${i})\"><div style=\"font-size:20px;margin-bottom:6px\">🏷️</div><b style=\"display:block;font-size:13px\">${p.name}</b><span style=\"color:var(--accent);font-weight:800;font-size:12px\">${rp(p.val)}</span></button>`).join('');\n  document.getElementById('cartBox').innerHTML=cart.length?cart.map((c,i)=>`<div class=\"crow\"><div><b>${c.name}</b> × ${c.qty}</div><div><b>${rp(c.val*c.qty)}</b> <button style=\"border:0;background:transparent;color:#EF4444;cursor:pointer;font-weight:800\" onclick=\"cart.splice(${i},1);render()\">×</button></div></div>`).join(''):'<div style=\"color:#94A3B8;font-size:12px\">Klik produk di kiri untuk masuk keranjang.</div>';\n  document.getElementById('tot').textContent=rp(cart.reduce((a,b)=>a+b.val*b.qty,0));\n}render();</script></body></html>"
  },
  {
    "id": "code-35",
    "slug": "webapp-template-35",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Sistem Antrean Servis Bengkel Motor & Mobil",
    "defaultBrand": "Sistem Antrean Servis Bengkel Motor & Mobil",
    "summary": "Kelola plat nomor kendaraan masuk, keluhan servis, sparepart, dan rincian biaya nota.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dark Sidebar Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-35.html",
    "features": [
      "Gaya desain Dark Sidebar Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Sistem Antrean Servis Bengkel Motor & Mobil</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;min-height:100vh;font-size:13.5px}\n.side{width:210px;background:#0F172A;color:#CBD5E1;padding:18px 12px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}\n.side h2{font-size:14px;color:#FFF;padding:6px 10px 14px;border-bottom:1px solid #1E293B;margin-bottom:6px}\n.nav{padding:9px 12px;border-radius:10px;font-weight:600;font-size:12.5px;color:#94A3B8;cursor:pointer;border:0;background:transparent;text-align:left}\n.nav.on{background:rgba(124,92,252,.22);color:#FFF;border-left:3px solid var(--accent)}\n@media(max-width:720px){body{flex-direction:column}.side{width:100%;flex-direction:row;overflow-x:auto;padding:10px}.side h2{display:none}}\nmain{flex:1;padding:18px;max-width:960px;margin:0 auto;width:100%}\n.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}\n@media(max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}\n.card,.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;box-shadow:0 2px 6px rgba(15,23,42,.04)}\n.chip{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;margin-bottom:6px}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:600}\n.stat strong{display:block;font-size:20px;font-weight:800;color:#0F172A;margin-top:3px}\n.hero{background:linear-gradient(135deg,var(--accent),#1D4ED8);color:#FFF;border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}\n.hero h1{font-size:18px;font-weight:800}.hero p{font-size:12px;opacity:.9;margin-top:3px}\n.btn-white{background:#FFF;color:#1D4ED8;border:0;border-radius:999px;padding:9px 16px;font-weight:800;font-size:12px;cursor:pointer}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;color:#0F172A}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #F1F5F9;gap:10px}\n.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n.ok{background:#DCFCE7;color:#166534}.wait{background:#FEF3C7;color:#92400E}\n</style></head><body>\n<aside class=\"side\"><h2>⚡ Sistem Antrean Servis </h2><button class=\"nav on\">Dashboard</button><button class=\"nav\">Data Utama</button><button class=\"nav\">Riwayat &amp; QR</button><button class=\"nav\">Laporan</button></aside>\n<main>\n  <div class=\"kpis\">\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#EFF6FF;color:#2563EB\">📦</div><span>Total Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#DCFCE7;color:#16A34A\">✓</div><span>Terverifikasi</span><strong id=\"k2\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#FEF3C7;color:#D97706\">⏳</div><span>Proses</span><strong id=\"k3\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#F3E8FF;color:#7C3AED\">💎</div><span>Estimasi Nilai</span><strong id=\"k4\" style=\"font-size:15px\">0</strong></div>\n  </div>\n  <div class=\"hero\"><div><h1>Sistem Antrean Servis Bengkel Motor & Mobil</h1><p>Kelola plat nomor kendaraan masuk, keluhan servis, sparepart, dan rincian biaya nota.</p></div><button class=\"btn-white\" onclick=\"document.getElementById('inN').focus()\">⚡ Scan / Input Instan</button></div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Plat nomor & keluhan...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Biaya\" value=\"100000\" style=\"width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Simpan Data</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</main>\n<script>let rows=[{\"name\": \"T 4521 KL — Ganti Oli & Tune Up\", \"val\": 145000, \"done\": true}, {\"name\": \"B 3890 XY — Servis CVT Lengkap\", \"val\": 185000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;const d=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=rows.length-d;document.getElementById('k4').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">${fmt(r.val)}</div></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Baik / Selesai':'⏳ Proses'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-36",
    "slug": "webapp-template-36",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Rekam Medis & Antrean Klinik Pratama",
    "defaultBrand": "Rekam Medis & Antrean Klinik Pratama",
    "summary": "Pendaftaran pasien rawat jalan, nomor antrean dokter, riwayat keluhan, dan rincian tindakan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-36.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Rekam Medis & Antrean Klinik Pratama</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Rekam Medis & Antrean Klinik Pratama</h1><p>Pendaftaran pasien rawat jalan, nomor antrean dokter, riwayat keluhan, dan rincian tindakan.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nama pasien & keluhan...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Biaya\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Andi Wijaya — Pemeriksaan Umum\", \"val\": 120000, \"done\": true}, {\"name\": \"Maya Sari — Konsultasi Gigi\", \"val\": 250000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-37",
    "slug": "webapp-template-37",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Inventaris & Kasir Apotek Sederhana",
    "defaultBrand": "Inventaris & Kasir Apotek Sederhana",
    "summary": "Kontrol stok obat harian, transaksi penjualan resep/bebas, dan hitung kembalian cepat.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dual-Pane POS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-37.html",
    "features": [
      "Gaya desain Dual-Pane POS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Inventaris & Kasir Apotek Sederhana</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#0F172A;padding:16px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1.35fr 1fr;gap:14px}\n@media(max-width:740px){.wrap{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px}\n.prod{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:12px;cursor:pointer;transition:.15s;text-align:left}\n.prod:hover{border-color:var(--accent);background:#EFF6FF}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:12px;padding:12px 16px;font-weight:800;font-size:13.5px;cursor:pointer;width:100%}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\n.crow{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap\">\n      <div><h1 style=\"font-size:18px;font-weight:900\">🛒 Inventaris & Kasir Apotek Sederhana</h1><p style=\"font-size:12px;color:#64748B\">Kontrol stok obat harian, transaksi penjualan resep/bebas, dan hitung kembalian cepat.</p></div>\n    </div>\n    <div style=\"display:flex;gap:8px;margin-top:12px;flex-wrap:wrap\">\n      <input id=\"inN\" placeholder=\"Nama obat / alkes...\" style=\"flex:1;min-width:140px\"/><input id=\"inV\" type=\"number\" placeholder=\"Harga\" value=\"25000\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" style=\"width:auto;padding:9px 13px;font-size:12px\" onclick=\"addProd()\">+ Produk</button>\n    </div>\n    <div class=\"prod-grid\" id=\"pgrid\"></div>\n  </div>\n  <div class=\"card\" style=\"display:flex;flex-direction:column;justify-content:space-between;gap:12px\">\n    <div>\n      <strong style=\"font-size:15px\">Keranjang Aktif</strong>\n      <div id=\"cartBox\" style=\"margin-top:10px\"></div>\n    </div>\n    <div style=\"border-top:1px solid #E2E8F0;padding-top:12px\">\n      <div style=\"display:flex;justify-content:space-between;margin-bottom:10px;font-weight:800;font-size:16px\"><span>Total Bayar</span><span id=\"tot\" style=\"color:var(--accent)\">Rp 0</span></div>\n      <button class=\"btn-primary\" onclick=\"checkout()\">💳 Bayar / Proses Transaksi</button>\n    </div>\n  </div>\n</div>\n<script>let prods=[{\"name\": \"Vitamin C 500mg Strip\", \"val\": 18000, \"done\": true}, {\"name\": \"Masker Medis Box 50pcs\", \"val\": 35000, \"done\": true}, {\"name\": \"Antiseptik 100ml\", \"val\": 22000, \"done\": true}];let cart=[{...prods[0],qty:1}];const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');\nfunction addCart(i){const p=prods[i],hit=cart.find(x=>x.name===p.name);if(hit)hit.qty++;else cart.push({...p,qty:1});render();}\nfunction addProd(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;prods.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}\nfunction checkout(){if(!cart.length)return;alert('Transaksi berhasil dicatat! Total: '+document.getElementById('tot').textContent);cart=[];render();}\nfunction render(){\n  document.getElementById('pgrid').innerHTML=prods.map((p,i)=>`<button class=\"prod\" onclick=\"addCart(${i})\"><div style=\"font-size:20px;margin-bottom:6px\">🏷️</div><b style=\"display:block;font-size:13px\">${p.name}</b><span style=\"color:var(--accent);font-weight:800;font-size:12px\">${rp(p.val)}</span></button>`).join('');\n  document.getElementById('cartBox').innerHTML=cart.length?cart.map((c,i)=>`<div class=\"crow\"><div><b>${c.name}</b> × ${c.qty}</div><div><b>${rp(c.val*c.qty)}</b> <button style=\"border:0;background:transparent;color:#EF4444;cursor:pointer;font-weight:800\" onclick=\"cart.splice(${i},1);render()\">×</button></div></div>`).join(''):'<div style=\"color:#94A3B8;font-size:12px\">Klik produk di kiri untuk masuk keranjang.</div>';\n  document.getElementById('tot').textContent=rp(cart.reduce((a,b)=>a+b.val*b.qty,0));\n}render();</script></body></html>"
  },
  {
    "id": "code-38",
    "slug": "webapp-template-38",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Digital Menu & Order Meja Restoran",
    "defaultBrand": "Digital Menu & Order Meja Restoran",
    "summary": "Pemesanan makanan per nomor meja lengkap dengan keranjang menu dan total tagihan otomatis.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dual-Pane POS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-38.html",
    "features": [
      "Gaya desain Dual-Pane POS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Digital Menu & Order Meja Restoran</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#0F172A;padding:16px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1.35fr 1fr;gap:14px}\n@media(max-width:740px){.wrap{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px}\n.prod{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:12px;cursor:pointer;transition:.15s;text-align:left}\n.prod:hover{border-color:var(--accent);background:#EFF6FF}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:12px;padding:12px 16px;font-weight:800;font-size:13.5px;cursor:pointer;width:100%}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\n.crow{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap\">\n      <div><h1 style=\"font-size:18px;font-weight:900\">🛒 Digital Menu & Order Meja Restoran</h1><p style=\"font-size:12px;color:#64748B\">Pemesanan makanan per nomor meja lengkap dengan keranjang menu dan total tagihan otomatis.</p></div>\n    </div>\n    <div style=\"display:flex;gap:8px;margin-top:12px;flex-wrap:wrap\">\n      <input id=\"inN\" placeholder=\"Nama menu makanan...\" style=\"flex:1;min-width:140px\"/><input id=\"inV\" type=\"number\" placeholder=\"Harga\" value=\"25000\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" style=\"width:auto;padding:9px 13px;font-size:12px\" onclick=\"addProd()\">+ Produk</button>\n    </div>\n    <div class=\"prod-grid\" id=\"pgrid\"></div>\n  </div>\n  <div class=\"card\" style=\"display:flex;flex-direction:column;justify-content:space-between;gap:12px\">\n    <div>\n      <strong style=\"font-size:15px\">Keranjang Aktif</strong>\n      <div id=\"cartBox\" style=\"margin-top:10px\"></div>\n    </div>\n    <div style=\"border-top:1px solid #E2E8F0;padding-top:12px\">\n      <div style=\"display:flex;justify-content:space-between;margin-bottom:10px;font-weight:800;font-size:16px\"><span>Total Bayar</span><span id=\"tot\" style=\"color:var(--accent)\">Rp 0</span></div>\n      <button class=\"btn-primary\" onclick=\"checkout()\">💳 Bayar / Proses Transaksi</button>\n    </div>\n  </div>\n</div>\n<script>let prods=[{\"name\": \"Paket Ayam Bakar Madu\", \"val\": 32000, \"done\": true}, {\"name\": \"Nasi Goreng Spesial\", \"val\": 28000, \"done\": true}, {\"name\": \"Es Teh Manis Jumbo\", \"val\": 8000, \"done\": true}];let cart=[{...prods[0],qty:1}];const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');\nfunction addCart(i){const p=prods[i],hit=cart.find(x=>x.name===p.name);if(hit)hit.qty++;else cart.push({...p,qty:1});render();}\nfunction addProd(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;prods.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}\nfunction checkout(){if(!cart.length)return;alert('Transaksi berhasil dicatat! Total: '+document.getElementById('tot').textContent);cart=[];render();}\nfunction render(){\n  document.getElementById('pgrid').innerHTML=prods.map((p,i)=>`<button class=\"prod\" onclick=\"addCart(${i})\"><div style=\"font-size:20px;margin-bottom:6px\">🏷️</div><b style=\"display:block;font-size:13px\">${p.name}</b><span style=\"color:var(--accent);font-weight:800;font-size:12px\">${rp(p.val)}</span></button>`).join('');\n  document.getElementById('cartBox').innerHTML=cart.length?cart.map((c,i)=>`<div class=\"crow\"><div><b>${c.name}</b> × ${c.qty}</div><div><b>${rp(c.val*c.qty)}</b> <button style=\"border:0;background:transparent;color:#EF4444;cursor:pointer;font-weight:800\" onclick=\"cart.splice(${i},1);render()\">×</button></div></div>`).join(''):'<div style=\"color:#94A3B8;font-size:12px\">Klik produk di kiri untuk masuk keranjang.</div>';\n  document.getElementById('tot').textContent=rp(cart.reduce((a,b)=>a+b.val*b.qty,0));\n}render();</script></body></html>"
  },
  {
    "id": "code-39",
    "slug": "webapp-template-39",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Koperasi Simpan Pinjam Anggota",
    "defaultBrand": "Koperasi Simpan Pinjam Anggota",
    "summary": "Catat simpanan pokok/wajib anggota dan monitoring angsuran pinjaman secara transparan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-39.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Koperasi Simpan Pinjam Anggota</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Koperasi Simpan Pinjam Anggota</h1><p>Catat simpanan pokok/wajib anggota dan monitoring angsuran pinjaman secara transparan.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nama anggota koperasi...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Nominal\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Bambang S — Simpanan Wajib\", \"val\": 200000, \"done\": true}, {\"name\": \"Sri Wahyuni — Angsuran ke-3\", \"val\": 550000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-40",
    "slug": "webapp-template-40",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Manajemen Kamar Kost & Tagihan Bulanan",
    "defaultBrand": "Manajemen Kamar Kost & Tagihan Bulanan",
    "summary": "Pantau status kamar terisi/kosong, jatuh tempo sewa bulanan, dan bukti lunas penghuni.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-40.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Manajemen Kamar Kost & Tagihan Bulanan</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Manajemen Kamar Kost & Tagihan Bulanan</h1><p>Pantau status kamar terisi/kosong, jatuh tempo sewa bulanan, dan bukti lunas penghuni.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nomor kamar & penghuni...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Sewa\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Kamar 01 — Reza (Lunas)\", \"val\": 1200000, \"done\": true}, {\"name\": \"Kamar 02 — Tika (Jatuh Tempo)\", \"val\": 1200000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-41",
    "slug": "webapp-template-41",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#1D4ED8",
    "title": "Booking & Jadwal Armada Rental Mobil",
    "defaultBrand": "Booking & Jadwal Armada Rental Mobil",
    "summary": "Kalender sewa unit kendaraan, nama penyewa, durasi hari, dan status armada tersedia.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Cobalt Calendar"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-41.html",
    "features": [
      "Gaya desain Cobalt Calendar modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Booking & Jadwal Armada Rental Mobil</title><style>\n:root{--accent:#1D4ED8}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(145deg,#1E3A8A,var(--accent));color:#0F172A;padding:18px;font-size:13.5px;min-height:100vh}\n.shell{max-width:960px;margin:0 auto;background:#F8FAFC;border-radius:20px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.25)}\n.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;margin-bottom:14px}\n.top h1{font-size:19px;font-weight:900;color:#1E3A8A}.top p{font-size:12px;color:#64748B}\n.grid2{display:grid;grid-template-columns:1.15fr 1fr;gap:14px}@media(max-width:740px){.grid2{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px}\n.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px;text-align:center}\n.cal-h{font-size:10.5px;font-weight:800;color:#64748B;padding:4px 0}\n.day{padding:8px 4px;border-radius:9px;font-size:12px;font-weight:700;background:#F8FAFC;cursor:pointer;position:relative;border:1px solid transparent}\n.day:hover{border-color:var(--accent)}.day.sel{background:var(--accent);color:#FFF}\n.dot{width:5px;height:5px;border-radius:50%;margin:3px auto 0}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 13px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:12.5px;width:100%}\n.ag{padding:10px;border-radius:10px;background:#F8FAFC;border-left:3px solid var(--accent);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px}\n</style></head><body><div class=\"shell\">\n  <div class=\"top\"><div><h1>📅 Booking & Jadwal Armada Rental Mobil</h1><p>Kalender sewa unit kendaraan, nama penyewa, durasi hari, dan status armada tersedia.</p></div><span style=\"background:#DBEAFE;color:#1D4ED8;font-weight:800;font-size:11.5px;padding:5px 12px;border-radius:999px\">Desember 2026</span></div>\n  <div class=\"grid2\">\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A\">Kalender Interaktif (Klik Tanggal)</strong>\n      <div class=\"cal-grid\" id=\"cal\"></div>\n    </div>\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A;display:block;margin-bottom:10px\">Daftar Agenda &amp; Jadwal</strong>\n      <div style=\"display:flex;gap:6px;margin-bottom:10px\"><input id=\"inN\" placeholder=\"Tipe mobil & penyewa...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n      <div id=\"agList\"></div>\n    </div>\n  </div>\n</div>\n<script>let selDay=14;let rows=[{\"name\": \"Avanza Veloz — Pak Hendra (2 Hari)\", \"val\": 900000, \"done\": true}, {\"name\": \"Innova Reborn — PT Maju\", \"val\": 750000, \"done\": false}];const marks={5:'#EF4444',12:'#F59E0B',14:'#2563EB',19:'#10B981',24:'#2563EB'};\nfunction render(){\n  const hdr=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<div class=\"cal-h\">${h}</div>`).join('');\n  let days='';for(let d=1;d<=31;d++){days+=`<div class=\"day ${d===selDay?'sel':''}\" onclick=\"selDay=${d};render()\">${d}${marks[d]?`<div class=\"dot\" style=\"background:${d===selDay?'#FFF':marks[d]}\"></div>`:''}</div>`;}\n  document.getElementById('cal').innerHTML=hdr+days;\n  document.getElementById('agList').innerHTML=rows.map((r,i)=>`<div class=\"ag\"><div><b style=\"font-size:13px\">${r.name}</b><div style=\"font-size:11px;color:#64748B\">Tgl ${selDay} Des · ${r.done?'Terjadwal ✓':'Menunggu Konfirmasi'}</div></div><button class=\"btn-primary\" style=\"padding:5px 9px;font-size:11px\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓':'OK'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});marks[selDay]='#2563EB';document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-42",
    "slug": "webapp-template-42",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#16A34A",
    "title": "Manajemen Jamaah Travel & Umrah",
    "defaultBrand": "Manajemen Jamaah Travel & Umrah",
    "summary": "Pendataan paket keberangkatan jamaah, verifikasi kelengkapan paspor, dan status pelunasan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Emerald Verify"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-42.html",
    "features": [
      "Gaya desain Emerald Verify modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Manajemen Jamaah Travel & Umrah</title><style>\n:root{--accent:#16A34A}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F0FDF4;color:#052E16;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.card{background:#FFF;border:1px solid #BBF7D0;border-radius:18px;padding:18px;box-shadow:0 6px 20px rgba(22,163,74,.08)}\n.hero-ok{background:linear-gradient(135deg,var(--accent),#15803D);color:#FFF;border-radius:16px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}\n.badge-big{font-size:20px;font-weight:900;background:rgba(255,255,255,.18);padding:8px 16px;border-radius:12px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #86EFAC;background:#F8FAFC;font-size:13px;flex:1}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #DCFCE7}.row:last-child{border-bottom:0}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero-ok\">\n    <div><span style=\"font-size:11px;font-weight:700;opacity:.9\">PORTAL VERIFIKASI &amp; TRANSPARANSI</span><h1 style=\"font-size:20px;font-weight:900;margin-top:4px\">Manajemen Jamaah Travel & Umrah</h1><p style=\"font-size:12.5px;opacity:.9;margin-top:3px\">Pendataan paket keberangkatan jamaah, verifikasi kelengkapan paspor, dan status pelunasan.</p></div>\n    <div class=\"badge-big\" id=\"bigStat\">✓ TERVERIFIKASI</div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama jamaah & paket...\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Setoran\" value=\"100000\" style=\"max-width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat / Cek</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"H. Ahmad Fauzi — Paket Reguler\", \"val\": 28500000, \"done\": true}, {\"name\": \"Hj. Siti Aminah — Paket Plus\", \"val\": 34000000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){\n  const ok=rows.filter(r=>r.done).length;\n  document.getElementById('bigStat').textContent=`✓ ${ok}/${rows.length} VALID`;\n  document.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:12px;color:#15803D\">${fmt(r.val)}</div></div><button class=\"btn-primary\" style=\"padding:6px 12px;font-size:11px;background:${r.done?'var(--accent)':'#F59E0B'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Terverifikasi':'Menunggu'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-43",
    "slug": "webapp-template-43",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#E11D48",
    "title": "Membership & Check-In QR Studio Gym",
    "defaultBrand": "Membership & Check-In QR Studio Gym",
    "summary": "Kelola masa aktif member kebugaran, scan check-in harian, dan pengingat jatuh tempo.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Crimson QR Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-43.html",
    "features": [
      "Gaya desain Crimson QR Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Membership & Check-In QR Studio Gym</title><style>\n:root{--accent:#E11D48}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#FFF1F2;color:#1F2937;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.hero{background:linear-gradient(135deg,var(--accent),#9F1239);color:#FFF;border-radius:20px;padding:22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;box-shadow:0 14px 30px rgba(225,29,72,.22)}\n.hero h1{font-size:20px;font-weight:900}.hero p{font-size:12.5px;opacity:.9;margin-top:4px}\n.scan-box{background:rgba(255,255,255,.16);border:1.5px dashed rgba(255,255,255,.55);border-radius:14px;padding:12px 16px;text-align:center;cursor:pointer}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n.card,.stat{background:#FFF;border:1px solid #FECDD3;border-radius:16px;padding:15px}\n.stat span{font-size:11px;color:#9F1239;font-weight:700;display:block}.stat strong{font-size:22px;font-weight:900;color:var(--accent);display:block;margin-top:3px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #FDA4AF;background:#FFF5F6;font-size:13px;color:#1F2937}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #FFE4E6}.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#FFE4E6;color:#9F1239}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero\">\n    <div><span style=\"font-size:10.5px;font-weight:800;background:rgba(255,255,255,.2);padding:3px 9px;border-radius:999px\">QR / SCANNER INSTAN</span><h1 style=\"margin-top:8px\">Membership & Check-In QR Studio Gym</h1><p>Kelola masa aktif member kebugaran, scan check-in harian, dan pengingat jatuh tempo.</p></div>\n    <div class=\"scan-box\" onclick=\"simScan()\"><div style=\"font-size:24px\">📷</div><div style=\"font-size:11.5px;font-weight:800;margin-top:3px\">Simulasi Scan QR</div></div>\n  </div>\n  <div class=\"kpis\">\n    <div class=\"stat\"><span>Total Scan / Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><span>Terverifikasi</span><strong id=\"k2\" style=\"color:#059669\">0</strong></div>\n    <div class=\"stat\"><span>Menunggu</span><strong id=\"k3\">0</strong></div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama member & paket...\" style=\"flex:1;min-width:170px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat Scan</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Kevin Pratama — Bulanan Aktif\", \"val\": 250000, \"done\": true}, {\"name\": \"Clara Dewi — Paket 3 Bulan\", \"val\": 650000, \"done\": true}];\nfunction simScan(){const code='QR-'+Math.floor(1000+Math.random()*9000);rows.unshift({name:code+' · Terdeteksi Kamera ('+new Date().toTimeString().slice(0,5)+')',val:0,done:true});render();}\nfunction render(){document.getElementById('k1').textContent=rows.length;const ok=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=ok;document.getElementById('k3').textContent=rows.length-ok;\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Valid':'Cek Ulang'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-44",
    "slug": "webapp-template-44",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#1D4ED8",
    "title": "Reservasi & Antrean Salon / Barbershop",
    "defaultBrand": "Reservasi & Antrean Salon / Barbershop",
    "summary": "Jadwal potong rambut & perawatan dengan pilihan kapster, jam layanan, dan tarif.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Cobalt Calendar"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-44.html",
    "features": [
      "Gaya desain Cobalt Calendar modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Reservasi & Antrean Salon / Barbershop</title><style>\n:root{--accent:#1D4ED8}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(145deg,#1E3A8A,var(--accent));color:#0F172A;padding:18px;font-size:13.5px;min-height:100vh}\n.shell{max-width:960px;margin:0 auto;background:#F8FAFC;border-radius:20px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.25)}\n.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;margin-bottom:14px}\n.top h1{font-size:19px;font-weight:900;color:#1E3A8A}.top p{font-size:12px;color:#64748B}\n.grid2{display:grid;grid-template-columns:1.15fr 1fr;gap:14px}@media(max-width:740px){.grid2{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px}\n.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px;text-align:center}\n.cal-h{font-size:10.5px;font-weight:800;color:#64748B;padding:4px 0}\n.day{padding:8px 4px;border-radius:9px;font-size:12px;font-weight:700;background:#F8FAFC;cursor:pointer;position:relative;border:1px solid transparent}\n.day:hover{border-color:var(--accent)}.day.sel{background:var(--accent);color:#FFF}\n.dot{width:5px;height:5px;border-radius:50%;margin:3px auto 0}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 13px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:12.5px;width:100%}\n.ag{padding:10px;border-radius:10px;background:#F8FAFC;border-left:3px solid var(--accent);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px}\n</style></head><body><div class=\"shell\">\n  <div class=\"top\"><div><h1>📅 Reservasi & Antrean Salon / Barbershop</h1><p>Jadwal potong rambut & perawatan dengan pilihan kapster, jam layanan, dan tarif.</p></div><span style=\"background:#DBEAFE;color:#1D4ED8;font-weight:800;font-size:11.5px;padding:5px 12px;border-radius:999px\">Desember 2026</span></div>\n  <div class=\"grid2\">\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A\">Kalender Interaktif (Klik Tanggal)</strong>\n      <div class=\"cal-grid\" id=\"cal\"></div>\n    </div>\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A;display:block;margin-bottom:10px\">Daftar Agenda &amp; Jadwal</strong>\n      <div style=\"display:flex;gap:6px;margin-bottom:10px\"><input id=\"inN\" placeholder=\"Pelanggan & layanan...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n      <div id=\"agList\"></div>\n    </div>\n  </div>\n</div>\n<script>let selDay=14;let rows=[{\"name\": \"Rizky — Haircut + Hair Tonic\", \"val\": 65000, \"done\": true}, {\"name\": \"Dinda — Creambath Spa\", \"val\": 110000, \"done\": false}];const marks={5:'#EF4444',12:'#F59E0B',14:'#2563EB',19:'#10B981',24:'#2563EB'};\nfunction render(){\n  const hdr=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<div class=\"cal-h\">${h}</div>`).join('');\n  let days='';for(let d=1;d<=31;d++){days+=`<div class=\"day ${d===selDay?'sel':''}\" onclick=\"selDay=${d};render()\">${d}${marks[d]?`<div class=\"dot\" style=\"background:${d===selDay?'#FFF':marks[d]}\"></div>`:''}</div>`;}\n  document.getElementById('cal').innerHTML=hdr+days;\n  document.getElementById('agList').innerHTML=rows.map((r,i)=>`<div class=\"ag\"><div><b style=\"font-size:13px\">${r.name}</b><div style=\"font-size:11px;color:#64748B\">Tgl ${selDay} Des · ${r.done?'Terjadwal ✓':'Menunggu Konfirmasi'}</div></div><button class=\"btn-primary\" style=\"padding:5px 9px;font-size:11px\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓':'OK'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});marks[selDay]='#2563EB';document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-45",
    "slug": "webapp-template-45",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#1D4ED8",
    "title": "Order & Jadwal Produksi Catering",
    "defaultBrand": "Order & Jadwal Produksi Catering",
    "summary": "Kalender pesanan nasi box, prasmanan, tanggal kirim, jumlah porsi, dan status DP.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Cobalt Calendar"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-45.html",
    "features": [
      "Gaya desain Cobalt Calendar modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Order & Jadwal Produksi Catering</title><style>\n:root{--accent:#1D4ED8}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(145deg,#1E3A8A,var(--accent));color:#0F172A;padding:18px;font-size:13.5px;min-height:100vh}\n.shell{max-width:960px;margin:0 auto;background:#F8FAFC;border-radius:20px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.25)}\n.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;margin-bottom:14px}\n.top h1{font-size:19px;font-weight:900;color:#1E3A8A}.top p{font-size:12px;color:#64748B}\n.grid2{display:grid;grid-template-columns:1.15fr 1fr;gap:14px}@media(max-width:740px){.grid2{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px}\n.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px;text-align:center}\n.cal-h{font-size:10.5px;font-weight:800;color:#64748B;padding:4px 0}\n.day{padding:8px 4px;border-radius:9px;font-size:12px;font-weight:700;background:#F8FAFC;cursor:pointer;position:relative;border:1px solid transparent}\n.day:hover{border-color:var(--accent)}.day.sel{background:var(--accent);color:#FFF}\n.dot{width:5px;height:5px;border-radius:50%;margin:3px auto 0}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 13px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:12.5px;width:100%}\n.ag{padding:10px;border-radius:10px;background:#F8FAFC;border-left:3px solid var(--accent);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px}\n</style></head><body><div class=\"shell\">\n  <div class=\"top\"><div><h1>📅 Order & Jadwal Produksi Catering</h1><p>Kalender pesanan nasi box, prasmanan, tanggal kirim, jumlah porsi, dan status DP.</p></div><span style=\"background:#DBEAFE;color:#1D4ED8;font-weight:800;font-size:11.5px;padding:5px 12px;border-radius:999px\">Desember 2026</span></div>\n  <div class=\"grid2\">\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A\">Kalender Interaktif (Klik Tanggal)</strong>\n      <div class=\"cal-grid\" id=\"cal\"></div>\n    </div>\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A;display:block;margin-bottom:10px\">Daftar Agenda &amp; Jadwal</strong>\n      <div style=\"display:flex;gap:6px;margin-bottom:10px\"><input id=\"inN\" placeholder=\"Pemesan & jumlah porsi...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n      <div id=\"agList\"></div>\n    </div>\n  </div>\n</div>\n<script>let selDay=14;let rows=[{\"name\": \"Kantor Kecamatan — 120 Box\", \"val\": 3600000, \"done\": true}, {\"name\": \"Acara Syukuran — 80 Box\", \"val\": 2400000, \"done\": false}];const marks={5:'#EF4444',12:'#F59E0B',14:'#2563EB',19:'#10B981',24:'#2563EB'};\nfunction render(){\n  const hdr=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<div class=\"cal-h\">${h}</div>`).join('');\n  let days='';for(let d=1;d<=31;d++){days+=`<div class=\"day ${d===selDay?'sel':''}\" onclick=\"selDay=${d};render()\">${d}${marks[d]?`<div class=\"dot\" style=\"background:${d===selDay?'#FFF':marks[d]}\"></div>`:''}</div>`;}\n  document.getElementById('cal').innerHTML=hdr+days;\n  document.getElementById('agList').innerHTML=rows.map((r,i)=>`<div class=\"ag\"><div><b style=\"font-size:13px\">${r.name}</b><div style=\"font-size:11px;color:#64748B\">Tgl ${selDay} Des · ${r.done?'Terjadwal ✓':'Menunggu Konfirmasi'}</div></div><button class=\"btn-primary\" style=\"padding:5px 9px;font-size:11px\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓':'OK'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});marks[selDay]='#2563EB';document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-46",
    "slug": "webapp-template-46",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#16A34A",
    "title": "Pencatatan Zakat, Infak & Kas Masjid",
    "defaultBrand": "Pencatatan Zakat, Infak & Kas Masjid",
    "summary": "Laporan penerimaan zakat fitrah/maal dan distribusi penyaluran transparan untuk jamaah.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Emerald Verify"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-46.html",
    "features": [
      "Gaya desain Emerald Verify modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Pencatatan Zakat, Infak & Kas Masjid</title><style>\n:root{--accent:#16A34A}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F0FDF4;color:#052E16;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.card{background:#FFF;border:1px solid #BBF7D0;border-radius:18px;padding:18px;box-shadow:0 6px 20px rgba(22,163,74,.08)}\n.hero-ok{background:linear-gradient(135deg,var(--accent),#15803D);color:#FFF;border-radius:16px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}\n.badge-big{font-size:20px;font-weight:900;background:rgba(255,255,255,.18);padding:8px 16px;border-radius:12px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #86EFAC;background:#F8FAFC;font-size:13px;flex:1}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #DCFCE7}.row:last-child{border-bottom:0}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero-ok\">\n    <div><span style=\"font-size:11px;font-weight:700;opacity:.9\">PORTAL VERIFIKASI &amp; TRANSPARANSI</span><h1 style=\"font-size:20px;font-weight:900;margin-top:4px\">Pencatatan Zakat, Infak & Kas Masjid</h1><p style=\"font-size:12.5px;opacity:.9;margin-top:3px\">Laporan penerimaan zakat fitrah/maal dan distribusi penyaluran transparan untuk jamaah.</p></div>\n    <div class=\"badge-big\" id=\"bigStat\">✓ TERVERIFIKASI</div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama muzakki / donatur...\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Nominal\" value=\"100000\" style=\"max-width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat / Cek</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Hamba Allah — Infak Jumat\", \"val\": 1500000, \"done\": true}, {\"name\": \"Keluarga Budi — Zakat Maal\", \"val\": 2500000, \"done\": true}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){\n  const ok=rows.filter(r=>r.done).length;\n  document.getElementById('bigStat').textContent=`✓ ${ok}/${rows.length} VALID`;\n  document.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:12px;color:#15803D\">${fmt(r.val)}</div></div><button class=\"btn-primary\" style=\"padding:6px 12px;font-size:11px;background:${r.done?'var(--accent)':'#F59E0B'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Terverifikasi':'Menunggu'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-47",
    "slug": "webapp-template-47",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#7C5CFC",
    "title": "Buku Kocokan & Iuran Arisan Digital",
    "defaultBrand": "Buku Kocokan & Iuran Arisan Digital",
    "summary": "Kelola peserta arisan kelompok, status setoran tiap putaran, dan daftar pemenang.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Claymorphism 3D"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-47.html",
    "features": [
      "Gaya desain Claymorphism 3D modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Buku Kocokan & Iuran Arisan Digital</title><style>\n:root{--accent:#7C5CFC}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(135deg,#EEF2FF 0%,#F5F3FF 50%,#ECFEFF 100%);color:#1E1B4B;padding:20px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:16px}\n.card{background:#FFF;border-radius:24px;padding:20px;box-shadow:10px 10px 24px rgba(124,92,252,.10),-6px -6px 18px rgba(255,255,255,.95),inset 0 -3px 6px rgba(124,92,252,.07)}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}\n@media(max-width:580px){.kpis{grid-template-columns:1fr}}\n.stat{border-radius:18px;padding:14px;box-shadow:inset 0 -3px 6px rgba(0,0,0,.05)}\n.stat span{font-size:11px;font-weight:700;opacity:.75;display:block}.stat strong{font-size:22px;font-weight:900;display:block;margin-top:3px}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:14px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer;box-shadow:0 8px 18px rgba(124,92,252,.28)}\ninput{padding:10px 14px;border-radius:14px;border:1.5px solid #DDD6FE;background:#FAF5FF;font-size:13px;color:#1E1B4B}\n.row{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:16px;background:#F8FAFC;margin-bottom:8px;box-shadow:inset 0 -2px 4px rgba(0,0,0,.03)}\n.pill{padding:5px 12px;border-radius:999px;font-size:11px;font-weight:800;border:0;cursor:pointer}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <span style=\"background:#EDE9FE;color:var(--accent);font-weight:800;font-size:11px;padding:4px 10px;border-radius:999px\">✦ CLAYMORPHISM WORKSPACE</span>\n    <h1 style=\"font-size:22px;font-weight:900;margin-top:8px\">Buku Kocokan & Iuran Arisan Digital</h1>\n    <p style=\"color:#64748B;font-size:13px;margin-top:3px\">Kelola peserta arisan kelompok, status setoran tiap putaran, dan daftar pemenang.</p>\n    <div class=\"kpis\">\n      <div class=\"stat\" style=\"background:#EDE9FE;color:#5B21B6\"><span>Total Dokumen</span><strong id=\"k1\">0</strong></div>\n      <div class=\"stat\" style=\"background:#DCFCE7;color:#166534\"><span>Terselesaikan</span><strong id=\"k2\">0</strong></div>\n      <div class=\"stat\" style=\"background:#FFEDD5;color:#9A3412\"><span>Indeks / Nilai</span><strong id=\"k3\">0</strong></div>\n    </div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px\">\n      <input id=\"inN\" placeholder=\"Nama peserta arisan...\" style=\"flex:1;min-width:170px\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Iuran\" value=\"90\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Tambah</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Bu Ani — Putaran 01\", \"val\": 500000, \"done\": true}, {\"name\": \"Bu Dewi — Putaran 02\", \"val\": 500000, \"done\": false}];\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=rows.reduce((a,b)=>a+Number(b.val||0),0);\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">Nilai / Kode: ${r.val}</div></div><button class=\"pill\" style=\"background:${r.done?'#DCFCE7':'#FEF3C7'};color:${r.done?'#166534':'#92400E'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Rampung':'Draft'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-48",
    "slug": "webapp-template-48",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Administrasi Pembayaran SPP Sekolah",
    "defaultBrand": "Administrasi Pembayaran SPP Sekolah",
    "summary": "Cek status pembayaran SPP bulanan siswa, rekap tunggakan, dan bukti bayar ringkas.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-48.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Administrasi Pembayaran SPP Sekolah</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Administrasi Pembayaran SPP Sekolah</h1><p>Cek status pembayaran SPP bulanan siswa, rekap tunggakan, dan bukti bayar ringkas.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nama siswa & kelas...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"SPP\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Alvin — Kelas XI IPA 1\", \"val\": 350000, \"done\": true}, {\"name\": \"Nabila — Kelas X IPS 2\", \"val\": 350000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-49",
    "slug": "webapp-template-49",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Helpdesk Tiket Kendala IT Internal",
    "defaultBrand": "Helpdesk Tiket Kendala IT Internal",
    "summary": "Catat laporan kendala jaringan/perangkat, prioritas SLA, dan pantau status penyelesaian.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dark Sidebar Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-49.html",
    "features": [
      "Gaya desain Dark Sidebar Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Helpdesk Tiket Kendala IT Internal</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;min-height:100vh;font-size:13.5px}\n.side{width:210px;background:#0F172A;color:#CBD5E1;padding:18px 12px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}\n.side h2{font-size:14px;color:#FFF;padding:6px 10px 14px;border-bottom:1px solid #1E293B;margin-bottom:6px}\n.nav{padding:9px 12px;border-radius:10px;font-weight:600;font-size:12.5px;color:#94A3B8;cursor:pointer;border:0;background:transparent;text-align:left}\n.nav.on{background:rgba(124,92,252,.22);color:#FFF;border-left:3px solid var(--accent)}\n@media(max-width:720px){body{flex-direction:column}.side{width:100%;flex-direction:row;overflow-x:auto;padding:10px}.side h2{display:none}}\nmain{flex:1;padding:18px;max-width:960px;margin:0 auto;width:100%}\n.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}\n@media(max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}\n.card,.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;box-shadow:0 2px 6px rgba(15,23,42,.04)}\n.chip{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;margin-bottom:6px}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:600}\n.stat strong{display:block;font-size:20px;font-weight:800;color:#0F172A;margin-top:3px}\n.hero{background:linear-gradient(135deg,var(--accent),#1D4ED8);color:#FFF;border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}\n.hero h1{font-size:18px;font-weight:800}.hero p{font-size:12px;opacity:.9;margin-top:3px}\n.btn-white{background:#FFF;color:#1D4ED8;border:0;border-radius:999px;padding:9px 16px;font-weight:800;font-size:12px;cursor:pointer}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;color:#0F172A}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #F1F5F9;gap:10px}\n.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n.ok{background:#DCFCE7;color:#166534}.wait{background:#FEF3C7;color:#92400E}\n</style></head><body>\n<aside class=\"side\"><h2>⚡ Helpdesk Tiket Kendala</h2><button class=\"nav on\">Dashboard</button><button class=\"nav\">Data Utama</button><button class=\"nav\">Riwayat &amp; QR</button><button class=\"nav\">Laporan</button></aside>\n<main>\n  <div class=\"kpis\">\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#EFF6FF;color:#2563EB\">📦</div><span>Total Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#DCFCE7;color:#16A34A\">✓</div><span>Terverifikasi</span><strong id=\"k2\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#FEF3C7;color:#D97706\">⏳</div><span>Proses</span><strong id=\"k3\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#F3E8FF;color:#7C3AED\">💎</div><span>Estimasi Nilai</span><strong id=\"k4\" style=\"font-size:15px\">0</strong></div>\n  </div>\n  <div class=\"hero\"><div><h1>Helpdesk Tiket Kendala IT Internal</h1><p>Catat laporan kendala jaringan/perangkat, prioritas SLA, dan pantau status penyelesaian.</p></div><button class=\"btn-white\" onclick=\"document.getElementById('inN').focus()\">⚡ Scan / Input Instan</button></div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Judul kendala & pelapor...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Prioritas\" value=\"100000\" style=\"width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Simpan Data</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</main>\n<script>let rows=[{\"name\": \"WiFi Lantai 2 Putus — Admin\", \"val\": 1, \"done\": true}, {\"name\": \"Printer Kasir Macet — Toko\", \"val\": 2, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;const d=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=rows.length-d;document.getElementById('k4').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">${fmt(r.val)}</div></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Baik / Selesai':'⏳ Proses'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-50",
    "slug": "webapp-template-50",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#7C5CFC",
    "title": "Project Tracker & Deadline Tim Kecil",
    "defaultBrand": "Project Tracker & Deadline Tim Kecil",
    "summary": "Daftar deliverable proyek, penanggung jawab tugas, bobot progres, dan tenggat waktu.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Bento SaaS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-50.html",
    "features": [
      "Gaya desain Bento SaaS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Project Tracker & Deadline Tim Kecil</title><style>\n:root{--accent:#7C5CFC}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:grid;grid-template-columns:190px 1fr 220px;gap:14px;padding:16px;font-size:13px;min-height:100vh}\n@media(max-width:860px){body{grid-template-columns:1fr}}\n.panel{background:#FFF;border:1px solid #E2E8F0;border-radius:18px;padding:15px;height:fit-content}\n.nav{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:11px;border:0;background:transparent;color:#64748B;font-weight:700;font-size:12.5px;cursor:pointer;margin-bottom:4px}\n.nav.on{background:#F3E8FF;color:var(--accent)}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}\n.stat{border-radius:14px;padding:12px;background:#F8FAFC;border:1px solid #E2E8F0}\n.stat span{font-size:11px;color:#64748B;display:block}.stat strong{font-size:19px;font-weight:900;color:var(--accent);display:block;margin-top:2px}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:800;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;width:100%}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px;border-radius:12px;background:#F8FAFC;margin-bottom:7px;gap:8px}\n.cta{background:linear-gradient(135deg,var(--accent),#4F46E5);color:#FFF;border-radius:16px;padding:15px;margin-top:12px}\n</style></head><body>\n<aside class=\"panel\"><strong style=\"display:block;font-size:15px;margin-bottom:12px;color:var(--accent)\">✦ Workspace</strong><button class=\"nav on\">🏠 Dashboard</button><button class=\"nav\">📚 Modul &amp; Data</button><button class=\"nav\">🧩 Katalog</button><button class=\"nav\">📅 Jadwal</button></aside>\n<main class=\"panel\">\n  <h1 style=\"font-size:19px;font-weight:900\">Project Tracker & Deadline Tim Kecil</h1><p style=\"color:#64748B;font-size:12px;margin-top:3px\">Daftar deliverable proyek, penanggung jawab tugas, bobot progres, dan tenggat waktu.</p>\n  <div class=\"kpis\"><div class=\"stat\"><span>Total Item</span><strong id=\"k1\">0</strong></div><div class=\"stat\"><span>Aktif / Selesai</span><strong id=\"k2\">0</strong></div><div class=\"stat\"><span>Progres</span><strong id=\"k3\">0%</strong></div></div>\n  <div style=\"display:flex;gap:8px;margin-bottom:12px\"><input id=\"inN\" placeholder=\"Nama tugas / milestone...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n  <div id=\"list\"></div>\n</main>\n<aside class=\"panel\">\n  <div style=\"display:flex;align-items:center;gap:10px;margin-bottom:10px\"><div style=\"width:36px;height:36px;border-radius:50%;background:#EDE9FE;display:grid;place-items:center;font-weight:800;color:var(--accent)\">AD</div><div><b style=\"font-size:12.5px\">Admin Workspace</b><div style=\"font-size:11px;color:#64748B\">Akses Penuh</div></div></div>\n  <div class=\"cta\"><b style=\"font-size:13px\">Siap Deploy 1 File</b><p style=\"font-size:11.5px;opacity:.9;margin-top:4px\">Bisa langsung diubah warna &amp; brand lalu dijalankan di browser lokal.</p></div>\n</aside>\n<script>let rows=[{\"name\": \"Desain Landing Page Utama\", \"val\": 40, \"done\": true}, {\"name\": \"Uji Coba Checkout WhatsApp\", \"val\": 60, \"done\": false}];\nfunction render(){const d=rows.filter(r=>r.done).length;document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=(rows.length?Math.round(d/rows.length*100):0)+'%';\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b></div><button class=\"btn-primary\" style=\"padding:5px 10px;font-size:11px;background:${r.done?'#10B981':'var(--accent)'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Mulai'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-51",
    "slug": "webapp-template-51",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#7C5CFC",
    "title": "CRM Pipeline Prospek & Follow-Up Sales",
    "defaultBrand": "CRM Pipeline Prospek & Follow-Up Sales",
    "summary": "Kelola prospek masuk dari iklan/sosmed, nilai potensi deal, hingga status closing.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Bento SaaS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-51.html",
    "features": [
      "Gaya desain Bento SaaS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>CRM Pipeline Prospek & Follow-Up Sales</title><style>\n:root{--accent:#7C5CFC}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:grid;grid-template-columns:190px 1fr 220px;gap:14px;padding:16px;font-size:13px;min-height:100vh}\n@media(max-width:860px){body{grid-template-columns:1fr}}\n.panel{background:#FFF;border:1px solid #E2E8F0;border-radius:18px;padding:15px;height:fit-content}\n.nav{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:11px;border:0;background:transparent;color:#64748B;font-weight:700;font-size:12.5px;cursor:pointer;margin-bottom:4px}\n.nav.on{background:#F3E8FF;color:var(--accent)}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}\n.stat{border-radius:14px;padding:12px;background:#F8FAFC;border:1px solid #E2E8F0}\n.stat span{font-size:11px;color:#64748B;display:block}.stat strong{font-size:19px;font-weight:900;color:var(--accent);display:block;margin-top:2px}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:800;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;width:100%}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px;border-radius:12px;background:#F8FAFC;margin-bottom:7px;gap:8px}\n.cta{background:linear-gradient(135deg,var(--accent),#4F46E5);color:#FFF;border-radius:16px;padding:15px;margin-top:12px}\n</style></head><body>\n<aside class=\"panel\"><strong style=\"display:block;font-size:15px;margin-bottom:12px;color:var(--accent)\">✦ Workspace</strong><button class=\"nav on\">🏠 Dashboard</button><button class=\"nav\">📚 Modul &amp; Data</button><button class=\"nav\">🧩 Katalog</button><button class=\"nav\">📅 Jadwal</button></aside>\n<main class=\"panel\">\n  <h1 style=\"font-size:19px;font-weight:900\">CRM Pipeline Prospek & Follow-Up Sales</h1><p style=\"color:#64748B;font-size:12px;margin-top:3px\">Kelola prospek masuk dari iklan/sosmed, nilai potensi deal, hingga status closing.</p>\n  <div class=\"kpis\"><div class=\"stat\"><span>Total Item</span><strong id=\"k1\">0</strong></div><div class=\"stat\"><span>Aktif / Selesai</span><strong id=\"k2\">0</strong></div><div class=\"stat\"><span>Progres</span><strong id=\"k3\">0%</strong></div></div>\n  <div style=\"display:flex;gap:8px;margin-bottom:12px\"><input id=\"inN\" placeholder=\"Nama prospek & kebutuhan...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n  <div id=\"list\"></div>\n</main>\n<aside class=\"panel\">\n  <div style=\"display:flex;align-items:center;gap:10px;margin-bottom:10px\"><div style=\"width:36px;height:36px;border-radius:50%;background:#EDE9FE;display:grid;place-items:center;font-weight:800;color:var(--accent)\">AD</div><div><b style=\"font-size:12.5px\">Admin Workspace</b><div style=\"font-size:11px;color:#64748B\">Akses Penuh</div></div></div>\n  <div class=\"cta\"><b style=\"font-size:13px\">Siap Deploy 1 File</b><p style=\"font-size:11.5px;opacity:.9;margin-top:4px\">Bisa langsung diubah warna &amp; brand lalu dijalankan di browser lokal.</p></div>\n</aside>\n<script>let rows=[{\"name\": \"CV Karya Mandiri — Website\", \"val\": 4500000, \"done\": true}, {\"name\": \"Toko Roti Harum — Kasir\", \"val\": 2500000, \"done\": false}];\nfunction render(){const d=rows.filter(r=>r.done).length;document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=(rows.length?Math.round(d/rows.length*100):0)+'%';\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b></div><button class=\"btn-primary\" style=\"padding:5px 10px;font-size:11px;background:${r.done?'#10B981':'var(--accent)'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Mulai'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-52",
    "slug": "webapp-template-52",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Generator Invoice & Kuitansi Penagihan",
    "defaultBrand": "Generator Invoice & Kuitansi Penagihan",
    "summary": "Buat rincian tagihan klien lengkap dengan nomor invoice, jatuh tempo, dan status lunas.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-52.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Generator Invoice & Kuitansi Penagihan</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Generator Invoice & Kuitansi Penagihan</h1><p>Buat rincian tagihan klien lengkap dengan nomor invoice, jatuh tempo, dan status lunas.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Item jasa & nama klien...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Tagihan\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Jasa Produksi Video Reels (4x)\", \"val\": 1600000, \"done\": true}, {\"name\": \"Maintenance Website Bulanan\", \"val\": 750000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-53",
    "slug": "webapp-template-53",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#7C5CFC",
    "title": "Aplikasi Survei & Kuesioner Pengunjung",
    "defaultBrand": "Aplikasi Survei & Kuesioner Pengunjung",
    "summary": "Kumpulkan masukan pelanggan atau peserta acara dengan rekap skor kepuasan cepat.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Claymorphism 3D"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-53.html",
    "features": [
      "Gaya desain Claymorphism 3D modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Aplikasi Survei & Kuesioner Pengunjung</title><style>\n:root{--accent:#7C5CFC}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(135deg,#EEF2FF 0%,#F5F3FF 50%,#ECFEFF 100%);color:#1E1B4B;padding:20px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:16px}\n.card{background:#FFF;border-radius:24px;padding:20px;box-shadow:10px 10px 24px rgba(124,92,252,.10),-6px -6px 18px rgba(255,255,255,.95),inset 0 -3px 6px rgba(124,92,252,.07)}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}\n@media(max-width:580px){.kpis{grid-template-columns:1fr}}\n.stat{border-radius:18px;padding:14px;box-shadow:inset 0 -3px 6px rgba(0,0,0,.05)}\n.stat span{font-size:11px;font-weight:700;opacity:.75;display:block}.stat strong{font-size:22px;font-weight:900;display:block;margin-top:3px}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:14px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer;box-shadow:0 8px 18px rgba(124,92,252,.28)}\ninput{padding:10px 14px;border-radius:14px;border:1.5px solid #DDD6FE;background:#FAF5FF;font-size:13px;color:#1E1B4B}\n.row{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:16px;background:#F8FAFC;margin-bottom:8px;box-shadow:inset 0 -2px 4px rgba(0,0,0,.03)}\n.pill{padding:5px 12px;border-radius:999px;font-size:11px;font-weight:800;border:0;cursor:pointer}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <span style=\"background:#EDE9FE;color:var(--accent);font-weight:800;font-size:11px;padding:4px 10px;border-radius:999px\">✦ CLAYMORPHISM WORKSPACE</span>\n    <h1 style=\"font-size:22px;font-weight:900;margin-top:8px\">Aplikasi Survei & Kuesioner Pengunjung</h1>\n    <p style=\"color:#64748B;font-size:13px;margin-top:3px\">Kumpulkan masukan pelanggan atau peserta acara dengan rekap skor kepuasan cepat.</p>\n    <div class=\"kpis\">\n      <div class=\"stat\" style=\"background:#EDE9FE;color:#5B21B6\"><span>Total Dokumen</span><strong id=\"k1\">0</strong></div>\n      <div class=\"stat\" style=\"background:#DCFCE7;color:#166534\"><span>Terselesaikan</span><strong id=\"k2\">0</strong></div>\n      <div class=\"stat\" style=\"background:#FFEDD5;color:#9A3412\"><span>Indeks / Nilai</span><strong id=\"k3\">0</strong></div>\n    </div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px\">\n      <input id=\"inN\" placeholder=\"Pertanyaan / respon...\" style=\"flex:1;min-width:170px\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Skor\" value=\"90\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Tambah</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Materi Workshop Mudah Dipahami\", \"val\": 5, \"done\": true}, {\"name\": \"Template Langsung Bisa Dipakai\", \"val\": 5, \"done\": true}];\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=rows.reduce((a,b)=>a+Number(b.val||0),0);\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">Nilai / Kode: ${r.val}</div></div><button class=\"pill\" style=\"background:${r.done?'#DCFCE7':'#FEF3C7'};color:${r.done?'#166534':'#92400E'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Rampung':'Draft'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-54",
    "slug": "webapp-template-54",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Stok Gudang Barang Masuk & Keluar",
    "defaultBrand": "Stok Gudang Barang Masuk & Keluar",
    "summary": "Pantau mutasi stok barang harian, batas stok minimum, agar terhindar dari kehabisan stok.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dark Sidebar Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-54.html",
    "features": [
      "Gaya desain Dark Sidebar Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Stok Gudang Barang Masuk & Keluar</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;min-height:100vh;font-size:13.5px}\n.side{width:210px;background:#0F172A;color:#CBD5E1;padding:18px 12px;display:flex;flex-direction:column;gap:6px;flex-shrink:0}\n.side h2{font-size:14px;color:#FFF;padding:6px 10px 14px;border-bottom:1px solid #1E293B;margin-bottom:6px}\n.nav{padding:9px 12px;border-radius:10px;font-weight:600;font-size:12.5px;color:#94A3B8;cursor:pointer;border:0;background:transparent;text-align:left}\n.nav.on{background:rgba(124,92,252,.22);color:#FFF;border-left:3px solid var(--accent)}\n@media(max-width:720px){body{flex-direction:column}.side{width:100%;flex-direction:row;overflow-x:auto;padding:10px}.side h2{display:none}}\nmain{flex:1;padding:18px;max-width:960px;margin:0 auto;width:100%}\n.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}\n@media(max-width:640px){.kpis{grid-template-columns:repeat(2,1fr)}}\n.card,.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;box-shadow:0 2px 6px rgba(15,23,42,.04)}\n.chip{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;margin-bottom:6px}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:600}\n.stat strong{display:block;font-size:20px;font-weight:800;color:#0F172A;margin-top:3px}\n.hero{background:linear-gradient(135deg,var(--accent),#1D4ED8);color:#FFF;border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}\n.hero h1{font-size:18px;font-weight:800}.hero p{font-size:12px;opacity:.9;margin-top:3px}\n.btn-white{background:#FFF;color:#1D4ED8;border:0;border-radius:999px;padding:9px 16px;font-weight:800;font-size:12px;cursor:pointer}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px;color:#0F172A}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #F1F5F9;gap:10px}\n.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}\n.ok{background:#DCFCE7;color:#166534}.wait{background:#FEF3C7;color:#92400E}\n</style></head><body>\n<aside class=\"side\"><h2>⚡ Stok Gudang Barang Mas</h2><button class=\"nav on\">Dashboard</button><button class=\"nav\">Data Utama</button><button class=\"nav\">Riwayat &amp; QR</button><button class=\"nav\">Laporan</button></aside>\n<main>\n  <div class=\"kpis\">\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#EFF6FF;color:#2563EB\">📦</div><span>Total Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#DCFCE7;color:#16A34A\">✓</div><span>Terverifikasi</span><strong id=\"k2\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#FEF3C7;color:#D97706\">⏳</div><span>Proses</span><strong id=\"k3\">0</strong></div>\n    <div class=\"stat\"><div class=\"chip\" style=\"background:#F3E8FF;color:#7C3AED\">💎</div><span>Estimasi Nilai</span><strong id=\"k4\" style=\"font-size:15px\">0</strong></div>\n  </div>\n  <div class=\"hero\"><div><h1>Stok Gudang Barang Masuk & Keluar</h1><p>Pantau mutasi stok barang harian, batas stok minimum, agar terhindar dari kehabisan stok.</p></div><button class=\"btn-white\" onclick=\"document.getElementById('inN').focus()\">⚡ Scan / Input Instan</button></div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama barang gudang...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Unit\" value=\"100000\" style=\"width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Simpan Data</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</main>\n<script>let rows=[{\"name\": \"Kemasan Standing Pouch 500g\", \"val\": 250, \"done\": true}, {\"name\": \"Stiker Label Roll\", \"val\": 120, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;const d=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=d;document.getElementById('k3').textContent=rows.length-d;document.getElementById('k4').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:11.5px;color:#64748B\">${fmt(r.val)}</div></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Baik / Selesai':'⏳ Proses'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-55",
    "slug": "webapp-template-55",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Payroll & Rekap Lembur Karyawan",
    "defaultBrand": "Payroll & Rekap Lembur Karyawan",
    "summary": "Hitung gaji pokok, tunjangan, dan jam lembur tim operasional secara rapi & transparan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-55.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Payroll & Rekap Lembur Karyawan</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Payroll & Rekap Lembur Karyawan</h1><p>Hitung gaji pokok, tunjangan, dan jam lembur tim operasional secara rapi & transparan.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nama karyawan & jabatan...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Gaji\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Arif — Operasional Produksi\", \"val\": 3800000, \"done\": true}, {\"name\": \"Lina — Admin Marketplace\", \"val\": 3500000, \"done\": true}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-56",
    "slug": "webapp-template-56",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#1D4ED8",
    "title": "Reservasi Lapangan Futsal & Olahraga",
    "defaultBrand": "Reservasi Lapangan Futsal & Olahraga",
    "summary": "Kalender jadwal booking jam lapangan harian dan status pembayaran DP tim penyewa.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Cobalt Calendar"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-56.html",
    "features": [
      "Gaya desain Cobalt Calendar modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Reservasi Lapangan Futsal & Olahraga</title><style>\n:root{--accent:#1D4ED8}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(145deg,#1E3A8A,var(--accent));color:#0F172A;padding:18px;font-size:13.5px;min-height:100vh}\n.shell{max-width:960px;margin:0 auto;background:#F8FAFC;border-radius:20px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.25)}\n.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;margin-bottom:14px}\n.top h1{font-size:19px;font-weight:900;color:#1E3A8A}.top p{font-size:12px;color:#64748B}\n.grid2{display:grid;grid-template-columns:1.15fr 1fr;gap:14px}@media(max-width:740px){.grid2{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px}\n.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px;text-align:center}\n.cal-h{font-size:10.5px;font-weight:800;color:#64748B;padding:4px 0}\n.day{padding:8px 4px;border-radius:9px;font-size:12px;font-weight:700;background:#F8FAFC;cursor:pointer;position:relative;border:1px solid transparent}\n.day:hover{border-color:var(--accent)}.day.sel{background:var(--accent);color:#FFF}\n.dot{width:5px;height:5px;border-radius:50%;margin:3px auto 0}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 13px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:8px 10px;border-radius:9px;border:1px solid #CBD5E1;font-size:12.5px;width:100%}\n.ag{padding:10px;border-radius:10px;background:#F8FAFC;border-left:3px solid var(--accent);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px}\n</style></head><body><div class=\"shell\">\n  <div class=\"top\"><div><h1>📅 Reservasi Lapangan Futsal & Olahraga</h1><p>Kalender jadwal booking jam lapangan harian dan status pembayaran DP tim penyewa.</p></div><span style=\"background:#DBEAFE;color:#1D4ED8;font-weight:800;font-size:11.5px;padding:5px 12px;border-radius:999px\">Desember 2026</span></div>\n  <div class=\"grid2\">\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A\">Kalender Interaktif (Klik Tanggal)</strong>\n      <div class=\"cal-grid\" id=\"cal\"></div>\n    </div>\n    <div class=\"card\">\n      <strong style=\"font-size:14px;color:#1E3A8A;display:block;margin-bottom:10px\">Daftar Agenda &amp; Jadwal</strong>\n      <div style=\"display:flex;gap:6px;margin-bottom:10px\"><input id=\"inN\" placeholder=\"Nama tim & jam main...\"/><button class=\"btn-primary\" onclick=\"add()\" style=\"flex-shrink:0\">+ Tambah</button></div>\n      <div id=\"agList\"></div>\n    </div>\n  </div>\n</div>\n<script>let selDay=14;let rows=[{\"name\": \"Garuda FC — 19.00 - 21.00\", \"val\": 240000, \"done\": true}, {\"name\": \"Komunitas Kantor — 21.00\", \"val\": 120000, \"done\": false}];const marks={5:'#EF4444',12:'#F59E0B',14:'#2563EB',19:'#10B981',24:'#2563EB'};\nfunction render(){\n  const hdr=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<div class=\"cal-h\">${h}</div>`).join('');\n  let days='';for(let d=1;d<=31;d++){days+=`<div class=\"day ${d===selDay?'sel':''}\" onclick=\"selDay=${d};render()\">${d}${marks[d]?`<div class=\"dot\" style=\"background:${d===selDay?'#FFF':marks[d]}\"></div>`:''}</div>`;}\n  document.getElementById('cal').innerHTML=hdr+days;\n  document.getElementById('agList').innerHTML=rows.map((r,i)=>`<div class=\"ag\"><div><b style=\"font-size:13px\">${r.name}</b><div style=\"font-size:11px;color:#64748B\">Tgl ${selDay} Des · ${r.done?'Terjadwal ✓':'Menunggu Konfirmasi'}</div></div><button class=\"btn-primary\" style=\"padding:5px 9px;font-size:11px\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓':'OK'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});marks[selDay]='#2563EB';document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-57",
    "slug": "webapp-template-57",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#E11D48",
    "title": "Ticketing & Check-In QR Peserta Event",
    "defaultBrand": "Ticketing & Check-In QR Peserta Event",
    "summary": "Daftar tiket peserta seminar/workshop lokal dan scan verifikasi kehadiran di pintu masuk.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Crimson QR Hero"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-57.html",
    "features": [
      "Gaya desain Crimson QR Hero modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Ticketing & Check-In QR Peserta Event</title><style>\n:root{--accent:#E11D48}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#FFF1F2;color:#1F2937;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.hero{background:linear-gradient(135deg,var(--accent),#9F1239);color:#FFF;border-radius:20px;padding:22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;box-shadow:0 14px 30px rgba(225,29,72,.22)}\n.hero h1{font-size:20px;font-weight:900}.hero p{font-size:12.5px;opacity:.9;margin-top:4px}\n.scan-box{background:rgba(255,255,255,.16);border:1.5px dashed rgba(255,255,255,.55);border-radius:14px;padding:12px 16px;text-align:center;cursor:pointer}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n.card,.stat{background:#FFF;border:1px solid #FECDD3;border-radius:16px;padding:15px}\n.stat span{font-size:11px;color:#9F1239;font-weight:700;display:block}.stat strong{font-size:22px;font-weight:900;color:var(--accent);display:block;margin-top:3px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #FDA4AF;background:#FFF5F6;font-size:13px;color:#1F2937}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #FFE4E6}.row:last-child{border-bottom:0}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#FFE4E6;color:#9F1239}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero\">\n    <div><span style=\"font-size:10.5px;font-weight:800;background:rgba(255,255,255,.2);padding:3px 9px;border-radius:999px\">QR / SCANNER INSTAN</span><h1 style=\"margin-top:8px\">Ticketing & Check-In QR Peserta Event</h1><p>Daftar tiket peserta seminar/workshop lokal dan scan verifikasi kehadiran di pintu masuk.</p></div>\n    <div class=\"scan-box\" onclick=\"simScan()\"><div style=\"font-size:24px\">📷</div><div style=\"font-size:11.5px;font-weight:800;margin-top:3px\">Simulasi Scan QR</div></div>\n  </div>\n  <div class=\"kpis\">\n    <div class=\"stat\"><span>Total Scan / Data</span><strong id=\"k1\">0</strong></div>\n    <div class=\"stat\"><span>Terverifikasi</span><strong id=\"k2\" style=\"color:#059669\">0</strong></div>\n    <div class=\"stat\"><span>Menunggu</span><strong id=\"k3\">0</strong></div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Kode tiket & peserta...\" style=\"flex:1;min-width:170px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat Scan</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"TKT-001 — Hendra Wijaya\", \"val\": 100000, \"done\": true}, {\"name\": \"TKT-002 — Putri Maharani\", \"val\": 100000, \"done\": false}];\nfunction simScan(){const code='QR-'+Math.floor(1000+Math.random()*9000);rows.unshift({name:code+' · Terdeteksi Kamera ('+new Date().toTimeString().slice(0,5)+')',val:0,done:true});render();}\nfunction render(){document.getElementById('k1').textContent=rows.length;const ok=rows.filter(r=>r.done).length;document.getElementById('k2').textContent=ok;document.getElementById('k3').textContent=rows.length-ok;\ndocument.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b></div><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Valid':'Cek Ulang'}</button></div>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim();if(!n)return;rows.unshift({name:n,val:0,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-58",
    "slug": "webapp-template-58",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#16A34A",
    "title": "Pencatatan Tabungan & Target Impian",
    "defaultBrand": "Pencatatan Tabungan & Target Impian",
    "summary": "Alokasi tabungan rutin mingguan/bulanan menuju target barang atau dana darurat keluarga.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Emerald Verify"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-58.html",
    "features": [
      "Gaya desain Emerald Verify modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Pencatatan Tabungan & Target Impian</title><style>\n:root{--accent:#16A34A}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F0FDF4;color:#052E16;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.card{background:#FFF;border:1px solid #BBF7D0;border-radius:18px;padding:18px;box-shadow:0 6px 20px rgba(22,163,74,.08)}\n.hero-ok{background:linear-gradient(135deg,var(--accent),#15803D);color:#FFF;border-radius:16px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}\n.badge-big{font-size:20px;font-weight:900;background:rgba(255,255,255,.18);padding:8px 16px;border-radius:12px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #86EFAC;background:#F8FAFC;font-size:13px;flex:1}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #DCFCE7}.row:last-child{border-bottom:0}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero-ok\">\n    <div><span style=\"font-size:11px;font-weight:700;opacity:.9\">PORTAL VERIFIKASI &amp; TRANSPARANSI</span><h1 style=\"font-size:20px;font-weight:900;margin-top:4px\">Pencatatan Tabungan & Target Impian</h1><p style=\"font-size:12.5px;opacity:.9;margin-top:3px\">Alokasi tabungan rutin mingguan/bulanan menuju target barang atau dana darurat keluarga.</p></div>\n    <div class=\"badge-big\" id=\"bigStat\">✓ TERVERIFIKASI</div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama pos target tabungan...\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"Terkumpul\" value=\"100000\" style=\"max-width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat / Cek</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Dana Darurat 6 Bulan\", \"val\": 6500000, \"done\": false}, {\"name\": \"Upgrade Laptop Kerja\", \"val\": 8000000, \"done\": true}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){\n  const ok=rows.filter(r=>r.done).length;\n  document.getElementById('bigStat').textContent=`✓ ${ok}/${rows.length} VALID`;\n  document.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:12px;color:#15803D\">${fmt(r.val)}</div></div><button class=\"btn-primary\" style=\"padding:6px 12px;font-size:11px;background:${r.done?'var(--accent)':'#F59E0B'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Terverifikasi':'Menunggu'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-59",
    "slug": "webapp-template-59",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#2563EB",
    "title": "Etalase Toko Produk Digital + Checkout WA",
    "defaultBrand": "Etalase Toko Produk Digital + Checkout WA",
    "summary": "Katalog e-book, template, dan produk digital dengan keranjang cepat & checkout WhatsApp.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Dual-Pane POS"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-59.html",
    "features": [
      "Gaya desain Dual-Pane POS modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Etalase Toko Produk Digital + Checkout WA</title><style>\n:root{--accent:#2563EB}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#0F172A;padding:16px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1.35fr 1fr;gap:14px}\n@media(max-width:740px){.wrap{grid-template-columns:1fr}}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px}\n.prod{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:12px;cursor:pointer;transition:.15s;text-align:left}\n.prod:hover{border-color:var(--accent);background:#EFF6FF}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:12px;padding:12px 16px;font-weight:800;font-size:13.5px;cursor:pointer;width:100%}\ninput{padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\n.crow{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px}\n</style></head><body><div class=\"wrap\">\n  <div class=\"card\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap\">\n      <div><h1 style=\"font-size:18px;font-weight:900\">🛒 Etalase Toko Produk Digital + Checkout WA</h1><p style=\"font-size:12px;color:#64748B\">Katalog e-book, template, dan produk digital dengan keranjang cepat & checkout WhatsApp.</p></div>\n    </div>\n    <div style=\"display:flex;gap:8px;margin-top:12px;flex-wrap:wrap\">\n      <input id=\"inN\" placeholder=\"Nama produk digital...\" style=\"flex:1;min-width:140px\"/><input id=\"inV\" type=\"number\" placeholder=\"Harga\" value=\"25000\" style=\"width:110px\"/>\n      <button class=\"btn-primary\" style=\"width:auto;padding:9px 13px;font-size:12px\" onclick=\"addProd()\">+ Produk</button>\n    </div>\n    <div class=\"prod-grid\" id=\"pgrid\"></div>\n  </div>\n  <div class=\"card\" style=\"display:flex;flex-direction:column;justify-content:space-between;gap:12px\">\n    <div>\n      <strong style=\"font-size:15px\">Keranjang Aktif</strong>\n      <div id=\"cartBox\" style=\"margin-top:10px\"></div>\n    </div>\n    <div style=\"border-top:1px solid #E2E8F0;padding-top:12px\">\n      <div style=\"display:flex;justify-content:space-between;margin-bottom:10px;font-weight:800;font-size:16px\"><span>Total Bayar</span><span id=\"tot\" style=\"color:var(--accent)\">Rp 0</span></div>\n      <button class=\"btn-primary\" onclick=\"checkout()\">💳 Bayar / Proses Transaksi</button>\n    </div>\n  </div>\n</div>\n<script>let prods=[{\"name\": \"Template Spreadsheet Keuangan\", \"val\": 49000, \"done\": true}, {\"name\": \"Paket 50 Desain Carousel IG\", \"val\": 75000, \"done\": true}, {\"name\": \"Mini-Ebook Prompt AI\", \"val\": 35000, \"done\": true}];let cart=[{...prods[0],qty:1}];const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');\nfunction addCart(i){const p=prods[i],hit=cart.find(x=>x.name===p.name);if(hit)hit.qty++;else cart.push({...p,qty:1});render();}\nfunction addProd(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;prods.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}\nfunction checkout(){if(!cart.length)return;alert('Transaksi berhasil dicatat! Total: '+document.getElementById('tot').textContent);cart=[];render();}\nfunction render(){\n  document.getElementById('pgrid').innerHTML=prods.map((p,i)=>`<button class=\"prod\" onclick=\"addCart(${i})\"><div style=\"font-size:20px;margin-bottom:6px\">🏷️</div><b style=\"display:block;font-size:13px\">${p.name}</b><span style=\"color:var(--accent);font-weight:800;font-size:12px\">${rp(p.val)}</span></button>`).join('');\n  document.getElementById('cartBox').innerHTML=cart.length?cart.map((c,i)=>`<div class=\"crow\"><div><b>${c.name}</b> × ${c.qty}</div><div><b>${rp(c.val*c.qty)}</b> <button style=\"border:0;background:transparent;color:#EF4444;cursor:pointer;font-weight:800\" onclick=\"cart.splice(${i},1);render()\">×</button></div></div>`).join(''):'<div style=\"color:#94A3B8;font-size:12px\">Klik produk di kiri untuk masuk keranjang.</div>';\n  document.getElementById('tot').textContent=rp(cart.reduce((a,b)=>a+b.val*b.qty,0));\n}render();</script></body></html>"
  },
  {
    "id": "code-60",
    "slug": "webapp-template-60",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#4F46E5",
    "title": "Administrasi Tagihan Air PAM Desa",
    "defaultBrand": "Administrasi Tagihan Air PAM Desa",
    "summary": "Catat meteran air bulanan warga desa, hitung pemakaian m³, dan status pembayaran tagihan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Indigo Banner"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-60.html",
    "features": [
      "Gaya desain Indigo Banner modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Administrasi Tagihan Air PAM Desa</title><style>\n:root{--accent:#4F46E5}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#1E293B;font-size:13.5px;min-height:100vh}\n.banner{background:linear-gradient(135deg,#312E81,var(--accent));color:#FFF;padding:22px 20px 54px;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(135deg,#312E81,var(--accent));background-size:18px 18px,100% 100%}\n.wrap{max-width:920px;margin:0 auto}\n.banner h1{font-size:20px;font-weight:800}.banner p{font-size:12.5px;opacity:.88;margin-top:4px}\n.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:-34px auto 16px;padding:0 16px;max-width:952px}\n@media(max-width:600px){.kpis{grid-template-columns:1fr}}\n.stat{background:#FFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 20px rgba(49,46,129,.08)}\n.ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;flex-shrink:0}\n.stat span{display:block;font-size:11px;color:#64748B;font-weight:700}.stat strong{display:block;font-size:19px;font-weight:800;color:#1E293B}\n.card{background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;margin:0 16px 18px;box-shadow:0 2px 8px rgba(15,23,42,.04)}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:9px;padding:9px 14px;font-weight:700;font-size:12px;cursor:pointer}\ninput{padding:9px 11px;border-radius:9px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:12.5px}\ntable{width:100%;border-collapse:collapse;margin-top:10px}th{text-align:left;font-size:11px;color:#64748B;text-transform:uppercase;padding:8px 6px;border-bottom:1px solid #E2E8F0}td{padding:10px 6px;border-bottom:1px solid #F1F5F9;font-size:13px}\n.pill{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;border:0;cursor:pointer}.ok{background:#DCFCE7;color:#166534}.wait{background:#EEF2FF;color:#3730A3}\n</style></head><body>\n<div class=\"banner\"><div class=\"wrap\"><div style=\"font-size:11px;font-weight:700;opacity:.8;letter-spacing:.08em;text-transform:uppercase\">Panel Administrator &amp; Monitoring</div><h1>Administrasi Tagihan Air PAM Desa</h1><p>Catat meteran air bulanan warga desa, hitung pemakaian m³, dan status pembayaran tagihan.</p></div></div>\n<div class=\"kpis\">\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#EEF2FF;color:#4F46E5\">📚</div><div><span>Total Catatan</span><strong id=\"k1\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#DCFCE7;color:#10B981\">✅</div><div><span>Selesai / Aktif</span><strong id=\"k2\">0</strong></div></div>\n  <div class=\"stat\"><div class=\"ic\" style=\"background:#FEF3C7;color:#D97706\">📊</div><div><span>Akumulasi</span><strong id=\"k3\">0</strong></div></div>\n</div>\n<div class=\"wrap\"><div class=\"card\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\">\n    <input id=\"inN\" placeholder=\"Nama pelanggan & m³...\" style=\"flex:1;min-width:170px\"/><input id=\"inV\" type=\"number\" placeholder=\"Tagihan\" value=\"50000\" style=\"width:125px\"/>\n    <button class=\"btn-primary\" onclick=\"add()\">+ Catat Baru</button>\n  </div>\n  <table><thead><tr><th>Deskripsi / Transaksi</th><th>Nilai / Kode</th><th style=\"text-align:right\">Status</th></tr></thead><tbody id=\"tb\"></tbody></table>\n</div></div>\n<script>let rows=[{\"name\": \"Pak Slamet — 18 m³\", \"val\": 54000, \"done\": true}, {\"name\": \"Bu Yati — 14 m³\", \"val\": 42000, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){document.getElementById('k1').textContent=rows.length;document.getElementById('k2').textContent=rows.filter(r=>r.done).length;document.getElementById('k3').textContent=fmt(rows.reduce((a,b)=>a+Number(b.val||0),0));\ndocument.getElementById('tb').innerHTML=rows.map((r,i)=>`<tr><td><b>${r.name}</b></td><td>${fmt(r.val)}</td><td style=\"text-align:right\"><button class=\"pill ${r.done?'ok':'wait'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Selesai':'Diproses'}</button></td></tr>`).join('');}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:false});document.getElementById('inN').value='';render();}render();</script></body></html>"
  },
  {
    "id": "code-61",
    "slug": "webapp-template-61",
    "category": "Template WebApp",
    "featured": false,
    "defaultAccent": "#16A34A",
    "title": "Data Kependudukan & Surat Pengantar RT/Desa",
    "defaultBrand": "Data Kependudukan & Surat Pengantar RT/Desa",
    "summary": "Manajemen data KK penduduk, pengajuan surat pengantar domisili/SKTM, dan nomor surat otomatis.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Emerald Verify"
    ],
    "license": "Gratis dipakai untuk operasional usaha, sekolah, komunitas, maupun portofolio.",
    "fileName": "webapp-template-61.html",
    "features": [
      "Gaya desain Emerald Verify modern & bersih (bukan tabel kaku) siap jalan offline di HP & laptop",
      "Interaktif penuh: tambah data, ubah status, kalkulasi KPI otomatis dalam 1 file HTML tunggal",
      "Bisa dikustom nama brand, warna aksen, tema terang/gelap, font, & sudut kartu sebelum diunduh"
    ],
    "howToUse": [
      "Uji langsung tampilannya di jendela preview lalu sesuaikan brand & warna di Studio Kustom",
      "Klik Unduh .html untuk menyimpan file aplikasi ke perangkat Anda",
      "Buka langsung di browser atau deploy gratis ke Vercel, GitHub Pages, Blogger, maupun GAS"
    ],
    "fileContent": "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"/><title>Data Kependudukan & Surat Pengantar RT/Desa</title><style>\n:root{--accent:#16A34A}*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#F0FDF4;color:#052E16;padding:18px;font-size:13.5px;min-height:100vh}\n.wrap{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}\n.card{background:#FFF;border:1px solid #BBF7D0;border-radius:18px;padding:18px;box-shadow:0 6px 20px rgba(22,163,74,.08)}\n.hero-ok{background:linear-gradient(135deg,var(--accent),#15803D);color:#FFF;border-radius:16px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}\n.badge-big{font-size:20px;font-weight:900;background:rgba(255,255,255,.18);padding:8px 16px;border-radius:12px}\ninput{padding:10px 12px;border-radius:10px;border:1px solid #86EFAC;background:#F8FAFC;font-size:13px;flex:1}\n.btn-primary{background:var(--accent);color:#FFF;border:0;border-radius:10px;padding:10px 16px;font-weight:800;font-size:12.5px;cursor:pointer}\n.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #DCFCE7}.row:last-child{border-bottom:0}\n</style></head><body><div class=\"wrap\">\n  <div class=\"hero-ok\">\n    <div><span style=\"font-size:11px;font-weight:700;opacity:.9\">PORTAL VERIFIKASI &amp; TRANSPARANSI</span><h1 style=\"font-size:20px;font-weight:900;margin-top:4px\">Data Kependudukan & Surat Pengantar RT/Desa</h1><p style=\"font-size:12.5px;opacity:.9;margin-top:3px\">Manajemen data KK penduduk, pengajuan surat pengantar domisili/SKTM, dan nomor surat otomatis.</p></div>\n    <div class=\"badge-big\" id=\"bigStat\">✓ TERVERIFIKASI</div>\n  </div>\n  <div class=\"card\">\n    <div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px\">\n      <input id=\"inN\" placeholder=\"Nama warga & jenis surat...\"/>\n      <input id=\"inV\" type=\"number\" placeholder=\"No\" value=\"100000\" style=\"max-width:130px\"/>\n      <button class=\"btn-primary\" onclick=\"add()\">+ Catat / Cek</button>\n    </div>\n    <div id=\"list\"></div>\n  </div>\n</div>\n<script>let rows=[{\"name\": \"Surat Pengantar Domisili — Hendra\", \"val\": 101, \"done\": true}, {\"name\": \"Surat Keterangan Usaha — Sari\", \"val\": 102, \"done\": false}];const fmt=n=>n>=1000?'Rp '+Number(n).toLocaleString('id-ID'):String(n);\nfunction render(){\n  const ok=rows.filter(r=>r.done).length;\n  document.getElementById('bigStat').textContent=`✓ ${ok}/${rows.length} VALID`;\n  document.getElementById('list').innerHTML=rows.map((r,i)=>`<div class=\"row\"><div><b>${r.name}</b><div style=\"font-size:12px;color:#15803D\">${fmt(r.val)}</div></div><button class=\"btn-primary\" style=\"padding:6px 12px;font-size:11px;background:${r.done?'var(--accent)':'#F59E0B'}\" onclick=\"rows[${i}].done=!rows[${i}].done;render()\">${r.done?'✓ Terverifikasi':'Menunggu'}</button></div>`).join('');\n}\nfunction add(){const n=document.getElementById('inN').value.trim(),v=Number(document.getElementById('inV').value||0);if(!n)return;rows.unshift({name:n,val:v,done:true});document.getElementById('inN').value='';render();}render();</script></body></html>"
  }
];
