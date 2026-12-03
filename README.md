# Portofolio Kristanto Saputra (v3)

Web portofolio statis di **Cloudflare Pages + GitHub**, tanpa database dan tanpa server admin.
Semua isi web tersimpan sebagai file JSON di repo, dan bisa diubah lewat formulir **Pages CMS** (login dengan akun GitHub).

## Yang baru di v3

| | Sebelumnya | Sekarang |
|---|---|---|
| Admin | `/admin` + database Cloudflare D1 | **Pages CMS** saja (satu tempat) |
| Isi portofolio | Database D1 / `js/data.js` | `public/content/portfolio.id.json` + `portfolio.en.json` |
| Halaman Berbagi | Ada (isi masih dummy) | Dihapus. `/berbagi.html` dialihkan ke beranda |
| Masuk admin | `/admin` | Klik **Admin** di footer, atau buka `kristantosaputra.my.id/admin` → langsung ke Pages CMS |
| Template Design | – | Bagian baru, data di `public/karya/template.json` |
| Bahasa | Campur | Tombol **ID \| EN**, semua teks ikut berganti |
| Tema gelap | Agak gelap | Meja lebih hangat, lampu lebih terang |

Admin lama bisa dikembalikan kapan saja dari cabang Git `backup-admin-lama` (lihat **PANDUAN-PAGES-CMS.md**, langkah 1).

## Isi folder penting

```
.pages.yml                      ← konfigurasi formulir Pages CMS (dibuat otomatis)
public/
├── index.html
├── content/
│   ├── portfolio.id.json       ← isi web Bahasa Indonesia
│   └── portfolio.en.json       ← isi web English
├── karya/template.json         ← daftar Template Design
├── assets/uploads/             ← gambar yang diunggah lewat Pages CMS
├── js/  css/                   ← kode tampilan
└── _redirects  _headers        ← pengaturan Cloudflare
scripts/
├── serve.mjs                   ← server lokal (npm start)
├── check.mjs                   ← pemeriksaan (npm run check)
└── make-pages-yml.mjs          ← membuat ulang .pages.yml
tests/templates.test.mjs        ← tes logika Template Design (npm test)
Buka-Lokal.cmd                  ← klik dua kali untuk membuka web di laptop (Windows)
```

## Membuka web di laptop

Halaman ini memuat file JSON, jadi **tidak bisa dibuka dengan klik dua kali `index.html`**. Pakai salah satu cara ini:

- **Windows:** klik dua kali **Buka-Lokal.cmd**. Browser terbuka di `http://127.0.0.1:8787`.
- **Terminal:** `npm start`, lalu buka `http://127.0.0.1:8787`.
- **VS Code:** klik kanan `public/index.html` → *Open with Live Server*.

Butuh Node.js versi 22 atau lebih baru.

## Mengubah isi web

Cara termudah lewat **Pages CMS**. Langkah setup dan cara pakainya ada di **PANDUAN-PAGES-CMS.md**.

Hal yang perlu diingat:
- Isi **Bahasa Indonesia** dan **English** ada di dua formulir terpisah. Kalau mengubah satu, ubah juga yang lain supaya kedua bahasa tetap sama isinya.
- Setiap kali disimpan, Pages CMS membuat commit ke GitHub. Cloudflare lalu memperbarui web otomatis dalam ±1 menit.

## Pemeriksaan sebelum upload

```bash
npm run check   # sintaks JS + data ID/EN + data template
npm test        # tes Template Design (gratis/premium, link ZIP, label Baru, harga)
```

Pengaturan build di Cloudflare Pages: **Build command** `npm run build` · **Build output directory** `public`.

## Catatan

- Fitur sebelumnya tetap ada: scroll video Tentang saya, panah pensil, doodles, tombol WhatsApp, tema Terang/Gelap. Catatan masing-masing ada di file `CATATAN-*.md`.
  Sejak v3, teks scroll video ada di bagian **Tentang saya → Langkah cerita** di Pages CMS (bukan lagi di `js/scroll-story.js`), dan nomor WhatsApp diisi di **Kontak → Media sosial → WhatsApp**.
- Ada beberapa file lama yang tidak dipakai halaman (misalnya `js/app.js`, `js/studio.js`, `css/main.css`). Sengaja tidak dihapus karena bukan bagian dari admin. Boleh dihapus kalau kamu yakin tidak membutuhkannya.
