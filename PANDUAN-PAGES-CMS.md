# Panduan: Upload v3 ke GitHub & Setup Pages CMS

Ikuti urutannya. Langkah 1–3 cukup dilakukan **sekali**.

---

## 1. Backup admin lama ✅ (sudah dikerjakan Joy)

Versi sebelum v3 disimpan di cabang **`backup-admin-lama`**. Untuk mengembalikan admin lama nanti, buka cabang itu di GitHub → **Code → Download ZIP**, atau gabungkan cabang itu ke `main`.

## 2. Cabang percobaan ✅ (sudah dikerjakan Joy)

Semua perubahan v3 ada di cabang **`v3-template-design`**. Web utama (`main`) belum berubah.

Cloudflare Pages otomatis membuat **link pratinjau** untuk cabang ini, misalnya `v3-template-design.<nama-proyek>.pages.dev`. Linknya ada di dashboard Cloudflare → proyek → **Deployments**.

Cek di link pratinjau itu:
- [ ] Halaman terbuka normal, di HP juga
- [ ] Tombol **ID | EN** mengganti semua teks
- [ ] Tombol **Terang | Gelap** berfungsi
- [ ] `/berbagi.html` diarahkan ke beranda, `/admin` membuka Pages CMS

Kalau sudah oke, gabungkan ke web utama lewat website GitHub: buka repo → **Pull requests** → **New pull request** → *base:* `main`, *compare:* `v3-template-design` → **Create pull request** → **Merge pull request**.

## 3. Rapikan pengaturan Cloudflare (opsional)

Admin lama memakai database D1 bernama binding `MRK_DB`. Database itu sekarang tidak dipakai lagi.
- Pengaturan build: **Build command** `npm run build`, **Build output directory** `public`.
- Binding D1 di *Settings → Functions* boleh dihapus. Databasenya sendiri boleh dihapus dari menu **D1**, atau dibiarkan saja, tidak mengganggu.

## 4. Hubungkan Pages CMS (sekali saja)

1. Buka **kristantosaputra.my.id/admin** (atau klik **Admin** di footer web) → otomatis diarahkan ke Pages CMS → **Sign in with GitHub**.
2. Izinkan Pages CMS mengakses repo **portofolio-kristanto** (pilih *Only select repositories* → pilih repo itu).
3. Pilih repo `portofolio-kristanto`, lalu cabang **main**.
4. Di menu kiri akan muncul 3 formulir:
   - **Template Design**
   - **Portofolio — Bahasa Indonesia**
   - **Portofolio — English**

Pages CMS membaca formulirnya dari file `.pages.yml` di repo. Jangan menghapus file itu.

---

## Menambah template baru

**Template Design** → **Add an entry / Tambah** → isi formulir:

| Isian | Wajib? | Keterangan |
|---|---|---|
| Judul | ✅ | |
| Thumbnail | ✅ | Screenshot template. **Nama file tanpa spasi**, misalnya `folio-scrapbook.png` |
| Keterangan singkat | ✅ | 1–2 kalimat |
| Link preview live | ✅ | Web template yang **sudah online** (harus `https://`), bukan link repo |
| Link repo GitHub | salah satu | Isi untuk **GRATIS**. Repo harus **public**. Tombol **Download ZIP** dibuat otomatis |
| Link Lynk.id + Harga | salah satu | Isi untuk **PREMIUM**. Muncul badge mahkota, harga, dan tombol **Beli**. Repo tetap private; file ZIP-nya kamu upload sendiri di Lynk.id |
| Tanggal ditambahkan | otomatis | Terisi tanggal hari ini. Label **Baru** tampil 14 hari sejak tanggal ini |
| Judul & keterangan English | opsional | Dipakai saat pengunjung memilih **EN**. Kalau kosong, versi Indonesia yang tampil |
| Video loop (MP4) | opsional | Diputar tanpa suara & berulang di kartu, menggantikan thumbnail. Thumbnail tetap wajib, dipakai sebagai gambar awal |

Lalu klik **Save**. Web diperbarui dalam ±1 menit.

