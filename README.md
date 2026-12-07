# Website Portfolio — Oktobrian Kristian Saputra

Website statis (HTML + CSS + JS + GSAP). Tidak perlu build atau install apa pun:
cukup buka `index.html` di browser, atau upload seluruh folder ini ke hosting
(Netlify, Vercel, GitHub Pages, cPanel, dll).

## Struktur folder

```
index.html              ← kerangka halaman (jarang perlu diubah)
content/data.js         ← ★ SEMUA KONTEN ADA DI SINI ★
assets/css/style.css    ← tampilan (warna, ukuran, layout)
assets/js/render.js     ← membangun halaman dari data.js
assets/js/animations.js ← semua animasi GSAP
assets/img/             ← foto & gambar karya
```

## Dua bahasa (Indonesia / English)

Pengunjung bisa berganti bahasa lewat tombol **ID / EN** di kanan atas.
Pilihan terakhir diingat di browser pengunjung. Pengunjung baru melihat
bahasa sesuai browser-nya (atur lewat `defaultLanguage` di data.js:
`"auto"`, `"id"` atau `"en"`).

Di `data.js`, teks yang berbeda per bahasa ditulis begini:

```js
title: { id: "Karya pilihan", en: "Selected work" }
```

Teks yang sama di kedua bahasa (nama, perusahaan, nama tools) cukup ditulis biasa:
`company: "Adilaya Corp"`. Bila salah satu bahasa dikosongkan, website
otomatis memakai bahasa lainnya. Teks kecil tombol & label ada di bagian `ui`.

## Mengubah konten (cukup edit `content/data.js`)

| Ingin…                         | Caranya |
|--------------------------------|---------|
| Ganti teks / link              | Ubah teks di dalam tanda kutip `"..."` |
| Tambah pengalaman / karya      | Salin satu blok `{ ... },` lalu tempel di bawahnya dan ubah isinya |
| Hapus item                     | Hapus satu blok `{ ... },` |
| Ubah urutan section            | Pindahkan blok section di dalam `sections: [ ... ]` |
| Sembunyikan section sementara  | Tambahkan `hidden: true,` di blok section itu |
| Tambah gambar karya            | Taruh file di `assets/img/`, isi `cover: "assets/img/nama.jpg"` |
| Ganti foto profil              | Ganti `assets/img/photo.jpg` (rasio potret ±2:3) |
| Tambah tombol unduh CV         | Taruh PDF di `assets/`, isi `cvFile: "assets/cv.pdf"` |
| Ubah menu                      | Edit `nav`. `href` harus sama dengan `id` section, contoh `"#work"` |

Tipe section yang tersedia: `marquee`, `projects`, `experience`, `skills`, `contact`.

Tips: perhatikan koma `,` di antara blok. Jika halaman jadi kosong setelah
mengedit, biasanya ada koma atau tanda kutip yang hilang. Buka Console
browser (F12) untuk melihat baris yang salah.

## Mengubah tampilan & animasi

- Warna, font, jarak: bagian `:root` paling atas di `assets/css/style.css`.
  Tema gelap otomatis mengikuti pengaturan perangkat pengunjung.
- Kecepatan animasi: ubah `SPEED` di baris atas `assets/js/animations.js`
  (`1` normal, `0.7` lebih cepat, `1.3` lebih lambat).
- Pengunjung yang mengaktifkan "reduce motion" otomatis melihat versi tanpa animasi.

Isi yang ditandai `[TEBAKAN]` di data.js belum ada di CV, silakan periksa/ganti.

## Upload ke GitHub & online gratis (GitHub Pages)

1. Buat repository baru di GitHub (misal `portfolio`), tanpa README.
2. Di folder ini, jalankan:
   ```bash
   git init
   git add .
   git commit -m "Website portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
3. Di GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. Setelah ±1 menit website online di `https://USERNAME.github.io/portfolio/`.

Untuk domain sendiri, isi kolom *Custom domain* di halaman Pages yang sama.
Setiap kali mengedit `content/data.js`, cukup `git add . && git commit -m "update" && git push`.
