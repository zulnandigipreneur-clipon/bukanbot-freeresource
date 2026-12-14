/**
 * ENGINE KANTOR VIRTUAL 3D — THREE.JS WEBGL (3 LANTAI, 3 TEMA, 18 AGEN ANIMASI)
 * 100% berjalan lokal/offline menggunakan ./vendor/three.min.js & ./vendor/OrbitControls.js
 */
(function () {
  'use strict';

  const CFG = window.VIRTUAL_OFFICE_CONFIG;
  if (!CFG || typeof THREE === 'undefined') return;

  // Query param overrides (untuk integrasi Studio Kustom & embed)
  const qs = new URLSearchParams(window.location.search);
  const isMiniEmbed = qs.get('mini') === '1';
  const customBrand = (qs.get('brand') || '').trim();
  const customAccent = (qs.get('accent') || '').trim();
  const customTheme = (qs.get('theme') || '').trim();
  const studioTitle = customBrand || CFG.studioName;

  if (isMiniEmbed) {
    ['.hud-top', '.hud-bottom', '.mini-hint', '#studioDrawer'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.style.display = 'none';
    });
  }

  if (customAccent && /^#[0-9a-f]{3,6}$/i.test(customAccent)) {
    document.documentElement.style.setProperty('--accent', customAccent);
  }

  let currentThemeKey = CFG.themes[customTheme] ? customTheme : CFG.defaultTheme;
  if (customTheme === 'dark') currentThemeKey = 'langit';
  if (customTheme === 'light') currentThemeKey = 'senja';

  const state = {
    theme: currentThemeKey,
    view: qs.get('view') === 'exterior' ? 'exterior' : 'interior',
    floor: '0', // 'all' | '0' | '1' | '2'  (mulai di Lantai 01 agar langsung super jelas & dekat!)
    selectedAgentId: null,
    followAgent: false,
    drawerTab: 'agents',
    drawerOpen: window.innerWidth > 860,
    activeWorkAgents: new Set(['L.0', 'R.1', 'P.1', 'T.1', 'T.3'])
  };

  // DOM refs
  const sceneWrap = document.getElementById('sceneWrap');
  const canvas = document.getElementById('sceneCanvas');
  const labelsLayer = document.getElementById('labelsLayer');

  // Renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMiniEmbed, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(isMiniEmbed ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  // Scene & Camera (3/4 elevated isometric-style PerspectiveCamera, FOV 38)
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 640);
  camera.position.set(27, 25, 31);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 5;
  controls.maxDistance = 95;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.target.set(0, 1.2, 0.5);
  controls.update();

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xf6f9ff, 0x708299, 1.08);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(0xeef4ff, 0.32);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xfff5e4, 1.38);
  sunLight.position.set(-20, 36, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -28;
  sunLight.shadow.camera.right = 28;
  sunLight.shadow.camera.top = 28;
  sunLight.shadow.camera.bottom = -28;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 110;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
  rimLight.position.set(24, 18, -22);
  scene.add(rimLight);

  // Soft shadow ground plane
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 240),
    new THREE.ShadowMaterial({ opacity: 0.28 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.52;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // Procedural textures
  function makeFloorTexture(baseHex, lineHex, parquet) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#' + baseHex.toString(16).padStart(6, '0');
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#' + lineHex.toString(16).padStart(6, '0');
    if (parquet) {
      g.lineWidth = 2;
      for (let y = 0; y < 256; y += 32) {
        g.fillStyle = y % 64 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
        g.fillRect(0, y, 256, 32);
        g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke();
        const off = (y / 32) % 2 === 0 ? 0 : 64;
        for (let x = off; x < 256; x += 128) {
          g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke();
        }
      }
    } else {
      g.lineWidth = 1.5;
      for (let i = 0; i <= 256; i += 64) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
        g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
      }
      g.fillStyle = 'rgba(255,255,255,0.04)';
      g.fillRect(0, 0, 64, 64); g.fillRect(128, 128, 64, 64);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 6);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeSignTexture(title, sub, bg, fg, accent) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 160);
    g.fillStyle = accent; g.fillRect(0, 0, 512, 6);
    g.fillStyle = fg; g.font = '800 42px sans-serif'; g.textAlign = 'center';
    g.fillText(title.slice(0, 22), 256, 78);
    g.fillStyle = accent; g.font = '600 20px monospace';
    g.fillText(sub.slice(0, 32), 256, 122);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeScreenTexture(accentHex, darkMode) {
    const c = document.createElement('canvas');
    c.width = 160; c.height = 100;
    const g = c.getContext('2d');
    g.fillStyle = darkMode ? '#0F172A' : '#1E293B';
    g.fillRect(0, 0, 160, 100);
    g.fillStyle = accentHex;
    g.fillRect(10, 12, 48, 8);
    g.fillStyle = '#38BDF8';
    g.fillRect(10, 28, 92, 6);
    g.fillStyle = '#64748B';
    g.fillRect(10, 42, 124, 5);
    g.fillRect(10, 54, 104, 5);
    g.fillStyle = '#22C55E';
    g.fillRect(10, 70, 56, 16);
    g.fillStyle = '#334155';
    g.fillRect(74, 70, 72, 16);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const screenTexTeal = makeScreenTexture('#2DD4BF', true);
  const screenTexBlue = makeScreenTexture('#60A5FA', true);
  const screenTexLime = makeScreenTexture('#C6FF00', true);
  const presentationTex = makeSignTexture(studioTitle, 'ROADMAP · CONTENT & BUILD', '#101827', '#F8FAFC', '#C6FF00');

  // Shared themed materials (updated cleanly when theme switches)
  const mats = {
    floor: new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.05 }),
    slabEdge: new THREE.MeshStandardMaterial({ color: 0x1e242f, roughness: 0.6, metalness: 0.15 }),
    wall: new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.02 }),
    trim: new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.35 }),
    wood: new THREE.MeshStandardMaterial({ roughness: 0.58, metalness: 0.05 }),
    darkWood: new THREE.MeshStandardMaterial({ color: 0x4b3626, roughness: 0.65 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.24, roughness: 0.08, metalness: 0.05 }),
    exteriorGlass: new THREE.MeshPhysicalMaterial({ color: 0x3b6ea5, transparent: true, opacity: 0.68, roughness: 0.14, metalness: 0.35, clearcoat: 0.7 }),
    rugLeft: new THREE.MeshStandardMaterial({ roughness: 0.94 }),
    rugRight: new THREE.MeshStandardMaterial({ roughness: 0.94 }),
    rugLounge: new THREE.MeshStandardMaterial({ roughness: 0.92 }),
    sofa: new THREE.MeshStandardMaterial({ roughness: 0.85 }),
    meetingWall: new THREE.MeshStandardMaterial({ roughness: 0.75 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.65 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x2e7d47, roughness: 0.78 }),
    leafLight: new THREE.MeshStandardMaterial({ color: 0x4ca663, roughness: 0.75 }),
    pot: new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.75 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.75 }),
    poolWater: new THREE.MeshPhysicalMaterial({ color: 0x22b8cf, transparent: true, opacity: 0.82, roughness: 0.12, metalness: 0.1 }),
    prayerMat: new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.9 })
  };

  // Helper mesh factory
  function box(w, h, d, mat, x, y, z, parent, cast = true, recv = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    if (parent) parent.add(m);
    return m;
  }

  function cyl(rt, rb, h, seg, mat, x, y, z, parent, cast = true) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  }

  function addPlant(parent, x, y, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    cyl(0.32 * scale, 0.24 * scale, 0.52 * scale, 10, mats.pot, 0, 0.26 * scale, 0, g);
    const sph1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 * scale, 1), mats.leaf);
    sph1.position.set(0, 0.82 * scale, 0); sph1.castShadow = true; g.add(sph1);
    const sph2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 * scale, 1), mats.leafLight);
    sph2.position.set(0.2 * scale, 1.05 * scale, 0.12 * scale); sph2.castShadow = true; g.add(sph2);
    parent.add(g);
    return g;
  }

  function addChair(parent, x, y, z, rotY, seatMat) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    cyl(0.26, 0.3, 0.06, 8, mats.metal, 0, 0.05, 0, g);
    cyl(0.04, 0.04, 0.42, 8, mats.metal, 0, 0.26, 0, g);
    box(0.56, 0.08, 0.54, seatMat || mats.metal, 0, 0.48, 0, g);
    box(0.54, 0.56, 0.08, seatMat || mats.metal, 0, 0.78, -0.24, g);
    parent.add(g);
  }

  function addWorkstationQuad(parent, x, y, z, screenTex) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    // Table top & legs
    box(3.8, 0.09, 1.75, mats.wood, 0, 0.76, 0, g);
    [[-1.78, -0.76], [1.78, -0.76], [-1.78, 0.76], [1.78, 0.76]].forEach(([lx, lz]) => {
      box(0.08, 0.74, 0.08, mats.trim, lx, 0.37, lz, g);
    });
    // Privacy center divider
    box(3.6, 0.38, 0.06, mats.trim, 0, 0.99, 0, g);
    // 4 Monitors & Keyboards (2 front, 2 back)
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    [-0.95, 0.95].forEach(ox => {
      [-0.36, 0.36].forEach(oz => {
        const dir = oz < 0 ? -1 : 1;
        box(0.06, 0.24, 0.06, mats.metal, ox, 0.92, oz * 0.55, g);
        box(0.76, 0.46, 0.05, mats.trim, ox, 1.12, oz * 0.55, g);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4), screenMat);
        scr.position.set(ox, 1.12, oz * 0.55 + dir * 0.028);
        if (dir < 0) scr.rotation.y = Math.PI;
        g.add(scr);
        box(0.46, 0.03, 0.16, mats.white, ox, 0.82, oz * 1.45, g);
      });
    });
    // 4 Swivel Chairs
    addChair(g, -0.95, 0, -1.18, 0, mats.sofa);
    addChair(g, 0.95, 0, -1.18, 0, mats.sofa);
    addChair(g, -0.95, 0, 1.18, Math.PI, mats.sofa);
    addChair(g, 0.95, 0, 1.18, Math.PI, mats.sofa);
    parent.add(g);
  }

  function addSofa(parent, x, y, z, rotY, len = 2.6) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    box(len, 0.36, 0.92, mats.sofa, 0, 0.24, 0, g);
    box(len, 0.56, 0.18, mats.sofa, 0, 0.62, -0.37, g);
    box(0.18, 0.42, 0.92, mats.sofa, -len / 2 + 0.09, 0.42, 0, g);
    box(0.18, 0.42, 0.92, mats.sofa, len / 2 - 0.09, 0.42, 0, g);
    parent.add(g);
  }

  function addBookshelf(parent, x, y, z, w, h, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    box(w, h, 0.45, mats.darkWood, 0, h / 2, 0, g);
    const colors = [0xe11d48, 0x2563eb, 0x059669, 0xd97706, 0x7c3aed, 0xf59e0b, 0x0ea5e9];
    const shelves = Math.floor(h / 0.65);
    for (let s = 0; s < shelves; s++) {
      const sy = 0.32 + s * 0.62;
      box(w - 0.12, 0.05, 0.48, mats.wood, 0, sy, 0.02, g);
      for (let bx = -w / 2 + 0.24; bx < w / 2 - 0.24; bx += 0.28) {
        const bh = 0.34 + ((Math.abs(Math.sin(bx * 7 + s * 3)) * 10) % 0.16);
        const bmat = new THREE.MeshStandardMaterial({ color: colors[Math.abs(Math.floor(bx * 11 + s)) % colors.length], roughness: 0.7 });
        box(0.16, bh, 0.32, bmat, bx, sy + bh / 2 + 0.03, 0.06, g, false, true);
      }
    }
    parent.add(g);
  }

  function addStairs(parent, x, yStart, zStart) {
    const g = new THREE.Group();
    const steps = 16;
    for (let i = 0; i < steps; i++) {
      box(1.9, 0.12, 0.56, mats.wood, x, yStart + 0.2 + i * (5.6 / steps), zStart + i * 0.48, g);
    }
    // Side glass railing
    const rail = box(0.08, 1.1, 8.2, mats.glass, x - 0.95, yStart + 3.4, zStart + 3.6, g, false, false);
    rail.rotation.x = -0.62;
    parent.add(g);
  }

  function addCutawayWalls(parent, yBase, w, d, height = 5.4) {
    // Back wall with glass window bays + mullions
    box(w, 0.85, 0.32, mats.wall, 0, yBase + 0.42, -d / 2, parent);
    box(w, 0.6, 0.32, mats.wall, 0, yBase + height - 0.3, -d / 2, parent);
    box(w - 0.4, height - 1.45, 0.08, mats.glass, 0, yBase + height / 2, -d / 2, parent, false, false);
    for (let mx = -w / 2; mx <= w / 2; mx += 3) {
      box(0.18, height, 0.36, mats.trim, mx, yBase + height / 2, -d / 2, parent);
    }
    // Left wall with glass window bays + mullions
    box(0.32, 0.85, d, mats.wall, -w / 2, yBase + 0.42, 0, parent);
    box(0.32, 0.6, d, mats.wall, -w / 2, yBase + height - 0.3, 0, parent);
    box(0.08, height - 1.45, d - 0.4, mats.glass, -w / 2, yBase + height / 2, 0, parent, false, false);
    for (let mz = -d / 2; mz <= d / 2; mz += 3) {
      box(0.36, height, 0.18, mats.trim, -w / 2, yBase + height / 2, mz, parent);
    }
  }

  // =========================================================================
  // BUILD 3 FLOORS + EXTERIOR + SKYLINE
  // =========================================================================
  const floorGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
  floorGroups.forEach(fg => scene.add(fg));

  const exteriorGroup = new THREE.Group();
  scene.add(exteriorGroup);

  const skylineGroup = new THREE.Group();
  scene.add(skylineGroup);

  const chandelierGroup = new THREE.Group();
  scene.add(chandelierGroup);

  // --- FLOOR 1 (y = 0): Creative Studio, Engineering, Meeting, Library, Mushola ---
  (function buildFloor1() {
    const f = floorGroups[0];
    // Slab & Floor
    box(30.4, 0.5, 24.4, mats.slabEdge, 0, -0.26, 0, f, false, true);
    const floorTop = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), mats.floor);
    floorTop.rotation.x = -Math.PI / 2;
    floorTop.position.y = 0.01;
    floorTop.receiveShadow = true;
    f.add(floorTop);

    addCutawayWalls(f, 0, 30, 24, 5.5);

    // Zone Rugs
    box(11.6, 0.03, 11.4, mats.rugLeft, -7.8, 0.02, 2.2, f, false, true);
    box(11.2, 0.03, 11.4, mats.rugRight, 7.2, 0.02, 2.2, f, false, true);

    // Studio Konten Workstations (Left wing)
    addWorkstationQuad(f, -9.5, 0, 0.6, screenTexTeal);
    addWorkstationQuad(f, -4.5, 0, 0.6, screenTexTeal);
    addWorkstationQuad(f, -9.5, 0, 5.2, screenTexLime);
    addWorkstationQuad(f, -4.5, 0, 5.2, screenTexLime);

    // Engineering Workstations (Right wing)
    addWorkstationQuad(f, 5.5, 0, 0.6, screenTexBlue);
    addWorkstationQuad(f, 10.5, 0, 0.6, screenTexBlue);
    addWorkstationQuad(f, 5.5, 0, 5.2, screenTexBlue);

    // Reception Wall & Desk (Front center)
    box(5.6, 2.8, 0.28, mats.meetingWall, 0, 1.4, 9.2, f);
    const recSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 1.45),
      new THREE.MeshBasicMaterial({ map: makeSignTexture(studioTitle, CFG.tagline, '#111827', '#FFFFFF', '#C6FF00') })
    );
    recSign.position.set(0, 1.68, 9.36);
    f.add(recSign);
    box(4.4, 1.05, 0.85, mats.wood, 0, 0.52, 10.45, f);
    box(4.5, 0.08, 0.95, mats.white, 0, 1.06, 10.45, f);

    // Ruang Meeting (Back-Left: Dais, Slat Feature Wall, Screen, U-Table + Chairs)
    box(11.2, 0.14, 7.6, mats.wood, -8.8, 0.07, -7.6, f, false, true);
    box(7.8, 4.1, 0.25, mats.meetingWall, -8.8, 2.05, -11.4, f);
    const scrMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshBasicMaterial({ map: presentationTex }));
    scrMesh.position.set(-8.8, 2.45, -11.24);
    f.add(scrMesh);
    // Glass partition separating Meeting Room
    box(0.08, 3.6, 7.4, mats.glass, -3.1, 1.8, -7.6, f, false, false);
    box(11.2, 0.12, 0.12, mats.trim, -8.8, 3.6, -3.85, f);
    // U-Shaped Meeting Table
    box(6.4, 0.1, 1.1, mats.darkWood, -8.8, 0.88, -9.2, f);
    box(1.1, 0.1, 3.8, mats.darkWood, -11.45, 0.88, -7.2, f);
    box(1.1, 0.1, 3.8, mats.darkWood, -6.15, 0.88, -7.2, f);
    box(0.18, 0.78, 0.18, mats.trim, -11.45, 0.45, -5.6, f);
    box(0.18, 0.78, 0.18, mats.trim, -6.15, 0.45, -5.6, f);
    box(0.18, 0.78, 0.18, mats.trim, -8.8, 0.45, -9.2, f);
    for (let mx = -10.8; mx <= -6.8; mx += 1.33) addChair(f, mx, 0.14, -10.1, 0, mats.sofa);
    for (let mz = -8.2; mz <= -5.8; mz += 1.2) {
      addChair(f, -12.35, 0.14, mz, Math.PI / 2, mats.sofa);
      addChair(f, -5.25, 0.14, mz, -Math.PI / 2, mats.sofa);
    }

    // Perpustakaan (Back-Center)
    addBookshelf(f, 2.2, 0, -11.3, 6.2, 3.6, 0);
    box(4.8, 0.03, 4.4, mats.rugLounge, 2.2, 0.02, -7.6, f, false, true);
    addChair(f, 1.2, 0, -7.3, 0.4, mats.sofa);
    addChair(f, 3.2, 0, -7.3, -0.4, mats.sofa);
    cyl(0.55, 0.55, 0.55, 16, mats.wood, 2.2, 0.28, -7.6, f);

    // Mushola (Back-Right)
    box(6.4, 0.12, 7.6, mats.wood, 10.2, 0.06, -7.6, f, false, true);
    box(0.16, 3.6, 7.6, mats.wall, 7.0, 1.8, -7.6, f);
    const mushSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 0.62),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('MUSHOLA', 'LEPAS ALAS KAKI', '#14532D', '#F8FAFC', '#FACC15') })
    );
    mushSign.position.set(10.2, 3.1, -11.5);
    f.add(mushSign);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        box(0.95, 0.03, 1.55, mats.prayerMat, 8.2 + c * 1.25, 0.14, -9.2 + r * 2.2, f, false, true);
      }
    }

    // Plants & Lounge Sofas
    addSofa(f, -13.2, 0, 9.2, Math.PI / 2, 2.8);
    addSofa(f, 11.4, 0, 9.2, -Math.PI / 2, 2.8);
    addPlant(f, -13.6, 0, 1.2, 1.25);
    addPlant(f, -13.6, 0, 6.2, 1.15);
    addPlant(f, -2.5, 0, 9.4, 1.15);
    addPlant(f, 2.8, 0, 9.4, 1.15);
    addPlant(f, 13.6, 0, 5.2, 1.2);
    addPlant(f, -8.8, 0.14, -7.2, 1.1);

    // Stairs 01 -> 02
    addStairs(f, 13.4, 0, -2.2);
  })();

  // --- FLOOR 2 (y = 6): Mezzanine, Rest Room, Game Room, Executive Lead & Founder ---
  (function buildFloor2() {
    const f = floorGroups[1];
    const Y = 6;
    box(30.4, 0.45, 24.4, mats.slabEdge, 0, Y - 0.23, 0, f, false, true);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), mats.floor);
    fl.rotation.x = -Math.PI / 2; fl.position.y = Y + 0.01; fl.receiveShadow = true; f.add(fl);

    addCutawayWalls(f, Y, 30, 24, 5.5);

    // Glass dividers across Mezzanine
    box(0.1, 4.2, 11.5, mats.glass, -4.8, Y + 2.1, -5.8, f, false, false);
    box(0.1, 4.2, 11.5, mats.glass, 4.8, Y + 2.1, -5.8, f, false, false);
    box(0.1, 4.2, 10.5, mats.glass, 0, Y + 2.1, 6.2, f, false, false);

    // Rest Room (Back-Left)
    box(8.6, 0.03, 7.6, mats.rugLounge, -9.8, Y + 0.02, -5.8, f, false, true);
    addSofa(f, -10.2, Y, -8.6, 0, 4.2);
    addSofa(f, -12.8, Y, -5.8, Math.PI / 2, 3.2);
    box(2.2, 0.42, 1.1, mats.wood, -9.6, Y + 0.21, -5.8, f);
    addBookshelf(f, -6.2, Y, -11.3, 2.2, 3.2, 0);
    addPlant(f, -13.6, Y, -9.8, 1.3);

    // Game Room (Back-Center)
    box(8.4, 0.03, 7.8, mats.rugLeft, 0, Y + 0.02, -5.8, f, false, true);
    const tvMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 1.9),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('PLAY / PAUSE', 'STUDIO ARCADE LOUNGE', '#090D16', '#38BDF8', '#C6FF00') })
    );
    tvMesh.position.set(0, Y + 2.5, -11.55);
    f.add(tvMesh);
    box(4.2, 0.55, 0.85, mats.darkWood, 0, Y + 0.28, -10.9, f);
    box(0.65, 0.12, 0.42, mats.white, 0, Y + 0.62, -10.9, f); // Console
    addSofa(f, 0, Y, -5.4, Math.PI, 3.8);
    // 2 Dual Gaming PC desks
    [-3.1, 3.1].forEach(gx => {
      box(1.9, 0.08, 0.9, mats.darkWood, gx, Y + 0.76, -8.2, f);
      box(0.75, 0.45, 0.05, mats.trim, gx, Y + 1.1, -8.4, f);
      addChair(f, gx, Y, -7.3, Math.PI, mats.sofa);
    });

    // Ruang Curhat / Cozy Nook (Back-Right)
    box(6.4, 0.03, 6.4, mats.rugRight, 9.6, Y + 0.02, -5.8, f, false, true);
    addChair(f, 8.2, Y, -6.4, 0.6, mats.sofa);
    addChair(f, 10.8, Y, -6.4, -0.6, mats.sofa);
    cyl(0.5, 0.5, 0.52, 16, mats.wood, 9.5, Y + 0.26, -5.6, f);
    addPlant(f, 12.6, Y, -9.2, 1.3);

    // Executive Office Left (Ruang Lead AI) & Right (Ruang Founder)
    [
      { cx: -7.2, title: 'LEAD AI OFFICE', sub: 'ORCHESTRATION SUITE' },
      { cx: 7.2, title: 'FOUNDER OFFICE', sub: 'CREATIVE DIRECTION' }
    ].forEach(ex => {
      box(10.8, 0.03, 9.2, mats.rugLounge, ex.cx, Y + 0.02, 5.8, f, false, true);
      // Executive Desk
      box(3.4, 0.1, 1.45, mats.darkWood, ex.cx, Y + 0.8, 6.2, f);
      box(0.65, 0.76, 1.35, mats.darkWood, ex.cx - 1.32, Y + 0.38, 6.2, f);
      box(0.65, 0.76, 1.35, mats.darkWood, ex.cx + 1.32, Y + 0.38, 6.2, f);
      box(0.85, 0.52, 0.06, mats.trim, ex.cx, Y + 1.14, 6.0, f);
      addChair(f, ex.cx, Y, 5.1, 0, mats.trim);
      addChair(f, ex.cx - 0.8, Y, 7.6, Math.PI, mats.sofa);
      addChair(f, ex.cx + 0.8, Y, 7.6, Math.PI, mats.sofa);
      addSofa(f, ex.cx, Y, 10.1, Math.PI, 3.0);
      addBookshelf(f, ex.cx - 4.8 * Math.sign(ex.cx), Y, 6.2, 2.8, 3.4, Math.sign(ex.cx) * Math.PI / 2);
      const signM = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 0.85),
        new THREE.MeshBasicMaterial({ map: makeSignTexture(ex.title, ex.sub, '#111827', '#F8FAFC', '#C6FF00') })
      );
      signM.position.set(ex.cx, Y + 3.1, 1.25);
      f.add(signM);
      addPlant(f, ex.cx + 4.4 * Math.sign(ex.cx), Y, 9.8, 1.2);
    });

    // Stairs 02 -> 03
    addStairs(f, 13.4, Y, -2.2);
  })();

  // --- FLOOR 3 (y = 12): Rooftop Kolam Renang & Balkon Kopi ---
  let poolSurfaceMesh = null;
  (function buildFloor3() {
    const f = floorGroups[2];
    const Y = 12;
    box(30.4, 0.45, 24.4, mats.slabEdge, 0, Y - 0.23, 0, f, false, true);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), mats.floor);
    fl.rotation.x = -Math.PI / 2; fl.position.y = Y + 0.01; fl.receiveShadow = true; f.add(fl);

    // Perimeter Glass Railings
    box(30, 1.15, 0.1, mats.glass, 0, Y + 0.6, -12, f, false, false);
    box(30, 1.15, 0.1, mats.glass, 0, Y + 0.6, 12, f, false, false);
    box(0.1, 1.15, 24, mats.glass, -15, Y + 0.6, 0, f, false, false);
    box(0.1, 1.15, 24, mats.glass, 15, Y + 0.6, 0, f, false, false);

    // Kolam Renang (Left)
    box(11.4, 0.55, 7.2, mats.white, -6.2, Y + 0.28, -4.6, f);
    const poolGeo = new THREE.PlaneGeometry(10.6, 6.4, 24, 16);
    poolSurfaceMesh = new THREE.Mesh(poolGeo, mats.poolWater);
    poolSurfaceMesh.rotation.x = -Math.PI / 2;
    poolSurfaceMesh.position.set(-6.2, Y + 0.57, -4.6);
    f.add(poolSurfaceMesh);
    // 4 Sunbed Loungers
    for (let i = 0; i < 4; i++) {
      const lx = -10.4 + i * 2.7;
      box(1.0, 0.22, 2.2, mats.wood, lx, Y + 0.18, 2.2, f);
      box(0.92, 0.12, 1.8, mats.white, lx, Y + 0.34, 2.2, f);
    }

    // Balkon Kopi & Pergola (Right)
    for (let px = 4.2; px <= 12.6; px += 8.4) {
      for (let pz = -9.2; pz <= -0.6; pz += 8.6) {
        box(0.24, 3.8, 0.24, mats.darkWood, px, Y + 1.9, pz, f);
      }
    }
    for (let bx = 4.2; bx <= 12.6; bx += 1.2) {
      box(0.16, 0.18, 9.2, mats.wood, bx, Y + 3.85, -4.9, f);
    }
    // Coffee Bar Counter + Espresso Machine
    box(4.8, 1.05, 0.95, mats.darkWood, 8.4, Y + 0.53, -8.2, f);
    box(4.9, 0.08, 1.05, mats.white, 8.4, Y + 1.08, -8.2, f);
    box(0.95, 0.55, 0.52, mats.metal, 7.4, Y + 1.38, -8.2, f); // Espresso machine
    cyl(0.12, 0.1, 0.18, 10, mats.white, 8.8, Y + 1.2, -8.1, f);
    cyl(0.12, 0.1, 0.18, 10, mats.white, 9.2, Y + 1.2, -8.1, f);
    const barSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.82),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('ROOFTOP COFFEE', 'RECHARGE & BRAINSTORM', '#1C1917', '#FDE68A', '#C6FF00') })
    );
    barSign.position.set(8.4, Y + 2.85, -9.2);
    f.add(barSign);
    // 2 Cafe Tables & 4 Chairs
    [6.6, 10.2].forEach(tx => {
      cyl(0.68, 0.68, 0.08, 18, mats.wood, tx, Y + 0.78, -4.2, f);
      cyl(0.08, 0.25, 0.76, 10, mats.metal, tx, Y + 0.38, -4.2, f);
      addChair(f, tx - 1.05, Y, -4.2, Math.PI / 2, mats.sofa);
      addChair(f, tx + 1.05, Y, -4.2, -Math.PI / 2, mats.sofa);
    });

    // Botanical Rooftop Planters
    [-13.8, -8, -2, 4, 10, 13.8].forEach(px => {
      addPlant(f, px, Y, 10.6, 1.35);
      addPlant(f, px, Y, -10.8, 1.2);
    });
  })();

  // --- EXTERIOR BUILDING SHELL (Visible in 'exterior' / Gedung mode) ---
  (function buildExterior() {
    // Front & Right curtain wall glass + horizontal floor bands + vertical architectural fins
    for (let fl = 0; fl < 3; fl++) {
      const y = fl * 6 + 2.8;
      box(30.4, 5.2, 0.14, mats.exteriorGlass, 0, y, 12.15, exteriorGroup, false, false);
      box(0.14, 5.2, 24.4, mats.exteriorGlass, 15.15, y, 0, exteriorGroup, false, false);
      box(30.8, 0.48, 24.8, mats.trim, 0, fl * 6 + 5.75, 0, exteriorGroup, true, false);
    }
    for (let fx = -15; fx <= 15; fx += 3) {
      box(0.22, 18, 0.42, mats.trim, fx, 9, 12.22, exteriorGroup, false, false);
    }
    for (let fz = -12; fz <= 12; fz += 3) {
      box(0.42, 18, 0.22, mats.trim, 15.22, 9, fz, exteriorGroup, false, false);
    }
    // Crown Rooftop Sign
    const crownSign = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 2.8),
      new THREE.MeshBasicMaterial({ map: makeSignTexture(studioTitle, 'VIRTUAL AI OFFICE TOWER', '#0F172A', '#FFFFFF', '#C6FF00') })
    );
    crownSign.position.set(0, 16.5, 12.45);
    exteriorGroup.add(crownSign);
    exteriorGroup.visible = false;
  })();

  // --- NIGHT CITY SKYLINE (for Griya Langit theme) ---
  (function buildSkyline() {
    const bMat = new THREE.MeshStandardMaterial({ color: 0x0f1d36, roughness: 0.7, metalness: 0.2 });
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffe4a0 });
    const winBlue = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
    for (let i = 0; i < 88; i++) {
      const ang = (i / 88) * Math.PI * 2;
      const dist = 42 + ((i * 19) % 42);
      const bx = Math.cos(ang) * dist;
      const bz = Math.sin(ang) * dist;
      const bw = 3 + ((i * 7) % 5);
      const bh = 10 + ((i * 13) % 34);
      const m = box(bw, bh, bw, bMat, bx, bh / 2 - 14, bz, skylineGroup, false, false);
      if (i % 2 === 0) {
        box(bw * 0.72, 0.45, bw + 0.08, i % 4 === 0 ? winBlue : winMat, bx, bh - 16, bz, skylineGroup, false, false);
        box(bw * 0.72, 0.45, bw + 0.08, winMat, bx, bh - 19, bz, skylineGroup, false, false);
      }
      m.matrixAutoUpdate = false; m.updateMatrix();
    }
  })();

  // --- LUXURY CHANDELIERS (for Menara Senja & Greenhouse) ---
  (function buildChandeliers() {
    [[-7.5, 4.9, 2.2], [7.5, 4.9, 2.2], [0, 10.9, -5.2]].forEach(([x, y, z]) => {
      cyl(0.04, 0.04, 0.8, 6, mats.gold, x, y + 0.35, z, chandelierGroup, false);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 24), mats.gold);
      ring.rotation.x = Math.PI / 2; ring.position.set(x, y, z);
      chandelierGroup.add(ring);
    });
  })();

  // =========================================================================
  // BUILD 18 ARTICULATED 3D AGENTS + FLOATING PILL LABELS
  // =========================================================================
  const agentRigs = [];

  function createAgentRig(a, idx) {
    const root = new THREE.Group();
    root.position.set(a.seat[0], a.seat[1], a.seat[2]);
    root.rotation.y = a.rotY || 0;
    root.scale.setScalar(0.82);

    const mShirt = new THREE.MeshStandardMaterial({ color: a.shirt, roughness: 0.65 });
    const mPants = new THREE.MeshStandardMaterial({ color: a.pants, roughness: 0.75 });
    const mSkin = new THREE.MeshStandardMaterial({ color: a.skin, roughness: 0.6 });
    const mHair = new THREE.MeshStandardMaterial({ color: a.hairColor, roughness: 0.7 });
    const mShoe = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });

    const body = new THREE.Group();
    root.add(body);

    // Legs
    const legL = new THREE.Group(); legL.position.set(-0.14, 0.68, 0);
    box(0.2, 0.62, 0.22, mPants, 0, -0.31, 0, legL);
    box(0.22, 0.12, 0.32, mShoe, 0, -0.64, 0.05, legL);
    body.add(legL);

    const legR = new THREE.Group(); legR.position.set(0.14, 0.68, 0);
    box(0.2, 0.62, 0.22, mPants, 0, -0.31, 0, legR);
    box(0.22, 0.12, 0.32, mShoe, 0, -0.64, 0.05, legR);
    body.add(legR);

    // Torso
    box(0.54, 0.68, 0.28, mShirt, 0, 1.02, 0, body);
    box(0.56, 0.08, 0.3, mats.trim, 0, 0.7, 0, body); // Belt

    // Head
    const head = new THREE.Group(); head.position.set(0, 1.56, 0);
    box(0.44, 0.44, 0.42, mSkin, 0, 0, 0, head);
    // Eyes
    box(0.06, 0.06, 0.04, mats.trim, -0.1, 0.03, 0.21, head, false, false);
    box(0.06, 0.06, 0.04, mats.trim, 0.1, 0.03, 0.21, head, false, false);
    // Hair styles
    box(0.48, 0.16, 0.46, mHair, 0, 0.2, -0.01, head);
    if (a.hair === 'long' || a.hair === 'bob') {
      box(0.5, a.hair === 'long' ? 0.52 : 0.34, 0.18, mHair, 0, -0.02, -0.18, head);
    } else if (a.hair === 'bun') {
      cyl(0.13, 0.13, 0.14, 10, mHair, 0, 0.32, -0.14, head);
    } else if (a.hair === 'curly') {
      box(0.52, 0.24, 0.5, mHair, 0, 0.22, -0.02, head);
    }
    // Accessories
    if (a.accessory === 'glasses') {
      box(0.14, 0.1, 0.04, mats.trim, -0.1, 0.03, 0.22, head, false, false);
      box(0.14, 0.1, 0.04, mats.trim, 0.1, 0.03, 0.22, head, false, false);
    } else if (a.accessory === 'headphones') {
      box(0.52, 0.07, 0.08, mats.gold, 0, 0.26, 0, head);
      cyl(0.11, 0.11, 0.08, 10, mats.trim, -0.25, 0.02, 0, head).rotation.z = Math.PI / 2;
      cyl(0.11, 0.11, 0.08, 10, mats.trim, 0.25, 0.02, 0, head).rotation.z = Math.PI / 2;
    }
    body.add(head);

    // Arms
    const armL = new THREE.Group(); armL.position.set(-0.36, 1.28, 0);
    box(0.17, 0.58, 0.18, mShirt, 0, -0.25, 0, armL);
    box(0.14, 0.14, 0.14, mSkin, 0, -0.56, 0, armL);
    body.add(armL);

    const armR = new THREE.Group(); armR.position.set(0.36, 1.28, 0);
    box(0.17, 0.58, 0.18, mShirt, 0, -0.25, 0, armR);
    box(0.14, 0.14, 0.14, mSkin, 0, -0.56, 0, armR);
    body.add(armR);

    // Seated pose adjustment
    if (a.pose === 'work' || a.pose === 'read') {
      body.position.y = -0.16;
      legL.rotation.x = -1.15;
      legR.rotation.x = -1.15;
    }

    // Active status ring at feet
    const ringGeo = new THREE.RingGeometry(0.45, 0.62, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xc6ff00, side: THREE.DoubleSide, transparent: true, opacity: 0.78 });
    const statusRing = new THREE.Mesh(ringGeo, ringMat);
    statusRing.rotation.x = -Math.PI / 2;
    statusRing.position.y = 0.06;
    statusRing.visible = state.activeWorkAgents.has(a.id);
    root.add(statusRing);

    // Add to corresponding floor group so floor switching hides/shows agents cleanly!
    floorGroups[a.floor].add(root);

    // Create crisp floating HTML pill badge
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'agent-pill';
    const dotColor = a.division === 'Lead' ? '#84CC16' : (a.division === 'Engineering' ? '#2563EB' : '#0D9488');
    pill.innerHTML = `<span class="dot" style="background:${dotColor};"></span><span class="nm">${a.name}</span><span class="rl">${a.title}</span>`;
    pill.addEventListener('click', () => selectAgent(a.id, true));
    labelsLayer.appendChild(pill);

    return { data: a, idx, root, body, head, armL, armR, legL, legR, statusRing, pill };
  }

  CFG.agents.forEach((a, i) => agentRigs.push(createAgentRig(a, i)));

  // =========================================================================
  // CAMERA SMOOTH TRANSITION (850ms cubic ease-out)
  // =========================================================================
  const camAnim = { active: false, start: 0, dur: 850, fromPos: new THREE.Vector3(), toPos: new THREE.Vector3(), fromTgt: new THREE.Vector3(), toTgt: new THREE.Vector3() };

  function flyTo(targetArr, offsetArr) {
    camAnim.active = true;
    camAnim.start = performance.now();
    camAnim.fromPos.copy(camera.position);
    camAnim.fromTgt.copy(controls.target);
    camAnim.toTgt.set(targetArr[0], targetArr[1], targetArr[2]);
    camAnim.toPos.set(targetArr[0] + offsetArr[0], targetArr[1] + offsetArr[1], targetArr[2] + offsetArr[2]);
  }

  const FLOOR_PRESETS = {
    all: { target: [0, 6, -1], offset: [38, 32, 42] },
    '0': { target: [0, 0.8, 0.5], offset: [25, 23, 29] },
    '1': { target: [0, 6.8, 0], offset: [26, 23, 30] },
    '2': { target: [0, 12.6, -2], offset: [25, 22, 28] }
  };

  function applyTheme(key) {
    const th = CFG.themes[key] || CFG.themes.langit;
    state.theme = th.id;
    sceneWrap.style.background = th.bgCss;
    scene.fog = new THREE.Fog(th.fogColor, 65, 195);

    hemiLight.color.setHex(th.hemiSky);
    hemiLight.groundColor.setHex(th.hemiGround);
    hemiLight.intensity = th.hemiInt;
    sunLight.color.setHex(th.sunColor);
    sunLight.intensity = th.sunInt;

    mats.wall.color.setHex(th.wallColor);
    mats.trim.color.setHex(th.wallTrim);
    mats.wood.color.setHex(th.woodColor);
    mats.rugLeft.color.setHex(th.rugLeft);
    mats.rugRight.color.setHex(th.rugRight);
    mats.rugLounge.color.setHex(th.rugLounge);
    mats.sofa.color.setHex(th.sofaColor);
    mats.meetingWall.color.setHex(th.meetingWall);

    if (mats.floor.map) mats.floor.map.dispose();
    mats.floor.map = makeFloorTexture(th.floorColor, th.floorGrid, th.id !== 'langit');
    mats.floor.needsUpdate = true;

    skylineGroup.visible = th.skyline;
    chandelierGroup.visible = th.chandelier && state.view === 'interior';
    updateHudButtons();
  }

  function applyFloor(floorKey, doFly = true) {
    state.floor = String(floorKey);
    if (state.view === 'exterior') {
      floorGroups.forEach(fg => { fg.visible = true; });
    } else {
      if (state.floor === 'all') {
        floorGroups.forEach(fg => { fg.visible = true; });
      } else {
        const idx = Number(state.floor);
        floorGroups.forEach((fg, i) => { fg.visible = i <= idx; });
      }
    }
    if (doFly && state.view === 'interior') {
      const p = FLOOR_PRESETS[state.floor] || FLOOR_PRESETS['0'];
      flyTo(p.target, p.offset);
    }
    updateHudButtons();
  }

  function applyView(viewMode) {
    state.view = viewMode === 'exterior' ? 'exterior' : 'interior';
    exteriorGroup.visible = state.view === 'exterior';
    chandelierGroup.visible = CFG.themes[state.theme].chandelier && state.view === 'interior';
    if (state.view === 'exterior') {
      floorGroups.forEach(fg => { fg.visible = true; });
      flyTo([0, 8, 2], [42, 24, 52]);
    } else {
      applyFloor(state.floor, true);
    }
    updateHudButtons();
  }

  function selectAgent(agentId, openPanel = false) {
    const rig = agentRigs.find(r => r.data.id === agentId);
    if (!rig) return;
    state.selectedAgentId = agentId;
    if (state.view === 'exterior') applyView('interior');
    if (state.floor !== 'all' && Number(state.floor) < rig.data.floor) {
      applyFloor(String(rig.data.floor), false);
    }
    const wp = new THREE.Vector3();
    rig.root.getWorldPosition(wp);
    flyTo([wp.x, wp.y + 1.1, wp.z], [4.6, 3.8, 6.8]);
    if (openPanel) {
      state.drawerOpen = true;
      state.drawerTab = 'agents';
      syncDrawer();
    }
    renderDrawerBody();
    updateHudButtons();
  }

  function focusRoom(roomId) {
    const r = CFG.rooms.find(x => x.id === roomId);
    if (!r) return;
    if (state.view === 'exterior') applyView('interior');
    applyFloor(String(r.floor), false);
    flyTo(r.pos, r.offset);
  }

  // =========================================================================
  // HUD & WORKSPACE UI
  // =========================================================================
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toastBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(txt, msg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(() => showToast(msg)).catch(() => fallbackCopy(txt, msg));
    } else {
      fallbackCopy(txt, msg);
    }
  }
  function fallbackCopy(txt, msg) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  function updateHudButtons() {
    document.querySelectorAll('[data-view-btn]').forEach(b => b.classList.toggle('active', b.dataset.viewBtn === state.view));
    document.querySelectorAll('[data-floor-btn]').forEach(b => b.classList.toggle('active', b.dataset.floorBtn === state.floor));
    document.querySelectorAll('[data-theme-btn]').forEach(b => b.classList.toggle('active', b.dataset.themeBtn === state.theme));
    const followBtn = document.getElementById('followBtn');
    if (followBtn) followBtn.classList.toggle('active', state.followAgent);
    agentRigs.forEach(r => {
      r.pill.classList.toggle('active', r.data.id === state.selectedAgentId);
      r.statusRing.visible = state.activeWorkAgents.has(r.data.id) || r.data.id === state.selectedAgentId;
    });
  }

  function syncDrawer() {
    const dr = document.getElementById('studioDrawer');
    if (dr) dr.classList.toggle('collapsed', !state.drawerOpen);
    document.querySelectorAll('[data-dtab]').forEach(b => b.classList.toggle('active', b.dataset.dtab === state.drawerTab));
    const toggleBtn = document.getElementById('toggleDrawerBtn');
    if (toggleBtn) toggleBtn.classList.toggle('active', state.drawerOpen);
  }

  let simOutput = '';
  let simMode = 'konten';

  function renderDrawerBody() {
    const body = document.getElementById('drawerBody');
    if (!body) return;

    if (state.drawerTab === 'agents') {
      const sel = CFG.agents.find(a => a.id === state.selectedAgentId);
      body.innerHTML = `
        ${sel ? `
          <div class="card selected">
            <div class="card-row">
              <div>
                <div class="agent-name">${esc(sel.name)} · ${esc(sel.title)}</div>
                <div class="agent-role" style="margin-top:2px;">Lantai 0${sel.floor + 1} · ID ${esc(sel.id)}</div>
              </div>
              <span class="badge ${sel.division === 'Lead' ? 'lead' : (sel.division === 'Engineering' ? 'eng' : 'konten')}">${esc(sel.division)}</span>
            </div>
            <p class="agent-role">${esc(sel.role)}</p>
            <div class="code-box">${esc(sel.prompt)}</div>
            <div style="display:flex;gap:6px;margin-top:8px;">
              <button type="button" class="run-btn" id="copyAgentPromptBtn" style="flex:1;">Salin System Prompt</button>
              <button type="button" class="hud-btn" id="clearSelBtn">Tutup</button>
            </div>
          </div>
        ` : `<div style="font-size:11px;color:var(--muted);padding:2px 2px 4px;">Klik salah satu agen di kantor 3D atau daftar di bawah untuk fokus kamera & lihat prompt-nya (${CFG.agents.length} agen aktif).</div>`}
        ${CFG.agents.map(a => `
          <div class="card ${a.id === state.selectedAgentId ? 'selected' : ''}" data-pick-agent="${esc(a.id)}" style="cursor:pointer;">
            <div class="card-row">
              <span class="agent-name" style="font-size:12px;">${esc(a.id)} · ${esc(a.name)} <span style="font-weight:500;color:var(--muted);">— ${esc(a.title)}</span></span>
              <span class="badge ${a.division === 'Lead' ? 'lead' : (a.division === 'Engineering' ? 'eng' : 'konten')}">${esc(a.division)}</span>
            </div>
            <div class="agent-role">${esc(a.role)}</div>
          </div>
        `).join('')}
      `;
      body.querySelectorAll('[data-pick-agent]').forEach(el => {
        el.addEventListener('click', () => selectAgent(el.dataset.pickAgent, false));
      });
      const cbtn = document.getElementById('copyAgentPromptBtn');
      if (cbtn && sel) cbtn.addEventListener('click', () => copyText(sel.prompt, `Prompt ${sel.name} tersalin!`));
      const xbtn = document.getElementById('clearSelBtn');
      if (xbtn) xbtn.addEventListener('click', () => { state.selectedAgentId = null; renderDrawerBody(); updateHudButtons(); });
      return;
    }

    if (state.drawerTab === 'skills') {
      body.innerHTML = `
        <div style="font-size:11px;color:var(--muted);">10 file <strong style="color:#fff;">SKILL.md</strong> modular yang ikut terkemas di dalam paket <code>.zip</code> kantor virtual ini.</div>
        ${CFG.skills.map((sk, idx) => `
          <div class="card">
            <div class="card-row">
              <span class="agent-name" style="font-size:12px;">${esc(sk.name)}</span>
              <span class="badge ${sk.division === 'Engineering' ? 'eng' : 'konten'}">${esc(sk.division)}</span>
            </div>
            <div class="agent-role">PIC: ${esc(sk.owner)} — ${esc(sk.summary)}</div>
            <div class="code-box">${esc(sk.markdown)}</div>
            <button type="button" class="hud-btn accent-outline" data-copy-skill="${idx}" style="width:100%;margin-top:8px;">Salin SKILL.md</button>
          </div>
        `).join('')}
      `;
      body.querySelectorAll('[data-copy-skill]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sk = CFG.skills[Number(btn.dataset.copySkill)];
          if (sk) copyText(sk.markdown, `SKILL.md "${sk.name}" tersalin!`);
        });
      });
      return;
    }

    // Workspace dual-mode simulator (Konten & Build App)
    body.innerHTML = `
      <div class="card">
        <div style="font-size:12px;font-weight:800;margin-bottom:6px;">Dual-Mode Studio Brief</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <button type="button" class="hud-btn ${simMode === 'konten' ? 'active' : ''}" id="modeKontenBtn">Mode Konten</button>
          <button type="button" class="hud-btn ${simMode === 'app' ? 'active' : ''}" id="modeAppBtn">Mode Build App</button>
        </div>
        <textarea id="briefInput" rows="3" class="textarea-field" placeholder="${simMode === 'konten' ? 'Contoh: Buat kampanye 3 Reels edukasi AI lokal buat UMKM tanpa jargon ribet...' : 'Contoh: Bangun aplikasi kasir & stok harian ringan untuk warung kopi lokal...'}"></textarea>
        <button type="button" class="run-btn" id="runBriefBtn" style="margin-top:8px;">Tugaskan ke Tim di Kantor 3D →</button>
      </div>
      ${simOutput ? `
        <div class="card selected">
          <div class="card-row" style="margin-bottom:6px;">
            <span class="agent-name" style="font-size:12px;">Rencana Orkestrasi Tim</span>
            <button type="button" class="hud-btn accent-outline" id="copySimBtn">Salin Brief</button>
          </div>
          <div class="code-box" style="max-height:280px;">${esc(simOutput)}</div>
        </div>
      ` : ''}
    `;
    document.getElementById('modeKontenBtn').addEventListener('click', () => { simMode = 'konten'; renderDrawerBody(); });
    document.getElementById('modeAppBtn').addEventListener('click', () => { simMode = 'app'; renderDrawerBody(); });
    document.getElementById('runBriefBtn').addEventListener('click', () => {
      const val = (document.getElementById('briefInput').value || '').trim() || (simMode === 'konten' ? 'Kampanye 3 video pendek edukasi AI lokal' : 'WebApp manajemen pesanan & stok harian');
      if (simMode === 'konten') {
        state.activeWorkAgents = new Set(['L.0', 'R.1', 'R.2', 'P.1', 'D.1', 'E.1', 'Q.1', 'M.1']);
        focusRoom('konten');
        simOutput = `[LEAD · Ares (L.0)] Brief diterima: "${val}"\n\n1. Raka (R.1 · Riset): Petakan 3 pain point audiens & fakta lapangan.\n2. Nara (R.2 · Strategi): Kunci angle utama & kalender 7 hari.\n3. Dika (P.1 · Naskah): Tulis skrip 45s (Hook 3s + 3 langkah + CTA).\n4. Sari (D.1 · Visual): Siapkan 7 slide carousel & palet kontras.\n5. Edo (E.1 · Video): Susun EDL, pacing cut 3-4s & SFX cue.\n6. Tara (Q.1 · Brand QA): Audit anti-slop & verifikasi klaim.\n7. Maya (M.1 · Distribusi): Siapkan 3 caption & jadwal rilis.`;
      } else {
        state.activeWorkAgents = new Set(['L.0', 'T.1', 'T.2', 'T.3', 'T.4', 'T.5']);
        focusRoom('engineering');
        simOutput = `[LEAD · Ares (L.0)] Build Brief diterima: "${val}"\n\n1. Arga (T.1 · Arsitek): Kunci PRD.md, skema data & TASKS.md.\n2. Rani (T.2 · UI/UX): Susun design tokens, state interaktif & layout 375px.\n3. Fajar (T.3 · Developer): Implementasi HTML/CSS/JS modular lokal.\n4. Tio (T.4 · QA Rilis): Uji seluruh fitur, form & responsivitas.\n5. Damar (T.5 · Security): Audit XSS, sanitasi input & keamanan deploy.`;
      }
      updateHudButtons();
      renderDrawerBody();
      showToast('Tim agen aktif di kantor 3D!');
    });
    const cs = document.getElementById('copySimBtn');
    if (cs) cs.addEventListener('click', () => copyText(simOutput, 'Rencana orkestrasi tersalin!'));
  }

  // Wire HUD controls
  document.getElementById('brandTitleEl').textContent = studioTitle;
  document.querySelectorAll('[data-view-btn]').forEach(b => b.addEventListener('click', () => applyView(b.dataset.viewBtn)));
  document.querySelectorAll('[data-floor-btn]').forEach(b => b.addEventListener('click', () => {
    if (state.view === 'exterior') applyView('interior');
    applyFloor(b.dataset.floorBtn, true);
  }));
  document.querySelectorAll('[data-theme-btn]').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.themeBtn)));
  document.getElementById('followBtn').addEventListener('click', () => {
    state.followAgent = !state.followAgent;
    if (state.followAgent && !state.selectedAgentId) selectAgent('L.0', false);
    updateHudButtons();
  });
  document.getElementById('toggleDrawerBtn').addEventListener('click', () => {
    state.drawerOpen = !state.drawerOpen;
    syncDrawer();
  });
  document.querySelectorAll('[data-dtab]').forEach(b => b.addEventListener('click', () => {
    state.drawerTab = b.dataset.dtab;
    state.drawerOpen = true;
    syncDrawer();
    renderDrawerBody();
  }));

  // Quick room focus pills
  const roomBar = document.getElementById('roomBar');
  if (roomBar) {
    roomBar.innerHTML = CFG.rooms.map(r => `<button type="button" class="room-chip" data-room="${esc(r.id)}">${esc(r.name)}</button>`).join('');
    roomBar.querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => focusRoom(b.dataset.room)));
  }

  // Initial Setup
  applyTheme(state.theme);
  applyFloor(state.floor, false);
  const initPreset = FLOOR_PRESETS[state.floor] || FLOOR_PRESETS['0'];
  controls.target.set(...initPreset.target);
  camera.position.set(initPreset.target[0] + initPreset.offset[0], initPreset.target[1] + initPreset.offset[1], initPreset.target[2] + initPreset.offset[2]);
  controls.update();
  syncDrawer();
  renderDrawerBody();

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // =========================================================================
  // MAIN ANIMATION LOOP (3D Avatars, Pool Waves, Camera Ease, HTML Badges)
  // =========================================================================
  const projVec = new THREE.Vector3();
  const clock = new THREE.Clock();

  function animate(now) {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth camera ease-out flight
    if (camAnim.active) {
      const p = Math.min(1, (now - camAnim.start) / camAnim.dur);
      const ease = 1 - Math.pow(1 - p, 3);
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, ease);
      controls.target.lerpVectors(camAnim.fromTgt, camAnim.toTgt, ease);
      if (p >= 1) camAnim.active = false;
    }

    // Follow selected agent orbit gently
    if (state.followAgent && state.selectedAgentId && !camAnim.active) {
      const rig = agentRigs.find(r => r.data.id === state.selectedAgentId);
      if (rig) {
        const wp = new THREE.Vector3();
        rig.root.getWorldPosition(wp);
        controls.target.lerp(new THREE.Vector3(wp.x, wp.y + 1.1, wp.z), 0.08);
      }
    }

    controls.update();

    // Animate 18 agents (typing, nodding, pulsing active status ring)
    const compactBadges = window.innerWidth < 760 || camera.position.distanceTo(controls.target) > 42;
    for (let i = 0; i < agentRigs.length; i++) {
      const r = agentRigs[i];
      const phase = t * 7.5 + r.idx * 1.1;
      if (r.data.pose === 'work') {
        r.armL.rotation.x = -0.85 + Math.sin(phase) * 0.09;
        r.armR.rotation.x = -0.85 + Math.cos(phase * 1.15) * 0.09;
        r.head.rotation.y = Math.sin(t * 1.1 + r.idx) * 0.14;
      } else {
        r.armL.rotation.x = -0.5 + Math.sin(t * 2 + r.idx) * 0.05;
        r.armR.rotation.x = -0.5 + Math.cos(t * 2 + r.idx) * 0.05;
        r.head.rotation.x = 0.12 + Math.sin(t * 1.4 + r.idx) * 0.06;
      }
      if (r.statusRing.visible) {
        const sc = 1 + Math.sin(t * 3.5 + r.idx) * 0.08;
        r.statusRing.scale.set(sc, sc, 1);
      }

      // Project 3D head to 2D floating badge
      const visible = state.view === 'interior' && floorGroups[r.data.floor].visible;
      if (!visible) {
        r.pill.style.display = 'none';
        continue;
      }
      projVec.set(0, 2.25, 0);
      r.root.localToWorld(projVec);
      projVec.project(camera);
      if (projVec.z > 1 || projVec.z < -1) {
        r.pill.style.display = 'none';
        continue;
      }
      const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
      r.pill.style.display = 'inline-flex';
      r.pill.style.left = sx.toFixed(1) + 'px';
      r.pill.style.top = sy.toFixed(1) + 'px';
      r.pill.classList.toggle('compact', compactBadges && r.data.id !== state.selectedAgentId);
    }

    // Animate rooftop pool water ripples
    if (poolSurfaceMesh && floorGroups[2].visible) {
      const pos = poolSurfaceMesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        pos.setZ(i, Math.sin(x * 1.2 + t * 2.2) * 0.04 + Math.cos(y * 1.4 + t * 1.8) * 0.04);
      }
      pos.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);

  // Expose debug/control handle
  window.VIRTUAL_OFFICE_APP = { applyTheme, applyFloor, applyView, selectAgent, focusRoom };
})();
