// Membuat ulang .pages.yml dari struktur content/portfolio.id.json.
// Jalankan kalau kamu menambah bagian baru di file data: node scripts/make-pages-yml.mjs
import {readFile, writeFile} from 'node:fs/promises';

const site = JSON.parse(await readFile('public/content/portfolio.id.json', 'utf8'));

// label formulir dalam bahasa Indonesia
const L = {
  meta: 'Judul & deskripsi Google', title: 'Judul', description: 'Deskripsi', brand: 'Nama & identitas', first: 'Nama depan', last: 'Nama belakang',
  degree: 'Gelar', tag: 'Label kecil di bawah nama', role: 'Peran', cta: 'Teks tombol hubungi', hero: 'Bagian pembuka', annos: 'Catatan di sekitar judul',
  text: 'Teks', nameSub: 'Teks di bawah nama', todoTitle: 'Judul to-do', todo: 'Daftar to-do', done: 'Sudah dicentang', quote: 'Kutipan', quoteBy: 'Sumber kutipan',
  openTitle: 'Judul catatan kolaborasi', openSub: 'Isi catatan kolaborasi', badge: 'Teks lencana berputar', scroll: 'Teks tombol gulir', ticker: 'Pita berjalan',
  words: 'Kata besar', phrases: 'Kalimat kecil', speed: 'Kecepatan', about: 'Tentang saya (scroll video)', label: 'Label kecil', hello: 'Sapaan', prefix: 'Awalan',
  tags: 'Tag', tools: 'Alat', stats: 'Angka', value: 'Angka', story: 'Langkah cerita scroll video', layout: 'Jenis tata letak (jangan diubah)', code: 'Label gaya kode',
  kicker: 'Teks kecil di atas', big: 'Teks besar', note: 'Catatan', lines: 'Baris', items: 'Daftar', k: 'Judul', v: 'Keterangan', foot: 'Catatan bawah',
  href: 'Tautan', work: 'Karya / proyek', titleHl: 'Judul (bagian distabilo)', intro: 'Pengantar', filters: 'Filter', key: 'Kode filter (jangan diubah)',
  projects: 'Daftar proyek', sub: 'Subjudul', cats: 'Kategori (kode filter)', thumb: 'Ilustrasi bawaan (kode)', image: 'Gambar utama', deco: 'Hiasan (tape/pin)',
  statusType: 'Status', status: 'Teks status', platform: 'Platform', problem: 'Masalah', solution: 'Solusi', users: 'Untuk siapa', stack: 'Teknologi',
  ai: 'AI di produk', link: 'Tautan / teks tombol', downloadLabel: 'Teks tombol unduh (contoh: Unduh Lab Maya)', dl: 'Teks tombol unduh kecil di kartu', downloads: 'Tombol unduh per file (Windows, Android, dll.)', short: 'Teks pendek di kartu (contoh: Windows)', images: 'Galeri gambar', src: 'Gambar', alt: 'Keterangan gambar', moreLabel: 'Teks tombol Instagram',
  moreLink: 'Tautan Instagram', initial: 'Jumlah kartu yang tampil awal', moreAll: 'Teks tombol tampilkan semua', expertise: 'Keahlian', cards: 'Kartu',
  icon: 'Ikon (kode)', desc: 'Deskripsi', go: 'Tujuan tombol (kode)', groups: 'Kelompok', process: 'Cara kerja', steps: 'Langkah', workedGroups: 'Daftar klien & komunitas',
  contact: 'Kontak', lead: 'Pengantar', email: 'Email', socials: 'Media sosial', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube',
  whatsapp: 'WhatsApp (nomor, contoh 0812...)', facebook: 'Facebook', linkedin: 'LinkedIn', website: 'Website', formTitle: 'Judul formulir', purposes: 'Pilihan keperluan',
  footer: 'Footer', copy: 'Teks hak cipta', base: 'Slogan bawah', support: 'Traktir Kopi', enabled: 'Tampilkan', mode: 'Mode (biarkan "link")',
  message: 'Pesan', buttonLabel: 'Teks tombol', url: 'Tautan (https://)', templates: 'Teks bagian Template', all: 'Teks "Semua"', free: 'Teks "Gratis"',
  premium: 'Teks "Premium"', isNew: 'Teks "Baru"', preview: 'Teks "Preview"', download: 'Link unduhan (Google Drive) / teks "Download ZIP"', buy: 'Teks "Beli"', previewOnly: 'Teks "Hanya pratinjau"',
  open: 'Teks "Buka di tab baru"', close: 'Teks "Tutup"', laptop: 'Teks "Laptop"', phone: 'Teks "HP"', loading: 'Teks memuat', blocked: 'Teks bila pratinjau ditolak'
};
const IMAGE_KEYS = new Set(['image', 'src']);
const lab = k => L[k] || k;
const isLong = s => s.length > 70 || s.includes('\n');

