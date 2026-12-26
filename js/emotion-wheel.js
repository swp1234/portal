// Emotion wheel: pick a family, then the words that fit; print the wheel, a blank one, cards or a week's diary.
// Picked words and the note stay in this browser; analytics only learns which button was used, never which feeling.
(function () {
  'use strict';
  var COLORS = ['#FFE08A', '#CDE8B5', '#F9C6D3', '#FFD0A6', '#C9D3F5', '#B8DCF2', '#E0CDEF', '#F5B3A6'];
  var num = function (x) { return Math.round(x * 100) / 100; };
  // A ring segment between two radii and two angles in degrees (0 is to the right, clockwise).
  function slice(x, y, r1, r2, a, b) {
    var at = function (r, d) { d *= Math.PI / 180; return num(x + r * Math.cos(d)) + ' ' + num(y + r * Math.sin(d)); };
    return 'M' + at(r1, a) + 'L' + at(r2, a) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + at(r2, b) + 'L' + at(r1, b) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + at(r1, a) + 'Z';
  }
  if (typeof document === 'undefined') { module.exports = { COLORS: COLORS, slice: slice }; return; }

  var T = JSON.parse(document.getElementById('ew-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-emotion-wheel';
  var INK = '#242039';
  var FONT = (LANG === 'tr' ? '' : '"Noto Sans KR",') + 'system-ui,-apple-system,"Segoe UI","Malgun Gothic","Apple SD Gothic Neo","Hiragino Sans","PingFang SC","Microsoft YaHei",sans-serif';
  var $ = function (id) { return document.getElementById(id); };
  var each = function (q, f) { [].forEach.call(document.querySelectorAll(q), f); };
  var word = function (i) { return T.fams[Math.floor(i / 12)].w[i % 12]; };
  var S; var timer;

  function track(name) { if (typeof window.gtag !== 'function') return; try { window.gtag('event', name, { content_language: LANG }); } catch (e) {} }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(text) { var b = $('ew-toast'); b.textContent = text; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 4000); }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  function load() {
    var f = { v: 1, fam: 0, all: false, picks: [], note: '', white: false };
    try {
      var o = JSON.parse(localStorage.getItem(KEY)); if (!o || o.v !== 1 || !Array.isArray(o.picks)) return f;
      f.picks = o.picks.filter(function (x, i, a) { return x === Math.floor(x) && x >= 0 && x < 96 && a.indexOf(x) === i; });
      if (typeof o.note === 'string') f.note = o.note.slice(0, 300);
      if ([0, 1, 2, 3, 4, 5, 6, 7].indexOf(o.fam) >= 0) f.fam = o.fam;
      f.all = o.all === true; f.white = o.white === true;
    } catch (e) {}
    return f;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { $('ew-saved').textContent = T.nosave; } }

  // ---- the full wheel: millimetres on a square of 190 ----------------------------------
  var pen = document.createElement('canvas').getContext('2d');
  var RINGS = [{ a: 5, b: 34, n: 8, o: 1, size: 5.4, bold: 700 }, { a: 34, b: 64, n: 32, o: 0.7, size: 4, bold: 700 }, { a: 64, b: 94.5, n: 64, o: 0.4, size: 3.7, bold: 500 }];
  function cells(blank) {
    var out = [];
    RINGS.forEach(function (R, k) {
      for (var i = 0; i < R.n; i++) {
        var step = 360 / R.n; var fam = Math.floor(i * 8 / R.n); var from = i * step - 112.5; var s = '';
        // Every group of three is one word of the middle ring and the two outside it.
        if (!k) s = T.fams[i].n; else if (!blank) s = k === 1 ? T.fams[fam].w[i % 4 * 3][0] : T.fams[fam].w[(i >> 1) % 4 * 3 + 1 + i % 2][0];
        pen.font = R.bold + ' 100px ' + FONT;
        var room = R.b - R.a - (k ? 2.4 : 7);
        out.push({ d: slice(95, 95, R.a, R.b, from, from + step), fill: COLORS[fam], o: R.o, s: s, at: from + step / 2, r: (R.a + R.b) / 2 + (k ? 0 : 2), bold: R.bold, size: Math.min(R.size, s ? room / (pen.measureText(s).width / 100) : R.size) });
      }
    });
    return out;
  }
  // Words read outwards on the right half and inwards on the left, so none is upside down.
  function place(c) { var a = c.at * Math.PI / 180; return { x: num(95 + c.r * Math.cos(a)), y: num(95 + c.r * Math.sin(a)), turn: num(Math.cos(a) < -1e-6 ? c.at + 180 : c.at) }; }
  function wheelSvg(blank) {
    return '<svg viewBox="0 0 190 190" aria-hidden="true">' + cells(blank).map(function (c) {
      var p = place(c);
      return '<path d="' + c.d + '" fill="' + (S.white ? '#FFFFFF' : c.fill) + '" fill-opacity="' + c.o + '" stroke="' + INK + '" stroke-width=".3"/>' + (c.s ? '<text transform="translate(' + p.x + ' ' + p.y + ') rotate(' + p.turn + ')" y="' + num(c.size * 0.35) + '" font-size="' + num(c.size) + '" font-weight="' + c.bold + '" text-anchor="middle" fill="' + INK + '">' + esc(c.s) + '</text>' : '');
    }).join('') + '</svg>';
  }
  function wheelPic(blank) {
    var k = document.createElement('canvas'); k.width = k.height = 2280; var c = k.getContext('2d'); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 2280, 2280); c.scale(12, 12);
    c.strokeStyle = INK; c.lineWidth = 0.3; c.textAlign = 'center';
    cells(blank).forEach(function (x) {
      var p = place(x); var shape = new Path2D(x.d); c.globalAlpha = x.o; c.fillStyle = S.white ? '#FFFFFF' : x.fill; c.fill(shape); c.globalAlpha = 1; c.stroke(shape);
      if (!x.s) return; c.save(); c.translate(p.x, p.y); c.rotate(p.turn * Math.PI / 180); c.fillStyle = INK; c.font = x.bold + ' ' + x.size + 'px ' + FONT; c.fillText(x.s, 0, x.size * 0.35); c.restore();
    });
    return k;
  }

  // ---- the picture of what was picked ----------------------------------------------------
  function lines(c, text, w) {
    var out = [];
    text.split(/\r?\n/).forEach(function (row) {
      var left = row.trim();
      while (left) {
        var k = left.length; while (k > 1 && c.measureText(left.slice(0, k)).width > w) k--;
        if (k < left.length) { var gap = left.lastIndexOf(' ', k); if (gap > 0) k = gap; }
        out.push(left.slice(0, k).trim()); left = left.slice(k).trim();
      }
    });
    return out;
  }
  function card() {
    var k = document.createElement('canvas'); var c = k.getContext('2d'); var x; var y; var at = [];
    k.width = 1080; c.font = '700 44px ' + FONT; x = 80; y = 210;
    S.picks.forEach(function (i) { var w = Math.min(920, c.measureText(word(i)[0]).width + 64); if (x + w > 1000) { x = 80; y += 104; } at.push([i, x, y, w]); x += w + 20; });
    if (at.length) y += 104;
    c.font = '400 38px ' + FONT; var note = lines(c, S.note, 920); y += 40;
    k.height = Math.max(1080, y + note.length * 58 + 90); c = k.getContext('2d');
    c.fillStyle = '#FBFAF5'; c.fillRect(0, 0, 1080, k.height); c.fillStyle = INK; c.font = '700 60px ' + FONT; c.fillText(T.cardT, 80, 140);
    at.forEach(function (p) { c.fillStyle = COLORS[Math.floor(p[0] / 12)]; c.beginPath(); if (c.roundRect) c.roundRect(p[1], p[2], p[3], 84, 42); else c.rect(p[1], p[2], p[3], 84); c.fill(); c.fillStyle = INK; c.font = '700 44px ' + FONT; c.fillText(word(p[0])[0], p[1] + 32, p[2] + 58, p[3] - 64); });
    c.font = '400 38px ' + FONT; note.forEach(function (s, i) { c.fillText(s, 80, y + 38 + i * 58); });
    c.fillStyle = '#625F70'; c.font = '400 30px ' + FONT; c.fillText('dopabrain.com', 80, k.height - 50);
    return k;
  }

  // ---- paper -------------------------------------------------------------------------------
  function paper(kind) {
    var p = $('ew-paper'); p.textContent = ''; var f; var g; var i;
    if (kind < 2) { f = el('section'); f.appendChild(el('h2', '', T.h1)); g = el('div', 'ew-full'); g.innerHTML = wheelSvg(kind === 1); f.appendChild(g); p.appendChild(f); return; }
    if (kind === 2) {
      for (i = 0; i < 96; i++) {
        if (i % 16 === 0) { f = el('section', 'ew-cards'); p.appendChild(f); }
        g = el('div', 'ew-card'); var fam = Math.floor(i / 12); g.style.borderTopColor = S.white ? '#999999' : COLORS[fam];
        g.appendChild(el('small', '', T.fams[fam].n)); g.appendChild(el('b', '', word(i)[0])); g.appendChild(el('span', '', word(i)[1])); f.appendChild(g);
      }
      return;
    }
    f = el('section'); f.appendChild(el('h2', '', T.diary[0])); g = el('table'); var tr = el('tr'); T.diary[1].forEach(function (x) { tr.appendChild(el('th', '', x)); }); g.appendChild(tr);
    for (i = 0; i < 7; i++) { tr = el('tr'); T.diary[1].forEach(function () { tr.appendChild(el('td')); }); g.appendChild(tr); }
    f.appendChild(g); p.appendChild(f);
  }

  // ---- screen -------------------------------------------------------------------------------
  function draw() {
    each('[data-fam]', function (g) { g.setAttribute('aria-pressed', String(!S.all && +g.dataset.fam === S.fam)); });
    $('ew-mark').setAttribute('d', S.all ? '' : document.querySelector('[data-fam="' + S.fam + '"] path').getAttribute('d'));
    each('[data-list]', function (s) { s.hidden = !S.all && +s.dataset.list !== S.fam; });
    each('[data-w]', function (b) { b.setAttribute('aria-pressed', String(S.picks.indexOf(+b.dataset.w) >= 0)); });
    $('ew-all').textContent = S.all ? T.less : T.all;
    var u = $('ew-chips'); u.textContent = '';
    S.picks.forEach(function (i) {
      var b = el('button', 'ew-chip', word(i)[0]); b.type = 'button'; b.style.background = COLORS[Math.floor(i / 12)]; b.setAttribute('aria-label', word(i)[0] + ' ' + T.remove);
      b.addEventListener('click', function () { flip(i); var n = u.querySelector('button') || $('ew-note'); n.focus({ preventScroll: true }); });
      var li = el('li'); li.appendChild(b); u.appendChild(li);
    });
    $('ew-none').hidden = !!S.picks.length;
    $('ew-img').disabled = $('ew-copy').disabled = !S.picks.length && !S.note.trim();
  }
  function flip(i) { var k = S.picks.indexOf(i); if (k < 0) S.picks.push(i); else S.picks.splice(k, 1); draw(); save(); }
  function family(i) {
    S.fam = i; S.all = false; draw(); save(); track('emotion_wheel_family');
    var w = $('ew-words'); if (w.getBoundingClientRect().top > window.innerHeight - 260) w.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  S = load(); $('ew-note').value = S.note; $('ew-white').checked = S.white; draw();
  each('[data-fam]', function (g) {
    g.addEventListener('click', function () { family(+g.dataset.fam); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); family(+g.dataset.fam); } });
  });
  each('[data-w]', function (b) { b.addEventListener('click', function () { flip(+b.dataset.w); }); });
  $('ew-all').addEventListener('click', function () { S.all = !S.all; draw(); save(); });
  $('ew-note').addEventListener('input', function () { S.note = this.value; $('ew-img').disabled = $('ew-copy').disabled = !S.picks.length && !S.note.trim(); save(); });
  $('ew-white').addEventListener('change', function () { S.white = this.checked; save(); });
  $('ew-img').addEventListener('click', function () { track('emotion_wheel_image'); window.SaveShare.download(window.SaveShare.png(card()), 'emotion.png'); });
  $('ew-save').addEventListener('click', function () { track('emotion_wheel_save'); window.SaveShare.download(window.SaveShare.png(wheelPic(false)), 'emotion-wheel.png'); });
  $('ew-copy').addEventListener('click', function () {
    track('emotion_wheel_copy');
    window.SaveShare.copy([S.picks.map(function (i) { return word(i)[0]; }).join(', '), S.note.trim()].filter(Boolean).join('\n')).then(function (ok) { if (ok) say(T.copied); });
  });
  $('ew-clear').addEventListener('click', function () { if ((S.picks.length || S.note) && !window.confirm(T.sure)) return; S.picks = []; S.note = ''; $('ew-note').value = ''; draw(); save(); });
  each('[data-print]', function (b) { b.addEventListener('click', function () { var k = +b.dataset.print; paper(k); track('emotion_wheel_print'); window.SaveShare.print(k < 2 ? function () { return wheelPic(k === 1); } : null); }); });
  window.addEventListener('beforeprint', function () { if (!$('ew-paper').firstChild) paper(0); });
  window.addEventListener('afterprint', function () { $('ew-paper').textContent = ''; });
})();
