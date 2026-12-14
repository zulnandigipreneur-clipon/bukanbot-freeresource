/**
 * MOTION STUDIO 135 — DETERMINISTIC 9:16 CANVAS ENGINE (1080×1920 @ 30fps)
 * Merender seluruh 135 effect, 8 latar, 8 kamera, 9 transisi, safe area,
 * footage/chroma key, export video langsung (MediaRecorder MP4/WebM),
 * snapshot PNG, dan generator kode Remotion (.tsx) siap render CLI.
 */
(function () {
  'use strict';

  const W = 1080;
  const H = 1920;
  const FPS = 30;

  // Deterministic math helpers
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
  const easeOutBack = t => {
    const c1 = 1.70158, c3 = c1 + 1, x = clamp(t);
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };
  const spring = (t, delay = 0, dur = 0.55) => easeOutBack(clamp((t - delay) / dur));
  const prog = (t, start, dur) => easeOut(clamp((t - start) / Math.max(0.05, dur)));

  function rr(ctx, x, y, w, h, r = 24) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawWrapped(ctx, text, x, y, maxW, lineH, align = 'center') {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else cur = test;
    }
    if (cur) lines.push(cur);
    ctx.textAlign = align;
    lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lineH));
    return lines.length;
  }

  // Camera transform helper (`camAt`)
  function camAt(camId, t, dur) {
    const p = clamp(t / Math.max(0.1, dur));
    switch (camId) {
      case 'cam-punch-in': {
        const k = clamp((t - 0.75) / 0.22);
        return { s: lerp(1, 1.26, easeOutBack(k)), x: 0, y: lerp(0, -45, easeOut(k)), rot: 0 };
      }
      case 'cam-zoom-pelan':
        return { s: lerp(1, 1.18, p), x: 0, y: lerp(0, -25, p), rot: 0 };
      case 'cam-zoom-out':
        return { s: lerp(1.32, 1.0, easeOut(clamp(t / 0.85))), x: 0, y: 0, rot: 0 };
      case 'cam-jump-zoom':
        return { s: Math.floor(t / 0.9) % 2 === 0 ? 1.0 : 1.22, x: 0, y: Math.floor(t / 0.9) % 2 === 0 ? 0 : -40, rot: 0 };
      case 'cam-whip-pan': {
        const k = easeOut(clamp(t / 0.45));
        return { s: 1.08, x: lerp(420, 0, k), y: 0, rot: lerp(0.05, 0, k) };
      }
      case 'cam-impact-shake': {
        const k = clamp(1 - Math.abs(t - 0.8) / 0.35);
        return { s: 1 + k * 0.08, x: Math.sin(t * 95) * 26 * k, y: Math.cos(t * 82) * 20 * k, rot: Math.sin(t * 70) * 0.025 * k };
      }
      case 'cam-handheld':
        return { s: 1.05, x: Math.sin(t * 2.1) * 18, y: Math.cos(t * 1.7) * 14, rot: Math.sin(t * 1.4) * 0.012 };
      case 'cam-dutch-tilt':
        return { s: 1.1, x: 0, y: 0, rot: lerp(0, 0.105, easeOut(clamp(t / 1.1))) };
      default:
        return { s: 1, x: 0, y: 0, rot: 0 };
    }
  }

  // Animated Latar backgrounds (119-126)
  function drawBackgroundLayer(ctx, bgId, t, brand, lightMode) {
    const bgColor = lightMode ? '#F2F2EE' : (brand.bg || '#080808');
    const accent = brand.accent || '#F6CE17';
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);

    if (bgId === 'bg-grid-perspektif' || bgId === 'bg_grid') {
      ctx.save();
      ctx.strokeStyle = accent + '44';
      ctx.lineWidth = 2;
      const horizon = H * 0.56;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(W / 2 + i * 35, horizon);
        ctx.lineTo(W / 2 + i * 240, H);
        ctx.stroke();
      }
      for (let j = 0; j < 14; j++) {
        const y = horizon + Math.pow(((j + (t * 2.2) % 1) / 14), 1.9) * (H - horizon);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      ctx.restore();
    } else if (bgId === 'bg-sorot' || bgId === 'bg_spot') {
      const g1 = ctx.createRadialGradient(W * 0.35 + Math.cos(t) * 180, H * 0.3 + Math.sin(t * 0.8) * 140, 20, W * 0.4, H * 0.35, 650);
      g1.addColorStop(0, accent + '40'); g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.7 + Math.sin(t) * 150, H * 0.72, 20, W * 0.7, H * 0.72, 540);
      g2.addColorStop(0, '#38BDF82A'); g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    } else if (bgId === 'bg-speed-lines' || bgId === 'bg_speed') {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.strokeStyle = accent + '44';
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + Math.sin(t * 4 + i) * 0.02;
        const r1 = 260 + ((i * 53 + t * 500) % 240);
        ctx.lineWidth = (i % 3) + 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * 1150, Math.sin(a) * 1150);
        ctx.stroke();
      }
      ctx.restore();
    } else if (bgId === 'bg-kota-bokeh' || bgId === 'bg_bokeh') {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#090D1A'); grad.addColorStop(1, '#1A1C2C');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 24; i++) {
        const bx = ((i * 197) % W);
        const by = ((i * 271 + t * 40 * ((i % 3) + 1)) % H);
        const br = 22 + (i % 5) * 18;
        ctx.fillStyle = i % 2 === 0 ? accent + '26' : '#60A5FA24';
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
    } else if (bgId === 'bg-dot-gelombang' || bgId === 'bg_dots') {
      ctx.fillStyle = accent + '55';
      for (let x = 60; x < W; x += 68) {
        for (let y = 120; y < H; y += 68) {
          const r = 3 + (Math.sin(x * 0.012 + y * 0.01 + t * 3.2) * 0.5 + 0.5) * 5.5;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (bgId === 'bg-blueprint' || bgId === 'bg_blueprint') {
      ctx.fillStyle = '#0B1626'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = accent + '36'; ctx.lineWidth = 2;
      for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      const p = prog(t, 0, 1.5);
      ctx.strokeStyle = accent; ctx.lineWidth = 4;
      ctx.strokeRect(180, 460, 720 * p, 920 * p);
    } else if (bgId === 'bg-teks-raksasa' || bgId === 'bg_bigtext') {
      ctx.save();
      ctx.font = '700 220px Oswald, sans-serif';
      ctx.fillStyle = lightMode ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';
      for (let r = 0; r < 6; r++) {
        const dir = r % 2 === 0 ? -1 : 1;
        const ox = ((t * 140 * dir) % 900);
        ctx.fillText('MOTION STUDIO · BUILD · CREATE · ', ox - 450, 320 + r * 300);
      }
      ctx.restore();
    } else if (bgId === 'bg-jaringan-node' || bgId === 'bg_nodes') {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        pts.push({
          x: ((i * 239) % (W - 160)) + 80 + Math.sin(t + i) * 45,
          y: ((i * 317) % (H - 240)) + 120 + Math.cos(t * 0.9 + i) * 45
        });
      }
      ctx.strokeStyle = accent + '33'; ctx.lineWidth = 2;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < 340) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = accent;
      pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, Math.PI * 2); ctx.fill(); });
    } else {
      // Subtle ambient radial glow on plain dark background
      const g = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, 720);
      g.addColorStop(0, lightMode ? 'rgba(0,0,0,0.04)' : 'rgba(246,206,23,0.08)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
  }

  // Talking head placeholder silhouette when user has not uploaded footage
  function drawTalkingHeadBackdrop(ctx, t, brand, footageEl) {
    if (footageEl) {
      const fw = footageEl.videoWidth || footageEl.naturalWidth || W;
      const fh = footageEl.videoHeight || footageEl.naturalHeight || H;
      const scale = Math.max(W / fw, H / fh);
      const dw = fw * scale, dh = fh * scale;
      ctx.drawImage(footageEl, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.fillStyle = `rgba(0,0,0,${brand.darken ?? 0.25})`;
      ctx.fillRect(0, 0, W, H);
      return;
    }
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1B1D26'); g.addColorStop(1, '#0B0C10');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Studio soft rim + stylized speaker silhouette
    const rim = ctx.createRadialGradient(W * 0.28, H * 0.42, 30, W * 0.35, H * 0.45, 520);
    rim.addColorStop(0, (brand.accent || '#F6CE17') + '33'); rim.addColorStop(1, 'transparent');
    ctx.fillStyle = rim; ctx.fillRect(0, 0, W, H);
    const bob = Math.sin(t * 2.2) * 8;
    ctx.fillStyle = '#272A36';
    ctx.beginPath(); ctx.ellipse(W / 2, H * 0.78 + bob, 320, 400, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillRect(W / 2 - 320, H * 0.78 + bob, 640, 450);
    ctx.beginPath(); ctx.arc(W / 2, H * 0.47 + bob, 148, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.font = '600 22px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TALKING HEAD FOOTAGE AREA', W / 2, H * 0.48 + bob);
  }

  // Stickman / Cartoon character helper
  function drawCartoonChar(ctx, cx, cy, scale, t, accent, mood = 'happy') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = accent;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    const bob = Math.sin(t * 5) * 6;
    // Head
    ctx.beginPath(); ctx.arc(0, -110 + bob, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eyes
    ctx.fillStyle = '#0A0A0A';
    ctx.beginPath(); ctx.arc(-16, -118 + bob, 6, 0, Math.PI * 2); ctx.arc(16, -118 + bob, 6, 0, Math.PI * 2); ctx.fill();
    // Mouth
    ctx.strokeStyle = '#0A0A0A'; ctx.lineWidth = 5;
    ctx.beginPath();
    if (mood === 'confused') { ctx.moveTo(-14, -92 + bob); ctx.lineTo(14, -96 + bob); }
    else if (mood === 'wow') { ctx.arc(0, -92 + bob, 10, 0, Math.PI * 2); }
    else { ctx.arc(0, -100 + bob, 18, 0.2, Math.PI - 0.2); }
    ctx.stroke();
    // Torso & Limbs
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(0, -56 + bob); ctx.lineTo(0, 62); ctx.stroke();
    const wave = Math.sin(t * 8) * 28;
    ctx.beginPath(); ctx.moveTo(0, -32 + bob); ctx.lineTo(-65, 16); ctx.moveTo(0, -32 + bob); ctx.lineTo(72, -62 + wave); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(-42, 150); ctx.moveTo(0, 62); ctx.lineTo(42, 150); ctx.stroke();
    ctx.restore();
  }

  // Logo animated renderer (3 styles: pita, cair, ubin)
  function drawAnimatedLogo(ctx, cx, cy, size, t, style, brand, customLogoImg) {
    const accent = brand.accent || '#F6CE17';
    const s = spring(t, 0.1, 0.7);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    if (customLogoImg) {
      ctx.drawImage(customLogoImg, -size / 2, -size / 2, size, size);
      ctx.restore();
      return;
    }
    if (style === 'cair') {
      ctx.fillStyle = accent;
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const r = size * 0.45 + Math.sin(a * 4 + t * 3) * (size * 0.06);
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    } else if (style === 'ubin') {
      const g = size / 3;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const k = spring(t, (r + c) * 0.08, 0.45);
          ctx.fillStyle = (r + c) % 2 === 0 ? accent : '#FFFFFF';
          rr(ctx, -size / 2 + c * g + 4, -size / 2 + r * g + 4, (g - 8) * k, (g - 8) * k, 10);
          ctx.fill();
        }
      }
    } else {
      // Pita ribbon geometric mark
      rr(ctx, -size / 2, -size / 2, size, size, size * 0.24);
      ctx.fillStyle = accent; ctx.fill();
      ctx.fillStyle = '#0A0A0A';
      ctx.font = `700 ${Math.round(size * 0.46)}px Oswald, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const initials = (brand.shortName || 'MS').slice(0, 2).toUpperCase();
      ctx.fillText(initials, 0, 4);
    }
    ctx.restore();
  }

  // Main Frame Renderer for ANY of the 135 effects
  function renderEffectFrame(ctx, fx, t, opts = {}) {
    const dur = opts.dur || fx.dur || 3.4;
    const brand = opts.brand || { bg: '#080808', accent: '#F6CE17', ink: '#FFFFFF', handle: '@zfahrizan.id', shortName: 'MOTION STUDIO', darken: 0.25, bgMode: 'brand', safeArea: false, logoStyle: 'pita' };
    const light = Boolean(opts.lightMode);
    const p = Object.assign({}, fx.params || {}, opts.params || {});
    const accent = brand.accent || '#F6CE17';
    const ink = light ? '#0A0A0A' : (brand.ink || '#FFFFFF');
    const cardBg = light ? '#FFFFFF' : '#141418';
    const subInk = light ? '#4B4B44' : '#A9A9B2';
    const camId = opts.cam || (fx.category === 'Kamera' ? fx.id : 'none');
    const bgId = opts.bg || (fx.category === 'Latar' ? fx.id : 'plain');
    const yOff = Number(opts.yOffset || 0);
    const scalePct = Number(opts.scale || 100) / 100;

    ctx.save();
    ctx.clearRect(0, 0, W, H);

    // 1. Backdrop mode (Brand / Footage / Blue / Green / Transparent)
    if (brand.bgMode === 'green') {
      ctx.fillStyle = '#00FF00'; ctx.fillRect(0, 0, W, H);
    } else if (brand.bgMode === 'blue') {
      ctx.fillStyle = '#0000FF'; ctx.fillRect(0, 0, W, H);
    } else if (brand.bgMode === 'transparent') {
      // keep transparent
    } else {
      const cam = camAt(camId, t, dur);
      ctx.save();
      ctx.translate(W / 2 + cam.x, H / 2 + cam.y);
      ctx.rotate(cam.rot);
      ctx.scale(cam.s, cam.s);
      ctx.translate(-W / 2, -H / 2);

      const needsTH = brand.bgMode === 'footage' || fx.category === 'Talking Head' || fx.category === 'Kamera' || fx.name.includes('(TH)');
      if (needsTH) {
        drawTalkingHeadBackdrop(ctx, t, brand, opts.footageEl);
      } else {
        drawBackgroundLayer(ctx, bgId, t, brand, light);
      }
      ctx.restore();
    }

    // 2. Apply vertical offset & scale for foreground graphics
    ctx.save();
    ctx.translate(W / 2, H / 2 + yOff);
    ctx.scale(scalePct, scalePct);
    ctx.translate(-W / 2, -H / 2);

    const cat = fx.category;
    const st = fx.style;
    const enter = spring(t, 0.08, 0.52);

    // === CATEGORY-SPECIFIC & EFFECT-SPECIFIC HIGH-CRAFT RENDERERS ===
    if (cat === 'Transisi') {
      const k = t < dur / 2 ? easeOut(t / (dur / 2)) : 1 - easeOut((t - dur / 2) / (dur / 2));
      if (st === 'tr_brush') {
        ctx.fillStyle = accent;
        for (let i = 0; i < 3; i++) {
          const bk = clamp(k * 1.3 - i * 0.14);
          ctx.fillRect(-40, i * 640, (W + 80) * bk, 660);
        }
      } else if (st === 'tr_diag') {
        ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.35);
        ctx.fillStyle = accent; ctx.fillRect(-1200, -1400, 2400 * k, 2800);
        ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-1200, -1400, 1750 * k, 2800);
        ctx.restore();
      } else if (st === 'tr_blinds') {
        ctx.fillStyle = accent;
        for (let i = 0; i < 12; i++) ctx.fillRect(0, i * 160, W, 165 * k);
      } else if (st === 'tr_iris' || st === 'tr_flashnum') {
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(W / 2, H / 2, 1280 * k, 0, Math.PI * 2); ctx.fill();
        if (st === 'tr_flashnum' && k > 0.45) {
          ctx.fillStyle = '#0A0A0A'; ctx.font = '700 320px Oswald, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(p.nomor || '02', W / 2, H / 2 + 110);
        }
      } else if (st === 'tr_glitch') {
        const cols = [accent, '#FFFFFF', '#E5484D'];
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle = cols[i % 3];
          const wBar = ((i * 211) % 700 + 380) * k;
          ctx.fillRect(((i * 173) % 300), i * 120, wBar, 118);
        }
      } else if (st === 'tr_liquid') {
        ctx.fillStyle = accent;
        const topY = H - H * k * 1.15;
        ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, topY);
        for (let x = 0; x <= W; x += 60) ctx.lineTo(x, topY + Math.sin(x * 0.012 + t * 8) * 55);
        ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      } else if (st === 'tr_tiles') {
        ctx.fillStyle = accent;
        const sz = 180;
        for (let r = 0; r < 11; r++) {
          for (let c = 0; c < 6; c++) {
            const tk = clamp(k * 1.6 - (r + c) * 0.045);
            const d = sz * tk;
            ctx.fillRect(c * sz + (sz - d) / 2, r * sz + (sz - d) / 2, d, d);
          }
        }
      } else {
        ctx.fillStyle = accent;
        ctx.fillRect(0, 0, (W / 2) * k, H);
        ctx.fillRect(W - (W / 2) * k, 0, (W / 2) * k, H);
      }
      ctx.fillStyle = '#FFFFFF'; ctx.font = '700 44px Oswald, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(fx.name.toUpperCase(), W / 2, H - 180);
    } else if (cat === 'Latar') {
      // Background already drawn; display clean corner badge
      rr(ctx, 130, H - 290, W - 260, 120, 22);
      ctx.fillStyle = 'rgba(8,8,8,0.72)'; ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = accent; ctx.font = '700 44px Oswald, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.label || fx.name.toUpperCase(), W / 2, H - 215);
    } else if (cat === 'Kamera') {
      // Viewfinder overlay showing live camera motion
      ctx.strokeStyle = accent; ctx.lineWidth = 6;
      const m = 110;
      ctx.strokeRect(m, 260, W - m * 2, H - 560);
      rr(ctx, 220, 1320, 640, 110, 20);
      ctx.fillStyle = 'rgba(8,8,8,0.82)'; ctx.fill();
      ctx.fillStyle = accent; ctx.font = '700 48px Oswald, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.label || fx.name.toUpperCase(), W / 2, 1392);
    } else if (cat === 'Logo') {
      if (st === 'lg_corner') {
        drawAnimatedLogo(ctx, 175, 220, 110, t, brand.logoStyle || 'pita', brand, opts.logoImg);
        ctx.fillStyle = ink; ctx.font = '700 38px Oswald, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(p.brand || brand.shortName || 'MOTION STUDIO', 250, 232);
      } else {
        drawAnimatedLogo(ctx, W / 2, H * 0.42, 260, t, brand.logoStyle || 'pita', brand, opts.logoImg);
        const k2 = prog(t, 0.55, 0.5);
        ctx.globalAlpha = k2;
        ctx.fillStyle = ink; ctx.font = '700 84px Oswald, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText((p.brand || p.ajakan || brand.shortName || 'MOTION STUDIO').toUpperCase(), W / 2, H * 0.58 + (1 - k2) * 40);
        ctx.fillStyle = accent; ctx.font = '700 40px Plus Jakarta Sans, sans-serif';
        ctx.fillText(p.sub || p.handle || brand.handle || '@zfahrizan.id', W / 2, H * 0.64);
        ctx.globalAlpha = 1;
      }
    } else if (cat === 'Talking Head') {
      if (st === 'th_wipe') {
        const wx = lerp(120, W - 120, easeOut(clamp(t / (dur * 0.72))));
        ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.fillRect(0, 0, wx, H);
        ctx.fillStyle = accent; ctx.fillRect(wx - 4, 0, 8, H);
        rr(ctx, 110, 880, 240, 74, 16); ctx.fillStyle = '#111'; ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.font = '700 34px Oswald, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.sebelum || 'SEBELUM', 230, 930);
        rr(ctx, W - 350, 880, 240, 74, 16); ctx.fillStyle = accent; ctx.fill();
        ctx.fillStyle = '#0A0A0A'; ctx.fillText(p.sesudah || 'SESUDAH', W - 230, 930);
      } else if (st === 'th_card' || st === 'th_split' || st === 'th_pip_panel' || st === 'th_circle_pts') {
        // Framed video + info panel
        ctx.fillStyle = light ? '#E5E5DC' : '#0E0E12'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
        for (let g = 0; g < W; g += 80) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, H); ctx.stroke(); }
        rr(ctx, 130, 260, W - 260, 620, 36);
        ctx.fillStyle = '#1E2230'; ctx.fill();
        ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = ink; ctx.font = '700 72px Oswald, sans-serif'; ctx.textAlign = 'center';
        drawWrapped(ctx, (p.judul || fx.name).toUpperCase(), W / 2, 1020, 860, 82);
        const items = String(p.items || p.catatan || 'Poin 1|Poin 2|Poin 3').split('|');
        items.forEach((it, idx) => {
          const ik = spring(t, 0.35 + idx * 0.25, 0.45);
          ctx.save(); ctx.globalAlpha = clamp(ik);
          rr(ctx, 130, 1130 + idx * 125, W - 260, 102, 20);
          ctx.fillStyle = cardBg; ctx.fill();
          ctx.strokeStyle = accent + '88'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = accent; ctx.font = '700 34px Oswald, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText('✓', 168, 1192 + idx * 125);
          ctx.fillStyle = ink; ctx.font = '700 34px Plus Jakarta Sans, sans-serif';
          ctx.fillText(it.replace('::', ' — '), 225, 1192 + idx * 125);
          ctx.restore();
        });
      } else if (st === 'th_compare' || st === 'th_proof') {
        const leftTxt = String(p.lama || p.kiri || 'DULU::Edit manual').split('::');
        const rightTxt = String(p.baru || p.kanan || 'SEKARANG::15 menit beres').split('::');
        [leftTxt, rightTxt].forEach((pair, idx) => {
          const x = idx === 0 ? 105 : 555;
          const k = spring(t, 0.2 + idx * 0.3, 0.5);
          ctx.save(); ctx.translate(x + 210, 1280); ctx.scale(k, k); ctx.translate(-210, -180);
          rr(ctx, 0, 0, 420, 320, 26);
          ctx.fillStyle = idx === 0 ? '#1A1A20' : accent; ctx.fill();
          ctx.fillStyle = idx === 0 ? '#F87171' : '#0A0A0A';
          ctx.font = '700 36px Oswald, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(pair[0], 210, 88);
          ctx.fillStyle = idx === 0 ? '#FFFFFF' : '#0A0A0A';
          ctx.font = '700 38px Plus Jakarta Sans, sans-serif';
          drawWrapped(ctx, pair[1] || '', 210, 175, 350, 48);
          ctx.restore();
        });
      } else {
        // Classic Talking Head bold kinetic overlay (Gold keyword, Step, Poster, Neon, Strike, Ribbon, Serif)
        const topY = (st === 'th_step' || st === 'th_poster' || st === 'th_mixscript') ? 380 : 1140;
        ctx.save();
        ctx.translate(W / 2, topY);
        ctx.scale(enter, enter);
        if (p.atas || p.hand || p.serif) {
          ctx.fillStyle = st === 'th_mixscript' ? accent : '#FFFFFF';
          ctx.font = st === 'th_serif' ? 'italic 400 54px Instrument Serif, Georgia, serif' : (st === 'th_mixscript' ? '700 62px Caveat, cursive' : '700 42px Plus Jakarta Sans, sans-serif');
          ctx.textAlign = 'center';
          ctx.fillText(p.atas || p.hand || p.serif, 0, -90);
        }
        const heroWord = (p.kata || p.bold || p.baru || p.angka || p.judul || fx.name).toUpperCase();
        ctx.font = '700 132px Oswald, sans-serif';
        ctx.textAlign = 'center';
        if (st === 'th_neon') { ctx.shadowColor = accent; ctx.shadowBlur = 35; }
        ctx.fillStyle = accent;
        ctx.fillText(heroWord.slice(0, 18), 0, 26);
        ctx.shadowBlur = 0;
        if (p.lama && st === 'th_strike') {
          ctx.fillStyle = '#A1A1AA'; ctx.font = '700 56px Oswald, sans-serif';
          ctx.fillText(p.lama, 0, -100);
          ctx.strokeStyle = '#E5484D'; ctx.lineWidth = 10;
          ctx.beginPath(); ctx.moveTo(-220, -118); ctx.lineTo(220 * prog(t, 0.2, 0.4), -118); ctx.stroke();
        }
        if (p.bawah || p.sub || p.pita) {
          rr(ctx, -380, 68, 760, 82, 18);
          ctx.fillStyle = 'rgba(10,10,14,0.82)'; ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 34px Plus Jakarta Sans, sans-serif';
          ctx.fillText((p.bawah || p.sub || p.pita).slice(0, 40), 0, 121);
        }
        ctx.restore();
      }
    } else if (cat === 'Kartun') {
      // Expressive cartoon stage with character + speech bubbles / comic panels
      if (st === 'kt_comic') {
        const panels = [p.p1 || 'MASALAH::Stuck ide', p.p2 || 'COBA::Pakai preset', p.p3 || 'HASIL::Langsung tayang'];
        panels.forEach((txt, i) => {
          const k = spring(t, 0.15 + i * 0.45, 0.48);
          const py = 280 + i * 440;
          ctx.save(); ctx.globalAlpha = clamp(k);
          rr(ctx, 110, py, W - 220, 390, 26);
          ctx.fillStyle = i === 2 ? accent : cardBg; ctx.fill();
          ctx.strokeStyle = ink; ctx.lineWidth = 6; ctx.stroke();
          drawCartoonChar(ctx, 260, py + 225, 0.85, t + i, i === 2 ? '#FFFFFF' : accent, i === 0 ? 'confused' : 'happy');
          const [hd, bd] = txt.split('::');
          ctx.fillStyle = i === 2 ? '#0A0A0A' : accent; ctx.font = '700 54px Oswald, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText(hd, 410, py + 150);
          ctx.fillStyle = i === 2 ? '#0A0A0A' : ink; ctx.font = '700 38px Plus Jakarta Sans, sans-serif';
          drawWrapped(ctx, bd || '', 410, py + 220, 480, 48, 'left');
          ctx.restore();
        });
      } else {
        drawCartoonChar(ctx, W / 2, H * 0.56, 1.85, t, accent, st === 'kt_confused' ? 'confused' : (st === 'kt_boom' ? 'wow' : 'happy'));
        if (st === 'kt_dialog') drawCartoonChar(ctx, W * 0.25, H * 0.58, 1.35, t + 1.2, '#38BDF8', 'happy');
        // Speech bubble
        const bk = spring(t, 0.25, 0.5);
        ctx.save(); ctx.translate(W / 2, 540); ctx.scale(bk, bk);
        rr(ctx, -390, -130, 780, 240, 36);
        ctx.fillStyle = '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = '#0A0A0A'; ctx.lineWidth = 8; ctx.stroke();
        ctx.fillStyle = '#0A0A0A'; ctx.font = '800 44px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center';
        drawWrapped(ctx, p.balon || p.kata || p.judul || p.komentar || p.kiri || fx.name, 0, -18, 680, 56);
        ctx.restore();
        if (p.sub || p.kanan) {
          ctx.fillStyle = accent; ctx.font = '700 46px Oswald, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText((p.sub || p.kanan).toUpperCase(), W / 2, 1460);
        }
      }
    } else if (cat === 'Data & Angka') {
      const k = prog(t, 0.15, 1.4);
      ctx.fillStyle = ink; ctx.font = '700 58px Oswald, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText((p.judul || p.label || fx.name).toUpperCase(), W / 2, 420);

      if (st === 'dt_stopwatch' || st === 'dt_donut') {
        ctx.lineWidth = 42;
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath(); ctx.arc(W / 2, 920, 260, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = accent; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(W / 2, 920, 260, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.8 * k); ctx.stroke();
        ctx.fillStyle = ink; ctx.font = '700 138px Oswald, sans-serif';
        ctx.fillText(Math.round(80 * k) + '%', W / 2, 968);
      } else if (st === 'dt_bars' || st === 'dt_funnel') {
        const items = String(p.items || 'Hook::92|Motion::78|Audio::64').split('|');
        items.forEach((it, i) => {
          const [lbl, val] = it.split('::');
          const y = 620 + i * 240;
          const pct = clamp((parseFloat(val) || (90 - i * 22)) / 100);
          ctx.fillStyle = ink; ctx.font = '700 40px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText(lbl, 120, y);
          rr(ctx, 120, y + 26, 840, 88, 22); ctx.fillStyle = cardBg; ctx.fill();
          rr(ctx, 120, y + 26, Math.max(80, 840 * pct * k), 88, 22);
          ctx.fillStyle = i === 0 ? accent : '#38BDF8'; ctx.fill();
          ctx.fillStyle = '#0A0A0A'; ctx.font = '700 36px Oswald, sans-serif';
          ctx.fillText(val || '', 155, y + 83);
        });
      } else if (st === 'dt_line') {
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 3;
        ctx.strokeRect(120, 620, 840, 560);
        const pts = [[150, 1100], [320, 990], [490, 1020], [660, 820], [910, 680]];
        ctx.strokeStyle = accent; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        const segs = (pts.length - 1) * k;
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt[0], pt[1]);
          else if (idx <= segs) ctx.lineTo(pt[0], pt[1]);
          else if (idx - 1 < segs) {
            const f = segs - (idx - 1);
            ctx.lineTo(lerp(pts[idx - 1][0], pt[0], f), lerp(pts[idx - 1][1], pt[1], f));
          }
        });
        ctx.stroke();
        ctx.fillStyle = accent; ctx.font = '700 120px Oswald, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(p.angka || '+340%', W / 2, 1380);
      } else if (st === 'dt_kpi') {
        const items = String(p.items || '135::Effect|61::Paket|30fps::MP4').split('|');
        items.forEach((it, i) => {
          const [v, l] = it.split('::');
          const ik = spring(t, 0.15 + i * 0.25, 0.5);
          ctx.save(); ctx.globalAlpha = clamp(ik);
          rr(ctx, 120, 560 + i * 270, 840, 220, 28);
          ctx.fillStyle = i === 0 ? accent : cardBg; ctx.fill();
          ctx.fillStyle = i === 0 ? '#0A0A0A' : accent;
          ctx.font = '700 94px Oswald, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText(v, 175, 695 + i * 270);
          ctx.fillStyle = i === 0 ? '#0A0A0A' : ink;
          ctx.font = '700 40px Plus Jakarta Sans, sans-serif';
          ctx.fillText(l || '', 470, 682 + i * 270);
          ctx.restore();
        });
      } else {
        const num = parseInt(String(p.angka || '135').replace(/\D/g, ''), 10) || 135;
        ctx.fillStyle = accent; ctx.font = '700 220px Oswald, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(Math.round(num * k).toLocaleString('id-ID') + (p.suffix || '+'), W / 2, 980);
        ctx.fillStyle = accent; ctx.fillRect(240, 1030, 600 * k, 16);
      }
    } else if (cat === 'Edukasi & List' || cat === 'Explainer') {
      ctx.fillStyle = accent; ctx.font = '700 64px Oswald, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText((p.judul || p.inti || fx.name).toUpperCase(), W / 2, 410);
      const raw = p.items || p.nodes || p.cabang || p.levels || p.pins || p.bawah || p.sumber || '01::Langkah Pertama|02::Langkah Kedua|03::Langkah Ketiga';
      const items = String(raw).split('|').slice(0, 4);
      items.forEach((it, i) => {
        const ik = spring(t, 0.2 + i * 0.25, 0.48);
        const y = 550 + i * 230;
        ctx.save(); ctx.globalAlpha = clamp(ik);
        ctx.translate(0, (1 - clamp(ik)) * 45);
        rr(ctx, 115, y, 850, 185, 26);
        ctx.fillStyle = (st === 'ed_notepad') ? '#FEF9C3' : cardBg; ctx.fill();
        ctx.strokeStyle = i === Math.floor(t) % items.length ? accent : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 4; ctx.stroke();
        // Number circle
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(195, y + 92, 42, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0A0A0A'; ctx.font = '700 40px Oswald, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('0' + (i + 1), 195, y + 106);
        // Text
        ctx.fillStyle = (st === 'ed_notepad') ? '#18181B' : ink;
        ctx.font = (st === 'ed_notepad') ? '700 50px Caveat, cursive' : '700 40px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'left';
        drawWrapped(ctx, it.replace('::', ' — '), 270, y + 105, 650, 50, 'left');
        ctx.restore();
      });
    } else if (cat === 'Caption') {
      const words = String(p.teks || p.catatan || 'Caption aktif menyala kuning').split(/\s+/);
      const activeIdx = Math.floor((t / Math.max(0.2, dur)) * words.length) % words.length;
      if (st === 'cp_hand') {
        ctx.save(); ctx.translate(W / 2, 920); ctx.rotate(-0.06);
        ctx.fillStyle = accent; ctx.font = '700 84px Caveat, cursive'; ctx.textAlign = 'center';
        drawWrapped(ctx, p.catatan || fx.name, 0, 0, 820, 92);
        ctx.restore();
      } else {
        const lines = [];
        for (let i = 0; i < words.length; i += 3) lines.push(words.slice(i, i + 3));
        lines.forEach((ln, li) => {
          const y = 760 + li * 130;
          ctx.font = '800 66px Plus Jakarta Sans, sans-serif';
          const fullW = ctx.measureText(ln.join(' ')).width;
          let cx = (W - fullW) / 2;
          ln.forEach((w, wi) => {
            const gIdx = li * 3 + wi;
            const isAct = gIdx === activeIdx;
            const isPast = gIdx <= activeIdx;
            const ww = ctx.measureText(w + ' ').width;
            if ((st === 'cp_pill' || st === 'cp_boxed') && isAct) {
              rr(ctx, cx - 16, y - 62, ww + 12, 86, 18);
              ctx.fillStyle = accent; ctx.fill();
            }
            ctx.fillStyle = isAct ? ((st === 'cp_pill' || st === 'cp_boxed') ? '#0A0A0A' : accent) : (st === 'cp_karaoke' && isPast ? accent : (light ? '#222' : '#FFFFFF'));
            ctx.textAlign = 'left';
            ctx.fillText(w.replace(/\*/g, ''), cx, y);
            cx += ww;
          });
        });
      }
    } else if (cat === 'Overlay & CTA') {
      if (st === 'ov_rec') {
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
        [[90, 180, 1, 1], [W - 90, 180, -1, 1], [90, H - 240, 1, -1], [W - 90, H - 240, -1, -1]].forEach(([x, y, dx, dy]) => {
          ctx.beginPath(); ctx.moveTo(x, y + 60 * dy); ctx.lineTo(x, y); ctx.lineTo(x + 60 * dx, y); ctx.stroke();
        });
        if (Math.floor(t * 2) % 2 === 0) {
          ctx.fillStyle = '#E5484D'; ctx.beginPath(); ctx.arc(155, 250, 18, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 36px monospace'; ctx.textAlign = 'left';
        ctx.fillText(p.label || `REC 00:0${Math.floor(t)}:${String(Math.floor((t % 1) * 30)).padStart(2, '0')}`, 195, 262);
      } else if (st === 'ov_lower') {
        const k = spring(t, 0.15, 0.55);
        rr(ctx, 105, 1340, 780 * clamp(k), 185, 24);
        ctx.fillStyle = 'rgba(12,12,16,0.92)'; ctx.fill();
        ctx.fillStyle = accent; ctx.fillRect(105, 1340, 18, 185);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 58px Oswald, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(p.nama || 'Zfahrizan', 155, 1425);
        ctx.fillStyle = accent; ctx.font = '700 34px Plus Jakarta Sans, sans-serif';
        ctx.fillText(p.peran || 'Builder · BUKAN BOT', 155, 1482);
      } else {
        // Card CTA / Comment / Follow / Notif / Progress
        ctx.save(); ctx.translate(W / 2, 920); ctx.scale(enter, enter);
        rr(ctx, -410, -210, 820, 420, 34);
        ctx.fillStyle = cardBg; ctx.fill();
        ctx.strokeStyle = accent; ctx.lineWidth = 5; ctx.stroke();
        ctx.fillStyle = accent; ctx.font = '700 44px Oswald, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText((p.user || p.handle || p.judul || p.bab || p.brand || fx.name).toUpperCase(), 0, -70);
        ctx.fillStyle = ink; ctx.font = '700 42px Plus Jakarta Sans, sans-serif';
        drawWrapped(ctx, p.teks || p.tanya || p.bio || p.kata || 'Simpan & follow biar gak ketinggalan!', 0, 10, 700, 56);
        rr(ctx, -200, 100, 400, 74, 999);
        ctx.fillStyle = accent; ctx.fill();
        ctx.fillStyle = '#0A0A0A'; ctx.font = '800 32px Plus Jakarta Sans, sans-serif';
        ctx.fillText((p.cta || p.kata || 'FOLLOW +').toUpperCase(), 0, 148);
        ctx.restore();
      }
    } else {
      // Faceless + Hook & Judul + Teks Kinetik (high-impact kinetic typography + vector illustrations)
      if (st === 'hk_reframe') {
        const k1 = spring(t, 0.1, 0.45), k2 = spring(t, 0.7, 0.5);
        ctx.save(); ctx.globalAlpha = clamp(k1);
        rr(ctx, 110, 560, 860, 220, 28); ctx.fillStyle = '#1C1416'; ctx.fill();
        ctx.strokeStyle = '#E5484D'; ctx.lineWidth = 5; ctx.stroke();
        ctx.fillStyle = '#FCA5A5'; ctx.font = '700 46px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center';
        drawWrapped(ctx, p.jangan || 'JANGAN: Buka dengan basa-basi', W / 2, 680, 760, 58);
        ctx.restore();
        ctx.save(); ctx.globalAlpha = clamp(k2);
        rr(ctx, 110, 960, 860, 260, 28); ctx.fillStyle = accent; ctx.fill();
        ctx.fillStyle = '#0A0A0A'; ctx.font = '800 50px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center';
        drawWrapped(ctx, p.ganti || 'GANTI: Tunjukkan hasil nyata di detik 1', W / 2, 1080, 760, 62);
        ctx.restore();
      } else if (st === 'fl_chat') {
        const k1 = spring(t, 0.15, 0.45), k2 = spring(t, 0.95, 0.5);
        rr(ctx, 100, 460, 880, 820, 32); ctx.fillStyle = cardBg; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 4; ctx.stroke();
        ctx.save(); ctx.globalAlpha = clamp(k1);
        rr(ctx, 250, 560, 670, 180, 24); ctx.fillStyle = accent; ctx.fill();
        ctx.fillStyle = '#0A0A0A'; ctx.font = '700 36px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'left';
        drawWrapped(ctx, p.tanya || 'Buatkan konsep video 30 detik', 290, 635, 590, 48, 'left');
        ctx.restore();
        ctx.save(); ctx.globalAlpha = clamp(k2);
        rr(ctx, 150, 820, 710, 240, 24); ctx.fillStyle = '#1E293B'; ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = '700 36px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'left';
        drawWrapped(ctx, p.jawab || 'Siap! Ini 3 hook kuat + susunan visual siap render.', 190, 900, 630, 48, 'left');
        ctx.restore();
      } else if (st === 'tk_type') {
        const full = String(p.teks || fx.desc);
        const shown = full.slice(0, Math.floor(full.length * prog(t, 0.1, dur * 0.78)));
        ctx.fillStyle = ink; ctx.font = '700 58px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'left';
        drawWrapped(ctx, shown + (Math.floor(t * 3) % 2 === 0 ? '▌' : ''), 120, 760, 840, 82, 'left');
      } else {
        // Big Kinetic Display + Burst / Accent Ribbon / Handwritten note
        ctx.save();
        ctx.translate(W / 2, 860);
        const s = st === 'hk_slam' ? lerp(1.65, 1, easeOut(clamp(t / 0.3))) : enter;
        ctx.scale(s, s);
        if (p.angka || p.nomor) {
          ctx.fillStyle = accent; ctx.font = '700 260px Oswald, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(p.angka || p.nomor, 0, -140);
        }
        const mainText = String(p.baris || p.judul || p.kata || p.teks || p.tetap || fx.name).replace(/\|/g, ' ').replace(/\*/g, '').toUpperCase();
        ctx.fillStyle = ink; ctx.font = '700 96px Oswald, sans-serif'; ctx.textAlign = 'center';
        drawWrapped(ctx, mainText, 0, 20, 880, 108);
        if (p.pita || p.sorot || p.slot || p.sub) {
          const ribbonTxt = String(p.slot ? p.slot.split('|')[Math.floor(t * 1.6) % p.slot.split('|').length] : (p.pita || p.sorot || p.sub));
          rr(ctx, -380, 195, 760, 96, 18); ctx.fillStyle = accent; ctx.fill();
          ctx.fillStyle = '#0A0A0A'; ctx.font = '800 44px Oswald, sans-serif';
          ctx.fillText(ribbonTxt.toUpperCase().slice(0, 30), 0, 260);
        }
        if (p.catatan) {
          ctx.fillStyle = accent; ctx.font = '700 62px Caveat, cursive';
          ctx.fillText(p.catatan, 0, 375);
        }
        ctx.restore();
      }
    }

    ctx.restore();

    // 3. Brand handle watermark & Safe Area Guide
    if (brand.handle) {
      ctx.fillStyle = light ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.45)';
      ctx.font = '700 28px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(brand.handle, W / 2, H - 96);
    }
    if (brand.safeArea) {
      ctx.strokeStyle = 'rgba(246,206,23,0.65)';
      ctx.setLineDash([14, 10]); ctx.lineWidth = 3;
      ctx.strokeRect(95, 180, 890, 1395);
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // Direct In-Browser Video Render (Canvas 9:16 + optional audio -> MediaRecorder MP4/WebM)
  async function renderTimelineToVideo(scenes, brand, media, onProgress) {
    const recCanvas = document.createElement('canvas');
    recCanvas.width = W; recCanvas.height = H;
    const rctx = recCanvas.getContext('2d');

    const totalDur = scenes.reduce((s, sc) => s + (Number(sc.dur) || 3.2), 0);
    const stream = recCanvas.captureStream(FPS);

    // Optional audio track mixing via Web Audio API
    let audioCtx = null;
    const audioSources = [];
    if (media && (media.voiceUrl || media.musicUrl)) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const dest = audioCtx.createMediaStreamDestination();
        const addAudio = async (url, gainVal) => {
          const resp = await fetch(url);
          const buf = await audioCtx.decodeAudioData(await resp.arrayBuffer());
          const src = audioCtx.createBufferSource();
          const gain = audioCtx.createGain();
          src.buffer = buf; gain.gain.value = gainVal;
          src.connect(gain); gain.connect(dest);
          audioSources.push(src);
        };
        if (media.voiceUrl) await addAudio(media.voiceUrl, 1.0);
        if (media.musicUrl) await addAudio(media.musicUrl, 0.28);
        dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
      } catch (e) {}
    }

    const mimeCandidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    const mimeType = mimeCandidates.find(m => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) || '';
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType, videoBitsPerSecond: 6500000 } : undefined);
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    return new Promise((resolve, reject) => {
      recorder.onerror = reject;
      recorder.onstop = () => {
        if (audioCtx) audioCtx.close().catch(() => {});
        const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
        resolve({ blob, ext, mimeType: mimeType || 'video/webm' });
      };
      recorder.start();
      audioSources.forEach(s => { try { s.start(0); } catch (e) {} });

      if (media && media.footageEl && media.footageEl.tagName === 'VIDEO') {
        try { media.footageEl.currentTime = 0; media.footageEl.play(); } catch (e) {}
      }

      const startTime = performance.now();
      const effectsById = Object.fromEntries((window.MOTION_STUDIO_EFFECTS || []).map(e => [e.id, e]));

      function step(now) {
        const elapsed = (now - startTime) / 1000;
        if (elapsed >= totalDur) {
          if (onProgress) onProgress(100, totalDur, totalDur);
          recorder.stop();
          return;
        }
        let acc = 0, activeScene = scenes[0], localT = 0;
        for (const sc of scenes) {
          const d = Number(sc.dur) || 3.2;
          if (elapsed <= acc + d) { activeScene = sc; localT = elapsed - acc; break; }
          acc += d;
        }
        const fx = effectsById[activeScene.fx] || window.MOTION_STUDIO_EFFECTS[0];
        renderEffectFrame(rctx, fx, localT, {
          dur: activeScene.dur,
          brand,
          lightMode: activeScene.lightMode || brand.lightMode,
          params: activeScene.params,
          bg: activeScene.bg,
          cam: activeScene.cam,
          yOffset: activeScene.yOffset,
          scale: activeScene.scale,
          footageEl: media && media.footageEl,
          logoImg: media && media.logoImg
        });
        if (onProgress) onProgress(Math.min(99, Math.round((elapsed / totalDur) * 100)), elapsed, totalDur);
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // Generate Self-Contained Remotion TSX file ready for `npx remotion render`
  function generateRemotionTsx(title, scenes, brand) {
    const safeName = (title || 'MotionVideo').replace(/[^a-zA-Z0-9]/g, '') || 'MotionVideo';
    const totalFrames = Math.max(30, Math.round(scenes.reduce((a, s) => a + (Number(s.dur) || 3.2), 0) * FPS));
    return `import React, { useEffect, useRef } from 'react';
import { AbsoluteFill, Composition, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Generated by Motion Studio 135 (BUKAN BOT Free Resource)
 * Resolusi: 1080x1920 (9:16 Vertical) @ 30fps · Total Frame: ${totalFrames}
 * Render MP4:
 *   npx remotion render ${safeName} out/${safeName}_v01.mp4
 * Render Overlay Transparan (ProRes 4444):
 *   npx remotion render ${safeName} out/${safeName}_overlay.mov --image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444
 */

export const BRAND = ${JSON.stringify(brand, null, 2)};

export const SCENES = ${JSON.stringify(scenes, null, 2)};

export const ${safeName}: React.FC<{ footage?: string | null; transparent?: boolean }> = ({ footage = null, transparent = false }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  let acc = 0;
  let active = SCENES[0];
  let localT = 0;
  for (const sc of SCENES) {
    const d = Number(sc.dur) || 3.2;
    if (t <= acc + d) { active = sc; localT = t - acc; break; }
    acc += d;
  }

  const p = Math.min(1, localT / 0.45);
  const ease = 1 - Math.pow(1 - p, 3);
  const headline = Object.values(active.params || {}).join(' · ') || active.fx;

  return (
    <AbsoluteFill style={{ backgroundColor: transparent ? 'transparent' : BRAND.bg, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {footage ? <OffthreadVideo src={staticFile(footage)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '180px 95px 345px', textAlign: 'center' }}>
        <div style={{ transform: \`translateY(\${(1 - ease) * 40}px) scale(\${0.92 + 0.08 * ease})\`, opacity: ease }}>
          <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: 92, fontWeight: 700, color: BRAND.accent, textTransform: 'uppercase', lineHeight: 1.05 }}>
            {headline}
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: BRAND.ink, opacity: 0.78 }}>
            Scene: {active.fx} · {localT.toFixed(1)}s / {active.dur}s
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="${safeName}"
    component={${safeName}}
    durationInFrames={${totalFrames}}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{ footage: null, transparent: false }}
  />
);
`;
  }

  // Generate AI Workflow Prompt (`Faceless`, `Talking Head`, `Campur`)
  function generateWorkflowPrompt(mode, scriptOrTopic, templateName, darkMode) {
    const fxList = (window.MOTION_STUDIO_EFFECTS || [])
      .filter(e => mode === 'campur' ? true : (mode === 'faceless' ? e.category !== 'Talking Head' : true))
      .map(e => `- ${e.id} (${e.name} · ${e.category}): ${e.desc} | params: ${Object.keys(e.params || {}).join(', ') || 'none'}`)
      .join('\n');

    return `[MOTION-STUDIO-PROMPT · MODE: ${mode.toUpperCase()}]
Kamu adalah Motion Director 9:16 (1080x1920, 30fps, safe area x:95-985, y<1575).
Tema warna: ${darkMode ? 'Gelap (#080808 + aksen kuning)' : 'Terang (#F2F2EE + tinta gelap)'}.
Template acuan: ${templateName || 'Otomatis'}.

INPUT NASKAH / TOPIK USER:
"""
${scriptOrTopic}
"""

ATURAN WAJIB:
1. Pecah naskah menjadi 4-8 scene padat (durasi 2.5 - 4.5 detik per scene, ritme bicara ~2 kata/detik).
2. Pilih effect ID HANYA dari DAFTAR EFFECT di bawah ini.
3. Jawab HANYA dalam format JSON valid tanpa markdown tambahan agar bisa langsung di-paste ke tombol "Jadikan Video":
{
  "judul": "Judul Video Singkat",
  "tema": "${darkMode ? 'gelap' : 'terang'}",
  "scenes": [
    { "fx": "hk-angka-burst", "dur": 3.2, "naskah": "Kalimat yang diucapkan...", "params": { "angka": "3", "judul": "POLA HOOK", "pita": "WAJIB COBA" } }
  ]
}

DAFTAR EFFECT TERSEDIA (${(window.MOTION_STUDIO_EFFECTS || []).length} EFFECT):
${fxList}`;
  }

  window.MOTION_ENGINE = {
    W, H, FPS,
    renderEffectFrame,
    drawAnimatedLogo,
    renderTimelineToVideo,
    generateRemotionTsx,
    generateWorkflowPrompt
  };
})();
