// Yut Nori board to print: own words in any space, one sheet or a poster of 4 or 9, markers and a sheet of house rules.
// What is typed stays in this browser; analytics only learns which button was used.
(function (root) {
  'use strict';
  // Millimetres on a board of 190. 0 is start and finish, 1-19 the outer path (counterclockwise), 5, 10, 15 the corners, 22 the middle.
  var spots = [[170, 170], [170, 140], [170, 110], [170, 80], [170, 50], [170, 20], [140, 20], [110, 20], [80, 20], [50, 20], [20, 20], [20, 50], [20, 80], [20, 110], [20, 140], [20, 170], [50, 170], [80, 170], [110, 170], [140, 170],
    [144, 46], [119.5, 70.5], [95, 95], [70.5, 119.5], [46, 144], [46, 46], [70.5, 70.5], [119.5, 119.5], [144, 144]];
  var LINES = [[0, 5], [5, 10], [10, 15], [15, 0], [5, 15], [10, 0]];
  if (typeof document === 'undefined') { module.exports = { spots: spots, LINES: LINES }; return; }

  var T = JSON.parse(document.getElementById('yb-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-yut-board';
  var INK = '#242039'; var MAX = 30;
  var COLORS = ['#FFE9A8', '#BFE3D0', '#F9CCD6', '#CFE0FA', '#FFD9BC', '#E0D6F7'];
  var TEAMS = ['#F9CCD6', '#CFE0FA', '#BFE3D0', '#FFE9A8'];
  var FONT = '"Noto Sans KR",system-ui,-apple-system,"Segoe UI","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
  var BIG = [0, 5, 10, 15, 22];
  var $ = function (id) { return document.getElementById(id); };
  var S = null; var now = 0; var timer;

  function track(name) { if (typeof window.gtag !== 'function') return; try { window.gtag('event', name, { content_language: LANG }); } catch (e) {} }
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(text) { var b = $('yb-toast'); b.textContent = text; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 4000); }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var tidy = function (s) { return s.replace(/\s+/g, ' ').trim().slice(0, MAX); };
  var list = function (s) { return s.split(/\r?\n/).map(tidy).filter(Boolean); };

  // ---- what is kept ----------------------------------------------------------------
  function fresh() { return { v: 1, set: 0, list: T.pools[0].join('\n'), own: false, n: 12, cells: {}, size: 1, tok: true, rule: true, white: false, rules: T.rules0.slice() }; }
  function load() {
    var f = fresh();
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (!o || o.v !== 1 || typeof o.list !== 'string' || typeof o.cells !== 'object' || !o.cells) return f;
      f.list = o.list.slice(0, 3000); f.own = !!o.own; f.set = o.set >= 0 && o.set <= T.pools.length ? +o.set : 0;
      if ([4, 6, 8, 10, 12, 16, 20, 28].indexOf(o.n) >= 0) f.n = o.n;
      for (var i = 1; i < 29; i++) if (typeof o.cells[i] === 'string' && tidy(o.cells[i])) f.cells[i] = tidy(o.cells[i]);
      if ([1, 2, 3].indexOf(o.size) >= 0) f.size = o.size;
      f.tok = o.tok !== false; f.rule = o.rule !== false; f.white = !!o.white;
      if (Array.isArray(o.rules)) f.rules = f.rules.map(function (d, k) { return o.rules[k] === 0 || o.rules[k] === 1 ? o.rules[k] : d; });
    } catch (e) {}
    return f;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { $('yb-saved').textContent = T.nosave; } }
  function filled() { return Object.keys(S.cells).length; }

  // ---- words inside a circle ----------------------------------------------------------
  var pen = document.createElement('canvas').getContext('2d'); pen.font = '600 100px ' + FONT;
  var wide = function (s) { return pen.measureText(s).width / 100; };
  // A Korean counting word ("한 번") stays with what it counts.
  // Breaks `s` into lines that fit a circle of radius r at this size, or null. `any`: also inside a word.
  function wrap(s, r, size, any) {
    for (var n = 1; n < 7; n++) {
      var left = s; var out = [];
      for (var i = 0; i < n && left; i++) {
        var y = Math.abs(i - (n - 1) / 2) * size * 1.18 + size * 0.5; if (y >= r) { out = null; break; }
        var room = 2 * Math.sqrt(r * r - y * y) / size; var k = left.length;
        while (k > 0 && (wide(left.slice(0, k).trim()) > room || (!any && k < left.length && (left[k] !== ' ' && left[k - 1] !== ' ' || /(^| )[한두세네다] ?$/.test(left.slice(0, k)))))) k--;
        if (!k) { out = null; break; }
        out.push(left.slice(0, k).trim()); left = left.slice(k).trim();
      }
      if (out && !left && out.length === n) return out;
    }
    return null;
  }
  function fit(s, r) {
    var size; var a;
    for (size = 6; size >= 2.8; size -= 0.2) if ((a = wrap(s, r, size, false))) return { size: size, lines: a };
    for (size = 3.6; size >= 1.6; size -= 0.2) if ((a = wrap(s, r, size, true))) return { size: size, lines: a };
    return { size: 1.6, lines: [s] };
  }

  // ---- the board as a list of shapes: SVG on screen and paper, canvas for the picture ----
  function shapes() {
    var out = LINES.map(function (l) { return { k: 'line', a: spots[l[0]], b: spots[l[1]] }; });
    spots.forEach(function (p, i) {
      var big = BIG.indexOf(i) >= 0; var r = big ? 15 : 12.2; var s = i ? S.cells[i] : T.start;
      out.push({ k: 'circle', x: p[0], y: p[1], r: r, w: 0.9, fill: S.white || !s ? '#FFFFFF' : i ? COLORS[i % COLORS.length] : '#E0D6F7' });
      if (big) out.push({ k: 'circle', x: p[0], y: p[1], r: r - 1.6, w: 0.4 });
      if (s) { var f = fit(s, r - (big ? 2.6 : 1.2)); out.push({ k: 'text', x: p[0], y: p[1], size: f.size, lines: f.lines }); }
    });
    return out;
  }
  var num = function (x) { return Math.round(x * 100) / 100; };
  function svg(list, box, label) {
    return '<svg viewBox="' + box.map(num).join(' ') + '" ' + (label ? 'role="img" aria-label="' + esc(label) + '"' : 'aria-hidden="true"') + '>' + list.map(function (s) {
      if (s.k === 'line') return '<path d="M' + s.a.join(' ') + 'L' + s.b.join(' ') + '" stroke="' + INK + '" stroke-width="1"/>';
      if (s.k === 'circle') return '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.r + '" fill="' + (s.fill || 'none') + '" stroke="' + INK + '" stroke-width="' + s.w + '"/>';
      return '<g>' + s.lines.map(function (t, i) { return '<text x="' + s.x + '" y="' + num(s.y + (i - (s.lines.length - 1) / 2) * s.size * 1.18 + s.size * 0.35) + '" font-size="' + num(s.size) + '" font-weight="600" text-anchor="middle" fill="' + INK + '">' + esc(t) + '</text>'; }).join('') + '</g>';
    }).join('') + '</svg>';
  }
  function picture() {
    var k = document.createElement('canvas'); k.width = k.height = 1900; var c = k.getContext('2d'); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 1900, 1900); c.scale(10, 10); c.strokeStyle = INK; c.textAlign = 'center';
    shapes().forEach(function (s) {
      c.beginPath(); c.lineWidth = s.w || 1;
      if (s.k === 'line') { c.moveTo(s.a[0], s.a[1]); c.lineTo(s.b[0], s.b[1]); c.stroke(); return; }
      if (s.k === 'circle') { c.arc(s.x, s.y, s.r, 0, 7); if (s.fill) { c.fillStyle = s.fill; c.fill(); } c.stroke(); return; }
      c.fillStyle = INK; c.font = '600 ' + s.size + 'px ' + FONT; s.lines.forEach(function (t, i) { c.fillText(t, s.x, s.y + (i - (s.lines.length - 1) / 2) * s.size * 1.18 + s.size * 0.35); });
    });
    return k;
  }

  // ---- paper -----------------------------------------------------------------------
  function sticks(up, dot) { // `up` sticks lie flat side up; the dotted one is the last of them
    var s = ''; for (var i = 0; i < 4; i++) { var flat = i < up; var x = 1 + i * 8; s += '<rect x="' + x + '" y="1" width="6" height="26" rx="3" fill="' + (flat ? '#FFFFFF' : '#8A6B4A') + '" stroke="' + INK + '" stroke-width=".7"/>' + (flat ? '' : '<path d="M' + (x + 1.7) + ' 8l2.6 2.6m0-2.6l-2.6 2.6M' + (x + 1.7) + ' 17l2.6 2.6m0-2.6l-2.6 2.6" stroke="#FFFFFF" stroke-width=".6"/>') + (dot && i === up - 1 ? '<circle cx="' + (x + 3) + '" cy="14" r="1.4" fill="' + INK + '"/>' : ''); }
    return '<svg viewBox="0 0 32 28" aria-hidden="true">' + s + '</svg>';
  }
  function sheetRules() {
    var f = el('section', 'yb-p yb-rules'); f.appendChild(el('h2', '', T.sheetT));
    var g = el('div', 'yb-throws'); var ts = T.throws.map(function (t, i) { return [t, i === 4 ? 0 : i + 1, false]; }); if (S.rules[0]) ts.push([T.back, 1, true]);
    ts.forEach(function (t) { var d = el('div'); var b = el('div'); b.innerHTML = sticks(t[1], t[2]); d.appendChild(b); d.appendChild(el('b', '', t[0][0])); d.appendChild(el('span', '', t[0][1])); g.appendChild(d); });
    f.appendChild(g); if (S.rules[0]) f.appendChild(el('p', '', T.backN));
    var u = el('ul'); T.basics.forEach(function (x) { u.appendChild(el('li', '', x)); }); f.appendChild(u);
    f.appendChild(el('h3', '', T.houseT)); var dl = el('dl');
    T.rules.forEach(function (r, i) { if (i === 1 && !S.rules[0]) return; if (i === 6 && !filled()) return; dl.appendChild(el('dt', '', r[0])); dl.appendChild(el('dd', '', r[1][S.rules[i]])); });
    f.appendChild(dl); return f;
  }
  function sheetMarkers() {
    var f = el('section', 'yb-p yb-toks'); f.appendChild(el('h2', '', T.tokT)); f.appendChild(el('p', '', T.tokN)); var g = el('div', 'yb-tokg');
    var sign = ['<circle cx="13" cy="13" r="6"/>', '<path d="M13 6l7 12.4H6z"/>', '<rect x="7.5" y="7.5" width="11" height="11"/>', '<path d="M13 5.5l2.3 5 5.4.6-4 3.7 1.1 5.4-4.8-2.7-4.8 2.7 1.1-5.4-4-3.7 5.4-.6z"/>'];
    for (var i = 0; i < 16; i++) { var d = el('div'); d.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12.5" fill="' + (S.white ? '#FFFFFF' : TEAMS[i >> 2]) + '" stroke="' + INK + '" stroke-width=".5"/><g fill="' + INK + '">' + sign[i >> 2] + '</g></svg>'; g.appendChild(d); }
    f.appendChild(g); return f;
  }
  function paper() {
    var p = $('yb-paper'); p.textContent = ''; var n = S.size; var w = 190 / n; var all = shapes();
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      var f = el('section', 'yb-p'); var b = el('div', 'yb-sheet' + (n > 1 ? ' is-part' : '')); b.innerHTML = svg(all, [c * w, r * w, w, w], ''); f.appendChild(b);
      if (n > 1) f.appendChild(el('p', '', put(T.tile, { r: r + 1, c: c + 1 }))); p.appendChild(f);
    }
    if (S.tok) p.appendChild(sheetMarkers());
    if (S.rule) p.appendChild(sheetRules());
  }

  // ---- screen ------------------------------------------------------------------------
  function draw() {
    $('yb-svg').innerHTML = svg(shapes(), [0, 0, 190, 190], T.board);
    [].forEach.call($('yb-hits').children, function (b, k) { var i = k + 1; b.setAttribute('aria-label', put(T.cellN, { n: i }) + ': ' + (S.cells[i] || T.none)); b.setAttribute('aria-pressed', String(i === now)); });
    [].forEach.call(document.querySelectorAll('[data-set]'), function (b) { b.setAttribute('aria-pressed', String(+b.dataset.set === S.set)); });
    $('yb-mis').hidden = !S.set;
  }
  function pick(i) {
    now = i; $('yb-pick').hidden = !!i; $('yb-cell').hidden = !i;
    if (i) { $('yb-inl').textContent = put(T.cellL, { n: i }); $('yb-in').value = S.cells[i] || ''; }
    draw();
  }
  function place() {
    var a = list(S.list); var at = []; var i; var j; var x; S.cells = {};
    for (i = 1; i < 29; i++) at.push(i);
    [a, at].forEach(function (q) { for (i = q.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); x = q[i]; q[i] = q[j]; q[j] = x; } });
    if (a.length) for (i = 0; i < S.n; i++) S.cells[at[i]] = a[i % a.length];
    S.own = false; pick(0); save();
  }
  function all() {
    $('yb-list').value = S.list; $('yb-n').value = S.n; $('yb-size').value = S.size; $('yb-tok').checked = S.tok; $('yb-rule').checked = S.rule; $('yb-white').checked = S.white;
    [].forEach.call(document.querySelectorAll('[data-rule]'), function (s) { s.value = S.rules[+s.dataset.rule]; }); pick(0);
  }
  function sure() { return !S.own || window.confirm(T.swap); }

  for (var h = 1; h < 29; h++) (function (i) { var b = el('button'); b.type = 'button'; b.style.left = num(spots[i][0] / 1.9) + '%'; b.style.top = num(spots[i][1] / 1.9) + '%'; b.addEventListener('click', function () { pick(i); $('yb-in').focus({ preventScroll: true }); }); $('yb-hits').appendChild(b); })(h);
  S = load(); all(); save();
  $('yb-in').addEventListener('input', function () { var s = tidy(this.value); if (s) S.cells[now] = s; else delete S.cells[now]; S.own = true; draw(); save(); });
  $('yb-in').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { track('yut_board_write'); this.blur(); } });
  $('yb-del').addEventListener('click', function () { delete S.cells[now]; $('yb-in').value = ''; draw(); save(); });
  [].forEach.call(document.querySelectorAll('[data-set]'), function (b) { b.addEventListener('click', function () {
    if (!sure()) return; S.set = +b.dataset.set; track('yut_board_set');
    if (!S.set) { S.cells = {}; S.own = false; pick(0); save(); return; }
    S.list = T.pools[S.set - 1].join('\n'); $('yb-list').value = S.list; place();
  }); });
  $('yb-list').addEventListener('input', function () { S.list = this.value; save(); });
  $('yb-n').addEventListener('change', function () { if (!sure()) { this.value = S.n; return; } S.n = +this.value; place(); });
  $('yb-place').addEventListener('click', function () { if (sure()) { place(); track('yut_board_shuffle'); } });
  $('yb-size').addEventListener('change', function () { S.size = +this.value; save(); });
  [['yb-tok', 'tok'], ['yb-rule', 'rule'], ['yb-white', 'white']].forEach(function (x) { $(x[0]).addEventListener('change', function () { S[x[1]] = this.checked; draw(); save(); }); });
  [].forEach.call(document.querySelectorAll('[data-rule]'), function (s) { s.addEventListener('change', function () { S.rules[+s.dataset.rule] = +s.value; save(); }); });
  $('yb-print').addEventListener('click', function () { paper(); track('yut_board_print'); window.SaveShare.print(picture); });
  $('yb-img').addEventListener('click', function () { track('yut_board_image'); window.SaveShare.download(window.SaveShare.png(picture()), 'yut-board.png'); });
  window.addEventListener('beforeprint', function () { if (!$('yb-paper').firstChild) paper(); });
  window.addEventListener('afterprint', function () { $('yb-paper').textContent = ''; });
  $('yb-clear').addEventListener('click', function () { if (!window.confirm(T.sure)) return; S = fresh(); all(); save(); say(T.cleared); });
})(this);
