# Tombol WhatsApp Melayang & Tema Terang/Gelap

Ditambahkan lewat **2 file baru** (`public/js/wa-night.js` dan `public/css/wa-night.css`), plus 2 baris di `index.html` untuk memuatnya. Kode lain tidak diubah.

## 1. Tombol WhatsApp melayang

Tombolnya berbentuk sticky note kuning kecil dengan selotip biru di pojok kanan bawah, bertuliskan "Chat WhatsApp". Ikonnya sesekali melambai.

- Tombol muncul setelah pengunjung melewati bagian pembuka.
- Tombol disembunyikan saat bagian Kontak terlihat (di sana sudah ada tombol kontak) dan saat detail karya sedang dibuka.
- Saat diklik, WhatsApp terbuka dengan pesan awal: *"Halo Pak Kristanto, saya melihat portofolio Bapak dan ingin bertanya tentang ..."*

### ⚠️ Isi nomor WhatsApp dulu

Saat ini nomor WhatsApp di data web **masih kosong**, jadi tombolnya belum tampil. Pilih salah satu cara:

1. **Lewat dashboard admin (disarankan):** buka Kontak, lalu isi kolom WhatsApp, misalnya `081234567890`.
2. **Lewat kode:** buka `public/js/wa-night.js`, lalu isi `var WA_CADANGAN = '081234567890';`

Nomor yang diawali `0` otomatis diubah ke format `62`.

Pesan awalnya bisa diganti di baris `var PESAN = '...'`.

## 2. Dua tema: Terang & Gelap

Ada tombol geser **☀ Terang | ☾ Gelap** di menu atas. Di HP hanya ikonnya yang tampil, di sebelah tombol Menu.

- **Terang:** tampilan asli web.
- **Gelap:** latar meja cokelat tua yang hangat, teks di atasnya terang. Benda-benda kertas (kartu karya, sticky note, formulir, catatan di bagian pembuka) tetap terang dengan tulisan gelap. Ada cahaya lampu tipis yang mengikuti kursor di laptop, atau mengayun pelan di HP.
- **Kunjungan pertama** mengikuti pengaturan HP atau laptop pengunjung. Kalau perangkatnya pakai mode gelap, web langsung tampil gelap.
- **Pilihan tersimpan.** Kalau web dibuka lagi, temanya sama seperti terakhir kali dipilih.

### Keterbacaan di tema gelap

Kontras semua tulisan sudah diukur otomatis di laptop dan HP. Tulisan yang tadinya hilang sudah diperbaiki:

- Label kuning "Dari meja kerja, untuk dipakai bersama" di bagian Berbagi
- Tombol "Gulir untuk jelajah" di bagian pembuka
- Angka di lingkaran kuning Cara kerja, pita kuning, dan judul yang distabilo
- Nama-nama klien yang terlalu redup
- Warna merah dibuat sedikit lebih cerah, misalnya tanda "?" di Kontak

Nama raksasa di footer sengaja dibiarkan samar, karena di tema terang pun begitu.

## Yang bisa diatur

| Mau apa | Ubah di mana |
|---|---|
| Warna meja tema gelap | `css/wa-night.css`, `--bg:#2c2721` |
| Cahaya lampu lebih terang atau gelap | `#dd-glow`, angka `.16` (terang) dan `.14` (gelap di pinggir) |
| Posisi tombol WhatsApp | `#dd-wa { right:18px; bottom:20px }` |

Sudah dicek di laptop (1440px) dan HP (390px), di tema terang dan gelap, dan saat dibuka dengan klik dua kali. `npm run check` dan `npm test` lulus.

## Update v3

Admin lama sudah dihapus. Sejak v3:
- Teks scroll video ada di Pages CMS → **Portofolio → Tentang saya → Langkah cerita** (file `public/content/portfolio.<bahasa>.json`), bukan lagi di `js/scroll-story.js`.
- Nomor WhatsApp diisi di Pages CMS → **Kontak → Media sosial → WhatsApp**.
- Tema gelap dibuat lebih terang: latar `#302a23`, lampu lebih lebar dan hangat.

Lihat README.md dan PANDUAN-PAGES-CMS.md.
