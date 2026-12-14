---
name: remotion-motion-studio
description: Katalog 135 Motion Effect 9:16 (1080x1920 @ 30fps) & Workflow Remotion Composer untuk membuat video Faceless, Talking Head, maupun Campur secara terstruktur.
---

# SKILL: Motion Studio 135 & Remotion Video Composer

## Spesifikasi Teknis Wajib
- Resolusi: `1080×1920` (9:16 vertical Reels/TikTok/Shorts), `30 fps`.
- Safe Area: `x: 95–985 px`, `y: 180–1575 px` (hindari teks tertutup UI TikTok/Reels di sisi kanan dan bawah).
- Pacing ideal: 1 scene berdurasi `2.5–4.5 detik`, ritme ucapan `~2 kata per detik`.

## 14 Kategori Effect Tersedia (Total 135 Effect)
1. Talking Head (17) · 2. Faceless (18) · 3. Kartun (13) · 4. Explainer (13) · 5. Kamera (8) · 6. Logo (3) · 7. Hook & Judul (7) · 8. Teks Kinetik (10) · 9. Caption (6) · 10. Data & Angka (7) · 11. Edukasi & List (7) · 12. Overlay & CTA (9) · 13. Latar (8) · 14. Transisi (9).

## Format Output JSON untuk Timeline Composer
```json
{
  "judul": "Judul Video",
  "tema": "gelap",
  "scenes": [
    { "fx": "hk-angka-burst", "dur": 3.2, "naskah": "Kalimat hook...", "params": { "angka": "3", "judul": "POLA HOOK", "pita": "WAJIB COBA" } }
  ]
}
```

## Perintah Render Remotion CLI
```bash
npx remotion render MotionVideo out/video_v01.mp4
npx remotion render MotionVideo out/overlay_v01.mov --props='{"transparent":true}' --image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444
```
