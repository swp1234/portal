// Sliding number puzzle solver, 3x3 to 6x6. The first half only calculates: it runs in the page, in a worker and in the check script.
// The second half draws. The board stays in this browser; analytics only learns which button was used.
(function (root) {
  'use strict';
  // A board is an array of n*n numbers read row by row, 0 is the gap. Solved: 1, 2, 3 ... and the gap last.
  // A move is the place of the tile that slides into the gap.
  function near(n) {
    var out = [];
    for (var i = 0; i < n * n; i++) { var r = Math.floor(i / n); var c = i % n; var a = []; if (r) a.push(i - n); if (r < n - 1) a.push(i + n); if (c) a.push(i - 1); if (c < n - 1) a.push(i + 1); out.push(a); }
    return out;
  }
  function solved(b) { for (var i = 0; i < b.length - 1; i++) if (b[i] !== i + 1) return false; return true; }
  function solvable(b, n) {
    var inv = 0;
    for (var i = 0; i < b.length; i++) for (var j = i + 1; j < b.length; j++) if (b[i] && b[j] && b[i] > b[j]) inv++;
    return (n % 2 ? inv : inv + n - 1 - Math.floor(b.indexOf(0) / n)) % 2 === 0;
  }
  // Gap first (gap, 1, 2, 3 ...) is the usual puzzle turned half round with the numbers counted from the other end.
  function turn(b) { var N = b.length; return b.map(function (_, i) { var t = b[N - 1 - i]; return t ? N - t : 0; }); }
  function play(b, moves) { b = b.slice(); var z = b.indexOf(0); moves.forEach(function (m) { b[z] = b[m]; b[m] = 0; z = m; }); return b; }

  // The order people use: rows from the top, then columns from the left, until a 3x3 is left.
  // The last two of a row or column go in together, because one alone would block the other.
  function plan(n) {
    var out = [];
    for (var k = 0; k < n - 3; k++) {
      var row = []; for (var c = k; c < n; c++) row.push(k * n + c);
      while (row.length > 2) out.push([row.shift()]); out.push(row);
      var col = []; for (var r = k + 1; r < n; r++) col.push(r * n + k);
      while (col.length > 2) out.push([col.shift()]); out.push(col);
    }
    return out;
  }
  // Shortest way to bring one or two tiles home without touching the fixed places.
  function bring(b, n, homes, fixed, adj) {
    var N = n * n; var K = homes.length; var z = b.indexOf(0); var p = homes.map(function (h) { return b.indexOf(h + 1); });
    var size = K === 2 ? N * N * N : N * N; var from = new Int32Array(size).fill(-1);
    var start = z * N + p[0]; if (K === 2) start = start * N + p[1];
    var list = [start]; from[start] = start;
    for (var i = 0; i < list.length; i++) {
      var s = list[i]; var b2 = K === 2 ? s % N : -1; var q = K === 2 ? Math.floor(s / N) : s; var a = q % N; var g = Math.floor(q / N);
      if (a === homes[0] && (K === 1 || b2 === homes[1])) { var way = []; while (s !== start) { way.push(Math.floor(s / (K === 2 ? N * N : N))); s = from[s]; } return way.reverse(); }
      for (var j = 0; j < adj[g].length; j++) {
        var m = adj[g][j]; if (fixed[m]) continue;
        var t = m * N + (a === m ? g : a); if (K === 2) t = t * N + (b2 === m ? g : b2);
        if (from[t] < 0) { from[t] = s; list.push(t); }
      }
    }
    return null;
  }
  // The last 3x3, always the fewest moves: search from the solved corner once and read every position off it.
  var corner = null;
  function key9(a) { var k = 0; for (var i = 0; i < 9; i++) k = k * 9 + a[i]; return k; }
  function last9(b, n) {
    var cells = []; for (var r = n - 3; r < n; r++) for (var c = n - 3; c < n; c++) cells.push(r * n + c);
    if (!corner) {
      corner = new Map(); var adj = near(3); var goal = [1, 2, 3, 4, 5, 6, 7, 8, 0]; var list = [[goal, 8]]; corner.set(key9(goal), -1);
      for (var i = 0; i < list.length; i++) { var x = list[i][0]; var z = list[i][1]; adj[z].forEach(function (m) { var y = x.slice(); y[z] = y[m]; y[m] = 0; var k = key9(y); if (!corner.has(k)) { corner.set(k, z); list.push([y, m]); } }); }
    }
    var small = cells.map(function (p) { var t = b[p]; return t ? cells.indexOf(t - 1) + 1 : 0; }); var out = []; var hole = small.indexOf(0);
    for (;;) { var to = corner.get(key9(small)); if (to === undefined) return null; if (to < 0) return out; small[hole] = small[to]; small[to] = 0; hole = to; out.push(cells[to]); }
  }
  // [{tiles: numbers that come home, moves}] with empty steps left out.
  function learn(b, n) {
    var adj = near(n); var fixed = []; var out = [];
    b = b.slice();
    plan(n).forEach(function (homes) { var w = bring(b, n, homes, fixed, adj); b = play(b, w); homes.forEach(function (h) { fixed[h] = true; }); out.push({ tiles: homes.map(function (h) { return h + 1; }), moves: w }); });
    out.push({ tiles: null, moves: last9(b, n) });
    return out.filter(function (s) { return s.moves.length; });
  }

  // How many moves are needed at least: distance of every tile, and two more for each pair that must pass in its own row or column.
  function rows(b, n) {
    var h = 0;
    for (var l = 0; l < n; l++) for (var way = 0; way < 2; way++) {
      var g = []; for (var i = 0; i < n; i++) { var t = way ? b[i * n + l] : b[l * n + i]; if (t && (way ? (t - 1) % n : Math.floor((t - 1) / n)) === l) g.push(way ? Math.floor((t - 1) / n) : (t - 1) % n); }
      while (g.length > 1) { // take out the tile that stands in the way of most others
        var most = 0; var at = -1;
        for (i = 0; i < g.length; i++) { var c = 0; for (var j = 0; j < g.length; j++) if ((i < j && g[i] > g[j]) || (i > j && g[i] < g[j])) c++; if (c > most) { most = c; at = i; } }
        if (!most) break; g.splice(at, 1); h += 2;
      }
    }
    return h;
  }
  function far(b, n) { var h = 0; for (var i = 0; i < b.length; i++) if (b[i]) h += Math.abs(Math.floor(i / n) - Math.floor((b[i] - 1) / n)) + Math.abs(i % n - (b[i] - 1) % n); return h; }
  // Keeps the most promising boards at every move. Short, not proven shortest.
  function beam(b, n, width) {
    var adj = near(n); var now = [{ b: b, z: b.indexOf(0), up: null, m: -1 }]; var seen = new Set([b.join()]);
    for (var d = 0; d < 600; d++) {
      var next = [];
      for (var i = 0; i < now.length; i++) {
        var s = now[i]; if (solved(s.b)) { var w = []; while (s.up) { w.push(s.m); s = s.up; } return w.reverse(); }
        for (var j = 0; j < adj[s.z].length; j++) { var m = adj[s.z][j]; var y = s.b.slice(); y[s.z] = y[m]; y[m] = 0; var k = y.join(); if (seen.has(k)) continue; seen.add(k); next.push({ b: y, z: m, up: s, m: m, h: far(y, n) + rows(y, n) }); }
      }
      next.sort(function (p, q) { return p.h - q.h; }); now = next.slice(0, width);
      if (!now.length) return null;
    }
    return null;
  }
  // Fewest moves by deepening search; gives up after `ms`. Used up to 4x4.
  function fewest(b, n, ms, max) {
    var adj = near(n); var end = Date.now() + ms; var seen = 0; var way = []; b = b.slice();
    var line = function (l, w) { // conflicts of one row or column
      var g = []; for (var i = 0; i < n; i++) { var t = w ? b[i * n + l] : b[l * n + i]; if (t && (w ? (t - 1) % n : Math.floor((t - 1) / n)) === l) g.push(w ? Math.floor((t - 1) / n) : (t - 1) % n); }
      var h = 0; while (g.length > 1) { var most = 0; var at = -1; for (i = 0; i < g.length; i++) { var c = 0; for (var j = 0; j < g.length; j++) if ((i < j && g[i] > g[j]) || (i > j && g[i] < g[j])) c++; if (c > most) { most = c; at = i; } } if (!most) break; g.splice(at, 1); h += 2; } return h;
    };
    var LOST = -1; var FOUND = -2; var cache = new Map();
    var conf = function (l, w) { var k = w * 8 + l; for (var i = 0; i < n; i++) k = k * n * n + (w ? b[i * n + l] : b[l * n + i]); var v = cache.get(k); if (v === undefined) { v = line(l, w); cache.set(k, v); } return v; };
    function go(z, from, g, md, lc, bound) {
      var f = g + md + lc; if (f > bound) return f; if (!md) return FOUND;
      if ((++seen & 4095) === 0 && Date.now() > end) return LOST;
      var min = Infinity;
      for (var i = 0; i < adj[z].length; i++) {
        var m = adj[z][i]; if (m === from) continue; var t = b[m] - 1; var hr = Math.floor(t / n); var hc = t % n;
        var flat = Math.floor(m / n) === Math.floor(z / n); var w = flat ? 1 : 0; // sliding along a row changes two columns, and the other way round
        var l1 = flat ? m % n : Math.floor(m / n); var l2 = flat ? z % n : Math.floor(z / n);
        var md2 = md + Math.abs(Math.floor(z / n) - hr) + Math.abs(z % n - hc) - Math.abs(Math.floor(m / n) - hr) - Math.abs(m % n - hc);
        var old = conf(l1, w) + conf(l2, w); b[z] = b[m]; b[m] = 0; var lc2 = lc - old + conf(l1, w) + conf(l2, w);
        way.push(m); var r = go(m, z, g + 1, md2, lc2, bound); if (r < 0) return r; way.pop(); b[m] = b[z]; b[z] = 0;
        if (r < min) min = r;
      }
      return min;
    }
    var bound = far(b, n) + rows(b, n);
    while (bound < max) { var r = go(b.indexOf(0), -1, 0, far(b, n), rows(b, n), bound); if (r === FOUND) return way; if (r === LOST) return null; bound = r; }
    return []; // nothing shorter than `max`
  }
  // {moves, best}: best says that no shorter way exists.
  function short(b, n, ms) {
    if (solved(b)) return { moves: [], best: true };
    if (n === 3) return { moves: last9(b, 3), best: true };
    var w = beam(b, n, n === 4 ? 1200 : n === 5 ? 700 : 400) || beam(b, n, 2000);
    if (!w) w = learn(b, n).reduce(function (a, s) { return a.concat(s.moves); }, []);
    if (n === 4) { var f = fewest(b, n, ms, w ? w.length : 81); if (f) return { moves: f.length ? f : w, best: true }; }
    return { moves: w, best: false };
  }
  var E = { near: near, solved: solved, solvable: solvable, turn: turn, play: play, plan: plan, learn: learn, short: short, beam: beam, last9: last9 };
  if (typeof module !== 'undefined' && module.exports) { module.exports = E; return; }
  if (typeof document === 'undefined') { root.onmessage = function (e) { root.postMessage({ id: e.data.id, way: short(e.data.b, e.data.n, 6000) }); }; return; }
  root.NumberPuzzle = E;
})(typeof self !== 'undefined' ? self : this);

