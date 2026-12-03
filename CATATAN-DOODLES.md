# 8 Sentuhan "Buku Catatan yang Hidup"

Semua efek ada di **2 file baru**. Kode lain tidak diubah, kecuali 2 baris tambahan di `index.html` untuk memuat file-file ini.

- `public/js/doodles.js`
- `public/css/doodles.css`

## Daftar efek

| # | Efek | Di mana | Layar |
|---|---|---|---|
| 1 | **Coretan pensil merah** (lingkaran, garis bawah, garis bawah dobel) muncul satu per satu | Daftar "Sekolah, instansi & klien" dan "Program, pelatihan & komunitas" | Semua |
| 2 | **Stabilo menyapu** dengan bentuk spidol yang pinggirnya tidak rata | Semua judul yang ada highlight kuning (kecuali bagian Tentang saya) | Semua |
| 3 | **Sobekan kertas + selotip** (kuning, biru, pink bergantian) | Sebelum bagian Work, Expertise, Stack, Cara kerja, dan Kontak | Semua |
| 4 | **Sticky note bergoyang** seperti kertas yang digantung, mengikuti cepatnya scroll | Kartu warna-warni (Stack) dan kartu Expertise | Semua |
| 5 | **Kartu karya bertumpuk** seperti polaroid. Kartu berikutnya menutupi kartu sebelumnya, dan kartu di bawahnya mengecil sedikit | Bagian Work | HP saja |
| 6 | **Angka berputar naik** (2000 → 2025, 0 → 25+, 0 → 5) | Langkah terakhir Tentang saya | Semua |
| 7 | **Jejak coretan pensil** mengikuti kursor, plus coretan kecil saat klik | Seluruh halaman | Laptop saja |
| 8 | **Pesawat kertas terbang** dari tombol "Siapkan pesan" | Formulir Kontak, hanya kalau pesan berhasil disiapkan | Semua |

Pengunjung yang mematikan animasi di perangkatnya melihat versi diam: coretan langsung utuh, kartu tidak bergoyang atau bertumpuk, dan tanpa jejak kursor maupun pesawat.

## Yang bisa diatur

| Mau apa | Ubah di mana |
|---|---|
| Semua nama klien dicoret (bukan selang-seling) | `doodles.js`, hapus baris `if (i % 2) return;` |
| Goyangan sticky note lebih kuat atau lemah | `doodles.js`, angka `2.2` di `sway.target = clamp(-v * 2.2, -5, 5)`. Angka 5 = derajat maksimal |
| Sobekan kertas di bagian lain | `doodles.js`, daftar `['#work', '#expertise', '#stack', '#process', '#contact']` |
| Jejak pensil lebih panjang | `doodles.js`, `LIFE = 380` (milidetik) |
| Matikan tumpukan kartu di HP | `doodles.css`, hapus blok "5. Kartu karya bertumpuk" |
| Matikan satu efek | Hapus pemanggilannya di fungsi `setup()` di `doodles.js` |

## Catatan

- Efek dipasang otomatis setelah halaman selesai dirender, termasuk saat dirender ulang setelah login admin atau saat tombol "Tampilkan semua" diklik.
- Pesawat kertas sengaja hanya terbang kalau pesan memang sudah siap. Kalau nama atau pesan masih kosong, pesawatnya tidak muncul.
- Sudah dicek di HP (390px) dan laptop (1440px), dan saat dibuka dengan klik dua kali. `npm run check` dan `npm test` lulus.
