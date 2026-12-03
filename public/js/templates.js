/* =====================================================================
   TEMPLATE DESIGN — galeri template web (data: karya/template.json)
   - Kartu: thumbnail, judul, keterangan, badge Gratis/Premium, label Baru
   - Preview: popup berisi web template LIVE (iframe dimuat saat diklik)
   - Gratis  = ada link repo GitHub  → tombol "Download ZIP"
   - Premium = ada link Lynk.id      → badge mahkota, harga, tombol "Beli"
   - Label "Baru" otomatis selama 14 hari sejak tanggal ditambahkan
   - Video loop (opsional): diputar tanpa suara di kartu, hanya saat terlihat
   Teks tombol & judul bagian diambil dari content/portfolio.<bahasa>.json → "templates".
   ===================================================================== */
(function (W, D) {
  var NEW_DAYS = 14;
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var https = function (u) { u = String(u || '').trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : ''; };
  var vid = function (u) { u = String(u || '').trim(); return /^\/?assets\/[\w./-]+\.(mp4|webm|m4v)$/i.test(u) ? u.replace(/^(?!\/)/, '/') : ''; };
  var img = function (u) { u = String(u || '').trim(); return https(u) || (/^\/?assets\/[\w./-]+$/i.test(u) ? u.replace(/^(?!\/)/, '/') : ''); };

  /* ---------- logika (juga dipakai tes) ---------- */
  // github.com/USER/REPO (boleh diakhiri .git atau /tree/...) → link ZIP cabang main
  function zipUrl(repo) {
    var m = String(repo || '').trim().match(/^https?:\/\/(?:www\.)?github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[\/?#].*)?$/i);
    return m ? 'https://github.com/' + m[1] + '/' + m[2] + '/archive/refs/heads/main.zip' : '';
  }
  // Premium kalau ada link Lynk.id; Gratis kalau ada link repo; selain itu hanya bisa dipratinjau
  function tier(t) { return https(t.lynk) ? 'premium' : (zipUrl(t.repo) ? 'free' : 'preview'); }
  function isNew(added, now) {
    var d = new Date(String(added || '') + (String(added || '').length === 10 ? 'T00:00:00' : ''));
    if (isNaN(d)) return false;
    var days = ((now || new Date()) - d) / 864e5;
    return days >= 0 && days < NEW_DAYS;
  }
  function formatPrice(p, lang) {
    if (p === '' || p == null) return '';
    var n = Number(String(p).replace(/[^\d]/g, ''));
    if (/^\s*(rp\.?\s*)?[\d.,\s]+$/i.test(String(p)) && n) return 'Rp' + (lang === 'en' ? n.toLocaleString('en-US') : n.toLocaleString('id-ID'));
    return String(p);
  }
  W.FolioTemplates = { zipUrl: zipUrl, tier: tier, isNew: isNew, formatPrice: formatPrice };

  /* ---------- tampilan ---------- */
  var CROWN = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18l-1.6-10-4.6 4.2L12 5.5 9.2 12.2 4.6 8z"/></svg>';
  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
  var CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 8H6.3"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>';

  function lang() { return W.FOLIO_LANG === 'en' ? 'en' : 'id'; }
  function ui() {
    var d = { label: 'Template siap pakai', title: 'Template', titleHl: 'Design', intro: '', all: 'Semua', free: 'Gratis', premium: 'Premium', isNew: 'Baru', preview: 'Preview', download: 'Download ZIP', buy: 'Beli', previewOnly: 'Hanya pratinjau', open: 'Buka di tab baru', close: 'Tutup', laptop: 'Laptop', phone: 'HP', loading: 'Memuat pratinjau...', blocked: 'Kalau pratinjau kosong, situs template menolak ditampilkan di dalam bingkai. Buka di tab baru.' };
    var s = (W.SITE && W.SITE.templates) || {};
    for (var k in s) if (s[k] !== '' && s[k] != null) d[k] = s[k];
    return d;
  }
  // judul & keterangan: pakai versi English bila tersedia saat bahasa EN
  function txt(t, key) { return lang() === 'en' && t[key + '_en'] ? t[key + '_en'] : t[key]; }
  function list() {
    return (W.TEMPLATES || []).filter(function (t) { return t && t.title && https(t.preview); })
      .sort(function (a, b) { return String(b.added || '').localeCompare(String(a.added || '')); });
  }

  W.tTemplates = function () {
    var items = list();
    if (!items.length) return '';                 // belum ada template → bagian & menu disembunyikan
    var u = ui(), counts = { free: 0, premium: 0 };
    items.forEach(function (t) { var k = tier(t); if (counts[k] != null) counts[k]++; });
    var cards = items.map(function (t, i) {
      var k = tier(t), zip = zipUrl(t.repo), price = formatPrice(t.price, lang());
      var badge = k === 'premium' ? '<span class="tp-badge tp-prem">' + CROWN + esc(u.premium) + '</span>'
        : k === 'free' ? '<span class="tp-badge tp-free">' + esc(u.free) + '</span>' : '';
      var action = k === 'premium'
        ? '<a class="tp-btn tp-buy" href="' + esc(https(t.lynk)) + '" target="_blank" rel="noopener">' + CART + esc(u.buy) + '</a>'
        : k === 'free' ? '<a class="tp-btn tp-dl" href="' + esc(zip) + '" rel="noopener" download>' + DL + esc(u.download) + '</a>'
        : '<span class="tp-note">' + esc(u.previewOnly) + '</span>';
      var th = img(t.thumbnail);
      return '<article class="tp-card zoom" data-tier="' + k + '" data-i="' + i + '" style="--sd:' + ((i % 3) * 0.12) + 's">' +
        '<span class="tape"></span>' +
        '<button type="button" class="tp-thumb" data-preview="' + i + '" aria-label="' + esc(u.preview + ': ' + txt(t, 'title')) + '">' +
          (vid(t.video)
            ? '<video class="tp-vid" muted loop playsinline preload="none" aria-hidden="true"' + (th ? ' poster="' + esc(th) + '"' : '') + ' data-src="' + esc(vid(t.video)) + '"></video>'
            : th ? '<img src="' + esc(th) + '" alt="" loading="lazy" decoding="async">' : '<span class="tp-noimg">' + esc(txt(t, 'title')) + '</span>') +
          '<span class="tp-tags">' + badge + (isNew(t.added) ? '<span class="tp-badge tp-new">' + esc(u.isNew) + '</span>' : '') + '</span>' +
          '<span class="tp-peek">' + EYE + esc(u.preview) + '</span>' +
        '</button>' +
        '<div class="tp-body"><h3>' + esc(txt(t, 'title')) + '</h3><p>' + esc(txt(t, 'description')) + '</p>' +
          (k === 'premium' && price ? '<p class="tp-price">' + esc(price) + '</p>' : '') + '</div>' +
        '<div class="tp-actions"><button type="button" class="tp-btn tp-prev" data-preview="' + i + '">' + EYE + esc(u.preview) + '</button>' + action + '</div>' +
      '</article>';
    }).join('');
    var tabs = [['all', u.all, items.length], ['free', u.free, counts.free], ['premium', u.premium, counts.premium]]
      .filter(function (x) { return x[0] === 'all' || x[2]; });
    return '<section id="templates"><div class="wrap">' +
      '<div class="sec-top reveal"><div><span class="label-line">' + esc(u.label) + '</span>' +
        '<h2 class="h2" style="margin-top:10px">' + esc(u.title) + ' <span class="hl">' + esc(u.titleHl) + '</span></h2>' +
        '<svg class="swoosh draw" viewBox="0 0 120 12"><path pathLength="1" d="M3 8 C 40 3, 80 4, 117 7" fill="none" stroke="#d4202a" stroke-width="3" stroke-linecap="round"/></svg></div>' +
        (u.intro ? '<p>' + esc(u.intro) + '</p>' : '') + '</div>' +
      (tabs.length > 2 ? '<div class="tp-tabs reveal" role="group" aria-label="' + esc(u.title + ' ' + u.titleHl) + '">' + tabs.map(function (x) {
        return '<button type="button" data-tf="' + x[0] + '" aria-pressed="' + (x[0] === 'all') + '">' + esc(x[1]) + '<sup>' + x[2] + '</sup></button>';
      }).join('') + '</div>' : '') +
      '<div class="tp-grid">' + cards + '</div></div></section>';
  };

  /* ---------- popup pratinjau ---------- */
  var modal, frame, lastFocus, current = null;
  function buildModal() {
    if (modal) return;
    var u = ui();
    modal = D.createElement('div');
    modal.className = 'tp-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.hidden = true;
    modal.innerHTML = '<div class="tp-shade" data-close></div><div class="tp-box">' +
      '<div class="tp-bar"><b class="tp-title"></b><span class="tp-mode" role="group">' +
        '<button type="button" data-w="laptop" aria-pressed="true">' + esc(u.laptop) + '</button><button type="button" data-w="phone" aria-pressed="false">' + esc(u.phone) + '</button></span>' +
        '<span class="tp-bar-act"><a class="tp-btn tp-open" target="_blank" rel="noopener">' + esc(u.open) + ' ↗</a><span class="tp-cta"></span>' +
        '<button type="button" class="tp-x" data-close aria-label="' + esc(u.close) + '">✕</button></span></div>' +
      '<div class="tp-stage"><div class="tp-frame-wrap"><p class="tp-loading">' + esc(u.loading) + '</p><iframe title="" loading="lazy" referrerpolicy="no-referrer"></iframe></div>' +
      '<p class="tp-hint">' + esc(u.blocked) + '</p></div></div>';
    D.body.appendChild(modal);
    frame = modal.querySelector('iframe');
    frame.addEventListener('load', function () { modal.classList.add('tp-loaded'); });
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) close();
      var w = e.target.closest('[data-w]');
      if (w) {
        modal.querySelectorAll('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', b === w ? 'true' : 'false'); });
        modal.classList.toggle('tp-phone', w.dataset.w === 'phone');
      }
    });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  }
  function open(i) {
    var t = list()[i]; if (!t) return;
    buildModal();
    var u = ui(), k = tier(t), src = https(t.preview), price = formatPrice(t.price, lang());
    current = t; lastFocus = D.activeElement;
    modal.querySelector('.tp-title').textContent = txt(t, 'title');
    modal.querySelector('.tp-open').href = src;
    modal.querySelector('.tp-cta').innerHTML = k === 'premium'
      ? '<a class="tp-btn tp-buy" href="' + esc(https(t.lynk)) + '" target="_blank" rel="noopener">' + CART + esc(u.buy) + (price ? ' · ' + esc(price) : '') + '</a>'
      : k === 'free' ? '<a class="tp-btn tp-dl" href="' + esc(zipUrl(t.repo)) + '" download>' + DL + esc(u.download) + '</a>' : '';
    frame.title = u.preview + ': ' + txt(t, 'title');
    modal.classList.remove('tp-loaded', 'tp-phone');
    modal.querySelectorAll('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.w === 'laptop' ? 'true' : 'false'); });
    frame.src = src;                                  // iframe baru dimuat saat preview dibuka
    modal.hidden = false;
    D.documentElement.classList.add('tp-lock');
    if (W.__lenis) W.__lenis.stop();
    modal.querySelector('.tp-x').focus();
  }
  function close() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    frame.src = 'about:blank';                        // hentikan web template yang sedang berjalan
    D.documentElement.classList.remove('tp-lock');
    if (W.__lenis) W.__lenis.start();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    current = null;
  }

  /* ---------- video loop di kartu: diputar hanya saat terlihat ---------- */
  var calm = W.matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  var vio = ('IntersectionObserver' in W) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;          // file video baru diunduh saat kartu terlihat
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (!v.paused) v.pause();
    });
  }, { threshold: 0.25 }) : null;
  function bindVideos(sec) {
    sec.querySelectorAll('video.tp-vid').forEach(function (v) {
      if (v.dataset.tpv) return; v.dataset.tpv = '1';
      if (calm || !vio) return;                    // hemat data / tanpa animasi → cukup gambar thumbnail
      vio.observe(v);
    });
  }

  /* ---------- interaksi kartu & filter ---------- */
  function bind() {
    var sec = D.getElementById('templates');
    // menu "Template" disembunyikan kalau belum ada template
    D.querySelectorAll('a[href="#templates"]').forEach(function (a) { a.hidden = !sec; });
    if (sec) bindVideos(sec);
    if (!sec || sec.dataset.tpBound) return;
    sec.dataset.tpBound = '1';
    sec.addEventListener('click', function (e) {
      var p = e.target.closest('[data-preview]');
      if (p) { open(+p.dataset.preview); return; }
      var f = e.target.closest('[data-tf]');
      if (f) {
        sec.querySelectorAll('[data-tf]').forEach(function (b) { b.setAttribute('aria-pressed', b === f ? 'true' : 'false'); });
        sec.querySelectorAll('.tp-card').forEach(function (c) { c.hidden = f.dataset.tf !== 'all' && c.dataset.tier !== f.dataset.tf; });
      }
    });
  }
  var q = false;
  var mo = new MutationObserver(function () { if (!q) { q = true; (D.hidden ? setTimeout : W.requestAnimationFrame)(function () { q = false; bind(); }); } });
  function start() { bind(); mo.observe(D.body, { childList: true, subtree: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})(window, document);
