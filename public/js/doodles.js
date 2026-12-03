/* =====================================================================
   DOODLES — 8 sentuhan "buku catatan yang hidup"
   1. Nama klien dilingkari / digarisbawahi pensil merah satu per satu
   2. Stabilo menyapu (gaya di css/doodles.css)
   3. Sobekan kertas + selotip di antara bagian
   4. Sticky note bergoyang mengikuti kecepatan scroll
   5. Kartu karya bertumpuk seperti polaroid (HP)
   6. Angka statistik berputar naik
   7. Jejak coretan pensil mengikuti kursor (laptop)
   8. Pesawat kertas terbang setelah pesan disiapkan
   Berdiri sendiri: tidak mengubah js/main.js. Dipasang ulang otomatis
   kalau halaman dirender ulang (mis. setelah login admin).
   ===================================================================== */
(function (W, D) {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = W.matchMedia('(pointer: fine)').matches;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };

  /* ---------- 1. LINGKARAN & GARIS BAWAH PENSIL DI NAMA KLIEN ---------- */
  var SHAPES = [
    'M14 6 C 40 1, 84 2, 96 14 C 104 28, 70 38, 40 37 C 12 36, 0 28, 3 17 C 6 8, 26 3, 52 4',        // lingkaran
    'M2 20 C 30 14, 64 24, 98 16',                                                                  // garis bawah
    'M2 14 C 30 10, 66 18, 98 12 M10 30 C 40 26, 68 32, 92 27'                                      // garis bawah dobel
  ];
  function marks() {
    var spans = $$('.wl span');
    spans.forEach(function (s, i) {
      if (s.querySelector('.dd-mark')) return;
      if (i % 2) return;                                   // selang-seling: tidak semua nama dicoret
      var type = (i / 2) % 3 === 0 ? 0 : ((i / 2) % 3 === 1 ? 1 : 2);
      var svg = D.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'dd-mark dd-m' + type);
      svg.setAttribute('viewBox', '0 0 100 40');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      var p = D.createElementNS(NS, 'path');
      p.setAttribute('d', SHAPES[type]);
      p.setAttribute('pathLength', '1');
      p.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(p);
      s.classList.add('dd-has');
      s.style.setProperty('--dd-d', (i * 0.14).toFixed(2) + 's');
      s.appendChild(svg);
    });
    var box = $('.worked');
    if (!box) return;
    if (reduce || !('IntersectionObserver' in W)) { box.classList.add('dd-on'); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { box.classList.add('dd-on'); io.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(box);
  }

  /* ---------- 3. SOBEKAN KERTAS DI ANTARA BAGIAN ---------- */
  function tears() {
    ['#work', '#expertise', '#stack', '#process', '#contact'].forEach(function (id, i) {
      var sec = $(id);
      if (!sec || (sec.previousElementSibling && sec.previousElementSibling.classList.contains('dd-tear'))) return;
      var t = D.createElement('div');
      t.className = 'dd-tear dd-t' + (i % 3);
      t.setAttribute('aria-hidden', 'true');
      t.innerHTML = '<span class="dd-strip"></span><span class="dd-tape"></span>';
      sec.parentNode.insertBefore(t, sec);
    });
  }

  /* ---------- 4. STICKY NOTE BERGOYANG ---------- */
  var sway = { ang: 0, vel: 0, lastY: W.scrollY, lastT: 0, target: 0, running: false };
  function swayTargets() {
    $$('.stack-card, #expertise .torn:not(.intro)').forEach(function (el, i) {
      el.classList.add('dd-sway');
      el.style.setProperty('--dd-k', [1, -0.75, 0.9, -1.1, 0.7][i % 5]);
    });
  }
  function swayLoop(t) {
    var dt = Math.max(16, t - (sway.lastT || t));
    sway.lastT = t;
    var y = W.scrollY, v = (y - sway.lastY) / dt;   // px per ms
    sway.lastY = y;
    sway.target = clamp(-v * 2.2, -5, 5);
    sway.vel += (sway.target - sway.ang) * 0.09;
    sway.vel *= 0.82;
    sway.ang += sway.vel;
    D.documentElement.style.setProperty('--dd-sw', sway.ang.toFixed(3) + 'deg');
    if (Math.abs(sway.ang) < 0.01 && Math.abs(sway.vel) < 0.01 && Math.abs(v) < 0.001) {
      sway.running = false; sway.lastT = 0;
      D.documentElement.style.setProperty('--dd-sw', '0deg');
      return;
    }
    W.requestAnimationFrame(swayLoop);
  }
  function kickSway() {
    if (reduce || sway.running) return;
    sway.running = true; sway.lastY = W.scrollY;
    W.requestAnimationFrame(swayLoop);
  }

  /* ---------- 5. KARTU KARYA BERTUMPUK (HP) ---------- */
  var mqStack = W.matchMedia('(max-width: 580px)');
  function stackCards() {
    var cards = $$('#cards .card').filter(function (c) { return c.offsetParent !== null; });
    cards.forEach(function (c, i) { c.style.setProperty('--dd-i', Math.min(i, 4)); });
    if (!mqStack.matches || reduce) { cards.forEach(function (c) { c.classList.remove('dd-under'); }); return; }
    for (var i = 0; i < cards.length; i++) {
      var next = cards[i + 1];
      var covered = next && next.getBoundingClientRect().top < cards[i].getBoundingClientRect().top + 70;
      cards[i].classList.toggle('dd-under', !!covered);
    }
  }

  /* ---------- 6. ANGKA BERPUTAR ---------- */
  function countUp(b) {
    var m = String(b.dataset.ddV || b.textContent).match(/^(\d+)(.*)$/);
    if (!m) return;
    b.dataset.ddV = m[0];
    var to = +m[1], from = to >= 1900 ? to - 25 : 0, suf = m[2], t0 = 0, dur = 1100;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      b.textContent = Math.round(from + (to - from) * e) + suf;
      if (k < 1) W.requestAnimationFrame(step);
    }
    W.requestAnimationFrame(step);
  }
  function counters() {
    $$('.sa-stats b').forEach(function (b) {
      var on = !!b.closest('.sa-step.on') || !!b.closest('.sa-static');
      if (on && !b.dataset.ddDone) { b.dataset.ddDone = '1'; if (!reduce) countUp(b); }
      else if (!on && b.dataset.ddDone) { b.dataset.ddDone = ''; }
    });
  }

  /* ---------- 7. JEJAK PENSIL MENGIKUTI KURSOR (laptop) ---------- */
  function pencilTrail() {
    if (!fine || reduce || $('#dd-trail')) return;
    var cv = D.createElement('canvas'), ctx = cv.getContext('2d'), pts = [], bursts = [], dpr = Math.min(W.devicePixelRatio || 1, 2), live = false;
    cv.id = 'dd-trail'; cv.setAttribute('aria-hidden', 'true');
    D.body.appendChild(cv);
    function size() { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); W.addEventListener('resize', size);
    W.addEventListener('mousemove', function (e) {
      // ujung pensil kursor ada di kiri bawah gambar kursor
      pts.push({ x: e.clientX + (Math.random() - 0.5) * 0.8, y: e.clientY + (Math.random() - 0.5) * 0.8, t: performance.now() });
      if (pts.length > 40) pts.shift();
      if (!live) { live = true; W.requestAnimationFrame(draw); }
    }, { passive: true });
    W.addEventListener('mousedown', function (e) {
      var rays = [];
      for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2 + Math.random() * 0.4; rays.push(a); }
      bursts.push({ x: e.clientX, y: e.clientY, t: performance.now(), rays: rays });
      if (!live) { live = true; W.requestAnimationFrame(draw); }
    });
    function draw() {
      var now = performance.now(), LIFE = 380;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (var i = 1; i < pts.length; i++) {
        var a = 1 - (now - pts[i].t) / LIFE;
        ctx.strokeStyle = 'rgba(212,32,42,' + (a * 0.55).toFixed(3) + ')';
        ctx.lineWidth = 0.6 + a * 1.4;
        ctx.beginPath(); ctx.moveTo(pts[i - 1].x, pts[i - 1].y); ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke();
      }
      bursts = bursts.filter(function (b) { return now - b.t < 600; });
      bursts.forEach(function (b) {
        var k = (now - b.t) / 600, r1 = 8 + k * 10, r2 = 14 + k * 14;
        ctx.strokeStyle = 'rgba(212,32,42,' + (0.8 * (1 - k)).toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        b.rays.forEach(function (a) {
          ctx.beginPath(); ctx.moveTo(b.x + Math.cos(a) * r1, b.y + Math.sin(a) * r1);
          ctx.lineTo(b.x + Math.cos(a) * r2, b.y + Math.sin(a) * r2); ctx.stroke();
        });
      });
      if (pts.length > 1 || bursts.length) W.requestAnimationFrame(draw);
      else { live = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    }
  }

  /* ---------- 8. PESAWAT KERTAS ---------- */
  var PLANE = '<svg viewBox="0 0 48 48" fill="none" stroke="#161616" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M4 22 L44 6 L30 42 L22 28 Z" fill="#fbfaf7"/><path d="M44 6 L22 28" /><path d="M22 28 L20 38 L26 32" fill="#e9e5da"/></svg>';
  D.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id !== 'form' || reduce) return;
    // jalan setelah main.js menyiapkan pesan; pesawat hanya terbang kalau pesan memang siap
    setTimeout(function () {
      var out = $('#out');
      if (!out || !out.querySelector('.row')) return;
      var btn = form.querySelector('button[type="submit"]'), r = btn.getBoundingClientRect();
      var p = D.createElement('div');
      p.className = 'dd-plane'; p.innerHTML = PLANE; p.setAttribute('aria-hidden', 'true');
      p.style.left = (r.left + r.width / 2 - 24) + 'px';
      p.style.top = (r.top - 10) + 'px';
      D.body.appendChild(p);
      var dx = innerWidth - r.left + 80, dy = -(r.top + 120);
      var anim = p.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(.4)', opacity: 0 },
        { transform: 'translate(0,-20px) rotate(-8deg) scale(1)', opacity: 1, offset: 0.12 },
        { transform: 'translate(' + dx * 0.25 + 'px,' + (-40) + 'px) rotate(-18deg) scale(1)', offset: 0.35 },
        { transform: 'translate(' + dx * 0.45 + 'px,' + (40) + 'px) rotate(12deg) scale(.95)', offset: 0.55 },
        { transform: 'translate(' + dx * 0.7 + 'px,' + dy * 0.4 + 'px) rotate(-28deg) scale(.85)', offset: 0.78 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(-35deg) scale(.6)', opacity: 0.2 }
      ], { duration: 1800, easing: 'cubic-bezier(.45,.05,.4,1)' });
      anim.onfinish = function () { p.remove(); };
    }, 0);
  });

  /* ---------- PEMASANGAN ---------- */
  var queued = false;
  function onScroll() {
    kickSway();
    if (!queued) { queued = true; W.requestAnimationFrame(function () { queued = false; stackCards(); counters(); }); }
    // langkah About dinyalakan oleh scroll-about.js di frame yang sama → cek lagi sesaat kemudian
    clearTimeout(cT); cT = setTimeout(counters, 90);
  }
  var cT;
  function setup() {
    var work = $('#work');
    if (!work || work.dataset.dd) return;
    work.dataset.dd = '1';
    marks(); tears(); swayTargets(); stackCards(); counters(); pencilTrail();
  }
  var mo = new MutationObserver(function () {
    setup();
    // tombol "Tampilkan semua" / filter mengubah kartu yang terlihat
    if (!queued) { queued = true; (D.hidden ? setTimeout : W.requestAnimationFrame)(function () { queued = false; stackCards(); }); }
  });
  function start() { setup(); mo.observe(D.body, { childList: true, subtree: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.addEventListener('scroll', onScroll, { passive: true });
  W.addEventListener('resize', onScroll);
  mqStack.addEventListener && mqStack.addEventListener('change', stackCards);
})(window, document);
