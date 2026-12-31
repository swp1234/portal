/* Johari window. Five words about oneself, five from each friend, sorted into four panes. Words and names travel after the # of the link, which browsers
   keep to themselves; a script in the page head removes them from the address before analytics starts. Analytics gets event names only.
   Invitation: j + check(2) + id(4) + own five + name. Answer: r + check(2) + id(4) + own five + friend's five + name + 0 + friend's name (may be empty).
   An answer carries both sides, so the window opens in any browser, also inside a chat app that has never seen this page.
   A word is one sign 0-9a-z, a name is base32 without 0, so every link ends in a letter or digit and no chat app cuts it. */
(function (root) {
  'use strict';
  var ABC = 'abcdefghijklmnopqrstuvwxyz234567'; var N = 5; var WORDS = 36;
  function b32(s) {
    var out = ''; var v = 0; var n = 0;
    new TextEncoder().encode(s).forEach(function (b) { v = (v << 8 | b) & 0xffff; n += 8; while (n >= 5) { out += ABC[v >> (n - 5) & 31]; n -= 5; } });
    return n ? out + ABC[v << (5 - n) & 31] : out;
  }
  function un32(s) {
    var out = []; var v = 0; var n = 0;
    s.split('').forEach(function (c) { v = (v << 5 | ABC.indexOf(c)) & 0xffff; n += 5; if (n >= 8) { out.push(v >> (n - 8) & 255); n -= 8; } });
    return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(out));
  }
  // A name made only of blanks that no one can see is no name. Marks that turn text around are dropped.
  function tidy(s) {
    s = s.replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/[\ud800-\udbff]$/, '').replace(/\s+/g, ' ').trim();
    return /[\p{L}\p{N}\p{P}\p{S}]/u.test(s.replace(/[\u115f\u1160\u3164\uffa0\u2800]/g, '')) ? s : '';
  }
  function sum(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1021; return ABC[h >> 5] + ABC[h & 31]; }
  function put5(a) { return a.map(function (x) { return x.toString(36); }).join(''); }
  function get5(s) {
    var a = s.split('').map(function (c) { return parseInt(c, 36); });
    return a.every(function (x, i) { return x < WORDS && a.indexOf(x) === i; }) ? a : null;
  }
  function encode(w, f) {
    var s = w.id + put5(w.self) + (f ? put5(f.p) : '') + b32(w.name) + (f ? '0' + b32(f.n) : '');
    return (f ? 'r' : 'j') + sum(s) + s;
  }
  function decode(code) {
    var m = /^(?:j([a-z2-7]{2})(([a-z2-7]{4})([0-9a-z]{5})([a-z2-7]+))|r([a-z2-7]{2})(([a-z2-7]{4})([0-9a-z]{5})([0-9a-z]{5})([a-z2-7]+)0([a-z2-7]*)))$/.exec(code || '');
    if (!m || sum(m[2] || m[7]) !== (m[1] || m[6])) return null;
    try {
      var self = get5(m[4] || m[9]); var p = m[10] && get5(m[10]); var name = tidy(un32(m[5] || m[11]));
      if (!self || !name || m[10] && !p) return null;
      return { id: m[3] || m[8], self: self, name: name, f: p ? { p: p, n: tidy(un32(m[12])) } : null };
    } catch (e) { return null; }
  }
  /** The four panes. `friends` is a list of { p: five words }. Each open or blind word comes with the number of friends who chose it. */
  function panes(self, friends) {
    var count = {}; friends.forEach(function (f) { f.p.forEach(function (x) { count[x] = (count[x] || 0) + 1; }); });
    var seen = Object.keys(count).map(Number).sort(function (a, b) { return count[b] - count[a] || a - b; });
    var pair = function (x) { return [x, count[x] || 0]; };
    return {
      open: seen.filter(function (x) { return self.indexOf(x) >= 0; }).map(pair),
      blind: seen.filter(function (x) { return self.indexOf(x) < 0; }).map(pair),
      hidden: self.filter(function (x) { return !count[x]; }).map(pair),
      left: WORDS - seen.length - self.filter(function (x) { return !count[x]; }).length
    };
  }
  if (typeof module === 'object' && module.exports) { module.exports = { encode: encode, decode: decode, tidy: tidy, panes: panes }; return; }

  var $ = function (id) { return document.getElementById(id); };
  var T = JSON.parse($('jw-text').textContent); var app = $('jw-app'); var lang = document.documentElement.lang;
  var KEY = 'dopabrain-johari'; var drawn = 0; var timer; var S; var D; var opened;
  function put(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function track(name) { if (typeof root.gtag === 'function') root.gtag('event', 'johari_' + name, { content_language: lang }); }
  function read(box, or) { try { return JSON.parse(root[box].getItem(KEY)) || or; } catch (e) { return or; } }
  function keep(box, v) { try { root[box].setItem(KEY, JSON.stringify(v)); } catch (e) { /* Private mode: works, but is not remembered. */ } }
  function say(s) { var t = $('jw-toast'); t.textContent = s; t.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('is-on'); }, 4000); }
  function add(tag, cls, text, to) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; (to || app).appendChild(e); return e; }
  function button(cls, text, fn, to) {
    var b = add('button', cls, text, to); b.type = 'button';
    // The second tap of a double tap lands on the next screen. It must not answer there.
    b.addEventListener('click', function () { if (performance.now() - drawn > 300) fn(b); }); return b;
  }
  function newId() { var s = ''; for (var i = 0; i < 4; i++) s += ABC[Math.floor(Math.random() * 32)]; return s; }
  function mine(id) { return D.w.filter(function (w) { return w.id === id; })[0]; }
  function heading(text) { var h = add('h1', '', text); h.tabIndex = -1; return h; }
  function store(w) { D.w = D.w.filter(function (x) { return x.id !== w.id; }).concat(w).slice(-10); keep('localStorage', D); }
  /** Adds a friend's answer once; the same link opened twice counts once. */
  function take(w, f) {
    var key = put5(f.p) + f.n; if (w.f.some(function (x) { return put5(x.p) + x.n === key; })) return false;
    w.f = w.f.concat(f).slice(-40); store(w); return true;
  }

  function show(v) {
    var first = !S.v; S.v = v; keep('sessionStorage', S); app.textContent = ''; drawn = first ? -999 : performance.now();
    document.documentElement.classList.toggle('jw-in', v !== 'me'); document.documentElement.classList.toggle('jw-end', v === 'win' || v === 'told');
    screens[v]();
    if ((v === 'name' || v === 'pass' || v === 'sign' || v === 'guess' && S.here) && !(history.state && history.state.jw)) history.pushState({ jw: 1 }, '');
    if (first) return;
    var h = app.querySelector('h1,h2'); if (h) h.focus({ preventScroll: true });
    root.scrollTo(0, 0); // At the very top the page makes room for a fixed ad; further down the ad covers the heading.
  }
  function fresh() { return { v: '', me: [], p: [], cut: false }; }

  /** The word list. `a` is filled in place; `next` runs once five are chosen. */
  function chooser(a, label, next, begin) {
    var box = add('div', 'jw-words'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', app.querySelector('h1,h2').textContent);
    var foot = add('div', 'jw-bar'); var n = add('span', '', '', foot); n.setAttribute('role', 'status');
    function count() { n.textContent = put(T.count, { i: a.length }); go.disabled = a.length < N; }
    T.w.forEach(function (x, i) {
      var b = add('button', 'jw-word', x, box); b.type = 'button'; b.setAttribute('aria-pressed', a.indexOf(i) >= 0);
      b.addEventListener('click', function () {
        if (performance.now() - drawn < 300) return;
        var k = a.indexOf(i);
        if (k >= 0) a.splice(k, 1); else if (a.length >= N) { say(T.full); return; } else { if (!a.length && begin) begin(); a.push(i); }
        b.setAttribute('aria-pressed', k < 0); keep('sessionStorage', S); count();
        // Fixed ads can cover 300px at the top and 100px at the bottom, so the next step comes to the middle instead of sticking to an edge.
        if (k < 0 && a.length === N) { drawn = performance.now(); foot.scrollIntoView({ block: 'center', behavior: root.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
      });
    });
    var go = button('jw-btn is-main', label, function () { if (a.length === N) next(); }, foot); count();
  }
  function field(label, value, hint) {
    var l = add('label', '', label); l.htmlFor = 'jw-name';
    var f = add('input'); f.id = 'jw-name'; f.maxLength = 12; f.autocomplete = 'off'; f.enterKeyHint = 'done'; f.value = value;
    if (hint) add('p', 'jw-soft', hint);
    return f;
  }
  function onEnter(f, go) { f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } }); }

  function pane(to, cls, title, sub, list, many) {
    var d = add('section', 'jw-pane ' + cls, null, to); add('h3', '', title, d); add('p', '', sub, d);
    if (typeof list === 'string') { add('p', 'jw-none', list, d); return; }
    var u = add('ul', '', null, d);
    list.forEach(function (x) { var li = add('li', '', T.w[x[0]], u); if (many && x[1] > 1) add('b', '', ' ×' + x[1], li); });
    if (!list.length) add('p', 'jw-none', '–', d);
  }
  function drawWindow(w, friends) {
    var p = panes(w.self, friends); var g = add('div', 'jw-window'); var o = { n: w.name };
    pane(g, 'is-open', T.open[0], T.open[1], p.open, friends.length > 1);
    pane(g, 'is-blind', T.blind[0], T.blind[1], p.blind, friends.length > 1);
    pane(g, 'is-hidden', T.hidden[0], T.hidden[1], p.hidden);
    pane(g, 'is-dark', T.dark[0], T.dark[1], put(T.left, { u: p.left }));
    return p;
  }
  function send(text, code, label, kind, cls, to) {
    var url = location.origin + location.pathname + (code ? '#' + code : '');
    return button(cls || 'jw-btn is-main', label, function () { track(kind); root.SaveShare.share(text, url, function () { say(T.copied); }); }, to);
  }
  function headline(w, friends, p) {
    if (!friends.length) return [T.waitT, T.waitN];
    var top = p.blind.slice(0, 2).map(function (x) { return T.w[x[0]]; });
    return [top.length ? put(T.blindT, { w: top.join(', ') }) : T.sameT, put(friends.length > 1 ? T.sumMany : T.sumOne, { k: p.open.length, m: friends.length })];
  }

  var screens = {
    me: function () {
      if (S.cut) add('p', 'jw-warn', T.cut);
      var last = D.w[D.w.length - 1];
      if (last && !S.me.length) { var m = add('div', 'jw-mine'); button('jw-btn', put(T.mine, { m: last.f.length }), function () { S.id = last.id; show('win'); }, m); }
      var h = add('h2', '', T.meT); h.tabIndex = -1; add('p', 'jw-soft', T.meN);
      chooser(S.me, T.next, function () { show('name'); }, function () { track('start'); S.cut = false; });
    },
    name: function () {
      button('jw-link', T.back, function () { show('me'); });
      heading(T.nameT); var f = field(T.nameL, D.name, T.nameN);
      function go() {
        var name = tidy(f.value); if (!name) { f.focus(); return; }
        D.name = name; var w = { id: newId(), self: S.me.slice(), name: name, f: [] }; store(w); track('made'); S = fresh(); S.v = 'x'; S.id = w.id; show('win');
      }
      var b = button('jw-btn is-main', T.make, go); b.disabled = !tidy(f.value);
      f.addEventListener('input', function () { b.disabled = !tidy(f.value); }); onEnter(f, go);
    },
    // Own window: the two ways to let friends in, then what they said.
    win: function () {
      var w = mine(S.id); if (!w) { S = fresh(); S.v = 'x'; show('me'); return; }
      var p = panes(w.self, w.f); var t = headline(w, w.f, p); heading(t[0]); add('p', '', t[1]);
      if (w.f.length) drawWindow(w, w.f);
      if (w.f.length) add('p', 'jw-soft', put(T.who, { w: w.f.map(function (x) { return x.n || T.anon; }).join(', ') }));
      var two = add('div', 'jw-two');
      if (w.f.length) button('jw-btn is-main', T.save, function () { track('image'); root.SaveShare.download(root.SaveShare.png(picture(w)), 'johari.png'); }, two);
      send(T.sAsk, encode(w), w.f.length ? T.sendMore : T.send, 'sent', w.f.length ? 'jw-btn' : '', two);
      button('jw-btn', T.pass, function () { S.p = []; S.here = true; show('pass'); }, two);
      add('p', 'jw-soft', T.shown);
      if (!w.f.length) { add('h3', '', T.ownT); var u = add('ul', 'jw-own'); w.self.forEach(function (x) { add('li', '', T.w[x], u); }); }
      var g = add('div', 'jw-group'); add('h3', '', T.allT, g); add('p', '', T.allN, g); send(T.sAll, '', T.all, 'group', 'jw-btn', g);
      button('jw-link', T.again, function () { S = fresh(); S.v = 'x'; show('me'); });
    },
    // The phone changes hands. The owner's words are off the screen before the friend looks.
    pass: function () {
      var w = mine(S.id); button('jw-link', T.back, function () { show('win'); });
      heading(T.passT); add('p', '', put(T.passN, { n: w.name })); button('jw-btn is-main', T.passGo, function () { track('pass'); show('guess'); });
    },
    guess: function () {
      var w = S.here ? mine(S.id) : S.w; var o = { n: w.name };
      heading(put(T.guessT, o)); add('p', 'jw-soft', put(T.guessN, o));
      chooser(S.p, T.next, function () { show('sign'); }, S.here ? null : function () { track('pick'); });
    },
    sign: function () {
      var w = S.here ? mine(S.id) : S.w; button('jw-link', T.back, function () { show('guess'); });
      heading(T.signT); var f = field(T.signL, S.here ? '' : D.name, put(T.signN, { n: w.name }));
      function go() {
        var a = { p: S.p.slice(), n: tidy(f.value) }; track(S.here ? 'pass_done' : 'picked');
        if (S.here) { take(w, a); S.here = false; S.p = []; say(T.giveBack); show('win'); return; }
        if (a.n) D.name = a.n; D.done = D.done.filter(function (x) { return x[0] !== w.id; }).concat([[w.id, a]]).slice(-30); keep('localStorage', D); S.a = a; show('told');
      }
      button('jw-btn is-main', S.here ? T.signDone : T.signGo, go); onEnter(f, go);
    },
    // The friend sees at once how close they were, and sends it back.
    told: function () {
      var w = S.w; var k = panes(w.self, [S.a]).open.length; var o = { n: w.name, k: k };
      heading(put(T.toldT, o)); add('p', '', put(T.toldN[k > 2 ? 2 : k > 0 ? 1 : 0], o));
      send(put(T.sBack, o), encode(w, S.a), put(T.reply, o), 'reply');
      drawWindow(w, [S.a]);
      var t = add('div', 'jw-group'); add('h3', '', T.turnT, t); add('p', '', T.turnN, t);
      button('jw-btn', T.turn, function () { track('turn'); S = fresh(); S.v = 'x'; show('me'); }, t);
    },
    // An answer opened where the window is not known: in a chat app, or by someone else in the group.
    came: function () {
      var w = S.w; var p = panes(w.self, [w.a]); var o = { n: w.name, f: w.a.n || T.anon, k: p.open.length };
      heading(put(T.cameT, o)); add('p', '', put(T.cameN, o));
      button('jw-btn is-main', put(T.claim, o), function () { var x = { id: w.id, self: w.self, name: w.name, f: [] }; take(x, w.a); D.name = w.name; keep('localStorage', D); track('claim'); S.id = w.id; S.w = null; show('win'); });
      drawWindow(w, [w.a]);
      button('jw-btn', T.turn, function () { track('turn'); S = fresh(); S.v = 'x'; show('me'); });
    }
  };

  // ---- picture and paper ------------------------------------------------------------
  var LOOK = { open: ['#FFE08A', '#2B2440'], blind: ['#CFE0FF', '#2B2440'], hidden: ['#F9D3DC', '#2B2440'], dark: ['#2F2A4D', '#FFFFFF'] };
  function picture(w) {
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1350; var x = c.getContext('2d'); var p = panes(w.self, w.f); var t = headline(w, w.f, p);
    var font = function (size, bold) { x.font = (bold ? '800 ' : '500 ') + size + 'px "Segoe UI","Apple SD Gothic Neo","Noto Sans KR",Roboto,sans-serif'; };
    function lines(s, width) {
      var out = []; var line = '';
      s.split(' ').forEach(function (part) { var next = line ? line + ' ' + part : part; if (line && x.measureText(next).width > width) { out.push(line); line = part; } else line = next; });
      return out.concat(line);
    }
    x.fillStyle = '#FBFAF5'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#242039';
    font(40, true); x.fillText(w.name, 60, 96);
    var size = 64; var head; do { font(size, true); head = lines(t[0], 960); size -= 4; } while (size > 36 && (head.length > 2 || head.some(function (l) { return x.measureText(l).width > 960; })));
    head.forEach(function (l, i) { x.fillText(l, 60, 176 + i * (size + 14)); });
    [['open', p.open], ['blind', p.blind], ['hidden', p.hidden], ['dark', null]].forEach(function (q, i) {
      var left = 60 + i % 2 * 490; var top = 300 + (i > 1 ? 490 : 0); var look = LOOK[q[0]];
      x.fillStyle = look[0]; x.beginPath(); if (x.roundRect) x.roundRect(left, top, 470, 470, 28); else x.rect(left, top, 470, 470); x.fill();
      x.fillStyle = look[1]; font(36, true); x.fillText(T[q[0]][0], left + 30, top + 58, 410); font(25); var y = top + 96;
      lines(T[q[0]][1], 410).forEach(function (l) { x.fillText(l, left + 30, y, 410); y += 32; });
      y += 24;
      if (!q[1]) { font(32, true); lines(put(T.left, { u: p.left }), 410).forEach(function (l) { x.fillText(l, left + 30, y, 410); y += 42; }); return; }
      var room = top + 446 - y; var each = Math.min(50, room / Math.max(1, Math.ceil(q[1].length / (q[1].length > 6 ? 2 : 1)))); var wide = q[1].length > 6;
      font(Math.min(36, Math.max(18, each - 8)), true);
      q[1].slice(0, 24).forEach(function (v, k) { x.fillText(T.w[v[0]] + (v[1] > 1 ? ' ×' + v[1] : ''), left + 30 + (wide ? k % 2 * 210 : 0), y + 14 + Math.floor(wide ? k / 2 : k) * each, wide ? 200 : 410); });
    });
    x.fillStyle = '#625F70'; font(28); x.fillText('dopabrain.com', 60, 1310);
    return c;
  }
  function paper() {
    var box = $('jw-paper'); box.textContent = ''; box.lang = lang;
    add('h2', '', T.paperT, box); add('p', 'jw-line', T.nameL + ': ______________________', box); add('p', '', T.paperN, box);
    var t = add('div', 'jw-grid', null, box);
    for (var half = 0; half < 2; half++) {
      var tb = add('table', '', null, t); var tr = add('tr', '', null, tb); ['', T.paperMe, '1', '2', '3', '4'].forEach(function (s) { add('th', '', s, tr); });
      T.w.slice(half * 18, half * 18 + 18).forEach(function (s) { var r = add('tr', '', null, tb); add('td', '', s, r); for (var i = 0; i < 5; i++) add('td', '', '', r); });
    }
    var q = add('div', 'jw-quad', null, box); ['open', 'blind', 'hidden', 'dark'].forEach(function (k) { var d = add('div', '', null, q); add('strong', '', T[k][0], d); add('span', '', T[k][1], d); });
  }
  root.addEventListener('beforeprint', paper);
  if ($('jw-jump')) $('jw-jump').addEventListener('click', function () { track('plan'); });
  $('jw-print').addEventListener('click', function () { paper(); track('print'); root.SaveShare.print(); });

  function open() {
    D = read('localStorage', {}); D = { name: D.name || '', w: D.w || [], done: D.done || [] };
    var raw = root.jwIn; root.jwIn = null; var old = read('sessionStorage', null); opened = true;
    if (raw) {
      var q = decode(raw); S = fresh(); if (!q) { S.cut = true; show('me'); return; }
      var w = mine(q.id);
      if (w) { var isNew = q.f && take(w, q.f); track(q.f ? 'back' : 'own_open'); S.id = w.id; show('win'); if (isNew) say(put(T.arrived, { f: q.f.n || T.anon })); return; }
      S.w = { id: q.id, self: q.self, name: q.name };
      if (q.f) { S.w.a = q.f; track('came'); show('came'); return; }
      track('open'); var past = D.done.filter(function (x) { return x[0] === q.id; })[0];
      if (past) { S.a = past[1]; show('told'); } else show('guess');
      return;
    }
    if (!old && document.referrer.indexOf(location.origin + '/') === 0 && !/johari/.test(document.referrer)) track('from_site');
    S = old && screens[old.v] ? old : fresh(); var v = S.v || 'me'; S.v = ''; show(v);
  }
  // The phone's back button goes one step back instead of leaving the page.
  root.addEventListener('popstate', function () {
    if (opened) { opened = false; return; }
    if (location.hash || history.state && history.state.jw) return;
    if (S.v === 'name') show('me');
    else if (S.v === 'sign') show('guess');
    else if (S.here && (S.v === 'pass' || S.v === 'guess')) { S.here = false; show('win'); }
    else history.back();
  });
  root.jwOpen = open; open(); opened = false;
})(typeof window === 'object' ? window : this);
