// Localizes the collapsed content directory. The static HTML stays Korean for crawlers and no-JS users;
// titles for the other 11 languages load only when a visitor opens the directory.
(function () {
    'use strict';
    var root = document.getElementById('portal-toc-directory');
    var details = root && root.querySelector('details');
    if (!details || typeof i18n === 'undefined') return;

    var KO_BADGES = { '추천': 'PICK', '인기': 'TOP' };
    var cache = {};
    var links = Array.prototype.map.call(root.querySelectorAll('.toc-list a'), function (link) {
        var title = link.querySelector('.toc-link-title');
        var badge = link.querySelector('.toc-badge');
        return {
            item: link.closest('li'),
            path: new URL(link.getAttribute('href'), window.location.origin).pathname,
            title: title,
            ko: title ? title.textContent : '',
            badge: badge,
            koBadge: badge ? badge.textContent.trim() : ''
        };
    });

    function render(lang, titles) {
        links.forEach(function (entry) {
            if (!entry.title) return;
            // Korean articles have no counterpart in this list; the guides link covers other languages.
            entry.item.style.display = lang !== 'ko' && entry.path.indexOf('/portal/blog/ko/') === 0 ? 'none' : '';
            entry.title.textContent = (lang !== 'ko' && titles[entry.path]) || entry.ko;
            if (entry.badge && KO_BADGES[entry.koBadge]) {
                entry.badge.textContent = lang === 'ko' ? entry.koBadge : KO_BADGES[entry.koBadge];
            }
        });
        var guides = root.querySelector('.toc-btn-more');
        if (guides) guides.setAttribute('href', lang === 'ko' ? '/portal/blog/' : '/portal/blog/' + lang + '/');
    }

    function update() {
        if (!details.open) return;
        var lang = i18n.getCurrentLanguage();
        if (lang === 'ko') return render('ko', {});
        cache[lang] = cache[lang] || fetch('/portal/js/portal-directory/' + lang + '.json').then(function (response) {
            if (!response.ok) throw new Error('directory ' + response.status);
            return response.json();
        });
        cache[lang].then(function (titles) {
            if (i18n.getCurrentLanguage() === lang) render(lang, titles);
        }).catch(function () { delete cache[lang]; });
    }

    details.addEventListener('toggle', update);
    new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
