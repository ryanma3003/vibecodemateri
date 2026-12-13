# Vibe Coding Workshop — Materi Workshop

Materi workshop vibe coding berbentuk halaman statis (HTML + CSS + JavaScript murni,
tanpa framework, tanpa build step) sehingga bisa langsung di-hosting di **GitHub Pages**,
**Netlify**, maupun **Vercel**.

## Mode Slide (Presentasi Layar Penuh)

Selain mode baca (scroll), tersedia **Mode Slide** untuk ditampilkan ke peserta lewat
proyektor / layar besar:

- Tombol **Mode Slide** di navbar (atau tombol *"Tampilkan sebagai Slide"* di hero).
- 27 slide berisi materi yang **dipadatkan** (kalimat diringkas, teks diperbesar).
- Slide **bergeser ke samping** saat Next/Prev (masuk dari kanan, keluar ke kiri).
- Otomatis masuk **layar penuh** saat dibuka (jika browser mengizinkan; bisa gagal senyap
  di dalam iframe).
- Pintasan keyboard: `→` / `Spasi` berikutnya · `←` sebelumnya · `Home` / `End` awal/akhir ·
  `F` layar penuh · `O` daftar slide · `Esc` keluar fullscreen lalu keluar slide.
- **Swipe** kiri/kanan di layar sentuh.
- Tombol **Daftar Slide** (ikon petak) untuk melompat ke bagian mana pun.

## Isi Materi

| Bagian | Materi |
| --- | --- |
| Halaman Judul | Hero + peta materi |
| 01 | Apa itu Vibe Coding (definisi Karpathy, kapan cocok/pakai hati-hati) |
| 02 | Evolusi Developer: punch card → AI Agent |
| 03 | AI Agent & kamus istilah: Model, Token, Context Window, Harness, MCP, Agent Loop, Hallucination, dll. |
| 04 | Anatomi prompt yang baik (formula P-K-T-B-F) |
| 05 | Master prompt praktik (EN): e-commerce B2C vanilla JS + HTML + Three.js (tanpa build step) — landing lengkap + admin dashboard (login demo, CRUD, localStorage) + siap deploy: vercel.json, netlify.toml, .nojekyll + output satu ZIP siap drag & drop ke repo |
| 06 | Keamanan vibe coding: XSS, secrets, localStorage, injection, dependensi + checklist interaktif |
| 07 | Langkah end-to-end: akun GitHub → akun deploy → akun AI → prompting → upload → deploy → iterasi |
| Mode Slide | 27 slide presentasi yang memuat seluruh bagian di atas dalam versi ringkas |

## Struktur File

```
vibe-coding-workshop/
├── index.html      # seluruh materi (single page, scroll halus)
├── css/style.css   # tema "Midnight Studio"
├── css/deck.css    # mode slide: overlay, transisi geser, tipografi besar
├── js/main.js      # navigasi, tombol salin, checklist localStorage, animasi
├── js/deck.js      # data 27 slide + engine presentasi (geser, keyboard, swipe, fullscreen)
└── README.md
```

> Semua path aset bersifat **relatif**, jadi tampil benar baik di domain utama
> (`username.github.io/`) maupun di project site (`username.github.io/nama-repo/`).

## Deploy ke GitHub Pages (tanpa terminal)

1. Buat repository baru di GitHub (mis. `vibe-coding-workshop`), pilih **Public**.
2. Klik **Add file → Upload files**, seret semua file/folder dari folder ini (jaga struktur
   `css/` dan `js/` tetap ada), lalu **Commit changes**.
3. Buka **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder
   `/(root)` → **Save**.
4. Tunggu 1–2 menit. Situs hidup di `https://USERNAME.github.io/vibe-coding-workshop/`.

## Deploy ke Netlify

1. Login di app.netlify.com → **Add new site → Import an existing project**.
2. Hubungkan GitHub, pilih repository ini, klik **Deploy** (tidak perlu build command).

## Deploy ke Vercel

1. Login di vercel.com → **Add New… → Project** → import repository ini.
2. Klik **Deploy** (framework preset: *Other*, tidak perlu build command).

## Iterasi Berikutnya

1. Minta perubahan/fitur baru ke AI assistant (pakai pola prompt di Bagian 05).
2. Ganti atau tambah file sesuai hasilnya.
3. Upload/commit ke GitHub — GitHub Pages, Netlify, dan Vercel otomatis deploy ulang.

## Catatan Keamanan

Halaman materi ini menyimpan satu data di localStorage: status centang checklist keamanan
(`vibeWorkshop.checklist.v1`). Tidak ada data sensitif, tidak ada cookie, tidak ada
permintaan jaringan selain font Google Fonts.
