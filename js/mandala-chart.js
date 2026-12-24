// Goal chart (9x9). Everything a visitor writes stays in localStorage; analytics gets only which button was used.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('mc-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-goal-chart';
  var $ = function (id) { return document.getElementById(id); };
  var all = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };
  var areaAt = function (p) { return p < 4 ? p : p - 1; };
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  var sent = {};
  function track(name, params, once) {
    if (once && sent[name]) return;
    sent[name] = 1;
    if (typeof window.gtag !== 'function') return;
    params = params || {};
    params.content_language = LANG;
    try { window.gtag('event', name, params); } catch (e) {}
  }

  function empty() {
    var rows = function (v) { return [0, 1, 2, 3, 4, 5, 6, 7].map(function () { return [v, v, v, v, v, v, v, v]; }); };
    return { v: 1, c: '', s: ['', '', '', '', '', '', '', ''], a: rows(''), d: rows(0), w: null, total: 0 };
  }
  // Reads saved or opened data field by field, so a damaged file cannot break the page.
  function clean(o) {
    if (!o || typeof o !== 'object' || o.v !== 1 || !Array.isArray(o.s) || !Array.isArray(o.a)) return null;
    var n = empty();
    var text = function (x, max) { return typeof x === 'string' ? x.slice(0, max) : ''; };
    n.c = text(o.c, 60);
    for (var i = 0; i < 8; i++) {
      n.s[i] = text(o.s[i], 40);
      for (var j = 0; j < 8; j++) {
        n.a[i][j] = text((o.a[i] || [])[j], 50);
        n.d[i][j] = o.d && o.d[i] && o.d[i][j] && n.a[i][j] ? 1 : 0;
      }
    }
    n.total = Math.max(0, Math.floor(Number(o.total)) || 0);
    if (o.w && typeof o.w.id === 'string' && Array.isArray(o.w.list)) {
      n.w = { id: o.w.id.slice(0, 10), list: o.w.list.slice(0, 3).filter(function (x) { return x && typeof x.t === 'string'; }).map(function (x) { return { t: x.t.slice(0, 50), s: text(x.s, 40), ok: x.ok ? 1 : 0 }; }) };
    }
    return n;
  }
  var S = null;
  var canSave = true;
  try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
  var returning = !!S;
  S = S || empty();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; }
    $('mc-saved').textContent = canSave ? T.saved : T.nosave;
  }

  // ---- drawing -----------------------------------------------------------
  var fields = all('#mc-grid textarea');
  var ticks = all('#mc-grid .mc-tick');
  var maps = all('.mc-map button');
  var mode = 'write';
  var block = 4;
  var value = function (f) { var k = f.dataset.k; return k === 'c' ? S.c : k === 's' ? S.s[f.dataset.s] : S.a[f.dataset.s][f.dataset.a]; };
  var actions = function () {
    var out = [];
    S.a.forEach(function (r, s) { r.forEach(function (t, a) { if (t.trim()) out.push({ s: s, a: a, t: t.trim() }); }); });
    return out;
  };
  function counts() {
    var acts = actions();
    if (mode === 'check') $('mc-count').textContent = fill(T.done, { n: acts.filter(function (x) { return S.d[x.s][x.a]; }).length, m: acts.length });
    else $('mc-count').textContent = fill(T.filled, { n: acts.length + S.s.filter(function (x) { return x.trim(); }).length });
    maps.forEach(function (b) {
      var p = Number(b.dataset.b);
      var s = areaAt(p);
      var row = p === 4 ? S.s : S.a[s];
      var n = row.filter(function (x) { return x.trim(); }).length;
      b.firstChild.textContent = p === 4 ? T.overview : S.s[s].trim() || String(s + 1);
      b.setAttribute('aria-label', b.firstChild.textContent === String(s + 1) ? T.area + ' ' + (s + 1) : b.firstChild.textContent);
      b.lastChild.textContent = n + '/8';
    });
  }
  function ideaTitle() {
    var s = areaAt(block);
    $('mc-idea-t').textContent = block === 4 ? T.ideaCenter : fill(T.ideaBlock, { name: S.s[s].trim() || T.area + ' ' + (s + 1) });
  }
  function draw(skip) {
    fields.forEach(function (f) { if (f !== skip && f.value !== value(f)) f.value = value(f); });
    ticks.forEach(function (b) {
      var s = b.dataset.s; var a = b.dataset.a;
      b.hidden = mode !== 'check';
      b.textContent = S.a[s][a];
      b.disabled = !S.a[s][a].trim();
      b.setAttribute('aria-pressed', S.d[s][a] ? 'true' : 'false');
      b.previousElementSibling.hidden = mode === 'check';
    });
    counts();
    ideaTitle();
  }
  function setMode(m) {
    mode = m;
    $('mc-write').setAttribute('aria-pressed', String(m === 'write'));
    $('mc-check').setAttribute('aria-pressed', String(m === 'check'));
    document.querySelector('.mc-ideas').hidden = m === 'check';
    draw();
  }
  function go(b, focus) {
    block = b;
    all('.mc-block').forEach(function (x) { var on = Number(x.dataset.b) === b; x.classList.toggle('is-on', on); x.classList.toggle('is-target', on); });
    maps.forEach(function (x) { if (Number(x.dataset.b) === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    ideaTitle();
    if (focus) document.querySelector('.mc-block[data-b="' + b + '"]').scrollIntoView({ block: 'nearest' });
  }

  // ---- message with undo ---------------------------------------------------
  var timer;
  function say(text, before) {
    var box = $('mc-toast');
    box.textContent = '';
    var span = document.createElement('span');
    span.textContent = text;
    box.appendChild(span);
    if (before) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = T.undo;
      b.onclick = function () { S = clean(JSON.parse(before)) || empty(); save(); draw(); week(); box.classList.remove('is-on'); };
      box.appendChild(b);
    } else box.style.paddingRight = '20px';
    if (before) box.style.paddingRight = '';
    box.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(function () { box.classList.remove('is-on'); }, before ? 9000 : 4000);
  }

  // ---- writing ---------------------------------------------------------------
  fields.forEach(function (f) {
    f.addEventListener('input', function () {
      var v = f.value.replace(/\s*\n\s*/g, ' ');
      if (v !== f.value) f.value = v;
      var k = f.dataset.k;
      if (k === 'c') S.c = v;
      else if (k === 's') S.s[f.dataset.s] = v;
      else { S.a[f.dataset.s][f.dataset.a] = v; if (!v.trim()) S.d[f.dataset.s][f.dataset.a] = 0; }
      // An area sits in two boxes: the middle block and its own block.
      if (k === 's') fields.forEach(function (o) { if (o !== f && o.dataset.k === 's' && o.dataset.s === f.dataset.s) o.value = v; });
      counts(); ideaTitle(); save();
      track('goal_chart_write', {}, true);
    });
    // Enter moves on instead of adding a line; an IME uses Enter to finish a word.
    f.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      // The middle box comes first, then the eight around it in reading order.
      var own = all('textarea', f.closest('.mc-block')); own.unshift(own.splice(4, 1)[0]);
      var next = own[own.indexOf(f) + 1];
      if (next) next.focus(); else f.blur();
    });
    f.addEventListener('focus', function () { var b = Number(f.closest('.mc-block').dataset.b); if (b !== block) go(b); });
  });
  // The whole box is the target, not only the line of text in it.
  all('.mc-cell').forEach(function (c) { c.addEventListener('click', function (e) { if (e.target === c && mode === 'write') c.firstElementChild.focus(); }); });
  ticks.forEach(function (b) {
    b.addEventListener('click', function () {
      var on = !S.d[b.dataset.s][b.dataset.a];
      S.d[b.dataset.s][b.dataset.a] = on ? 1 : 0;
      b.setAttribute('aria-pressed', String(on));
      counts(); save();
      if (on) track('goal_chart_check', {}, true);
    });
  });
  $('mc-write').onclick = function () { setMode('write'); };
  $('mc-check').onclick = function () { setMode('check'); };
  maps.forEach(function (b) { b.onclick = function () { go(Number(b.dataset.b)); }; });
  // Start in the middle, then walk the eight areas.
  var ORDER = [4, 0, 1, 2, 3, 5, 6, 7, 8];
  var step = function (n) { go(ORDER[(ORDER.indexOf(block) + n + 9) % 9], true); };
  $('mc-prev').onclick = function () { step(-1); };
  $('mc-next').onclick = function () { step(1); };

  all('#mc-chips button').forEach(function (b) {
    b.onclick = function () {
      var idea = T.areas[b.dataset.i];
      var before = JSON.stringify(S);
      var n = 0;
      if (block === 4) {
        var at = S.s.findIndex(function (x) { return !x.trim(); });
        if (at >= 0 && S.s.indexOf(idea[0]) < 0) { S.s[at] = idea[0]; n = 1; }
      } else {
        var s = areaAt(block);
        if (!S.s[s].trim()) S.s[s] = idea[0];
        var left = idea[1].filter(function (x) { return S.a[s].indexOf(x) < 0; });
        S.a[s] = S.a[s].map(function (x) { if (x.trim() || !left.length) return x; n++; return left.shift(); });
      }
      if (n) { save(); draw(); say(T.added, before); track('goal_chart_idea', { surface: block === 4 ? 'areas' : 'actions' }); }
      else say(T.full);
    };
  });
  function example(areas) {
    var before = JSON.stringify(S);
    var keep = S;
    S = empty();
    S.c = keep.c; S.w = keep.w; S.total = keep.total;
    areas.forEach(function (x, i) { S.s[i] = x[0]; S.a[i] = x[1].slice(); });
    save(); setMode('write'); go(4);
    document.querySelector('.mc-tool').scrollIntoView();
    say(T.added, before);
    track('goal_chart_example');
  }
  $('mc-example').onclick = function () { example(T.areas); };
  all('.mc-exuse').forEach(function (b) { b.onclick = function () { example(T.more2[b.dataset.i]); }; });

  // ---- three things a week -----------------------------------------------------
  function weekId() { // Monday of this week, local time
    var d = new Date();
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function week() {
    var now = S.w && S.w.id === weekId();
    var list = $('mc-week-list');
    list.textContent = '';
    if (now) S.w.list.forEach(function (x) {
      var li = document.createElement('li');
      var label = document.createElement('label');
      var box = document.createElement('input');
      var div = document.createElement('div');
      var name = document.createElement('span');
      box.type = 'checkbox'; box.checked = !!x.ok;
      name.textContent = x.t; div.appendChild(name);
      if (x.s) { var from = document.createElement('small'); from.textContent = x.s; div.appendChild(from); }
      box.onchange = function () { x.ok = box.checked ? 1 : 0; S.total = Math.max(0, S.total + (box.checked ? 1 : -1)); save(); note(); if (box.checked) track('goal_chart_week_done'); };
      label.appendChild(box); label.appendChild(div); li.appendChild(label); list.appendChild(li);
    });
    $('mc-pick').textContent = now ? T.weekAgain : T.weekPick;
    $('mc-pick').classList.toggle('is-main', !now);
    note();
  }
  function note(text) {
    var old = S.w && S.w.id !== weekId();
    $('mc-week-n').textContent = text || (old ? fill(T.weekLast, { n: S.w.list.filter(function (x) { return x.ok; }).length }) : S.total ? fill(T.weekTotal, { n: S.total }) : '');
  }
  $('mc-pick').onclick = function () {
    var same = S.w && S.w.id === weekId();
    var kept = same ? S.w.list.filter(function (x) { return x.ok; }) : [];
    var pool = actions().filter(function (x) { return !S.d[x.s][x.a] && !kept.some(function (k) { return k.t === x.t; }); });
    if (pool.length + kept.length < 3) { note(T.weekNone); return; }
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    // One from each area first, so the week is not all of one kind. Avoid last picks when there is enough choice.
    var last = S.w ? S.w.list.map(function (x) { return x.t; }) : [];
    var rank = function (x) { return last.indexOf(x.t) >= 0 ? 1 : 0; };
    pool.sort(function (x, y) { return rank(x) - rank(y); });
    var used = {}; var out = [];
    pool.forEach(function (x) { if (out.length + kept.length < 3 && !used[x.s] && !rank(x)) { used[x.s] = 1; out.push(x); } });
    pool.forEach(function (x) { if (out.length + kept.length < 3 && out.indexOf(x) < 0) out.push(x); });
    S.w = { id: weekId(), list: kept.concat(out.map(function (x) { return { t: x.t, s: S.s[x.s].trim(), ok: 0 }; })) };
    save(); week();
    track('goal_chart_week_pick');
  };

  // ---- image, paper, file ----------------------------------------------------------
  function at(r, c) {
    var b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    var p = (r % 3) * 3 + c % 3;
    if (b === 4 && p === 4) return { k: 'core', t: S.c };
    if (b === 4 || p === 4) return { k: 'area', t: S.s[areaAt(b === 4 ? p : b)] };
    return { k: '', t: S.a[areaAt(b)][areaAt(p)], d: S.d[areaAt(b)][areaAt(p)] };
  }
  function lines(g, text, max) {
    var out = []; var line = '';
    // Words stay whole where they fit; Korean keeps spaces, Chinese and Japanese break anywhere.
    var parts = text.trim().split(/(\s+)/).reduce(function (a, w) { return a.concat(g.measureText(w).width > max || /[\u3040-\u30ff\u4e00-\u9fff]/.test(w) ? Array.from(w) : [w]); }, []);
    parts.forEach(function (w) {
      if (line && g.measureText(line + w).width > max) { out.push(line.trim()); line = w.trim() ? w : ''; } else line += w;
    });
    if (line.trim()) out.push(line.trim());
    return out;
  }
  // A word wider than the box asks for smaller letters instead of being cut in two.
  function wide(g, text, max) { return text.split(/[\s\u3040-\u30ff\u4e00-\u9fff]+/).some(function (w) { return g.measureText(w).width > max; }); }
  function picture() {
    var c = document.createElement('canvas');
    var pad = 40; var cell = 200; var gap = 10; var top = 40;
    c.width = pad * 2 + cell * 9 + gap * 2; c.height = c.width + 50;
    var g = c.getContext('2d');
    g.fillStyle = '#FBFAF5'; g.fillRect(0, 0, c.width, c.height);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    var font = getComputedStyle(document.body).fontFamily;
    for (var r = 0; r < 9; r++) for (var q = 0; q < 9; q++) {
      var x = pad + q * cell + Math.floor(q / 3) * gap; var y = top + r * cell + Math.floor(r / 3) * gap;
      var o = at(r, q);
      g.fillStyle = o.k === 'core' ? '#6242AD' : o.k === 'area' ? '#D6EEE2' : o.d ? '#FFF0B8' : '#FFFFFF';
      g.strokeStyle = '#DBDAD2'; g.lineWidth = 2;
      g.fillRect(x + 2, y + 2, cell - 4, cell - 4); g.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      g.fillStyle = o.k === 'core' ? '#FFFFFF' : o.k === 'area' ? '#1C4A36' : '#242039';
      var text = (o.d ? '✓ ' : '') + o.t; var size = 32; var rows;
      do { g.font = (o.k ? '700 ' : '500 ') + size + 'px ' + font; rows = lines(g, text, cell - 28); size -= 2; } while ((rows.length * (size + 2) * 1.3 > cell - 24 || wide(g, text, cell - 28)) && size > 14);
      rows.forEach(function (s, i) { g.fillText(s, x + cell / 2, y + cell / 2 + (i - (rows.length - 1) / 2) * (size + 2) * 1.3); });
    }
    g.fillStyle = '#5C586A'; g.font = '500 26px ' + font;
    g.fillText('dopabrain.com', c.width / 2, c.height - 34);
    return c;
  }
  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  }
  $('mc-img').onclick = function () {
    picture().toBlob(function (b) { if (b) download(b, 'goal-chart.png'); }, 'image/png');
    track('goal_chart_image');
  };
  var blankPaper = false;
  function paper() {
    var box = $('mc-paper');
    box.textContent = '';
    var t = document.createElement('table');
    for (var r = 0; r < 9; r++) {
      var tr = t.insertRow();
      for (var c = 0; c < 9; c++) {
        var o = at(r, c); var td = tr.insertCell();
        td.className = o.k + (c && c % 3 === 0 ? ' l' : '') + (r && r % 3 === 0 ? ' t' : '');
        td.textContent = blankPaper ? '' : (o.d ? '✓ ' : '') + o.t;
      }
    }
    box.appendChild(t);
  }
  window.addEventListener('beforeprint', paper);
  window.addEventListener('afterprint', function () { blankPaper = false; });
  $('mc-print').onclick = function () { blankPaper = false; paper(); track('goal_chart_print', { surface: 'filled' }); window.print(); };
  $('mc-blank').onclick = function () { blankPaper = true; paper(); track('goal_chart_print', { surface: 'blank' }); window.print(); };
  $('mc-pdf').addEventListener('click', function () { track('goal_chart_print', { surface: 'pdf' }); });
  $('mc-backup').onclick = function () { download(new Blob([JSON.stringify(S)], { type: 'application/json' }), 'goal-chart-backup.json'); track('goal_chart_backup'); };
  $('mc-restore').onclick = function () { $('mc-file').click(); };
  $('mc-file').onchange = function () {
    var f = this.files[0]; var input = this;
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var o = null;
      try { o = f.size < 200000 ? clean(JSON.parse(rd.result)) : null; } catch (e) {}
      input.value = '';
      if (!o) { say(T.bad); return; }
      var before = JSON.stringify(S);
      S = o; save(); draw(); week(); say(T.restored, before);
    };
    rd.readAsText(f);
  };
  $('mc-clear').onclick = function () {
    var before = JSON.stringify(S);
    S = empty(); save(); setMode('write'); go(4); week(); say(T.cleared, before);
  };
  all('[data-rel]').forEach(function (a) { a.addEventListener('click', function () { track('content_cta_click', { surface: 'goal_chart_related', link_url: a.pathname }); }); });

  draw(); week();
  if (returning && (S.c || actions().length)) track('goal_chart_return');
})();
