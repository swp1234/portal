// Classroom seating chart. Names, rules and seats stay in this browser; analytics only learns which button was used.
// Seats are "row,column" with row 0 at the board. "Beside" means the same desk pair, or the next seat when desks stand alone.
(function () {
  'use strict';
  var T = JSON.parse(document.getElementById('sc-text').textContent);
  var LANG = document.documentElement.lang;
  var KEY = 'dopabrain-seating';
  var $ = function (id) { return document.getElementById(id); };
  var BLANK = { v: 1, names: '', cols: 6, rows: 5, pairs: true, off: [], rules: [], avoid: true, title: '', flip: false, seats: {}, lock: [], hist: [], sized: false };
  var S = JSON.parse(JSON.stringify(BLANK));
  var mode = 0;
  var picked = null;
  var cover = {};
  var broken = [];
  var toastTimer;
  var warned = false;

  function track(name) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, { content_language: LANG }); } catch (e) {}
  }
  var put = function (s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(text) {
    var box = $('sc-toast');
    box.textContent = text;
    box.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('is-on'); }, 4000);
  }
  function msg(text, bad) { $('sc-msg').textContent = text; $('sc-msg').classList.toggle('is-bad', !!bad); }
  function save() {
    S.cover = Object.keys(cover); // a reload in the middle of a reveal must not show the rest
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!warned) { warned = true; $('sc-saved').textContent = T.nosave; } }
  }

  // ---- the class and the room ------------------------------------------------
  // Two students with the same name become "Name" and "Name (2)", so rules and seats can tell them apart.
  function oneName(line) {
    var cells = line.split('\t').map(function (x) { return x.trim(); }).filter(Boolean);
    var words = cells.filter(function (x) { return !/^\d+[.)]?$/.test(x); });
    if (!words.length) return cells[0];
    return words.join(' ').replace(/^\d+[.)]?\s+(?=\S)|^\d+[.)](?=\S)/, '');
  }
  // A list copied from a spreadsheet brings titles, a heading row and other columns along. When in doubt a word stays, because losing a real name is worse.
  // Headings are compared without spaces and without a note in brackets: "성 명(한글)" is "성명".
  var NAME = /^(이름|성명|성|명|학생|학생이름|학생명|학생성명|students?|studentnames?|names?|fullname|first|firstname|last|lastname|givennames?|surname|familyname|氏名|名前|生徒名|児童名|姓名|姓|名|学生姓名|nombres?|nombrecompleto|nombresyapellidos|apellidosynombres|apellidos?|alumnos?|alumnas?|nomes?|nomecompleto|nomedoaluno|sobrenome|alunos?|vorname|nachname|schüler|prénom|nom|nometprénom|nomprénom|élèves?|имя|фамилия|фио|ф\.и\.о\.?|фамилияимя|фамилия,имя|ученик|ad|soyad|adsoyad|ad[ıi]|soyad[ıi]|ad[ıi]soyad[ıi]|öğrenciad[ıi]|öğrenciad[ıi]soyad[ıi]|nama|namasiswa|namalengkap|namamurid|नाम|छात्रकानाम|विद्यार्थीकानाम)$/i;
  // On their own these can be a person, such as 성 유리, so they need another heading next to them.
  var SHORT = /^(성|명|姓|名|ad|nom|first|last)$/i;
  var SEXHEAD = /^(성별|gender|sex|m\/f|f\/m|b\/g|性別|性别|sexo|género|gênero|geschlecht|sexe|пол|cinsiyet|cinsiyeti|jeniskelamin|l\/p|p\/l|लिंग)$/i;
  var OTHER = /^(번호|순번|연번|학번|반|학년|비고|no\.?|#|id|studentid|grade|class|番号|出席番号|学号|序号|número|nº|n\.?º|nr\.?|numéro|n°|№|क्रमांक)$/i;
  var TITLE = /(명단|명렬표|명부|출석부|名单|名簿)$/;
  // One letter, or only one of the two words, can be a real name: 남 주혁, Emma B, Boy Setiawan.
  var PAIRS = ['남|여', '남자|여자', '남학생|여학생', 'male|female', 'boy|girl', '男|女', '男子|女子', '男生|女生', 'мужской|женский', 'erkek|kadın', 'erkek|kız', 'laki-laki|perempuan', 'पुरुष|महिला', 'लड़का|लड़की'];
  var bare = function (c) { return c.replace(/[(（\[].*$/, '').replace(/\s+|[*:：]+$/g, ''); };
  var isNo = function (x) { return /^\d+[.)]?$/.test(x); };
  function sheet(lines) {
    var rows = lines.map(function (x) { return x.split('\t').map(function (c) { return c.trim(); }); });
    var full = function (r) { return r.filter(Boolean); };
    var known = function (c) { c = bare(c); return NAME.test(c) || SEXHEAD.test(c) || OTHER.test(c); };
    var tabs = lines.some(function (x) { return x.indexOf('\t') >= 0; });
    var at = -1;
    for (var h = 0; h < 3 && h < rows.length && at < 0; h++) {
      var f = full(rows[h]); var words = f.length === 1 ? f[0].split(/\s+/) : f;
      if (words.every(known) || (f.length > 1 && f.some(function (c) { c = bare(c); return (NAME.test(c) && !SHORT.test(c)) || SEXHEAD.test(c); }))) at = h;
      else if (f.length > 1) break;
      else if (!tabs && !TITLE.test(f[0])) break;
    }
    var head = at < 0 ? [] : rows[at];
    if (at >= 0) rows = rows.slice(at + 1);
    else if (TITLE.test(full(rows[0]).join(' '))) rows.shift();
    // The heading says which columns are names. The same heading twice means two lists side by side.
    var groups = []; var raws = []; var bases = [];
    head.forEach(function (c, i) {
      var b = bare(c);
      if (tabs && !c && i && groups.length && groups[groups.length - 1].indexOf(i - 1) >= 0) { groups[groups.length - 1].push(i); return; }
      if (!tabs || !NAME.test(b)) return;
      if (!groups.length || raws.indexOf(c) >= 0) { groups.push([]); raws = []; bases = []; }
      if (bases.indexOf(b) < 0) groups[groups.length - 1].push(i);
      raws.push(c); bases.push(b);
    });
    if (groups.length) {
      var out = [];
      groups.forEach(function (g) { rows.forEach(function (r) { var n = g.map(function (i) { return r[i] || ''; }).filter(Boolean); if (n.length) out.push(n.join('\t')); }); });
      return out;
    }
    var wide = Math.max.apply(null, rows.map(function (r) { return r.length; }).concat(0));
    for (var c = 0; c < wide; c++) {
      var col = rows.map(function (r) { return (r[c] || '').toLowerCase(); });
      var both = col.every(Boolean) && PAIRS.some(function (p) { p = p.split('|'); return p.every(function (x) { return col.indexOf(x) >= 0; }) && col.every(function (x) { return p.indexOf(x) >= 0; }); });
      var named = rows.every(function (r) { return r.some(function (x, i) { return i !== c && x && !isNo(x); }); });
      if (SEXHEAD.test(bare(head[c] || '')) || (both && named)) rows.forEach(function (r) { r[c] = ''; });
    }
    // A number with no name next to it is an empty line of the list, unless the whole list is numbers.
    var numbered = rows.some(function (r) { var f = full(r); return f.length > 1 ? isNo(f[0]) && !f.every(isNo) : f.length && /^\d+[.)]?\s*\D/.test(f[0]) && !isNo(f[0]); });
    return rows.filter(function (r) { var f = full(r); return f.length && !(numbered && f.every(isNo)); }).map(function (r) { return r.join('\t'); });
  }
  function students() {
    var seen = Object.create(null);
    // Several lines: one line is one student, even "Smith, Olivia" or a number and a name pasted from a spreadsheet.
    var lines = S.names.split(/\r?\n/).filter(function (x) { return x.trim(); });
    return (lines.length > 1 ? sheet(lines).map(oneName) : S.names.split(/[\t,;、，]+/)).map(function (x) { return x.trim().slice(0, 40); }).filter(Boolean).slice(0, 144).map(function (x) {
      var n = x; var i = 2;
      while (seen[n]) n = x + ' (' + i++ + ')';
      seen[n] = true;
      return n;
    });
  }
  var rc = function (k) { return k.split(',').map(Number); };
  function cells() {
    var out = [];
    for (var r = 0; r < S.rows; r++) for (var c = 0; c < S.cols; c++) if (S.off.indexOf(r + ',' + c) < 0) out.push(r + ',' + c);
    return out;
  }
  function beside(a, b, pairs) { var x = rc(a); var y = rc(b); return x[0] === y[0] && Math.abs(x[1] - y[1]) === 1 && (!pairs || Math.floor(x[1] / 2) === Math.floor(y[1] / 2)); }
  function touching(a, b) { var x = rc(a); var y = rc(b); return Math.abs(x[0] - y[0]) <= 1 && Math.abs(x[1] - y[1]) <= 1; }
  function neighbours(seats, pairs) {
    var ks = Object.keys(seats); var out = Object.create(null);
    ks.forEach(function (a) { ks.forEach(function (b) { if (a !== b && beside(a, b, pairs)) out[seats[a] + '\n' + seats[b]] = true; }); });
    return out;
  }
  function liveRules(names) { return S.rules.filter(function (r) { return names.indexOf(r[1]) >= 0 && (r[0] === 2 || names.indexOf(r[2]) >= 0); }); }
  function tidy() {
    var names = students(); var free = cells(); var used = Object.create(null);
    Object.keys(S.seats).forEach(function (k) { var n = S.seats[k]; if (free.indexOf(k) < 0 || names.indexOf(n) < 0 || used[n]) delete S.seats[k]; else used[n] = true; });
    S.lock = S.lock.filter(function (k) { return S.seats[k]; });
  }
  function brokenRules(seats, names) {
    var at = Object.create(null); var front = Math.min.apply(null, cells().map(function (k) { return rc(k)[0]; }));
    Object.keys(seats).forEach(function (k) { at[seats[k]] = k; });
    return liveRules(names).filter(function (r) {
      var a = at[r[1]]; var b = at[r[2]];
      if (r[0] === 2) return a && rc(a)[0] !== front;
      if (!a || !b) return false;
      return r[0] === 0 ? touching(a, b) : !beside(a, b, S.pairs);
    });
  }
  function repeats(seats) {
    var last = S.hist[0]; if (!S.avoid || !last) return 0;
    var old = neighbours(last.seats, last.pairs); var now = neighbours(seats, S.pairs);
    return Object.keys(seats).filter(function (k) { return last.seats[k] === seats[k]; }).length + Object.keys(now).filter(function (k) { return old[k]; }).length / 2;
  }

  // ---- shuffling ---------------------------------------------------------------
  // Starts from a fair shuffle, then swaps seats until the rules hold (rules weigh far more than avoiding last time).
  function solve(names) {
    var all = cells();
    var fixed = Object.create(null);
    S.lock.forEach(function (k) { if (S.seats[k]) fixed[k] = S.seats[k]; });
    var held = Object.keys(fixed).map(function (k) { return fixed[k]; });
    var open = all.filter(function (k) { return !fixed[k]; });
    var people = names.filter(function (n) { return held.indexOf(n) < 0; });
    var pos = all.map(rc);
    var idx = Object.create(null); all.forEach(function (k, i) { idx[k] = i; });
    var id = Object.create(null); names.forEach(function (n, i) { id[n] = i; });
    var front = Math.min.apply(null, pos.map(function (p) { return p[0]; }));
    var rules = liveRules(names).map(function (r) { return [r[0], id[r[1]], id[r[2]]]; });
    var last = S.avoid ? S.hist[0] : null;
    var oldSeat = []; var oldPairs = [];
    if (last) {
      Object.keys(last.seats).forEach(function (k) { if (id[last.seats[k]] != null && idx[k] != null) oldSeat.push([id[last.seats[k]], idx[k]]); });
      Object.keys(neighbours(last.seats, last.pairs)).forEach(function (p) { var x = p.split('\n'); if (id[x[0]] != null && id[x[1]] != null && x[0] < x[1]) oldPairs.push([id[x[0]], id[x[1]]]); });
    }
    var side = function (i, j) { var x = pos[i]; var y = pos[j]; return x[0] === y[0] && Math.abs(x[1] - y[1]) === 1 && (!S.pairs || Math.floor(x[1] / 2) === Math.floor(y[1] / 2)); };
    function cost(at) {
      var c = 0; var i; var r; var a; var b;
      for (i = 0; i < rules.length; i++) {
        r = rules[i]; a = at[r[1]]; b = at[r[2]];
        if (r[0] === 2) { if (pos[a][0] !== front) c += 100 + pos[a][0] - front; } else if (r[0] === 0) { if (Math.abs(pos[a][0] - pos[b][0]) <= 1 && Math.abs(pos[a][1] - pos[b][1]) <= 1) c += 100; } else if (!side(a, b)) c += 100 + Math.min(9, Math.abs(pos[a][0] - pos[b][0]) + Math.abs(pos[a][1] - pos[b][1]));
      }
      for (i = 0; i < oldSeat.length; i++) if (at[oldSeat[i][0]] === oldSeat[i][1]) c += 1;
      for (i = 0; i < oldPairs.length; i++) if (side(at[oldPairs[i][0]], at[oldPairs[i][1]])) c += 1;
      return c;
    }
    var best = null; var bestCost = Infinity;
    for (var round = 0; round < 5 && bestCost > 0; round++) {
      var slots = open.map(function (k) { return idx[k]; });
      for (var i = slots.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = slots[i]; slots[i] = slots[j]; slots[j] = t; }
      var who = slots.map(function (_, n) { return n < people.length ? id[people[n]] : -1; });
      var at = [];
      Object.keys(fixed).forEach(function (k) { at[id[fixed[k]]] = idx[k]; });
      who.forEach(function (w, n) { if (w >= 0) at[w] = slots[n]; });
      var c = cost(at); var heat = 40;
      if (c < bestCost) { bestCost = c; best = at.slice(); }
      for (var step = 0; step < 24000 && bestCost > 0 && people.length; step++, heat *= 0.9996) {
        var x = Math.floor(Math.random() * people.length); var y = Math.floor(Math.random() * slots.length);
        if (x === y) continue;
        var sx = slots[x]; var sy = slots[y];
        at[who[x]] = sy; if (who[y] >= 0) at[who[y]] = sx;
        var next = cost(at);
        if (next <= c || Math.random() < Math.exp((c - next) / heat)) { c = next; slots[x] = sy; slots[y] = sx; if (c < bestCost) { bestCost = c; best = at.slice(); } } else { at[who[x]] = sx; if (who[y] >= 0) at[who[y]] = sy; }
      }
    }
    var out = {};
    names.forEach(function (n, i) { out[all[best[i]]] = n; });
    return out;
  }
  function shuffle() {
    var names = students(); var free = cells().length;
    if (names.length < 2) { msg(T.few, true); $('sc-names').focus(); return; }
    if (names.length > free) { msg(put(T.short, { n: names.length - free }), true); $('sc-view').scrollIntoView({ block: 'nearest' }); return; }
    tidy();
    S.seats = solve(names);
    picked = null; cover = {};
    if ($('sc-hide').checked) Object.keys(S.seats).forEach(function (k) { if (S.lock.indexOf(k) < 0) cover[k] = true; });
    draw(); report(); save();
    if ($('sc-view').getBoundingClientRect().top > window.innerHeight * 0.5 || $('sc-view').getBoundingClientRect().top < 0) $('sc-view').scrollIntoView();
    track('seating_shuffle');
  }
  function report() {
    var names = students(); var same = repeats(S.seats);
    broken = brokenRules(S.seats, names);
    msg(broken.length ? put(T.broke, { n: broken.length }) : same ? put(T.same, { n: same }) : T.ok, broken.length > 0);
    drawRules();
  }

  // ---- drawing -------------------------------------------------------------------
  // Seats in the order they appear on screen; the teacher's view turns the room around.
  function layout() {
    var out = [];
    for (var r = 0; r < S.rows; r++) for (var c = 0; c < S.cols; c++) out.push({ k: r + ',' + c, r: S.flip ? S.rows - 1 - r : r, c: S.flip ? S.cols - 1 - c : c });
    return out.sort(function (a, b) { return a.r - b.r || a.c - b.c; });
  }
  // Aisles sit between pairs, counted from the left of the class.
  function tracks(unit, gap) {
    var order = []; for (var c = 0; c < S.cols; c++) order.push(S.flip ? S.cols - 1 - c : c);
    var css = []; var col = {};
    order.forEach(function (c, i) {
      if (i && S.pairs && Math.floor(c / 2) !== Math.floor(order[i - 1] / 2)) css.push(gap);
      css.push(unit); col[c] = css.length;
    });
    return { css: css.join(' '), col: col };
  }
  function draw() {
    var grid = $('sc-grid'); var tr = tracks('minmax(58px,1fr)', '10px'); var focus = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.k;
    grid.textContent = ''; grid.style.gridTemplateColumns = tr.css;
    $('sc-room').classList.toggle('is-flip', S.flip);
    var n = 0;
    layout().forEach(function (p) {
      var k = p.k; var name = S.seats[k]; var off = S.off.indexOf(k) >= 0; var lock = S.lock.indexOf(k) >= 0;
      var b = el('button', 'sc-seat');
      b.type = 'button'; b.dataset.k = k;
      b.style.gridColumn = tr.col[rc(k)[1]]; b.style.gridRow = p.r + 1;
      if (off) { b.className += ' is-off'; b.textContent = '×'; b.setAttribute('aria-label', $('sc-tool').querySelector('[data-m="2"]').textContent); } else if (cover[k]) { b.className += ' is-cover'; b.textContent = '?'; b.setAttribute('aria-label', T.aCover + ' ' + (++n)); } else if (name) { b.textContent = name; if (name.length > 5) b.className += ' is-long'; if (lock) { b.className += ' is-lock'; b.setAttribute('aria-label', name + ', ' + T.aLock); } } else { b.className += ' is-free'; b.setAttribute('aria-label', T.aFree); }
      if (picked === k) b.setAttribute('aria-pressed', 'true');
      grid.appendChild(b);
      if (focus === k) b.focus({ preventScroll: true });
    });
    hint();
    $('sc-all').hidden = !Object.keys(cover).length;
    $('sc-keep').hidden = !Object.keys(S.seats).length || !$('sc-all').hidden;
    var names = students(); var seated = Object.keys(S.seats).map(function (k) { return S.seats[k]; });
    var left = seated.length ? names.filter(function (x) { return seated.indexOf(x) < 0; }) : [];
    $('sc-left').hidden = !left.length;
    $('sc-left').querySelector('p').textContent = put(T.left, { x: left.join(', ') });
    $('sc-seat').hidden = cells().length < names.length;
    $('sc-count').textContent = names.length ? put(T.count, { n: names.length }) : '';
    $('sc-fill').hidden = !!S.names.trim();
  }
  function hint() { var b = document.querySelector('.sc-scroll'); $('sc-swipe').hidden = b.scrollWidth <= b.clientWidth + 1; }
  window.addEventListener('resize', hint);
  function ruleText(r) { return r[1] + (r[0] === 2 ? '' : ' · ' + r[2]) + ': ' + T.kinds[r[0]]; }
  function drawRules() {
    var names = students(); var live = liveRules(names); var list = $('sc-list');
    ['sc-a', 'sc-b'].forEach(function (id) {
      var s = $(id); var old = s.value;
      s.textContent = '';
      s.appendChild(new Option(T.pick, ''));
      names.forEach(function (n) { s.appendChild(new Option(n, n)); });
      s.value = names.indexOf(old) >= 0 ? old : '';
    });
    $('sc-b').hidden = $('sc-kind').value === '2';
    list.textContent = '';
    live.forEach(function (r) {
      var li = el('li', broken.indexOf(r) >= 0 ? 'is-broken' : ''); var b = el('button', '', '×');
      b.type = 'button'; b.setAttribute('aria-label', put(T.del, { x: ruleText(r) }));
      b.onclick = function () { S.rules.splice(S.rules.indexOf(r), 1); broken = []; drawRules(); save(); };
      li.appendChild(el('span', '', (broken.indexOf(r) >= 0 ? '! ' : '') + ruleText(r))); li.appendChild(b); list.appendChild(li);
    });
    $('sc-rn').textContent = live.length || '';
  }
  function drawHist() {
    var ul = $('sc-hist').querySelector('ul');
    ul.textContent = '';
    $('sc-hist').hidden = !S.hist.length;
    S.hist.forEach(function (h) {
      var li = el('li'); var day = new Date(h.d).toLocaleDateString(LANG, { year: 'numeric', month: 'short', day: 'numeric' });
      li.appendChild(el('span', '', day));
      [[T.see, function () {
        ['cols', 'rows', 'pairs'].forEach(function (k) { S[k] = h[k]; });
        S.off = h.off.slice(); S.seats = JSON.parse(JSON.stringify(h.seats)); S.lock = []; cover = {}; picked = null; broken = [];
        tidy(); fields(); msg(''); drawRules(); save(); $('sc-view').scrollIntoView();
      }], [T.rm, function () { S.hist.splice(S.hist.indexOf(h), 1); drawHist(); save(); }]].forEach(function (x) {
        var b = el('button', '', x[0]); b.type = 'button'; b.setAttribute('aria-label', x[0] + ': ' + day); b.onclick = x[1]; li.appendChild(b);
      });
      ul.appendChild(li);
    });
  }
  function fields() {
    $('sc-names').value = S.names; $('sc-cols').value = S.cols; $('sc-rows').value = S.rows;
    $('sc-pairs').checked = S.pairs; $('sc-avoid').checked = S.avoid; $('sc-flip').checked = S.flip; $('sc-title').value = S.title;
    draw(); drawHist();
  }

  // ---- input ---------------------------------------------------------------------
  // Until the teacher sets the desks, the number of rows follows the class.
  function sized() { var n = students().length; if (!S.sized && n) S.rows = Math.min(12, Math.max(1, Math.ceil((n + S.off.length) / S.cols))); $('sc-rows').value = S.rows; }
  function changed() { tidy(); broken = []; msg(''); picked = null; draw(); drawRules(); save(); }
  $('sc-names').oninput = function () { S.names = this.value; if (!Object.keys(S.seats).length) sized(); changed(); };
  $('sc-nums').onclick = function () {
    S.names = Array.from({ length: Number($('sc-n').value) }, function (_, i) { return i + 1; }).join('\n');
    $('sc-names').value = S.names; sized(); changed(); $('sc-go').focus();
  };
  ['cols', 'rows'].forEach(function (k) { $('sc-' + k).onchange = function () { S[k] = Number(this.value); if (k === 'rows') S.sized = true; else sized(); changed(); }; });
  ['pairs', 'flip', 'avoid'].forEach(function (k) { $('sc-' + k).onchange = function () { S[k] = this.checked; draw(); save(); if (k === 'pairs' && Object.keys(S.seats).length) report(); }; });
  $('sc-title').oninput = function () { S.title = this.value; save(); };
  $('sc-kind').onchange = drawRules;
  $('sc-addr').onclick = function () {
    var k = Number($('sc-kind').value); var a = $('sc-a').value; var b = k === 2 ? '' : $('sc-b').value;
    if (!a || (k !== 2 && (!b || a === b))) { (a && a !== b ? $('sc-b') : $('sc-a')).focus(); return; }
    var same = S.rules.some(function (r) { return r[0] === k && ((r[1] === a && r[2] === b) || (r[1] === b && r[2] === a)); });
    if (!same) S.rules.push([k, a, b]);
    $('sc-a').value = ''; $('sc-b').value = '';
    broken = []; drawRules(); save();
  };
  $('sc-go').onclick = shuffle;
  Array.prototype.forEach.call(document.querySelectorAll('.sc-modes button'), function (b) {
    b.onclick = function () {
      mode = Number(b.dataset.m); picked = null;
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('sc-hint').textContent = T.hints[mode]; draw();
    };
  });
  $('sc-grid').onclick = function (e) {
    var b = e.target.closest('.sc-seat'); if (!b) return;
    var k = b.dataset.k; var off = S.off.indexOf(k);
    if (cover[k]) { delete cover[k]; draw(); save(); return; }
    if (mode === 2) { if (off >= 0) S.off.splice(off, 1); else S.off.push(k); if (!Object.keys(S.seats).length) sized(); changed(); return; }
    if (off >= 0) return;
    if (mode === 1) {
      if (!S.seats[k]) return;
      var i = S.lock.indexOf(k); if (i >= 0) S.lock.splice(i, 1); else S.lock.push(k);
      draw(); save(); return;
    }
    if (!picked) { if (S.seats[k]) { picked = k; draw(); } return; }
    if (picked !== k) {
      var a = S.seats[picked]; var c = S.seats[k];
      S.seats[k] = a; if (c) S.seats[picked] = c; else delete S.seats[picked];
      // A lock belongs to the student, so it moves along.
      S.lock = S.lock.map(function (x) { return x === picked ? k : x === k ? picked : x; });
    }
    picked = null; draw(); report(); save();
  };
  $('sc-all').onclick = function () { cover = {}; draw(); save(); };
  $('sc-seat').onclick = function () {
    var seated = Object.keys(S.seats).map(function (k) { return S.seats[k]; });
    var free = cells().filter(function (k) { return !S.seats[k]; });
    students().forEach(function (n) { if (seated.indexOf(n) < 0 && free.length) S.seats[free.splice(Math.floor(Math.random() * free.length), 1)[0]] = n; });
    draw(); report(); save();
  };
  $('sc-keep').onclick = function () {
    var now = { d: Date.now(), cols: S.cols, rows: S.rows, pairs: S.pairs, off: S.off.slice(), seats: JSON.parse(JSON.stringify(S.seats)) };
    // Pressing it twice, or after a small swap on the same day, replaces that day's chart.
    if (S.hist[0] && new Date(S.hist[0].d).toDateString() === new Date(now.d).toDateString()) S.hist.shift();
    S.hist.unshift(now); S.hist = S.hist.slice(0, 12);
    drawHist(); save(); say(T.kept); track('seating_keep');
  };
  $('sc-clear').onclick = function () {
    if (!window.confirm(T.sure)) return;
    S = JSON.parse(JSON.stringify(BLANK)); cover = {}; picked = null; broken = [];
    try { localStorage.removeItem(KEY); } catch (e) {}
    fields(); drawRules(); msg(''); say(T.cleared);
  };

  // ---- paper and image -------------------------------------------------------------
  function paper() {
    var box = $('sc-paper'); var tr = tracks('minmax(0,1fr)', '4mm');
    box.textContent = '';
    if (S.title.trim()) box.appendChild(el('h2', '', S.title.trim()));
    var f = el('div', 'f', T.front); var g = el('div', 'g');
    g.style.gridTemplateColumns = tr.css;
    layout().forEach(function (p) {
      if (S.off.indexOf(p.k) >= 0) return;
      var name = S.seats[p.k] || ''; var d = el('div', name.length > 7 || S.cols > 8 ? 's' : '', cover[p.k] ? '' : name);
      d.style.gridColumn = tr.col[rc(p.k)[1]]; d.style.gridRow = p.r + 1; g.appendChild(d);
    });
    g.style.gridTemplateRows = 'repeat(' + S.rows + ',minmax(0,1fr))';
    box.appendChild(S.flip ? g : f); box.appendChild(S.flip ? f : g);
  }
  window.addEventListener('beforeprint', paper);
  $('sc-print').onclick = function () { paper(); track('seating_print'); window.print(); };
  function picture() {
    var W = 180; var H = 110; var G = 14; var A = S.pairs ? 34 : 0; var P = 60;
    var aisles = S.pairs ? Math.ceil(S.cols / 2) - 1 : 0;
    var w = Math.max(700, S.cols * (W + G) - G + aisles * A + P * 2); var top = S.title.trim() ? 90 : 0; var h = P * 2 + top + 100 + S.rows * (H + G) - G + 50;
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'); var font = getComputedStyle(document.body).fontFamily;
    g.fillStyle = '#FBFAF5'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    function box(x, y, bw, bh, fill, line) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, bw, bh, 18); else g.rect(x, y, bw, bh); g.fillStyle = fill; g.fill(); if (line) { g.strokeStyle = line; g.lineWidth = 3; g.stroke(); } }
    function write(s, x, y, max, size, color) {
      g.fillStyle = color;
      do { g.font = '700 ' + size + 'px ' + font; size -= 2; } while (g.measureText(s).width > max && size > 14);
      while (g.measureText(s).width > max && s.length > 2) s = s.slice(0, -2) + '…';
      g.fillText(s, x, y);
    }
    if (top) write(S.title.trim(), w / 2, P + 24, w - P * 2, 48, '#242039');
    var y0 = P + top; var bodyH = S.rows * (H + G) - G; var fy = S.flip ? y0 + bodyH + 36 : y0; var sy = S.flip ? y0 : y0 + 100;
    box(w / 2 - 200, fy, 400, 64, '#2F6B55'); write(T.front, w / 2, fy + 32, 380, 30, '#FFFFFF');
    var x0 = (w - (S.cols * (W + G) - G + aisles * A)) / 2;
    layout().forEach(function (p) {
      if (S.off.indexOf(p.k) >= 0) return;
      var col = rc(p.k)[1]; var gaps = !S.pairs ? 0 : S.flip ? aisles - Math.floor(col / 2) : Math.floor(col / 2);
      var x = x0 + p.c * (W + G) + gaps * A; var y = sy + p.r * (H + G); var name = cover[p.k] ? '' : S.seats[p.k];
      box(x, y, W, H, name ? '#FFFFFF' : '#F1EEE6', '#8D889C');
      if (name) write(name, x + W / 2, y + H / 2, W - 16, 38, '#242039');
    });
    g.font = '600 22px ' + font; g.fillStyle = '#5C586A'; g.fillText('dopabrain.com', w / 2, h - 30);
    return c;
  }
  $('sc-img').onclick = function () {
    picture().toBlob(function (b) {
      if (!b) return;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'seating-chart.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    }, 'image/png');
    track('seating_image');
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-rel]'), function (a) {
    a.addEventListener('click', function () { if (typeof window.gtag === 'function') window.gtag('event', 'content_cta_click', { surface: 'seating_related', link_url: a.pathname, content_language: LANG }); });
  });

  // ---- last visit --------------------------------------------------------------------
  function valid(o) {
    var key = function (k) { return typeof k === 'string' && /^\d{1,2},\d{1,2}$/.test(k); };
    var size = function (n) { return Number.isInteger(n) && n >= 1 && n <= 12; };
    var seats = function (s) { return s && typeof s === 'object' && !Array.isArray(s) && Object.keys(s).every(function (k) { return key(k) && typeof s[k] === 'string'; }); };
    var keys = function (a) { return Array.isArray(a) && a.every(key); };
    return o && o.v === 1 && typeof o.names === 'string' && typeof o.title === 'string' && size(o.cols) && size(o.rows) && keys(o.off) && keys(o.lock) && seats(o.seats) &&
      Array.isArray(o.rules) && o.rules.every(function (r) { return Array.isArray(r) && [0, 1, 2].indexOf(r[0]) >= 0 && typeof r[1] === 'string' && typeof r[2] === 'string'; }) &&
      Array.isArray(o.hist) && o.hist.every(function (h) { return h && Number.isFinite(h.d) && size(h.cols) && size(h.rows) && keys(h.off) && seats(h.seats); });
  }
  var old = null;
  try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (valid(old)) { S = old; tidy(); (Array.isArray(old.cover) ? old.cover : []).forEach(function (k) { if (S.seats[k]) cover[k] = true; }); if (S.hist.length) track('seating_return'); }
  fields(); drawRules();
})();
