/* =====================================================================
   BAHASA — tombol ID | EN
   1) Isi portofolio diambil dari content/portfolio.id.json atau .en.json
      (dimuat oleh js/bootstrap.js sesuai window.FOLIO_LANG).
   2) Teks kecil yang tertanam di kode (label formulir, tombol, aria-label)
      diterjemahkan lewat kamus di bawah, supaya tidak ada bahasa campur.
   Kunjungan pertama: mengikuti bahasa browser (Indonesia → ID, lainnya → EN).
   Pilihan tersimpan di browser pengunjung.
   ===================================================================== */
(function (W, D) {
  var KEY = 'dd-lang';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var saved = store.get(KEY);
  var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || 'id').toLowerCase();
  var lang = saved === 'en' || saved === 'id' ? saved : (nav.indexOf('id') === 0 || nav.indexOf('ms') === 0 ? 'id' : 'en');
  W.FOLIO_LANG = lang;
  D.documentElement.lang = lang;

  /* ---------- KAMUS teks yang tertanam di kode ---------- */
  var DICT = {
    en: {
      exact: {
        'Menyiapkan catatan': 'Preparing notes', 'Lihat': 'View', 'Semua': 'All', 'Template': 'Templates',
        'Lihat detail →': 'View details →', 'Email saya': 'Email me', 'Temukan saya di:': 'Find me on:',
        'Nama kamu': 'Your name', 'Keperluan': 'Purpose', 'Pesan': 'Message', 'Siapkan pesan': 'Prepare message',
        'Nama dan pesan diisi dulu ya....': 'Please fill in your name and message first.',
        'Buka email': 'Open email', 'Salin pesan': 'Copy message', 'Tersalin ✓': 'Copied ✓',
        'Gagal, salin manual': 'Failed, please copy it manually', 'Salin manual ya': 'Please copy it manually',
        'Masalah': 'Problem', 'Solusi': 'Solution', 'Untuk siapa': 'Who it is for', 'Teknologi': 'Technology',
        'AI di produk': 'AI in the product', 'Catatan': 'Notes', 'Buka proyek': 'Open project',
        'gulir ↓': 'scroll ↓', 'Terang': 'Light', 'Gelap': 'Dark',
        'Ceritakan kebutuhanmu....': 'Tell me what you need…', 'Ke beranda': 'Go to home',
        'Navigasi utama': 'Main navigation', 'Saring proyek': 'Filter projects', 'Kembali ke atas': 'Back to top',
        'Gambar berikutnya': 'Next image', 'Gambar sebelumnya': 'Previous image',
        'Jeda slideshow': 'Pause slideshow', 'Putar slideshow': 'Play slideshow',
        'Tema gelap': 'Dark theme', 'Ganti ke tema Gelap': 'Switch to dark theme', 'Ganti ke tema Terang': 'Switch to light theme',
        'Chat WhatsApp dengan Kristanto': 'Chat with Kristanto on WhatsApp', 'Tentang saya': 'About me', 'Pilih bahasa': 'Choose language'
      },
      rules: [
        [/^Lihat detail (.+)$/, 'View details: $1'],
        [/^Gambar (.+)$/, 'Images: $1'],
        [/^Video (.+) berputar, jaket berganti menjadi seragam ASN$/, 'Video of $1 turning around as his jacket changes into an ASN (civil servant) uniform'],
        [/^Pesan sudah disiapkan\. Buka aplikasi email, atau salin lalu kirim ke (.+)\.$/, 'Your message is ready. Open your email app, or copy it and send it to $1.']
      ]
    },
    id: {
      exact: { 'Home': 'Beranda', 'About': 'Tentang', 'Work': 'Karya', 'Expertise': 'Keahlian', 'Process': 'Proses', 'Contact': 'Kontak' },
      rules: []
    }
  };

  var dict = DICT[lang];
  function tr(s) {
    var t = s.trim();
    if (!t) return s;
    var out = dict.exact[t];
    if (out == null) for (var i = 0; i < dict.rules.length; i++) if (dict.rules[i][0].test(t)) { out = t.replace(dict.rules[i][0], dict.rules[i][1]); break; }
    if (out == null || out === t) return s;
    return s.replace(t, out);                                   // spasi di depan/belakang tetap
  }
  var ATTRS = ['aria-label', 'placeholder', 'title', 'alt'];
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/;
  function translate(root) {
    if (!root || root.nodeType === 3) { if (root && root.parentNode && !SKIP.test(root.parentNode.nodeName)) { var v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; } return; }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { if (SKIP.test(n.parentNode.nodeName)) continue; var t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll('[aria-label],[placeholder],[title],[alt]')));
    els.forEach(function (el) { ATTRS.forEach(function (a) { var v = el.getAttribute && el.getAttribute(a); if (v) { var t = tr(v); if (t !== v) el.setAttribute(a, t); } }); });
  }

  /* ---------- tombol ID | EN di menu atas ---------- */
  function langButton() {
    var wrap = D.querySelector('#nav .wrap');
    if (!wrap || D.getElementById('dd-lang')) return;
    var g = D.createElement('div');
    g.id = 'dd-lang'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', lang === 'en' ? 'Choose language' : 'Pilih bahasa');
    g.innerHTML = '<button type="button" data-l="id" lang="id" aria-pressed="' + (lang === 'id') + '">ID</button><button type="button" data-l="en" lang="en" aria-pressed="' + (lang === 'en') + '">EN</button>';
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]'); if (!b || b.dataset.l === lang) return;
      store.set(KEY, b.dataset.l);
      try { sessionStorage.setItem('dd-lang-y', String(W.scrollY)); } catch (er) {}
      location.reload();
    });
    var anchor = D.getElementById('dd-lamp') || wrap.querySelector('.menu-btn');
    wrap.insertBefore(g, anchor || null);
  }

  // kembali ke posisi scroll semula setelah ganti bahasa
  function restoreScroll() {
    var y; try { y = sessionStorage.getItem('dd-lang-y'); sessionStorage.removeItem('dd-lang-y'); } catch (e) {}
    if (y == null || !D.getElementById('app').children.length) return;
    setTimeout(function () { if (W.__lenis) W.__lenis.scrollTo(+y, { immediate: true }); else W.scrollTo(0, +y); }, 400);
  }

  var pending = [], q = false;
  var mo = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      if (m.type === 'attributes') pending.push(m.target);
      else m.addedNodes.forEach(function (n) { pending.push(n); });
    });
    if (!q) { q = true; (D.hidden ? setTimeout : W.requestAnimationFrame)(function () { q = false; var list = pending; pending = []; mo.disconnect(); list.forEach(translate); langButton(); observe(); }); }
  });
  function observe() { mo.observe(D.body, { childList: true, subtree: true, characterData: false, attributes: true, attributeFilter: ATTRS }); }
  var restored = false;
  function start() {
    translate(D.body); langButton(); observe();
    var app = D.getElementById('app');
    var wait = setInterval(function () { if (app && app.children.length && !restored) { restored = true; clearInterval(wait); restoreScroll(); } }, 100);
    setTimeout(function () { clearInterval(wait); }, 8000);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})(window, document);
