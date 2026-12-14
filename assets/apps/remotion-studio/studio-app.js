/**
 * MOTION STUDIO 135 — FULL INTERACTIVE STUDIO, WORKFLOW & RENDERING CONTROLLER
 */
(function () {
  'use strict';

  const EFFECTS = window.MOTION_STUDIO_EFFECTS || [];
  const CATEGORIES = window.MOTION_STUDIO_CATEGORIES || [];
  const PAKETS = window.MOTION_STUDIO_PAKETS || [];
  const ENG = window.MOTION_ENGINE;
  if (!ENG || !EFFECTS.length) return;

  const FX_BY_ID = Object.fromEntries(EFFECTS.map(e => [e.id, e]));
  const LATAR_LIST = EFFECTS.filter(e => e.category === 'Latar');
  const KAMERA_LIST = EFFECTS.filter(e => e.category === 'Kamera');

  // Query param overrides (untuk integrasi Studio Kustom BUKAN BOT)
  const qs = new URLSearchParams(window.location.search);
  const customBrand = (qs.get('brand') || '').trim();
  const customAccent = (qs.get('accent') || '').trim();
  const customTheme = (qs.get('theme') || '').trim();

  const state = {
    tab: 'effect', // 'faceless' | 'talking' | 'campur' | 'effect' | 'paket' | 'composer' | 'guide'
    cat: 'Semua',
    query: '',
    paketFilter: 'Semua',
    brand: {
      shortName: customBrand || 'MOTION STUDIO',
      bg: '#080808',
      accent: (/^#[0-9a-f]{3,6}$/i.test(customAccent) ? customAccent : '#F6CE17'),
      ink: '#FFFFFF',
      handle: '@zfahrizan.id',
      bgMode: 'brand', // 'brand' | 'footage' | 'blue' | 'green' | 'transparent'
      darken: 0.25,
      safeArea: false,
      lightMode: customTheme === 'light',
      logoStyle: 'pita'
    },
    media: {
      footageEl: null,
      footageName: '',
      logoImg: null,
      voiceUrl: null,
      voiceName: '',
      musicUrl: null,
      musicName: ''
    },
    project: {
      title: 'Racikan 1',
      scenes: [
        { sid: 's1', fx: 'hk-angka-burst', dur: 3.4, bg: 'plain', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: 'Tiga pola editing ini bikin penonton betah sampai akhir.', params: Object.assign({}, FX_BY_ID['hk-angka-burst'].params) },
        { sid: 's2', fx: 'fl-kartu-poin-bertumpuk', dur: 3.8, bg: 'bg-sorot', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: 'Pertama potong intro basa-basi, kedua ganti visual tiap tiga detik.', params: Object.assign({}, FX_BY_ID['fl-kartu-poin-bertumpuk'].params) },
        { sid: 's3', fx: 'ov-endcard-follow', dur: 3.2, bg: 'plain', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: 'Simpan dulu video ini dan follow buat template gratis lainnya.', params: Object.assign({}, FX_BY_ID['ov-endcard-follow'].params) }
      ],
      selectedIdx: 0,
      playing: true,
      time: 0
    },
    modalFx: null,
    modalParams: {},
    modalDur: 3.4,
    modalBg: 'plain',
    modalCam: 'none',
    modalYOffset: 0,
    modalScale: 100,
    modalPlaying: true,
    modalTime: 0,
    wf: {
      facelessTemplate: 'Otomatis',
      facelessScript: 'Banyak kreator habis 4 jam cuma buat ngedit 1 video 30 detik. Padahal dengan katalog 135 motion effect siap pakai, kamu cukup pilih template, ganti naskah, lalu render langsung jadi MP4 9:16 di browser.',
      facelessDark: true,
      facelessJson: '',
      thTemplate: 'Otomatis',
      thTranscript: 'Halo, pernah gak kamu bingung bikin visual talking head biar gak ngebosenin? Kuncinya ada di 3 detik pertama, ganti visual setiap 4 detik, dan tutup pakai ajakan yang ringan.',
      thAutoZoom: true,
      thJson: '',
      campurTemplate: 'Otomatis',
      campurTranscript: 'Di bagian awal kita tunjukkan angka masalahnya dulu secara layar penuh, lalu masuk ke penjelasan wajah biar penonton merasa dekat, dan akhiri pakai diagram 3 langkah.',
      campurKeepCaption: true,
      campurJson: ''
    }
  };

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toastEl');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function copyText(txt, msg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(() => showToast(msg)).catch(() => fallbackCopy(txt, msg));
    } else fallbackCopy(txt, msg);
  }
  function fallbackCopy(txt, msg) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function applyBrandCss() {
    document.documentElement.setAttribute('data-theme', state.brand.lightMode ? 'light' : 'dark');
    document.documentElement.style.setProperty('--accent', state.brand.accent);
    const bn = document.getElementById('headerBrandName');
    if (bn) bn.textContent = state.brand.shortName;
  }

  // Visible canvas observer for silky performance across all 135 live effect cards
  let cardObserver = null;
  let visibleCards = new Map();

  function bindCardCanvases() {
    if (cardObserver) cardObserver.disconnect();
    visibleCards.clear();
    const canvases = document.querySelectorAll('canvas[data-fx-id]');
    if (!canvases.length) return;
    cardObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const c = en.target;
        if (en.isIntersecting) {
          visibleCards.set(c, { fx: FX_BY_ID[c.dataset.fxId], ctx: c.getContext('2d'), offset: (Number(c.dataset.fxIdx || 0) * 0.43) % 3 });
        } else {
          visibleCards.delete(c);
        }
      });
    }, { rootMargin: '120px 0px' });
    canvases.forEach(c => cardObserver.observe(c));
  }

  // =========================================================================
  // RENDER TABS
  // =========================================================================
  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    renderTabContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateComposerBadge() {
    const b = document.getElementById('composerCountBadge');
    if (b) b.textContent = String(state.project.scenes.length);
  }

  function renderTabContent() {
    const root = document.getElementById('tabContent');
    if (!root) return;
    updateComposerBadge();
    if (state.tab === 'effect') root.innerHTML = renderEffectsTab();
    else if (state.tab === 'paket') root.innerHTML = renderPaketsTab();
    else if (state.tab === 'composer') root.innerHTML = renderComposerTab();
    else if (state.tab === 'faceless') root.innerHTML = renderFacelessWorkflow();
    else if (state.tab === 'talking') root.innerHTML = renderTalkingHeadWorkflow();
    else if (state.tab === 'campur') root.innerHTML = renderCampurWorkflow();
    else if (state.tab === 'guide') root.innerHTML = renderGuideTab();

    bindCardCanvases();
    wireCurrentTabEvents();
  }

  // --- TAB 4: 135 EFFECTS CATALOG ---
  function getFilteredEffects() {
    const q = state.query.trim().toLowerCase();
    return EFFECTS.filter(e => {
      const mCat = state.cat === 'Semua' || e.category === state.cat;
      const mQ = !q || (e.num + ' ' + e.id + ' ' + e.name + ' ' + e.category + ' ' + e.desc).toLowerCase().includes(q);
      return mCat && mQ;
    });
  }

  function renderEffectCardsHtml() {
    const list = getFilteredEffects();
    return `
      <div class="grid-fx">
        ${list.length ? list.map((e, idx) => `
          <article class="fx-card">
            <div class="fx-stage" data-open-fx="${esc(e.id)}" title="Klik untuk Edit & Render">
              <canvas width="270" height="480" data-fx-id="${esc(e.id)}" data-fx-idx="${idx}"></canvas>
              <span class="fx-badge">${esc(e.num)} · ${esc(e.category)}</span>
              <span class="fx-dur">${e.dur}s</span>
            </div>
            <div class="fx-body">
              <h3 class="fx-title">${esc(e.name)}</h3>
              <p class="fx-desc">${esc(e.desc)}</p>
              <div class="fx-acts">
                <button type="button" class="btn btn-accent btn-sm" data-open-fx="${esc(e.id)}">Edit &amp; pakai</button>
                <button type="button" class="btn btn-sm" data-copy-fx="${esc(e.id)}" title="Salin prompt Remotion">Prompt</button>
                <button type="button" class="btn btn-sm" data-add-fx="${esc(e.id)}" title="Tambah ke Racik Sendiri">+ Racik</button>
              </div>
            </div>
          </article>
        `).join('') : `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--dim);">Tidak ada effect yang cocok dengan pencarianmu.</div>`}
      </div>
    `;
  }

  function renderEffectsTab() {
    const counts = {};
    EFFECTS.forEach(e => { counts[e.category] = (counts[e.category] || 0) + 1; });
    const filteredCount = getFilteredEffects().length;

    return `
      <section class="hero-box">
        <div>
          <h2 class="hero-h">Katalog Lengkap <span>${EFFECTS.length} Motion Effect</span> &amp; Remotion Studio</h2>
          <p class="hero-p">
            Format 9:16 (1080×1920 @ 30fps) dengan safe area TikTok/Reels. Pilih effect atau 61 paket siap pakai, ubah teks &amp; latar, susun di timeline, lalu <strong>render langsung ke MP4/WebM di browser</strong> atau ekspor kode <strong>Remotion .tsx</strong>.
          </p>
          <div class="cta-row">
            <button type="button" class="btn btn-accent" data-jump-tab="faceless">Bikin video Faceless</button>
            <button type="button" class="btn btn-accent" data-jump-tab="talking">Bikin video Talking Head</button>
            <button type="button" class="btn btn-accent" data-jump-tab="campur">Bikin video Campur</button>
            <button type="button" class="btn" data-jump-tab="paket">Lihat 61 Paket</button>
            <button type="button" class="btn" data-jump-tab="composer">Buka Timeline Composer</button>
          </div>
        </div>
        <div class="logo-stage">
          <canvas id="heroLogoCanvas" width="420" height="180"></canvas>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
            <span style="font-size:11px;color:var(--dim);align-self:center;">Gaya logo:</span>
            ${['pita', 'cair', 'ubin'].map(st => `<button type="button" class="btn btn-sm ${state.brand.logoStyle === st ? 'btn-accent' : ''}" data-logo-style="${st}">${st[0].toUpperCase() + st.slice(1)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-sm" id="dlLogoSvgDark">SVG Gelap</button>
            <button type="button" class="btn btn-sm" id="dlLogoSvgLight">SVG Terang</button>
            <button type="button" class="btn btn-sm" id="dlLogoPng">PNG Transparan</button>
          </div>
        </div>
      </section>

      <div class="toolbar">
        <input id="fxSearchInput" type="search" class="search-input" value="${esc(state.query)}" placeholder="Cari dari ${EFFECTS.length} effect: keyword emas, doodle, kartun, stopwatch, transisi..." />
        <span class="pill-stat"><strong id="fxFilteredCount">${filteredCount}</strong> / ${EFFECTS.length} effect</span>
      </div>

      <div class="cat-chips">
        <button type="button" class="chip ${state.cat === 'Semua' ? 'active' : ''}" data-cat="Semua">Semua ${EFFECTS.length}</button>
        ${CATEGORIES.map(c => `<button type="button" class="chip ${state.cat === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)} ${counts[c] || 0}</button>`).join('')}
      </div>

      <div id="fxGridWrap">${renderEffectCardsHtml()}</div>
    `;
  }

  // --- TAB 5: 61 PAKETS ---
  function renderPaketsTab() {
    const f = state.paketFilter;
    const list = PAKETS.filter(p => f === 'Semua' || p.mode === f);
    const thCount = PAKETS.filter(p => p.mode === 'Talking Head').length;
    const flCount = PAKETS.filter(p => p.mode === 'Faceless').length;
    const cmCount = PAKETS.filter(p => p.mode === 'Campur').length;

    return `
      <div class="toolbar">
        <div>
          <h2 class="hero-h" style="font-size:24px;"><span>${PAKETS.length} Paket</span> Rangkaian Scene Siap Pakai</h2>
          <p class="hero-p" style="margin-top:3px;">Klik <strong>Buka di Composer</strong> untuk langsung memuat seluruh urutan scene paket ini ke Timeline &amp; render.</p>
        </div>
        <div class="cat-chips" style="margin-top:0;">
          <button type="button" class="chip ${f === 'Semua' ? 'active' : ''}" data-pkf="Semua">Semua ${PAKETS.length}</button>
          <button type="button" class="chip ${f === 'Talking Head' ? 'active' : ''}" data-pkf="Talking Head">Talking Head ${thCount}</button>
          <button type="button" class="chip ${f === 'Faceless' ? 'active' : ''}" data-pkf="Faceless">Faceless ${flCount}</button>
          <button type="button" class="chip ${f === 'Campur' ? 'active' : ''}" data-pkf="Campur">Campur ${cmCount}</button>
        </div>
      </div>

      <div class="grid-pk">
        ${list.map(pk => `
          <article class="pk-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="pill-stat" style="padding:3px 8px;">${esc(pk.group)}</span>
              <span style="font-family:monospace;font-size:11px;color:var(--accent);">${pk.scenes.length} scene · ${(pk.scenes.length * 3.2).toFixed(1)}s</span>
            </div>
            <h3 class="fx-title" style="font-size:16px;">${esc(pk.name)}</h3>
            <p class="fx-desc">${esc(pk.desc)}</p>
            <div class="pk-tags">
              ${pk.scenes.map(s => `<span class="pk-tag">${esc((FX_BY_ID[s.fx] || {}).name || s.fx)}</span>`).join('')}
            </div>
            <div style="display:flex;gap:6px;margin-top:4px;">
              <button type="button" class="btn btn-accent btn-sm" style="flex:1;" data-load-pk="${esc(pk.id)}">Buka di Composer →</button>
              <button type="button" class="btn btn-sm" data-brief-pk="${esc(pk.id)}">Salin Brief</button>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // --- TAB 6: TIMELINE COMPOSER (RACIK SENDIRI) ---
  function renderComposerTab() {
    const scenes = state.project.scenes;
    const idx = Math.min(state.project.selectedIdx, Math.max(0, scenes.length - 1));
    state.project.selectedIdx = idx;
    const active = scenes[idx];
    const activeFx = active ? (FX_BY_ID[active.fx] || EFFECTS[0]) : EFFECTS[0];
    const totalDur = scenes.reduce((a, s) => a + (Number(s.dur) || 3.2), 0);

    return `
      <div class="toolbar" style="margin-top:14px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <input id="projTitleInput" type="text" value="${esc(state.project.title)}" style="background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:7px 12px;font-weight:800;font-size:14px;width:210px;" />
          <span class="pill-stat"><strong>${scenes.length}</strong> scene · <strong>${totalDur.toFixed(1)}s</strong> · 1080×1920 30fps</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="exportJsonBtn">Export JSON</button>
          <label class="btn btn-sm" style="cursor:pointer;">Import JSON<input type="file" id="importJsonInput" accept=".json" style="display:none;" /></label>
          <button type="button" class="btn btn-sm" id="copyTsxBtn">Salin .tsx</button>
          <button type="button" class="btn btn-sm" id="dlTsxBtn">Unduh .tsx</button>
          <button type="button" class="btn btn-sm" id="snapPngBtn">Simpan PNG</button>
          <button type="button" class="btn btn-accent btn-sm" id="renderVideoBtn">● Render Video MP4/WebM</button>
        </div>
      </div>

      <div id="renderStatusBanner" class="render-bar" style="margin-top:10px;">
        <span id="renderStatusText">Merender video 9:16...</span>
        <strong id="renderStatusPct">0%</strong>
      </div>

      <div class="composer-layout">
        <div class="stage-col">
          <div class="stage-916">
            <canvas id="composerCanvas" width="540" height="960"></canvas>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-accent btn-sm" id="compPlayBtn">${state.project.playing ? 'Pause' : 'Putar'}</button>
            <button type="button" class="btn btn-sm" id="compRestartBtn">Ulang</button>
            <span id="compTimeReadout" style="font-family:monospace;font-size:11px;color:var(--dim);margin-left:auto;">0.0s / ${totalDur.toFixed(1)}s</span>
          </div>
          <input id="compScrubber" type="range" min="0" max="${totalDur.toFixed(2)}" step="0.05" value="${state.project.time.toFixed(2)}" style="width:100%;accent-color:var(--accent);" />
        </div>

        <div class="track-panel">
          <!-- Track 1: Visual Clips -->
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
              <strong style="font-size:12.5px;">Track 1 · Visual Scene (${scenes.length} blok)</strong>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button type="button" class="btn btn-accent btn-sm" id="addClipBtn">+ Tambah Scene</button>
                <button type="button" class="btn btn-sm" id="moveLeftBtn" title="Geser kiri">◀</button>
                <button type="button" class="btn btn-sm" id="moveRightBtn" title="Geser kanan">▶</button>
                <button type="button" class="btn btn-sm" id="dupClipBtn">Gandakan</button>
                <button type="button" class="btn btn-sm btn-danger" id="delClipBtn">Hapus</button>
              </div>
            </div>
            <div class="timeline-strip">
              ${scenes.map((sc, i) => {
                const fx = FX_BY_ID[sc.fx] || EFFECTS[0];
                return `
                  <button type="button" class="clip-pill ${i === idx ? 'active' : ''}" data-sel-clip="${i}">
                    <strong>${i + 1}. ${esc(fx.name)}</strong>
                    <span>${esc(fx.category)} · ${Number(sc.dur).toFixed(1)}s</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Track 2 & 3: Audio (Voice-Over & Musik Latar) -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div style="background:var(--bg);border:1px solid var(--line);border-radius:11px;padding:10px;">
              <div style="font-size:11.5px;font-weight:700;margin-bottom:6px;">Track 2 · Voice-Over / Suara</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <label class="btn btn-sm" style="cursor:pointer;">Upload VO<input type="file" id="uploadVoInput" accept="audio/*" style="display:none;" /></label>
                <button type="button" class="btn btn-sm" id="recordMicBtn">● Rekam Mik</button>
              </div>
              <div style="font-size:10.5px;color:var(--dim);margin-top:5px;">${state.media.voiceName ? 'Aktif: ' + esc(state.media.voiceName) : 'Belum ada file suara (opsional)'}</div>
            </div>
            <div style="background:var(--bg);border:1px solid var(--line);border-radius:11px;padding:10px;">
              <div style="font-size:11.5px;font-weight:700;margin-bottom:6px;">Track 3 · Musik Latar (28%)</div>
              <label class="btn btn-sm" style="cursor:pointer;">Upload Musik<input type="file" id="uploadMusicInput" accept="audio/*" style="display:none;" /></label>
              <div style="font-size:10.5px;color:var(--dim);margin-top:5px;">${state.media.musicName ? 'Aktif: ' + esc(state.media.musicName) : 'Belum ada musik latar (opsional)'}</div>
            </div>
          </div>

          <!-- Active Scene Editor -->
          ${active ? `
            <div style="border-top:1px solid var(--line);padding-top:12px;display:grid;gap:10px;">
              <strong style="font-size:13px;color:var(--accent);">Edit Scene #${idx + 1}: ${esc(activeFx.name)}</strong>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
                <div class="field">
                  <label>Ganti Effect (135 pilihan)</label>
                  <select id="clipFxSelect">
                    ${EFFECTS.map(e => `<option value="${esc(e.id)}" ${e.id === active.fx ? 'selected' : ''}>${esc(e.num)} · ${esc(e.name)} (${esc(e.category)})</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Durasi Scene (detik)</label>
                  <input id="clipDurInput" type="number" min="1" max="15" step="0.2" value="${Number(active.dur).toFixed(1)}" />
                </div>
                <div class="field">
                  <label>Latar (8 preset)</label>
                  <select id="clipBgSelect">
                    <option value="plain" ${active.bg === 'plain' ? 'selected' : ''}>Polos / Footage</option>
                    ${LATAR_LIST.map(l => `<option value="${esc(l.id)}" ${active.bg === l.id ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Gerak Kamera (8 preset)</label>
                  <select id="clipCamSelect">
                    <option value="none" ${active.cam === 'none' ? 'selected' : ''}>Diam</option>
                    ${KAMERA_LIST.map(k => `<option value="${esc(k.id)}" ${active.cam === k.id ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Geser Vertikal (${active.yOffset || 0}px)</label>
                  <input id="clipYInput" type="range" min="-350" max="350" step="10" value="${active.yOffset || 0}" />
                </div>
                <div class="field">
                  <label>Skala (${active.scale || 100}%)</label>
                  <input id="clipScaleInput" type="range" min="60" max="135" step="5" value="${active.scale || 100}" />
                </div>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
                ${Object.keys(activeFx.params || {}).map(k => `
                  <div class="field">
                    <label>Teks: ${esc(k)} (pakai | untuk baris baru)</label>
                    <input type="text" data-clip-param="${esc(k)}" value="${esc((active.params && active.params[k]) ?? activeFx.params[k] ?? '')}" />
                  </div>
                `).join('')}
              </div>

              <div class="field">
                <label>Naskah Ucapan Blok Ini (~${Math.round(active.dur * 2)} kata ideal)</label>
                <textarea id="clipScriptInput" rows="2">${esc(active.naskah || '')}</textarea>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // --- WORKFLOW TABS: FACELESS (3-STEP), TALKING HEAD (4-STEP), CAMPUR (4-STEP) ---
  function renderFacelessWorkflow() {
    const flPakets = PAKETS.filter(p => p.mode === 'Faceless');
    const promptTxt = ENG.generateWorkflowPrompt('faceless', state.wf.facelessScript, state.wf.facelessTemplate, state.wf.facelessDark);
    return `
      <div class="wf-wrap">
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">1</span><div class="wf-title">Pilih Template &amp; Masukkan Naskah / Topik Video Faceless</div></div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:end;">
            <div class="field">
              <label>Template Acuan (${flPakets.length} Paket Faceless)</label>
              <select id="wfFlTpl">
                <option value="Otomatis">Otomatis (biarkan AI pilih kombinasi terbaik)</option>
                ${flPakets.map(p => `<option value="${esc(p.name)}" ${state.wf.facelessTemplate === p.name ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm ${state.wf.facelessDark ? 'btn-accent' : ''}" id="wfFlDarkBtn">Gelap</button>
              <button type="button" class="btn btn-sm ${!state.wf.facelessDark ? 'btn-accent' : ''}" id="wfFlLightBtn">Terang</button>
            </div>
          </div>
          <div class="field">
            <label>Naskah atau Topik (minimal 8 kata)</label>
            <textarea id="wfFlScript" rows="4">${esc(state.wf.facelessScript)}</textarea>
          </div>
        </div>

        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">2</span><div class="wf-title">Salin Prompt AI (termasuk skema 135 effect) → Tempel ke Claude / ChatGPT / Gemini</div></div>
          <div class="code-pre">${esc(promptTxt.slice(0, 1200))}...\n\n[+${EFFECTS.length} katalog effect lengkap ikut tersalin]</div>
          <div><button type="button" class="btn btn-accent" id="wfFlCopyPrompt">Salin Prompt Lengkap (${EFFECTS.length} Effect)</button></div>
        </div>

        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">3</span><div class="wf-title">Tempel Hasil JSON dari AI → Jadikan Video &amp; Render MP4</div></div>
          <div class="field">
            <label>Tempel respons JSON dari AI di sini (atau klik "Pakai Contoh JSON" untuk langsung coba render)</label>
            <textarea id="wfFlJson" rows="5" placeholder='{"judul":"Video Faceless","scenes":[{"fx":"hk-angka-burst","dur":3.2,"params":{"angka":"3","judul":"RAHASIA"}}]}'>${esc(state.wf.facelessJson)}</textarea>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-accent" id="wfFlBuildBtn">Jadikan Video di Timeline →</button>
            <button type="button" class="btn" id="wfFlDemoJsonBtn">Isi Contoh JSON Siap Render</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderTalkingHeadWorkflow() {
    const thPakets = PAKETS.filter(p => p.mode === 'Talking Head');
    const promptTxt = ENG.generateWorkflowPrompt('talking-head', state.wf.thTranscript, state.wf.thTemplate, true);
    return `
      <div class="wf-wrap">
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">1</span><div class="wf-title">Pilih Video Talking Head Vertikal (9:16 — Tetap Lokal di Perangkatmu)</div></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="field">
              <label>Template Acuan (${thPakets.length} Paket Talking Head)</label>
              <select id="wfThTpl">
                <option value="Otomatis">Otomatis</option>
                ${thPakets.map(p => `<option value="${esc(p.name)}" ${state.wf.thTemplate === p.name ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Pasang Footage MP4 / Gambar (opsional)</label>
              <label class="btn" style="cursor:pointer;">${state.media.footageName ? 'Footage: ' + esc(state.media.footageName) : 'Pilih File Video MP4 / Foto'}<input type="file" id="wfThFootage" accept="video/*,image/*" style="display:none;" /></label>
            </div>
          </div>
        </div>

        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">2</span><div class="wf-title">Tempel Naskah / Transkrip Ucapan</div></div>
          <div class="field">
            <textarea id="wfThTranscript" rows="3">${esc(state.wf.thTranscript)}</textarea>
          </div>
        </div>

        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">3</span><div class="wf-title">Salin Prompt AI Talking Head</div></div>
          <div class="code-pre">${esc(promptTxt.slice(0, 950))}...</div>
          <div><button type="button" class="btn btn-accent" id="wfThCopyPrompt">Salin Prompt Talking Head</button></div>
        </div>

        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">4</span><div class="wf-title">Tempel JSON AI &amp; Jadikan Video Talking Head</div></div>
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;">
            <input type="checkbox" id="wfThAutoZoom" ${state.wf.thAutoZoom ? 'checked' : ''} /> Tambah kamera Punch-In / Jump Zoom otomatis pada bagian tanpa effect
          </label>
          <textarea id="wfThJson" rows="4" class="field" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px;" placeholder='Tempel hasil JSON AI di sini...'>${esc(state.wf.thJson)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-accent" id="wfThBuildBtn">Jadikan Video Talking Head →</button>
            <button type="button" class="btn" id="wfThDemoJsonBtn">Isi Contoh JSON Talking Head</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderCampurWorkflow() {
    const cmPakets = PAKETS.filter(p => p.mode === 'Campur');
    const promptTxt = ENG.generateWorkflowPrompt('campur', state.wf.campurTranscript, state.wf.campurTemplate, true);
    return `
      <div class="wf-wrap">
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">1</span><div class="wf-title">Video Campur (Talking Head + Cutaway Motion Graphics Layar Penuh)</div></div>
          <p class="fx-desc">AI otomatis menentukan kapan wajahmu tampil dengan overlay, dan kapan layar beralih ke motion graphics/diagram sementara suaramu tetap mengalir.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="field">
              <label>Template Acuan (${cmPakets.length} Paket Campur)</label>
              <select id="wfCmTpl">
                <option value="Otomatis">Otomatis</option>
                ${cmPakets.map(p => `<option value="${esc(p.name)}" ${state.wf.campurTemplate === p.name ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Pasang Footage Utama</label>
              <label class="btn" style="cursor:pointer;">${state.media.footageName ? 'Footage: ' + esc(state.media.footageName) : 'Pilih Video MP4'}<input type="file" id="wfCmFootage" accept="video/*,image/*" style="display:none;" /></label>
            </div>
          </div>
        </div>
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">2</span><div class="wf-title">Naskah &amp; Salin Prompt Campur</div></div>
          <textarea id="wfCmTranscript" rows="3" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px;">${esc(state.wf.campurTranscript)}</textarea>
          <div><button type="button" class="btn btn-accent" id="wfCmCopyPrompt">Salin Prompt Campur (${EFFECTS.length} Effect)</button></div>
        </div>
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">3</span><div class="wf-title">Tempel JSON AI → Jadikan Video Campur</div></div>
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;">
            <input type="checkbox" id="wfCmKeepCap" ${state.wf.campurKeepCaption ? 'checked' : ''} /> Caption tetap tampil saat grafik layar penuh (skala otomatis 85% agar aman)
          </label>
          <textarea id="wfCmJson" rows="4" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px;" placeholder='Tempel JSON dari AI...'>${esc(state.wf.campurJson)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-accent" id="wfCmBuildBtn">Jadikan Video Campur →</button>
            <button type="button" class="btn" id="wfCmDemoJsonBtn">Isi Contoh JSON Campur</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderGuideTab() {
    return `
      <div class="wf-wrap">
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">1</span><div class="wf-title">Render Langsung di Browser (MP4 / WebM — Tanpa Install)</div></div>
          <p class="fx-desc">Susun scene di tab <strong>Racik Sendiri</strong> (atau lewat 61 Paket / Workflow Faceless, Talking Head, Campur), lalu klik tombol kuning <strong>Render Video MP4/WebM</strong>. Browser merekam stream Canvas 9:16 (1080×1920 @ 30fps) plus Voice-Over &amp; Musik secara lokal dan langsung mengunduh file video ke folder Download.</p>
        </div>
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">2</span><div class="wf-title">Overlay Chroma Key (Blue / Green Screen) untuk CapCut &amp; Premiere</div></div>
          <p class="fx-desc">Buka panel <strong>Brand &amp; preview</strong> di bagian atas, ubah <em>Latar preview &amp; render</em> menjadi <strong>Green screen (#00FF00)</strong> atau <strong>Blue screen (#0000FF)</strong>, lalu render videonya. Di CapCut/Premiere cukup aktifkan Chroma Key untuk menempelkan motion graphics langsung di atas rekamanmu.</p>
        </div>
        <div class="wf-step">
          <div class="wf-head"><span class="wf-num">3</span><div class="wf-title">Render Kualitas Studio &amp; Transparan (ProRes 4444) via Remotion CLI</div></div>
          <p class="fx-desc">Klik <strong>Unduh .tsx</strong> dari Editor atau Timeline Composer, lalu jalankan di proyek Remotion lokal:</p>
          <div class="code-pre"># 1. Inisialisasi proyek Remotion baru
npx create-video@latest --yes --blank studio-motion
cd studio-motion
npm install && npx remotion add @remotion/google-fonts

# 2. Taruh file .tsx hasil unduhan ke folder src/, lalu render MP4 standar:
npx remotion render MotionVideo out/video_v01.mp4

# 3. Render overlay transparan (ProRes 4444 .mov):
npx remotion render MotionVideo out/overlay_v01.mov --props='{"transparent":true}' --image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444</div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // EFFECT DETAIL EDITOR MODAL
  // =========================================================================
  function openEffectModal(fxId) {
    const fx = FX_BY_ID[fxId];
    if (!fx) return;
    state.modalFx = fx;
    state.modalParams = Object.assign({}, fx.params || {});
    state.modalDur = fx.dur || 3.4;
    state.modalBg = 'plain';
    state.modalCam = 'none';
    state.modalYOffset = 0;
    state.modalScale = 100;
    state.modalPlaying = true;
    state.modalTime = 0;

    document.getElementById('modalFxTitle').textContent = `${fx.num} · ${fx.name} (${fx.category})`;
    document.getElementById('modalFxDesc').textContent = fx.desc;

    const paramFields = Object.keys(fx.params || {}).map(k => `
      <div class="field">
        <label>${esc(k)}</label>
        <input type="text" data-mparam="${esc(k)}" value="${esc(state.modalParams[k])}" />
      </div>
    `).join('') || `<div style="font-size:12px;color:var(--dim);">Effect ini berjalan otomatis tanpa input teks tambahan.</div>`;

    document.getElementById('modalParamsBox').innerHTML = paramFields;
    document.getElementById('modalDurInput').value = state.modalDur;
    document.getElementById('modalBgSelect').value = state.modalBg;
    document.getElementById('modalCamSelect').value = state.modalCam;
    document.getElementById('modalYInput').value = 0;
    document.getElementById('modalScaleInput').value = 100;

    document.querySelectorAll('[data-mparam]').forEach(inp => {
      inp.addEventListener('input', () => { state.modalParams[inp.dataset.mparam] = inp.value; });
    });

    document.getElementById('fxModalBg').classList.add('open');
  }

  function closeEffectModal() {
    document.getElementById('fxModalBg').classList.remove('open');
    state.modalFx = null;
  }

  function loadFootageFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    state.media.footageName = file.name;
    if (file.type.startsWith('video/')) {
      const v = document.createElement('video');
      v.src = url; v.muted = true; v.loop = true; v.playsInline = true;
      v.onloadeddata = () => { v.play().catch(() => {}); };
      state.media.footageEl = v;
    } else {
      const img = new Image();
      img.src = url;
      state.media.footageEl = img;
    }
    state.brand.bgMode = 'footage';
    const sel = document.getElementById('setBgMode');
    if (sel) sel.value = 'footage';
    showToast('Footage dipasang ke preview & render!');
  }

  function parseAndLoadAiJson(rawJson, mode) {
    try {
      const cleaned = rawJson.trim().replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      const list = parsed.scenes || parsed.scene;
      if (!Array.isArray(list) || !list.length) throw new Error('Array scenes kosong');
      state.project.title = parsed.judul || `Video ${mode}`;
      if (parsed.tema === 'terang') { state.brand.lightMode = true; applyBrandCss(); }
      state.project.scenes = list.map((s, i) => {
        const fxId = s.fx || s.effect || 'hk-angka-burst';
        const def = FX_BY_ID[fxId] || EFFECTS[0];
        return {
          sid: 'ai-' + Date.now() + '-' + i,
          fx: def.id,
          dur: Number(s.dur) || def.dur || 3.2,
          bg: s.bg || 'plain',
          cam: s.cam || (mode === 'talking' && state.wf.thAutoZoom && i % 2 === 1 ? 'cam-punch-in' : 'none'),
          yOffset: 0,
          scale: (mode === 'campur' && state.wf.campurKeepCaption) ? 88 : 100,
          lightMode: parsed.tema === 'terang',
          naskah: s.naskah || '',
          params: Object.assign({}, def.params, s.params || s.teks || {})
        };
      });
      state.project.selectedIdx = 0;
      state.project.time = 0;
      setTab('composer');
      showToast(`${state.project.scenes.length} scene masuk Timeline — siap Render!`);
    } catch (err) {
      showToast('Format JSON tidak valid. Pastikan paste JSON murni.');
    }
  }

  // =========================================================================
  // EVENT WIRING PER TAB
  // =========================================================================
  function wireCurrentTabEvents() {
    document.querySelectorAll('[data-jump-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.jumpTab)));

    // Effect catalog events
    const search = document.getElementById('fxSearchInput');
    if (search) {
      search.addEventListener('input', () => {
        state.query = search.value;
        document.getElementById('fxGridWrap').innerHTML = renderEffectCardsHtml();
        document.getElementById('fxFilteredCount').textContent = String(getFilteredEffects().length);
        bindCardCanvases();
        wireEffectCardButtons();
      });
    }
    document.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
      state.cat = b.dataset.cat;
      renderTabContent();
    }));
    document.querySelectorAll('[data-logo-style]').forEach(b => b.addEventListener('click', () => {
      state.brand.logoStyle = b.dataset.logoStyle;
      renderTabContent();
    }));
    const svgD = document.getElementById('dlLogoSvgDark');
    const svgL = document.getElementById('dlLogoSvgLight');
    const pngB = document.getElementById('dlLogoPng');
    if (svgD) svgD.addEventListener('click', () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="96" fill="${state.brand.bg}"/><rect x="116" y="116" width="280" height="280" rx="64" fill="${state.brand.accent}"/><text x="256" y="292" text-anchor="middle" font-family="Oswald,sans-serif" font-size="140" font-weight="700" fill="#0A0A0A">${esc(state.brand.shortName.slice(0,2).toUpperCase())}</text></svg>`;
      downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'logo-gelap.svg');
      showToast('SVG latar gelap diunduh!');
    });
    if (svgL) svgL.addEventListener('click', () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="96" fill="#F2F2EE"/><rect x="116" y="116" width="280" height="280" rx="64" fill="${state.brand.accent}"/><text x="256" y="292" text-anchor="middle" font-family="Oswald,sans-serif" font-size="140" font-weight="700" fill="#0A0A0A">${esc(state.brand.shortName.slice(0,2).toUpperCase())}</text></svg>`;
      downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'logo-terang.svg');
      showToast('SVG latar terang diunduh!');
    });
    if (pngB) pngB.addEventListener('click', () => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      ENG.drawAnimatedLogo(c.getContext('2d'), 256, 256, 360, 1.5, state.brand.logoStyle, state.brand, state.media.logoImg);
      c.toBlob(b => { if (b) downloadBlob(b, 'logo-transparan.png'); showToast('PNG transparan diunduh!'); });
    });
    wireEffectCardButtons();

    // Pakets tab events
    document.querySelectorAll('[data-pkf]').forEach(b => b.addEventListener('click', () => { state.paketFilter = b.dataset.pkf; renderTabContent(); }));
    document.querySelectorAll('[data-load-pk]').forEach(b => b.addEventListener('click', () => {
      const pk = PAKETS.find(p => p.id === b.dataset.loadPk);
      if (!pk) return;
      state.project.title = pk.name;
      state.project.scenes = pk.scenes.map((s, i) => {
        const fx = FX_BY_ID[s.fx] || EFFECTS[0];
        return { sid: 'pk-' + i, fx: fx.id, dur: s.dur || fx.dur || 3.2, bg: 'plain', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: '', params: Object.assign({}, fx.params) };
      });
      state.project.selectedIdx = 0; state.project.time = 0;
      setTab('composer');
      showToast(`Paket "${pk.name}" dimuat ke Timeline!`);
    }));
    document.querySelectorAll('[data-brief-pk]').forEach(b => b.addEventListener('click', () => {
      const pk = PAKETS.find(p => p.id === b.dataset.briefPk);
      if (!pk) return;
      const brief = `BRIEF PAKET: ${pk.name} (${pk.mode})\n${pk.desc}\nResolusi: 1080x1920 @ 30fps\nUrutan Scene:\n` + pk.scenes.map((s, i) => `${i + 1}. ${s.fx} (${s.dur}s)`).join('\n');
      copyText(brief, 'Brief paket tersalin!');
    }));

    // Composer events
    const projTitle = document.getElementById('projTitleInput');
    if (projTitle) projTitle.addEventListener('input', () => { state.project.title = projTitle.value; });
    const playBtn = document.getElementById('compPlayBtn');
    if (playBtn) playBtn.addEventListener('click', () => { state.project.playing = !state.project.playing; playBtn.textContent = state.project.playing ? 'Pause' : 'Putar'; });
    const restBtn = document.getElementById('compRestartBtn');
    if (restBtn) restBtn.addEventListener('click', () => { state.project.time = 0; });
    const scrub = document.getElementById('compScrubber');
    if (scrub) scrub.addEventListener('input', () => { state.project.time = Number(scrub.value); });

    document.querySelectorAll('[data-sel-clip]').forEach(b => b.addEventListener('click', () => {
      state.project.selectedIdx = Number(b.dataset.selClip);
      renderTabContent();
    }));
    const addClip = document.getElementById('addClipBtn');
    if (addClip) addClip.addEventListener('click', () => {
      const fx = EFFECTS[(state.project.scenes.length * 7) % EFFECTS.length];
      state.project.scenes.push({ sid: 's-' + Date.now(), fx: fx.id, dur: fx.dur || 3.2, bg: 'plain', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: '', params: Object.assign({}, fx.params) });
      state.project.selectedIdx = state.project.scenes.length - 1;
      renderTabContent();
    });
    const mvL = document.getElementById('moveLeftBtn');
    if (mvL) mvL.addEventListener('click', () => {
      const i = state.project.selectedIdx;
      if (i > 0) { const arr = state.project.scenes; [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; state.project.selectedIdx = i - 1; renderTabContent(); }
    });
    const mvR = document.getElementById('moveRightBtn');
    if (mvR) mvR.addEventListener('click', () => {
      const i = state.project.selectedIdx;
      const arr = state.project.scenes;
      if (i < arr.length - 1) { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; state.project.selectedIdx = i + 1; renderTabContent(); }
    });
    const dupB = document.getElementById('dupClipBtn');
    if (dupB) dupB.addEventListener('click', () => {
      const cur = state.project.scenes[state.project.selectedIdx];
      if (!cur) return;
      const copy = JSON.parse(JSON.stringify(cur)); copy.sid = 's-' + Date.now();
      state.project.scenes.splice(state.project.selectedIdx + 1, 0, copy);
      state.project.selectedIdx += 1;
      renderTabContent();
    });
    const delB = document.getElementById('delClipBtn');
    if (delB) delB.addEventListener('click', () => {
      if (state.project.scenes.length <= 1) { showToast('Minimal 1 scene di timeline.'); return; }
      state.project.scenes.splice(state.project.selectedIdx, 1);
      state.project.selectedIdx = Math.max(0, state.project.selectedIdx - 1);
      renderTabContent();
    });

    const curClip = state.project.scenes[state.project.selectedIdx];
    if (curClip) {
      const fxSel = document.getElementById('clipFxSelect');
      if (fxSel) fxSel.addEventListener('change', () => {
        curClip.fx = fxSel.value;
        curClip.params = Object.assign({}, (FX_BY_ID[fxSel.value] || EFFECTS[0]).params);
        renderTabContent();
      });
      const durInp = document.getElementById('clipDurInput');
      if (durInp) durInp.addEventListener('input', () => { curClip.dur = Math.max(0.8, Number(durInp.value) || 3); });
      const bgSel = document.getElementById('clipBgSelect');
      if (bgSel) bgSel.addEventListener('change', () => { curClip.bg = bgSel.value; });
      const camSel = document.getElementById('clipCamSelect');
      if (camSel) camSel.addEventListener('change', () => { curClip.cam = camSel.value; });
      const yInp = document.getElementById('clipYInput');
      if (yInp) yInp.addEventListener('input', () => { curClip.yOffset = Number(yInp.value); });
      const sInp = document.getElementById('clipScaleInput');
      if (sInp) sInp.addEventListener('input', () => { curClip.scale = Number(sInp.value); });
      const scInp = document.getElementById('clipScriptInput');
      if (scInp) scInp.addEventListener('input', () => { curClip.naskah = scInp.value; });
      document.querySelectorAll('[data-clip-param]').forEach(inp => {
        inp.addEventListener('input', () => { curClip.params[inp.dataset.clipParam] = inp.value; });
      });
    }

    // Audio uploads & mic recording
    const voInp = document.getElementById('uploadVoInput');
    if (voInp) voInp.addEventListener('change', () => {
      const f = voInp.files && voInp.files[0]; if (!f) return;
      state.media.voiceUrl = URL.createObjectURL(f); state.media.voiceName = f.name;
      renderTabContent(); showToast('Voice-Over ditambahkan ke Track 2!');
    });
    const muInp = document.getElementById('uploadMusicInput');
    if (muInp) muInp.addEventListener('change', () => {
      const f = muInp.files && muInp.files[0]; if (!f) return;
      state.media.musicUrl = URL.createObjectURL(f); state.media.musicName = f.name;
      renderTabContent(); showToast('Musik latar ditambahkan ke Track 3!');
    });
    const micBtn = document.getElementById('recordMicBtn');
    if (micBtn) micBtn.addEventListener('click', async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showToast('Rekam mik tidak didukung di mode ini.'); return; }
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        const rec = new MediaRecorder(s);
        const chunks = [];
        rec.ondataavailable = e => chunks.push(e.data);
        rec.onstop = () => {
          s.getTracks().forEach(t => t.stop());
          const blob = new Blob(chunks, { type: 'audio/webm' });
          state.media.voiceUrl = URL.createObjectURL(blob);
          state.media.voiceName = 'Rekaman-Mik.webm';
          renderTabContent(); showToast('Rekaman suara selesai & masuk Track 2!');
        };
        rec.start();
        micBtn.textContent = '■ Stop (5s)';
        setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, 5000);
      } catch (e) { showToast('Izin mikrofon ditolak.'); }
    });

    // Export / Render buttons in Composer
    const expJ = document.getElementById('exportJsonBtn');
    if (expJ) expJ.addEventListener('click', () => {
      const payload = { nama: state.project.title, scenes: state.project.scenes, brand: state.brand };
      downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `${state.project.title.replace(/\s+/g, '_')}.json`);
      showToast('File proyek JSON diunduh!');
    });
    const impJ = document.getElementById('importJsonInput');
    if (impJ) impJ.addEventListener('change', () => {
      const f = impJ.files && impJ.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => parseAndLoadAiJson(String(r.result || ''), 'import');
      r.readAsText(f);
    });
    const copyTsx = document.getElementById('copyTsxBtn');
    if (copyTsx) copyTsx.addEventListener('click', () => copyText(ENG.generateRemotionTsx(state.project.title, state.project.scenes, state.brand), 'Kode Remotion .tsx tersalin!'));
    const dlTsx = document.getElementById('dlTsxBtn');
    if (dlTsx) dlTsx.addEventListener('click', () => {
      const code = ENG.generateRemotionTsx(state.project.title, state.project.scenes, state.brand);
      downloadBlob(new Blob([code], { type: 'text/plain' }), `${state.project.title.replace(/\s+/g, '_')}.tsx`);
      showToast('File Remotion .tsx diunduh!');
    });
    const snapBtn = document.getElementById('snapPngBtn');
    if (snapBtn) snapBtn.addEventListener('click', () => {
      const c = document.getElementById('composerCanvas');
      if (c) c.toBlob(b => { if (b) downloadBlob(b, `${state.project.title.replace(/\s+/g, '_')}_frame.png`); showToast('Snapshot PNG tersimpan!'); });
    });
    const renderBtn = document.getElementById('renderVideoBtn');
    if (renderBtn) renderBtn.addEventListener('click', async () => {
      const bar = document.getElementById('renderStatusBanner');
      const txt = document.getElementById('renderStatusText');
      const pct = document.getElementById('renderStatusPct');
      if (bar) bar.classList.add('show');
      renderBtn.disabled = true;
      try {
        const res = await ENG.renderTimelineToVideo(state.project.scenes, state.brand, state.media, (p, el, tot) => {
          if (txt) txt.textContent = `Merender video 1080×1920 @ 30fps (${el.toFixed(1)}s / ${tot.toFixed(1)}s)...`;
          if (pct) pct.textContent = p + '%';
        });
        downloadBlob(res.blob, `${state.project.title.replace(/\s+/g, '_')}.${res.ext}`);
        showToast(`Video .${res.ext.toUpperCase()} selesai & tersimpan di Download!`);
      } catch (e) {
        showToast('Gagal merender video: ' + (e.message || 'browser tidak mendukung MediaRecorder'));
      } finally {
        renderBtn.disabled = false;
        if (bar) bar.classList.remove('show');
      }
    });

    // Workflow Tab Events (Faceless / Talking Head / Campur)
    wireWorkflowEvents();
  }

  function wireEffectCardButtons() {
    document.querySelectorAll('[data-open-fx]').forEach(el => {
      el.addEventListener('click', () => openEffectModal(el.dataset.openFx));
    });
    document.querySelectorAll('[data-copy-fx]').forEach(el => {
      el.addEventListener('click', () => {
        const fx = FX_BY_ID[el.dataset.copyFx];
        if (!fx) return;
        const spec = `MOTION EFFECT #${fx.num} · ${fx.name} (${fx.category})\nResolusi: 1080x1920 (9:16) @ 30fps · Durasi: ${fx.dur}s\nDeskripsi: ${fx.desc}\nParameter: ${JSON.stringify(fx.params)}`;
        copyText(spec, `Prompt "${fx.name}" tersalin!`);
      });
    });
    document.querySelectorAll('[data-add-fx]').forEach(el => {
      el.addEventListener('click', () => {
        const fx = FX_BY_ID[el.dataset.addFx];
        if (!fx) return;
        state.project.scenes.push({ sid: 's-' + Date.now(), fx: fx.id, dur: fx.dur || 3.2, bg: 'plain', cam: 'none', yOffset: 0, scale: 100, lightMode: false, naskah: '', params: Object.assign({}, fx.params) });
        updateComposerBadge();
        showToast(`"${fx.name}" masuk ke Racik Sendiri (${state.project.scenes.length} scene)!`);
      });
    });
  }

  function wireWorkflowEvents() {
    // Faceless
    const flTpl = document.getElementById('wfFlTpl');
    if (flTpl) flTpl.addEventListener('change', () => { state.wf.facelessTemplate = flTpl.value; renderTabContent(); });
    const flSc = document.getElementById('wfFlScript');
    if (flSc) flSc.addEventListener('input', () => { state.wf.facelessScript = flSc.value; });
    const flD = document.getElementById('wfFlDarkBtn');
    if (flD) flD.addEventListener('click', () => { state.wf.facelessDark = true; renderTabContent(); });
    const flL = document.getElementById('wfFlLightBtn');
    if (flL) flL.addEventListener('click', () => { state.wf.facelessDark = false; renderTabContent(); });
    const flCp = document.getElementById('wfFlCopyPrompt');
    if (flCp) flCp.addEventListener('click', () => copyText(ENG.generateWorkflowPrompt('faceless', state.wf.facelessScript, state.wf.facelessTemplate, state.wf.facelessDark), 'Prompt Faceless 135 effect tersalin!'));
    const flJs = document.getElementById('wfFlJson');
    if (flJs) flJs.addEventListener('input', () => { state.wf.facelessJson = flJs.value; });
    const flDemo = document.getElementById('wfFlDemoJsonBtn');
    if (flDemo) flDemo.addEventListener('click', () => {
      state.wf.facelessJson = JSON.stringify({
        judul: 'Faceless Cepat 15 Detik',
        tema: state.wf.facelessDark ? 'gelap' : 'terang',
        scenes: [
          { fx: 'hk-angka-burst', dur: 3.2, naskah: 'Tiga alasan kenapa video kamu wajib pakai motion.', params: { angka: '3', judul: 'ALASAN UTAMA', pita: 'WAJIB PAKAI MOTION', catatan: 'bukan sekadar gaya!' } },
          { fx: 'fl-kartu-poin-bertumpuk', dur: 3.6, naskah: 'Pertama menahan mata, kedua memperjelas pesan, ketiga bikin rapi.', params: { judul: '3 DAMPAK NYATA', items: '01::Retensi 3 detik naik|02::Pesan langsung nempel|03::Bisa render cepat' } },
          { fx: 'dt-stopwatch', dur: 3.4, naskah: 'Hemat sampai delapan puluh persen waktu editing.', params: { angka: '80%', label: 'HEMAT WAKTU EDIT' } },
          { fx: 'ov-endcard-follow', dur: 3.2, naskah: 'Simpan dan follow biar gak ketinggalan.', params: { handle: state.brand.handle, bio: 'Katalog 135 Motion Effect Gratis' } }
        ]
      }, null, 2);
      renderTabContent();
    });
    const flBuild = document.getElementById('wfFlBuildBtn');
    if (flBuild) flBuild.addEventListener('click', () => parseAndLoadAiJson(state.wf.facelessJson, 'faceless'));

    // Talking Head
    const thF = document.getElementById('wfThFootage');
    if (thF) thF.addEventListener('change', () => { loadFootageFile(thF.files[0]); renderTabContent(); });
    const thTr = document.getElementById('wfThTranscript');
    if (thTr) thTr.addEventListener('input', () => { state.wf.thTranscript = thTr.value; });
    const thCp = document.getElementById('wfThCopyPrompt');
    if (thCp) thCp.addEventListener('click', () => copyText(ENG.generateWorkflowPrompt('talking-head', state.wf.thTranscript, state.wf.thTemplate, true), 'Prompt Talking Head tersalin!'));
    const thJs = document.getElementById('wfThJson');
    if (thJs) thJs.addEventListener('input', () => { state.wf.thJson = thJs.value; });
    const thDemo = document.getElementById('wfThDemoJsonBtn');
    if (thDemo) thDemo.addEventListener('click', () => {
      state.wf.thJson = JSON.stringify({
        judul: 'Talking Head Tajam',
        scenes: [
          { fx: 'th-keyword-emas', dur: 3.4, params: { atas: 'KUNCI TALKING HEAD', kata: 'RETENSI', bawah: 'ganti visual tiap 4 detik' } },
          { fx: 'th-kartu-dulu-sekarang', dur: 3.6, params: { lama: 'DULU::Polos tanpa grafik', baru: 'SEKARANG::Overlay rapi 9:16' } },
          { fx: 'ov-lower-third', dur: 3.2, params: { nama: state.brand.shortName, peran: state.brand.handle } }
        ]
      }, null, 2);
      renderTabContent();
    });
    const thBuild = document.getElementById('wfThBuildBtn');
    if (thBuild) thBuild.addEventListener('click', () => parseAndLoadAiJson(state.wf.thJson, 'talking'));

    // Campur
    const cmF = document.getElementById('wfCmFootage');
    if (cmF) cmF.addEventListener('change', () => { loadFootageFile(cmF.files[0]); renderTabContent(); });
    const cmTr = document.getElementById('wfCmTranscript');
    if (cmTr) cmTr.addEventListener('input', () => { state.wf.campurTranscript = cmTr.value; });
    const cmCp = document.getElementById('wfCmCopyPrompt');
    if (cmCp) cmCp.addEventListener('click', () => copyText(ENG.generateWorkflowPrompt('campur', state.wf.campurTranscript, state.wf.campurTemplate, true), 'Prompt Campur tersalin!'));
    const cmJs = document.getElementById('wfCmJson');
    if (cmJs) cmJs.addEventListener('input', () => { state.wf.campurJson = cmJs.value; });
    const cmDemo = document.getElementById('wfCmDemoJsonBtn');
    if (cmDemo) cmDemo.addEventListener('click', () => {
      state.wf.campurJson = JSON.stringify({
        judul: 'Video Campur Edukasi',
        scenes: [
          { fx: 'hk-jangan-ganti', dur: 3.4, params: { jangan: 'JANGAN: Monoton 1 sudut kamera', ganti: 'GANTI: Campur Talking Head + Diagram' } },
          { fx: 'th-angka-langkah', dur: 3.2, params: { angka: '01', total: '3', judul: 'BUKA DENGAN KONTRAS' } },
          { fx: 'ex-alur-3-langkah', dur: 3.6, params: { judul: 'ALUR PRODUKSI', items: '01·Rekam|02·Racik Motion|03·Render MP4' } },
          { fx: 'ov-cta-komen', dur: 3.2, params: { judul: 'MAU COBA STUDIONYA?', kata: 'GAS' } }
        ]
      }, null, 2);
      renderTabContent();
    });
    const cmBuild = document.getElementById('wfCmBuildBtn');
    if (cmBuild) cmBuild.addEventListener('click', () => parseAndLoadAiJson(state.wf.campurJson, 'campur'));
  }

  // =========================================================================
  // GLOBAL HEADER, BRAND SETTINGS & MODAL CONTROLS
  // =========================================================================
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

  const setName = document.getElementById('setBrandName');
  const setBg = document.getElementById('setBgColor');
  const setAcc = document.getElementById('setAccentColor');
  const setHdl = document.getElementById('setHandle');
  const setMode = document.getElementById('setBgMode');
  const setDarken = document.getElementById('setDarken');
  const setSafe = document.getElementById('setSafeArea');
  const setLight = document.getElementById('setLightTheme');
  const setFoot = document.getElementById('setFootageFile');
  const setLogo = document.getElementById('setLogoFile');

  if (setName) { setName.value = state.brand.shortName; setName.addEventListener('input', () => { state.brand.shortName = setName.value || 'MOTION STUDIO'; applyBrandCss(); }); }
  if (setBg) { setBg.value = state.brand.bg; setBg.addEventListener('input', () => { state.brand.bg = setBg.value; }); }
  if (setAcc) { setAcc.value = state.brand.accent; setAcc.addEventListener('input', () => { state.brand.accent = setAcc.value; applyBrandCss(); }); }
  if (setHdl) { setHdl.value = state.brand.handle; setHdl.addEventListener('input', () => { state.brand.handle = setHdl.value; }); }
  if (setMode) setMode.addEventListener('change', () => { state.brand.bgMode = setMode.value; });
  if (setDarken) setDarken.addEventListener('input', () => { state.brand.darken = Number(setDarken.value); });
  if (setSafe) setSafe.addEventListener('change', () => { state.brand.safeArea = setSafe.checked; });
  if (setLight) { setLight.checked = state.brand.lightMode; setLight.addEventListener('change', () => { state.brand.lightMode = setLight.checked; applyBrandCss(); }); }
  if (setFoot) setFoot.addEventListener('change', () => loadFootageFile(setFoot.files[0]));
  if (setLogo) setLogo.addEventListener('change', () => {
    const f = setLogo.files && setLogo.files[0]; if (!f) return;
    const img = new Image(); img.src = URL.createObjectURL(f);
    state.media.logoImg = img; showToast('Logo kustom dipasang!');
  });

  // Modal controls
  document.getElementById('closeModalBtn').addEventListener('click', closeEffectModal);
  document.getElementById('fxModalBg').addEventListener('click', e => { if (e.target.id === 'fxModalBg') closeEffectModal(); });
  document.getElementById('modalPlayBtn').addEventListener('click', () => {
    state.modalPlaying = !state.modalPlaying;
    document.getElementById('modalPlayBtn').textContent = state.modalPlaying ? 'Pause' : 'Putar';
  });
  document.getElementById('modalDurInput').addEventListener('input', e => { state.modalDur = Math.max(1, Number(e.target.value) || 3); });
  document.getElementById('modalBgSelect').addEventListener('change', e => { state.modalBg = e.target.value; });
  document.getElementById('modalCamSelect').addEventListener('change', e => { state.modalCam = e.target.value; });
  document.getElementById('modalYInput').addEventListener('input', e => { state.modalYOffset = Number(e.target.value); });
  document.getElementById('modalScaleInput').addEventListener('input', e => { state.modalScale = Number(e.target.value); });

  // Populate modal latar & camera dropdowns
  const mBg = document.getElementById('modalBgSelect');
  LATAR_LIST.forEach(l => { const o = document.createElement('option'); o.value = l.id; o.textContent = l.name; mBg.appendChild(o); });
  const mCam = document.getElementById('modalCamSelect');
  KAMERA_LIST.forEach(k => { const o = document.createElement('option'); o.value = k.id; o.textContent = k.name; mCam.appendChild(o); });

  document.getElementById('modalAddComposerBtn').addEventListener('click', () => {
    if (!state.modalFx) return;
    state.project.scenes.push({
      sid: 'm-' + Date.now(), fx: state.modalFx.id, dur: state.modalDur,
      bg: state.modalBg, cam: state.modalCam, yOffset: state.modalYOffset, scale: state.modalScale,
      lightMode: state.brand.lightMode, naskah: '', params: Object.assign({}, state.modalParams)
    });
    updateComposerBadge();
    closeEffectModal();
    setTab('composer');
    showToast('Effect ditambahkan ke Timeline!');
  });
  document.getElementById('modalCopyTsxBtn').addEventListener('click', () => {
    if (!state.modalFx) return;
    const code = ENG.generateRemotionTsx(state.modalFx.name, [{ fx: state.modalFx.id, dur: state.modalDur, bg: state.modalBg, cam: state.modalCam, params: state.modalParams }], state.brand);
    copyText(code, 'Kode Remotion .tsx tersalin!');
  });
  document.getElementById('modalDlTsxBtn').addEventListener('click', () => {
    if (!state.modalFx) return;
    const code = ENG.generateRemotionTsx(state.modalFx.name, [{ fx: state.modalFx.id, dur: state.modalDur, bg: state.modalBg, cam: state.modalCam, params: state.modalParams }], state.brand);
    downloadBlob(new Blob([code], { type: 'text/plain' }), `${state.modalFx.id}.tsx`);
    showToast('File Remotion .tsx diunduh!');
  });
  document.getElementById('modalPngBtn').addEventListener('click', () => {
    const c = document.getElementById('modalCanvas');
    if (c) c.toBlob(b => { if (b) downloadBlob(b, `${state.modalFx.id}.png`); showToast('PNG frame diunduh!'); });
  });
  document.getElementById('modalRenderBtn').addEventListener('click', async () => {
    if (!state.modalFx) return;
    const btn = document.getElementById('modalRenderBtn');
    btn.disabled = true; btn.textContent = 'Merender...';
    try {
      const res = await ENG.renderTimelineToVideo(
        [{ fx: state.modalFx.id, dur: state.modalDur, bg: state.modalBg, cam: state.modalCam, yOffset: state.modalYOffset, scale: state.modalScale, params: state.modalParams }],
        state.brand, state.media, p => { btn.textContent = `Merender ${p}%`; }
      );
      downloadBlob(res.blob, `${state.modalFx.id}.${res.ext}`);
      showToast(`Video ${state.modalFx.id}.${res.ext} selesai!`);
    } catch (e) {
      showToast('Gagal merender video.');
    } finally {
      btn.disabled = false; btn.textContent = '● Render Video';
    }
  });

  // =========================================================================
  // MAIN ANIMATION LOOP (Hero Logo, Visible Effect Cards, Modal, Composer)
  // =========================================================================
  let lastTs = 0;
  function tick(ts) {
    requestAnimationFrame(tick);
    const dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
    lastTs = ts;
    const nowSec = ts / 1000;

    // 1. Hero Logo Canvas
    const heroLogo = document.getElementById('heroLogoCanvas');
    if (heroLogo) {
      const lctx = heroLogo.getContext('2d');
      lctx.clearRect(0, 0, heroLogo.width, heroLogo.height);
      lctx.fillStyle = state.brand.lightMode ? '#E8E8E1' : '#080808';
      lctx.fillRect(0, 0, heroLogo.width, heroLogo.height);
      ENG.drawAnimatedLogo(lctx, 110, 90, 96, nowSec % 3.2, state.brand.logoStyle, state.brand, state.media.logoImg);
      lctx.fillStyle = state.brand.lightMode ? '#0A0A0A' : '#FFFFFF';
      lctx.font = '700 32px Oswald, sans-serif'; lctx.textAlign = 'left';
      lctx.fillText(state.brand.shortName.toUpperCase().slice(0, 16), 180, 88);
      lctx.fillStyle = state.brand.accent;
      lctx.font = '700 18px Plus Jakarta Sans, sans-serif';
      lctx.fillText('135 EFFECT · 61 PAKET · 9:16', 180, 118);
    }

    // 2. Modal Live Canvas (if open, pause background cards)
    if (state.modalFx) {
      if (state.modalPlaying) state.modalTime = (state.modalTime + dt) % state.modalDur;
      const mc = document.getElementById('modalCanvas');
      if (mc) {
        const ctx = mc.getContext('2d');
        ctx.save();
        ctx.scale(mc.width / ENG.W, mc.height / ENG.H);
        ENG.renderEffectFrame(ctx, state.modalFx, state.modalTime, {
          dur: state.modalDur, brand: state.brand, lightMode: state.brand.lightMode,
          params: state.modalParams, bg: state.modalBg, cam: state.modalCam,
          yOffset: state.modalYOffset, scale: state.modalScale,
          footageEl: state.media.footageEl, logoImg: state.media.logoImg
        });
        ctx.restore();
      }
      const rd = document.getElementById('modalTimeReadout');
      if (rd) rd.textContent = `${state.modalTime.toFixed(1)}s / ${state.modalDur.toFixed(1)}s · f${Math.floor(state.modalTime * 30)}`;
      return;
    }

    // 3. Composer Live Canvas
    if (state.tab === 'composer') {
      const cc = document.getElementById('composerCanvas');
      const scenes = state.project.scenes;
      if (cc && scenes.length) {
        const totalDur = scenes.reduce((a, s) => a + (Number(s.dur) || 3.2), 0);
        if (state.project.playing) state.project.time = (state.project.time + dt) % totalDur;
        let acc = 0, act = scenes[0], lt = 0;
        for (const sc of scenes) {
          const d = Number(sc.dur) || 3.2;
          if (state.project.time <= acc + d) { act = sc; lt = state.project.time - acc; break; }
          acc += d;
        }
        const fx = FX_BY_ID[act.fx] || EFFECTS[0];
        const ctx = cc.getContext('2d');
        ctx.save();
        ctx.scale(cc.width / ENG.W, cc.height / ENG.H);
        ENG.renderEffectFrame(ctx, fx, lt, {
          dur: act.dur, brand: state.brand, lightMode: act.lightMode || state.brand.lightMode,
          params: act.params, bg: act.bg, cam: act.cam, yOffset: act.yOffset, scale: act.scale,
          footageEl: state.media.footageEl, logoImg: state.media.logoImg
        });
        ctx.restore();
        const scEl = document.getElementById('compScrubber');
        if (scEl && document.activeElement !== scEl) scEl.value = state.project.time.toFixed(2);
        const trEl = document.getElementById('compTimeReadout');
        if (trEl) trEl.textContent = `${state.project.time.toFixed(1)}s / ${totalDur.toFixed(1)}s`;
      }
      return;
    }

    // 4. Visible Effect Cards on Catalog
    visibleCards.forEach((info, c) => {
      if (!info.fx) return;
      const dur = info.fx.dur || 3.4;
      const t = (nowSec + info.offset) % dur;
      const ctx = info.ctx;
      ctx.save();
      ctx.scale(c.width / ENG.W, c.height / ENG.H);
      ENG.renderEffectFrame(ctx, info.fx, t, {
        dur, brand: state.brand, lightMode: state.brand.lightMode,
        footageEl: state.media.footageEl, logoImg: state.media.logoImg
      });
      ctx.restore();
    });
  }

  // Boot
  applyBrandCss();
  renderTabContent();
  requestAnimationFrame(tick);
})();
