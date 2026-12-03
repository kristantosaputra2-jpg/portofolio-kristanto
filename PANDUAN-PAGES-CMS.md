# Panduan: Upload v3 ke GitHub & Setup Pages CMS

Ikuti urutannya. Langkah 1–3 cukup dilakukan **sekali**.

---

## 1. Simpan backup admin lama (sekali saja)

Sebelum menimpa isi repo, tandai versi lama supaya bisa dikembalikan kapan saja.

**Lewat GitHub Desktop / terminal** di folder repo `portofolio-kristanto`:

```bash
git pull
git tag backup-admin-lama
git push origin backup-admin-lama
```

**Lewat website GitHub** (kalau tidak pakai terminal): buka repo → **Releases** → **Draft a new release** → di kotak *Choose a tag* ketik `backup-admin-lama` → **Create new tag** → **Publish release**.

> Untuk mengembalikan admin lama nanti: unduh ZIP dari release/tag `backup-admin-lama`.

## 2. Upload v3 ke cabang percobaan dulu (bukan langsung ke web utama)

```bash
git checkout -b v3-template-design
# hapus semua isi lama KECUALI folder .git, lalu salin seluruh isi zip v3 ke folder repo
git add -A
git commit -m "v3: Template Design, Pages CMS, bahasa ID/EN, hapus admin lama"
git push -u origin v3-template-design
```

Cloudflare Pages otomatis membuat **link pratinjau** untuk cabang ini, misalnya `v3-template-design.<nama-proyek>.pages.dev`. Linknya ada di dashboard Cloudflare → proyek → **Deployments**.

Cek di link pratinjau itu:
- [ ] Halaman terbuka normal, di HP juga
- [ ] Tombol **ID | EN** mengganti semua teks
- [ ] Tombol **Terang | Gelap** berfungsi
- [ ] `/admin` dan `/berbagi.html` diarahkan ke beranda

Kalau sudah oke, gabungkan ke web utama:

```bash
git checkout main
git merge v3-template-design
git push
```

(Atau lewat website GitHub: buat **Pull request** dari `v3-template-design` ke `main`, lalu **Merge**.)

## 3. Rapikan pengaturan Cloudflare (opsional)

Admin lama memakai database D1 bernama binding `MRK_DB`. Database itu sekarang tidak dipakai lagi.
- Pengaturan build: **Build command** `npm run build`, **Build output directory** `public`.
- Binding D1 di *Settings → Functions* boleh dihapus. Databasenya sendiri boleh dihapus dari menu **D1**, atau dibiarkan saja, tidak mengganggu.

## 4. Hubungkan Pages CMS (sekali saja)

1. Buka **https://app.pagescms.org** → **Sign in with GitHub**.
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

Lalu klik **Save**. Web diperbarui dalam ±1 menit.

**Aturan otomatis:**
- Ada link Lynk.id → **Premium** (walau link repo juga terisi).
- Hanya ada link repo → **Gratis**.
- Keduanya kosong → template tetap tampil, tapi cuma bisa dipratinjau.
- Filter **Semua / Gratis / Premium** dan jumlahnya dibuat otomatis. Filter yang isinya kosong tidak ditampilkan.
- Kalau belum ada template sama sekali, bagian Template dan menunya disembunyikan.
- Tombol **Download ZIP** mengunduh cabang **main**. Kalau repo templatenya memakai cabang lain (misalnya `master`), ganti nama cabangnya jadi `main`.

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
