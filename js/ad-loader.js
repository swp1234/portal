// DopaBrain AdSense loader.
// Keeps normal ad loading immediate, but delays the Google script for the
// low-quality SG desktop direct/no-referrer blog segment that diluted RPM.
(function() {
    'use strict';

    var VERSION = '2026-12-20-interaction-gated-direct-desktop-shield';
    var SCAN_GUARD_DELAY_MS = 8000;
    var DIRECT_BLOG_DELAY_MS = 3000;
    var DIRECT_TOOLS_DELAY_MS = 3000;
    var DIRECT_DESKTOP_DELAY_MS = 6000;
    var DIRECT_MOBILE_DELAY_MS = 2500;
    var SPAM_REFERRER_HOSTS = [
        'aocr.org',
        'gipkd.com',
        'serpcraft.online',
        'scriblihelp.com',
        'whatif-youknew.com',
        'uplinke-seo-experts.za.com'
    ];
    var CLIENT_ID = 'ca-pub-3600813755953882';
    var ADSENSE_SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT_ID;
    var startedAt = Date.now();

    window.adsbygoogle = window.adsbygoogle || [];
    window.__dopabrainAdsenseLoadState = window.__dopabrainAdsenseLoadState || {
        version: VERSION,
        startedAt: startedAt,
        delayed: false,
        delayReason: '',
        requested: false,
        loaded: false,
        requestReason: '',
        requestedAfterMs: 0,
        loadedAfterMs: 0,
        error: ''
    };

    if (window.__dopabrainAdsenseLoaderStarted) return;
    window.__dopabrainAdsenseLoaderStarted = true;

    (function initOptionDTheme() {
        try {
            var pathname = (window.location && window.location.pathname) || '';
            if (pathname === '/' || pathname === '/index.html') return;

            var pref = '';
            try { pref = localStorage.getItem('dopabrain-theme-d-pref') || ''; } catch (e) {}
            var rootEl = document.documentElement;
            // <html data-domain="..."> picks a subject theme from css/domains.css. Those themes style both
            // modes themselves, so the shared layer stays on in dark mode instead of being removed.
            var domain = rootEl.getAttribute('data-domain') || '';
            var darkFirst = domain === 'fortune' || domain === 'rest';
            var mode = pref === 'dark' || (darkFirst && pref !== 'd') ? 'dark' : 'light';
            function applyMode() {
                rootEl.setAttribute('data-theme', mode);
                if (domain || mode === 'light') rootEl.setAttribute('data-dopabrain-theme', 'd');
                else rootEl.removeAttribute('data-dopabrain-theme');
            }
            if (domain || mode === 'light') applyMode();

            if (document.head && !document.getElementById('dopabrain-theme-d-css')) {
                var link = document.createElement('link');
                link.id = 'dopabrain-theme-d-css';
                link.rel = 'stylesheet';
                link.href = '/portal/css/theme-d.css?v=20261223c';
                document.head.appendChild(link);
            }
            if (domain && document.head && !document.getElementById('dopabrain-domains-css')) {
                var domainLink = document.createElement('link');
                domainLink.id = 'dopabrain-domains-css';
                domainLink.rel = 'stylesheet';
                domainLink.href = '/portal/css/domains.css?v=20261224';
                document.head.appendChild(domainLink);
            }

            if (document.head && !document.querySelector('link[href*="Noto+Sans+KR"]')) {
                var fontLink = document.createElement('link');
                fontLink.rel = 'stylesheet';
                fontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&display=swap';
                document.head.appendChild(fontLink);
            }

            document.addEventListener('DOMContentLoaded', function() {
                if (domain || mode === 'light') applyMode();
            });

            (function initLangLinkPreservation() {
                var VALID_LANGS = /^(ko|en|ja|zh|es|pt|de|fr|ru|hi|id|tr)$/;
                function getActiveLang() {
                    try {
                        var q = (new URLSearchParams(window.location.search || '').get('lang') || '').toLowerCase().slice(0, 2);
                        if (VALID_LANGS.test(q)) return q;
                    } catch (e) {}
                    return '';
                }
                function rewriteAnchor(a, lang) {
                    if (!a || !lang) return;
                    var raw = a.getAttribute('href');
                    if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:|blob:|data:)/i.test(raw)) return;
                    try {
                        var u = new URL(raw, window.location.href);
                        if (u.origin !== window.location.origin) return;
                        if (u.searchParams.has('lang')) return;
                        if (/^\/portal\/blog\/(ko|en|ja|zh|es|pt|de|fr|ru|hi|id|tr)\//i.test(u.pathname)) return;
                        if (/\.(png|jpg|jpeg|webp|svg|pdf|xml|json|css|js|ico|zip)$/i.test(u.pathname)) return;
                        // A link in a language menu keeps its own language. The visitor's one sent them straight back.
                        var own = (a.getAttribute('hreflang') || '').toLowerCase().slice(0, 2);
                        u.searchParams.set('lang', VALID_LANGS.test(own) ? own : lang);
                        a.setAttribute('href', u.pathname + u.search + u.hash);
                    } catch (e) {}
                }
                function sweepLinks() {
                    var lang = getActiveLang();
                    if (!lang) return;
                    var links = document.querySelectorAll('a[href]');
                    for (var i = 0; i < links.length; i++) rewriteAnchor(links[i], lang);
                }
                document.addEventListener('DOMContentLoaded', sweepLinks);
                window.setTimeout(sweepLinks, 300);
                document.addEventListener('click', function(e) {
                    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                    if (a) rewriteAnchor(a, getActiveLang());
                }, true);
            })();

            // Many apps apply their own saved theme during init. Only a tap on the theme button may
            // change the mode, so an app's dark theme is never mixed with the light palette.
            function themeNow() { return rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
            var themeTapAt = 0;
            function keepMode() {
                if (Date.now() - themeTapAt < 1000) return;
                if (!domain && mode === 'dark') return;
                if (themeNow() !== mode) rootEl.setAttribute('data-theme', mode);
            }
            if (typeof MutationObserver === 'function') {
                new MutationObserver(keepMode).observe(rootEl, { attributes: true, attributeFilter: ['data-theme'] });
            }

            document.addEventListener('click', function(e) {
                var toggle = e.target && e.target.closest ? e.target.closest('#theme-toggle, .theme-toggle, #themeToggle, #btn-theme, #theme-btn, #themeBtn') : null;
                if (!toggle) return;
                themeTapAt = Date.now();
                mode = mode === 'dark' ? 'light' : 'dark';
                window.setTimeout(function() {
                    // The app may still think it is in the other mode, so its first tap can be a no-op.
                    applyMode();
                    try { localStorage.setItem('dopabrain-theme-d-pref', mode === 'dark' ? 'dark' : 'd'); } catch (err) {}
                }, 0);
            }, true);
        } catch (e) {}
    })();

    function normalizeMarket(value) {
        value = String(value || '').toLowerCase().replace(/[^a-z]/g, '');
        if (value === 'sg' || value === 'singapore') return 'sg';
        return '';
    }

    function detectMarket() {
        try {
            var params = new URLSearchParams(window.location.search || '');
            var override = normalizeMarket(params.get('market') || params.get('country') || params.get('cc'));
            if (override) return override;
        } catch(e) {}

        try {
            if ((Intl.DateTimeFormat().resolvedOptions().timeZone || '') === 'Asia/Singapore') return 'sg';
        } catch(e) {}

        return '';
    }

    function getDeviceType() {
        if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return 'touch';
        if (window.matchMedia && window.matchMedia('(min-width: 900px)').matches) return 'desktop';
        return 'small_screen';
    }

    function hasAdsenseScript() {
        return !!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    }

    function isLocalOrPreviewHost() {
        var protocol = String((window.location && window.location.protocol) || '').toLowerCase();
        var host = String((window.location && window.location.hostname) || '').toLowerCase();
        if (protocol === 'file:') return true;
        if (!host) return true;
        return host === 'localhost' ||
            host === '127.0.0.1' ||
            host === '0.0.0.0' ||
            host === '::1' ||
            host === '[::1]' ||
            host.slice(-6) === '.local';
    }

    function isAutomatedBrowser() {
        try {
            if (navigator && navigator.webdriver === true) return true;
            var ua = String((navigator && navigator.userAgent) || '');
            if (/HeadlessChrome|PhantomJS|Playwright|Puppeteer|Selenium/i.test(ua)) return true;
        } catch(e) {}
        return false;
    }

    function isSpamReferrer() {
        if (!document.referrer) return false;
        try {
            var host = new URL(document.referrer).hostname.toLowerCase();
            for (var i = 0; i < SPAM_REFERRER_HOSTS.length; i++) {
                var bad = SPAM_REFERRER_HOSTS[i];
                if (host === bad || host.slice(-(bad.length + 1)) === '.' + bad) return true;
            }
        } catch(e) {}
        return false;
    }

    function isScanRisk() {
        var path = window.location.pathname;
        var isTargetSection = path.indexOf('/portal/blog/') === 0 || path.indexOf('/portal/tools/') === 0;
        return isTargetSection &&
            detectMarket() === 'sg' &&
            getDeviceType() === 'desktop' &&
            !document.referrer;
    }

    function isDirectBlogBounceRisk() {
        var path = window.location.pathname;
        return path.indexOf('/portal/blog/') === 0 && !document.referrer;
    }

    function isDirectToolsBounceRisk() {
        var path = window.location.pathname;
        return path.indexOf('/portal/tools/') === 0 && !document.referrer;
    }

    function isDirectAppBounceRisk() {
        return !document.referrer;
    }

    function requestAdsense(reason) {
        var state = window.__dopabrainAdsenseLoadState;
        if (state.requested || state.loaded) return;

        if (hasAdsenseScript()) {
            state.requested = true;
            state.loaded = true;
            state.requestReason = 'existing_script';
            state.requestedAfterMs = Math.max(0, Date.now() - startedAt);
            state.loadedAfterMs = state.requestedAfterMs;
            return;
        }

        state.requested = true;
        state.requestReason = reason || 'immediate';
        state.requestedAfterMs = Math.max(0, Date.now() - startedAt);

        var script = document.createElement('script');
        script.async = true;
        script.src = ADSENSE_SRC;
        script.crossOrigin = 'anonymous';
        script.onload = function() {
            state.loaded = true;
            state.loadedAfterMs = Math.max(0, Date.now() - startedAt);
        };
        script.onerror = function() {
            state.error = 'adsense_load_error';
        };
        document.head.appendChild(script);
    }

    function requestWhenVisible(reason) {
        if (!document.hidden) {
            requestAdsense(reason);
            return;
        }
        document.addEventListener('visibilitychange', function onVisible() {
            if (document.hidden) return;
            document.removeEventListener('visibilitychange', onVisible);
            requestAdsense(reason + '_after_visible');
        });
    }

    if (isLocalOrPreviewHost()) {
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = 'local_preview_host';
        return;
    }

    if (isAutomatedBrowser()) {
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = 'automated_browser_guard';
        return;
    }

    if (isSpamReferrer()) {
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = 'spam_referrer_guard';
        document.addEventListener('click', function() {
            requestAdsense('spam_ref_engagement_click');
        }, { once: true, passive: true });
        document.addEventListener('keydown', function() {
            requestAdsense('spam_ref_engagement_key');
        }, { once: true, passive: true });
        document.addEventListener('touchstart', function() {
            requestAdsense('spam_ref_engagement_touch');
        }, { once: true, passive: true });
        return;
    }

    function hasRealTouchHardware() {
        try {
            return (navigator && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 0) ||
                (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        } catch (e) {
            return false;
        }
    }

    function bindDirectInteractionGate(prefix, allowMouseMove) {
        ['scroll', 'click', 'keydown', 'touchstart', 'pointerdown'].forEach(function(evtName) {
            document.addEventListener(evtName, function() {
                requestAdsense(prefix + '_interaction_' + evtName);
            }, { once: true, passive: true });
        });

        if (allowMouseMove) {
            var firstMoveAt = 0;
            function onMouseMove() {
                var now = Date.now();
                if (!firstMoveAt) {
                    firstMoveAt = now;
                    return;
                }
                if (now - firstMoveAt >= 150) {
                    document.removeEventListener('mousemove', onMouseMove);
                    requestAdsense(prefix + '_interaction_mousemove');
                }
            }
            document.addEventListener('mousemove', onMouseMove, { passive: true });
        }
    }

    if (isScanRisk()) {
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = 'sg_desktop_direct_blog';
        bindDirectInteractionGate('sg_scan', false);
        return;
    }

    if (isDirectBlogBounceRisk()) {
        var isBlogDesktop = getDeviceType() === 'desktop';
        var blogDelayMs = isBlogDesktop ? DIRECT_DESKTOP_DELAY_MS : DIRECT_BLOG_DELAY_MS;
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = isBlogDesktop
            ? 'direct_blog_desktop_interaction_gate'
            : 'direct_blog_bounce_guard';

        bindDirectInteractionGate('direct_blog', isBlogDesktop);

        if (!isBlogDesktop && hasRealTouchHardware()) {
            window.setTimeout(function() {
                requestWhenVisible('direct_blog_visible_' + blogDelayMs);
            }, blogDelayMs);
        }
        return;
    }

    if (isDirectToolsBounceRisk()) {
        var isToolsDesktop = getDeviceType() === 'desktop';
        var toolsDelayMs = isToolsDesktop ? DIRECT_DESKTOP_DELAY_MS : DIRECT_TOOLS_DELAY_MS;
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = isToolsDesktop
            ? 'direct_tools_desktop_interaction_gate'
            : 'direct_tools_bounce_guard';

        bindDirectInteractionGate('direct_tools', isToolsDesktop);

        if (!isToolsDesktop && hasRealTouchHardware()) {
            window.setTimeout(function() {
                requestWhenVisible('direct_tools_visible_' + toolsDelayMs);
            }, toolsDelayMs);
        }
        return;
    }

    if (isDirectAppBounceRisk()) {
        var isDesktopDirect = getDeviceType() === 'desktop';
        var appDelayMs = isDesktopDirect ? DIRECT_DESKTOP_DELAY_MS : DIRECT_MOBILE_DELAY_MS;
        var prefix = isDesktopDirect ? 'direct_desktop' : 'direct_mobile';
        window.__dopabrainAdsenseLoadState.delayed = true;
        window.__dopabrainAdsenseLoadState.delayReason = isDesktopDirect
            ? 'direct_desktop_interaction_gate'
            : 'direct_mobile_bounce_guard';

        bindDirectInteractionGate(prefix, isDesktopDirect);

        if (!isDesktopDirect && hasRealTouchHardware()) {
            window.setTimeout(function() {
                requestWhenVisible(prefix + '_visible_' + appDelayMs);
            }, appDelayMs);
        }
        return;
    }

    requestAdsense('immediate');
})();
