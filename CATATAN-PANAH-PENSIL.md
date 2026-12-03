# Panah Pensil di Bagian "Cara kerja"

Antara langkah 01 sampai 06 sekarang ada anak panah merah gaya coretan pensil yang tergambar mengikuti scroll. Panah sampai di angka berikutnya tepat saat lingkaran angka itu menyala kuning.

## Bentuknya di tiap layar

| Layar | Bentuk panah |
|---|---|
| **HP** (1 kolom) | Melengkung ke kanan, melintasi teks lewat ruang kosong, lalu masuk ke angka berikutnya dari sisi kanan |
| **Tablet** (2–3 kolom) | Melompat di atas angka kalau masih satu baris, dan menyeberang turun kalau pindah baris |
| **Laptop** (1 baris) | Melompat (bounce) di atas angka. Benang merah dipindah ke bawah angka |

Garisnya ada **di belakang teks**, jadi tulisan tetap terbaca. Efek pensil dibuat dari dua garis yang sedikit meleset ditambah filter yang bikin pinggirnya kasar.

Pengunjung yang mematikan animasi langsung melihat semua panah dalam keadaan utuh.

## File

Hanya file baru, kode lain tidak diubah:

- `public/js/process-arrows.js` **(baru)**: menggambar dan menggerakkan panah.
- `public/css/process-arrows.css` **(baru)**: gaya garis pensil, plus posisi benang merah di laptop.
- `public/index.html`: hanya ditambah 2 baris untuk memuat kedua file di atas.

`js/main.js` tidak disentuh. Panah dipasang otomatis setelah halaman dirender, termasuk saat halaman dirender ulang setelah login admin.

## Yang bisa diatur

| Mau apa | Ubah di mana |
|---|---|
| Lengkung di HP lebih ke kanan atau ke kiri | `js/process-arrows.js`, baris `width * (0.86 + ...)` |
| Lompatan di laptop lebih tinggi | `Math.min(Math.abs(dx) * 0.22, 44)`. Angka 44 = tinggi maksimal dalam piksel |
| Garis lebih tebal atau tipis | `css/process-arrows.css`, `.pa-line { stroke-width }` |
| Efek pensil lebih kasar | `scale: '2.2'` di filter (`process-arrows.js`). Makin besar makin bergetar |
| Benang merah laptop kembali ke posisi lama | Hapus blok `@media (min-width:1101px)` di `css/process-arrows.css` |

## Cara mencoba

Jalankan web seperti biasa, scroll ke bagian **Cara kerja**, lalu scroll pelan-pelan maju dan mundur. Untuk melihat versi HP di laptop, tekan F12, lalu klik ikon HP (Toggle device toolbar).

Sudah dicek di HP (390px), tablet (820px), laptop (1440px), mode tanpa animasi, dan saat dibuka dengan klik dua kali. `npm run check` dan `npm test` lulus.
