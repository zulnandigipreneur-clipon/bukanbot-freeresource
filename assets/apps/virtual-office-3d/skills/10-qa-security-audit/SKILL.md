---
name: 10-qa-security-audit
description: Verifikasi end-to-end fungsional, sanitasi XSS, keamanan secret, dan kesiapan deploy.
owner: Tio (T.4) & Damar (T.5)
division: Engineering
---

# SKILL: QA Pengujian & Audit Keamanan Statis

## Audit Wajib Sebelum Rilis
1. Escape seluruh input user sebelum masuk ke DOM (`esc()`) untuk mencegah XSS.
2. Pastikan tidak ada API key, token, atau data sensitif hardcoded di frontend.
3. Uji alur utama, tombol filter, modal, dan form pada ukuran desktop & mobile 375px.
4. Pastikan semua aset gambar/skrip termuat dengan HTTP 200 tanpa broken link.
