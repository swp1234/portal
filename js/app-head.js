// Keeps the page title and description in the language the visitor reads.
// Texts: head.title and head.description in the app's js/locales/<lang>.json.
(function () {
    'use strict';
    var root = document.documentElement;
    var shown = '';
    function apply() {
        var lang = root.lang;
        if (!lang || lang === shown) return;
        shown = lang;
        fetch('js/locales/' + lang + '.json').then(function (r) { return r.json(); }).then(function (texts) {
            if (!texts.head || root.lang !== lang) return;
            document.title = texts.head.title;
            var meta = document.querySelector('meta[name="description"]');
            if (meta) meta.content = texts.head.description;
        }).catch(function () { shown = ''; });
    }
    new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['lang'] });
    apply();
})();
