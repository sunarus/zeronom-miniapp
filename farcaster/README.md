# Catsniper Game — Farcaster Mini App (tahap tes)

Status: **tes bertahap di GitHub saja**. Belum live di Farcaster, belum di-sign siapa pun.
itch.io dan Netlify tidak disentuh untuk fitur ini.

## Yang sudah disiapkan

- `.well-known/farcaster.json` — template manifest: nama "Catsniper Game",
  kategori `games`, subtitle/description tanpa emoji, homeUrl placeholder
  GitHub Pages. `accountAssociation` masih **kosong** (TODO di bawah).
- `index.html` — meta embed `fc:miniapp` (gambar cover, tombol
  "Play Catsniper Game", action `launch_miniapp`) dan script SDK
  `@farcaster/miniapp-sdk` dengan guard: hanya jalan kalau di dalam iframe
  Farcaster (`window.parent !== window`), memanggil `actions.ready()`
  dalam try/catch. Di browser biasa tidak melakukan apa-apa dan tidak error.

## Langkah tes bertahap

1. **Tes lokal/GitHub (sekarang)** — halaman utama tetap normal di browser
   biasa; manifest valid JSON; embed meta terbaca.
2. **Pilih domain final yang stabil** — domain adalah identitas permanen
   Mini App dan tidak bisa diganti belakangan. Kandidat: domain sendiri
   atau subdomain tetap. Hindari domain yang kredit/hostingnya bisa pause.
   GitHub Pages di template ini hanya placeholder untuk tes.
3. **Dong sign account association** — pakai akun Farcaster dong yang sudah
   lama, lewat Farcaster Developer Tools (manifest tool). Payload domain
   harus persis sama dengan FQDN tempat `/.well-known/farcaster.json`
   di-host. Hasil header/payload/signature dimasukkan ke manifest.
   Langkah ini hanya bisa dilakukan dong; jangan karang signature.
4. **Host manifest + app di domain final**, siapkan `icon.png`
   (1024x1024 PNG tanpa alpha) dan `cover.png` rasio 3:2 untuk embed.
5. **Tes di Farcaster** — buka lewat developer preview / cast dengan URL
   app, cek splash, tombol Play, dan `ready()` menghilangkan loading.
6. **Baru gas publik** — cast pengumuman, dan kalau bonus $defisniper sudah
   siap, wallet Base pemain di Farcaster bisa langsung dipakai klaim.

## Catatan

- Jangan sign apa pun atas nama dong.
- Jangan deploy ke Netlify selama kreditnya tipis.
- Kalau domain final berubah, manifest dan embed URL harus diperbarui dan
  account association di-sign ulang untuk domain baru.
