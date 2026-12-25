/* Leave planner: which working days to take off for the longest breaks. The same functions run in scripts/leave/build.js, which writes the tables on the page. */
(function (root) {
  'use strict';
  var DAY = 86400000;
  function num(s) { return Date.parse(s + 'T00:00:00Z') / DAY; }
  function iso(n) { return new Date(n * DAY).toISOString().slice(0, 10); }
  function wd(n) { return (n + 4) % 7; } // 0 is Sunday; 1970-01-01 was a Thursday

  function first(lang, s) { return lang === 'fr' ? s.replace(/(^|\s)1 /, '$11er ') : s; } // French says 1er mai

  /** Days off (without leave) for one region: number -> name, '' for an ordinary weekend. */
  function offDays(c, from, to, region, extras, own) {
    var off = {}; var n;
    for (n = num(from); n <= num(to); n++) if (wd(n) === 0 || wd(n) === 6) off[n] = '';
    c.days.forEach(function (d) { if (!d[2] || d[2].indexOf(region) >= 0) off[num(d[0])] = d[1]; });
    c.extras.forEach(function (x) {
      if (!extras[x.id] || (x.regions && x.regions.indexOf(region) < 0)) return;
      (x.add || []).forEach(function (s) { if (!off[num(s)]) off[num(s)] = x.name || ''; });
      (x.rem || []).forEach(function (s) { delete off[num(s)]; });
    });
    (own || []).forEach(function (s) { if (!off[num(s)]) off[num(s)] = ''; });
    return off;
  }
  /** From every possible first day, the furthest each number of leave days from 1 to `max` reaches. Leave may also sit at either end of a break. */
  function spans(off, first, max) {
    var days = Object.keys(off).map(Number); var from = Math.min.apply(null, days); var to = Math.max.apply(null, days); var out = [];
    var lo = Math.max(num('2027-01-01'), first || 0); var hi = num('2027-12-31');
    for (var a = from; a <= to; a++) {
      if (off[a - 1] !== undefined) continue; // starting a day earlier costs nothing
      for (var leave = [], b = a; b <= to; b++) {
        if (off[b] !== undefined) continue;
        if (leave.length) out.push({ a: a, b: b - 1, len: b - a, leave: leave.slice() });
        if (leave.length === max || b < lo || b > hi) break;
        leave.push(b);
      }
      if (b > to && leave.length) out.push({ a: a, b: to, len: to - a + 1, leave: leave });
    }
    return out;
  }
  /** The longest breaks that do not overlap each other. After the first, one that only stretches an ordinary weekend is left out. */
  function longest(all, count) {
    var out = [];
    all.slice().sort(function (x, y) { return y.len - x.len || x.leave.length - y.leave.length || x.a - y.a; }).forEach(function (b) {
      if (out.length < count && (!out.length || b.len > b.leave.length + 2) && !out.some(function (o) { return b.a <= o.b && o.a <= b.b; })) out.push(b);
    });
    return out;
  }
  /** As many separate breaks of at least `min` days as `n` leave days allow; then fewer leave days, then more days off.
      Long stretches that need no leave count too; a stretched ordinary weekend does not. */
  function split(off, first, n, min) {
    var w = []; var last;
    for (var d in off) {
      var a = Number(d); if (off[a - 1] !== undefined) continue;
      for (var b = a; off[b + 1] !== undefined;) b++;
      if (b - a + 1 >= min && a >= (first || 0) && b >= num('2027-01-01') && a <= num('2027-12-31')) w.push({ a: a, b: b, len: b - a + 1, leave: [] });
    }
    spans(off, first, n).forEach(function (x) { if (x.a !== last && x.len >= min && x.len > x.leave.length + 2) { w.push(x); last = x.a; } }); // more leave from the same day never helps here
    w.sort(function (x, y) { return x.b - y.b || x.a - y.a; });
    function better(p, q) { return p.c > q.c || (p.c === q.c && (p.u < q.u || (p.u === q.u && p.t > q.t))); }
    var best = [[]]; for (var z = 0; z <= n; z++) best[0][z] = { c: 0, u: 0, t: 0, prev: null };
    for (var i = 0; i < w.length; i++) {
      var k = i; while (k > 0 && w[k - 1].b >= w[i].a - 1) k--; // at least one working day between two breaks
      best[i + 1] = [];
      for (var m = 0; m <= n; m++) {
        var keep = best[i][m]; var cost = w[i].leave.length;
        if (cost <= m) { var p = best[k][m - cost]; var q = { c: p.c + 1, u: p.u + cost, t: p.t + w[i].len, w: w[i], prev: p }; if (better(q, keep)) keep = q; }
        best[i + 1][m] = keep;
      }
    }
    var out = []; var at = best[w.length][n];
    while (at && at.w) { out.unshift(at.w); at = at.prev; }
    return out;
  }
  /** Where `spare` leave days would stretch a planned break by more than they cost: the best way for each break, best first, up to three. */
  function grow(off, first, plan, spare) {
    if (spare < 1) return [];
    var all = spans(off, first, plan.reduce(function (s, x) { return Math.max(s, x.leave.length); }, 0) + spare); var out = [];
    plan.forEach(function (x, i) {
      var lo = i ? plan[i - 1].b + 2 : 0; var hi = i + 1 < plan.length ? plan[i + 1].a - 2 : Infinity; var best = null;
      all.forEach(function (y) {
        var extra = y.leave.length - x.leave.length; var gain = y.len - x.len;
        if (y.a > x.a || y.b < x.b || y.a < lo || y.b > hi || extra < 1 || extra > spare || gain <= extra) return;
        var g = { i: i, to: y, rate: gain / extra, gain: gain }; if (!best || g.rate > best.rate || (g.rate === best.rate && g.gain > best.gain)) best = g;
      });
      if (best) { best.add = best.to.leave.filter(function (d) { return x.leave.indexOf(d) < 0; }); out.push(best); }
    });
    return out.sort(function (p, q) { return q.rate - p.rate || q.gain - p.gain; }).slice(0, 3);
  }
  var api = { first: first, num: num, iso: iso, wd: wd, offDays: offDays, spans: spans, longest: longest, split: split, grow: grow };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var $ = function (id) { return document.getElementById(id); };
  var X = JSON.parse($('lp-text').textContent); var t = X.t; var C = X.c; var lang = document.documentElement.lang; var KEY = 'dopabrain-leave';
  var S = { n: C.n, mode: 'one', min: 5, region: C.regions ? C.regions[0] : '', x: {}, own: [] };
  var list = []; var sel = 0; var tapped = 0; var sent = {};
  C.extras.forEach(function (x) { S.x[x.id] = x.on; });
  try {
    var old = JSON.parse(localStorage.getItem(KEY)) || {};
    if (old.n >= 1 && old.n <= 25) S.n = Math.round(old.n);
    if (old.mode === 'many') S.mode = 'many';
    if ([4, 5, 7, 9].indexOf(old.min) >= 0) S.min = old.min;
    if (C.regions && C.regions.indexOf(old.region) >= 0) S.region = old.region;
    C.extras.forEach(function (x) { if (old.x && typeof old.x[x.id] === 'boolean') S.x[x.id] = old.x[x.id]; });
    if (Array.isArray(old.own)) S.own = old.own.filter(function (d) { return /^2027-\d\d-\d\d$/.test(d) && !isNaN(num(d)); }).slice(0, 40);
  } catch (e) { /* a damaged record starts over */ }

  var F = {}; function fmt(n, o) { var k = JSON.stringify(o); F[k] = F[k] || new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, o)); return F[k].format(new Date(n * DAY)); }
  var md = function (n) { return first(lang, fmt(n, { month: 'short', day: 'numeric', weekday: 'short' })); };
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k] === undefined ? m : o[k]; }); };
  var days = function (s, n) { return fill(n === 1 && t[s + '1'] ? t[s + '1'] : t[s], { n: n }); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function track(name) { if (sent[name] || typeof gtag !== 'function') return; sent[name] = 1; gtag('event', name, { content_language: lang }); }
  function today() { var d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; }
  function off() { return offDays(C, X.from, X.to, S.region, S.x, S.own); }
  function ranges(leave) { // 3, 4, 5 Sept. reads as one span
    var out = []; leave.forEach(function (d) { var r = out[out.length - 1]; if (r && r[1] === d - 1) r[1] = d; else out.push([d, d]); });
    return out.map(function (r) { return r[0] === r[1] ? md(r[0]) : md(r[0]) + ' – ' + md(r[1]); }).join(', ');
  }

  function took(b) { return b.leave.length ? days('take', b.leave.length) + ': ' + ranges(b.leave) : t.free; }

  function results() {
    var o = off(); var from = today() + 1;
    list = S.mode === 'one' ? longest(spans(o, from, S.n), 5) : split(o, from, S.n, S.min);
    if (sel >= list.length) sel = 0;
    render();
  }
  function quick() { if (Date.now() - tapped < 350) return true; tapped = Date.now(); return false; } // the next button slides under the finger
  function render() {
    var box = $('lp-list'); box.textContent = '';
    var used = list.reduce(function (s, b) { return s + b.leave.length; }, 0);
    $('lp-sum').textContent = !list.length ? t.none : S.mode === 'one' ? fill(days('sumOne', S.n), { d: list[0].len }) : fill(t.sumMany, { k: list.length, u: used, r: S.n - used });
    $('lp-now').textContent = !list.length ? t.nowNone : S.mode === 'one' ? fill(t.now, { d: list[0].len, r: md(list[0].a) + ' – ' + md(list[0].b) }) : fill(t.nowMany, { k: list.length, d: list.reduce(function (s, b) { return s + b.len; }, 0) });
    list.forEach(function (b, i) {
      var li = el('li'); var pick = S.mode === 'one'; var btn = el(pick ? 'button' : 'div', 'lp-card'); // several breaks belong to one plan, so there is nothing to pick
      if (pick) { btn.type = 'button'; btn.setAttribute('aria-pressed', String(i === sel)); }
      btn.append(el('strong', '', days('off', b.len)), el('span', 'lp-when', md(b.a) + ' – ' + md(b.b)), el('span', 'lp-leave', took(b)));
      if (pick) btn.onclick = function () { sel = i; track('leave_plan_pick'); draw(); $('lp-list').querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-pressed', String(j === i)); }); };
      li.append(btn);
      if (b.was) { var back = el('button', 'lp-chip', t.undo); back.type = 'button'; back.onclick = function () { if (quick()) return; list[i] = b.was; render(); }; btn.append(back); }
      box.append(li);
    });
    var more = S.mode === 'many' ? grow(off(), today() + 1, list, S.n - used) : []; var ext = $('lp-ext'); ext.textContent = ''; $('lp-extbox').hidden = !more.length;
    more.forEach(function (g) {
      var b = el('button', 'lp-card'); b.type = 'button';
      b.append(el('strong', '', fill(t.ext, { a: list[g.i].len, b: g.to.len })), el('span', 'lp-when', md(g.to.a) + ' – ' + md(g.to.b)), el('span', 'lp-leave', t.plusLeave + ': ' + ranges(g.add)));
      b.onclick = function () { if (quick()) return; g.to.was = list[g.i].was || list[g.i]; list[g.i] = g.to; track('leave_plan_pick'); render(); };
      var li = el('li'); li.append(b); ext.append(li);
    });
    $('lp-acts').hidden = !list.length; $('lp-ics').hidden = SaveShare.inApp || !used; // a calendar file cannot be saved inside KakaoTalk and similar apps; copying works there
    draw();
  }
  function draw() {
    var o = off(); var cal = $('lp-cal'); cal.textContent = ''; var mark = {};
    (S.mode === 'one' ? list.slice(sel, sel + 1) : list).forEach(function (b) { for (var d = b.a; d <= b.b; d++) mark[d] = 'in'; b.leave.forEach(function (d) { mark[d] = 'leave'; }); });
    var first = X.monday ? 1 : 0;
    for (var m = 0; m < 12; m++) {
      var a = Date.UTC(2027, m, 1) / DAY; var z = Date.UTC(2027, m + 1, 1) / DAY; var box = el('div', 'lp-month'); var grid = el('div', 'lp-days');
      box.append(el('h3', '', fmt(a, { month: 'long' })));
      for (var h = 0; h < 7; h++) { var w = el('b', '', fmt(num('2027-01-03') + first + h, { weekday: 'narrow' })); w.setAttribute('aria-hidden', 'true'); grid.append(w); }
      for (var p = (wd(a) - first + 7) % 7; p > 0; p--) grid.append(el('i'));
      for (var d = a; d < z; d++) {
        var e = el('span', (o[d] !== undefined ? 'is-off ' : '') + (o[d] ? 'is-hol ' : '') + (mark[d] ? 'is-' + mark[d] : ''), String(d - a + 1));
        var note = mark[d] === 'leave' ? t.leave : o[d]; if (note) { e.title = note; e.append(el('em', 'lp-sr', ' ' + note)); }
        grid.append(e);
      }
      box.append(grid); cal.append(box);
    }
  }
  function own() {
    var box = $('lp-own'); box.textContent = '';
    S.own.sort().forEach(function (d) { var b = el('button', 'lp-chip', md(num(d)) + ' ×'); b.type = 'button'; b.setAttribute('aria-label', md(num(d)) + ' ' + t.del); b.onclick = function () { if (quick()) return; S.own = S.own.filter(function (x) { return x !== d; }); change(); }; box.append(b); });
  }
  function show() {
    $('lp-n').textContent = days('num', S.n); $('lp-less').disabled = S.n <= 1; $('lp-plus').disabled = S.n >= 25;
    $('lp-one').setAttribute('aria-pressed', String(S.mode === 'one')); $('lp-many').setAttribute('aria-pressed', String(S.mode === 'many'));
    $('lp-minbox').hidden = S.mode !== 'many'; $('lp-min').value = String(S.min);
    if (C.regions) $('lp-region').value = S.region;
    C.extras.forEach(function (x) { var i = $('lp-x-' + x.id); i.checked = S.x[x.id]; i.closest('label').hidden = !!x.regions && x.regions.indexOf(S.region) < 0; });
    own(); results();
  }
  function change() { sel = 0; track('leave_plan_start'); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* works without storage */ } show(); }
  $('lp-less').onclick = function () { if (S.n > 1) { S.n--; change(); } };
  $('lp-plus').onclick = function () { if (S.n < 25) { S.n++; change(); } };
  $('lp-one').onclick = function () { S.mode = 'one'; change(); };
  $('lp-many').onclick = function () { S.mode = 'many'; change(); };
  $('lp-min').onchange = function () { S.min = Number(this.value); change(); };
  if (C.regions) $('lp-region').onchange = function () { S.region = this.value; change(); };
  C.extras.forEach(function (x) { $('lp-x-' + x.id).onchange = function () { S.x[x.id] = this.checked; change(); }; });
  $('lp-add').onclick = function () { var d = $('lp-date').value; if (!/^2027-\d\d-\d\d$/.test(d)) { say(t.pickDate); return; } if (S.own.indexOf(d) < 0 && S.own.length < 40) S.own.push(d); change(); };

  var timer; function say(s) { var b = $('lp-toast'); b.textContent = s; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 3500); }
  function chosen() { return S.mode === 'one' ? list.slice(sel, sel + 1) : list; }
  $('lp-copy').onclick = function () {
    var text = chosen().map(function (b) { return took(b) + '\n' + days('off', b.len) + ': ' + md(b.a) + ' – ' + md(b.b); }).join('\n\n');
    track('leave_plan_save'); SaveShare.copy(text).then(function (ok) { if (ok) say(t.copied); });
  };
  $('lp-ics').onclick = function () {
    var day = function (n) { return iso(n).replace(/-/g, ''); }; var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DopaBrain//Leave planner//EN'];
    var stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
    chosen().forEach(function (b) { b.leave.forEach(function (d) { lines.push('BEGIN:VEVENT', 'UID:leave-' + day(d) + '@dopabrain.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + day(d), 'DTEND;VALUE=DATE:' + day(d + 1), 'SUMMARY:' + t.leave, 'TRANSP:OPAQUE', 'END:VEVENT'); }); });
    lines.push('END:VCALENDAR', '');
    track('leave_plan_save'); SaveShare.download(new Blob([lines.join('\r\n')], { type: 'text/calendar' }), 'leave-2027.ics'); say(t.icsDone);
  };
  $('lp-send').onclick = function () { track('leave_plan_share'); SaveShare.share(t.shareText, location.origin + location.pathname, function () { say(t.linkCopied); }, document.title); };
  if (today() > num('2027-12-31')) $('lp-old').hidden = false;
  show();
})(this);
