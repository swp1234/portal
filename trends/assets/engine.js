/* Runs every trend test. The page carries its topic config in #tq-config and English text in the HTML;
   other languages come from locales/<lang>.json. Answers, results and scores are never sent to analytics.
   A friend link carries the result after '#': the result id, or for a quiz with right answers the number of right ones. */
(function () {
  'use strict';
  var LANGS = ['ko', 'en', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var $ = function (id) { return document.getElementById(id); };
  var cfg = JSON.parse($('tq-config').textContent);
  var V = '?v=' + cfg.version;
  var text = null, answers = [], shown = '', completed = false, resultKey = '', drawnAt = 0;
  var ids = cfg.results || cfg.bands.map(function (b) { return b.id; });
  var quiz = cfg.format === 'quiz', hits = 0, friendHits = -1;
  if (quiz && /^\d{1,2}$/.test(window.tqFriend) && +window.tqFriend <= cfg.score.length) friendHits = +window.tqFriend;
  // Older quiz links carry only the level.
  var friend = friendHits >= 0 ? band(friendHits) : ids.indexOf(window.tqFriend) >= 0 ? window.tqFriend : '';

  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, text);
  }
  function put(el, path) { var v = get(path); if (v != null) el.textContent = v; }
  function track(name) {
    if (typeof gtag === 'function') gtag('event', name, { app_name: 'trend_' + cfg.slug, trend_format: cfg.format });
  }
  function pickLang() {
    var q = (new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
    if (LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem('appLanguage'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : 'en';
  }
  function json(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); }); }

  function apply(lang) {
    return Promise.all([json('/portal/trends/assets/ui.json' + V), json('locales/' + lang + '.json' + V)]).then(function (got) {
      text = got[1];
      text.ui = Object.assign({}, got[0][lang], text.own);
      text.next = {}; text.note = {};
      cfg.next.forEach(function (n) { var k = n.id.replace('.html', ''); text.next[k] = n.names[lang]; if (n.notes) text.note[k] = n.notes[lang]; });
      document.documentElement.lang = lang;
      document.title = text.meta.title;
      document.querySelector('meta[name="description"]').content = text.meta.description;
      Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { put(el, el.getAttribute('data-i18n')); });
      Array.prototype.forEach.call(document.querySelectorAll('.tq-next'), function (a) {
        var path = a.getAttribute('data-path'), only = a.getAttribute('data-langs');
        a.hidden = !!only && only.split(',').indexOf(lang) < 0;
        // A page with one address per language is opened at that address.
        a.href = !only ? path + '?lang=' + lang : lang === 'en' ? path : path.replace('/tools/', '/tools/' + lang + '/');
      });
      $('tq-lang').value = lang;
      invite();
      if (shown === 'question') {
        // A quiz answer that is still on screen with its reason is drawn again in the new language.
        var open = quiz && !$('tq-continue').hidden ? answers.pop() : null;
        question();
        if (open != null) choose(answers.length, open, $('tq-options').children[open]);
      }
      if (shown === 'result') result();
    });
  }

  function show(name) {
    ['intro', 'question', 'result'].forEach(function (s) { $('tq-' + s).hidden = s !== name; });
    var changed = shown !== name;
    shown = name; drawnAt = performance.now();
    if (changed && name !== 'intro') window.scrollTo(0, 0);
  }

  function question() {
    // A topic with its own input (format "input") asks, decides and explains through window.tqInput.
    if (window.tqInput) {
      show('question');
      window.tqInput.ask(text, $('tq-options'), document.documentElement.lang, result);
      $('tq-q').focus({ preventScroll: true });
      return;
    }
    var i = answers.length, q = text.q[i], box = $('tq-options');
    show('question');
    $('tq-q').textContent = q[0];
    $('tq-count').textContent = (i + 1) + ' / ' + cfg.score.length;
    $('tq-note').hidden = true;
    $('tq-continue').hidden = true;
    // Once a quiz has shown an answer, that question cannot be answered again.
    $('tq-back').hidden = quiz && i > 0;
    $('tq-punch').innerHTML = cfg.score.map(function (_, n) { return '<li' + (n < i ? ' class="on"' : '') + '></li>'; }).join('');
    box.innerHTML = '';
    cfg.score[i].forEach(function (_, n) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tq-btn'; b.textContent = q[n + 1];
      b.addEventListener('click', function () { choose(i, n, b); });
      box.appendChild(b);
    });
    $('tq-q').focus({ preventScroll: true });
  }

  function choose(i, n, button) {
    if (answers.length !== i) return;
    answers.push(n);
    if (!quiz) return next();
    // Knowledge quiz: show the right answer and why before moving on. Text index 4 holds the reason.
    var right = cfg.score[i].indexOf(1), all = $('tq-options').children;
    Array.prototype.forEach.call(all, function (b) { b.disabled = true; });
    all[right].classList.add('is-right');
    if (n !== right) button.classList.add('is-wrong');
    $('tq-note').textContent = (n === right ? text.ui.right : text.ui.wrong) + ' ' + text.q[i][cfg.score[i].length + 1];
    $('tq-note').hidden = false;
    $('tq-back').hidden = true;
    $('tq-continue').hidden = false;
    $('tq-continue').focus();
  }
  function next() { if (answers.length < cfg.score.length) question(); else result(); }

  function band(n) { return cfg.bands.filter(function (b) { return n >= b.min; })[0].id; }
  function score(n) { return n + '/' + cfg.score.length; }
  function decide() {
    if (window.tqInput) return window.tqInput.decide(document.documentElement.lang);
    if (quiz) {
      hits = answers.filter(function (n, i) { return cfg.score[i][n] === 1; }).length;
      return band(hits);
    }
    var sum = {};
    cfg.results.forEach(function (r) { sum[r] = 0; });
    answers.forEach(function (n, i) { var w = cfg.score[i][n]; for (var k in w) sum[k] += w[k]; });
    // Ties go to the result listed first in topic.json.
    return cfg.results.reduce(function (best, r) { return sum[r] > sum[best] ? r : best; }, cfg.results[0]);
  }

  function result() {
    resultKey = decide();
    var r = text.r[resultKey];
    show('result');
    if (quiz) $('tq-r-score').textContent = score(hits);
    $('tq-r-title').textContent = r[0];
    $('tq-r-desc').textContent = r[1];
    $('tq-r-steps').innerHTML = '';
    (window.tqInput ? window.tqInput.lines(text, document.documentElement.lang) : r.slice(2)).forEach(function (s) { var li = document.createElement('li'); li.textContent = s; $('tq-r-steps').appendChild(li); });
    $('tq-r-art').src = art(resultKey);
    compare();
    $('tq-shared').textContent = '';
    $('tq-r-title').focus({ preventScroll: true });
    if (!completed) { completed = true; track('test_complete'); if (friend) track('friend_compare'); }
  }

  // The result travels after '#', which browsers never send to a server; the page removes it before analytics starts.
  function link() {
    return location.origin + '/portal/trends/' + cfg.slug + '/' + document.documentElement.lang + '/#f=' + (quiz ? hits : resultKey);
  }
  function share() {
    var line = text.ui.sharetext.replace('{s}', quiz ? score(hits) : '').replace('{r}', text.r[resultKey][0]), url = link();
    track('share_click');
    SaveShare.share(line, url, function () { $('tq-shared').textContent = text.ui.copied; }, text.meta.title);
  }

  function invite() {
    if (!friend) return;
    $('tq-invite-title').textContent = friendTitle();
    $('tq-invite').hidden = false;
  }
  function friendTitle() { return (friendHits >= 0 ? score(friendHits) + ' · ' : '') + text.r[friend][0]; }
  function compare() {
    $('tq-match').hidden = !friend;
    if (!friend) return;
    $('tq-match-you').src = art(resultKey);
    $('tq-match-friend').src = art(friend);
    $('tq-match-you-title').textContent = (friendHits >= 0 ? score(hits) + ' · ' : '') + text.r[resultKey][0];
    $('tq-match-friend-title').textContent = friendTitle();
    // Bands are listed from the best down, so an older link still tells who won unless both are in the same one.
    var ahead = friendHits >= 0 ? hits - friendHits : ids.indexOf(friend) - ids.indexOf(resultKey);
    $('tq-match-text').textContent = !quiz ? (friend === resultKey ? text.ui.same : text.ui.different)
      : ahead ? (ahead > 0 ? text.ui.win : text.ui.lose) : friendHits >= 0 ? text.ui.tie : text.ui.same;
  }
  function art(key) { return 'results/' + key + '.svg' + V; }

  // Picture to keep or post: result art, name, one line, and a question for whoever sees it.
  function card() {
    var c = document.createElement('canvas'), x = c.getContext('2d'), img = new Image();
    var css = getComputedStyle(document.documentElement), color = function (n) { return css.getPropertyValue(n).trim(); };
    c.width = 1080; c.height = 1350;
    img.onload = function () {
      x.fillStyle = color('--t-bg'); x.fillRect(0, 0, 1080, 1350);
      x.drawImage(img, 0, 0, 1080, 608);
      x.fillStyle = color('--t-ink');
      // Both texts shrink only when they need to: the name to two lines, the text to the space above the coloured bar.
      for (var big = 88; big > 56 && lines(x, text.r[resultKey][0], 64, 0, 952, big, 800, true) > big * 2.8; big -= 2);
      if (quiz) { x.fillStyle = color('--t-accent-2'); lines(x, score(hits), 64, 716, 952, 88, 800); x.fillStyle = color('--t-ink'); }
      var y = lines(x, text.r[resultKey][0], 64, quiz ? 820 : 730, 952, big, 800);
      for (var size = 58; size > 34 && lines(x, text.r[resultKey][1], 64, y + 4, 952, size, 500, true) - size * 1.35 > 1150; size -= 2);
      lines(x, text.r[resultKey][1], 64, y + 4, 952, size, 500);
      x.fillStyle = color('--t-accent'); x.fillRect(0, 1190, 1080, 160);
      x.fillStyle = '#fff';
      lines(x, text.ui.cardAsk, 64, 1260, 952, 46, 800);
      x.font = '600 30px ' + getComputedStyle(document.body).fontFamily;
      x.fillText('dopabrain.com/portal/trends/' + cfg.slug, 64, 1312);
      save(SaveShare.png(c));
    };
    img.src = art(resultKey);
    track('card_save');
  }
  function save(blob) {
    var file = typeof File === 'function' ? new File([blob], cfg.slug + '.png', { type: 'image/png' }) : null;
    // Phones, and browsers inside apps, often cannot download a picture; their share sheet can keep it.
    if (file && matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(function (e) { if (!e || e.name !== 'AbortError') SaveShare.download(blob, file.name); });
      return;
    }
    SaveShare.download(blob, cfg.slug + '.png');
  }
  function lines(x, s, left, top, width, size, weight, measure) {
    var gap = /[\u3040-\u30ff\u4e00-\u9fff]/.test(s) ? '' : ' ', line = '';
    x.font = weight + ' ' + size + 'px ' + getComputedStyle(document.body).fontFamily;
    s.split(gap).forEach(function (w) {
      var t = line ? line + gap + w : w;
      if (x.measureText(t).width > width && line) { if (!measure) x.fillText(line, left, top); top += size * 1.35; line = w; } else line = t;
    });
    if (!measure) x.fillText(line, left, top);
    return top + size * 1.35;
  }

  // The second tap of a quick double tap lands on the screen drawn by the first one. It must not answer or press anything there.
  document.addEventListener('click', function (e) {
    if (performance.now() - drawnAt < 350 && ($('tq-question').contains(e.target) || $('tq-result').contains(e.target))) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  $('tq-start').addEventListener('click', function () { answers = []; completed = false; track('test_start'); question(); });
  $('tq-retry').addEventListener('click', function () { answers = []; completed = false; track('test_start'); question(); });
  $('tq-back').addEventListener('click', function () { if (answers.length) { answers.pop(); question(); } else show('intro'); });
  $('tq-continue').addEventListener('click', next);
  $('tq-share').addEventListener('click', share);
  $('tq-save').addEventListener('click', card);
  $('tq-lang').addEventListener('change', function () {
    var lang = this.value, u = new URL(location.href);
    try { localStorage.setItem('appLanguage', lang); } catch (e) {}
    u.searchParams.set('lang', lang); history.replaceState(null, '', u);
    apply(lang);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tq-next'), function (a) { a.addEventListener('click', function () { track('next_click'); }); });
  // Whoever came through a friend's link sees the quiz for friends first.
  var forFriends = document.querySelector('.tq-next[data-langs]');
  if (friend && forFriends) forFriends.parentNode.prepend(forFriends);
  if (friend) track('friend_open');
  apply(pickLang()).then(function () { $('tq-start').disabled = false; }, function () {
    return apply('en').then(function () { $('tq-start').disabled = false; });
  });
}());