**Aturan otomatis:**
- Ada link Lynk.id → **Premium** (walau link repo juga terisi).
- Hanya ada link repo → **Gratis**.
- Keduanya kosong → template tetap tampil, tapi cuma bisa dipratinjau.
- Filter **Semua / Gratis / Premium** dan jumlahnya dibuat otomatis. Filter yang isinya kosong tidak ditampilkan.
- Kalau belum ada template sama sekali, bagian Template dan menunya disembunyikan.
- Tombol **Download ZIP** mengunduh cabang **main**. Kalau repo templatenya memakai cabang lain (misalnya `master`), ganti nama cabangnya jadi `main`.

**Tentang video loop:**
- Video baru diputar saat kartunya terlihat di layar, dan berhenti saat di-scroll menjauh. Pengunjung yang memakai mode hemat data atau mematikan animasi hanya melihat thumbnail.
- **Kompres otomatis:** setelah kamu Save, GitHub Actions memotong video jadi maksimal 10 detik, membuang suara, dan mengompres sampai ≤5 MB (format `.mov`/`.webm` diubah ke `.mp4`). Prosesnya ±2 menit. Lihat progresnya di repo → tab **Actions** → *Kompres video template*.
- Karena itu web diperbarui dua kali: sekali setelah kamu Save, sekali lagi setelah video dikompres. Kalau videonya sangat besar (lebih dari 25 MB), pembaruan pertama bisa gagal di Cloudflare. Itu normal, pembaruan kedua dengan video yang sudah kecil akan berhasil.
- Video harus diupload lewat formulir (bukan link dari situs lain), karena web hanya memutar video dari foldernya sendiri.

**Tentang pratinjau:** sebagian situs menolak ditampilkan di dalam bingkai (iframe), dan pratinjaunya jadi kosong. Untuk kasus itu sudah ada tombol **Buka di tab baru**. Template yang di-hosting di Cloudflare Pages, GitHub Pages, atau Netlify biasanya bisa tampil normal.

## Mengubah isi portofolio

Buka **Portofolio — Bahasa Indonesia** (atau **English**) → buka bagian yang mau diubah → **Save**.

- Kedua bahasa disimpan terpisah. Kalau menambah proyek di versi Indonesia, tambahkan juga di versi English.
- Isian yang labelnya ada tulisan **"(jangan diubah)"** atau **"(kode)"** dipakai oleh tampilan. Biarkan seperti apa adanya.
- **Nomor WhatsApp:** Kontak → Media sosial → WhatsApp, isi misalnya `081234567890`. Tombol WhatsApp melayang langsung muncul.
- **Traktir Kopi:** bagian *Traktir Kopi* → isi Tautan (https://) → centang *Tampilkan*.

## Kalau menambah bagian baru di file data

Formulir dibuat dari struktur `portfolio.id.json`. Kalau kamu (atau Joy) menambah kunci baru di file itu, jalankan:

```bash
node scripts/make-pages-yml.mjs
```

lalu commit `.pages.yml` yang baru.

## Tombol "Unduh" di kartu proyek (Google Drive)

Kartu proyek bisa punya tombol merah **Unduh**. Kalau diklik, folder atau file Google Drive terbuka di tab baru.

Cara mengisinya di Pages CMS: buka **Portofolio**, lalu **Karya / proyek**, lalu **Daftar proyek**, dan pilih proyeknya.
- **Link unduhan (Google Drive)**: tempel link folder atau file Drive.
- **Teks tombol unduh**: teks tombol di jendela detail, misalnya `Unduh Lab Maya (Windows & Android)`.
- Kosongkan keduanya kalau proyek itu tidak punya unduhan, maka tombolnya hilang.
- Untuk versi Inggris, isi juga di file EN dengan teks Inggris.

**Tombol unduh per file** (untuk unduhan langsung, misalnya Windows dan Android): tambah item, lalu isi *Teks pendek di kartu* (`Windows`), *Teks* tombol di jendela detail (`Unduh untuk Windows`), dan *Tautan*. Untuk file Drive, pakai bentuk `https://drive.google.com/uc?export=download&id=ID_FILE` supaya langsung terunduh. ID_FILE adalah bagian di antara `/d/` dan `/view` pada link Drive. File di atas sekitar 100 MB tetap menampilkan peringatan dari Google dulu.

Teks tombol kecil di kartu diatur di **Karya / proyek → Teks tombol unduh kecil di kartu** (`Unduh` / `Download`).

Penting: izin berbagi folder di Drive harus **"Siapa saja yang memiliki link"**. Kalau tidak, pengunjung akan diminta login atau meminta akses.
