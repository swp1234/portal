/* Class and school election speech maker: /portal/tools/ko/class-election.html. Texts come from scripts/election.
   What a student types stays on the device: nothing of it goes to analytics. */
(function (root) {
  'use strict';
  var COUNT = ['', '한', '두', '세', '네'];
  var NTH = ['첫째', '둘째', '셋째', '넷째'];
  // Read aloud at a calm pace: about 300 syllables a minute.
  function seconds(s) { return Math.round((s.replace(/\[[^\]]*\]/g, '').match(/[가-힣0-9A-Za-z]/g) || []).length / 5); }
  var WANT = { 30: 2, 60: 3, 120: 4 }; // promises that fill the time
  /** The student's own promise as a spoken sentence: "매일 인사하기" becomes "매일 인사하기를 약속합니다." */
  function vow(x) {
    // Emoji, ㅎㅎ and marks at the end are not read aloud; only ! and ? stay behind a finished sentence.
    var all = x.trim(); x = all.replace(/(?:[\s.,~!?…·^*♡♥☆★ㄱ-ㅎㅏ-ㅣ\u200d\ufe0f]|\p{Extended_Pictographic}|\p{Emoji_Modifier})+$/u, '');
    var mark = (/^[!?]+/.exec(all.slice(x.length)) || ['.'])[0]; if (!x) return '';
    x = x.replace(/겠[음슴]$/, '겠습니다').replace(/께(요?)$/, function (m, y, at) { return at && (x.charCodeAt(at - 1) - 0xAC00) % 28 === 8 ? '게' + y : m; }) // 할께
      .replace(/거(?:야|임)$/, '겁니다').replace(/것임$/, '것입니다').replace(/싶(?:어|음)$/, '싶습니다').replace(/약속$/, '약속합니다');
    if (/[다요죠]$/.test(x)) return x + mark;
    var c = x.charCodeAt(x.length - 1) - 0xAC00; var b = x.charCodeAt(x.length - 2) - 0xAC00;
    if (/게$/.test(x) && b >= 0 && b < 11172 && b % 28 === 8) return x + '요.'; // 할게, 줄게
    return x + (c < 0 || c >= 11172 ? ', 이것을' : c % 28 ? '을' : '를') + ' 약속합니다.';
  }
  // Food, goods or money for votes: school rules usually have something to say about them.
  function gift(x) { return /간식|선물|과자|사탕|초콜릿|초콜렛|젤리|음료|피자|치킨|햄버거|떡볶이|아이스크림|빵을|상품|기프티콘|현금|용돈|돈을 |한턱|쏘겠|쏠게|쏩니다|(^|\s)사\s?(주|줄|줍|드리|드립|드릴)/.test(x); }
  // What only the student can write stays a [blank], so no speech is finished without it and no two are the same.
  /** o: seat {n, vice, head, s}, name, why, len 30|60|120, tone plain|fun, turn, picks (promises), own, story */
  function speech(o, w) {
    var no = /^(?:기호\s*)?(\d{1,2})\s*번(?!째)[\s,.:!]*(.*)$/.exec(o.name || '');
    var name = (no ? no[2] : o.name || '').replace(/^(?:학급\s*|전교\s*)?부?(?:반장|회장)\s*후보\s*/, '').replace(/\s*입니다[.!]*$/, ''); // "기호 1번 김하늘" is said as "기호 1번 반장 후보 김하늘"
    var fill = function (x) { return x.replace(/\{seat\}/g, o.seat.n).replace(/\{head\}/g, o.seat.head || '').replace(/\{usObj\}/g, o.seat.s === 'school' ? '우리 학교를' : '우리 반을').replace(/\{us\}/g, o.seat.s === 'school' ? '우리 학교' : '우리 반').replace(/\{n\}/g, COUNT[list.length]).replace(/\{name\}/g, function () { return name || w.blank.name; }); };
    var end = function (x) { x = x.trim(); return /[.!?]$/.test(x) ? x : x + '.'; };
    var at = function (a) { return a[o.turn % a.length]; };
    var list = o.picks.map(function (x) { return [x.p].concat(o.len > 30 ? [x.h] : [], o.len > 60 ? [x.c] : []).join(' '); });
    if (o.own) list.push(vow(o.own) || w.blank.own);
    else if (list.length < WANT[o.len]) list.push(w.blank.own);
    // A two minute speech is not called short, and the reason for standing is given once.
    var first = w.open[o.tone].filter(function (x) { return !(o.len > 60 && /짧습니다/.test(x)) && !(o.why === 'first' && /이유/.test(x)); });
    var out = [w.hello.replace('{no}', no ? '기호 ' + no[1] + '번 ' : '') + (o.len > 30 ? ' ' + at(first) : '')];
    if (o.why) out.push(o.len > 30 ? w.why[o.why][1] : w.why[o.why][1].split(/(?<=\.) /)[0]);
    out.push(o.story ? end(o.story) : w.blank.story.replace('{x}', w.why[o.why] ? w.why[o.why][2] : w.blank.any));
    if (o.seat.vice && o.len > 30) out.push(w.vice);
    if (list.length) out.push([at(w.promise)].concat(list.length > 1 ? list.map(function (x, i) { return NTH[i] + ', ' + x; }) : list).join('\n'));
    if (o.len > 60) out.push(w.keep);
    out.push(at(w.close[o.tone]) + ' ' + w.bye);
    return out.map(fill).join('\n\n');
  }
  var E = { speech: speech, seconds: seconds, gift: gift };
  if (typeof module !== 'undefined' && module.exports) { module.exports = E; return; }

  var X = JSON.parse(document.getElementById('ce-text').textContent); var t = X.t; var KEY = 'dopabrain-election';
  function any(a) { return a[Math.floor(Math.random() * a.length)]; }
  var $ = function (id) { return document.getElementById(id); }; var sent = {}; var drawn = 0;
  var S = { level: 'm', seat: 'ban', name: '', why: any(Object.keys(X.w.why)), len: 60, tone: 'plain', turn: Math.floor(Math.random() * 60), picks: [], own: '', story: '', text: null, kept: false };
  try {
    var old = JSON.parse(localStorage.getItem(KEY)) || {};
    if (old.level === 'h') S.level = 'h';
    if (X.seats[old.seat]) S.seat = old.seat;
    if (old.why === '' || X.w.why[old.why]) S.why = old.why;
    if ([30, 60, 120].indexOf(old.len) >= 0) S.len = old.len;
    if (old.tone === 'fun') S.tone = 'fun';
    if (old.turn >= 0 && old.turn < 100) S.turn = Math.floor(old.turn);
    ['name', 'own', 'story'].forEach(function (k) { if (typeof old[k] === 'string') S[k] = old[k].slice(0, 300); });
    if (typeof old.text === 'string') { S.text = old.text.slice(0, 5000); S.kept = old.kept === true; }
    if (Array.isArray(old.picks)) S.picks = old.picks.filter(function (x, i, a) { return byId(x) && a.indexOf(x) === i; }).slice(0, 4);
  } catch (e) { /* a damaged record starts over */ }

  function byId(id) { return X.list.filter(function (x) { return x.id === id; })[0]; }
  function open() { var s = X.seats[S.seat].s; return X.list.filter(function (x) { return x.s === s && (!x.v || x.v === S.level); }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function track(name) { if (sent[name] || typeof gtag !== 'function') return; sent[name] = 1; gtag('event', name, { content_language: 'ko' }); }
  var timer; function say(s) { var b = $('ce-toast'); b.textContent = s; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 3500); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* works without storage */ } }
  function make() { return speech({ seat: X.seats[S.seat], name: S.name.trim(), why: S.why, len: S.len, tone: S.tone, turn: S.turn, picks: S.picks.map(byId), own: S.own.trim(), story: S.story.trim() }, X.w); }
  function clock(n) { return n < 60 ? n + '초' : Math.floor(n / 60) + '분' + (n % 60 ? ' ' + n % 60 + '초' : ''); }
  function room() { return 4 - (S.own.trim() ? 1 : 0); }

  function time() {
    var v = $('ce-out').value; var n = seconds(v); var none = !v.trim(); $('ce-time').textContent = none ? '' : t.time.replace('{t}', clock(n));
    var gaps = (v.match(/\[[^\]]*\]/g) || []).length; $('ce-gaps').textContent = none ? t.empty : gaps ? t.gaps.replace('{n}', gaps) : t.done;
    $('ce-hint').textContent = gaps || none ? '' : n > S.len * 1.3 ? t.long : n < S.len * 0.8 ? (S.picks.length < room() ? t.short : t.shortStory) : '';
    $('ce-kept').textContent = S.kept && S.text !== null && !none ? t.kept : '';
  }
  function text() {
    if (S.text === null) $('ce-out').value = make();
    else if ($('ce-out').value !== S.text) $('ce-out').value = S.text;
    $('ce-again').hidden = S.text === null; time();
  }
  /** Some promises nobody has picked yet, at random, from different groups first. */
  function draw(n) {
    var all = open().filter(function (x) { return S.picks.indexOf(x.id) < 0; }).map(function (x) { return [Math.random(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    var seen = {}; var first = all.filter(function (x) { if (seen[x.g]) return false; return (seen[x.g] = true); });
    return first.concat(all.filter(function (x) { return first.indexOf(x) < 0; })).slice(0, n).map(function (x) { return x.id; });
  }
  function list() {
    var box = $('ce-list'); box.textContent = '';
    Object.keys(t.groups).forEach(function (g) {
      var some = open().filter(function (x) { return x.g === g; }); if (!some.length) return;
      var set = el('div', 'ce-group'); set.append(el('h3', '', t.groups[g]));
      some.forEach(function (x) {
        var b = el('button', 'ce-pick'); b.type = 'button'; b.dataset.id = x.id;
        b.append(el('strong', '', x.t), el('span', '', t.before + ' ' + x.k));
        b.onclick = function () {
          var i = S.picks.indexOf(x.id);
          if (i < 0 && S.picks.length >= room()) { say(t.max); return; }
          if (i < 0) S.picks.push(x.id); else S.picks.splice(i, 1);
          change();
        };
        set.append(b);
      });
      box.append(set);
    });
  }
  function show() {
    document.querySelectorAll('.ce [data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(String(S[b.dataset.k]) === b.dataset.v)); });
    document.querySelectorAll('.ce-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(S.picks.indexOf(b.dataset.id) >= 0)); });
    $('ce-n').textContent = t.count.replace('{n}', S.picks.length + (S.own.trim() ? 1 : 0));
    $('ce-hintstory').textContent = X.w.why[S.why] ? X.w.why[S.why][2] : X.w.blank.any;
    text();
  }
  /** typing: the letters of a field, where a message at every key would be noise */
  function change(typing) {
    if (S.text !== null) { if (S.text.trim() && !(typing && S.kept)) say(t.kept); S.kept = true; }
    track('election_speech_start'); save(); show();
  }
  function fresh() { S.text = null; S.kept = false; }
  function empty() { if ($('ce-out').value.trim()) return false; say(t.empty); return true; }
  /** Promises of another school or seat do not fit: drop them, and offer a first choice when none is left. */
  function fit() {
    var ids = open().map(function (x) { return x.id; }); S.picks = S.picks.filter(function (x) { return ids.indexOf(x) >= 0; }).slice(0, room());
    if (!S.picks.length) S.picks = draw(2);
    list();
  }

  document.querySelectorAll('.ce [data-k]').forEach(function (b) {
    b.onclick = function () { var k = b.dataset.k; S[k] = k === 'len' ? Number(b.dataset.v) : b.dataset.v; if (k === 'level') fit(); change(); };
  });
  $('ce-seat').onchange = function () { S.seat = this.value; fit(); change(); };
  $('ce-why').onchange = function () { S.why = this.value; change(); };
  ['name', 'story', 'own'].forEach(function (k) {
    $('ce-' + k).value = S[k];
    $('ce-' + k).oninput = function () { if (k === 'own' && !S.own.trim() && this.value.trim() && S.picks.length > 3) { S.picks.length = 3; say(t.dropped); } S[k] = this.value; change(true); if (k === 'own') rule(); };
  });
  function rule() { var x = gift(S.own) ? t.gift : ''; if ($('ce-rule').textContent !== x) $('ce-rule').textContent = x; }
  rule();
  $('ce-seat').value = S.seat; $('ce-why').value = S.why;
  $('ce-mix').onclick = function () { // other promises: one from each group first
    S.picks = draw(Math.min(room(), Math.max(2, S.picks.length))); change();
  };
  $('ce-turn').onclick = function () { if (S.text !== null && !confirm(t.lose)) return; S.turn = (S.turn + 1) % 60; fresh(); change(); };
  $('ce-again').onclick = function () { fresh(); change(); $('ce-out').focus({ preventScroll: true }); };
  $('ce-out').oninput = function () { S.text = this.value; track('election_speech_start'); save(); $('ce-again').hidden = false; time(); };
  document.querySelectorAll('.ce-jump').forEach(function (b) {
    b.onclick = function () { $('ce-result').focus({ preventScroll: true }); $('ce-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  });
  $('ce-copy').onclick = function () { if (empty()) return; track('election_speech_save'); SaveShare.copy($('ce-out').value).then(function (ok) { if (ok) say(/\[[^\]]*\]/.test($('ce-out').value) ? t.copiedGaps : t.copied); }); };
  $('ce-send').onclick = function () { track('election_share'); SaveShare.share(t.shareText, location.origin + location.pathname, function () { say(t.linkCopied); }, document.title); };
  $('ce-print').hidden = SaveShare.inApp; // printing does nothing inside KakaoTalk and similar apps; copying works there
  function paper() { var p = $('ce-paper'); p.textContent = ''; $('ce-out').value.split(/\n+/).forEach(function (x) { if (x.trim()) p.append(el('p', '', x)); }); }
  $('ce-print').onclick = function () { if (empty()) return; track('election_speech_save'); paper(); window.print(); };
  addEventListener('beforeprint', paper);
  $('ce-clear').onclick = function () { try { localStorage.removeItem(KEY); } catch (e) { /* nothing stored */ } location.reload(); };

  // Practice: large letters and a stopwatch.
  var run = 0; var tick; var box = $('ce-stage');
  function stop() { clearInterval(tick); run = 0; $('ce-go').textContent = t.go; }
  $('ce-try').onclick = function () {
    if (empty()) return;
    var p = $('ce-big'); p.textContent = ''; $('ce-out').value.split(/\n+/).forEach(function (x) { if (x.trim()) p.append(el('p', '', x)); });
    $('ce-clock').textContent = '0초'; stop(); track('election_practice'); box.showModal(); p.scrollTop = 0; drawn = Date.now();
  };
  $('ce-go').onclick = function () {
    if (Date.now() - drawn < 350) return; drawn = Date.now();
    if (run) { stop(); return; }
    run = Date.now(); $('ce-big').scrollTop = 0; $('ce-go').textContent = t.halt; $('ce-clock').textContent = '0초';
    tick = setInterval(function () { $('ce-clock').textContent = clock(Math.floor((Date.now() - run) / 1000)); }, 200);
  };
  $('ce-close').onclick = function () { box.close(); };
  box.addEventListener('close', stop);
  fit(); show();
})(this);
