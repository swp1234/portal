/* Friend quiz. Seven answers and a name travel after the # of the link, which browsers keep to themselves; a script in the page head removes them
   from the address before analytics starts. Nothing here is sent anywhere: analytics gets event names only.
   Link: k + check(2) + id(4) + seven times question letter and answer digit + name, then for a reply 0 + id of the quiz played(4) + score + that player's name.
   Only a-z and 0-9, so no chat app cuts the link at a sign. */
(function (root) {
  'use strict';
  var ABC = 'abcdefghijklmnopqrstuvwxyz234567'; var N = 7;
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
  function sum(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1021; return ABC[h >> 5] + ABC[h & 31]; }
  function encode(q) {
    var s = q.id + q.a.map(function (x) { return ABC[x[0]] + x[1]; }).join('') + b32(q.name);
    if (q.re) s += '0' + q.re.id + q.re.s + b32(q.re.name);
    return 'k' + sum(s) + s;
  }
  function decode(code, total) {
    var m = /^k([a-z2-7]{2})(([a-z2-7]{4})((?:[a-z2-7][0-3]){7})([a-z2-7]+)(?:0([a-z2-7]{4})([0-7])([a-z2-7]+))?)$/.exec(code || '');
    if (!m || sum(m[2]) !== m[1]) return null;
    try {
      var a = m[4].match(/../g).map(function (x) { return [ABC.indexOf(x[0]), +x[1]]; });
      if (a.some(function (x, i) { return x[0] >= total || a.some(function (y, k) { return k < i && y[0] === x[0]; }); })) return null;
      return { id: m[3], a: a, name: un32(m[5]), re: m[6] ? { id: m[6], s: +m[7], name: un32(m[8]) } : null };
    } catch (e) { return null; }
  }
  if (typeof module === 'object' && module.exports) { module.exports = { encode: encode, decode: decode }; return; }

  var $ = function (id) { return document.getElementById(id); };
  var T = JSON.parse($('km-text').textContent); var app = $('km-app'); var lang = document.documentElement.lang;
  var KEY = 'dopabrain-know-me'; var drawn = 0; var timer; var S; var D;
  function put(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function track(name) { if (typeof root.gtag === 'function') root.gtag('event', 'know_me_' + name, { content_language: lang }); }
  function read(box, or) { try { return JSON.parse(root[box].getItem(KEY)) || or; } catch (e) { return or; } }
  function keep(box, v) { try { root[box].setItem(KEY, JSON.stringify(v)); } catch (e) { /* Private mode: the quiz still works, it is only not remembered. */ } }
  function say(s) { var t = $('km-toast'); t.textContent = s; t.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('is-on'); }, 4000); }
  function add(tag, cls, text, to) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; (to || app).appendChild(e); return e; }
  function button(cls, text, fn, to) {
    var b = add('button', cls, text, to); b.type = 'button';
    // The second tap of a double tap lands on the next screen. It must not answer there.
    b.addEventListener('click', function () { if (performance.now() - drawn > 300) fn(b); }); return b;
  }
  function mix(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function newId() { var s = ''; for (var i = 0; i < 4; i++) s += ABC[Math.floor(Math.random() * 32)]; return s; }
  function score() { return S.g.filter(function (x, i) { return x === S.q.a[i][1]; }).length; }
  function mine(id) { return D.mine.some(function (m) { return decode(m, T.q.length).id === id; }); }
  function heading(text) { var h = add('h1', '', text); h.tabIndex = -1; return h; }

  // S.v is the screen; S.q the friend's quiz, S.g the guesses; S.order the questions to answer, S.a own answers; S.code own finished quiz.
  function show(v) {
    var first = !S.v; S.v = v; keep('sessionStorage', S); app.textContent = ''; drawn = first ? -999 : performance.now();
    document.documentElement.classList.toggle('km-in', v !== 'make' || !!S.re);
    document.documentElement.classList.toggle('km-on', v === 'make' && S.a.length > 0);
    screens[v]();
    if (first) return;
    var h = app.querySelector('h1,h2'); if (h) h.focus({ preventScroll: true });
    if (app.getBoundingClientRect().top < 0) app.scrollIntoView();
  }
  function fresh(cut) { return { v: '', a: [], order: mix(T.q.map(function (_, i) { return i; })), cut: cut }; }
  function bar(i, back, marks) {
    var t = add('div', 'km-top'); if (back) button('km-link', T.back, back, t); add('span', '', put(T.count, { i: i + 1 }), t);
    var d = add('ol', 'km-dots'); d.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < N; k++) add('li', marks && k < marks.length ? (marks[k] ? 'yes' : 'no') : !marks && k <= i ? 'on' : '', '', d);
  }
  function answers(q, fn) { var box = add('div', 'km-opts'); return T.q[q].slice(1).map(function (x, k) { return button('km-opt', x, function () { fn(k); }, box); }); }
  function sendBox(text, code, main, kind) {
    var url = location.origin + location.pathname + '#' + code; var note;
    function done(s) { note.textContent = s; say(s); }
    button('km-btn is-main', main, function () { track(kind); root.SaveShare.share(text, url, function () { done(T.copied); }); });
    var two = add('div', 'km-two');
    // The app address, not wa.me: that page would send the message, name included, through a website first.
    if (lang === 'en' && matchMedia('(pointer:coarse)').matches) button('km-btn', T.wa, function () { track(kind); location.href = 'whatsapp://send?text=' + encodeURIComponent(text + ' ' + url); }, two);
    button('km-btn', T.copy, function () { track(kind); root.SaveShare.copy(url).then(function (ok) { if (ok) done(T.linkCopied); }); }, two);
    note = add('p', 'km-soft', T.copyN);
  }
  function board() {
    if (!D.board.length) return;
    add('h3', '', T.boardT); var l = add('ol', 'km-list km-board');
    D.board.slice().sort(function (a, b) { return b.s - a.s; }).forEach(function (x) { var li = add('li', '', '', l); add('strong', '', x.n, li); add('span', '', x.s + ' / ' + N, li); });
    add('p', 'km-soft', T.boardN);
  }

  var screens = {
    make: function () {
      var i = S.a.length; var q = S.order[i];
      if (S.cut) add('p', 'km-warn', T.cut);
      bar(i, i || S.re ? function () { if (i) { S.a.pop(); show('make'); } else show('done'); } : null);
      add('p', 'km-soft', T.which); var h = add('h2', '', T.q[q][0]); h.tabIndex = -1;
      answers(q, function (k) { if (!i) track(S.re ? 'start_back' : 'start'); S.cut = false; S.a.push([q, k]); show(S.a.length < N ? 'make' : 'name'); });
      if (S.order.length > N) button('km-link', T.skip, function () { S.order.push(S.order.splice(i, 1)[0]); show('make'); });
      if (!i && !S.re && D.mine.length) { var m = add('div', 'km-mine'); button('km-btn', T.mine, function () { S.code = D.mine[D.mine.length - 1]; S.re = null; show('ready'); }, m); }
    },
    name: function () {
      bar(N - 1, function () { S.a.pop(); show('make'); });
      heading(T.nameT); add('p', 'km-soft', T.nameN);
      var l = add('label', '', T.nameL); l.htmlFor = 'km-name';
      var f = add('input'); f.id = 'km-name'; f.maxLength = 12; f.autocomplete = 'off'; f.enterKeyHint = 'done'; f.value = D.name || '';
      function go() {
        var name = f.value.replace(/\s+/g, ' ').trim(); if (!name) { f.focus(); return; }
        D.name = name; S.code = encode({ id: newId(), a: S.a, name: name, re: S.re });
        D.mine = D.mine.concat(S.code).slice(-20); keep('localStorage', D); track(S.re ? 'made_back' : 'made'); show('ready');
      }
      var b = button('km-btn is-main', T.make, go); b.disabled = !f.value.trim();
      f.addEventListener('input', function () { b.disabled = !f.value.trim(); });
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
    },
    ready: function () {
      var q = decode(S.code, T.q.length); var o = q.re && { n: q.re.name, s: q.re.s };
      heading(o ? T.replyT : T.readyT); add('p', 'km-soft', o ? put(T.replyN, o) : T.readyN);
      sendBox(o ? (S.round ? T.sNew : put(T.sBack, o)) : T.sMake, S.code, o ? put(T.sendBack, o) : T.send, o ? 'sent_back' : 'sent');
      board();
      add('h3', '', T.ownT); var l = add('ol', 'km-list'); q.a.forEach(function (x) { var li = add('li', '', '', l); add('span', '', T.q[x[0]][0], li); add('strong', '', T.q[x[0]][x[1] + 1], li); });
      button('km-link', T.again, function () { S = fresh(); S.v = 'x'; show('make'); });
    },
    intro: function () {
      var q = S.q; var own = mine(q.id); var re = q.re; var o = { n: q.name };
      if (!own) { var pic = add('img', 'km-pic'); pic.src = '/portal/img/tools/know-me.webp'; pic.alt = ''; pic.width = 960; pic.height = 504; }
      heading(own ? T.mine : put(T.inT, o));
      add('p', '', own ? T.mineN : re ? put(mine(re.id) ? T.inBack : T.inOther, { n: q.name, s: re.s, o: re.name }) : put(T.inN, o));
      if (own) sendBox(T.sMake, S.raw, T.send, 'sent');
      button(own ? 'km-btn' : 'km-btn is-main', own ? T.peek : T.start, function () { track('play'); show('play'); });
      if (own) board();
    },
    play: function () {
      var i = S.g.length; var q = S.q.a[i]; var marks = S.g.map(function (x, k) { return x === S.q.a[k][1]; });
      bar(i, null, marks); add('p', 'km-soft', put(T.guess, { n: S.q.name })); var h = add('h2', '', T.q[q[0]][0]); h.tabIndex = -1;
      var all = answers(q[0], function (k) {
        var ok = k === q[1]; S.g.push(k); keep('sessionStorage', S);
        all.forEach(function (b, n) { b.disabled = true; if (n === q[1]) b.classList.add('is-yes'); else if (n === k) b.classList.add('is-no'); });
        app.querySelectorAll('.km-dots li')[i].className = ok ? 'yes' : 'no';
        line.textContent = put(ok ? T.yes : T.no, { n: S.q.name }) + (ok ? '' : ' ' + T.q[q[0]][q[1] + 1]);
        go.hidden = false; drawn = performance.now(); go.focus({ preventScroll: true });
        if (go.getBoundingClientRect().bottom > innerHeight) go.scrollIntoView({ block: 'end' });
      });
      var line = add('p', 'km-say', ''); line.setAttribute('role', 'status');
      var go = button('km-btn is-main', i < N - 1 ? T.next : T.last, function () { if (S.g.length < N) show('play'); else { track('done'); if (S.q.re && mine(S.q.re.id)) track('duel'); show('done'); } });
      go.hidden = true;
    },
    done: function () {
      var q = S.q; var s = score(); var o = { n: q.name, s: s }; var own = mine(q.id); var duel = !own && q.re && mine(q.re.id);
      if (duel) {
        heading(put(s > q.re.s ? T.duelWin : s < q.re.s ? T.duelLose : T.duelTie, o));
        var d = add('dl', 'km-duel'); [[T.duelYou, s], [T.duelThey, q.re.s]].forEach(function (x) { var b = add('div', '', '', d); add('dt', '', put(x[0], o), b); add('dd', '', x[1] + '/' + N, b); });
      } else {
        var n = add('p', 'km-num', s); add('small', '', '/' + N, n);
        var band = T.bands.filter(function (b) { return s >= b[0]; })[0]; heading(put(band[1], o)); add('p', '', put(band[2], o));
      }
      if (!own) {
        var t = add('div', 'km-turn'); add('h3', '', duel ? T.rematchT : put(T.turnT, o), t); add('p', '', duel ? T.rematchN : T.turnN, t);
        button('km-btn is-main', duel ? T.rematch : put(T.turn, o), function () {
          var used = q.a.map(function (x) { return x[0]; }); var rest = mix(T.q.map(function (_, i) { return i; }).filter(function (i) { return used.indexOf(i) < 0; }));
          S.a = []; S.round = !!duel; S.re = { id: q.id, s: s, name: q.name }; S.order = duel ? rest : used.concat(rest); show('make');
        }, t);
        var note; button('km-btn', T.score, function () { track('score_sent'); root.SaveShare.share(put(T.sScore, o), location.origin + location.pathname + '#' + S.raw, function () { note.textContent = T.copied; say(T.copied); }); });
        note = add('p', 'km-soft', '');
      }
      add('h3', '', put(T.listT, o)); var l = add('ol', 'km-list');
      q.a.forEach(function (x, i) { var hit = S.g[i] === x[1]; var li = add('li', hit ? '' : 'miss', '', l); add('span', '', T.q[x[0]][0], li); add('b', '', T.q[x[0]][x[1] + 1], li); if (!hit) add('span', '', put(T.yourPick, { a: T.q[x[0]][S.g[i] + 1] }), li); });
      button('km-link', T.again, function () { S = fresh(); S.v = 'x'; show('make'); });
    }
  };

  function open() {
    D = read('localStorage', {}); D = { name: D.name || '', mine: (D.mine || []).filter(function (c) { return decode(c, T.q.length); }), board: D.board || [] };
    var raw = root.kmIn; root.kmIn = null; var old = raw ? null : read('sessionStorage', null);
    if (raw) {
      var q = decode(raw, T.q.length); S = fresh(!q); if (!q) { show('make'); return; }
      S.q = q; S.g = []; S.raw = raw; track(mine(q.id) ? 'own_open' : q.re && mine(q.re.id) ? 'open_back' : 'open');
      if (q.re && mine(q.re.id) && !mine(q.id)) { D.board = D.board.filter(function (x) { return x.i !== q.id; }).concat({ i: q.id, n: q.name, s: q.re.s }).slice(-30); keep('localStorage', D); }
      show('intro'); return;
    }
    S = old && screens[old.v] ? old : fresh(); var v = S.v || 'make'; S.v = '';
    if (v === 'play' && S.g.length >= N) v = 'done';
    show(v);
  }
  root.kmOpen = open; open();
})(typeof window === 'object' ? window : this);
