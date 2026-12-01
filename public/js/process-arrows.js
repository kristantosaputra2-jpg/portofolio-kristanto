/* =====================================================================
   PANAH PENSIL — bagian "Cara kerja" (01 → 02 → … → 06)
   - Panah merah gaya coretan pensil tergambar mengikuti scroll.
   - HP (1 kolom): panah melengkung ke kanan, melintasi teks lewat
     ruang kosong, lalu masuk ke angka berikutnya.
   - Laptop (berjajar): panah melompat (bounce) di atas angka.
   - Grid 2–3 kolom: panah menyeberang ke baris berikutnya.
   File ini berdiri sendiri: tidak mengubah js/main.js.
   Waktunya disamakan dengan saat lingkaran menyala kuning di main.js.
   ===================================================================== */
(function (W, D) {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)');
  var st = null, queued = false;

  function el(name, attrs) {
    var e = D.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // pusat & jari-jari lingkaran relatif terhadap #steps (abaikan transform animasi)
  function circles(steps) {
    return Array.prototype.map.call(steps.querySelectorAll('.step'), function (s) {
      var c = s.querySelector('.circ');
      return { x: s.offsetLeft + c.offsetLeft + c.offsetWidth / 2, y: s.offsetTop + c.offsetTop + c.offsetHeight / 2, r: c.offsetWidth / 2 };
    });
  }

  // satu lengkung dari lingkaran a ke b, bentuk menyesuaikan tata letak
  function curve(a, b, i, width) {
    var dx = b.x - a.x, dy = b.y - a.y, s, e, c1, c2;
    if (Math.abs(dy) < 10) {                                   // laptop: satu baris → lompat di atas
      var h = Math.min(Math.abs(dx) * 0.22, 44);
      s = { x: a.x + a.r * 0.35, y: a.y - a.r - 6 };
      e = { x: b.x - b.r * 0.35, y: b.y - b.r - 6 };
      c1 = { x: s.x + dx * 0.2, y: s.y - h * 1.3 };
      c2 = { x: e.x - dx * 0.2, y: e.y - h * 1.3 };
    } else if (Math.abs(dx) < 10) {                            // HP: satu kolom → lengkung ke kanan lewat teks
      var bulge = width * (0.86 + (i % 2) * 0.06);
      s = { x: a.x + a.r + 6, y: a.y + a.r * 0.2 };
      e = { x: b.x + b.r + 8, y: b.y - b.r * 0.15 };
      c1 = { x: bulge, y: s.y + dy * 0.12 };
      c2 = { x: bulge + 10, y: e.y - dy * 0.42 };
    } else {                                                   // grid: pindah baris (turun & menyeberang)
      var dir = dx < 0 ? -1 : 1;
      s = { x: a.x - dir * a.r * 0.2, y: a.y + a.r + 6 };
      e = { x: b.x - dir * b.r * 0.55, y: b.y - b.r - 6 };
      c1 = { x: s.x + dx * 0.15, y: s.y + dy * 0.55 };
      c2 = { x: e.x - dir * 40, y: e.y - dy * 0.55 };
    }
    // garis kedua yang sedikit meleset → kesan dicoret dua kali pakai pensil
    var j = 1.6;
    return {
      d:  'M' + s.x + ' ' + s.y + ' C' + c1.x + ' ' + c1.y + ' ' + c2.x + ' ' + c2.y + ' ' + e.x + ' ' + e.y,
      d2: 'M' + (s.x + j) + ' ' + (s.y - j) + ' C' + (c1.x - j) + ' ' + (c1.y + j) + ' ' + (c2.x + j) + ' ' + (c2.y + j) + ' ' + (e.x - j * 0.5) + ' ' + (e.y + j * 0.5),
      head: arrowHead(c2, e)
    };
  }

  // ujung panah ">" dari arah garis di titik akhir
  function arrowHead(from, tip) {
    var ang = Math.atan2(tip.y - from.y, tip.x - from.x), L = 13, spread = 0.5;
    var p1 = { x: tip.x - L * Math.cos(ang - spread), y: tip.y - L * Math.sin(ang - spread) };
    var p2 = { x: tip.x - L * Math.cos(ang + spread) + 1, y: tip.y - L * Math.sin(ang + spread) + 1 };
    return 'M' + p1.x + ' ' + p1.y + ' L' + tip.x + ' ' + tip.y + ' L' + p2.x + ' ' + p2.y;
  }

  function build() {
    if (!st) return;
    var steps = st.steps, pts = circles(steps), w = steps.offsetWidth, h = steps.offsetHeight;
    st.svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    st.svg.setAttribute('width', w);
    st.svg.setAttribute('height', h);
    st.g.textContent = '';
    st.segs = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var c = curve(pts[i], pts[i + 1], i, w);
      var grp = el('g', { 'class': 'pa-seg' });
      var p1 = el('path', { d: c.d, pathLength: 1, 'class': 'pa-line' });
      var p2 = el('path', { d: c.d2, pathLength: 1, 'class': 'pa-line pa-ghost' });
      var hd = el('path', { d: c.head, pathLength: 1, 'class': 'pa-head' });
      grp.appendChild(p2); grp.appendChild(p1); grp.appendChild(hd);
      st.g.appendChild(grp);
      st.segs.push({ lines: [p1, p2], head: hd, grp: grp });
    }
    st.built = true;
    update();
  }

  function update() {
    queued = false;
    if (!st || !st.built || !D.body.contains(st.steps)) return;
    var n = st.segs.length + 1, vh = W.innerHeight;
    var p;
    if (reduce.matches) p = 1;
    else {
      // rumus yang sama dengan main.js, supaya panah tiba tepat saat lingkaran berikutnya menyala
      var r = st.steps.getBoundingClientRect();
      p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.25), 0), 1);
    }
    st.segs.forEach(function (sg, k) {
      var start = k / n + 0.04, prog = Math.min(Math.max((p - start) / (1 / n), 0), 1);
      var lineP = Math.min(prog / 0.88, 1);                 // 88% pertama: garis
      var headP = Math.min(Math.max((prog - 0.88) / 0.12, 0), 1); // 12% terakhir: ujung panah
      sg.lines.forEach(function (l) { l.style.strokeDashoffset = (1 - lineP).toFixed(4); });
      sg.head.style.strokeDashoffset = (1 - headP).toFixed(4);
      sg.grp.classList.toggle('pa-done', prog >= 1);
    });
  }

  function onScroll() { if (!queued) { queued = true; W.requestAnimationFrame(update); } }

  function init() {
    var steps = D.getElementById('steps');
    if (!steps || (st && st.steps === steps)) return;
    var svg = el('svg', { 'class': 'pa-svg', 'aria-hidden': 'true' });
    var defs = el('defs', {});
    // filter "pensil": pinggir garis sedikit kasar & bergetar
    var f = el('filter', { id: 'pa-pencil', x: '-5%', y: '-5%', width: '110%', height: '110%' });
    f.appendChild(el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.9', numOctaves: '2', seed: '7', result: 'n' }));
    f.appendChild(el('feDisplacementMap', { 'in': 'SourceGraphic', in2: 'n', scale: '2.2', xChannelSelector: 'R', yChannelSelector: 'G' }));
    defs.appendChild(f);
    svg.appendChild(defs);
    var g = el('g', { filter: 'url(#pa-pencil)' });
    svg.appendChild(g);
    steps.insertBefore(svg, steps.firstChild);
    st = { steps: steps, svg: svg, g: g, segs: [], built: false };
    build();
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(build);
  }

  // main.js bisa merender ulang halaman (mis. setelah login admin) → pasang lagi otomatis
  var mo = new MutationObserver(function () { if (!st || !D.body.contains(st.steps)) { st = null; init(); } });
  function start() { init(); mo.observe(D.body, { childList: true, subtree: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();

  var rt;
  W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
  W.addEventListener('load', build);
  W.addEventListener('scroll', onScroll, { passive: true });
  reduce.addEventListener && reduce.addEventListener('change', update);
})(window, document);
