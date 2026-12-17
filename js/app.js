// DopaBrain Portal - Enhanced Application Logic with Pagination & Infinite Scroll
(function () {
    'use strict';

    const LINK_LANGS = {
        ko: true, en: true, ja: true, es: true, pt: true, zh: true,
        id: true, tr: true, de: true, fr: true, hi: true, ru: true
    };

    function getActiveLinkLang() {
        try {
            if (typeof i18n !== 'undefined' && i18n && typeof i18n.getCurrentLanguage === 'function') {
                const lang = i18n.getCurrentLanguage();
                if (LINK_LANGS[lang]) return lang;
            }
        } catch (e) {}
        return 'ko';
    }

    function localizeHref(href, lang = getActiveLinkLang()) {
        if (!href || !LINK_LANGS[lang]) return href;
        if (/^(#|mailto:|tel:|javascript:)/i.test(href)) return href;
        try {
            const isAbsolute = /^[a-z][a-z0-9+.-]*:\/\//i.test(href);
            const url = new URL(href, window.location.origin);
            if (url.hostname && url.hostname !== window.location.hostname && url.hostname !== 'dopabrain.com') return href;
            if (url.pathname.indexOf('/portal/blog/') === 0) return href;
            url.searchParams.set('lang', lang);
            return isAbsolute ? url.href : url.pathname + url.search + url.hash;
        } catch (e) {
            return href;
        }
    }

    function localizeLinkElement(link, lang = getActiveLinkLang()) {
        if (!link || !link.getAttribute('href')) return;
        if (!link.dataset.baseHref) link.dataset.baseHref = link.getAttribute('href');
        link.setAttribute('href', localizeHref(link.dataset.baseHref, lang));
    }

    function updateLocalizedLinks() {
        const lang = getActiveLinkLang();
        document.querySelectorAll('.brand-story a[data-cta-surface], .hero-winner-card, #whats-new-section a, .hub-card, #featured-grid .featured-card, #app-grid .app-card, #personalized-section .p-card').forEach(link => {
            localizeLinkElement(link, lang);
        });
    }

    // Initialize i18n with error handling, then start app
    (async function initI18n() {
        try {
            await i18n.loadTranslations(i18n.getCurrentLanguage());
            i18n.updateUI();
            if (typeof i18n.syncSeoState === 'function') {
                i18n.syncSeoState(i18n.getCurrentLanguage(), false);
            }
        } catch (e) {
            console.warn('i18n load failed:', e.message);
        }

        const langToggle = document.getElementById('lang-toggle');
        const langMenu = document.getElementById('lang-menu');
        const langOptions = document.querySelectorAll('.lang-option');
        const langOptionActive = document.querySelector(`[data-lang="${i18n.getCurrentLanguage()}"]`);
        if (langOptionActive) langOptionActive.classList.add('active');

        if (langToggle && langMenu) {
            langToggle.addEventListener('click', () => langMenu.classList.toggle('hidden'));
        }

        document.addEventListener('click', (e) => {
            if (langMenu && !e.target.closest('.language-selector')) langMenu.classList.add('hidden');
        });

        langOptions.forEach(opt => {
            opt.addEventListener('click', async () => {
                const lang = opt.getAttribute('data-lang');
                if (lang) {
                    try {
                        await i18n.setLanguage(lang);
                    } catch (e) {
                        console.warn('Language change failed:', e.message);
                    }
                    langOptions.forEach(o => o.classList.remove('active'));
                    opt.classList.add('active');
                    if (langMenu) langMenu.classList.add('hidden');
                    // Re-render everything with new language
                    try {
                        renderPersonalized();
                        filterApps();
                        if (typeof renderBlog === 'function') renderBlog();
                        if (typeof window.updatePortalWinnerCards === 'function') window.updatePortalWinnerCards();
                if (typeof window.renderPortalWhatsNew === 'function') window.renderPortalWhatsNew();
                        if (window.CountryContent && typeof window.CountryContent.renderRail === 'function') {
                            window.CountryContent.renderRail('#country-content-rail', { surface: 'portal_home' });
                        }
                        updateLocalizedLinks();
                    } catch (e) {
                        console.warn('Re-render after language change failed:', e.message);
                    }
                }
            });
        });

        // Initialize Theme Toggle
        initTheme();

        // Start app AFTER translations are loaded (prevents raw i18n keys)
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }
    })();

    // Theme Toggle Function
    function initTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        const html = document.documentElement;

        // Load theme preference from localStorage
        const savedTheme = localStorage.getItem('app-theme') || 'light';
        html.setAttribute('data-theme', savedTheme);
        updateThemeButton(savedTheme);

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = html.getAttribute('data-theme') || 'dark';
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

                html.setAttribute('data-theme', newTheme);
                localStorage.setItem('app-theme', newTheme);
                updateThemeButton(newTheme);
            });
        }
    }

    function updateThemeButton(theme) {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
            themeToggle.title = theme === 'dark' ? (window.i18n?.t('theme.lightMode') || 'Switch to light mode') : (window.i18n?.t('theme.darkMode') || 'Switch to dark mode');
        }
    }

    // DOM Elements
    const appGrid = document.getElementById('app-grid');
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');
    const emptyState = document.getElementById('empty-state');
    const resetSearch = document.getElementById('reset-search');
    const catButtons = document.querySelectorAll('.cat-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');

    let currentCategory = 'all';
    let searchQuery = '';
    let currentSort = 'popularity';
    let itemsPerPage = 16;
    let currentPage = 1;
    let filteredAppsCache = [];
    let totalFilteredApps = 0;
    const FEATURED_IDS = ['stress-check', 'hsp-test', 'future-self', 'animal-personality', 'color-blindness', 'detox-timer'];

    // Initialize
    function init() {
        renderPersonalized();
        filterApps();
        bindEvents();
        animateOnScroll();
        initHeroInteraction();
        initCardTilt();
        initParallax();
        initInfiniteScroll();

        // Hide loader when app is ready
        const appLoader = document.getElementById('app-loader');
        if (appLoader) {
            appLoader.style.opacity = '0';
            appLoader.style.visibility = 'hidden';
            appLoader.style.transition = 'opacity 0.4s ease-out, visibility 0.4s ease-out';
        }
    }

    // ─── Personalized Section ─────────────────────────────────
    function renderPersonalized() {
        if (typeof Personalize === 'undefined') return;

        const section = document.getElementById('personalized-section');
        const greetingEl = document.getElementById('personalized-greeting');
        const recentBlock = document.getElementById('recent-block');
        const recentLabel = document.getElementById('recent-label');
        const recentApps = document.getElementById('recent-apps');
        const recommendBlock = document.getElementById('recommend-block');
        const recommendLabel = document.getElementById('recommend-label');
        const recommendApps = document.getElementById('recommend-apps');

        if (!section) return;

        const lang = i18n.getCurrentLanguage();
        const hasHistory = Personalize.hasData();

        // Always show recommendation (time-based works for everyone)
        const recommended = Personalize.getRecommended(APP_DATA, 6);

        if (!hasHistory && recommended.length === 0) {
            section.classList.add('hidden');
            return;
        }

        section.classList.remove('hidden');

        // Greeting
        if (hasHistory) {
            greetingEl.textContent = Personalize.getTimeGreeting(lang);
            greetingEl.style.display = '';
        } else {
            greetingEl.style.display = 'none';
        }

        // Recent apps (only for returning users)
        if (hasHistory) {
            const recent = Personalize.getRecentApps(APP_DATA, 6);
            if (recent.length > 0) {
                recentBlock.style.display = '';
                recentLabel.textContent = Personalize.getSectionLabel('recent', lang);
                recentApps.innerHTML = recent.map(app => createMiniCard(app, lang)).join('');
            } else {
                recentBlock.style.display = 'none';
            }
        } else {
            recentBlock.style.display = 'none';
        }

        // Recommended apps (time + behavior based)
        if (recommended.length > 0) {
            recommendBlock.style.display = '';
            recommendLabel.textContent = hasHistory
                ? Personalize.getSectionLabel('forYou', lang)
                : Personalize.getSectionLabel('recommended', lang);
            recommendApps.innerHTML = recommended.map(app => createMiniCard(app, lang, true)).join('');
        } else {
            recommendBlock.style.display = 'none';
        }

    }

    // Click tracking on personalized cards (single listener, delegated)
    document.getElementById('personalized-section')?.addEventListener('click', function(e) {
        const card = e.target.closest('.p-card');
        if (card && card.dataset.id && typeof Personalize !== 'undefined') {
            const app = APP_DATA.find(a => a.id === card.dataset.id);
            if (app) {
                Personalize.trackClick(card.dataset.id, app.category);

                if (typeof gtag === 'function') {
                    const block = card.closest('#recent-apps') ? 'recent' : 'recommended';
                    gtag('event', 'hub_personalized_click', {
                        event_category: 'engagement',
                        event_label: card.dataset.id,
                        source_app: 'portal',
                        surface_type: 'personalized_hub',
                        surface_name: block,
                        destination_path: card.getAttribute('href') || ''
                    });
                }
            }
        }
    });

    function createMiniCard(app, lang, isRecommend) {
        const name = typeof getAppName === 'function' ? getAppName(app, lang) : app.name;
        const timeCtx = Personalize.getTimeContext();
        const isBoosted = isRecommend && timeCtx.boostIds.indexOf(app.id) >= 0;

        return `<a href="${localizeHref(app.url, lang)}" class="p-card" data-id="${app.id}"
                   style="--p-color:${app.color}"
                   ${isBoosted ? 'data-time-boost' : ''}>
            <div class="p-card-icon">${app.icon}</div>
            <div class="p-card-name">${name}</div>
        </a>`;
    }

    // ─── Render App Cards with Pagination ─────────────────────────
    function renderApps(apps) {
        totalFilteredApps = apps.length;
        filteredAppsCache = apps;
        currentPage = 1;

        if (apps.length === 0) {
            appGrid.classList.add('hidden');
            document.getElementById('featured-section').classList.add('hidden');
            emptyState.classList.remove('hidden');
            updateLoadMoreButton();
            return;
        }

        appGrid.classList.remove('hidden');
        emptyState.classList.add('hidden');

        // Featured: prioritize monetizable winners over legacy game promos
        const featured = apps.filter(app => FEATURED_IDS.includes(app.id));
        const showFeaturedSection = currentCategory === 'all' && featured.length > 0 && !searchQuery.trim();

        // Only exclude featured from regular grid when featured section is visible
        const regular = showFeaturedSection
            ? apps.filter(app => !FEATURED_IDS.includes(app.id))
            : apps;

        // Show featured only if we have them and category is 'all'
        const featuredSection = document.getElementById('featured-section');
        if (showFeaturedSection) {
            featuredSection.classList.remove('hidden');
            const featuredGrid = document.getElementById('featured-grid');
            featuredGrid.innerHTML = featured.map((app, index) => createFeaturedCard(app, index)).join('');

            requestAnimationFrame(() => {
                const cards = featuredGrid.querySelectorAll('.featured-card');
                cards.forEach((card, i) => {
                    card.style.animationDelay = `${i * 0.03}s`;
                    card.classList.add('fade-in');
                });
            });
        } else {
            featuredSection.classList.add('hidden');
        }

        // Organize apps by category for section rendering
        const showCategorySections = currentCategory === 'all' && !searchQuery.trim() && currentSort !== 'popularity' && currentSort !== 'latest';
        if (showCategorySections) {
            // Paginated category sections
            const paginatedApps = regular.slice(0, itemsPerPage * currentPage);
            appGrid.innerHTML = renderCategorySections(paginatedApps);
        } else {
            // Simple paginated grid for filtered/searched results
            const paginatedApps = regular.slice(0, itemsPerPage * currentPage);
            appGrid.innerHTML = paginatedApps.map((app, index) => createAppCard(app, index)).join('');
        }

        // Animate cards with stagger
        requestAnimationFrame(() => {
            const cards = appGrid.querySelectorAll('.app-card');
            cards.forEach((card, i) => {
                card.style.animationDelay = `${i * 0.02}s`;
                card.classList.add('fade-in');
            });
        });

        updateLoadMoreButton();
        updateLocalizedLinks();
    }

    // Create category sections with headers
    function renderCategorySections(apps) {
        const categoryInfo = {
            'game': { icon: '🎮', label: i18n.t('filter.game'), color: '#667eea', order: 0 },
            'brain': { icon: '🧠', label: i18n.t('filter.brain'), color: '#8b5cf6', order: 1 },
            'test': { icon: '🔮', label: i18n.t('filter.test'), color: '#f093fb', order: 2 },
            'fortune': { icon: '✨', label: i18n.t('filter.fortune'), color: '#f39c12', order: 3 },
            'tool': { icon: '🧮', label: i18n.t('filter.tool'), color: '#4facfe', order: 4 },
            'wellness': { icon: '🧘', label: i18n.t('filter.wellness'), color: '#43e97b', order: 5 },
            'dev': { icon: '💻', label: i18n.t('filter.dev'), color: '#27ae60', order: 6 }
        };

        const grouped = {};
        apps.forEach(app => {
            const cat = app.category || 'tool';
            if (!grouped[cat]) grouped[cat] = [];
            grouped[cat].push(app);
        });

        // Sort categories by order
        const sortedCategories = Object.keys(grouped)
            .sort((a, b) => (categoryInfo[a]?.order || 999) - (categoryInfo[b]?.order || 999));

        let html = '';
        sortedCategories.forEach(category => {
            const categoryApps = grouped[category];
            const info = categoryInfo[category] || { icon: '📦', label: category, color: '#8b5cf6' };

            html += `<div class="category-section" style="--section-color: ${info.color}; grid-column: 1 / -1;">
                    <div class="section-header">
                        <span class="section-icon">${info.icon}</span>
                        <h2 class="section-title">${info.label}</h2>
                        <span class="section-divider"></span>
                    </div>
                    <div class="app-grid" style="grid-column: 1 / -1;">
                        ${categoryApps.map((app, idx) => createAppCard(app, idx)).join('')}
                    </div>
                </div>`;
        });

        return html;
    }

    const APP_ART_MAP = {
        'stress-check': '/portal/img/art/stress-check.jpg',
        'stress-response': '/portal/img/art/stress-check.jpg',
        'stress-type': '/portal/img/art/stress-check.jpg',
        'burnout-test': '/portal/img/art/stress-check.jpg',
        'anxiety-type': '/portal/img/art/stress-check.jpg',
        'hsp-test': '/portal/img/art/hsp-test.jpg',
        'sensory': '/portal/img/art/hsp-test.jpg',
        'white-noise': '/portal/img/art/focus-sleep.jpg',
        'detox-timer': '/portal/img/art/focus-sleep.jpg',
        'sleep': '/portal/img/art/focus-sleep.jpg',
        'dream-fortune': '/portal/img/art/focus-sleep.jpg',
        'puzzle-2048': '/portal/img/art/coach-2048.jpg',
        'block-puzzle': '/portal/img/art/coach-2048.jpg',
        'brick-breaker': '/portal/img/art/coach-2048.jpg',
        'emoji-merge': '/portal/img/art/coach-2048.jpg',
        'brain-type': '/portal/img/art/brain-type.jpg',
        'dopamine-type': '/portal/img/art/brain-type.jpg',
        'ai-personality': '/portal/img/art/brain-type.jpg',
        'iq-test': '/portal/img/art/iq-logic.jpg',
        'dev-quiz': '/portal/img/art/iq-logic.jpg',
        'animal-personality': '/portal/img/art/personality-test.jpg',
        'attachment-style': '/portal/img/art/personality-test.jpg',
        'love-language': '/portal/img/art/personality-test.jpg',
        'color-personality': '/portal/img/art/personality-test.jpg',
        'blood-type': '/portal/img/art/personality-test.jpg',
        'future-self': '/portal/img/art/brand-hero.jpg',
        'aura-reading': '/portal/img/art/personality-test.jpg',
        'aura-score': '/portal/img/art/personality-test.jpg',
        'daily-tarot': '/portal/img/art/focus-sleep.jpg'
    };

    function getAppArt(app) {
        if (APP_ART_MAP[app.id]) return APP_ART_MAP[app.id];
        switch (app.category) {
            case 'game': return '/portal/img/art/coach-2048.jpg';
            case 'brain': return '/portal/img/art/brain-type.jpg';
            case 'test':
            case 'quiz': return '/portal/img/art/personality-test.jpg';
            case 'fortune': return '/portal/img/art/focus-sleep.jpg';
            case 'tool': return '/portal/img/art/money-life.jpg';
            case 'dev': return '/portal/img/art/iq-logic.jpg';
            case 'wellness':
            case 'life': return '/portal/img/art/wellness-labs.jpg';
            default: return '/portal/img/art/brand-hero.jpg';
        }
    }

    // Create featured card HTML (larger, more prominent)
    function createFeaturedCard(app, index) {
        const lang = i18n.getCurrentLanguage();
        const name = typeof getAppName === 'function' ? getAppName(app, lang) : app.name;
        const desc = typeof getAppDesc === 'function' ? getAppDesc(app, lang) : app.shortDesc;

        // User count (for social proof)
        const userCounts = { 'stress-check': '50K+', 'hsp-test': '38K+', 'animal-personality': '32K+', 'brain-type': '28K+' };
        const users = userCounts[app.id] || '10K+';

        // Featured badge with popularity
        let badgeHtml = '';
        if (app.popularity >= 8) {
            badgeHtml = `<span class="featured-badge">${i18n.t('badge.hot') || '🔥 Hot'}</span>`;
        } else if (app.isPopular) {
            badgeHtml = `<span class="featured-badge">${i18n.t('badge.popular') || '⭐ Popular'}</span>`;
        }

        const artUrl = getAppArt(app);
        return `
            <a href="${localizeHref(app.url, lang)}" class="featured-card fade-in" data-id="${app.id}"
               style="--card-color: ${app.color}"
               aria-label="${name} - ${desc}">
                <div class="featured-art-wrap">
                    <img src="${artUrl}" alt="" loading="lazy" decoding="async" width="480" height="270">
                </div>
                <div class="featured-card-info">
                    ${badgeHtml}
                    <h3 class="featured-card-title">${name}</h3>
                    <p class="featured-card-desc">${desc}</p>
                    <div class="featured-card-meta">
                        <span class="featured-users">👥 ${users}</span>
                        <span class="featured-arrow">→</span>
                    </div>
                </div>
            </a>
        `;
    }

    // Create single app card HTML
    function createAppCard(app, index) {
        const lang = i18n.getCurrentLanguage();
        const name = typeof getAppName === 'function' ? getAppName(app, lang) : app.name;
        const desc = typeof getAppDesc === 'function' ? getAppDesc(app, lang) : app.shortDesc;
        const badges = [];

        // Add game badge if it's a game
        if (app.category === 'game') badges.push('<span class="badge badge-game">🎮</span>');

        // Add NEW badge for new apps
        if (app.isNew) badges.push('<span class="badge badge-new">✨ NEW</span>');

        if (currentSort === 'popularity' && typeof index === 'number') {


            const rank = index + 1;


            const rankIcon = rank === 1 ? '🥇 #1' : rank === 2 ? '🥈 #2' : rank === 3 ? '🥉 #3' : `#${rank}`;


            badges.unshift(`<span class="badge badge-rank" style="background:rgba(255,215,0,0.18);color:#ffd700;font-weight:700">${rankIcon}</span>`);


        } else if (currentSort === 'latest' && app.isNew) {


            badges.unshift('<span class="badge badge-new" style="background:rgba(0,229,255,0.18);color:#00e5ff;font-weight:700">✨ NEW</span>');


        } else if (app.popularity >= 8) {
            badges.push(`<span class="badge badge-hot">🔥 ${i18n.t('badge.trending') || 'Hot'}</span>`);
        } else if (app.isPopular) {
            badges.push(`<span class="badge badge-popular">${i18n.t('badge.popular') || 'Popular'}</span>`);
        }

        // User count (fake, for social proof)
        const userCounts = {
            'quiz-app': '8.2K', 'hsp-test': '12K', 'dream-fortune': '9.5K',
            'valentine': '7.8K', 'lottery': '6.3K', 'mbti-tips': '5.2K',
            'shopping-calc': '4.1K', 'stack-tower': '11K', 'sky-runner': '10K',
            'zigzag-runner': '9.2K', 'emoji-merge': '8.8K', 'kpop-position': '14K',
            'love-frequency': '6.7K', 'past-life': '8.1K', 'tax-refund-preview': '3.2K',
            'unit-converter': '2.1K', 'detox-timer': '1.8K', 'affirmation': '2.5K',
            'white-noise': '3.6K', 'dev-quiz': '4.2K', 'dday-counter': '1.5K'
        };
        const users = userCounts[app.id] || '1K+';
        const artUrl = getAppArt(app);

        return `
            <a href="${localizeHref(app.url, lang)}" class="app-card fade-in" data-id="${app.id}" data-category="${app.category}"
               style="--card-color: ${app.color}"
               aria-label="${name} - ${desc}">
                <div class="card-glow"></div>
                <div class="card-art-wrap">
                    <img src="${artUrl}" alt="" loading="lazy" decoding="async" width="480" height="270">
                    <div class="card-badges">${badges.join('')}</div>
                </div>
                <div class="card-content">
                    <div class="card-info">
                        <h3 class="card-title">${name}</h3>
                        <p class="card-desc">${desc}</p>
                        <div style="font-size: 11px; color: var(--text-dim); margin-top: auto; padding-top: 8px;">👥 ${users}</div>
                    </div>
                    <div class="card-arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </div>
                </div>
                <div class="card-color-bar" style="background: linear-gradient(90deg, ${app.color}, ${app.color}88);"></div>
            </a>
        `;
    }

    // Sort apps by specified criteria
    function sortApps(apps) {
        let sorted = [...apps];

        switch (currentSort) {
            case 'popularity':
                // Sort by popularity (higher first), then by isNew
                sorted.sort((a, b) => {
                    const popDiff = (b.popularity || 0) - (a.popularity || 0);
                    if (popDiff !== 0) return popDiff;
                    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
                });
                break;
            case 'latest':
                // Sort by isNew first, then by popularity
                sorted.sort((a, b) => {
                    if (a.isNew !== b.isNew) return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
                    return (b.popularity || 0) - (a.popularity || 0);
                });
                break;
            case 'name':
                // Sort alphabetically by name
                const lang = i18n.getCurrentLanguage();
                sorted.sort((a, b) => {
                    const nameA = typeof getAppName === 'function' ? getAppName(a, lang) : a.name;
                    const nameB = typeof getAppName === 'function' ? getAppName(b, lang) : b.name;
                    return nameA.localeCompare(nameB, 'ko');
                });
                break;
        }

        return sorted;
    }

    // Filter apps by category and search
    function filterApps() {
        let filtered = APP_DATA;

        // Category filter
        if (currentCategory !== 'all') {
            filtered = filtered.filter(app => app.category === currentCategory);
        }

        // Search filter (searches both Korean and localized text)
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            const lang = i18n.getCurrentLanguage();
            filtered = filtered.filter(app => {
                const name = typeof getAppName === 'function' ? getAppName(app, lang) : app.name;
                const desc = typeof getAppDesc === 'function' ? getAppDesc(app, lang) : app.shortDesc;
                return app.name.toLowerCase().includes(query) ||
                    app.shortDesc.toLowerCase().includes(query) ||
                    app.description.toLowerCase().includes(query) ||
                    app.tags.some(tag => tag.toLowerCase().includes(query)) ||
                    name.toLowerCase().includes(query) ||
                    desc.toLowerCase().includes(query);
            });

            // Hide personalized section during search
            const pSection = document.getElementById('personalized-section');
            if (pSection) pSection.classList.add('hidden');

            // Update search result count
            updateSearchResultCount(filtered.length);
        } else {
            // Show personalized section when not searching
            renderPersonalized();
        }

        // Apply sorting
        filtered = sortApps(filtered);

        // Apply personalized scoring for "all" category with no search (after sort)
        if (currentCategory === 'all' && !searchQuery.trim() && typeof Personalize !== 'undefined' && currentSort === 'popularity') {
            const scored = Personalize.scoreApps(filtered);
            if (scored) filtered = scored;
        }

        renderApps(filtered);
    }

    // Update search result count
    function updateSearchResultCount(count) {
        let resultInfo = document.getElementById('search-result-count');
        if (!resultInfo) {
            resultInfo = document.createElement('div');
            resultInfo.id = 'search-result-count';
            resultInfo.className = 'search-result-count';
            const searchArea = document.querySelector('.search-area');
            if (searchArea) searchArea.appendChild(resultInfo);
        }
        if (searchQuery) {
            resultInfo.textContent = (i18n.t('search.results') || `Results: ${count}`).replace('{count}', count);
            resultInfo.style.display = 'block';
        } else {
            resultInfo.style.display = 'none';
        }
    }

    // Load more / Infinite scroll
    function updateLoadMoreButton() {
        let loadMoreBtn = document.getElementById('load-more-btn');
        const hasMore = itemsPerPage * currentPage < totalFilteredApps;

        if (hasMore) {
            if (!loadMoreBtn) {
                loadMoreBtn = document.createElement('button');
                loadMoreBtn.id = 'load-more-btn';
                loadMoreBtn.className = 'load-more-btn';
                loadMoreBtn.innerHTML = `<span>${i18n.t('search.loadMore') || 'Load More ↓'}</span>`;
                appGrid.parentNode.insertBefore(loadMoreBtn, appGrid.nextSibling);

                loadMoreBtn.addEventListener('click', () => {
                    currentPage = Math.ceil(totalFilteredApps / itemsPerPage);
                    // Re-render with new page
                    const showCategorySections = currentCategory === 'all' && !searchQuery.trim() && currentSort !== 'popularity' && currentSort !== 'latest';
                    const loadMoreApps = (currentCategory === 'all' && !searchQuery.trim())
                        ? filteredAppsCache.filter(app => !FEATURED_IDS.includes(app.id))
                        : filteredAppsCache;

                    if (showCategorySections) {
                        const paginatedApps = loadMoreApps.slice(0, itemsPerPage * currentPage);
                        appGrid.innerHTML = renderCategorySections(paginatedApps);
                    } else {
                        const paginatedApps = loadMoreApps.slice(0, itemsPerPage * currentPage);
                        appGrid.innerHTML = paginatedApps.map((app, index) => createAppCard(app, index)).join('');
                    }

                    // Animate new cards
                    requestAnimationFrame(() => {
                        const cards = appGrid.querySelectorAll('.app-card');
                        const startIdx = Math.max(0, itemsPerPage * (currentPage - 1));
                        for (let i = startIdx; i < cards.length; i++) {
                            const card = cards[i];
                            card.style.animationDelay = `${(i - startIdx) * 0.02}s`;
                            card.classList.add('fade-in');
                        }
                    });

                    updateLoadMoreButton();
                    // Re-init card interactions
                    initCardTilt();
                });
            }
            loadMoreBtn.style.display = 'block';
        } else {
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        }
    }

    // Infinite scroll listener
    function initInfiniteScroll() {
        const options = {
            root: null,
            rootMargin: '200px',
            threshold: 0.1
        };

        let lastObserved = null;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && lastObserved !== entry.target) {
                    lastObserved = entry.target;
                    const hasMore = itemsPerPage * currentPage < totalFilteredApps;
                    if (hasMore) {
                        // Auto-load next page when scrolling near bottom
                        const loadMoreBtn = document.getElementById('load-more-btn');
                        if (loadMoreBtn) loadMoreBtn.click();
                    }
                }
            });
        }, options);

        // Observe footer for infinite scroll
        const footer = document.querySelector('.portal-footer');
        if (footer) observer.observe(footer);
    }

    // Category scrolling
    const categoryFilter = document.getElementById('category-filter');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');

    function updateCategoryScrollButtons() {
        if (!categoryFilter) return;
        const scrollLeft = categoryFilter.scrollLeft;
        const scrollWidth = categoryFilter.scrollWidth;
        const clientWidth = categoryFilter.clientWidth;

        // Show/hide scroll buttons based on scroll position
        if (scrollLeft > 0) {
            scrollLeftBtn?.classList.remove('hidden');
        } else {
            scrollLeftBtn?.classList.add('hidden');
        }

        if (scrollLeft < scrollWidth - clientWidth - 5) {
            scrollRightBtn?.classList.remove('hidden');
        } else {
            scrollRightBtn?.classList.add('hidden');
        }
    }

    if (scrollLeftBtn) {
        scrollLeftBtn.addEventListener('click', () => {
            if (categoryFilter) {
                categoryFilter.scrollLeft -= 120;
                updateCategoryScrollButtons();
            }
        });
    }

    if (scrollRightBtn) {
        scrollRightBtn.addEventListener('click', () => {
            if (categoryFilter) {
                categoryFilter.scrollLeft += 120;
                updateCategoryScrollButtons();
            }
        });
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('scroll', updateCategoryScrollButtons);
        // Initial check after layout
        setTimeout(updateCategoryScrollButtons, 100);
    }

    // Bind events
    function bindEvents() {
        // Sort buttons
        sortButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                sortButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentSort = btn.dataset.sort;

                // Ripple effect
                createRipple(btn, e);

                filterApps();
            });
        });

        // Category buttons
        catButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                catButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.category;

                // Ripple effect
                createRipple(btn, e);

                // Scroll to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });

                filterApps();
            });
        });

        // Search input
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            searchClear.classList.toggle('hidden', !searchQuery);
            filterApps();
        });

        // Search clear
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            searchClear.classList.add('hidden');
            filterApps();
            searchInput.focus();
        });

        // Reset search
        resetSearch.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            currentCategory = 'all';
            searchClear.classList.add('hidden');
            catButtons.forEach(b => b.classList.remove('active'));
            catButtons[0].classList.add('active');
            filterApps();
        });

        // Keyboard shortcut: / to focus search
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && document.activeElement !== searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
            if (e.key === 'Escape' && document.activeElement === searchInput) {
                searchInput.blur();
            }
        });

        // Card click tracking (featured)
        document.getElementById('featured-section')?.addEventListener('click', (e) => {
            const card = e.target.closest('.featured-card');
            if (card && card.dataset.id && typeof Personalize !== 'undefined') {
                const app = APP_DATA.find(a => a.id === card.dataset.id);
                if (app) Personalize.trackClick(card.dataset.id, app.category);
            }
        });

        // Card click tracking (main grid)
        appGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.app-card');
            if (card && card.dataset.id && typeof Personalize !== 'undefined') {
                const app = APP_DATA.find(a => a.id === card.dataset.id);
                if (app) Personalize.trackClick(card.dataset.id, app.category);
            }
        });
    }

    // Ripple effect on buttons
    function createRipple(element, event) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${(event?.clientX || rect.left + rect.width / 2) - rect.left - size / 2}px`;
        ripple.style.top = `${(event?.clientY || rect.top + rect.height / 2) - rect.top - size / 2}px`;
        element.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    // Animate elements on scroll
    function animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        // Add scroll-reveal classes to various elements
        document.querySelectorAll('.stats-section, .portal-footer, .blog-section, .featured-section').forEach(el => {
            el.classList.add('scroll-reveal');
            observer.observe(el);
        });

        // Add staggered reveal to section headers
        document.querySelectorAll('.section-header').forEach((el, idx) => {
            el.classList.add('scroll-reveal-left');
            el.style.setProperty('--reveal-delay', `${idx * 0.1}s`);
            observer.observe(el);
        });
    }

    // Hero section - Mouse follow glow effect
    function initHeroInteraction() {
        const heroContainer = document.querySelector('.hero-container');
        if (!heroContainer) return;

        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 768) return; // Disable on mobile

            const rect = heroContainer.getBoundingClientRect();
            const isNearHero = e.clientY < rect.bottom + 100;

            if (isNearHero) {
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const bgElement = heroContainer.querySelector('::before');
                if (bgElement) {
                    heroContainer.style.setProperty('--mouse-x', `${x}px`);
                    heroContainer.style.setProperty('--mouse-y', `${y}px`);
                }
            }
        });
    }

    // Card tilt effect on hover
    function initCardTilt() {
        document.querySelectorAll('.app-card, .featured-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 600) return; // Disable on mobile

                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                card.style.setProperty('--rotate-x', `${rotateX}deg`);
                card.style.setProperty('--rotate-y', `${rotateY}deg`);
            });

            card.addEventListener('mouseleave', () => {
                card.style.setProperty('--rotate-x', '0deg');
                card.style.setProperty('--rotate-y', '0deg');
            });
        });
    }

    // Parallax effect on scroll
    function initParallax() {
        const scrollElements = document.querySelectorAll('[data-parallax]');
        if (scrollElements.length === 0) return;

        window.addEventListener('scroll', () => {
            scrollElements.forEach(el => {
                const speed = el.dataset.parallax || 0.5;
                const yPos = window.scrollY * speed;
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Service Worker Registration
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // SW registration failed, but app still works
        });
    }

    // Start is now called from initI18n() after translations load
})();
