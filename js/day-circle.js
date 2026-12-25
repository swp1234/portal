// Round day planner. The title and activities stay in this browser; analytics only learns which button was used.
// An activity has a start time only and lasts until the next one starts, so a day never has gaps or overlaps.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('dc-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-day-circle';
  var DAY = 1440;
  var MAX = 24;
  var INK = '#242039';
  var COLORS = ['#FFE9A8', '#BFE3D0', '#F9CCD6', '#CFE0FA', '#FFD9BC', '#E0D6F7', '#D9E8A8', '#BFE6EA', '#F3D3EE', '#E6DCC8', '#C9D3F2', '#FFC9B8',
    '#C4E8B0', '#F0998F', '#9CC3DE', '#D9B98C', '#B9A6E6', '#8FD0C4', '#F2C27E', '#C4C2CC', '#EFA9C4', '#8FADEB', '#C9CF8E', '#E3B8E8']; // as many as MAX, so no two activities share one
  var FONT = '"Noto Sans KR","Noto Sans SC","Noto Sans JP",system-ui,-apple-system,"Segoe UI","Microsoft YaHei","PingFang SC","Hiragino Sans",sans-serif';
  var $ = function (id) { return document.getElementById(id); };
  var S = null;
  var last = null; // the activity touched last; a new one goes after it
  var toastTimer;
  var cutAt = 0; // when an activity was last deleted

  function track(name) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, { content_language: LANG }); } catch (e) {}
  }
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(text, undo) {
    var box = $('dc-toast');
    box.textContent = text;
    if (undo) { var b = el('button', '', T.undo); b.type = 'button'; b.addEventListener('click', undo); box.appendChild(b); }
    box.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hush, undo ? 10000 : 4000);
  }
  function hush() { $('dc-toast').classList.remove('is-on'); }
  // Deleting moves the next row under the finger, so a second quick tap must not count.
  function quick() { return Date.now() - cutAt < 350; }
  var mins = function (s) { var m = /^(\d\d):(\d\d)/.exec(s || ''); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var clock = function (m) { return two(Math.floor(m / 60)) + ':' + two(m % 60); };
  function long(m) {
    var h = Math.floor(m / 60); var r = m % 60; var out = [];
    if (h) out.push(put(T.hm[0], { h: h }));
    if (r || !h) out.push(put(T.hm[1], { m: r }));
    return out.join(T.hm[2]);
  }
  // Example -1 is the empty plan: one activity without a name fills the day.
  function example(i) { return i < 0 ? [{ t: 480, n: '' }] : T.ex[i].map(function (x) { return { t: mins(x[0]), n: x[1] }; }); }
  function fresh() { return { v: 1, title: '', face: 0, white: false, ex: 0, rows: example(0), own: false }; }
  function known(i) { return i === -1 || T.ex[i] ? i : 0; }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (o && o.v === 1 && Array.isArray(o.rows) && o.rows.length && o.rows.length <= MAX && o.rows.every(function (r) { return r && Number.isInteger(r.t) && r.t >= 0 && r.t < DAY && typeof r.n === 'string'; })) {
        return { v: 1, title: String(o.title || '').slice(0, 40), face: o.face ? 1 : 0, white: !!o.white, ex: known(o.ex),
          // An example nobody changed is shown in the language of the page, not in the one it was first opened in.
          rows: o.own ? o.rows.map(function (r) { return { t: r.t, n: r.n.slice(0, 30) }; }) : example(known(o.ex)), own: !!o.own };
      }
    } catch (e) {}
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { $('dc-saved').textContent = T.nosave; } }

  // ---- the day -----------------------------------------------------------------
  function sorted() { return S.rows.slice().sort(function (a, b) { return a.t - b.t; }); }
  // The last activity runs past midnight to the first one, so `to` can be more than a day.
  function parts() {
    var r = sorted(); var names = []; var out = [];
    r.forEach(function (x) { var n = x.n.trim(); if (n && names.indexOf(n) < 0) names.push(n); });
    r.forEach(function (x, i) {
      var to = i + 1 < r.length ? r[i + 1].t : r[0].t + DAY;
      var n = x.n.trim();
      if (to > x.t) out.push({ from: x.t, to: to, n: n, row: x, color: n ? COLORS[names.indexOf(n)] : '#FFFFFF' });
    });
    return out;
  }

  // ---- drawing: one list of shapes, shown as SVG on screen and paper and painted on a canvas for the picture ----
  var wide = function (s) { var w = 0; for (var i = 0; i < s.length; i++) w += s.charCodeAt(i) > 0x2E7F ? 1 : /[A-Z0-9mwMW]/.test(s[i]) ? 0.66 : /[ il.,:;'|!tfj]/.test(s[i]) ? 0.32 : 0.56; return w; };
  function lines(s) { // one or two lines, broken near the middle at a space or after a comma
    var best = [s]; var len = wide(s);
    for (var i = 1; i < s.length; i++) {
      if (!/[\s、，,·/]/.test(s[i - 1])) continue;
      var a = s.slice(0, i).trim(); var b = s.slice(i).trim();
      if (a && b && Math.max(wide(a), wide(b)) < len) { len = Math.max(wide(a), wide(b)); best = [a, b]; }
    }
    return best;
  }
  function cut(s, max) { if (wide(s) <= max) return s; while (s.length > 1 && wide(s) + 1 > max) s = s.slice(0, -1); return s.trim() + '…'; }
  // start and span in minutes: 0/1440 for the whole day, 0/720 and 720/720 for the two clocks. Centre 0,0 and radius 400.
  function dial(start, span, blank) {
    var out = []; var R = 400;
    var ang = function (m) { return (m - start) / span * 2 * Math.PI; };
    var at = function (m, r) { return [r * Math.sin(ang(m)), -r * Math.cos(ang(m))]; };
    var list = [];
    if (!blank) parts().forEach(function (p) {
      [0, -DAY].forEach(function (d) {
        var a = Math.max(p.from + d, start); var b = Math.min(p.to + d, start + span);
        if (b > a) list.push({ a: a, b: b, p: p });
      });
    });
    // The whole day is one circle, so a night drawn in two pieces is put back together.
    if (span === DAY && list.length > 1) {
      var tail = list.filter(function (x) { return x.b === DAY; })[0]; var head = list.filter(function (x) { return x.a === 0; })[0];
      if (tail && head && tail !== head && tail.p === head.p) { tail.b = DAY + head.b; list.splice(list.indexOf(head), 1); }
    }
    out.push({ k: 'disc', r: R, fill: '#FFFFFF' });
    list.forEach(function (x) { out.push({ k: 'wedge', r: R, a: ang(x.a), b: ang(x.b), whole: x.b - x.a >= span, fill: S.white ? '#FFFFFF' : x.p.color, row: S.rows.indexOf(x.p.row), tip: clock(x.p.from) + ' ' + (x.p.n || T.free) }); });
    if (list.length > 1) list.forEach(function (x) { out.push({ k: 'line', a: [0, 0], b: at(x.a, R), w: 3 }); });
    if (blank) for (var g = 0; g < span; g += 60) out.push({ k: 'line', a: at(start + g, 40), b: at(start + g, R), w: 1, stroke: '#C9C6D2' });
    out.push({ k: 'ring', r: R, w: 5 });
    var step = span === DAY ? 30 : 15;
    for (var m = 0; m < span; m += step) { var full = m % 60 === 0; out.push({ k: 'line', a: at(start + m, R), b: at(start + m, R + (full ? 16 : 8)), w: full ? 4 : 2 }); }
    for (var h = 0; h < span / 60; h++) {
      var pos = at(start + h * 60, R + 42); var big = span !== DAY || h % 6 === 0;
      out.push({ k: 'text', x: pos[0], y: pos[1], s: String(span === DAY ? h : h || 12), size: span === DAY ? (big ? 36 : 28) : 40, bold: big });
    }
    list.forEach(function (x) {
      var name = x.p.n; if (!name) return;
      var sweep = ang(x.b) - ang(x.a); var mid = (x.a + x.b) / 2; var a = ang(mid);
      if (x.b - x.a >= span) { out.push({ k: 'text', x: 0, y: 0, s: cut(name, 16), size: 40, bold: true }); return; }
      if (sweep >= 0.7) { // wide enough to read straight
        var r = sweep > 2.4 ? 200 : 255; var c = at(mid, r);
        var ls = lines(name); var room = Math.min(2 * r * Math.sin(Math.min(sweep, Math.PI) / 2) * 0.92, 300);
        var size = Math.min(38, room / Math.max.apply(null, ls.map(wide)));
        if (size >= 24) { ls.forEach(function (s, i) { out.push({ k: 'text', x: c[0], y: c[1] + (i - (ls.length - 1) / 2) * size * 1.2, s: s, size: size, bold: true }); }); return; }
      }
      // Narrow: written along the radius and never upside down. Two lines when the slice is thick enough.
      var thick = 2 * 270 * Math.sin(Math.min(sweep, 3) / 2); var long2 = lines(name);
      var one = Math.min(32, thick * 0.78, 262 / wide(name));
      var twoL = long2.length === 2 ? Math.min(32, thick * 0.4, 262 / Math.max(wide(long2[0]), wide(long2[1]))) : 0;
      var use = twoL > one ? long2 : [name]; var sz = Math.max(twoL, one);
      if (thick < 14) return; // ten minutes: the list still names it
      if (sz < 20 && thick * 0.78 >= 20) { sz = 20; use = [cut(name, 262 / 20)]; }
      var deg = a * 180 / Math.PI - 90; var flip = Math.sin(a) < 0; var q = at(mid, 252);
      use.forEach(function (s, i) { var off = (i - (use.length - 1) / 2) * sz * 1.15; var rad = (flip ? deg + 180 : deg) * Math.PI / 180; out.push({ k: 'text', x: q[0] - off * Math.sin(rad), y: q[1] + off * Math.cos(rad), s: s, size: sz, bold: true, turn: flip ? deg + 180 : deg }); });
    });
    return out;
  }
  function svg(shapes, label) {
    var NS = 'http://www.w3.org/2000/svg';
    var root = document.createElementNS(NS, 'svg');
    var add = function (tag, o) { var e = document.createElementNS(NS, tag); for (var k in o) e.setAttribute(k, o[k]); root.appendChild(e); return e; };
    root.setAttribute('viewBox', '-475 -475 950 950'); root.setAttribute('role', 'img'); root.setAttribute('aria-label', label);
    shapes.forEach(function (s) {
      if (s.k === 'disc') add('circle', { r: s.r, fill: s.fill });
      else if (s.k === 'wedge' && s.whole) add('circle', { r: s.r, fill: s.fill, 'data-row': s.row });
      else if (s.k === 'wedge') {
        var p = function (a) { return (s.r * Math.sin(a)).toFixed(2) + ' ' + (-s.r * Math.cos(a)).toFixed(2); };
        var e = add('path', { d: 'M0 0L' + p(s.a) + 'A' + s.r + ' ' + s.r + ' 0 ' + (s.b - s.a > Math.PI ? 1 : 0) + ' 1 ' + p(s.b) + 'z', fill: s.fill, 'data-row': s.row });
        e.appendChild(document.createElementNS(NS, 'title')).textContent = s.tip;
      } else if (s.k === 'ring') add('circle', { r: s.r, fill: 'none', stroke: INK, 'stroke-width': s.w });
      else if (s.k === 'line') add('line', { x1: s.a[0], y1: s.a[1], x2: s.b[0], y2: s.b[1], stroke: s.stroke || INK, 'stroke-width': s.w, 'stroke-linecap': 'round' });
      else {
        var t = add('text', { x: s.x.toFixed(2), y: s.y.toFixed(2), 'font-size': s.size.toFixed(1), 'font-weight': s.bold ? 700 : 500, fill: INK, 'text-anchor': 'middle', dy: '.35em' });
        if (s.turn != null) t.setAttribute('transform', 'rotate(' + s.turn.toFixed(2) + ' ' + s.x.toFixed(2) + ' ' + s.y.toFixed(2) + ')');
        t.textContent = s.s;
      }
    });
    return root;
  }
  function paint(c, shapes, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle';
    shapes.forEach(function (s) {
      c.beginPath();
      if (s.k === 'disc' || s.k === 'ring' || s.whole) { c.arc(0, 0, s.r, 0, 7); if (s.k === 'ring') { c.strokeStyle = INK; c.lineWidth = s.w; c.stroke(); } else { c.fillStyle = s.fill; c.fill(); } }
      else if (s.k === 'wedge') { c.moveTo(0, 0); c.arc(0, 0, s.r, s.a - Math.PI / 2, s.b - Math.PI / 2); c.closePath(); c.fillStyle = s.fill; c.fill(); }
      else if (s.k === 'line') { c.moveTo(s.a[0], s.a[1]); c.lineTo(s.b[0], s.b[1]); c.strokeStyle = s.stroke || INK; c.lineWidth = s.w; c.stroke(); }
      else { c.save(); c.translate(s.x, s.y); if (s.turn != null) c.rotate(s.turn * Math.PI / 180); c.fillStyle = INK; c.font = (s.bold ? 700 : 500) + ' ' + s.size + 'px ' + FONT; c.fillText(s.s, 0, s.size * 0.04); c.restore(); }
    });
    c.restore();
  }
  function dials(blank) { return S.face ? [[T.am, dial(0, 720, blank)], [T.pm, dial(720, 720, blank)]] : [['', dial(0, DAY, blank)]]; }
  function figures(box, blank) {
    box.textContent = '';
    dials(blank).forEach(function (d) {
      var f = el('figure');
      if (d[0]) f.appendChild(el('figcaption', '', d[0]));
      f.appendChild(svg(d[1], blank ? T.h1 : (d[0] ? d[0] + ': ' : '') + parts().map(function (p) { return clock(p.from) + ' ' + (p.n || T.free); }).join(', ')));
      box.appendChild(f);
    });
  }
  function picture() {
    var list = parts(); var W = S.face ? 1800 : 1200; var title = S.title.trim(); var head = title ? 120 : 40;
    var size = S.face ? 860 : 1080; var cap = S.face ? 60 : 0; var cols = S.face ? 3 : 2; var per = Math.ceil(list.length / cols);
    var H = head + cap + size + 40 + per * 52 + 90;
    var k = document.createElement('canvas'); k.width = W; k.height = H;
    var c = k.getContext('2d');
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (title) { c.font = '700 ' + Math.min(60, (W - 120) / wide(title)) + 'px ' + FONT; c.fillText(title, W / 2, 74); }
    dials(false).forEach(function (d, i) {
      var x = S.face ? W * (i ? 0.75 : 0.25) : W / 2;
      if (d[0]) { c.fillStyle = INK; c.font = '700 40px ' + FONT; c.fillText(d[0], x, head + 30); }
      paint(c, d[1], x, head + cap + size / 2, size / 950);
    });
    c.textAlign = 'left'; c.textBaseline = 'middle';
    list.forEach(function (p, i) {
      var x = 90 + Math.floor(i / per) * ((W - 140) / cols); var y = head + cap + size + 60 + (i % per) * 52;
      c.fillStyle = S.white ? '#FFFFFF' : p.color; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.rect(x, y - 14, 28, 28); c.fill(); c.stroke();
      c.fillStyle = INK; c.font = '700 30px ' + FONT; c.fillText(clock(p.from), x + 44, y);
      c.font = '500 30px ' + FONT; c.fillText(cut(p.n || T.free, ((W - 140) / cols - 170) / 30), x + 144, y);
    });
    c.fillStyle = '#5C586A'; c.font = '500 24px ' + FONT; c.textAlign = 'right'; c.fillText('dopabrain.com', W - 60, H - 36);
    return k;
  }
  function paper(blank) {
    var box = $('dc-paper'); box.textContent = ''; box.className = S.face ? 'is-two' : '';
    var title = S.title.trim();
    if (title || blank) { var h = el('h2', title ? '' : 'is-line', title || '\u00a0'); if (wide(title) > 22) h.style.fontSize = 480 / wide(title) + 'pt'; box.appendChild(h); }
    var g = el('div', 'g'); figures(g, blank); box.appendChild(g);
    if (blank) return;
    var ul = el('ul');
    parts().forEach(function (p) { var li = el('li'); li.appendChild(el('b', '', clock(p.from))); var n = el('span', '', p.n || T.free); var fit = S.face ? 11 : 17; if (wide(p.n) > fit) n.style.fontSize = Math.round(fit / wide(p.n) * 100) + '%'; li.appendChild(n); ul.appendChild(li); });
    box.appendChild(ul);
  }

  // ---- the page ------------------------------------------------------------------
  function draw() {
    figures($('dc-dials'), false);
    var list = parts(); var sum = []; var r = sorted(); var twice = null;
    list.forEach(function (p) {
      var n = p.n || T.free; var hit = sum.filter(function (x) { return x.n === n; })[0];
      if (hit) hit.m += p.to - p.from; else sum.push({ n: n, m: p.to - p.from, color: p.color });
    });
    sum.sort(function (a, b) { return b.m - a.m; });
    var ul = $('dc-sum'); ul.textContent = '';
    sum.forEach(function (x) { var li = el('li'); var i = el('i'); i.style.background = x.color; li.appendChild(i); li.appendChild(el('span', '', x.n)); li.appendChild(el('b', '', long(x.m))); ul.appendChild(li); });
    r.forEach(function (x, i) { if (i && r[i - 1].t === x.t) twice = x.t; });
    $('dc-msg').textContent = twice === null ? '' : put(T.same, { t: clock(twice) });
    [].forEach.call($('dc-rows').children, function (li) { var p = list.filter(function (x) { return x.row === li.row; })[0]; li.style.borderLeftColor = p ? p.color : 'transparent';
      // Said under the row as well: the line by the circle is off the screen while the list is being edited.
      var same = r.filter(function (x) { return x.t === li.row.t; }); var note = li.querySelector('p'); var time = li.firstChild;
      var tell = same.length > 1 && li.row === (same.indexOf(last) < 0 ? same[same.length - 1] : last);
      if (note && !tell) { li.removeChild(note); time.removeAttribute('aria-invalid'); }
      if (tell) { if (!note) { note = li.appendChild(el('p', 'dc-msg')); time.setAttribute('aria-invalid', 'true'); } note.textContent = put(T.same, { t: clock(li.row.t) }); }
    });
    [].forEach.call(document.querySelectorAll('.dc-modes button'), function (b) { b.setAttribute('aria-pressed', String(+b.dataset.f === S.face)); });
  }
  function rows() {
    S.rows = sorted();
    var ul = $('dc-rows'); ul.textContent = '';
    S.rows.forEach(function (x) {
      var li = el('li'); li.row = x;
      var t = el('input'); t.type = 'time'; t.value = clock(x.t); t.required = true; t.setAttribute('aria-label', T.time);
      var n = el('input'); n.type = 'text'; n.value = x.n; n.maxLength = 30; n.autocomplete = 'off'; n.placeholder = T.ph; n.setAttribute('aria-label', T.what);
      var d = el('button', '', '×'); d.type = 'button'; d.setAttribute('aria-label', put(T.del, { x: clock(x.t) + ' ' + x.n })); d.disabled = S.rows.length < 2;
      t.addEventListener('input', function () { var m = mins(t.value); if (m === null) return; x.t = m; S.own = true; draw(); save(); });
      t.addEventListener('blur', function () { if (mins(t.value) === null) t.value = clock(x.t); });
      n.addEventListener('input', function () { x.n = n.value; S.own = true; draw(); save(); });
      d.addEventListener('click', function () {
        if (quick()) return;
        cutAt = Date.now();
        var i = S.rows.indexOf(x); S.rows.splice(i, 1); S.own = true; last = null; all();
        var next = $('dc-rows').children[Math.min(i, S.rows.length - 1)].querySelector('button'); // not the text field: that would open the keyboard
        (next.disabled ? $('dc-add') : next).focus({ preventScroll: true });
        say(put(T.gone, { x: clock(x.t) + (x.n.trim() ? ' ' + x.n.trim() : '') }), function () {
          if (quick()) return;
          if (S.rows.length >= MAX) { say(T.max); return; }
          // The message stays a moment longer, so a second quick tap lands on it and not on the field behind it.
          cutAt = Date.now(); clearTimeout(toastTimer); toastTimer = setTimeout(hush, 400);
          S.rows.push(x); all(); go(x, true);
        });
      });
      li.addEventListener('focusin', function () { last = x; });
      // Put the list in order only after the row is left, so it does not jump while a time is being typed.
      li.addEventListener('focusout', function (e) {
        if (li.contains(e.relatedTarget)) return;
        setTimeout(function () {
          if (!li.isConnected || li.contains(document.activeElement)) return;
          var want = sorted(); var now = [].map.call(ul.children, function (q) { return q.row; });
          if (want.every(function (q, i) { return q === now[i]; })) return;
          want.forEach(function (q, i) { var w = [].filter.call(ul.children, function (z) { return z.row === q; })[0]; if (ul.children[i] !== w && !w.contains(document.activeElement)) ul.insertBefore(w, ul.children[i]); });
          S.rows = want; draw(); save();
        }, 200);
      });
      li.appendChild(t); li.appendChild(n); li.appendChild(d); ul.appendChild(li);
    });
  }
  function all() { rows(); draw(); save(); $('dc-title').value = S.title; $('dc-white').checked = S.white; }
  function go(row, still) {
    var li = [].filter.call($('dc-rows').children, function (x) { return x.row === row; })[0]; if (!li) return;
    var n = li.querySelector(still ? 'button' : 'input[type=text]');
    li.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    n.focus({ preventScroll: true });
  }
  function add() {
    if (S.rows.length >= MAX) { say(T.max); return; }
    var list = parts(); var p = last && list.filter(function (x) { return x.row === last; })[0];
    // Without a hint, or with no room after it, take the longest stretch that is not the night (the one that holds 3 am).
    if (!p || p.to - p.from < 20) {
      list.sort(function (a, b) { return (b.to - b.from) - (a.to - a.from); });
      p = list.filter(function (x) { return x.to - x.from >= 20 && !(x.from <= 180 && x.to > 180) && !(x.to > DAY + 180); })[0] || list[0];
    }
    var m = p.from + Math.min(60, Math.max(10, Math.round((p.to - p.from) / 20) * 10));
    var row = { t: m % DAY, n: '' };
    S.rows.push(row); S.own = true; all(); go(row);
  }
  function face(i) { S.face = i; draw(); save(); }

  S = load();
  all();
  $('dc-title').addEventListener('input', function () { S.title = this.value; save(); });
  $('dc-white').addEventListener('change', function () { S.white = this.checked; draw(); save(); });
  $('dc-add').addEventListener('click', add);
  $('dc-dials').addEventListener('click', function (e) { var w = e.target.closest('[data-row]'); if (w) go(S.rows[+w.dataset.row]); });
  [].forEach.call(document.querySelectorAll('.dc-modes button'), function (b) { b.addEventListener('click', function () { face(+b.dataset.f); track('day_circle_face'); }); });
  [].forEach.call(document.querySelectorAll('[data-ex]'), function (b) {
    b.addEventListener('click', function () {
      var i = +b.dataset.ex;
      if (S.own && !window.confirm(i < 0 ? T.swapNone : T.swap)) return;
      hush(); S.ex = i; S.rows = example(S.ex); S.own = false; last = null; all(); track('day_circle_example');
    });
  });
  $('dc-print').addEventListener('click', function () { paper(false); track('day_circle_print'); window.SaveShare.print(picture); });
  $('dc-blank').addEventListener('click', function () {
    paper(true); track('day_circle_blank');
    window.SaveShare.print(function () { var k = document.createElement('canvas'); k.width = S.face ? 1800 : 1200; k.height = S.face ? 960 : 1200; var c = k.getContext('2d'); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, k.width, k.height); dials(true).forEach(function (d, i) { paint(c, d[1], S.face ? 450 + i * 900 : 600, k.height / 2, S.face ? 0.9 : 1.2); }); return k; });
  });
  window.addEventListener('beforeprint', function () { if (!$('dc-paper').firstChild) paper(false); });
  window.addEventListener('afterprint', function () { $('dc-paper').textContent = ''; });
  $('dc-img').addEventListener('click', function () { track('day_circle_image'); window.SaveShare.download(window.SaveShare.png(picture()), 'day-circle.png'); });
  $('dc-clear').addEventListener('click', function () {
    if (!window.confirm(T.sure)) return;
    S = fresh(); S.ex = -1; S.rows = example(-1); last = null; all();
    say(T.cleared);
  });
})();
