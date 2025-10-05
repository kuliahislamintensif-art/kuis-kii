# Kuis Interaktif KII

Proyek React sederhana berisi kuis interaktif untuk *Kuliah Islam Ilmiah*.
Tema warna: biru - emas - putih. Animasi pembuka dengan efek sinematik dan suara whoosh.

## Cara menjalankan secara lokal

1. Pastikan Node.js & npm sudah terinstall.
2. Ekstrak/clone proyek.
3. Jalankan:
   ```
   npm install
   npm start
   ```
4. Buka http://localhost:3000

> Catatan: styling menggunakan Tailwind di `src/main.css`. Untuk build production di Vercel, cukup push repo ke GitHub lalu deploy di Vercel — Vercel akan menjalankan `npm install` dan `npm build`.

## File penting
- `src/pages/Login.jsx` — halaman pembuka + form
- `src/pages/Quiz.jsx` — halaman kuis
- `src/pages/Result.jsx` — halaman hasil & riwayat ulangan
- `public/whoosh.wav` — efek suara whoosh singkat
- `src/assets/Logo-KII-New.png` — logo yang kamu berikan

## Catatan pengembangan
- Jika ingin efek pembuka 'Clash of Champions' lebih kompleks (shimmer metallic, particle system), bisa ditingkatkan dengan canvas/webgl atau plugin animasi tambahan.
- Kamu bisa mengganti `public/whoosh.wav` dengan efek suara lain jika ingin.

