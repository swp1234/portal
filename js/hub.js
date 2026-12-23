// List pages: send a visitor to the hub in their language, and count which card was chosen.
(function () {
  'use strict';
  var LANGS = ['ko', 'en', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var page = (document.documentElement.lang || 'en').slice(0, 2);
  var path = location.pathname;
  var asked = (new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
  if (LANGS.indexOf(asked) < 0) asked = '';

  var gone = document.querySelector('[data-gone]');
  if (gone && window.__gone) {
    var inPath = (path.match(/\/([a-z]{2})\//) || [])[1];
    var l = asked || (LANGS.indexOf(inPath) >= 0 ? inPath : (navigator.language || 'en').slice(0, 2));
    var t = window.__gone[l];
    if (t) {
      document.documentElement.lang = l;
      document.title = t.t + ' | DopaBrain';
      gone.querySelector('h1').textContent = t.t;
      gone.querySelector('.hub-intro p').textContent = t.d;
      gone.querySelectorAll('.hub-card').forEach(function (card, i) {
        card.querySelector('strong').textContent = t.c[i][0];
        card.querySelector('span').textContent = t.c[i][1];
        card.href = card.pathname + '?lang=' + l;
      });
      var more = gone.querySelector('.hub-more');
      more.textContent = t.a;
      more.href = l === 'ko' ? '/portal/' : '/portal/' + l + '/';
    }
  } else if (asked && asked !== page) {
    var home = asked === 'ko' ? '/portal/' : '/portal/' + asked + '/';
    var hub = (path.match(/^\/portal\/(tests|games|tools)\//) || [])[1];
    if (/^\/portal\/blog\//.test(path)) location.replace('/portal/blog/' + asked + '/');
    else location.replace(home + (hub ? '#' + hub : location.hash));
    return;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.hub-card, .hub-post');
    if (!a || typeof window.gtag !== 'function') return;
    window.gtag('event', 'hub_card_click', { event_category: 'navigation', link_url: a.pathname, page_path: path, content_language: page });
  });
})();