if (typeof document !== 'undefined') (function () {
  'use strict';
  var E = window.NumberPuzzle;
  var T = JSON.parse(document.getElementById('np-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-number-puzzle';
  var SRC = [].filter.call(document.scripts, function (s) { return /number-puzzle-solver\.js/.test(s.src); })[0].src;
  var $ = function (id) { return document.getElementById(id); };
  var S = null; // {n, first, cells: numbers, null for not filled in yet}
  var at = 0; // the cell filled in next
  var W = null; // the way shown: {mode, start, steps: [{tiles, from, to}], moves, best, i}
  var ask = 0; var worker = null; var timer = null;

  function track(name) { if (typeof window.gtag !== 'function') return; try { window.gtag('event', name, { content_language: LANG }); } catch (e) {} }
  // Korean particles follow the sound of the last digit: 1, 3, 6, 7, 8 and 0 end in a consonant.
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }).replace(/(\d)(을|과)\([를와]\)/g, function (_, d, p) { return d + ('136780'.indexOf(d) >= 0 ? p : p === '을' ? '를' : '와'); }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fresh(n) { var c = []; for (var i = 0; i < n * n; i++) c.push(null); return { n: n, first: false, cells: c }; }
  function good(o) {
    if (!o || [3, 4, 5, 6].indexOf(o.n) < 0 || !Array.isArray(o.cells) || o.cells.length !== o.n * o.n) return false;
    var seen = {}; return o.cells.every(function (v) { if (v === null) return true; if (!Number.isInteger(v) || v < 0 || v >= o.cells.length || seen[v]) return false; seen[v] = 1; return true; });
  }
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY)); if (good(o)) return { n: o.n, first: !!o.first, cells: o.cells }; } catch (e) {} return fresh(4); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function empty() { return S.cells.indexOf(null); }

  // ---- filling in ------------------------------------------------------------------
  function cellName(i) { return put(T.cell, { r: Math.floor(i / S.n) + 1, c: i % S.n + 1 }); }
  function fill() {
    stop(); W = null; $('np-way').hidden = true; $('np-enter').hidden = false; $('np-bad').hidden = true;
    var g = $('np-grid'); g.textContent = ''; g.style.setProperty('--n', S.n); g.className = 'np-grid is-edit';
    S.cells.forEach(function (v, i) {
      var b = el('button', v === null ? 'is-empty' : v ? '' : 'is-gap', v === null ? '' : v || T.gap); b.type = 'button';
      if (i === at) b.className += ' is-now'; b.setAttribute('aria-label', cellName(i) + (v === null ? '' : ': ' + (v || T.gap)));
      b.setAttribute('aria-pressed', String(i === at));
      b.addEventListener('click', function () { at = i; fill(); $('np-grid').children[i].focus({ preventScroll: true }); }); g.appendChild(b);
    });
    var p = $('np-pad'); p.textContent = '';
    for (var k = 1; k <= S.n * S.n; k++) (function (v) {
      var b = el('button', v ? '' : 'is-gap', v || T.gap); b.type = 'button'; b.disabled = S.cells.indexOf(v) >= 0; b.dataset.v = v;
      b.addEventListener('click', function () { type(v); }); p.appendChild(b);
    })(k % (S.n * S.n));
    var left = S.cells.filter(function (v) { return v === null; }).length;
    $('np-ask').textContent = left ? put(T.ask, { c: cellName(at) }) : T.full;
    $('np-back').disabled = left === S.cells.length;
    [].forEach.call(document.querySelectorAll('[data-n]'), function (b) { b.setAttribute('aria-pressed', String(+b.dataset.n === S.n)); });
    $('np-first').checked = S.first;
    save();
  }
  function type(v) {
    if (S.cells.indexOf(v) >= 0) return;
    S.cells[at] = v;
    var left = S.cells.filter(function (x) { return x === null; }).length;
    if (left === 1) S.cells[empty()] = S.cells.map(function (_, i) { return i; }).filter(function (x) { return S.cells.indexOf(x) < 0; })[0]; // only one number is left for the last cell
    if (left <= 1) { save(); track('number_puzzle_solve'); solve(); return; }
    var next = at; do { next = (next + 1) % S.cells.length; } while (S.cells[next] !== null); at = next; fill();
    var q = $('np-pad').querySelector('button:not(:disabled)'); if (q) q.focus({ preventScroll: true });
  }
  function back() {
    for (var i = 1; i <= S.cells.length; i++) { var j = ((at - i) % S.cells.length + S.cells.length) % S.cells.length; if (S.cells[j] !== null) { S.cells[j] = null; at = j; break; } }
    fill();
  }

  // ---- solving ---------------------------------------------------------------------
  function inside() { return S.first ? E.turn(S.cells) : S.cells.slice(); }
  var spot = function (p) { return S.first ? S.cells.length - 1 - p : p; };
  var tile = function (t) { return S.first ? S.cells.length - t : t; };
  function solve() {
    var b = inside(); var N = b.length;
    if (!E.solvable(b, S.n)) { bad(); return; }
    if (E.solved(b)) { at = 0; fill(); $('np-ask').textContent = T.done; return; }
    show('learn');
  }
  function bad() {
    fill(); $('np-ask').textContent = '';
    var other = S.first ? S.cells.slice() : E.turn(S.cells); var N = S.cells.length;
    $('np-bad').hidden = false; $('np-other').hidden = !E.solvable(other, S.n);
    $('np-other').querySelector('p').textContent = S.first ? T.otherLast : T.otherFirst;
    var a = S.first ? 1 : N - 2; $('np-swap').textContent = put(T.swap, { a: a, b: a + 1 }); $('np-swap').dataset.a = a;
    $('np-bad').scrollIntoView({ block: 'nearest' }); track('number_puzzle_impossible');
  }
  function show(mode) {
    stop(); var b = inside(); var id = ++ask; $('np-first').checked = S.first;
    $('np-enter').hidden = true; $('np-bad').hidden = true; $('np-way').hidden = false;
    [].forEach.call(document.querySelectorAll('[data-mode]'), function (x) { x.setAttribute('aria-pressed', String(x.dataset.mode === mode)); });
    if (mode === 'learn') {
      var m = []; var steps = E.learn(b, S.n).map(function (s) { var f = m.length; m = m.concat(s.moves); return { tiles: s.tiles && s.tiles.map(tile), from: f, to: m.length }; });
      way({ mode: mode, start: b, steps: steps, moves: m, best: false }); return;
    }
    $('np-sum').textContent = T.think; $('np-steps').textContent = '';
    var got = function (r) { if (id !== ask) return; way({ mode: mode, start: b, steps: [{ tiles: null, from: 0, to: r.moves.length }], moves: r.moves, best: r.best }); };
    var here = function () { setTimeout(function () { got(E.short(b, S.n, 1500)); }, 30); };
    try {
      if (worker) worker.terminate(); worker = new Worker(SRC);
      worker.onmessage = function (e) { if (e.data.id === id) got(e.data.way); }; worker.onerror = function () { if (id === ask) here(); }; worker.postMessage({ id: id, b: b, n: S.n });
    } catch (e) { here(); }
  }
  function way(w) { W = w; W.i = 0; var ol = $('np-steps'); ol.textContent = '';
    $('np-sum').textContent = put(w.mode === 'learn' ? T.sumLearn : w.best ? T.sumBest : T.sumShort, { n: w.moves.length });
    w.steps.forEach(function (s) {
      var li = el('li'); var b = el('button', 'np-step'); b.type = 'button'; b.appendChild(el('span', '', w.mode === 'learn' ? stage(s) : T.all)); b.appendChild(el('b', '', put(T.times, { n: s.to - s.from })));
      b.addEventListener('click', function () { stop(); W.i = s.from; draw(); $('np-grid').scrollIntoView({ block: 'center' }); }); li.appendChild(b);
      var pos = E.play(w.start, w.moves.slice(0, s.from)); var line = [];
      for (var i = s.from; i < s.to; i++) { line.push(tile(pos[w.moves[i]]) + arrow(w.moves[i], pos.indexOf(0))); pos = E.play(pos, [w.moves[i]]); }
      li.appendChild(el('p', 'np-list', line.join(' '))); ol.appendChild(li);
    });
    draw();
  }
  function stage(s) { return s.tiles ? put(s.tiles.length > 1 ? T.two : T.one, { a: Math.min.apply(null, s.tiles), b: Math.max.apply(null, s.tiles) }) : T.rest; }
  function side(from, to) { from = spot(from); to = spot(to); return to === from - 1 ? 0 : to === from + 1 ? 1 : to < from ? 2 : 3; }
  function arrow(from, to) { return '←→↑↓'[side(from, to)]; }
  function draw() {
    var pos = E.play(W.start, W.moves.slice(0, W.i)); var N = pos.length; var m = W.moves[W.i]; var g = $('np-grid'); g.textContent = ''; g.style.setProperty('--n', S.n); g.className = 'np-grid';
    for (var i = 0; i < N; i++) {
      var p = spot(i); var t = pos[p]; var b = el('button', !t ? 'is-gap' : p === m ? 'is-move' : t === p + 1 ? 'is-home' : '', t ? tile(t) : ''); b.type = 'button'; b.disabled = p !== m;
      if (p === m) { b.appendChild(el('i', '', arrow(m, pos.indexOf(0)))); b.addEventListener('click', function () { stop(); step(1); }); }
      if (!t) b.setAttribute('aria-label', T.gap);
      g.appendChild(b);
    }
    var done = W.i === W.moves.length; var s = W.steps.filter(function (x) { return W.i >= x.from && W.i < x.to; })[0];
    $('np-say').textContent = done ? T.end : put(T.say, { t: tile(pos[m]), d: T.dirs[side(m, pos.indexOf(0))] });
    $('np-now').textContent = done ? '' : (W.mode === 'learn' ? stage(s) + ' · ' : '') + (W.i + 1) + ' / ' + W.moves.length;
    $('np-prev').disabled = !W.i; $('np-next').disabled = done; $('np-auto').disabled = done; $('np-auto').textContent = timer ? T.pause : T.auto;
    [].forEach.call($('np-steps').children, function (li, k) { li.className = W.steps[k] === s ? 'is-on' : ''; });
  }
  function step(d) { if (!W) return; W.i = Math.max(0, Math.min(W.moves.length, W.i + d)); if (W.i === W.moves.length) { stop(); track('number_puzzle_end'); } draw(); }
  function stop() { clearInterval(timer); timer = null; }

  S = load(); at = Math.max(0, empty()); fill();
  if (empty() < 0) solve();
  [].forEach.call(document.querySelectorAll('[data-n]'), function (b) { b.addEventListener('click', function () { var f = S.first; if (+b.dataset.n === S.n && empty() === 0) return; S = fresh(+b.dataset.n); S.first = f; at = 0; fill(); }); });
  [].forEach.call(document.querySelectorAll('[data-mode]'), function (b) { b.addEventListener('click', function () { show(b.dataset.mode); track(b.dataset.mode === 'learn' ? 'number_puzzle_learn' : 'number_puzzle_short'); }); });
  $('np-first').addEventListener('change', function () { S.first = this.checked; save(); if (empty() < 0) solve(); });
  $('np-back').addEventListener('click', back);
  $('np-new').addEventListener('click', function () { var f = S.first; S = fresh(S.n); S.first = f; at = 0; fill(); });
  $('np-ex').addEventListener('click', function () { S.cells = T.ex[S.n].slice(); at = 0; save(); track('number_puzzle_example'); solve(); });
  $('np-other').querySelector('button').addEventListener('click', function () { S.first = !S.first; save(); solve(); });
  $('np-swap').addEventListener('click', function () { var a = +this.dataset.a; var i = S.cells.indexOf(a); var j = S.cells.indexOf(a + 1); S.cells[i] = a + 1; S.cells[j] = a; save(); solve(); });
  $('np-edit').addEventListener('click', function () { at = 0; fill(); });
  $('np-restart').addEventListener('click', function () { var f = S.first; S = fresh(S.n); S.first = f; at = 0; fill(); });
  $('np-prev').addEventListener('click', function () { stop(); step(-1); });
  $('np-next').addEventListener('click', function () { stop(); step(1); });
  $('np-auto').addEventListener('click', function () { if (timer) stop(); else timer = setInterval(function () { step(1); }, 900); draw(); });
  $('np-pad').addEventListener('keydown', function (e) { if (e.key === 'Backspace') { e.preventDefault(); back(); } });
})();
