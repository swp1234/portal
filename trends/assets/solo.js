/* Runs a test made for one country (busted, saved-name). The words are in #solo. Pictures come from solo-art.js.
   A link carries everyone so far after '#': f=<result><face><name>~... The page takes it out of the address before analytics starts. */
(function () {
  'use strict';
  var S = JSON.parse(document.getElementById('solo').textContent), t = S.t, R = S.reach, ids = Object.keys(S.r), MAX = 5;
  var $ = function (id) { return document.getElementById(id); };
  var answers = [], face = -1, name = '', result = '', done = false, busy = false, view = 'intro', home = 'intro';
  var crew = read(window.soloIn || ''), from = crew[crew.length - 1], got = SoloPick.read(window.soloPick || '', SoloPick.ids(R));

  function track(n) { if (typeof gtag === 'function') gtag('event', n, { app_name: 'trend_' + S.slug, trend_format: 'solo' }); }
  function say(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function clean(s) { return Array.from(String(s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim()).slice(0, 12).join(''); }
  function write(list) {
    return list.map(function (p) { return ids.indexOf(p.mood) + '' + p.look + btoa(unescape(encodeURIComponent(p.own ? p.name : ''))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }).join('~') + '~0'; // Android leaves a final '-' out of a link, so a letter ends it.
  }
  function read(s) {
    return s.split('~').slice(0, MAX).map(function (e) {
      var m = /^([0-7])([0-5])([\w-]*)$/.exec(e), n = '';
      if (!m) return null;
      try { n = clean(decodeURIComponent(escape(atob(m[3].replace(/-/g, '+').replace(/_/g, '/'))))); } catch (err) { n = ''; }
      return person(ids[m[1]], +m[2], n);
    }).filter(Boolean);
  }
  function person(mood, look, n) { var r = S.r[mood]; return { mood: mood, look: look, own: !!n, name: n || t.someone, title: r.c, short: r.g, stat: r.s, note: r.w, rank: r.k }; }
  function base(p) { return Object.assign({ kind: S.look, slug: S.slug, t: t, c: S.colors, max: MAX }, p); }
  function put(img, making, alt) { return making.then(function (c) { img.src = c.toDataURL('image/png'); if (alt != null) img.alt = alt; img.hidden = false; return c; }); }
  function show(id) {
    ['intro', 'pick', 'got', 'guess', 'question', 'photo', 'result'].forEach(function (s) { $(s).hidden = s !== id; });
    // One history entry per visit into the test, so the phone's Back button steps back instead of leaving.
    if (view === home && id !== home) history.pushState({ solo: 1 }, '');
    view = id;
    window.scrollTo(0, 0);
  }
  function back() {
    if (view === 'question' && !answers.length || view === 'pick' || view === 'result') return show(home);
    answers.pop(); question();
  }
  addEventListener('popstate', function (e) {
    // Ads that cover the page use the address too. Those moves are not ours.
    if (location.hash || (e.state && e.state.solo) || view === home) return;
    back();
    if (view !== home) history.pushState({ solo: 1 }, '');
  });
  function focus(el) { el.focus({ preventScroll: true }); }
  function buttons(box, list, pick) {
    box.textContent = '';
    list.forEach(function (label, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'so-opt'; b.textContent = label; b.onclick = function () { pick(i, b); }; box.appendChild(b); });
  }

  // Someone sent the link: guess what they got, then take the test.
  function guess() {
    var wrong = ids.filter(function (k) { return k !== from.mood; }), list = [from.mood];
    while (list.length < 3) list.push(wrong.splice(Math.floor(Math.random() * wrong.length), 1)[0]);
    list.sort(function () { return Math.random() - .5; });
    $('guess-h').textContent = from.own ? say(t.guessH, { n: from.name }) : t.guessAnon;
    $('guess-face').innerHTML = SoloArt.svg(S.look, from.look, 'plain');
    $('guess-h1').textContent = say(t.inviteH1, { n: from.name });
    $('guess-lead').textContent = t.inviteLead;
    buttons($('guess-list'), list.map(function (k) { return S.r[k].c; }), function (i) {
      var right = list[i] === from.mood;
      track('friend_guess');
      $('guess-list').hidden = true; $('guess-lead').hidden = true; $('guess-h').hidden = true;
      $('guess-face').innerHTML = SoloArt.svg(S.look, from.look, from.mood);
      $('guess-said').textContent = say(right ? t.guessYes : t.guessNo, { n: from.name });
      $('guess-was').textContent = S.r[from.mood].c;
      $('guess-open').hidden = false;
      focus($('guess-said'));
    });
    show('guess');
  }

  // Give a friend a title without taking the test.
  function pick(back) {
    SoloPick.sender($('pick'), { copy: R, results: S.r, url: location.origin + '/portal/trends/' + S.slug + '/', track: track, back: function () { show(back); } });
    show('pick');
  }
  // A friend gave this person a title.
  function received() {
    var face = document.createElement('div'); face.className = 'so-who'; face.innerHTML = SoloArt.svg(S.look, -1, got.id);
    SoloPick.receiver($('got'), { copy: R, results: S.r, got: got, track: track, start: start, picture: face });
    show('got');
  }

  function start() { answers = []; track('test_start'); question(); }
  function question() {
    var i = answers.length, q = S.q[i];
    $('q-count').textContent = say(t.count, { i: i + 1 });
    $('q-bar').style.transform = 'scaleX(' + (i + 1) / S.q.length + ')';
    $('q-text').textContent = q[0];
    $('q-back').hidden = !i;
    buttons($('q-list'), q.slice(1).map(function (o) { return o[0]; }), function (n) { if (answers.length !== i) return; answers.push(n); if (answers.length < S.q.length) question(); else photo(); });
    show('question'); focus($('q-text'));
  }
  function decide() {
    var sum = {};
    ids.forEach(function (k) { sum[k] = 0; });
    // A tie goes to the later answer.
    answers.forEach(function (n, i) { var o = S.q[i][n + 1]; sum[o[1]] += 2 + i / 100; sum[o[2]] += 1; });
    return ids.reduce(function (a, b) { return sum[b] > sum[a] ? b : a; });
  }
  function photo() {
    result = decide();
    $('faces').textContent = '';
    for (var i = 0; i < 6; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'so-face'; b.innerHTML = SoloArt.svg(S.look, i, 'plain');
      b.setAttribute('aria-label', say(t.faceN, { i: i + 1 })); b.setAttribute('aria-pressed', i === face); 
      b.onclick = function () { face = i; Array.prototype.forEach.call($('faces').children, function (c, n) { c.setAttribute('aria-pressed', n === i); }); $('photo-go').disabled = false; };
      $('faces').appendChild(b);
    })(i);
    $('photo-go').disabled = face < 0;
    show('photo'); focus($('photo-h'));
  }

  function finish() {
    if (busy) return;
    busy = true;
    name = clean($('name').value);
    var me = person(result, face, name), r = S.r[result];
    if (!name) me.name = t.noName;
    // A full lineup starts again with the one who sent it.
    var list = (crew.length >= MAX ? crew.slice(-1) : crew).concat(me);
    var solo = put($('card'), SoloArt.card(base(me)), say(t.alt, { n: me.name, c: r.c, s: r.s }));
    var n = list.length, first = list.slice().sort(function (a, b) { return S.look === 'mug' ? a.rank - b.rank : b.rank - a.rank; })[0];
    var same = list.some(function (a, i) { return list.some(function (b, j) { return i < j && a.mood === b.mood; }); });
    var head = n >= MAX ? say(t.groupFull, { m: MAX }) : say(t.groupHead, { i: n, m: MAX });
    var group = put($('lineup'), SoloArt.group(base({ head: head }), list), head + '. ' + list.map(function (p) { return p.name + ': ' + p.title; }).join('. '));
    $('r-h').textContent = r.c;
    $('r-report').textContent = r.d; $('r-witness').textContent = r.w; $('witness').hidden = S.look === 'call'; $('r-sentence').textContent = r.p;
    $('g-say').textContent = n < 2 ? t.groupOne : (same ? t.groupSame : say(t.groupN, { f: first.name })) + ' ' + (n < MAX ? say(t.groupMore, { k: MAX - n }) : t.groupDone);
    $('save-group').hidden = n < 2;
    $('after').hidden = !got;
    if (got) { var a = SoloPick.after(R, got, result); $('after-say').textContent = a.text; $('after-back').textContent = got.name ? a.back : R.pick.open; $('after-back').onclick = function () { pick('result'); }; }
    document.querySelectorAll('.so-share').forEach(function (b) { b.onclick = function () { share(list, r); }; });
    $('save').onclick = function () { save(solo, S.slug); };
    $('save-group').onclick = function () { save(group, S.slug + '-group'); };
    $('said').textContent = '';
    Promise.all([solo, group]).then(function () {
      busy = false; show('result');
      $('flash').classList.remove('go'); void $('flash').offsetWidth; $('flash').classList.add('go');
      focus($('r-h'));
      if (!done) { done = true; track('test_complete'); if (from || got) track('friend_compare'); }
    }, function () { busy = false; });
  }
  function share(list, r) {
    var n = list.length, words = n > 1 && n < MAX ? say(t.sharetextGroup, { i: n }) : say(t.sharetext, { c: S.look === 'mug' ? r.c.charAt(0).toLowerCase() + r.c.slice(1) : r.c });
    track('share_click');
    SaveShare.share(words, location.origin + '/portal/trends/' + S.slug + '/#f=' + write(list), function () { $('said').textContent = t.copied; $('said').scrollIntoView({ block: 'nearest' }); }, S.meta.share);
  }
  function save(making, file) { track('card_save'); making.then(function (c) { SaveShare.download(SaveShare.png(c), file + '.png'); }); }

  put($('hero'), SoloArt.top(base({ look: -1, name: S.look === 'mug' ? 'You' : '', mood: S.look === 'mug' ? 'fries' : 'late' })), '');
  document.querySelectorAll('.so-start').forEach(function (b) { b.onclick = start; });
  $('q-back').onclick = function () { answers.pop(); question(); };
  $('photo-back').onclick = function () { answers.pop(); question(); };
  $('photo-form').onsubmit = function (e) { e.preventDefault(); if (face >= 0) finish(); };
  $('retry').onclick = start;
  $('pick-open').onclick = function () { pick('intro'); };
  if (got) { view = home = 'got'; track('friend_open'); received(); }
  else if (from) { view = home = 'guess'; track('friend_open'); guess(); }
})();
