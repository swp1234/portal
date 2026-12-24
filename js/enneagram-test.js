// Enneagram test: 27 statements (3 per type, 0-4 each). Types within one point of the top are settled by a last choice between motives.
// Answers and results stay in this browser. Analytics gets only which step was reached, never an answer or a type.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('ea-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-enneagram';
  var $ = function (id) { return document.getElementById(id); };
  // One statement of every type per round, in an order that never puts neighbouring types together.
  var ORDER = [];
  [[9, 4, 7, 2, 6, 1, 8, 3, 5], [3, 6, 1, 5, 8, 2, 7, 4, 9], [5, 1, 8, 4, 9, 7, 3, 6, 2]].forEach(function (r, i) { r.forEach(function (n) { ORDER.push([n, i]); }); });
  var A = [];
  var at = 0;
  var now = null;
  var toastTimer;

  function track(name) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, { content_language: LANG }); } catch (e) {}
  }
  var put = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  var nameOf = function (n) { return put(T.num, { n: n, name: T.t[n - 1].n }); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function show(id) {
    ['ea-intro', 'ea-ask', 'ea-pick', 'ea-res'].forEach(function (x) { $(x).hidden = x !== id; });
    if ($('ea-tool').getBoundingClientRect().top < 0 || id === 'ea-res') $('ea-tool').scrollIntoView();
  }

  function scores(a) {
    var s = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    ORDER.forEach(function (o, i) { s[o[0] - 1] += a[i]; });
    return s;
  }
  function close(s) {
    var top = Math.max.apply(null, s);
    return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (n) { return s[n - 1] >= top - 1; }).sort(function (a, b) { return s[b - 1] - s[a - 1]; });
  }
  // Everything the result needs. `main` is the type chosen last, or 0 when the choice was left open between two.
  function read(a, main) {
    var s = scores(a);
    var c = close(s);
    var top = main || c[0];
    var rest = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (n) { return n !== top; }).sort(function (x, y) { return s[y - 1] - s[x - 1]; });
    var low = top === 1 ? 9 : top - 1;
    var high = top === 9 ? 1 : top + 1;
    var d = s[low - 1] - s[high - 1];
    return { s: s, top: top, second: rest[0], ties: rest.filter(function (n) { return s[n - 1] === s[rest[0] - 1]; }), open: !main && c.length > 1, picked: !!main && c.length > 1, wing: d > 0 ? low : d < 0 ? high : 0 };
  }

  function ask() {
    var o = ORDER[at];
    $('ea-q').textContent = T.q[o[0] - 1][o[1]];
    document.querySelector('.ea-count').textContent = (at + 1) + ' / ' + ORDER.length;
    document.querySelector('.ea-bar i').style.width = (at / ORDER.length * 100) + '%';
    Array.prototype.forEach.call(document.querySelectorAll('.ea-scale button'), function (b) { b.setAttribute('aria-pressed', String(A[at] === Number(b.dataset.v))); });
    show('ea-ask');
    $('ea-q').focus({ preventScroll: true });
  }
  function answer(v) {
    A[at] = v;
    if (at < ORDER.length - 1) { at++; ask(); return; }
    var c = close(scores(A));
    if (c.length > 1) pick(c); else finish(c[0]);
  }
  function pick(c) {
    var box = $('ea-opts');
    box.textContent = '';
    // By type number, so the order does not hint at the score.
    c.slice().sort(function (a, b) { return a - b; }).forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = T.t[n - 1].d;
      b.onclick = function () { finish(n); };
      box.appendChild(b);
    });
    // With three or more close types, leaving it open would name two of them by chance.
    $('ea-none').hidden = c.length !== 2;
    show('ea-pick');
    $('ea-pick').querySelector('h2').focus({ preventScroll: true });
  }
  function finish(main) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 1, a: A, m: main })); } catch (e) {}
    track('enneagram_complete');
    result(A, main);
  }

  function list(ul, rows) {
    ul.textContent = '';
    rows.forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
  }
  function result(a, main) {
    var r = now = read(a, main);
    var t = T.t[r.top - 1];
    $('ea-type').textContent = nameOf(r.top);
    $('ea-between').hidden = !r.open;
    $('ea-between').textContent = put(T.between, { a: Math.min(r.top, r.second), b: Math.max(r.top, r.second) });
    Array.prototype.forEach.call(document.querySelectorAll('#ea-res [data-t]'), function (e) { e.textContent = t[e.dataset.t]; });
    list($('ea-good'), t.good);
    var mine = ORDER.map(function (o, i) { return { n: o[0], text: T.q[o[0] - 1][o[1]], v: a[i] }; }).filter(function (x) { return x.n === r.top; }).sort(function (x, y) { return y.v - x.v; });
    var hi = mine.filter(function (x) { return x.v >= 3; });
    var lo = mine.filter(function (x) { return x.v <= 1; });
    list($('ea-hi').querySelector('ul'), hi.map(function (x) { return x.text; }));
    list($('ea-lo').querySelector('ul'), lo.map(function (x) { return x.text; }));
    $('ea-hi').hidden = !hi.length;
    $('ea-lo').hidden = !lo.length;
    $('ea-seen').hidden = !hi.length && !lo.length;
    $('ea-wing').textContent = r.wing ? put(T.wingT, { n: r.wing, name: T.t[r.wing - 1].n }) + ' (' + r.top + 'w' + r.wing + ')' : T.wingT.split(/[:：]/)[0];
    $('ea-wing-t').textContent = r.wing ? cap(T.t[r.wing - 1].w) : T.wingNone;
    $('ea-picked').hidden = !r.picked;
    var vs = $('ea-vs');
    vs.textContent = '';
    [r.top].concat(r.ties).forEach(function (n) {
      var d = document.createElement('div');
      [['strong', nameOf(n) + ' (' + r.s[n - 1] + ')'], ['small', T.drive], ['span', T.t[n - 1].d]].forEach(function (x) { var e = document.createElement(x[0]); e.textContent = x[1]; d.appendChild(e); });
      vs.appendChild(d);
    });
    Array.prototype.forEach.call($('ea-bars').children, function (li) {
      var n = Number(li.dataset.n);
      li.className = n === r.top ? 'is-top' : '';
      li.querySelector('b').style.width = (r.s[n - 1] / 12 * 100) + '%';
      li.querySelector('em').textContent = r.s[n - 1];
    });
    Array.prototype.forEach.call(document.querySelectorAll('#ea-sym g'), function (g) {
      var n = Number(g.dataset.n);
      g.setAttribute('class', n === r.top ? 'is-top' : '');
      g.querySelector('circle').setAttribute('r', 12 + r.s[n - 1]);
    });
    show('ea-res');
    $('ea-type').focus({ preventScroll: true });
  }

  function start() { A = []; at = 0; ask(); track('enneagram_start'); }
  $('ea-start').onclick = start;
  $('ea-again').onclick = start;
  Array.prototype.forEach.call(document.querySelectorAll('.ea-scale button'), function (b) { b.onclick = function () { answer(Number(b.dataset.v)); }; });
  $('ea-back').onclick = function () { if (at > 0) { at--; ask(); } else show('ea-intro'); };
  $('ea-none').onclick = function () { finish(0); };
  document.addEventListener('keydown', function (e) {
    if ($('ea-ask').hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !/^[1-5]$/.test(e.key)) return;
    e.preventDefault();
    answer(Number(e.key) - 1);
  });

  // ---- sharing -----------------------------------------------------------------
  function say(text) {
    var box = $('ea-toast');
    box.textContent = text;
    box.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('is-on'); }, 3500);
  }
  $('ea-share').onclick = function () {
    var text = put(T.shareText, { type: nameOf(now.top) });
    var url = location.origin + location.pathname;
    track('enneagram_share');
    if (navigator.share) { navigator.share({ text: text, url: url }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(function () { say(T.copied); }, function () { window.prompt('', url); });
    else window.prompt('', url);
  };
  function wrap(g, text, max) {
    var out = []; var line = '';
    text.split(/(\s+)/).reduce(function (a, w) { return a.concat(/[\u3040-\u30ff\u4e00-\u9fff]/.test(w) ? Array.from(w) : [w]); }, []).forEach(function (w) {
      if (line && g.measureText(line + w).width > max) { out.push(line.trim()); line = w.trim(); } else line += w;
    });
    out.push(line.trim());
    return out;
  }
  function picture() {
    var c = document.createElement('canvas');
    c.width = 1080; c.height = 1350;
    var g = c.getContext('2d');
    var font = getComputedStyle(document.body).fontFamily;
    g.fillStyle = '#FBFAF5'; g.fillRect(0, 0, 1080, 1350);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    var pos = function (n) { var a = ((n % 9) * 40 - 90) * Math.PI / 180; return [540 + 300 * Math.cos(a), 430 + 300 * Math.sin(a)]; };
    g.strokeStyle = '#C9C2DE'; g.lineWidth = 5;
    g.beginPath(); g.arc(540, 430, 300, 0, Math.PI * 2); g.stroke();
    [[3, 6, 9], [1, 4, 2, 8, 5, 7]].forEach(function (ns) { g.beginPath(); ns.forEach(function (n, i) { var p = pos(n); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.stroke(); });
    for (var n = 1; n <= 9; n++) {
      var p = pos(n); var on = n === now.top;
      g.beginPath(); g.arc(p[0], p[1], 32 + now.s[n - 1] * 2.6, 0, Math.PI * 2);
      g.fillStyle = on ? '#6242AD' : n === 8 || n === 9 || n === 1 ? '#D6EEE2' : n < 5 ? '#FBDDE3' : '#FFF0B8';
      g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 7; g.stroke();
      g.fillStyle = on ? '#FFFFFF' : '#242039'; g.font = '800 40px ' + font; g.fillText(String(n), p[0], p[1]);
    }
    var size = 76; var title = nameOf(now.top); var y = 890;
    do { g.font = '800 ' + size + 'px ' + font; size -= 4; } while (g.measureText(title).width > 960 && size > 36);
    g.fillStyle = '#242039'; g.fillText(title, 540, y);
    g.font = '600 32px ' + font; g.fillStyle = '#5C586A'; g.fillText(T.drive, 540, y + 100);
    g.font = '700 46px ' + font; g.fillStyle = '#242039';
    wrap(g, T.t[now.top - 1].d, 900).forEach(function (s, i) { g.fillText(s, 540, y + 165 + i * 62); });
    g.font = '600 32px ' + font; g.fillStyle = '#5C586A'; g.fillText(T.h1 + ' · dopabrain.com', 540, 1290);
    return c;
  }
  $('ea-img').onclick = function () {
    picture().toBlob(function (b) {
      if (!b) return;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'enneagram.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    }, 'image/png');
    track('enneagram_image');
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-rel]'), function (a) {
    a.addEventListener('click', function () { if (typeof window.gtag === 'function') window.gtag('event', 'content_cta_click', { surface: 'enneagram_related', link_url: a.pathname, content_language: LANG }); });
  });

  // ---- last time -------------------------------------------------------------------
  var old = null;
  try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (old && old.v === 1 && Array.isArray(old.a) && old.a.length === 27 && old.a.every(function (x) { return Number.isInteger(x) && x >= 0 && x <= 4; }) && Number.isInteger(old.m) && old.m >= 0 && old.m <= 9) {
    $('ea-last').textContent = put(T.last, { type: nameOf(read(old.a, old.m).top) });
    $('ea-last').hidden = false;
    $('ea-last').onclick = function () { result(old.a, old.m); track('enneagram_return'); };
  }
})();
