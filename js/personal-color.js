// Personal color test: 3 questions and 10 colour pairs. Each pair changes one thing only: warm/cool, light/deep or vivid/soft.
// The photo is drawn inside this page and dropped when it closes. Analytics only learns which step was reached.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('pc-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-personal-color';
  var $ = function (id) { return document.getElementById(id); };
  // [axis, colour of the warm/light/vivid side, colour of the other side, first side shown left]
  var PAIRS = [
    [0, '#F4795B', '#EE6FA0', 1], [1, '#BFDDF2', '#1F2A52', 0], [2, '#1565E0', '#7F95B2', 1], [0, '#D8402B', '#C4123F', 0], [1, '#BFE6D2', '#1E4D3A', 1],
    [2, '#E8337F', '#C08794', 0], [0, '#FFF0D4', '#F1F6FF', 1], [1, '#DCCBF0', '#4B2350', 0], [2, '#0E9F5A', '#93A58B', 1], [0, '#C08A4E', '#9A8C98', 0]
  ];
  var N = T.qs.length + PAIRS.length;
  var MAX = [5, 4, 4];
  // Warm, light, vivid for spring, summer, autumn, winter; and the axis that names each subtype.
  var SIGN = [[1, 1, 1], [-1, 1, -1], [1, -1, -1], [-1, -1, 1]];
  var SUB = [[1, 0, 2], [1, 0, 2], [2, 0, 1], [1, 0, 2]];
  var A = [];
  var at = 0;
  var face = '';
  var photo = null;
  var view = { x: 0, y: 0, z: 1 };
  var now = null;
  var toastTimer;

  function track(name) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, { content_language: LANG }); } catch (e) {}
  }
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var paint = function (e, c) { e.style.setProperty('background', c, 'important'); return e; };
  function show(id) {
    ['pc-intro', 'pc-adj', 'pc-ask', 'pc-pick', 'pc-res'].forEach(function (x) { $(x).hidden = x !== id; });
    if ($('pc-tool').getBoundingClientRect().top < 0 || id === 'pc-res') $('pc-tool').scrollIntoView();
  }
  function say(text) {
    var box = $('pc-toast');
    box.textContent = text; box.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('is-on'); }, 4000);
  }

  // ---- photo, on this device only ------------------------------------------------
  function crop() {
    var c = $('pc-crop'); var g = c.getContext('2d'); var s = c.width;
    var k = s / Math.min(photo.naturalWidth, photo.naturalHeight) * view.z;
    var w = photo.naturalWidth * k; var h = photo.naturalHeight * k;
    view.x = Math.min((w - s) / 2, Math.max((s - w) / 2, view.x)); view.y = Math.min((h - s) / 2, Math.max((s - h) / 2, view.y));
    g.clearRect(0, 0, s, s);
    g.drawImage(photo, (s - w) / 2 + view.x, (s - h) / 2 + view.y, w, h);
  }
  function choose() { $('pc-file').value = ''; $('pc-file').click(); }
  $('pc-photo').onclick = choose;
  $('pc-other').onclick = choose;
  $('pc-file').onchange = function () {
    var f = this.files[0]; if (!f) return;
    var url = URL.createObjectURL(f); var i = new Image();
    i.onload = function () {
      photo = i; view = { x: 0, y: 0, z: 1 }; $('pc-zoom').value = 1;
      show('pc-adj'); crop(); $('pc-adj').querySelector('h2').focus({ preventScroll: true });
      URL.revokeObjectURL(url);
    };
    i.onerror = function () { URL.revokeObjectURL(url); say(T.bad); };
    i.src = url;
  };
  $('pc-zoom').oninput = function () { var z = Number(this.value); view.x *= z / view.z; view.y *= z / view.z; view.z = z; crop(); };
  (function () {
    var c = $('pc-crop'); var from = null;
    c.onpointerdown = function (e) { from = [e.clientX - view.x, e.clientY - view.y]; c.setPointerCapture(e.pointerId); };
    c.onpointermove = function (e) { if (!from) return; view.x = e.clientX - from[0]; view.y = e.clientY - from[1]; crop(); };
    c.onpointerup = c.onpointercancel = function () { from = null; };
    c.onkeydown = function (e) {
      var m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!m) return;
      e.preventDefault(); view.x += m[0]; view.y += m[1]; crop();
    };
  })();
  $('pc-use').onclick = function () { face = $('pc-crop').toDataURL('image/png'); photo = null; begin(); };
  $('pc-plain').onclick = function () { face = ''; begin(); };
  function withFace(box) { if (face) { var i = el('img'); i.src = face; i.alt = ''; box.appendChild(i); } return box; }

  // ---- questions --------------------------------------------------------------------
  function begin() { A = []; at = 0; ask(); track('color_start'); }
  function button(value, child, cls) {
    var b = el('button', cls); b.type = 'button'; b.dataset.v = value;
    if (typeof child === 'string') b.textContent = child;
    b.setAttribute('aria-pressed', String(A[at] === value));
    b.onclick = function () { A[at] = value; if (at < N - 1) { at++; ask(); } else settle(); };
    return b;
  }
  function ask() {
    var box = $('pc-opts'); var i = at - T.qs.length;
    box.textContent = ''; box.className = i < 0 ? '' : 'is-pair';
    $('pc-hint').hidden = face || at < T.qs.length;
    document.querySelector('.pc-count').textContent = (at + 1) + ' / ' + N;
    document.querySelector('.pc-bar i').style.width = (at / N * 100) + '%';
    if (i < 0) {
      $('pc-q').textContent = T.qs[at][0];
      [1, -1, 0].forEach(function (v, k) { box.appendChild(button(v, T.qs[at][1][k])); });
    } else {
      $('pc-q').textContent = face ? T.cmpP : T.cmpN;
      $('pc-hint').textContent = T.notFav;
      var p = PAIRS[i];
      (p[3] ? [1, -1] : [-1, 1]).forEach(function (v) {
        var b = button(v, null, 'pc-panel');
        b.appendChild(withFace(paint(el('span'), p[v > 0 ? 1 : 2]))); b.appendChild(el('b', '', T.pairs[i][v > 0 ? 0 : 1]));
        box.appendChild(b);
      });
      box.appendChild(button(0, T.same));
    }
    show('pc-ask');
    $('pc-q').focus({ preventScroll: true });
  }
  $('pc-back').onclick = function () { if (at) { at--; ask(); } else show('pc-intro'); };

  // ---- result -------------------------------------------------------------------------
  var axisOf = function (i) { return i < 3 ? i : PAIRS[i - 3][0]; };
  function sums(a) { var s = [0, 0, 0]; a.forEach(function (v, i) { s[axisOf(i)] += v; }); return s; }
  // Seasons that fit equally well. Usually one; a tie is settled by the visitor, never by us.
  function seasonsOf(s) {
    var out = [];
    if (s[0] >= 0) { if (s[1] + s[2] >= 0) out.push(0); if (s[1] + s[2] <= 0) out.push(2); }
    if (s[0] <= 0) { if (s[1] - s[2] >= 0) out.push(1); if (s[1] - s[2] <= 0) out.push(3); }
    return out.sort();
  }
  function subs(s, season) {
    var fit = SUB[season].map(function (ax) { return Math.round(s[ax] * SIGN[season][ax] / MAX[ax] * 100); });
    var top = Math.max.apply(null, fit);
    return [0, 1, 2].filter(function (k) { return fit[k] === top; });
  }
  function settle() {
    var c = seasonsOf(sums(A));
    if (c.length === 1) { finish(c[0]); return; }
    var box = $('pc-sets'); box.textContent = '';
    c.forEach(function (n) {
      var b = el('button'); var s = el('div', 'pc-strip'); b.type = 'button'; b.dataset.s = n; b.setAttribute('aria-label', T.seasons[n]);
      T.good[n].slice(0, 10).forEach(function (x) { s.appendChild(paint(el('i'), x)); });
      b.appendChild(s); b.onclick = function () { finish(n); }; box.appendChild(b);
    });
    show('pc-pick'); $('pc-pick').querySelector('h2').focus({ preventScroll: true });
  }
  function finish(season) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 1, a: A, s: season })); } catch (e) {}
    track('color_complete');
    result(A, season);
  }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  // The subtype decides which four of the season's colours come first: light, deep, vivid, soft, or the season's own core.
  function best(season, sub) {
    var p = T.good[season]; if (sub === 1) return p.slice(0, 4);
    var ax = SUB[season][sub]; var up = SIGN[season][ax];
    var score = function (h) { var c = rgb(h); return ax === 1 ? c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 : Math.max.apply(null, c) - Math.min.apply(null, c); };
    return p.slice().sort(function (a, b) { return up * (score(b) - score(a)); }).slice(0, 4);
  }
  function big(c) {
    withFace(paint($('pc-big'), c)); while ($('pc-big').children.length > 1) $('pc-big').removeChild($('pc-big').firstChild);
    Array.prototype.forEach.call(document.querySelectorAll('.pc-sw button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.c === c)); });
  }
  function swatches(id, list) {
    var box = $(id); box.textContent = '';
    list.forEach(function (c) { var b = paint(el('button'), c); b.type = 'button'; b.dataset.c = c; b.setAttribute('aria-label', c); b.onclick = function () { big(c); $('pc-big').scrollIntoView({ block: 'nearest' }); }; box.appendChild(b); });
  }
  function result(a, season) {
    var s = sums(a); var k = subs(s, season); var sub = k.length > 1 && k[0] === 1 ? k[1] : k[0]; var type = season * 3 + sub; var info = T.info[season];
    now = { type: type, season: season, first: best(season, sub) };
    $('pc-type').textContent = T.types[type];
    $('pc-desc').textContent = info.d; $('pc-tip').textContent = T.tips[type];
    $('pc-near').hidden = k.length < 2;
    $('pc-near').textContent = put(T.near, { x: k.filter(function (x) { return x !== sub; }).map(function (x) { return T.types[season * 3 + x]; }).join(', ') });
    swatches('pc-first', now.first); swatches('pc-pal', T.good[season]); swatches('pc-bad', T.avoid[season]); big(now.first[0]);
    $('pc-wear').textContent = info.wear; $('pc-lip').textContent = info.lip; $('pc-metal').textContent = info.metal;
    var box = $('pc-axes'); box.textContent = '';
    T.axes.forEach(function (names, ax) {
      var own = a.filter(function (_, i) { return axisOf(i) === ax; });
      var plus = own.filter(function (v) { return v > 0; }).length; var minus = own.filter(function (v) { return v < 0; }).length;
      var d = el('div', 'pc-axis'); var bar = el('div'); bar.setAttribute('aria-hidden', 'true');
      d.appendChild(el('span', '', put(T.times, { a: names[0], n: plus, b: names[1], m: minus })));
      own.forEach(function (_, i) { bar.appendChild(el('i', i < plus ? 'a' : i >= own.length - minus ? 'b' : '')); });
      d.appendChild(bar); box.appendChild(d);
    });
    $('pc-mild').hidden = Math.abs(s[0]) > 1;
    show('pc-res'); $('pc-type').focus({ preventScroll: true });
  }
  $('pc-again').onclick = function () { show('pc-intro'); $('pc-tool').scrollIntoView(); };

  // ---- saving and sharing ------------------------------------------------------------
  $('pc-img').onclick = function () {
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    var g = c.getContext('2d'); var font = getComputedStyle(document.body).fontFamily;
    g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1080, 1350); g.textBaseline = 'middle';
    function text(s, x, y, size, weight, color, max) { g.fillStyle = color; do { g.font = weight + ' ' + size + 'px ' + font; size -= 2; } while (g.measureText(s).width > max && size > 18); g.fillText(s, x, y); }
    function box(x, y, w, h, color) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, 28); else g.rect(x, y, w, h); g.fillStyle = color; g.fill(); g.strokeStyle = 'rgba(36,32,57,.2)'; g.lineWidth = 2; g.stroke(); }
    text(T.h1, 70, 90, 34, '600', '#5C586A', 940);
    text(T.types[now.type], 70, 170, 84, '800', '#242039', 940);
    text(T.firstT, 70, 285, 34, '700', '#242039', 940);
    now.first.forEach(function (x, i) { box(70 + i * 240, 325, 220, 260, x); });
    text(T.palT, 70, 660, 34, '700', '#242039', 940);
    T.good[now.season].forEach(function (x, i) { box(70 + (i % 4) * 240, 700 + Math.floor(i / 4) * 180, 220, 160, x); });
    text('dopabrain.com', 70, 1290, 30, '600', '#5C586A', 940);
    c.toBlob(function (b) {
      if (!b) return;
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'personal-color.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    }, 'image/png');
    track('color_image');
  };
  $('pc-share').onclick = function () {
    var text = put(T.shareText, { x: T.types[now.type] }); var url = location.origin + location.pathname;
    track('color_share');
    if (navigator.share) { navigator.share({ text: text, url: url }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(function () { say(T.copied); }, function () { window.prompt('', url); });
    else window.prompt('', url);
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-rel]'), function (a) {
    a.addEventListener('click', function () { if (typeof window.gtag === 'function') window.gtag('event', 'content_cta_click', { surface: 'color_related', link_url: a.pathname, content_language: LANG }); });
  });

  // ---- last time ------------------------------------------------------------------------
  var old = null;
  try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (old && old.v === 1 && Array.isArray(old.a) && old.a.length === N && old.a.every(function (x) { return [-1, 0, 1].indexOf(x) >= 0; }) && seasonsOf(sums(old.a)).indexOf(old.s) >= 0) {
    var k = subs(sums(old.a), old.s);
    $('pc-last').textContent = put(T.last, { x: T.types[old.s * 3 + (k.length > 1 && k[0] === 1 ? k[1] : k[0])] });
    $('pc-last').hidden = false;
    $('pc-last').onclick = function () { result(old.a, old.s); track('color_return'); };
  }
})();
