const CACHE_NAME = 'dopabrain-portal-v80-lang-funnel-preservation';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './css/style.css',
    './css/portal-d.css',
    './css/theme-d.css',
    './img/d/logo.svg',
    './js/i18n.js',
    './js/nav-optimizations.js',
    './js/app.js',
    './js/app-data.js',
    './js/personalize.js',
    './js/cross-promo.js',
    './manifest.json',
    './icon-192.svg',
    './icon-512.svg'
];

// Install
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

// Activate
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch - Network first, fallback to cache (only cache ok basic same-origin GET responses)
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') {
        return;
    }

    const requestUrl = new URL(event.request.url);
    const isSameOrigin = requestUrl.origin === self.location.origin;
    const isLocaleJson = requestUrl.pathname.includes('/js/locales/') && requestUrl.pathname.endsWith('.json');
    const isHtmlNavigation = event.request.mode === 'navigate' || requestUrl.pathname.endsWith('.html');

    if (!isSameOrigin) {
        return;
    }

    if (isLocaleJson || isHtmlNavigation) {
        event.respondWith(
            fetch(event.request).catch(() => caches.match(event.request))
        );
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then(response => {
                if (response && response.ok && response.type === 'basic') {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, clone);
                    });
                }
                return response;
            })
            .catch(() => caches.match(event.request))
    );
});