function field(name, value, sample) {
  const f = {name, label: lab(name)};
  if (Array.isArray(value)) {
    const items = sample || value;
    const first = items.find(x => x != null);
    if (first && typeof first === 'object' && !Array.isArray(first)) {
      // gabungkan semua kunci dari semua item supaya tidak ada yang tertinggal
      const merged = {};
      for (const it of items) for (const [k, v] of Object.entries(it || {})) if (!(k in merged) || (merged[k] === '' && v !== '')) merged[k] = v;
      return {...f, type: 'object', list: true, fields: Object.entries(merged).map(([k, v]) => field(k, v, Array.isArray(v) ? items.flatMap(it => (it && it[k]) || []) : undefined))};
    }
    if (typeof first === 'boolean') return {...f, type: 'boolean', list: true};
    return {...f, type: items.some(x => typeof x === 'string' && isLong(x)) ? 'text' : 'string', list: true};
  }
  if (value && typeof value === 'object') return {...f, type: 'object', fields: Object.entries(value).map(([k, v]) => field(k, v))};
  if (typeof value === 'boolean') return {...f, type: 'boolean'};
  if (typeof value === 'number') return {...f, type: 'number'};
  if (IMAGE_KEYS.has(name)) return {...f, type: 'image'};
  if (name === 'statusType') return {...f, type: 'select', options: {values: ['live', 'proto', 'dev', 'concept']}};
  return {...f, type: isLong(String(value)) ? 'text' : 'string'};
}

// "story" punya bentuk berbeda per langkah → gabungan semua kunci (yang tidak dipakai biarkan kosong)
const portfolioFields = Object.entries(site).map(([k, v]) => field(k, v));

const templateFields = [
  {name: 'title', label: 'Judul', type: 'string', required: true},
  {name: 'thumbnail', label: 'Thumbnail (screenshot, nama file tanpa spasi)', type: 'image', required: true},
  {name: 'description', label: 'Keterangan singkat', type: 'text', required: true},
  {name: 'video', label: 'Video loop (opsional, MP4) — diputar tanpa suara di kartu menggantikan thumbnail', type: 'file', description: 'Upload video pendek. Kalau lebih dari 10 detik atau lebih dari 5 MB, GitHub otomatis memotong & mengompresnya dalam ±2 menit. Thumbnail tetap wajib (dipakai sebagai gambar awal).'},
  {name: 'preview', label: 'Link preview live (web yang sudah online, BUKAN link repo)', type: 'string', required: true, pattern: '^https://.+'},
  {name: 'repo', label: 'GRATIS → link repo GitHub publik (contoh https://github.com/USER/REPO)', type: 'string', description: 'Isi ini untuk template gratis. Tombol "Download ZIP" dibuat otomatis dari cabang main. Kosongkan kalau template premium.'},
  {name: 'lynk', label: 'PREMIUM → link Lynk.id', type: 'string', description: 'Isi ini (beserta harga) untuk template premium. Kalau terisi, template otomatis jadi Premium walau link repo juga terisi.'},
  {name: 'price', label: 'Harga (khusus premium, contoh 49000)', type: 'string'},
  {name: 'added', label: 'Tanggal ditambahkan (label "Baru" tampil 14 hari)', type: 'date', options: {format: 'yyyy-MM-dd'}},
  {name: 'title_en', label: 'Judul versi English (opsional)', type: 'string'},
  {name: 'description_en', label: 'Keterangan versi English (opsional)', type: 'text'}
];

const config = {
  media: {input: 'public/assets/uploads', output: '/assets/uploads'},
  content: [
    {name: 'template', label: 'Template Design', type: 'file', path: 'public/karya/template.json', list: true, fields: templateFields},
    {name: 'portofolio_id', label: 'Portofolio — Bahasa Indonesia', type: 'file', path: 'public/content/portfolio.id.json', fields: portfolioFields},
    {name: 'portofolio_en', label: 'Portofolio — English', type: 'file', path: 'public/content/portfolio.en.json', fields: portfolioFields}
  ]
};

// penulis YAML kecil (tanpa library tambahan)
const q = s => (typeof s === 'string' ? JSON.stringify(s) : String(s));
function yaml(v, ind = 0) {
  const pad = ' '.repeat(ind);
  if (Array.isArray(v)) {
    if (v.every(x => typeof x !== 'object')) return ' [' + v.map(q).join(', ') + ']';
    return '\n' + v.map(x => pad + '- ' + yaml(x, ind + 2).trimStart()).join('\n');
  }
  if (v && typeof v === 'object') return '\n' + Object.entries(v).map(([k, x]) => pad + k + ':' + (x && typeof x === 'object' ? yaml(x, ind + 2) : ' ' + q(x))).join('\n');
  return ' ' + q(v);
}
const out = '# Konfigurasi Pages CMS (https://app.pagescms.org).\n# Dibuat otomatis oleh scripts/make-pages-yml.mjs. Edit skrip itu lalu jalankan ulang, jangan edit file ini langsung.\n' + yaml(config).trimStart() + '\n';
await writeFile('.pages.yml', out);
console.log('.pages.yml dibuat:', portfolioFields.length, 'bagian portofolio +', templateFields.length, 'isian template.');
