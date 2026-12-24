// Visit quality events for every page, and four related tests under each app.
// <script src="/portal/js/cross-promo.js" defer></script>
(function () {
    'use strict';

    if (window.__dopabrainCrossPromo) return;
    window.__dopabrainCrossPromo = true;

    var LANGS = ['ko', 'en', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
    var TITLES = {
        ko: '이것도 해보세요', en: 'You might also like', zh: '你可能还喜欢', hi: 'आपको यह भी पसंद आएगा',
        ru: 'Вам также понравится', ja: 'こちらもおすすめ', es: 'También te puede gustar', pt: 'Você também pode gostar',
        id: 'Mungkin kamu juga suka', tr: 'Bunları da beğenebilirsiniz', de: 'Das könnte dir auch gefallen', fr: 'Vous aimerez aussi'
    };
    var SCAN_GUARD_DELAY_MS = 8000;
    var pathname = window.location.pathname || '/';
    var appId = (pathname.match(/^\/([a-z0-9-]+)\/(?:index\.html)?$/) || [])[1] || '';

    function send(name, params) {
        if (typeof window.gtag !== 'function') return;
        try { window.gtag('event', name, params); } catch (e) {}
    }

    function pathGroup() {
        if (pathname === '/') return 'root';
        if (pathname.indexOf('/portal/blog/') === 0) return 'blog';
        return pathname.indexOf('/portal/') === 0 ? 'portal' : 'app';
    }

    function deviceType() {
        if (!window.matchMedia) return 'small_screen';
        if (window.matchMedia('(pointer: coarse)').matches) return 'touch';
        return window.matchMedia('(min-width: 900px)').matches ? 'desktop' : 'small_screen';
    }

    // Same signals and names as before, so earlier periods stay comparable.
    (function trafficQuality() {
        var startedAt = Date.now();
        var zone = '';
        try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
        var market = zone === 'Asia/Singapore' ? 'sg' : currentLang();
        var scanRisk = market === 'sg' && deviceType() === 'desktop' && !document.referrer;
        var viewSent = false;
        var engaged = false;

        function quality(name, params) {
            params.event_category = 'traffic_quality';
            params.path_group = pathGroup();
            params.page_path = pathname;
            params.referrer_state = document.referrer ? 'has_referrer' : 'direct_or_empty';
            params.device_hint = deviceType();
            params.detected_market = market;
            params.quality_version = '2026-06-16';
            params.scan_risk = scanRisk ? 'sg_desktop_direct' : '';
            params.transport_type = 'beacon';
            send(name, params);
        }
        function view(reason) {
            if (viewSent) return;
            viewSent = true;
            quality('traffic_quality_view', { quality_view_reason: reason, view_after_ms: Date.now() - startedAt });
        }
        function engage(reason) {
            if (engaged || (scanRisk && reason === 'timer_20s_visible')) return;
            engaged = true;
            view('engagement_' + reason);
            quality('traffic_quality_engaged', { quality_signal: reason, engaged_after_ms: Date.now() - startedAt });
        }
        setTimeout(function () { if (!document.hidden) view(scanRisk ? 'delayed_scan_guard_8s' : 'delayed_visible'); }, scanRisk ? SCAN_GUARD_DELAY_MS : 1200);
        setTimeout(function () { if (!document.hidden) engage('timer_20s_visible'); }, 20000);
        [['click', 'click'], ['keydown', 'key'], ['touchstart', 'touch']].forEach(function (pair) {
            document.addEventListener(pair[0], function () { engage(pair[1]); }, { once: true, passive: true });
        });
        window.addEventListener('scroll', function () {
            if (scanRisk || engaged || Date.now() - startedAt < 3000) return;
            var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            if (window.scrollY / max >= 0.45) engage('scroll_45');
        }, { passive: true });
    })();

    function currentLang() {
        var html = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
        var asked = '';
        try { asked = (new URLSearchParams(window.location.search).get('lang') || '').slice(0, 2).toLowerCase(); } catch (e) {}
        if (window.__dopabrainCrossPromoLangSeen && LANGS.indexOf(html) >= 0) return html;
        if (LANGS.indexOf(asked) >= 0) return asked;
        return LANGS.indexOf(html) >= 0 ? html : 'en';
    }

    if (!appId || typeof window.fetch !== 'function') return;

    var fields = null;
    var section = null;
    var shownLang = '';
    var viewed = false;

    // Same subject first, then the site's main tests, never the page itself.
    function choose(rows) {
        var mine = fields[appId];
        // Lagling joined on 2026-12-24 while these two were being measured. Drop this line after the 2027-01-22 review.
        if (appId === 'iq-test' || appId === 'color-blindness') rows = rows.filter(function (r) { return r[0] !== '/lagling/'; });
        var others = rows.filter(function (r) { return r[0] !== '/' + appId + '/'; });
        var same = others.filter(function (r) { return r[3] === mine; });
        var rest = others.filter(function (r) { return r[3] !== mine; });
        return same.slice(0, 3).concat(rest).slice(0, 4);
    }

    function render(lang, rows) {
        var picks = choose(rows);
        if (!picks.length) return;
        var nav = document.createElement('nav');
        nav.className = 'cp-section';
        nav.setAttribute('aria-label', TITLES[lang]);
        var title = document.createElement('p');
        title.className = 'cp-title';
        title.textContent = TITLES[lang];
        var grid = document.createElement('div');
        grid.className = 'cp-grid';
        picks.forEach(function (row, i) {
            var a = document.createElement('a');
            a.className = 'cp-card';
            a.href = row[0] + (lang === 'ko' && row[0].indexOf('/portal/') !== 0 ? '' : '?lang=' + lang);
            a.setAttribute('data-destination-id', row[0].slice(1, -1));
            a.setAttribute('data-position', String(i + 1));
            var copy = document.createElement('span');
            var name = document.createElement('span');
            name.className = 'cp-name';
            name.textContent = row[1];
            var desc = document.createElement('span');
            desc.className = 'cp-desc';
            desc.textContent = row[2];
            copy.appendChild(name);
            copy.appendChild(desc);
            a.appendChild(copy);
            grid.appendChild(a);
        });
        nav.appendChild(title);
        nav.appendChild(grid);
        if (section) section.replaceWith(nav);
        else {
            var footer = document.querySelector('.game-footer') || document.querySelector('footer');
            if (footer && footer.parentNode) footer.parentNode.insertBefore(nav, footer);
            else (document.querySelector('main') || document.body).appendChild(nav);
        }
        section = nav;
        shownLang = lang;
        nav.addEventListener('click', function (e) {
            var card = e.target.closest('.cp-card');
            if (card) send('cross_promo_click', {
                event_category: 'engagement', source_app: appId, surface_type: 'cross_promo', surface_name: appId,
                destination_path: card.pathname, destination_id: card.getAttribute('data-destination-id'),
                destination_position: card.getAttribute('data-position'), content_language: lang
            });
        });
        if (!viewed && 'IntersectionObserver' in window) {
            var seen = new IntersectionObserver(function (entries) {
                if (viewed || !entries.some(function (x) { return x.isIntersecting; })) return;
                viewed = true;
                seen.disconnect();
                send('cross_promo_view', { event_category: 'engagement', source_app: appId, surface_type: 'cross_promo', surface_name: appId, item_count: picks.length, content_language: lang });
            }, { threshold: 0.05 });
            seen.observe(nav);
        }
    }

    function get(url) {
        return fetch(url).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    }
    function update() {
        var lang = currentLang();
        if (lang === shownLang) return;
        Promise.all([fields ? Promise.resolve(fields) : get('/portal/js/related/fields.json'), get('/portal/js/related/' + lang + '.json')])
            .then(function (data) {
                fields = data[0];
                if (lang === currentLang()) render(lang, data[1]);
            }).catch(function () {});
    }

    function start() {
        if (!document.getElementById('cp-style')) {
            var style = document.createElement('style');
            style.id = 'cp-style';
            style.textContent = '.cp-section{max-width:680px;margin:32px auto 0;padding:20px 16px}'
                + '.cp-title{margin:0 0 12px;font-size:16px;font-weight:700;text-align:left}'
                + '.cp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}'
                + '.cp-card{display:flex;align-items:center;min-height:64px;padding:12px 16px;border:1px solid rgba(128,128,128,.35);border-radius:16px;text-decoration:none;color:inherit}'
                + '.cp-card:hover{border-color:currentColor}.cp-card:focus-visible{outline:3px solid currentColor;outline-offset:2px}'
                + '.cp-name{display:block;font-size:15px;font-weight:700;line-height:1.35}.cp-desc{display:block;margin-top:2px;font-size:13px;line-height:1.45;opacity:.8}';
            document.head.appendChild(style);
        }
        update();
        if ('MutationObserver' in window) new MutationObserver(function () {
            window.__dopabrainCrossPromoLangSeen = true;
            update();
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
})();
