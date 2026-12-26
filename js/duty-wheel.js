// Two-disc duty wheel. Names are on the ring, duties on the inner disc; one turn moves every duty to the next name.
// Names, duties and the title stay in this browser; analytics only learns which button was used.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('dw-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-duty-wheel';
  var MAX = 36;
  var TURNS = 6; // columns of the printed table
  var R = 93; var IN = 60; // millimetres on A4
  var INK = '#242039';
  var COLORS = ['#FFE9A8', '#BFE3D0', '#F9CCD6', '#CFE0FA', '#FFD9BC', '#E0D6F7', '#D9E8A8', '#BFE6EA', '#F3D3EE', '#E6DCC8', '#C9D3F2', '#FFC9B8'];
  var FONT = '"Noto Sans JP",system-ui,-apple-system,"Segoe UI","Hiragino Sans","Yu Gothic",sans-serif';
  var $ = function (id) { return document.getElementById(id); };
  var S = null;
  var view = 0; // the turn on the screen
  var timer;

  function track(name) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, { content_language: LANG }); } catch (e) {}
  }
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(text) { var b = $('dw-toast'); b.textContent = text; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 4000); }
  var list = function (s) { return s.split(/\r?\n/).map(function (x) { return x.trim().slice(0, 30); }).filter(Boolean); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  // ---- dates: whole days counted in UTC, so a change to summer time moves nothing ----
  var DAY = 864e5;
  function today() { var d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); }
  function monday(t) { return t - (new Date(t).getUTCDay() + 6) % 7 * DAY; }
  var iso = function (t) { return new Date(t).toISOString().slice(0, 10); };
  function parse(s) { var t = /^20\d\d-\d\d-\d\d$/.test(s || '') ? Date.parse(s + 'T00:00:00Z') : NaN; return isNaN(t) ? null : t; }
  function workday(t) { var w = new Date(t).getUTCDay(); return w === 6 ? t + 2 * DAY : w === 0 ? t + DAY : t; }
  function month(t, n) { var d = new Date(t); var last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last)); }
  // First day of a turn. Daily turns skip Saturday and Sunday.
  function begin(n) {
    var s = parse(S.start);
    if (S.every === 'month') return month(s, n);
    if (S.every !== 'day') return s + n * (S.every === 'two' ? 14 : 7) * DAY;
    s = workday(s); var w = (new Date(s).getUTCDay() + 6) % 7 + n; // days since the Monday of the first week, weekends left out
    return monday(s) + (Math.floor(w / 5) * 7 + w % 5) * DAY;
  }
  function current() { var t = today(); var n = 0; while (n < 3000 && begin(n + 1) <= t) n++; return n; }
  var fmt = new Intl.DateTimeFormat(LANG, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  var fmtDay = new Intl.DateTimeFormat(LANG, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  function when(n) { return S.every === 'day' ? fmtDay.format(begin(n)) : fmt.format(begin(n)) + ' – ' + fmt.format(begin(n + 1) - DAY); }

  // ---- who does what -----------------------------------------------------------------
  function known(i) { return T.ex[i] ? i : 0; }
  function example(i) { return { names: T.ex[i][0].join('\n'), jobs: T.ex[i][1].join('\n') }; }
  function fresh(i) { var x = example(i); return { v: 1, ex: i, own: false, names: x.names, jobs: x.jobs, title: '', start: iso(monday(today())), every: T.every0[i], white: false }; }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (o && o.v === 1 && typeof o.names === 'string' && typeof o.jobs === 'string') {
        var f = fresh(known(o.ex));
        if (o.own) { f.names = o.names.slice(0, 2000); f.jobs = o.jobs.slice(0, 2000); f.own = true; }
        f.title = String(o.title || '').slice(0, 40); f.white = !!o.white;
        if (parse(o.start) !== null) f.start = o.start;
        if (['day', 'week', 'two', 'month'].indexOf(o.every) >= 0) f.every = o.every;
        return f;
      }
    } catch (e) {}
    return fresh(0);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { $('dw-saved').textContent = T.nosave; } }
  function names() { return list(S.names).slice(0, MAX); }
  function jobs() { return list(S.jobs).slice(0, MAX); }
  // One place on the inner disc for each name. Few duties are spread out, so nobody has a duty several turns in a row for no reason;
  // more duties than names share a place.
  function places(n, js) {
    var out = []; for (var i = 0; i < n; i++) out.push([]);
    js.forEach(function (j, k) { out[js.length > n ? k % n : Math.floor(k * n / js.length)].push(k); });
    return out;
  }
  var mod = function (a, n) { return (a % n + n) % n; };
  // The name that has duty k in turn t.
  function holder(t, k, n, m) { return mod((m > n ? k % n : Math.floor(k * n / m)) + t, n); }

  // ---- drawing: one list of shapes, as SVG on screen and paper and on a canvas for the picture ----
  var wide = function (s) { var w = 0; for (var i = 0; i < s.length; i++) w += s.charCodeAt(i) > 0x2E7F ? 1 : /[A-Z0-9mwMW]/.test(s[i]) ? 0.68 : /[ il.,:;'|!tfj]/.test(s[i]) ? 0.34 : 0.58; return w; };
  function halves(s) { // two lines, broken near the middle at a space or after a comma
    var best = [s]; var len = wide(s);
    for (var i = 1; i < s.length; i++) {
      if (!/[\s、，,·/&-]/.test(s[i - 1])) continue;
      var a = s.slice(0, i).trim(); var b = s.slice(i).trim();
      if (a && b && Math.max(wide(a), wide(b)) < len) { len = Math.max(wide(a), wide(b)); best = [a, b]; }
    }
    return best;
  }
  function cut(s, max) { if (wide(s) <= max) return s; while (s.length > 1 && wide(s) + 1 > max) s = s.slice(0, -1); return s.trim() + '…'; }
  // Sectors from r0 to r1, the first one centred at the top. cells: [{s, fill}] or null for an empty form with n sectors.
  function ring(n, r0, r1, cells, shift) {
    var out = []; var step = 2 * Math.PI / n;
    var at = function (a, r) { return [r * Math.sin(a), -r * Math.cos(a)]; };
    for (var i = 0; i < n; i++) if (cells) out.push({ k: 'wedge', r0: r0, r1: r1, a: (i + shift - 0.5) * step, b: (i + shift + 0.5) * step, fill: S.white ? '#FFFFFF' : cells[i].fill });
    for (i = 0; i < n; i++) out.push({ k: 'line', a: at((i + shift - 0.5) * step, r0), b: at((i + shift - 0.5) * step, r1), w: 0.5 });
    if (cells) for (i = 0; i < n; i++) {
      var s = cells[i].s; if (!s) continue;
      var a = (i + shift) * step; var from = Math.max(r0 + 2, r0 ? 0 : 13); var len = r1 - 2.5 - from; var mid = from + len / 2;
      var thick = 2 * (from + len * 0.35) * Math.sin(Math.min(step, 2.6) / 2);
      var two = halves(s); var one = Math.min(7.5, thick * 0.72, len / wide(s));
      var dbl = two.length === 2 ? Math.min(7.5, thick * 0.4, len / Math.max(wide(two[0]), wide(two[1]))) : 0;
      var use = dbl > one ? two : [s]; var size = Math.max(one, dbl);
      if (size < 2.8 && thick * 0.72 > size) { size = Math.min(2.8, thick * 0.72); use = [cut(s, len / size)]; }
      // Wide sectors: written across, so the name at the top reads straight.
      if (step > 0.6) {
        var m = r0 ? (r0 + r1) / 2 : r1 * 0.62; var room = 2 * m * Math.sin(step / 2) * 0.8;
        var w1 = Math.min(8.5, room / wide(s)); var w2 = two.length === 2 ? Math.min(8.5, room / Math.max(wide(two[0]), wide(two[1]))) : 0;
        if (Math.max(w1, w2) >= Math.min(size, 5)) {
          var low = Math.cos(a) < -1e-9; var q = at(a, m);
          out.push({ k: 'text', x: q[0], y: q[1], rot: a * 180 / Math.PI + (low ? 180 : 0), lines: w2 > w1 ? two : [s], size: Math.max(w1, w2) });
          continue;
        }
      }
      var flip = Math.sin(a) < -1e-9; var p = at(a, mid);
      out.push({ k: 'text', x: p[0], y: p[1], rot: a * 180 / Math.PI - 90 + (flip ? 180 : 0), lines: use, size: size });
    }
    return out;
  }
  var pin = [{ k: 'circle', r: 2.2, w: 0.4, fill: '#FFFFFF' }, { k: 'line', a: [-1.2, 0], b: [1.2, 0], w: 0.3 }, { k: 'line', a: [0, -1.2], b: [0, 1.2], w: 0.3 }];
  function outer(ns) { return [{ k: 'circle', r: R, w: 0.9, fill: '#FFFFFF' }].concat(ring(ns.length, IN, R, ns.map(function (s, i) { return { s: s, fill: i % 2 ? '#FFFFFF' : '#F1EFE8' }; }), 0), [{ k: 'circle', r: R, w: 0.9 }, { k: 'circle', r: IN, w: 0.5 }], pin); }
  function inner(n, js, shift) {
    var cells = places(n, js).map(function (p) { return { s: p.map(function (k) { return js[k]; }).join(', '), fill: p.length ? COLORS[p[0] % COLORS.length] : '#FFFFFF' }; });
    return [{ k: 'circle', r: IN, w: 0.9, fill: '#FFFFFF' }].concat(ring(n, 0, IN, cells, shift), [{ k: 'circle', r: IN, w: 0.9 }], pin);
  }
  function empty(n, r0, r1) { return [{ k: 'circle', r: r1, w: 0.9, fill: '#FFFFFF' }].concat(ring(n, r0, r1, null, 0), r0 ? [{ k: 'circle', r: r0, w: 0.5 }] : [], pin); }
  var num = function (x) { return Math.round(x * 100) / 100; };
  function svg(shapes, label) {
    var arc = function (x, r, a) { return num(r * Math.sin(a)) + ' ' + num(-r * Math.cos(a)); };
    return '<svg viewBox="-95 -95 190 190" ' + (label ? 'role="img" aria-label="' + esc(label) + '"' : 'aria-hidden="true"') + '>' + shapes.map(function (s) {
      if (s.k === 'circle') return '<circle r="' + s.r + '" fill="' + (s.fill || 'none') + '" stroke="' + INK + '" stroke-width="' + s.w + '"/>';
      if (s.k === 'line') return '<path d="M' + num(s.a[0]) + ' ' + num(s.a[1]) + 'L' + num(s.b[0]) + ' ' + num(s.b[1]) + '" stroke="' + INK + '" stroke-width="' + s.w + '"/>';
      if (s.k === 'wedge') { var big = s.b - s.a > Math.PI ? 1 : 0; return '<path d="M' + arc(s, s.r1, s.a) + 'A' + s.r1 + ' ' + s.r1 + ' 0 ' + big + ' 1 ' + arc(s, s.r1, s.b) + 'L' + arc(s, s.r0, s.b) + (s.r0 ? 'A' + s.r0 + ' ' + s.r0 + ' 0 ' + big + ' 0 ' + arc(s, s.r0, s.a) : '') + 'z" fill="' + s.fill + '"/>'; }
      return '<g transform="translate(' + num(s.x) + ' ' + num(s.y) + ') rotate(' + num(s.rot) + ')">' + s.lines.map(function (t, i) { return '<text y="' + num((i - (s.lines.length - 1) / 2) * s.size * 1.15 + s.size * 0.35) + '" font-size="' + num(s.size) + '" font-weight="600" text-anchor="middle" fill="' + INK + '">' + esc(t) + '</text>'; }).join('') + '</g>';
    }).join('') + '</svg>';
  }
  function paint(c, shapes, x, y, z) {
    c.save(); c.translate(x, y); c.scale(z, z); c.strokeStyle = INK; c.textAlign = 'center';
    shapes.forEach(function (s) {
      c.lineWidth = s.w || 1; c.beginPath();
      if (s.k === 'circle') { c.arc(0, 0, s.r, 0, 7); if (s.fill) { c.fillStyle = s.fill; c.fill(); } c.stroke(); }
      if (s.k === 'line') { c.moveTo(s.a[0], s.a[1]); c.lineTo(s.b[0], s.b[1]); c.stroke(); }
      if (s.k === 'wedge') { c.arc(0, 0, s.r1, s.a - Math.PI / 2, s.b - Math.PI / 2); c.arc(0, 0, s.r0, s.b - Math.PI / 2, s.a - Math.PI / 2, true); c.closePath(); c.fillStyle = s.fill; c.fill(); }
      if (s.k === 'text') { c.save(); c.translate(s.x, s.y); c.rotate(s.rot * Math.PI / 180); c.fillStyle = INK; c.font = '600 ' + s.size + 'px ' + FONT; s.lines.forEach(function (t, i) { c.fillText(t, 0, (i - (s.lines.length - 1) / 2) * s.size * 1.15 + s.size * 0.35); }); c.restore(); }
    });
    c.restore();
  }
  function sheet(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; var c = k.getContext('2d'); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.fillStyle = INK; return [k, c]; }
  function picture() {
    var ns = names(); var a = sheet(1200, 1360); var c = a[1];
    if (S.title) { c.font = '700 52px ' + FONT; c.fillText(cut(S.title, 21), 600, 76); }
    c.font = '600 38px ' + FONT; c.fillText(when(view), 600, S.title ? 134 : 104);
    paint(c, outer(ns), 600, 760, 6.2); paint(c, inner(ns.length, jobs(), view), 600, 760, 6.2);
    return a[0];
  }
  function discs(blank) { // both discs side by side, for browsers that cannot print
    var n = blank || names().length; var a = sheet(2000, 1200);
    paint(a[1], blank ? empty(n, IN, R) : outer(names()), 590, 600, 6); paint(a[1], blank ? empty(n, 0, IN) : inner(n, jobs(), 0), 1580, 600, 6);
    return a[0];
  }

  // ---- paper -------------------------------------------------------------------------
  function paper(kind, n) {
    var p = $('dw-paper'); p.textContent = ''; p.className = 'is-' + kind;
    if (kind === 'table') {
      var ns = names(); var js = jobs(); var t = el('table'); var tr = el('tr'); tr.appendChild(el('th', '', T.duty));
      for (var i = 0; i < TURNS; i++) tr.appendChild(el('th', '', when(view + i)));
      var h = el('thead'); h.appendChild(tr); t.appendChild(h); var b = el('tbody');
      js.forEach(function (j, k) { var r = el('tr'); r.appendChild(el('th', '', j)); for (var q = 0; q < TURNS; q++) r.appendChild(el('td', '', ns[holder(view + q, k, ns.length, js.length)])); b.appendChild(r); });
      t.appendChild(b); p.appendChild(el('h2', '', S.title || T.sheet)); p.appendChild(t);
      if (js.length > 22) t.className = 'is-long';
      return;
    }
    [[kind === 'blank' ? empty(n, IN, R) : outer(names()), kind === 'blank' ? '' : S.title], [kind === 'blank' ? empty(n, 0, IN) : inner(names().length, jobs(), 0), '']].forEach(function (d) {
      var f = el('figure'); if (d[1]) f.appendChild(el('h2', '', d[1])); var box = el('div'); box.innerHTML = svg(d[0], ''); f.appendChild(box); p.appendChild(f);
    });
  }

  // ---- screen ------------------------------------------------------------------------
  function draw() {
    var ns = names(); var js = jobs(); var fine = ns.length > 1 && js.length > 0;
    $('dw-nn').textContent = put(T.count, { n: ns.length }); $('dw-nj').textContent = put(T.count, { n: js.length });
    $('dw-msg').textContent = !fine ? T.few : list(S.names).length > MAX || list(S.jobs).length > MAX ? T.max : '';
    ['dw-print', 'dw-table', 'dw-img', 'dw-next', 'dw-prev'].forEach(function (i) { $(i).disabled = !fine; });
    $('dw-prev').disabled = !fine || view < 1;
    $('dw-now').hidden = !fine || view === current();
    if (!fine) return;
    $('dw-when').textContent = when(view);
    var who = js.map(function (j, k) { return [j, ns[holder(view, k, ns.length, js.length)], COLORS[(js.length > ns.length ? k % ns.length : k) % COLORS.length]]; });
    $('dw-wheel').innerHTML = svg(outer(ns).concat(inner(ns.length, js, view)), T.wheel);
    var ul = $('dw-who'); ul.textContent = '';
    who.forEach(function (x) { var li = el('li'); var i = el('i'); i.style.background = S.white ? '#FFFFFF' : x[2]; li.appendChild(i); li.appendChild(el('span', '', x[0])); li.appendChild(el('b', '', x[1])); ul.appendChild(li); });
    var free = ns.length - Math.min(ns.length, js.length);
    $('dw-free').textContent = free ? put(T.free, { n: free }) : '';
  }
  function all() { $('dw-names').value = S.names; $('dw-jobs').value = S.jobs; $('dw-title').value = S.title; $('dw-start').value = S.start; $('dw-every').value = S.every; $('dw-white').checked = S.white; draw(); save(); }

  S = load(); view = current(); all();
  $('dw-names').addEventListener('input', function () { S.names = this.value; S.own = true; draw(); save(); });
  $('dw-jobs').addEventListener('input', function () { S.jobs = this.value; S.own = true; draw(); save(); });
  $('dw-title').addEventListener('input', function () { S.title = this.value.trim(); save(); });
  $('dw-start').addEventListener('change', function () { if (parse(this.value) === null) { this.value = S.start; return; } S.start = this.value; view = current(); draw(); save(); });
  $('dw-every').addEventListener('change', function () { S.every = this.value; view = current(); draw(); save(); });
  $('dw-white').addEventListener('change', function () { S.white = this.checked; draw(); save(); });
  $('dw-next').addEventListener('click', function () { view++; draw(); track('duty_wheel_turn'); });
  $('dw-prev').addEventListener('click', function () { if (view) view--; draw(); });
  $('dw-now').addEventListener('click', function () { view = current(); draw(); $('dw-next').focus({ preventScroll: true }); });
  $('dw-fill').addEventListener('click', function () {
    if (S.own && !window.confirm(T.swap)) return;
    var n = +$('dw-n').value; var a = []; for (var i = 1; i <= n; i++) a.push(put(T.no, { n: i }));
    S.names = a.join('\n'); S.own = true; all();
  });
  [].forEach.call(document.querySelectorAll('[data-ex]'), function (b) {
    b.addEventListener('click', function () {
      if (S.own && !window.confirm(T.swap)) return;
      var f = fresh(+b.dataset.ex); f.title = S.title; f.white = S.white; S = f; view = current(); all(); track('duty_wheel_example');
    });
  });
  $('dw-print').addEventListener('click', function () { paper('wheel'); track('duty_wheel_print'); window.SaveShare.print(function () { return discs(0); }); });
  $('dw-table').addEventListener('click', function () { paper('table'); track('duty_wheel_table'); window.SaveShare.print(picture); });
  $('dw-img').addEventListener('click', function () { track('duty_wheel_image'); window.SaveShare.download(window.SaveShare.png(picture()), 'duty-wheel.png'); });
  $('dw-blank').addEventListener('click', function () { var n = +$('dw-parts').value; paper('blank', n); track('duty_wheel_blank'); window.SaveShare.print(function () { return discs(n); }); });
  window.addEventListener('beforeprint', function () { if (!$('dw-paper').firstChild && !$('dw-print').disabled) paper('wheel'); });
  window.addEventListener('afterprint', function () { $('dw-paper').textContent = ''; });
  $('dw-clear').addEventListener('click', function () { if (!window.confirm(T.sure)) return; S = fresh(0); view = current(); all(); say(T.cleared); });
})();
