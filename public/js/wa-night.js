/* =====================================================================
   TOMBOL WHATSAPP MELAYANG + TEMA TERANG / GELAP
   Berdiri sendiri: tidak mengubah js/main.js.

   NOMOR WHATSAPP diambil dari dashboard admin (Kontak → WhatsApp).
   Kalau dashboard kosong, isi WA_CADANGAN di bawah, contoh '081234567890'.
   Kalau dua-duanya kosong, tombol tidak ditampilkan.
   ===================================================================== */
(function (W, D) {
  var WA_CADANGAN = '';
  var PESAN = W.FOLIO_LANG === 'en'
    ? 'Hello Mr. Kristanto, I saw your portfolio and would like to ask about '
    : 'Halo Pak Kristanto, saya melihat portofolio Bapak dan ingin bertanya tentang ';

  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = W.matchMedia('(pointer: fine)').matches;
  var $ = function (s) { return D.querySelector(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- 3. TOMBOL WHATSAPP ---------- */
  function waNumber() {
    var s = W.SITE && W.SITE.contact && W.SITE.contact.socials && W.SITE.contact.socials.whatsapp;
    var n = String(s || WA_CADANGAN || '').replace(/\D/g, '');
    if (n.indexOf('0') === 0) n = '62' + n.slice(1);
    return n.length >= 9 ? n : '';
  }
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8c-.3 1.2-1.3 1.9-2.6 1.6-2.8-.7-5.2-3-5.9-5.9-.3-1.3.4-2.3 1.6-2.6l.8 1.8z" fill="currentColor" stroke="none"/></svg>';
  function waButton() {
    var n = waNumber(), old = $('#dd-wa');
    if (!n) { if (old) old.remove(); return; }
    if (old) return;
    var a = D.createElement('a');
    a.id = 'dd-wa';
    a.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(PESAN);
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Chat WhatsApp dengan Kristanto');
    a.innerHTML = '<span class="dd-wa-tape" aria-hidden="true"></span>' + WA_ICON + '<span class="dd-wa-txt">Chat<br>WhatsApp</span>';
    D.body.appendChild(a);
    waVisibility();
  }
  // muncul setelah lewat bagian pembuka, sembunyi saat bagian Kontak/footer terlihat
  function waVisibility() {
    var a = $('#dd-wa'); if (!a) return;
    var hero = $('#home'), contact = $('#contact'), vh = W.innerHeight;
    var pastHero = !hero || hero.getBoundingClientRect().bottom < vh * 0.4;
    var atContact = contact && contact.getBoundingClientRect().top < vh * 0.75;
    a.classList.toggle('show', pastHero && !atContact);
  }

  /* ---------- 4. TEMA TERANG / GELAP ---------- */
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  function isNight() { return D.documentElement.classList.contains('dd-night'); }
  function setNight(on, save) {
    D.documentElement.classList.toggle('dd-night', on);
    var b = $('#dd-lamp');
    if (b) {
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.title = on ? 'Ganti ke tema Terang' : 'Ganti ke tema Gelap';
    }
    if (save) store.set('dd-theme', on ? 'gelap' : 'terang');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', on ? '#302a23' : '#e8e7e3');
  }
  // tombol geser: ☀ Terang | ☾ Gelap
  function lampButton() {
    var wrap = $('#nav .wrap');
    if (!wrap || $('#dd-lamp')) return;
    var b = D.createElement('button');
    b.id = 'dd-lamp'; b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', 'Tema gelap');
    b.innerHTML = '<span class="dd-opt dd-sun">' + SUN + '<em>Terang</em></span><span class="dd-opt dd-moon">' + MOON + '<em>Gelap</em></span><i class="dd-knob" aria-hidden="true"></i>';
    b.addEventListener('click', function () { setNight(!isNight(), true); });
    var menu = wrap.querySelector('.menu-btn');
    wrap.insertBefore(b, menu || null);
    setNight(isNight(), false);
  }
  // lingkaran cahaya lampu: ikut kursor di laptop, mengayun pelan ikut scroll di HP
  var glow, gx = 50, gy = 32, tx = 50, ty = 32, looping = false;
  function lampGlow() {
    if ($('#dd-glow')) return;
    glow = D.createElement('div'); glow.id = 'dd-glow'; glow.setAttribute('aria-hidden', 'true');
    D.body.appendChild(glow);
    if (reduce) return;
    if (fine) W.addEventListener('mousemove', function (e) { tx = e.clientX / innerWidth * 100; ty = e.clientY / innerHeight * 100; kick(); }, { passive: true });
    else W.addEventListener('scroll', function () { tx = 50 + Math.sin(W.scrollY / 400) * 12; ty = 30 + Math.cos(W.scrollY / 520) * 6; kick(); }, { passive: true });
  }
  function kick() { if (!looping && isNight()) { looping = true; W.requestAnimationFrame(loop); } }
  function loop() {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.setProperty('--lx', gx.toFixed(2) + '%');
    glow.style.setProperty('--ly', gy.toFixed(2) + '%');
    if (Math.abs(tx - gx) > 0.05 || Math.abs(ty - gy) > 0.05) W.requestAnimationFrame(loop); else looping = false;
  }

  // pilihan tersimpan dipakai sejak awal. Kunjungan pertama mengikuti pengaturan HP/laptop pengunjung.
  (function () {
    var t = store.get('dd-theme');
    if (!t && store.get('dd-night')) t = store.get('dd-night') === '1' ? 'gelap' : 'terang'; // pilihan versi lama
    var sys = W.matchMedia && W.matchMedia('(prefers-color-scheme: dark)').matches;
    setNight(t ? t === 'gelap' : !!sys, false);
  })();

  /* ---------- PEMASANGAN ---------- */
  var q = false;
  function setup() { lampButton(); lampGlow(); waButton(); }
  var mo = new MutationObserver(function () { if (!q) { q = true; (D.hidden ? setTimeout : W.requestAnimationFrame)(function () { q = false; setup(); }); } });
  function start() { setup(); mo.observe(D.body, { childList: true, subtree: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.addEventListener('scroll', waVisibility, { passive: true });
  W.addEventListener('resize', waVisibility);
})(window, document);
