// DopaBrain Shared Blog & Tool Monetization Telemetry and Sticky CTA Controller
// Strict exact-once 50%-visible exposure tracking; zero private data leakage.
(function() {
    'use strict';

    if (window.__dopabrainBlogMonetizationInit) return;
    window.__dopabrainBlogMonetizationInit = true;

    var DISMISS_KEY = 'db_bm_sticky_dismissed';
    var SCROLL_REVEAL_PX = 260;

    var SUPPORTED_LOCS = { ko: 1, en: 1, zh: 1, hi: 1, ru: 1, ja: 1, es: 1, pt: 1, id: 1, tr: 1, de: 1, fr: 1 };
    var langMutated = false;

    function getLocale() {
        var pathMatch = /^\/portal\/blog\/([a-z]{2})\//i.exec(window.location.pathname || '');
        if (pathMatch && SUPPORTED_LOCS[pathMatch[1].toLowerCase()]) return pathMatch[1].toLowerCase();
        var htmlLang = (document.documentElement.getAttribute('lang') || '').trim().toLowerCase().slice(0, 2);
        if (!langMutated) {
            try {
                var qLang = new URLSearchParams(window.location.search || '').get('lang');
                if (qLang) {
                    var normQ = qLang.trim().toLowerCase().slice(0, 2);
                    if (SUPPORTED_LOCS[normQ] && (!htmlLang || htmlLang === 'en')) return normQ;
                }
            } catch (e) {}
            if (window.i18n && window.i18n.currentLang) {
                var normI = String(window.i18n.currentLang).trim().toLowerCase().slice(0, 2);
                if (SUPPORTED_LOCS[normI]) return normI;
            }
        }
        if (htmlLang) return htmlLang;
        return 'en';
    }

    function sendEvent(name, params) {
        if (typeof window.gtag !== 'function') return;
        try {
            window.gtag('event', name, Object.assign({
                page_path: window.location.pathname || '/',
                content_locale: getLocale()
            }, params || {}));
        } catch (e) {}
    }

    function observeHalfVisible(el, onVisible) {
        if (!el || typeof onVisible !== 'function') return;
        var fired = false;
        function trigger() {
            if (fired) return;
            fired = true;
            onVisible();
        }
        if (typeof window.IntersectionObserver !== 'function') {
            trigger();
            return;
        }
        var observer = new window.IntersectionObserver(function(entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting && entries[i].intersectionRatio >= 0.5) {
                    observer.disconnect();
                    trigger();
                    break;
                }
            }
        }, { threshold: 0.5 });
        observer.observe(el);
    }

    var CURATED_I18N = {
        en: { badge: 'RECOMMENDED READING', title: 'Curated Evidence-Based Books', pill: 'View on Amazon ↗', disc: 'Editorial note: Hand-picked resources relevant to this topic. Amazon links use affiliate tag dopabrain-20 and support free tools at no extra cost.' },
        ko: { badge: '추천 심리 도서', title: '검증된 심리·회복 추천 도서', pill: 'Amazon에서 보기 ↗', disc: '안내: 주제와 관련된 엄선된 참고 도서입니다. Amazon 제휴 링크(dopabrain-20)를 포함하며 추가 비용 없이 무료 도구 운영에 도움이 됩니다.' },
        zh: { badge: '循证推荐书单', title: '精选心理学与自我成长书籍', pill: '在亚马逊查看 ↗', disc: '说明：本页精选相关主题参考书籍，包含 Amazon 联盟标签（dopabrain-20），不影响您的购买价格。' },
        ja: { badge: 'おすすめの心理学書籍', title: '厳選・根拠に基づく関連書籍', pill: 'Amazonで見る ↗', disc: '注記：テーマに関連する厳選書籍です。Amazonアソシエイト（dopabrain-20）を含み、追加費用なしで無料ツールの運営を支えます。' },
        es: { badge: 'LECTURA RECOMENDADA', title: 'Libros Seleccionados Basados en Evidencia', pill: 'Ver en Amazon ↗', disc: 'Nota editorial: Libros seleccionados sobre este tema. Los enlaces de Amazon usan la etiqueta de afiliado dopabrain-20 sin coste extra.' },
        pt: { badge: 'LEITURA RECOMENDADA', title: 'Livros Selecionados Baseados em Evidências', pill: 'Ver na Amazon ↗', disc: 'Nota editorial: Livros selecionados sobre este tema. Links da Amazon usam a tag de afiliado dopabrain-20 sem custo extra.' },
        de: { badge: 'BUCHEMPFEHLUNGEN', title: 'Kuratierte evidenzbasierte Fachbücher', pill: 'Auf Amazon ansehen ↗', disc: 'Hinweis: Handverlesene Literatur zum Thema. Amazon-Links nutzen den Partner-Tag dopabrain-20 ohne Mehrkosten für dich.' },
        fr: { badge: 'LECTURES RECOMMANDÉES', title: 'Livres Sélectionnés Fondés sur les Preuves', pill: 'Voir sur Amazon ↗', disc: 'Note éditoriale : Ouvrages sélectionnés sur ce thème. Les liens Amazon utilisent le tag affilié dopabrain-20 sans frais supplémentaires.' },
        id: { badge: 'BACAAN REKOMENDASI', title: 'Buku Psikologi Pilihan Berbasis Bukti', pill: 'Lihat di Amazon ↗', disc: 'Catatan editorial: Buku pilihan yang relevan dengan topik ini. Tautan Amazon memakai tag afiliasi dopabrain-20 tanpa biaya tambahan.' },
        tr: { badge: 'ÖNERİLEN KİTAPLAR', title: 'Kanıta Dayalı Seçkin Psikoloji Kitapları', pill: 'Amazon’da İncele ↗', disc: 'Editör notu: Konuyla ilgili seçkin kaynaklar. Amazon bağlantıları ek ücret olmadan dopabrain-20 satış ortaklığı etiketini kullanır.' },
        hi: { badge: 'अनुशंसित पुस्तकें', title: 'चुनी हुई प्रमाण-आधारित मनोविज्ञान पुस्तकें', pill: 'Amazon पर देखें ↗', disc: 'संपादकीय नोट: इस विषय से जुड़ी चुनिंदा पुस्तकें। Amazon लिंक बिना अतिरिक्त शुल्क के dopabrain-20 एफिलिएट टैग का उपयोग करते हैं।' },
        ru: { badge: 'РЕКОМЕНДУЕМЫЕ КНИГИ', title: 'Подборка научно обоснованных книг', pill: 'Смотреть на Amazon ↗', disc: 'Примечание: отобранная литература по теме. Ссылки Amazon содержат партнёрский тег dopabrain-20 без доплаты для вас.' }
    };

    function localizeCuratedCard(card) {
        if (!card) return;
        var loc = getLocale();
        var copy = CURATED_I18N[loc];
        if (!copy) return;
        var badge = card.querySelector('.curated-badge');
        if (badge && !badge.hasAttribute('data-i18n')) badge.textContent = copy.badge;
        var title = card.querySelector('.curated-title');
        if (title && !title.hasAttribute('data-i18n')) {
            var origTitle = title.getAttribute('data-bm-orig-title');
            if (origTitle === null) {
                origTitle = (title.textContent || '').trim();
                title.setAttribute('data-bm-orig-title', origTitle);
            }
            if (/^Curated Evidence-Based Books$/i.test(origTitle)) {
                title.textContent = copy.title;
            }
        }
        var pills = card.querySelectorAll('.curated-ext-pill');
        for (var p = 0; p < pills.length; p++) {
            pills[p].textContent = copy.pill;
        }
        var disc = card.querySelector('.curated-disclosure');
        if (disc && !disc.hasAttribute('data-i18n')) disc.textContent = copy.disc;
    }

    function initCuratedCard() {
        var card = document.querySelector('.curated-resources-card[data-bm-curated="1"]');
        if (!card) return;
        var topic = card.getAttribute('data-bm-topic') || 'general';
        localizeCuratedCard(card);

        if (typeof window.MutationObserver === 'function') {
            var langObs = new window.MutationObserver(function() {
                langMutated = true;
                localizeCuratedCard(card);
            });
            langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }

        observeHalfVisible(card, function() {
            sendEvent('curated_resource_view', {
                event_category: 'monetization',
                resource_topic: topic,
                surface: 'blog_curated_card'
            });
        });

        var items = card.querySelectorAll('a.curated-item');
        for (var i = 0; i < items.length; i++) {
            (function(link, pos) {
                link.addEventListener('click', function() {
                    sendEvent('curated_resource_click', {
                        event_category: 'monetization',
                        resource_topic: topic,
                        resource_id: link.getAttribute('data-resource-id') || '',
                        resource_position: pos + 1,
                        surface: 'blog_curated_card'
                    });
                });
            })(items[i], i);
        }
    }

    function initStickyCta() {
        var wrap = document.querySelector('.revenue-sticky-cta-wrap[data-bm-sticky="1"]');
        if (!wrap) return;
        var link = wrap.querySelector('a.revenue-sticky-cta');
        var dismissBtn = wrap.querySelector('.revenue-sticky-dismiss');
        if (!link) return;

        var dismissed = false;
        try {
            dismissed = window.sessionStorage.getItem(DISMISS_KEY) === '1';
        } catch (e) {}

        if (dismissed) {
            wrap.classList.add('is-dismissed');
            return;
        }

        var viewTracked = false;
        function reveal() {
            if (wrap.classList.contains('is-dismissed')) return;
            if (!wrap.classList.contains('is-visible')) {
                wrap.classList.add('is-visible');
                document.body.classList.add('has-bm-sticky');
            }
            if (!viewTracked) {
                viewTracked = true;
                sendEvent('content_sticky_cta_view', {
                    event_category: 'content',
                    cta_surface: 'sticky_revenue_cta',
                    target_slug: link.getAttribute('data-target-slug') || ''
                });
            }
        }

        function checkScroll() {
            var scrollY = window.scrollY || window.pageYOffset || 0;
            var docHeight = Math.max(document.documentElement.scrollHeight || 0, document.body ? document.body.scrollHeight : 0);
            if (scrollY >= SCROLL_REVEAL_PX || docHeight <= (window.innerHeight || 800) + SCROLL_REVEAL_PX) {
                reveal();
                window.removeEventListener('scroll', checkScroll);
            }
        }

        window.addEventListener('scroll', checkScroll, { passive: true });
        checkScroll();

        if (dismissBtn) {
            dismissBtn.addEventListener('click', function() {
                wrap.classList.remove('is-visible');
                wrap.classList.add('is-dismissed');
                document.body.classList.remove('has-bm-sticky');
                window.removeEventListener('scroll', checkScroll);
                try {
                    window.sessionStorage.setItem(DISMISS_KEY, '1');
                } catch (e) {}
            });
        }

        // Only emit content_cta_click if page has no native indexingContentTelemetry delegate.
        var hasNativeDelegate = false;
        var scripts = document.getElementsByTagName('script');
        for (var i = 0; i < scripts.length; i++) {
            var txt = scripts[i].textContent || '';
            if (txt.indexOf('indexingContentTelemetry') !== -1 || txt.indexOf('content_cta_click') !== -1) {
                hasNativeDelegate = true;
                break;
            }
        }
        if (!hasNativeDelegate) {
            link.addEventListener('click', function() {
                sendEvent('content_cta_click', {
                    event_category: 'content',
                    cta_surface: 'sticky_revenue_cta',
                    target_slug: link.getAttribute('data-target-slug') || '',
                    link_url: link.href || ''
                });
            });
        }
    }

    function initQuickCheck() {
        var widgets = document.querySelectorAll('.bm-quick-check[data-bm-check="1"]');
        if (!widgets.length) return;

        for (var w = 0; w < widgets.length; w++) {
            (function(widget) {
                var topic = widget.getAttribute('data-bm-topic') || 'general';
                var items = widget.querySelectorAll('button.bm-qc-item[role="checkbox"]');
                var nativeInputs = !items.length ? widget.querySelectorAll('label.bm-qc-item input[type="checkbox"]') : [];
                var countEl = widget.querySelector('.bm-qc-count');
                var verdictEl = widget.querySelector('.bm-qc-verdict');
                if ((!items.length && !nativeInputs.length) || !countEl || !verdictEl) return;

                var interacted = false;
                var msg0 = widget.getAttribute('data-msg-0') || verdictEl.textContent || '';
                var msgLow = widget.getAttribute('data-msg-low') || msg0;
                var msgMid = widget.getAttribute('data-msg-mid') || msgLow;
                var msgHigh = widget.getAttribute('data-msg-high') || msgMid;

                function update() {
                    var checked = 0;
                    var total = items.length || nativeInputs.length;
                    if (items.length) {
                        for (var i = 0; i < items.length; i++) {
                            var isOn = items[i].getAttribute('aria-checked') === 'true';
                            if (isOn) {
                                checked++;
                                items[i].classList.add('is-checked');
                            } else {
                                items[i].classList.remove('is-checked');
                            }
                        }
                    } else {
                        for (var j = 0; j < nativeInputs.length; j++) {
                            var lbl = nativeInputs[j].closest('.bm-qc-item');
                            if (nativeInputs[j].checked) {
                                checked++;
                                if (lbl) lbl.classList.add('is-checked');
                            } else if (lbl) {
                                lbl.classList.remove('is-checked');
                            }
                        }
                    }
                    countEl.textContent = checked + ' / ' + total;
                    if (checked === 0) verdictEl.textContent = msg0;
                    else if (checked === 1) verdictEl.textContent = msgLow;
                    else if (checked <= 2) verdictEl.textContent = msgMid;
                    else verdictEl.textContent = msgHigh;

                    if (!interacted && checked > 0) {
                        interacted = true;
                        sendEvent('blog_quick_check_interact', {
                            event_category: 'engagement',
                            check_topic: topic,
                            surface: 'blog_quick_check'
                        });
                    }
                }

                for (var i = 0; i < items.length; i++) {
                    (function(btn) {
                        btn.addEventListener('click', function() {
                            var next = btn.getAttribute('aria-checked') !== 'true';
                            btn.setAttribute('aria-checked', next ? 'true' : 'false');
                            update();
                        });
                    })(items[i]);
                }
                for (var k = 0; k < nativeInputs.length; k++) {
                    nativeInputs[k].addEventListener('change', update);
                }
            })(widgets[w]);
        }
    }

    var BRIDGE_APP_I18N = {
        en: { badge: '225 FREE WELLNESS LABS', cta: 'Open Free Lab →' },
        ko: { badge: '225개 무료 웰니스 랩', cta: '무료 랩 열기 →' },
        zh: { badge: '225个免费心理实验室', cta: '打开免费工具 →' },
        ja: { badge: '無料225ウェルネスラボ', cta: '無料ラボを開く →' },
        es: { badge: '225 LABOS DE BIENESTAR GRATIS', cta: 'Abrir Labo Gratis →' },
        pt: { badge: '225 LABOS DE BEM-ESTAR GRÁTIS', cta: 'Abrir Labo Grátis →' },
        de: { badge: '225 GRATIS WELLNESS-LABS', cta: 'Gratis-Lab öffnen →' },
        fr: { badge: '225 LABOS BIEN-ÊTRE GRATUITS', cta: 'Ouvrir le Labo →' },
        id: { badge: '225 LAB WELLNESS GRATIS', cta: 'Buka Lab Gratis →' },
        tr: { badge: '225 ÜCRETSİZ WELLNESS LABI', cta: 'Ücretsiz Labı Aç →' },
        hi: { badge: '225 मुफ़्त वेलनेस लैब', cta: 'मुफ़्त लैब खोलें →' },
        ru: { badge: '225 БЕСПЛАТНЫХ ПРАКТИК', cta: 'Открыть практику →' }
    };

    function syncBridgeLocale(bridge, cta) {
        if (!bridge || !cta) return;
        var pathname = window.location.pathname || '';
        if (/^\/portal\/blog\//i.test(pathname)) return;
        var loc = getLocale();
        var pack = BRIDGE_APP_I18N[loc] || BRIDGE_APP_I18N.en;
        var badge = bridge.querySelector('.bm-tool-bridge-badge');
        if (badge && !badge.hasAttribute('data-i18n')) badge.textContent = pack.badge;
        if (!cta.hasAttribute('data-i18n')) cta.textContent = pack.cta;
        var baseHref = cta.getAttribute('data-bm-base-href');
        if (!baseHref) {
            baseHref = cta.getAttribute('href') || '';
            cta.setAttribute('data-bm-base-href', baseHref);
        }
        if (baseHref && baseHref.indexOf('/portal/tools/') === 0) {
            try {
                var u = new URL(baseHref, window.location.origin);
                if (loc && loc !== 'en') u.searchParams.set('lang', loc);
                else u.searchParams.delete('lang');
                cta.setAttribute('href', u.pathname + u.search + u.hash);
            } catch (e) {}
        }
    }

    var BRIDGE_TRIAGE_I18N = {
        en: { prompt: 'How intense does this feel right now?', mild: 'Mild', mod: 'Moderate', high: 'High', rMild: 'Start with a quick 60-second baseline check below.', rMod: 'Recommended: launch the tailored 2-minute lab below now.', rHigh: 'High load detected — open the immediate calm protocol below.' },
        ko: { prompt: '지금 이 고민이 어느 정도로 느껴지나요?', mild: '가벼움', mod: '보통', high: '높음', rMild: '가벼운 1분 자가점검으로 현재 패턴을 가볍게 확인해 보세요.', rMod: '추천: 아래 2분 맞춤 도구로 지금 바로 정리해 보세요.', rHigh: '부담이 높은 상태입니다 — 아래 즉각 안정 프로토콜을 바로 실행하세요.' },
        zh: { prompt: '你此刻感受到的困扰程度如何？', mild: '轻度', mod: '中度', high: '偏高', rMild: '建议用下方 60 秒自测快速确认当前基线。', rMod: '推荐：立即使用下方 2 分钟互动实验室梳理思路。', rHigh: '负荷较高 — 请立即打开下方即时减压工具进行调节。' },
        ja: { prompt: '今の負担や気になり具合はどのくらいですか？', mild: '軽め', mod: '中程度', high: '高め', rMild: 'まずは下の60秒チェックで今の状態を軽く確認しましょう。', rMod: 'おすすめ：下の2分インタラクティブツールで整理しましょう。', rHigh: '負荷が高い状態です。下の即時リセット手順をすぐお試しください。' },
        es: { prompt: '¿Qué tan intenso sientes esto hoy?', mild: 'Leve', mod: 'Moderado', high: 'Alto', rMild: 'Empieza con un chequeo rápido de 60 segundos abajo.', rMod: 'Recomendado: abre el laboratorio interactivo de 2 minutos abajo.', rHigh: 'Carga alta: usa el protocolo rápido de calma abajo ahora mismo.' },
        pt: { prompt: 'Qual é a intensidade disso agora?', mild: 'Leve', mod: 'Moderada', high: 'Alta', rMild: 'Comece com uma checagem rápida de 60 segundos abaixo.', rMod: 'Recomendado: abra o laboratório interativo de 2 minutos abaixo.', rHigh: 'Carga alta: inicie o protocolo imediato de calma abaixo.' },
        de: { prompt: 'Wie stark belastet Sie das gerade?', mild: 'Leicht', mod: 'Mittel', high: 'Hoch', rMild: 'Starten Sie mit dem 60-Sekunden-Check direkt darunter.', rMod: 'Empfohlen: Öffnen Sie jetzt das 2-Minuten-Lab darunter.', rHigh: 'Hohe Belastung: Starten Sie sofort die Akut-Übung darunter.' },
        fr: { prompt: 'Quelle est l’intensité ressentie aujourd’hui ?', mild: 'Légère', mod: 'Modérée', high: 'Élevée', rMild: 'Commencez par un bilan rapide de 60 secondes ci-dessous.', rMod: 'Recommandé : lancez le labo interactif de 2 minutes ci-dessous.', rHigh: 'Charge élevée : ouvrez le protocole apaisant immédiat ci-dessous.' },
        id: { prompt: 'Seberapa kuat hal ini terasa saat ini?', mild: 'Ringan', mod: 'Sedang', high: 'Tinggi', rMild: 'Mulai dengan cek ringan 60 detik di bawah ini.', rMod: 'Disarankan: buka lab interaktif 2 menit di bawah sekarang.', rHigh: 'Beban tinggi: buka protokol tenang cepat di bawah sekarang.' },
        tr: { prompt: 'Şu an bunu ne kadar yoğun hissediyorsunuz?', mild: 'Hafif', mod: 'Orta', high: 'Yüksek', rMild: 'Aşağıdaki 60 saniyelik hızlı kontrolle başlayın.', rMod: 'Önerilen: Aşağıdaki 2 dakikalık etkileşimli aracı açın.', rHigh: 'Yüksek yük: Hemen aşağıdaki sakinleşme protokolünü başlatın.' },
        hi: { prompt: 'अभी यह दबाव कितना महसूस हो रहा है?', mild: 'हल्का', mod: 'मध्यम', high: 'तेज़', rMild: 'नीचे 60-सेकंड के त्वरित जांच से शुरुआत करें।', rMod: 'अनुशंसित: नीचे 2-मिनट का इंटरैक्टिव लैब खोलें।', rHigh: 'उच्च भार: नीचे दिया गया त्वरित शांत प्रोटोकॉल तुरंत खोलें।' },
        ru: { prompt: 'Насколько сильно это ощущается сейчас?', mild: 'Слабо', mod: 'Умеренно', high: 'Сильно', rMild: 'Начните с быстрой 60-секундной проверки ниже.', rMod: 'Рекомендуем открыть 2-минутный интерактивный разбор ниже.', rHigh: 'Высокая нагрузка — откройте быстрый протокол ниже прямо сейчас.' }
    };

    function mountBridgeTriage(bridge, cta, kind) {
        if (!bridge || !cta || bridge.querySelector('.bm-bridge-triage')) return;
        var loc = getLocale();
        var pack = BRIDGE_TRIAGE_I18N[loc] || BRIDGE_TRIAGE_I18N.en;
        var box = document.createElement('div');
        box.className = 'bm-bridge-triage';
        box.setAttribute('data-bm-triage', '1');
        var pEl = document.createElement('p');
        pEl.className = 'bm-triage-prompt';
        pEl.textContent = pack.prompt;
        var pills = document.createElement('div');
        pills.className = 'bm-triage-pills';
        var reply = document.createElement('p');
        reply.className = 'bm-triage-reply';
        reply.hidden = true;

        var opts = [
            ['mild', pack.mild, pack.rMild],
            ['moderate', pack.mod, pack.rMod],
            ['high', pack.high, pack.rHigh]
        ];
        var buttons = [];
        opts.forEach(function(item) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bm-triage-pill';
            btn.setAttribute('aria-pressed', 'false');
            btn.textContent = item[1];
            btn.addEventListener('click', function() {
                buttons.forEach(function(b) { b.setAttribute('aria-pressed', 'false'); });
                btn.setAttribute('aria-pressed', 'true');
                reply.textContent = item[2];
                reply.hidden = false;
                try {
                    var u = new URL(cta.getAttribute('href'), window.location.origin);
                    u.searchParams.set('intensity', item[0]);
                    cta.setAttribute('href', u.pathname + u.search + u.hash);
                } catch (e) {}
                cta.classList.add('is-boosted');
                sendEvent('blog_bridge_triage_select', {
                    event_category: 'engagement',
                    intensity: item[0],
                    tool_slug: kind
                });
            });
            buttons.push(btn);
            pills.appendChild(btn);
        });

        box.appendChild(pEl);
        box.appendChild(pills);
        box.appendChild(reply);
        if (cta.parentNode === bridge) {
            bridge.insertBefore(box, cta);
        } else {
            bridge.appendChild(box);
        }
    }

    function initToolBridge() {
        var bridge = document.querySelector('.bm-tool-bridge[data-bm-tool-bridge="1"]');
        if (!bridge) return;
        var kind = bridge.getAttribute('data-tool-slug') || bridge.getAttribute('data-bm-bridge-kind') || 'wellness';
        var cta = bridge.querySelector('a.bm-tool-bridge-cta');

        syncBridgeLocale(bridge, cta);
        mountBridgeTriage(bridge, cta, kind);
        if (typeof window.MutationObserver === 'function') {
            var bridgeLangObs = new window.MutationObserver(function() {
                langMutated = true;
                syncBridgeLocale(bridge, cta);
                // Apps load as Korean HTML and switch language later, so redraw the prompt in the new language.
                var staleTriage = bridge.querySelector('.bm-bridge-triage');
                if (staleTriage) staleTriage.remove();
                mountBridgeTriage(bridge, cta, kind);
            });
            bridgeLangObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }

        observeHalfVisible(bridge, function() {
            sendEvent('blog_tool_bridge_view', {
                event_category: 'engagement',
                bridge_kind: kind,
                surface: 'blog_tool_bridge'
            });
        });

        if (cta) {
            cta.addEventListener('click', function() {
                sendEvent('blog_tool_bridge_click', {
                    event_category: 'engagement',
                    bridge_kind: kind,
                    surface: 'blog_tool_bridge',
                    link_url: cta.getAttribute('href') || ''
                });
            });
        }
    }

    var TOOL_CHROME_I18N = {
        zh: { skip: '跳至工具', back: '← 心理健康实验室', langLabel: '语言：', chip3: '100% 本地隐私', step1Sub: '所有输入与评分 100% 仅保存在本地浏览器中。', ctaBtn: '生成我的专属缓解方案', buildBtn: '生成我的专属回应脚本与方案', resetBtn: '重置', resultBadge: '第 2 步 • 你的专属行动方案', meterLabel: '当前身心平衡指数', stepsTitle: '3 个立即可行的舒缓步骤', scriptTitle: '可直接使用的温和回应脚本', noteTitle: '我的私人锚点笔记', storyBtn: '保存 1080×1920 总结卡 (PNG)', copyBtn: '复制内容', shareBtn: '分享工具', faqTitle: '常见问题', refTitle: '心理学框架与参考文献', discTitle: '自我觉察说明：', discText: '本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。', privacy: '隐私政策', terms: '使用条款' },
        ja: { skip: 'ツールへ移動', back: '← ウェルネスラボ', langLabel: '言語：', chip3: '100% ローカル完結', step1Sub: '入力内容と評価は 100% ブラウザ内にのみ保存されます。', ctaBtn: 'あなた専用のリセットプランを作成', buildBtn: '専用スクリプトと行動プランを作成', resetBtn: 'リセット', resultBadge: 'ステップ 2 • あなた専用のアクションプラン', meterLabel: '現在のバランス指標', stepsTitle: '今すぐ試せる 3 つの実践ステップ', scriptTitle: 'そのまま使える落ち着いたフレーズ', noteTitle: 'マイ・プライベートメモ', storyBtn: '1080×1920 要約カードを保存 (PNG)', copyBtn: 'コピー', shareBtn: 'ツールを共有', faqTitle: 'よくある質問', refTitle: '心理学的フレームワークと参考文献', discTitle: 'セルフケアに関するご案内：', discText: '本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。', privacy: 'プライバシーポリシー', terms: '利用規約' },
        es: { skip: 'Ir a la herramienta', back: '← Laboratorio de Bienestar', langLabel: 'Idioma:', chip3: '100% Privado (Local)', step1Sub: 'Tus respuestas permanecen 100% privadas en tu navegador.', ctaBtn: 'Generar mi plan personalizado', buildBtn: 'Generar mi guion y plan', resetBtn: 'Reiniciar', resultBadge: 'PASO 2 • TU PLAN DE ACCIÓN PERSONALIZADO', meterLabel: 'Índice actual de equilibrio', stepsTitle: '3 pasos prácticos inmediatos', scriptTitle: 'Guion sereno listo para usar', noteTitle: 'Mi nota personal de anclaje', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar texto', shareBtn: 'Compartir', faqTitle: 'Preguntas Frecuentes', refTitle: 'Marcos Psicológicos y Referencias', discTitle: 'Aviso de autorreflexión:', discText: 'Esta herramienta interactiva es un recurso educativo de autorreflexión, no un diagnóstico clínico ni tratamiento médico.', privacy: 'Política de Privacidad', terms: 'Términos' },
        pt: { skip: 'Ir para a ferramenta', back: '← Laboratório de Bem-Estar', langLabel: 'Idioma:', chip3: '100% Privado (Local)', step1Sub: 'Suas respostas permanecem 100% locais no seu navegador.', ctaBtn: 'Gerar meu plano personalizado', buildBtn: 'Gerar meu roteiro e plano', resetBtn: 'Redefinir', resultBadge: 'PASSO 2 • SEU PLANO DE AÇÃO PERSONALIZADO', meterLabel: 'Índice atual de equilíbrio', stepsTitle: '3 passos práticos imediatos', scriptTitle: 'Roteiro calmo pronto para usar', noteTitle: 'Minha nota pessoal de apoio', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar texto', shareBtn: 'Compartilhar', faqTitle: 'Perguntas Frequentes', refTitle: 'Referências Psicológicas', discTitle: 'Aviso de autorreflexão:', discText: 'Esta ferramenta interativa é um recurso educativo de autorreflexão, não diagnóstico clínico nem tratamento médico.', privacy: 'Privacidade', terms: 'Termos' },
        de: { skip: 'Zum Tool springen', back: '← Mental-Wellness-Labor', langLabel: 'Sprache:', chip3: '100% Privat (Lokal)', step1Sub: 'Deine Angaben bleiben zu 100% lokal in deinem Browser.', ctaBtn: 'Meinen persönlichen Reset-Plan erstellen', buildBtn: 'Persönliches Skript & Plan erstellen', resetBtn: 'Zurücksetzen', resultBadge: 'SCHRITT 2 • DEIN PERSÖNLICHER AKTIONSPLAN', meterLabel: 'Aktueller Stabilitäts-Index', stepsTitle: '3 sofort umsetzbare Schritte', scriptTitle: 'Ruhiges Gesprächsskript zum Kopieren', noteTitle: 'Meine persönliche Anker-Notiz', storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Kopieren', shareBtn: 'Tool teilen', faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Grundlagen & Quellen', discTitle: 'Hinweis zur Selbstreflexion:', discText: 'Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen' },
        fr: { skip: 'Aller à l’outil', back: '← Labo Bien-Être Mental', langLabel: 'Langue :', chip3: '100% Privé (Local)', step1Sub: 'Vos réponses restent 100% locales dans votre navigateur.', ctaBtn: 'Générer mon plan personnalisé', buildBtn: 'Générer mon script et mon plan', resetBtn: 'Réinitialiser', resultBadge: 'ÉTAPE 2 • VOTRE PLAN D’ACTION PERSONNALISÉ', meterLabel: 'Indice actuel d’équilibre', stepsTitle: '3 gestes pratiques immédiats', scriptTitle: 'Script apaisé prêt à l’emploi', noteTitle: 'Ma note d’ancrage privée', storyBtn: 'Enregistrer la carte 1080×1920 (PNG)', copyBtn: 'Copier', shareBtn: 'Partager', faqTitle: 'Questions Fréquentes', refTitle: 'Cadres Psychologiques et Références', discTitle: 'Note d’auto-réflexion :', discText: 'Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.', privacy: 'Confidentialité', terms: 'Conditions' },
        id: { skip: 'Lompat ke Alat', back: '← Lab Kesehatan Mental', langLabel: 'Bahasa:', chip3: '100% Privat (Lokal)', step1Sub: 'Jawaban Anda tetap 100% privat di browser Anda.', ctaBtn: 'Buat Rencana Pemulihan Saya', buildBtn: 'Buat Skrip & Rencana Saya', resetBtn: 'Atur Ulang', resultBadge: 'LANGKAH 2 • RENCANA AKSI PRIBADI ANDA', meterLabel: 'Indeks Keseimbangan Saat Ini', stepsTitle: '3 Langkah Praktis Segera', scriptTitle: 'Skrip Komunikasi Tenang Siap Pakai', noteTitle: 'Catatan Pribadi Saya', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin Teks', shareBtn: 'Bagikan', faqTitle: 'Pertanyaan Umum', refTitle: 'Kerangka Psikologi & Referensi', discTitle: 'Catatan refleksi diri:', discText: 'Alat interaktif ini adalah sarana refleksi diri edukatif, bukan diagnosis klinis atau perawatan medis.', privacy: 'Kebijakan Privasi', terms: 'Ketentuan' },
        tr: { skip: 'Araca Geç', back: '← Zihinsel Sağlık Labı', langLabel: 'Dil:', chip3: '%100 Gizli (Yerel)', step1Sub: 'Yanıtlarınız %100 tarayıcınızda yerel olarak kalır.', ctaBtn: 'Kişisel Sıfırlama Planımı Oluştur', buildBtn: 'Kişisel Metin ve Planımı Oluştur', resetBtn: 'Sıfırla', resultBadge: 'ADIM 2 • KİŞİSEL EYLEM PLANINIZ', meterLabel: 'Güncel Denge İndeksi', stepsTitle: 'Hemen Uygulanabilir 3 Adım', scriptTitle: 'Kullanıma Hazır Sakin İfade', noteTitle: 'Kişisel Çapa Notum', storyBtn: '1080×1920 Özet Kartını Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', faqTitle: 'Sık Sorulan Sorular', refTitle: 'Psikolojik Çerçeveler ve Kaynaklar', discTitle: 'Öz-yansıtma uyarısı:', discText: 'Bu etkileşimli alan günlük farkındalık içindir; klinik tanı veya tıbbi tedavi yerine geçmez.', privacy: 'Gizlilik Politikası', terms: 'Koşullar' },
        hi: { skip: 'टूल पर जाएँ', back: '← मेंटल वेलनेस लैब', langLabel: 'भाषा:', chip3: '100% निजी (लोकल)', step1Sub: 'आपके उत्तर 100% आपके ब्राउज़र में निजी रहते हैं।', ctaBtn: 'मेरा पर्सनल रीसेट प्लान बनाएं', buildBtn: 'मेरा स्क्रिप्ट और प्लान बनाएं', resetBtn: 'रीसेट करें', resultBadge: 'चरण 2 • आपका पर्सनल एक्शन प्लान', meterLabel: 'वर्तमान संतुलन सूचकांक', stepsTitle: 'तुरंत करने योग्य 3 व्यावहारिक कदम', scriptTitle: 'उपयोग के लिए तैयार शांत संवाद', noteTitle: 'मेरा निजी नोट', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', faqTitle: 'अक्सर पूछे जाने वाले प्रश्न', refTitle: 'मनोवैज्ञानिक संदर्भ', discTitle: 'आत्म-चिंतन सूचना:', discText: 'यह इंटरैक्टिव टूल केवल शैक्षिक आत्म-चिंतन के लिए है, यह चिकित्सीय निदान या उपचार नहीं है।', privacy: 'गोपनीयता नीति', terms: 'शर्तें' },
        ru: { skip: 'Перейти к инструменту', back: '← Лаборатория здоровья', langLabel: 'Язык:', chip3: '100% Приватно (Локально)', step1Sub: 'Все ваши ответы остаются на 100% локально в браузере.', ctaBtn: 'Создать персональный план', buildBtn: 'Создать фразу и план действий', resetBtn: 'Сбросить', resultBadge: 'ШАГ 2 • ВАШ ПЕРСОНАЛЬНЫЙ ПЛАН ДЕЙСТВИЙ', meterLabel: 'Текущий индекс баланса', stepsTitle: '3 практических шага прямо сейчас', scriptTitle: 'Готовая спокойная фраза', noteTitle: 'Моя личная заметка', storyBtn: 'Сохранить карточку 1080×1920 (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', faqTitle: 'Частые вопросы', refTitle: 'Психологические основы и источники', discTitle: 'Примечание о самопомощи:', discText: 'Этот интерактивный инструмент предназначен для личной рефлексии и не заменяет клиническую диагностику или терапию.', privacy: 'Конфиденциальность', terms: 'Условия' }
    };

    var EN_CHROME_RE = /^(?:Skip to|←\s*(?:Mental Wellness Lab|Wellness Lab|Tools Catalog|All \d+ Tools)|Language:|100% Private|Reset|Clear All|Save 1080|Copy |Share |Frequently Asked Questions|Psychological Frameworks|Editorial Self-Reflection|This interactive workspace|Privacy Policy|Terms)/i;
    var EN_WORK_RE = /\b(?:your|my|the|stays?|browser|device|uploaded|tracked|step\s*[123]|moves|steps|build|generate|calculate|decode|filter|cool\s+down|run\s+safety|rate\s+each|slide\s+|tap\s+every|choose\s+the|pick\s+a|select\s+the|today['’]?s?|grounded|permission|reframe|anchor|protecting|margin|reserve|capacity|freedom|stability|statement|boundary|guilt-free|self-soothing|ready-to-send|zero-pressure|gentle|unfair|honest|present-time|present-room|prefrontal|autonomy|reconnection|emotional|nervous\s+system|friction|blueprint|toolkit)\b/i;
    var WORK_KEYS = { step1Sub: 1, resultBadge: 1, stepsTitle: 1, scriptTitle: 1, noteTitle: 1, meterLabel: 1, ctaBtn: 1, buildBtn: 1 };
    var EN_LEAD_RE = /\b(?:your|locally|browser|private|seconds|minutes|generate|check|rate|identify|calm|build|spot|stop|track|feeling|tired|stuck|find|turn|decode|audit|separate|measure|distinguish|free|anxiety|burnout|stress|boundaries|anger|guilt|loneliness|sunday|monday|pause|reset|plan|script|overwhelm|nervous|emotion|energy|sleep|focus|trigger)\b/i;
    var FOREIGN_LATIN_RE = /(?:^|\s)(?:de|del|para|con|sin|com|sem|em|por|y|les|des|pour|sans|mit|und|der|die|das)\s/i;
    var leadsCache = null;
    var leadsPromise = null;

    var BRIDGE_APP_CARDS = {
        '/portal/tools/wellness-lab.html': {
            en: ['Browse All 225 Wellness Labs', 'Explore interactive self-checks, nervous system resets, and relationship clarity tools.'],
            ko: ['225개 웰니스 랩 전체 보기', '자율신경 리셋, 관계 심리, 스트레스 셀프 체크 도구를 한눈에 탐색하세요.'],
            ja: ['全225ウェルネスラボを見る', '自律神経リセットやストレスチェックなど無料セルフケアツールを一覧表示。'],
            zh: ['浏览全部 225 个心理健康实验室', '探索互动自测、神经系统调节与人际边界清晰度工具。'],
            es: ['Explorar los 225 Laboratorios', 'Descubre autoevaluaciones interactivas y herramientas de calma mental.'],
            pt: ['Explorar os 225 Laboratórios', 'Descubra autoavaliações interativas e ferramentas para calma e clareza.'],
            de: ['Alle 225 Wellness-Labs entdecken', 'Interaktive Selbsttests, Nervensystem-Resets und Klarheits-Tools im Überblick.'],
            fr: ['Explorer les 225 Labos Bien-Être', 'Découvrez tous nos bilans interactifs et outils de régulation émotionnelle.']
        },
        '/stress-check/': {
            en: ['Full Stress Level Check', 'Measure physical, emotional & cognitive stress load with a personalized 7-day reset plan.'],
            ko: ['종합 스트레스 지수 테스트', '신체·정서·인지 스트레스 부하를 점검하고 7일 회복 플랜을 받아보세요.'],
            ja: ['総合ストレスレベル診断', '身体・感情・認知のストレス負荷を測定し7日間リセットプランを作成。'],
            zh: ['综合压力水平测试', '评估身体、情绪与认知压力负荷并获取专属 7 天恢复方案。'],
            es: ['Test Completo de Estrés', 'Mide tu carga física, emocional y mental con un plan de recuperación de 7 días.'],
            pt: ['Teste Completo de Estresse', 'Meça sua carga física, emocional e mental com um plano de recuperação de 7 dias.'],
            de: ['Vollständiger Stress-Check', 'Miss deine körperliche, emotionale & mentale Belastung inkl. 7-Tage-Plan.'],
            fr: ['Bilan Complet du Stress', 'Mesurez votre charge physique, émotionnelle et mentale avec un plan sur 7 jours.']
        },
        '/stress-check/script.html': {
            en: ['Panic-to-Calm Audio & Phrase Kit', 'Immediate de-escalation phrases and grounding steps for acute overwhelm moments.'],
            ko: ['긴급 진정 멘트 & 그라운딩 키트', '압도감이 밀려올 때 바로 꺼내 쓰는 안정 문장과 호흡 가이드.'],
            ja: ['緊急クールダウンフレーズ集', 'パニックや強い不安を感じた瞬間にすぐ使える落ち着きの言葉と実践手順。'],
            zh: ['焦虑瞬间安抚话术与着陆工具', '在情绪过载的瞬间立即使用的平稳语句与着陆步骤。'],
            es: ['Kit de Calma Inmediata', 'Frases y pasos de anclaje para recuperar la serenidad en picos de ansiedad.'],
            pt: ['Kit de Acalmia Imediata', 'Frases e passos de ancoragem para momentos de sobrecarga emocional.'],
            de: ['Sofort-Beruhigungs-Skript-Kit', 'Beruhigende Sätze und Grounding-Schritte für akute Überforderungsmomente.'],
            fr: ['Kit d’Apaisement Immédiat', 'Phrases d’ancrage et étapes rapides pour calmer une montée de surcharge.']
        },
        '/future-self/': {
            en: ['Future Self Compatibility Check', 'Align today’s energy habits with the person you are becoming over the next 90 days.'],
            ko: ['미래의 나 궁합 테스트', '오늘의 에너지 습관이 90일 뒤의 나와 얼마나 맞닿아 있는지 확인하세요.'],
            ja: ['未来の自分・相性診断', '今の習慣や選択が90日後の理想の自分とどうつながるか診断します。'],
            zh: ['未来自我契合度测试', '看看你当下的精力与习惯如何塑造 90 天后的理想自己。'],
            es: ['Test de Tu Yo Futuro', 'Conecta tus hábitos actuales con la versión de ti que quieres en 90 días.'],
            pt: ['Teste do Seu Eu Futuro', 'Alinhe seus hábitos atuais com quem você quer se tornar em 90 dias.'],
            de: ['Zukunfts-Ich-Kompatibilitätstest', 'Prüfe, wie deine heutigen Gewohnheiten dein Ich in 90 Tagen formen.'],
            fr: ['Test Compatibilité Moi Futur', 'Alignez vos habitudes actuelles avec la personne que vous deviendrez d’ici 90 jours.']
        },
        '/detox-timer/': {
            en: ['Dopamine Detox & Focus Timer', 'Lock in distraction-free reset blocks and break compulsive feed-checking loops.'],
            ko: ['도파민 디톡스 & 집중 타이머', '방해 없는 몰입 블록을 설정하고 무의식적인 스크롤 루프를 끊어내세요.'],
            ja: ['ドーパミンデトックス・タイマー', 'SNSや刺激から離れる集中ブロックを設定し、思考のノイズをリセット。'],
            zh: ['多巴胺戒断与专注计时器', '开启无干扰专注时段，温和打破反复刷屏循环。'],
            es: ['Temporizador Detox de Dopamina', 'Bloques de descanso sin pantallas para romper el ciclo de scroll impulsivo.'],
            pt: ['Timer Detox de Dopamina', 'Blocos de foco sem distrações para interromper o scroll compulsivo.'],
            de: ['Dopamin-Detox & Fokus-Timer', 'Starte ablenkungsfreie Fokus-Blöcke und unterbrich endloses Scrollen.'],
            fr: ['Minuteur Détox Dopamine', 'Lancez des blocs sans distraction pour briser le réflexe du scroll infini.']
        },
        '/hsp-test/': {
            en: ['HSP Sensitivity Profile Test', 'Understand sensory processing depth, emotional empathy, and stimulation limits.'],
            ko: ['HSP 민감도 성향 테스트', '감각 처리 깊이와 정서적 공감 강도, 자극 수용 한계를 파악해보세요.'],
            ja: ['HSP 繊細さん気質診断', '刺激への敏感さや共感力・感覚処理の特徴を客観的にチェック。'],
            zh: ['HSP 高敏感人格测试', '了解你的感官处理深度、情绪共情力与刺激耐受边界。'],
            es: ['Test de Alta Sensibilidad (HSP)', 'Evalúa tu procesamiento sensorial, empatía y límite ante la sobreestimulación.'],
            pt: ['Teste de Alta Sensibilidade (HSP)', 'Avalie seu processamento sensorial, empatia e limite de estímulos.'],
            de: ['HSP-Hochsensibilitäts-Test', 'Verstehe deine Reizverarbeitung, Empathie und persönlichen Belastungsgrenzen.'],
            fr: ['Test d’Hypersensibilité (HSP)', 'Évaluez votre sensibilité sensorielle, votre empathie et vos seuils de stimulation.']
        },
        '/hsp-test/reset.html': {
            en: ['60-Second Sensory Reset Room', 'Lower nervous-system arousal right now with guided visual & breath pacing.'],
            ko: ['60초 감각 리셋 룸', '시각·호흡 페이싱으로 과열된 신경계 각성을 즉시 낮춰보세요.'],
            ja: ['60秒 感覚クールダウンルーム', '視界と呼吸のガイドで高ぶった神経系を60秒で落ち着かせます。'],
            zh: ['60 秒感官降噪舒缓室', '通过呼吸与视觉节奏引导，快速降低过度兴奋的神经紧张。'],
            es: ['Sala de Reset Sensorial (60s)', 'Reduce la activación nerviosa al instante con respiración guiada y calma visual.'],
            pt: ['Sala de Reset Sensorial (60s)', 'Reduza a sobrecarga nervosa agora mesmo com respiração guiada.'],
            de: ['60-Sekunden-Reiz-Reset', 'Senke Überreizung sofort mit geführtem Atem- und Ruhepuls.'],
            fr: ['Espace Reset Sensoriel (60s)', 'Apaisez votre système nerveux en 60 secondes grâce au rythme respiratoire guidé.']
        },
        '/attachment-style/': {
            en: ['Attachment Style Diagnostic', 'Reveal your relationship closeness, trust, and conflict communication patterns.'],
            ko: ['애착 유형 정밀 진단', '관계에서의 친밀감, 신뢰 방식, 갈등 대처 패턴을 확인하세요.'],
            ja: ['愛着スタイル診断（アタッチメント）', '恋愛や人間関係での親密さ・信頼・対立時の反応パターンを分析。'],
            zh: ['依恋类型测试', '深入了解你在亲密关系中的安全感、信任方式与冲突反应模式。'],
            es: ['Test de Estilo de Apego', 'Descubre cómo manejas la cercanía, la confianza y los conflictos afectivos.'],
            pt: ['Teste de Estilo de Apego', 'Descubra seus padrões de proximidade, confiança e diálogo nos relacionamentos.'],
            de: ['Bindungsstil-Analyse', 'Erkenne deine Muster bei Nähe, Vertrauen und Beziehungskonflikten.'],
            fr: ['Diagnostic de Style d’Attachement', 'Identifiez vos schémas de proximité, de confiance et de gestion des conflits.']
        },
        '/white-noise/': {
            en: ['Ambient Sound & Sleep Mixer', 'Layer rain, brown noise, and calm frequencies in your browser for focus or rest.'],
            ko: ['백색소음 & 수면 사운드 믹서', '빗소리·브라운 노이즈·차분한 주파수를 조합해 집중과 휴식을 도웁니다.'],
            ja: ['環境音＆睡眠サウンドミキサー', '雨音やブラウンノイズを重ねて集中・入眠しやすい音空間を作成。'],
            zh: ['白噪音与助眠混音器', '在浏览器中自由叠加雨声、棕噪音与舒缓频率，助于专注或入眠。'],
            es: ['Mezclador de Ruido Blanco y Sueño', 'Combina lluvia, ruido marrón y frecuencias suaves para dormir o enfocarte.'],
            pt: ['Mixer de Ruído Branco e Sono', 'Misture chuva, ruído marrom e sons calmos para focar ou dormir melhor.'],
            de: ['White-Noise & Schlaf-Mixer', 'Kombiniere Regen, Brown Noise und ruhige Klänge direkt im Browser.'],
            fr: ['Mixeur Bruits Blancs & Sommeil', 'Combinez pluie, bruit brun et fréquences douces pour vous concentrer ou dormir.']
        },
        '/shopping-calc/': {
            en: ['Unit Price & Impulse Value Calculator', 'Compare real cost-per-use and unit pricing before checking out.'],
            ko: ['단위 가격 & 현명한 소비 계산기', '결제 전 단위 가격과 사용 대비 실제 비용을 빠르게 비교해보세요.'],
            ja: ['単価＆実質コスパ計算ツール', '購入前に1回あたりの実質コストや容量単価をかんたん比較。'],
            zh: ['单价与消费性价比计算器', '下单前快速对比单位价格与真实使用成本，避免冲动消费。'],
            es: ['Calculadora de Costo Real y Ofertas', 'Compara precio unitario y costo por uso real antes de comprar.'],
            pt: ['Calculadora de Preço Unitário', 'Compare preço por unidade e custo real por uso antes de finalizar a compra.'],
            de: ['Grundpreis- & Impulskauf-Rechner', 'Vergleiche echten Stückpreis und Kosten pro Nutzung vor dem Bezahlen.'],
            fr: ['Calculateur Prix Unitaire & Coût Réel', 'Comparez le prix au kilo ou par usage avant de valider votre panier.']
        },
        '/tax-refund-preview/': {
            en: ['Quick Take-Home & Refund Estimator', 'Estimate net paycheck and annual tax balance locally in seconds.'],
            ko: ['실수령액 & 환급 미리보기 계산기', '세후 예상 수령액과 연간 정산 흐름을 로컬에서 간편하게 시뮬레이션하세요.'],
            ja: ['手取り＆還付バランス試算ツール', '手取り額と年間の控除イメージをブラウザ上で手軽にシミュレーション。'],
            zh: ['税后净收入与退税估算器', '几秒钟内本地估算净收入与年度税务平衡情况。'],
            es: ['Simulador de Sueldo Neto y Devolución', 'Estima tu ingreso neto y balance fiscal de forma rápida y privada.'],
            pt: ['Simulador de Salário Líquido e Imposto', 'Estime valores líquidos e balanço anual de forma privada no navegador.'],
            de: ['Netto- & Erstattungs-Vorschau', 'Schätze Nettoeinkommen und Steuerbalance schnell und lokal im Browser.'],
            fr: ['Simulateur Net & Remboursement', 'Estimez rapidement votre revenu net et votre solde fiscal en local.']
        },
        '/pomodoro-timer/': {
            en: ['Deep Focus Sprint Timer', 'Structure 25-minute calm work sprints with built-in recovery breaks.'],
            ko: ['딥 포커스 스프린트 타이머', '25분 집중과 짧은 회복 휴식 사이클을 부드럽게 이어가세요.'],
            ja: ['ディープフォーカス・タイマー', '25分の穏やかな集中と小休止のリズムを整えるシンプルタイマー。'],
            zh: ['深度专注番茄钟', '安排 25 分钟专注时段与规律微休息，稳定推进重要任务。'],
            es: ['Temporizador Pomodoro de Enfoque', 'Estructura bloques de 25 minutos con pausas de recuperación mental.'],
            pt: ['Timer Pomodoro de Foco Profundo', 'Organize blocos de 25 minutos com pausas curtas de recuperação.'],
            de: ['Deep-Focus Sprint-Timer', 'Strukturiere ruhige 25-Minuten-Fokusblöcke mit klaren Erholungspausen.'],
            fr: ['Minuteur Focus & Récupération', 'Enchaînez des sessions calmes de 25 minutes avec de vraies pauses.']
        },
        '/portal/tests/': {
            en: ['Explore Featured Personality Tests', 'Browse curated self-discovery diagnostics by emotion, archetype, and focus.'],
            ko: ['인기 심리·성향 테스트 모아보기', '감정, 애착, 성향별 큐레이션된 자기이해 테스트를 확인하세요.'],
            ja: ['人気心理・性格診断一覧', '感情・愛着・ストレスなどの人気セルフ診断をまとめてチェック。'],
            zh: ['探索精选性格与心理测试', '按情绪、依恋与专注力分类浏览精选自我探索测评。'],
            es: ['Explorar Tests de Personalidad', 'Descubre evaluaciones curadas por emoción, vínculos y bienestar.'],
            pt: ['Explorar Testes de Personalidade', 'Navegue pelos testes em destaque sobre emoções, vínculos e foco.'],
            de: ['Beliebte Persönlichkeitstests entdecken', 'Ausgewählte Selbsttests zu Emotionen, Bindung und Mental-Balance.'],
            fr: ['Découvrir les Tests Phares', 'Parcourez nos bilans de personnalité sur les émotions et le bien-être.']
        },
        '/portal/blog/': {
            en: ['Evidence-Informed Wellness Guides', 'Read step-by-step playbooks on burnout, attachment, ADHD focus, and sleep.'],
            ko: ['웰니스 & 심리 가이드 아카이브', '번아웃·애착·ADHD 집중력·수면 루틴 심층 가이드를 읽어보세요.'],
            ja: ['メンタル＆セルフケア解説記事', 'バーンアウト、愛着、集中力、睡眠ケアの実践ガイドを多数掲載。'],
            zh: ['心理与自我照护深度指南', '阅读关于倦怠恢复、依恋沟通、专注力与睡眠习惯的实用文章。'],
            es: ['Guías Prácticas de Bienestar', 'Artículos paso a paso sobre agotamiento, apego, enfoque y descanso.'],
            pt: ['Guias Práticos de Bem-Estar', 'Leia roteiros sobre burnout, apego, foco e recuperação do sono.'],
            de: ['Praxisnahe Mental-Wellness-Guides', 'Vertiefende Artikel zu Burnout-Erholung, Bindung, Fokus und Schlaf.'],
            fr: ['Guides Pratiques Bien-Être', 'Lisez nos dossiers sur le burnout, l’attachement, l’attention et le sommeil.']
        },
        '/portal/mbti/': {
            en: ['16-Type Personality Archetype Atlas', 'See strengths, stress signals, and relationship dynamics across all 16 types.'],
            ko: ['16가지 성격 아키타입 도감', '각 유형별 강점과 스트레스 신호, 관계에서의 호흡을 비교해보세요.'],
            ja: ['16タイプ性格アーキタイプ図鑑', '各タイプの強み、ストレスサイン、対人傾向をわかりやすく解説。'],
            zh: ['16 型人格深度图鉴', '查看 16 种人格原型在高压下的信号、优势与相处模式。'],
            es: ['Atlas de los 16 Arquetipos', 'Consulta fortalezas, señales de estrés y dinámicas de cada perfil.'],
            pt: ['Atlas dos 16 Arquétipos', 'Veja pontos fortes, sinais de estresse e dinâmicas de cada perfil.'],
            de: ['Atlas der 16 Persönlichkeitstypen', 'Stärken, Stresssignale und Beziehungsdynamiken aller 16 Profile.'],
            fr: ['Atlas des 16 Archétypes', 'Explorez les forces, signaux de stress et dynamiques relationnelles.']
        },
        '/portal/tools/sleep-debt-recovery-calculator.html': {
            en: ['Sleep Debt & 4-Night Recovery Calculator', 'Calculate weekly sleep debt and get a gentle 4-night circadian catch-up schedule.'],
            ko: ['수면 부채 & 4일 회복 계산기', '누적 수면 부채를 계산하고 무리 없는 4박 회복 스케줄을 만드세요.'],
            ja: ['睡眠負債＆4日間リカバリー計算機', '週間の睡眠負債を計算し、体に負担の少ない4夜の回復計画を作成。'],
            zh: ['睡眠负债与 4 晚恢复计算器', '测算每周睡眠负债，获取温和可执行的 4 晚节律修复计划。'],
            es: ['Calculadora de Deuda de Sueño', 'Calcula tu déficit semanal y obtén un plan suave de recuperación en 4 noches.'],
            pt: ['Calculadora de Dívida de Sono', 'Calcule seu déficit semanal e monte um plano leve de recuperação em 4 noites.'],
            de: ['Schlafschuld & 4-Nächte-Erholungsrechner', 'Berechne dein Wochen-Schlafdefizit für einen sanften 4-Nächte-Reset.'],
            fr: ['Calculateur de Dette de Sommeil (4 Nuits)', 'Mesurez votre dette hebdomadaire et planifiez une récupération sur 4 nuits.']
        },
        '/portal/tools/2027-word-of-the-year-finder.html': {
            en: ['2027 Word of the Year Finder', 'Distill your next year intention into one guiding word and save a custom PNG card.'],
            ko: ['2027 올해의 단어 찾기', '새해 방향성을 한 단어로 정리하고 나만의 요약 카드를 저장하세요.'],
            ja: ['2027年・今年の漢字／テーマ診断', '次の1年の軸となるキーワードを見つけてPNGカードとして保存。'],
            zh: ['2027 年度关键词生成器', '将新一年的核心方向凝练为一个年度关键词并保存分享卡片。'],
            es: ['Buscador Palabra del Año 2027', 'Condensa tu intención del próximo año en una palabra guía y guarda tu tarjeta.'],
            pt: ['Palavra-Guia para 2027', 'Transforme sua intenção do ano em uma palavra central e salve seu cartão.'],
            de: ['2027 Wort-des-Jahres-Finder', 'Finde dein persönliches Leitwort für das neue Jahr als speicherbare Karte.'],
            fr: ['Mot-Clé de l’Année 2027', 'Identifiez votre mot-guide pour l’année à venir et enregistrez votre carte.']
        },
        '/portal/tools/2026-emotional-wrapped.html': {
            en: ['2026 Emotional Wrapped & Resilience Card', 'Review 5 emotional resilience shifts locally and save a 1080×1920 Wrapped PNG.'],
            ko: ['2026 감정 연말결산 (Emotional Wrapped)', '올해의 회복력과 경계 성장을 점검하고 1080×1920 요약 카드를 저장하세요.'],
            ja: ['2026 感情の年末まとめカード', '今年のレジリエンスと境界線の成長を振り返り、画像カードを保存。'],
            zh: ['2026 情绪年度总结卡片', '回顾今年的心理韧性与边界成长，生成 1080×1920 总结卡片。'],
            es: ['Resumen Emocional 2026', 'Repasa tu resiliencia y límites del año en 60s y guarda tu tarjeta PNG.'],
            pt: ['Retrospectiva Emocional 2026', 'Revise sua resiliência e limites do ano e baixe seu cartão PNG.'],
            de: ['2026 Emotional Wrapped Karte', 'Reflektiere 5 Resilienz-Fortschritte und speichere deine Jahresrückblick-Karte.'],
            fr: ['Rétrospective Émotionnelle 2026', 'Faites le bilan de votre résilience 2026 et téléchargez votre carte PNG.']
        },
        '/portal/tools/workplace-burnout-recovery-timeline.html': {
            en: ['Workplace Burnout Recovery Timeline', 'Estimate realistic energy recovery phases and next-week boundary adjustments.'],
            ko: ['직장 번아웃 회복 타임라인 계산기', '현재 소진 단계에 맞는 현실적 회복 기간과 다음 주 경계 조정을 확인하세요.'],
            ja: ['職場バーンアウト回復タイムライン', '疲労段階に応じた現実的な回復ペースと来週の仕事調整案を算出。'],
            zh: ['职场倦怠恢复时间线测算器', '评估当前耗竭程度对应的恢复阶段与下周工作边界调整。'],
            es: ['Línea de Recuperación de Burnout', 'Estima fases realistas de recuperación laboral y ajustes de límites semanales.'],
            pt: ['Linha de Recuperação de Burnout', 'Estime fases realistas de recuperação e ajustes de limites no trabalho.'],
            de: ['Job-Burnout Erholungs-Zeitplan', 'Plane realistische Erholungsphasen und konkrete Grenzen für nächste Woche.'],
            fr: ['Calendrier de Sortie du Burnout', 'Estimez vos phases réalistes de récupération et vos limites professionnelles.']
        },
        '/portal/tools/nervous-system-reset-timer-planner.html': {
            en: ['90s Physiological Sigh Reset Timer', 'Follow a live double-inhale breathing ring and get an immediate down-regulation plan.'],
            ko: ['90초 생리적 한숨 & 자율신경 리셋 타이머', '실시간 호흡 링을 따라 90초 만에 교감신경 긴장을 낮춰보세요.'],
            ja: ['90秒 自律神経リセット・呼吸タイマー', '画面の呼吸ガイドに合わせて二重吸気を行い、高ぶりを穏やかに鎮めます。'],
            zh: ['90 秒生理叹息与神经复位计时器', '跟随可视化呼吸节奏在 90 秒内温和平复紧张感。'],
            es: ['Temporizador Reset Nervioso (90s)', 'Sigue el anillo de suspiro fisiológico en vivo y calma tu sistema en 90 segundos.'],
            pt: ['Timer Reset Nervoso (90s)', 'Siga o anel respiratório guiado e reduza a tensão em 90 segundos.'],
            de: ['90s Nervensystem-Atem-Timer', 'Folge dem visuellen Atemring mit Doppel-Einatmung für schnelle Beruhigung.'],
            fr: ['Minuteur Reset Nerveux (90s)', 'Suivez l’anneau respiratoire en direct pour apaiser votre système en 90s.']
        },
        '/portal/tools/brain-game-workout.html': {
            en: ['2-Minute Brain Game Workout', 'Switch gears with quick pattern, reaction, and attention warm-ups.'],
            ko: ['2분 두뇌 전환 미니 트레이닝', '가벼운 패턴·집중 워밍업으로 정체된 작업 기어를 전환하세요.'],
            ja: ['2分間 脳切り替えミニトレーニング', '短いパターン認識・集中ウォームアップで思考の停滞をリフレッシュ。'],
            zh: ['2 分钟大脑切换热身训练', '用轻量的视觉与专注热身快速摆脱卡顿、切换状态。'],
            es: ['Entrenamiento Cerebral de 2 Min', 'Activa atención y agilidad mental con micro-desafíos rápidos.'],
            pt: ['Treino Mental Rápido (2 Min)', 'Ative foco e agilidade cognitiva com micro-desafios leves.'],
            de: ['2-Minuten Gehirn-Warm-Up', 'Wechsle den mentalen Gang mit kurzen Fokus- und Muster-Übungen.'],
            fr: ['Échauffement Cérébral (2 Min)', 'Relancez votre concentration avec des exercices rapides de logique et de focus.']
        },
        '/portal/tools/social-media-screen-time-cost-calculator.html': {
            en: ['Social Media Screen-Time Cost Calculator', 'Convert daily scrolling minutes into reclaimed hours, books, and deep-rest days.'],
            ko: ['SNS 스크린타임 기회비용 계산기', '매일의 스크롤 시간이 1년간 얼마나 많은 휴식·성취 시간인지 계산해보세요.'],
            ja: ['SNSスクリーンタイム機会損失計算機', '毎日のスクロール時間を年間で取り戻せる自由時間・休息日数に換算。'],
            zh: ['社交媒体屏幕时间成本计算器', '把每天的刷屏分钟数换算成一年可找回的深度休息与阅读小时。'],
            es: ['Calculadora de Costo de Pantallas', 'Convierte tus minutos de scroll diario en horas de vida recuperadas al año.'],
            pt: ['Calculadora de Tempo de Tela', 'Converta minutos diários de feed em horas livres recuperadas no ano.'],
            de: ['Social-Media Zeitkosten-Rechner', 'Rechne tägliches Scrollen in gewonnene Lebens- und Erholungsstunden um.'],
            fr: ['Calculateur Coût du Temps d’Écran', 'Convertissez vos minutes de scroll quotidien en heures de vie récupérées.']
        },
        '/portal/tools/dopamine-menu-builder.html': {
            en: ['Dopamine Menu Builder', 'Design a personalized menu of healthy 5-, 15-, and 45-minute reward swaps.'],
            ko: ['도파민 메뉴판 빌더', '무의식적 폰 대신 고를 건강한 5분·15분·45분 보상 루틴을 만드세요.'],
            ja: ['ドーパミンメニュー作成ツール', 'ついスマホを見る代わりに選べる5分・15分・45分の健全なご褒美リスト。'],
            zh: ['多巴胺菜单定制器', '为你定制健康的 5 分钟、15 分钟和 45 分钟替代奖励清单。'],
            es: ['Creador de Menú de Dopamina', 'Diseña tu menú personal de recompensas sanas de 5, 15 y 45 minutos.'],
            pt: ['Criador de Menu de Dopamina', 'Monte um cardápio pessoal de recompensas saudáveis de 5, 15 e 45 minutos.'],
            de: ['Dopamin-Menü-Baukasten', 'Erstelle dein gesundes Belohnungs-Menü für 5-, 15- und 45-Minuten-Pausen.'],
            fr: ['Créateur de Menu Dopamine', 'Composez votre carte personnelle d’activités ressourçantes de 5 à 45 min.']
        },
        '/portal/tools/deep-work-focus-capacity-calculator.html': {
            en: ['Deep Work Focus Capacity Calculator', 'Estimate daily high-cognitive bandwidth based on sleep, meetings, and interruptions.'],
            ko: ['딥워크 집중 용량 계산기', '수면·회의·방해 요인을 반영해 오늘 가능한 순수 몰입 시간을 계산하세요.'],
            ja: ['ディープワーク集中余力計算機', '睡眠や会議・割り込み回数を踏まえた今日の実質集中キャパシティを算出。'],
            zh: ['深度工作专注容量计算器', '结合睡眠、会议与打断频率，科学估算今日可持续深度专注时长。'],
            es: ['Calculadora de Capacidad Deep Work', 'Estima tus horas reales de enfoque profundo según sueño y reuniones.'],
            pt: ['Calculadora de Foco Profundo', 'Estime sua capacidade diária real de foco conforme sono e reuniões.'],
            de: ['Deep-Work Fokus-Kapazitätsrechner', 'Berechne dein echtes Konzentrationsbudget aus Schlaf und Meeting-Last.'],
            fr: ['Calculateur Capacité Deep Work', 'Estimez vos heures réelles de concentration selon sommeil et réunions.']
        },
        '/portal/tools/holiday-gathering-stress-shield.html': {
            en: ['Social & Family Gathering Stress Shield', 'Prepare polite exit lines, topic pivots, and recovery buffers before events.'],
            ko: ['모임·명절 스트레스 방패 플래너', '자리가 버거울 때 쓸 정중한 화제 전환·자리 비우기 대사를 미리 준비하세요.'],
            ja: ['集まり・対人ストレス防衛プランナー', '気疲れする会食や集まりの前に、穏やかな話題転換と退席フレーズを準備。'],
            zh: ['聚会与社交压力防护计划', '在重要聚会前备好礼貌转话题话术与独处恢复缓冲方案。'],
            es: ['Escudo para Reuniones Sociales', 'Prepara respuestas serenas, cambios de tema y pausas antes de eventos intensos.'],
            pt: ['Escudo para Encontros Sociais', 'Prepare saídas gentis, trocas de assunto e pausas de respiro antes de eventos.'],
            de: ['Stress-Schutz für Feiern & Treffen', 'Bereite höfliche Themenwechsel und Rückzugspausen vor vollen Terminen vor.'],
            fr: ['Bouclier Stress Réunions Sociales', 'Préparez transitions polies et pauses de calme avant les moments chargés.']
        },
        '/portal/tools/imposter-comparison-detox-calculator.html': {
            en: ['Comparison & Imposter Reality Detox', 'Measure feed-envy distortion and lock in one grounded competence fact locally.'],
            ko: ['SNS 비교 피로 & 가면증후군 현실 디톡스', '비교 왜곡 지수를 점검하고 나만의 객관적 성취 닻을 세워보세요.'],
            ja: ['SNS比較疲れ＆インポスター現実デトックス', '比較の歪みスコアを測定し、客観的な自己効力アンカーを作成。'],
            zh: ['社交比较与冒充者综合征排毒器', '量化动态信息流带来的自我怀疑，建立客观能力锚点。'],
            es: ['Detox de Comparación e Impostor', 'Mide la distorsión de las redes y ancla un logro real en local.'],
            pt: ['Detox de Comparação e Impostor', 'Meça a distorção das redes e ancore um fato real de competência.'],
            de: ['Imposter- & Vergleichs-Detox', 'Miss Vergleichsverzerrung lokal und verankere deine reale Kompetenz.'],
            fr: ['Détox Comparaison & Imposteur', 'Mesurez la distorsion des réseaux et ancrez un fait réel de compétence.']
        },
        '/portal/tools/night-overthinking-brain-dump-calculator.html': {
            en: ['2 AM Worry-Parking Brain Dump', 'Unload racing nighttime loops into safe tomorrow action buckets locally.'],
            ko: ['새벽 2시 생각 비우기 브레인 덤프', '잠들기 전 꼬리를 무는 걱정을 내일 바구니에 안전하게 옮겨두세요.'],
            ja: ['深夜の思考整理・ブレインダンプ', '眠れない夜の堂々巡りを、明日の安全ボックスへ一時預けします。'],
            zh: ['深夜思绪停放与大脑清空器', '把凌晨反复打转的念头安全归类到明日清单，安心入睡。'],
            es: ['Vaciado Mental Nocturno (2 AM)', 'Estaciona pensamientos repetitivos nocturnos en cajones seguros para mañana.'],
            pt: ['Esvaziamento Mental Noturno', 'Guarde preocupações noturnas em caixas seguras para amanhã e descanse.'],
            de: ['2-Uhr-Grübel-Gedanken-Parkplatz', 'Parke kreisende Nachtgedanken lokal in sichere Aufgabenkörbe für morgen.'],
            fr: ['Vide-Tête Nocturne (2h du Matin)', 'Déposez vos ruminations nocturnes dans des paniers sûrs pour demain.']
        },
        '/portal/tools/2027-habit-streak-calculator.html': {
            en: ['2027 Minimum Viable Habit Calculator', 'Find the smallest friction-proof daily floor so streaks survive low-energy days.'],
            ko: ['2027 실패 없는 최소 습관 계산기', '에너지가 바닥난 날에도 끊기지 않는 최소 실행 기준선을 찾아보세요.'],
            ja: ['2027 継続できる最小習慣ライン計算機', '疲れた日でも途切れない「最低ラインの毎日習慣」を無理なく設計。'],
            zh: ['2027 最小可持续习惯计算器', '找出低精力日子也能轻松守住的最小行动底线，告别半途而废。'],
            es: ['Calculadora de Hábito Mínimo 2027', 'Define tu piso diario sin fricción para mantener constancia incluso en días bajos.'],
            pt: ['Calculadora de Hábito Mínimo 2027', 'Defina o menor passo diário possível para manter a constância em dias difíceis.'],
            de: ['2027 Minimal-Gewohnheits-Rechner', 'Finde deine kleinste tägliche Untergrenze für Konstanz an schwachen Tagen.'],
            fr: ['Calculateur Habitude Minimale 2027', 'Fixez le plus petit seuil quotidien tenable même les jours de fatigue.']
        }
    };

    function localizeToolBridgeCards(data, loc) {
        var cards = document.querySelectorAll('a.bridge-card[href]');
        if (!cards || !cards.length) return;
        for (var i = 0; i < cards.length; i++) {
            var a = cards[i];
            var rawHref = a.getAttribute('href') || '';
            if (!rawHref || rawHref.charAt(0) === '#') continue;
            var u;
            try {
                u = new URL(rawHref, window.location.origin);
            } catch (err) {
                continue;
            }
            if (u.origin !== window.location.origin) continue;
            if (loc && loc !== 'en') {
                u.searchParams.set('lang', loc);
            } else {
                u.searchParams.delete('lang');
            }
            a.setAttribute('href', u.pathname + u.search + u.hash);

            if (!a.getAttribute('data-bm-bridge-bound')) {
                a.setAttribute('data-bm-bridge-bound', '1');
                (function(targetPath) {
                    a.addEventListener('click', function() {
                        sendEvent('tool_bridge_card_click', {
                            event_category: 'engagement',
                            from_slug: getToolSlug() || '',
                            to_path: targetPath,
                            lang: getLocale()
                        });
                    });
                })(u.pathname);
            }

            var titleEl = a.querySelector('strong, h5');
            var descEl = null;
            var descCandidates = a.querySelectorAll('span, p');
            for (var c = 0; c < descCandidates.length; c++) {
                var cand = descCandidates[c];
                if (cand.classList && (cand.classList.contains('bridge-emoji') || cand.classList.contains('bc-emoji'))) continue;
                descEl = cand;
                break;
            }
            if (!titleEl) continue;

            var curTitle = (titleEl.textContent || '').trim();
            var curDesc = descEl ? (descEl.textContent || '').trim() : '';
            if (!titleEl.hasAttribute('data-bm-orig-title')) {
                titleEl.setAttribute('data-bm-orig-title', curTitle);
            }
            if (descEl && !descEl.hasAttribute('data-bm-orig-desc')) {
                descEl.setAttribute('data-bm-orig-desc', curDesc);
            }

            if (!loc || loc === 'en') {
                if (titleEl.getAttribute('data-bm-set-loc')) {
                    titleEl.textContent = titleEl.getAttribute('data-bm-orig-title') || curTitle;
                    titleEl.removeAttribute('data-bm-set-loc');
                    if (descEl && descEl.hasAttribute('data-bm-orig-desc')) {
                        descEl.textContent = descEl.getAttribute('data-bm-orig-desc');
                    }
                }
                continue;
            }

            var bareTitle = curTitle.replace(/^[^\w\sA-Za-z]+\s*/, '').trim();
            var isUntranslatedEn = /^[A-Za-z0-9\s&().,:'’–—|/+-]+$/.test(bareTitle) && !FOREIGN_LATIN_RE.test(bareTitle);
            if (!titleEl.getAttribute('data-bm-set-loc') && !isUntranslatedEn) {
                continue;
            }

            var pair = null;
            var tMatch = /^\/portal\/tools\/([a-z0-9-]+)\.html$/i.exec(u.pathname);
            if (tMatch && data && data[tMatch[1]] && Array.isArray(data[tMatch[1]][loc])) {
                pair = data[tMatch[1]][loc];
            } else if (BRIDGE_APP_CARDS[u.pathname]) {
                var appPack = BRIDGE_APP_CARDS[u.pathname];
                pair = Array.isArray(appPack[loc]) ? appPack[loc] : null;
            }
            if (!pair || !pair[0]) continue;

            var origTitle = titleEl.getAttribute('data-bm-orig-title') || curTitle;
            var emPrefix = origTitle.match(/^([^\x00-\x7F]+\s+)/);
            var nextTitle = (emPrefix && !/^[^\x00-\x7F]/.test(pair[0])) ? (emPrefix[1] + pair[0]) : pair[0];
            titleEl.textContent = nextTitle;
            titleEl.setAttribute('data-bm-set-loc', loc);
            if (descEl && pair[1]) {
                descEl.textContent = pair[1];
            }
        }
    }

    function getToolSlug() {
        var m = /^\/portal\/tools\/([a-z0-9-]+)\.html$/i.exec(window.location.pathname || '');
        if (!m || m[1] === 'index' || m[1] === 'wellness-lab') return '';
        return m[1].toLowerCase();
    }

    var NEXT_CHAIN_I18N = {
        en: { kicker: 'CONTINUE YOUR RESET', title: 'Recommended Next 2-Min Labs', open: 'Open Lab →' },
        ko: { kicker: '다음 2분 회복 루틴', title: '이어서 해보면 좋은 맞춤 웰니스 랩', open: '열기 →' },
        zh: { kicker: '继续你的 2 分钟修复', title: '推荐下一步互动心理实验室', open: '打开工具 →' },
        ja: { kicker: '次の2分セルフケア', title: '続けて試したいおすすめラボ', open: '開く →' },
        es: { kicker: 'CONTINÚA TU RESET', title: 'Siguientes Laboratorios Recomendados', open: 'Abrir →' },
        pt: { kicker: 'CONTINUE SEU RESET', title: 'Próximos Laboratórios Recomendados', open: 'Abrir →' },
        de: { kicker: 'WEITERMACHEN (2 MIN.)', title: 'Empfohlene nächste Wellness-Labs', open: 'Öffnen →' },
        fr: { kicker: 'CONTINUER VOTRE RESET', title: 'Prochains Labos Recommandés', open: 'Ouvrir →' },
        id: { kicker: 'LANJUTKAN PEMULIHAN', title: 'Lab Rekomendasi Berikutnya', open: 'Buka →' },
        tr: { kicker: 'SIFIRLAMAYA DEVAM ET', title: 'Önerilen Sonraki 2 Dk Lablar', open: 'Aç →' },
        hi: { kicker: 'अगला 2-मिनट कदम', title: 'अनुशंसित अगले वेलनेस लैब', open: 'खोलें →' },
        ru: { kicker: 'ПРОДОЛЖИТЬ ПРАКТИКУ', title: 'Рекомендуемые следующие практики', open: 'Открыть →' }
    };

    function injectNextChainStyles() {
        if (document.getElementById('dbNextChainStyles')) return;
        var st = document.createElement('style');
        st.id = 'dbNextChainStyles';
        st.textContent = [
            '.db-next-chain{margin:18px 0 0;padding:16px;border-radius:16px;border:1px solid rgba(129,140,248,0.28);background:rgba(15,23,42,0.58);box-sizing:border-box;max-width:100%;overflow:hidden}',
            '.db-next-kicker{font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#a5b4fc;margin:0 0 4px}',
            '.db-next-title{font-size:0.98rem;font-weight:800;color:#f8fafc;margin:0 0 12px;line-height:1.35}',
            '.db-next-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}',
            '.db-next-card{display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-height:44px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.035);color:#f8fafc;text-decoration:none;box-sizing:border-box;transition:border-color 0.16s ease,background 0.16s ease}',
            '.db-next-card:hover{border-color:rgba(45,212,191,0.55);background:rgba(20,184,166,0.09)}',
            '.db-next-card strong{font-size:0.88rem;line-height:1.35;color:#f8fafc}',
            '.db-next-card span{font-size:0.78rem;line-height:1.4;color:#94a3b8}',
            '.db-next-cta{font-size:0.78rem;font-weight:700;color:#2dd4bf;margin-top:2px}'
        ].join('');
        document.head.appendChild(st);
    }

    var DEC2026_COMPANIONS = {
        focus: ['ai-prompt-fatigue-human-thinking-reset', 'second-screen-multitasking-dopamine-reset'],
        burnout: ['subscription-creep-financial-calm-audit', 'emotional-bandwidth-daily-capacity-gauge'],
        sleep: ['chronotype-peak-focus-window-mapper']
    };

    var FEATURED_2027_CALCULATORS = {
        focus: {
            slug: 'dopamine-menu-builder',
            emoji: '⚡',
            en: ['Personal Dopamine Menu Builder', 'Build a custom Starters, Mains & Desserts menu to stop boredom doomscrolling.'],
            ko: ['도파민 메뉴판 빌더', '심심할 때 릴스·쇼츠 대신 꺼내 쓰는 나만의 뇌 회복 메뉴판을 만드세요.'],
            zh: ['个人多巴胺菜单生成器', '制作开胃小菜、主菜与甜点清单，戒掉无聊时的无限刷屏。'],
            ja: ['パーソナル・ドーパミンメニュー作成', '退屈なスクロールを置き換える回復メニュー表をブラウザで作成。'],
            de: ['Persönliches Dopamin-Menü', 'Erstelle dein Anti-Doomscrolling-Menü für Low-Energy-Momente.'],
            fr: ['Menu Dopamine Personnel', 'Créez votre carte Entrées & Plats pour remplacer le scroll automatique.'],
            es: ['Creador de Menú de Dopamina', 'Crea tu menú personal para reemplazar el scroll infinito cuando estés agotado.'],
            pt: ['Criador de Menu de Dopamina', 'Monte seu cardápio pessoal para substituir o scroll infinito no tédio.']
        },
        burnout: {
            slug: 'workplace-burnout-recovery-timeline',
            emoji: '🌿',
            en: ['Workplace Burnout 14-Day Roadmap', 'Check 5 strain signals locally and copy a calm workload prioritization script.'],
            ko: ['직장 번아웃 14일 회복 로드맵', '업무 과부하 5대 신호를 점검하고 비방어적 업무 조율 스크립트를 복사하세요.'],
            zh: ['职场倦怠 14 天恢复路线图', '本地评估 5 项耗竭信号并复制温和的工作量沟通话术。'],
            ja: ['職場バーンアウト 14日間回復ロードマップ', '5つの消耗サインを確認し落ち着いた業務優先順位スクリプトを取得。'],
            de: ['Burnout 14-Tage-Erholungsplan', 'Prüfe 5 Belastungssignale lokal und kopiere ruhige Priorisierungsskripte.'],
            fr: ['Feuille de Route Burn-out 14 Jours', 'Évaluez 5 signaux de fatigue et copiez un script calme de priorisation.'],
            es: ['Plan de Recuperación Burnout 14 Días', 'Evalúa 5 señales de agotamiento laboral y copia un guion de límites sano.'],
            pt: ['Plano de Recuperação Burnout 14 Dias', 'Avalie 5 sinais de exaustão no trabalho e copie um roteiro de limites calmo.']
        },
        sleep: {
            slug: 'sleep-debt-recovery-calculator',
            emoji: '🌙',
            en: ['Sleep Debt & 4-Night Recovery Calculator', 'Calculate weekly sleep deficit and get a smooth 4-night circadian reset plan.'],
            ko: ['수면 부채 & 4일 생체리듬 회복 계산기', '주간 수면 부채를 계산하고 월요병 없는 4일 점진적 회복 일정을 확인하세요.'],
            zh: ['睡眠债务与 4 晚节律恢复计算器', '计算每周睡眠缺口并生成温和的 4 晚昼夜节律偿还方案。'],
            ja: ['睡眠負債＆4日間リカバリー計算機', '週間の睡眠負債と社会的時差ボケを計算し4夜の回復計画を作成。'],
            de: ['Schlafschuld & 4-Nächte-Erholungsrechner', 'Berechne dein Wochen-Schlafdefizit für einen sanften 4-Nächte-Reset.'],
            fr: ['Calculateur de Dette de Sommeil (4 Nuits)', 'Mesurez votre dette hebdomadaire et planifiez une récupération en 4 nuits.'],
            es: ['Calculadora de Deuda de Sueño', 'Calcula tu déficit semanal y obtén un plan circadiano suave de 4 noches.'],
            pt: ['Calculadora de Dívida de Sono', 'Calcule seu déficit semanal e monte um plano circadiano de 4 noites.']
        },
        anxiety: {
            slug: '2026-emotional-wrapped',
            emoji: '🪩',
            en: ['2026 Emotional Wrapped & Resilience Card', 'Review 5 emotional resilience shifts locally and save a 1080×1920 Wrapped PNG.'],
            ko: ['2026 감정 연말결산 (Emotional Wrapped)', '올해의 회복력과 경계 성장을 점검하고 공유용 1080×1920 PNG 카드를 저장하세요.'],
            zh: ['2026 情绪年度总结卡片', '回顾今年的心理韧性与边界成长，生成 1080×1920 分享卡片。'],
            ja: ['2026 感情の年末まとめカード', '今年のレジリエンスと境界線の成長を振り返り画像カードを保存。'],
            de: ['2026 Emotional Wrapped Karte', 'Reflektiere 5 Resilienz-Fortschritte und speichere deine Jahresrückblick-Karte.'],
            fr: ['Rétrospective Émotionnelle 2026', 'Faites le bilan de votre résilience 2026 et téléchargez votre carte PNG.'],
            es: ['Resumen Emocional 2026', 'Repasa tu resiliencia y límites del año en 60s y guarda tu tarjeta PNG.'],
            pt: ['Retrospectiva Emocional 2026', 'Revise sua resiliência e limites do ano e baixe seu cartão PNG.']
        },
        relationships: {
            slug: 'imposter-comparison-detox-calculator',
            emoji: '🪞',
            en: ['Comparison & Imposter Reality Detox', 'Measure feed-envy distortion and lock in one grounded competence fact locally.'],
            ko: ['SNS 비교 피로 & 가면증후군 현실 디톡스', '비교 왜곡 지수를 점검하고 나만의 객관적 성취 닻을 세워보세요.'],
            zh: ['社交比较与冒充者综合征排毒器', '量化动态信息流带来的自我怀疑并建立客观能力锚点。'],
            ja: ['SNS比較疲れ＆インポスター現実デトックス', '比較の歪みスコアを測定し客観的な自己効力アンカーを作成。'],
            de: ['Imposter- & Vergleichs-Realitäts-Detox', 'Miss Vergleichsverzerrung lokal und verankere deine reale Kompetenz.'],
            fr: ['Détox Comparaison Sociale & Imposteur', 'Mesurez la distorsion des réseaux et ancrez un fait réel de compétence.'],
            es: ['Detox de Comparación Social e Impostor', 'Mide la distorsión de las redes y ancla un logro real en local.'],
            pt: ['Detox de Comparação Social e Impostor', 'Meça a distorção das redes sociais e ancore um fato real de competência.']
        }
    };

    function renderNextLabChain(data, slug, loc) {
        var resultCard = document.getElementById('resultCard');
        if (!resultCard || !data || !data[slug]) return;
        var curCat = data[slug].cat;
        if (!curCat) return;
        var siblings = [];
        var keys = Object.keys(data);
        for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            if (data[k] && data[k].cat === curCat) siblings.push(k);
        }
        var idx = siblings.indexOf(slug);
        if (idx === -1 || siblings.length < 2) return;
        var picks = [];
        for (var step = 1; step <= Math.min(3, siblings.length - 1); step++) {
            picks.push(siblings[(idx + step) % siblings.length]);
        }
        var featList = DEC2026_COMPANIONS[curCat];
        if (featList && featList.length && picks.length === 3) {
            var featSlug = featList[idx % featList.length];
            if (featSlug !== slug && data[featSlug] && picks.indexOf(featSlug) === -1) {
                picks[2] = featSlug;
            }
        }

        injectNextChainStyles();
        var wrap = document.getElementById('nextLabChain');
        if (!wrap) {
            wrap = document.createElement('section');
            wrap.id = 'nextLabChain';
            wrap.className = 'db-next-chain';
            wrap.setAttribute('data-bm-next-chain', '1');
            resultCard.appendChild(wrap);
        }
        var hdr = NEXT_CHAIN_I18N[loc] || NEXT_CHAIN_I18N.en;
        wrap.setAttribute('aria-label', hdr.title);
        wrap.textContent = '';

        var kEl = document.createElement('p');
        kEl.className = 'db-next-kicker';
        kEl.textContent = hdr.kicker;
        var tEl = document.createElement('h3');
        tEl.className = 'db-next-title';
        tEl.textContent = hdr.title;
        var grid = document.createElement('div');
        grid.className = 'db-next-grid';

        for (var p = 0; p < picks.length; p++) {
            var toSlug = picks[p];
            var entry = data[toSlug];
            var pair = Array.isArray(entry[loc]) ? entry[loc] : (Array.isArray(entry.en) ? entry.en : [toSlug, '']);
            var a = document.createElement('a');
            a.className = 'db-next-card';
            a.href = loc === 'en' ? ('/portal/tools/' + toSlug + '.html') : ('/portal/tools/' + toSlug + '.html?lang=' + loc);
            a.setAttribute('data-chain-slug', toSlug);
            var stEl = document.createElement('strong');
            stEl.textContent = (entry.emoji ? entry.emoji + ' ' : '') + pair[0];
            var spEl = document.createElement('span');
            spEl.textContent = pair[1] || '';
            var ctaEl = document.createElement('div');
            ctaEl.className = 'db-next-cta';
            ctaEl.textContent = hdr.open;
            a.appendChild(stEl);
            a.appendChild(spEl);
            a.appendChild(ctaEl);
            (function(targetSlug) {
                a.addEventListener('click', function() {
                    sendEvent('wellness_tool_chain_click', {
                        event_category: 'engagement',
                        from_slug: slug,
                        to_slug: targetSlug,
                        category: curCat
                    });
                });
            })(toSlug);
            grid.appendChild(a);
        }

        var featCalc = FEATURED_2027_CALCULATORS[curCat];
        if (featCalc && featCalc.slug !== slug) {
            var fcPair = Array.isArray(featCalc[loc]) ? featCalc[loc] : featCalc.en;
            var fa = document.createElement('a');
            fa.className = 'db-next-card';
            fa.href = loc === 'en' ? ('/portal/tools/' + featCalc.slug + '.html') : ('/portal/tools/' + featCalc.slug + '.html?lang=' + loc);
            fa.setAttribute('data-chain-slug', featCalc.slug);
            var fst = document.createElement('strong');
            fst.textContent = featCalc.emoji + ' ' + fcPair[0];
            var fsp = document.createElement('span');
            fsp.textContent = fcPair[1];
            var fcta = document.createElement('div');
            fcta.className = 'db-next-cta';
            fcta.textContent = hdr.open;
            fa.appendChild(fst);
            fa.appendChild(fsp);
            fa.appendChild(fcta);
            fa.addEventListener('click', function() {
                sendEvent('wellness_tool_chain_click', {
                    event_category: 'engagement',
                    from_slug: slug,
                    to_slug: featCalc.slug,
                    category: curCat
                });
            });
            grid.appendChild(fa);
        }

        wrap.appendChild(kEl);
        wrap.appendChild(tEl);
        wrap.appendChild(grid);
    }

    function applyToolLeads(slug, loc) {
        if (!slug) return;
        localizeToolBridgeCards(leadsCache, loc);
        function apply(data) {
            if (getLocale() !== loc) return;
            localizeToolBridgeCards(data, loc);
            if (!data || !data[slug]) return;
            var raw = data[slug][loc];
            var titleText = Array.isArray(raw) ? raw[0] : '';
            var leadText = Array.isArray(raw) ? raw[1] : (typeof raw === 'string' ? raw : '');

            if (TOOL_CHROME_I18N[loc]) {
                if (titleText) {
                    var h1El = document.querySelector('[data-i18n="heroTitle"]');
                    var curH1 = h1El ? (h1El.textContent || '').trim() : '';
                    if (h1El && /^[A-Za-z0-9\s&().,:'’–—/-]+$/.test(curH1) && !FOREIGN_LATIN_RE.test(curH1)) {
                        h1El.textContent = titleText;
                    }
                    var curDocTitle = (document.title || '').trim();
                    if (/^[A-Za-z0-9\s&().,:'’–—|/+-]+$/.test(curDocTitle) && !FOREIGN_LATIN_RE.test(curDocTitle)) {
                        document.title = titleText + ' | DopaBrain';
                    }
                }
                if (leadText) {
                    var leadEl = document.querySelector('[data-i18n="heroLead"]');
                    if (leadEl && EN_LEAD_RE.test((leadEl.textContent || '').trim())) {
                        leadEl.textContent = leadText;
                    }
                    var metaEl = document.querySelector('meta[name="description"]');
                    if (metaEl && EN_LEAD_RE.test((metaEl.getAttribute('content') || '').trim())) {
                        metaEl.setAttribute('content', leadText);
                    }
                }
            }
            renderNextLabChain(data, slug, loc);
        }
        if (leadsCache) {
            apply(leadsCache);
            return;
        }
        if (!leadsPromise && typeof window.fetch === 'function') {
            leadsPromise = window.fetch('/portal/js/wellness-lab-leads.json')
                .then(function(r) { return r.ok ? r.json() : null; })
                .then(function(d) { leadsCache = d; return d; })
                .catch(function() { return null; });
        }
        if (leadsPromise) leadsPromise.then(apply);
    }

    function initToolChromeI18n() {
        var slug = getToolSlug();
        if (!slug) return;
        function applyChrome() {
            var loc = getLocale();
            var pack = TOOL_CHROME_I18N[loc];
            if (pack) {
                var els = document.querySelectorAll('[data-i18n]');
                for (var i = 0; i < els.length; i++) {
                    var el = els[i];
                    var key = el.getAttribute('data-i18n');
                    if (!pack[key] || el.tagName === 'META') continue;
                    var cur = (el.textContent || '').trim();
                    if (EN_CHROME_RE.test(cur) || (WORK_KEYS[key] && EN_WORK_RE.test(cur))) {
                        el.textContent = pack[key];
                    }
                }
            }
            applyToolLeads(slug, loc);
        }
        applyChrome();
        window.setTimeout(applyChrome, 50);
        if (typeof window.MutationObserver === 'function') {
            var obs = new window.MutationObserver(function() {
                window.setTimeout(applyChrome, 0);
            });
            obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
    }

    function initToolCalmPacer() {
        var slug = getToolSlug();
        if (!slug || !document.getElementById('resultCard')) return;
        if (document.querySelector('script[src*="/portal/js/tool-calm-pacer.js"]')) return;
        var sc = document.createElement('script');
        sc.src = '/portal/js/tool-calm-pacer.js';
        sc.defer = true;
        document.body.appendChild(sc);
    }

    var MID_JUMP_I18N = {
        en: { kicker: 'FREE INTERACTIVE COMPANION', lab: '225 Free Labs →' },
        ko: { kicker: '무료 인터랙티브 실습 도구', lab: '225개 무료 랩 →' },
        zh: { kicker: '免费互动配套工具', lab: '225个免费工具 →' },
        ja: { kicker: '無料インタラクティブツール', lab: '無料225ラボ →' },
        es: { kicker: 'HERRAMIENTA INTERACTIVA GRATIS', lab: '225 Labos Gratis →' },
        pt: { kicker: 'FERRAMENTA INTERATIVA GRÁTIS', lab: '225 Labos Grátis →' },
        de: { kicker: 'KOSTENLOSES INTERAKTIVES TOOL', lab: '225 Gratis-Labs →' },
        fr: { kicker: 'OUTIL INTERACTIF GRATUIT', lab: '225 Labos Gratuits →' },
        id: { kicker: 'ALAT INTERAKTIF GRATIS', lab: '225 Lab Gratis →' },
        tr: { kicker: 'ÜCRETSİZ ETKİLEŞİMLİ ARAÇ', lab: '225 Ücretsiz Lab →' },
        hi: { kicker: 'मुफ़्त इंटरैक्टिव टूल', lab: '225 मुफ़्त लैब →' },
        ru: { kicker: 'БЕСПЛАТНЫЙ ИНТЕРАКТИВНЫЙ ИНСТРУМЕНТ', lab: '225 практик →' }
    };

    function initMidArticleToolJump() {
        if (!/^\/portal\/blog\//i.test(window.location.pathname || '')) return;
        if (document.querySelector('[data-bm-mid-jump="1"]')) return;
        var bridge = document.querySelector('.bm-tool-bridge[data-bm-tool-bridge="1"]');
        if (!bridge) return;
        var cta = bridge.querySelector('a.bm-tool-bridge-cta');
        var h3 = bridge.querySelector('h3');
        if (!cta || !h3) return;
        var href = cta.getAttribute('href') || '';
        if (!href) return;

        var container = document.querySelector('article') || document.querySelector('main') || bridge.parentNode;
        if (!container) return;
        var headings = container.querySelectorAll('h2');
        if (!headings || headings.length < 3) return;
        var anchorH2 = headings[1];
        if (!anchorH2 || !anchorH2.parentNode) return;
        // Skip if the bottom bridge is already above anchorH2
        if (!(anchorH2.compareDocumentPosition(bridge) & 4)) return;

        var loc = getLocale();
        var pack = MID_JUMP_I18N[loc] || MID_JUMP_I18N.en;
        var kind = bridge.getAttribute('data-tool-slug') || bridge.getAttribute('data-bm-bridge-kind') || 'wellness';
        var labHref = loc === 'en' ? '/portal/tools/wellness-lab.html' : ('/portal/tools/wellness-lab.html?lang=' + loc);

        var bar = document.createElement('aside');
        bar.id = 'bmMidJump';
        bar.className = 'bm-mid-jump';
        bar.setAttribute('data-bm-mid-jump', '1');
        bar.setAttribute('data-tool-slug', kind);
        bar.setAttribute('aria-label', (h3.textContent || '').trim());

        var copy = document.createElement('div');
        copy.className = 'bm-mid-jump-copy';
        var kicker = document.createElement('span');
        kicker.className = 'bm-mid-jump-kicker';
        kicker.textContent = pack.kicker;
        var title = document.createElement('strong');
        title.className = 'bm-mid-jump-title';
        title.textContent = (h3.textContent || '').trim();
        copy.appendChild(kicker);
        copy.appendChild(title);

        var actions = document.createElement('div');
        actions.className = 'bm-mid-jump-actions';
        var primary = document.createElement('a');
        primary.className = 'bm-mid-jump-cta';
        primary.href = href;
        primary.textContent = (cta.textContent || '').trim() || 'Open Tool →';
        primary.addEventListener('click', function() {
            sendEvent('blog_mid_tool_cta_click', {
                event_category: 'engagement',
                bridge_kind: kind,
                surface: 'blog_mid_jump',
                link_url: href
            });
        });

        var secondary = document.createElement('a');
        secondary.className = 'bm-mid-jump-lab';
        secondary.href = labHref;
        secondary.textContent = pack.lab;
        secondary.addEventListener('click', function() {
            sendEvent('blog_mid_tool_cta_click', {
                event_category: 'engagement',
                bridge_kind: 'wellness-lab',
                surface: 'blog_mid_jump',
                link_url: labHref
            });
        });

        actions.appendChild(primary);
        actions.appendChild(secondary);
        bar.appendChild(copy);
        bar.appendChild(actions);

        anchorH2.parentNode.insertBefore(bar, anchorH2);

        observeHalfVisible(bar, function() {
            sendEvent('blog_mid_tool_cta_view', {
                event_category: 'engagement',
                bridge_kind: kind,
                surface: 'blog_mid_jump'
            });
        });
    }

    var SHARE_BAR_I18N = {
        en: { kicker: 'SAVE OR SHARE THIS GUIDE', title: 'Found this helpful? Pass it to someone who needs it', copy: 'Copy Link', copied: 'Copied!', share: 'Share', x: 'Share on X' },
        ko: { kicker: '가이드 저장 · 공유하기', title: '도움이 되었다면 필요한 지인에게 가볍게 공유해 보세요', copy: '링크 복사', copied: '복사됨!', share: '공유하기', x: 'X에 공유' },
        zh: { kicker: '保存或分享本指南', title: '如果对你有帮助，欢迎分享给有需要的朋友', copy: '复制链接', copied: '已复制!', share: '分享', x: '分享到 X' },
        ja: { kicker: '保存・シェアする', title: '役に立ったら必要な人にもそっと共有しませんか', copy: 'リンクをコピー', copied: 'コピー済み!', share: '共有する', x: 'Xで共有' },
        es: { kicker: 'GUARDA O COMPARTE', title: '¿Te resultó útil? Compártelo con alguien que lo necesite', copy: 'Copiar enlace', copied: '¡Copiado!', share: 'Compartir', x: 'Compartir en X' },
        pt: { kicker: 'SALVE OU COMPARTILHE', title: 'Achou útil? Envie para alguém que possa precisar hoje', copy: 'Copiar link', copied: 'Copiado!', share: 'Compartilhar', x: 'Compartilhar no X' },
        de: { kicker: 'MERKEN ODER TEILEN', title: 'Hilfreich gefunden? Teile diesen Leitfaden direkt weiter', copy: 'Link kopieren', copied: 'Kopiert!', share: 'Teilen', x: 'Auf X teilen' },
        fr: { kicker: 'ENREGISTRER OU PARTAGER', title: 'Ce guide vous aide ? Partagez-le à quelqu’un qui en a besoin', copy: 'Copier le lien', copied: 'Copié !', share: 'Partager', x: 'Partager sur X' },
        id: { kicker: 'SIMPAN ATAU BAGIKAN', title: 'Bermanfaat? Bagikan panduan ini ke teman yang membutuhkan', copy: 'Salin Tautan', copied: 'Tersalin!', share: 'Bagikan', x: 'Bagikan ke X' },
        tr: { kicker: 'KAYDET VEYA PAYLAŞ', title: 'Faydalı bulduysanız ihtiyacı olan biriyle paylaşın', copy: 'Bağlantıyı Kopyala', copied: 'Kopyalandı!', share: 'Paylaş', x: 'X’te Paylaş' },
        hi: { kicker: 'सहेजें या साझा करें', title: 'उपयोगी लगा? इसे किसी ऐसे व्यक्ति के साथ साझा करें जिसे इसकी ज़रूरत हो', copy: 'लिंक कॉपी करें', copied: 'कॉपी हो गया!', share: 'शेयर करें', x: 'X पर साझा करें' },
        ru: { kicker: 'СОХРАНИТЬ ИЛИ ПОДЕЛИТЬСЯ', title: 'Полезный разбор? Отправьте ссылку тому, кому это сейчас важно', copy: 'Копировать ссылку', copied: 'Скопировано!', share: 'Поделиться', x: 'Поделиться в X' }
    };

    function copyTextSafe(text, onDone) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(onDone, function() {
                fallbackCopy(text, onDone);
            });
            return;
        }
        fallbackCopy(text, onDone);
    }

    function fallbackCopy(text, onDone) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            if (typeof onDone === 'function') onDone();
        } catch (e) {}
    }

    function initShareBar() {
        var pathName = window.location.pathname || '';
        if (!/^\/portal\/blog\//i.test(pathName)) return;
        if (/\/(?:index\.html)?$/i.test(pathName)) return;
        if (document.querySelector('[data-bm-share-bar="1"]')) return;

        var loc = getLocale();
        var pack = SHARE_BAR_I18N[loc] || SHARE_BAR_I18N.en;
        var baseUrl = window.location.origin + pathName;
        var shareUrl = baseUrl + '?utm_source=reader_share&utm_medium=social&utm_campaign=blog_share';

        var bar = document.createElement('section');
        bar.id = 'bmShareBar';
        bar.className = 'bm-share-bar';
        bar.setAttribute('data-bm-share-bar', '1');
        bar.setAttribute('aria-label', pack.kicker);

        var copyDiv = document.createElement('div');
        copyDiv.className = 'bm-share-copy';
        var kicker = document.createElement('span');
        kicker.className = 'bm-share-kicker';
        kicker.textContent = pack.kicker;
        var title = document.createElement('strong');
        title.className = 'bm-share-title';
        title.textContent = pack.title;
        copyDiv.appendChild(kicker);
        copyDiv.appendChild(title);

        var actions = document.createElement('div');
        actions.className = 'bm-share-actions';

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'bm-share-btn';
        copyBtn.textContent = pack.copy;
        copyBtn.addEventListener('click', function() {
            copyTextSafe(shareUrl, function() {
                copyBtn.textContent = pack.copied;
                copyBtn.classList.add('is-copied');
                window.setTimeout(function() {
                    copyBtn.textContent = pack.copy;
                    copyBtn.classList.remove('is-copied');
                }, 2200);
            });
            sendEvent('blog_share_click', {
                event_category: 'engagement',
                share_method: 'copy',
                surface: 'blog_share_bar'
            });
        });
        actions.appendChild(copyBtn);

        if (typeof navigator.share === 'function') {
            var nativeBtn = document.createElement('button');
            nativeBtn.type = 'button';
            nativeBtn.className = 'bm-share-btn';
            nativeBtn.textContent = pack.share;
            nativeBtn.addEventListener('click', function() {
                try {
                    navigator.share({ title: document.title || '', url: shareUrl }).catch(function() {});
                } catch (e) {}
                sendEvent('blog_share_click', {
                    event_category: 'engagement',
                    share_method: 'native',
                    surface: 'blog_share_bar'
                });
            });
            actions.appendChild(nativeBtn);
        }

        var xLink = document.createElement('a');
        xLink.className = 'bm-share-btn';
        xLink.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(document.title || 'DopaBrain') + '&url=' + encodeURIComponent(shareUrl);
        xLink.target = '_blank';
        xLink.rel = 'noopener noreferrer';
        xLink.textContent = pack.x;
        xLink.addEventListener('click', function() {
            sendEvent('blog_share_click', {
                event_category: 'engagement',
                share_method: 'x',
                surface: 'blog_share_bar'
            });
        });
        actions.appendChild(xLink);

        var waLink = document.createElement('a');
        waLink.className = 'bm-share-btn is-whatsapp';
        waLink.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent((document.title || 'DopaBrain') + ' ' + shareUrl);
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.textContent = 'WhatsApp';
        waLink.addEventListener('click', function() {
            sendEvent('blog_share_click', {
                event_category: 'engagement',
                share_method: 'whatsapp',
                surface: 'blog_share_bar'
            });
        });
        actions.appendChild(waLink);

        var thLink = document.createElement('a');
        thLink.className = 'bm-share-btn is-threads';
        thLink.href = 'https://www.threads.net/intent/post?text=' + encodeURIComponent((document.title || 'DopaBrain') + ' ' + shareUrl);
        thLink.target = '_blank';
        thLink.rel = 'noopener noreferrer';
        thLink.textContent = 'Threads';
        thLink.addEventListener('click', function() {
            sendEvent('blog_share_click', {
                event_category: 'engagement',
                share_method: 'threads',
                surface: 'blog_share_bar'
            });
        });
        actions.appendChild(thLink);

        bar.appendChild(copyDiv);
        bar.appendChild(actions);

        var anchor = document.querySelector('.curated-resources-card[data-bm-curated="1"]') || document.querySelector('footer');
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(bar, anchor);
        } else {
            var host = document.querySelector('article') || document.querySelector('main') || document.body;
            if (host) host.appendChild(bar);
        }
    }

    var NEXT_GUIDES_I18N = {
        en: { kicker: 'KEEP EXPLORING', title: 'Related Guides in This Series', read: 'Read Guide →' },
        ko: { kicker: '이어서 읽기', title: '같은 주제 추천 가이드', read: '가이드 읽기 →' },
        zh: { kicker: '延伸阅读', title: '同主题深度指南推荐', read: '阅读指南 →' },
        ja: { kicker: 'あわせて読む', title: '関連テーマのおすすめガイド', read: 'ガイドを読む →' },
        es: { kicker: 'SIGUE LEYENDO', title: 'Guías Relacionadas en Español', read: 'Leer guía →' },
        pt: { kicker: 'CONTINUE LENDO', title: 'Guias Relacionados em Português', read: 'Ler guia →' },
        de: { kicker: 'WEITERLESEN', title: 'Passende Guides auf Deutsch', read: 'Guide lesen →' },
        fr: { kicker: 'POUR ALLER PLUS LOIN', title: 'Guides Associés en Français', read: 'Lire le guide →' },
        id: { kicker: 'BACAAN LANJUTAN', title: 'Panduan Terkait Lainnya', read: 'Baca Panduan →' },
        tr: { kicker: 'OKUMAYA DEVAM ET', title: 'İlgili Rehberler', read: 'Rehbere Git →' },
        hi: { kicker: 'आगे पढ़ें', title: 'इसी विषय से जुड़े अन्य गाइड', read: 'गाइड पढ़ें →' },
        ru: { kicker: 'ЧИТАТЬ ДАЛЬШЕ', title: 'Похожие руководства по теме', read: 'Открыть разбор →' }
    };

    var guidesIndexPromise = null;

    function initNextGuides() {
        var pathName = window.location.pathname || '';
        if (!/^\/portal\/blog\//i.test(pathName)) return;
        if (/\/(?:index\.html)?$/i.test(pathName)) return;
        if (document.querySelector('[data-bm-next-guides="1"]')) return;
        if (typeof window.fetch !== 'function') return;

        var curRel = pathName.replace(/^\/portal\/blog\//i, '');
        var loc = getLocale();
        var pack = NEXT_GUIDES_I18N[loc] || NEXT_GUIDES_I18N.en;

        if (!guidesIndexPromise) {
            guidesIndexPromise = window.fetch('/portal/js/focused-guides-index.json')
                .then(function(r) { return r.ok ? r.json() : null; })
                .catch(function() { return null; });
        }

        guidesIndexPromise.then(function(list) {
            if (!Array.isArray(list) || !list.length) return;
            if (document.querySelector('[data-bm-next-guides="1"]')) return;

            var curItem = null;
            for (var i = 0; i < list.length; i++) {
                if (list[i] && list[i].u === curRel) {
                    curItem = list[i];
                    break;
                }
            }
            var curGroup = curItem ? curItem.g : '';
            var sameLoc = [];
            var enFallback = [];
            for (var j = 0; j < list.length; j++) {
                var item = list[j];
                if (!item || item.u === curRel) continue;
                if (item.l === loc) sameLoc.push(item);
                else if (item.l === 'en') enFallback.push(item);
            }

            var picks = [];
            var seen = {};
            function addFrom(arr, matchGroup) {
                for (var k = 0; k < arr.length && picks.length < 3; k++) {
                    var it = arr[k];
                    if (seen[it.u]) continue;
                    if (matchGroup && curGroup && it.g !== curGroup) continue;
                    seen[it.u] = 1;
                    picks.push(it);
                }
            }
            addFrom(sameLoc, true);
            addFrom(sameLoc, false);
            if (picks.length < 3) addFrom(enFallback, true);
            if (picks.length < 3) addFrom(enFallback, false);
            if (!picks.length) return;

            var sec = document.createElement('section');
            sec.id = 'bmNextGuides';
            sec.className = 'bm-next-guides';
            sec.setAttribute('data-bm-next-guides', '1');
            sec.setAttribute('aria-label', pack.title);

            var kickerEl = document.createElement('span');
            kickerEl.className = 'bm-ng-kicker';
            kickerEl.textContent = pack.kicker;
            var titleEl = document.createElement('h3');
            titleEl.className = 'bm-ng-title';
            titleEl.textContent = pack.title;

            var grid = document.createElement('div');
            grid.className = 'bm-ng-grid';

            for (var p = 0; p < picks.length; p++) {
                var gItem = picks[p];
                var a = document.createElement('a');
                a.className = 'bm-ng-card';
                a.href = '/portal/blog/' + gItem.u;
                a.setAttribute('data-ng-path', gItem.u);

                var ct = document.createElement('span');
                ct.className = 'bm-ng-card-title';
                ct.textContent = gItem.t;

                var cc = document.createElement('span');
                cc.className = 'bm-ng-card-cta';
                cc.textContent = pack.read;

                a.appendChild(ct);
                a.appendChild(cc);
                (function(targetItem) {
                    a.addEventListener('click', function() {
                        sendEvent('blog_related_guide_click', {
                            event_category: 'engagement',
                            to_path: targetItem.u,
                            topic_group: targetItem.g,
                            surface: 'blog_next_guides'
                        });
                    });
                })(gItem);
                grid.appendChild(a);
            }

            sec.appendChild(kickerEl);
            sec.appendChild(titleEl);
            sec.appendChild(grid);

            var shareBar = document.getElementById('bmShareBar');
            if (shareBar && shareBar.parentNode) {
                shareBar.parentNode.insertBefore(sec, shareBar.nextSibling);
                return;
            }
            var anchor = document.querySelector('.curated-resources-card[data-bm-curated="1"]') || document.querySelector('footer');
            if (anchor && anchor.parentNode) {
                anchor.parentNode.insertBefore(sec, anchor);
            } else {
                var host = document.querySelector('article') || document.querySelector('main') || document.body;
                if (host) host.appendChild(sec);
            }
        });
    }

    var TOC_I18N = {
        en: { title: 'Table of Contents', open: 'Show', close: 'Hide' },
        ko: { title: '목차 (바로가기)', open: '펼치기', close: '접기' },
        zh: { title: '本文目录', open: '展开', close: '收起' },
        hi: { title: 'विषय सूची', open: 'दिखाएँ', close: 'छिपाएँ' },
        ru: { title: 'Содержание статьи', open: 'Открыть', close: 'Скрыть' },
        ja: { title: '目次（セクション移動）', open: '開く', close: '閉じる' },
        es: { title: 'Tabla de Contenidos', open: 'Mostrar', close: 'Ocultar' },
        pt: { title: 'Índice do Artigo', open: 'Mostrar', close: 'Ocultar' },
        id: { title: 'Daftar Isi', open: 'Tampilkan', close: 'Sembunyikan' },
        tr: { title: 'İçindekiler', open: 'Göster', close: 'Gizle' },
        de: { title: 'Inhaltsverzeichnis', open: 'Anzeigen', close: 'Ausblenden' },
        fr: { title: 'Sommaire de l’article', open: 'Afficher', close: 'Masquer' }
    };

    function initReadingProgressAndToc() {
        var pathName = window.location.pathname || '';
        if (!/^\/portal\/blog\//i.test(pathName) || /\/(?:index\.html)?$/i.test(pathName)) return;

        if (!document.getElementById('bmReadProgress')) {
            var bar = document.createElement('div');
            bar.id = 'bmReadProgress';
            bar.className = 'bm-read-progress';
            bar.setAttribute('aria-hidden', 'true');
            if (document.body) document.body.appendChild(bar);
            var updateProg = function() {
                var docEl = document.documentElement;
                var scrollTop = window.scrollY || docEl.scrollTop || 0;
                var max = (docEl.scrollHeight || 0) - (window.innerHeight || 0);
                var pct = max > 0 ? Math.max(0, Math.min(100, (scrollTop / max) * 100)) : 0;
                bar.style.width = pct.toFixed(1) + '%';
            };
            window.addEventListener('scroll', updateProg, { passive: true });
            updateProg();
        }

        if (document.getElementById('bmToc') || document.querySelector('[data-bm-toc="1"]')) return;
        var scope = document.querySelector('article') || document.querySelector('main') || document.body;
        if (!scope) return;
        var rawH2 = scope.querySelectorAll('h2');
        var headings = [];
        for (var i = 0; i < rawH2.length; i++) {
            var h = rawH2[i];
            if (h.closest && h.closest('.curated-resources-card, .indexing-quick-rail, #bmToolBridge, #bmQuickCheck, #bmShareBar, #bmNextGuides, [data-bm-next-guides="1"]')) continue;
            if ((h.textContent || '').trim()) headings.push(h);
        }
        if (headings.length < 3) return;

        var loc = getLocale();
        var pack = TOC_I18N[loc] || TOC_I18N.en;
        var nav = document.createElement('nav');
        nav.id = 'bmToc';
        nav.className = 'bm-toc';
        nav.setAttribute('data-bm-toc', '1');
        nav.setAttribute('aria-label', pack.title);

        var toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'bm-toc-toggle';
        var startOpen = window.innerWidth >= 768;
        toggle.setAttribute('aria-expanded', startOpen ? 'true' : 'false');
        var tTitle = document.createElement('span');
        tTitle.textContent = pack.title;
        var tState = document.createElement('span');
        tState.className = 'bm-toc-state';
        tState.textContent = startOpen ? pack.close : pack.open;
        toggle.appendChild(tTitle);
        toggle.appendChild(tState);

        var list = document.createElement('ol');
        list.className = 'bm-toc-list';
        list.hidden = !startOpen;

        for (var j = 0; j < headings.length; j++) {
            (function(hEl, idx) {
                if (!hEl.id) hEl.id = 'sec-' + (idx + 1);
                var li = document.createElement('li');
                var a = document.createElement('a');
                a.className = 'bm-toc-link';
                a.href = '#' + hEl.id;
                a.textContent = (idx + 1) + '. ' + (hEl.textContent || '').trim();
                a.addEventListener('click', function() {
                    sendEvent('blog_toc_jump', {
                        event_category: 'engagement',
                        locale: loc,
                        heading_index: idx + 1,
                        surface: 'blog_toc'
                    });
                });
                li.appendChild(a);
                list.appendChild(li);
            })(headings[j], j);
        }

        toggle.addEventListener('click', function() {
            var expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            list.hidden = expanded;
            tState.textContent = expanded ? pack.open : pack.close;
        });

        nav.appendChild(toggle);
        nav.appendChild(list);
        var introEnd = findIntroEnd(scope);
        if (introEnd) introEnd.parentNode.insertBefore(nav, introEnd.nextSibling);
        else headings[0].parentNode.insertBefore(nav, headings[0]);
    }

    // Static labels left in English on translated articles. Only these known English strings are replaced, so page copy stays.
    var STATIC_LABEL_I18N = {
        ".skip-link": {"ko": "본문으로 바로가기", "zh": "跳到正文", "hi": "मुख्य सामग्री पर जाएँ", "ru": "Перейти к содержанию", "ja": "本文へ移動", "es": "Ir al contenido principal", "pt": "Ir para o conteúdo principal", "id": "Langsung ke konten utama", "tr": "Ana içeriğe geç", "de": "Zum Hauptinhalt springen", "fr": "Aller au contenu principal"},
        ".curated-badge": {"ko": "추천 도서", "zh": "推荐阅读", "hi": "सुझाई गई किताबें", "ru": "Рекомендуем прочитать", "ja": "おすすめの本", "es": "Lecturas recomendadas", "pt": "Leituras recomendadas", "id": "Rekomendasi buku", "tr": "Önerilen kitaplar", "de": "Lesetipps", "fr": "Lectures conseillées"},
        ".curated-title": {"ko": "함께 읽을 책 (영문)", "zh": "延伸阅读书籍（英文）", "hi": "आगे पढ़ने के लिए किताबें (अंग्रेज़ी)", "ru": "Книги по теме (на английском)", "ja": "あわせて読みたい本（英語）", "es": "Libros sobre el tema (en inglés)", "pt": "Livros sobre o tema (em inglês)", "id": "Buku terkait (bahasa Inggris)", "tr": "Konuyla ilgili kitaplar (İngilizce)", "de": "Bücher zum Thema (auf Englisch)", "fr": "Livres sur le sujet (en anglais)"},
        ".curated-disclosure": {"ko": "편집자 안내: 이 주제와 관련해 고른 책입니다. Amazon 링크는 제휴 링크(dopabrain-20)이며, 구매하시면 추가 비용 없이 DopaBrain이 수수료를 받을 수 있습니다.", "zh": "编辑说明：以上为与本主题相关的精选书籍。Amazon 链接为联盟链接（dopabrain-20），您通过链接购买时，DopaBrain 可能获得佣金，您无需额外付费。", "hi": "संपादकीय नोट: ये किताबें इस विषय के अनुसार चुनी गई हैं। Amazon लिंक एफ़िलिएट लिंक (dopabrain-20) हैं। इनसे खरीदने पर DopaBrain को कमीशन मिल सकता है, आपको कोई अतिरिक्त शुल्क नहीं देना होता।", "ru": "От редакции: книги подобраны по теме статьи. Ссылки на Amazon партнёрские (dopabrain-20): при покупке DopaBrain может получить комиссию, для вас цена не меняется.", "ja": "編集部より：このテーマに関連する本を選びました。Amazonのリンクはアフィリエイトリンク（dopabrain-20）です。購入されるとDopaBrainが手数料を受け取ることがありますが、追加費用はかかりません。", "es": "Nota editorial: libros elegidos por su relación con este tema. Los enlaces de Amazon son de afiliado (dopabrain-20): si compras, DopaBrain puede recibir una comisión sin coste adicional para ti.", "pt": "Nota editorial: livros escolhidos pela relação com este tema. Os links da Amazon são de afiliado (dopabrain-20): se você comprar, o DopaBrain pode receber uma comissão, sem custo adicional para você.", "id": "Catatan redaksi: buku dipilih karena berkaitan dengan topik ini. Tautan Amazon adalah tautan afiliasi (dopabrain-20). Jika Anda membeli, DopaBrain dapat menerima komisi tanpa biaya tambahan bagi Anda.", "tr": "Editör notu: Kitaplar bu konuyla ilgili olduğu için seçildi. Amazon bağlantıları satış ortaklığı bağlantısıdır (dopabrain-20). Satın alırsanız DopaBrain komisyon alabilir, size ek maliyeti olmaz.", "de": "Hinweis der Redaktion: Die Bücher wurden passend zum Thema ausgewählt. Die Amazon-Links sind Affiliate-Links (dopabrain-20). Bei einem Kauf kann DopaBrain eine Provision erhalten, für dich entstehen keine Mehrkosten.", "fr": "Note de la rédaction : ces livres ont été choisis pour leur lien avec le sujet. Les liens Amazon sont des liens affiliés (dopabrain-20) : en cas d’achat, DopaBrain peut percevoir une commission, sans frais supplémentaires pour vous."},
        ".curated-ext-pill": {"ko": "Amazon에서 보기 ↗", "zh": "在 Amazon 查看 ↗", "hi": "Amazon पर देखें ↗", "ru": "Смотреть на Amazon ↗", "ja": "Amazonで見る ↗", "es": "Ver en Amazon ↗", "pt": "Ver na Amazon ↗", "id": "Lihat di Amazon ↗", "tr": "Amazon’da gör ↗", "de": "Bei Amazon ansehen ↗", "fr": "Voir sur Amazon ↗"},
        "#indexing-followup-title": {"ko": "DopaBrain에서 이어 보기", "zh": "继续探索 DopaBrain", "hi": "DopaBrain पर आगे देखें", "ru": "Продолжите на DopaBrain", "ja": "DopaBrainで続ける", "es": "Sigue en DopaBrain", "pt": "Continue no DopaBrain", "id": "Lanjutkan di DopaBrain", "tr": "DopaBrain’de devam edin", "de": "Weiter bei DopaBrain", "fr": "Continuez sur DopaBrain"},
        "#indexing-quick-rail-title": {"ko": "바로 해 볼 도구", "zh": "快速入口", "hi": "तुरंत आज़माएँ", "ru": "Попробуйте сейчас", "ja": "すぐ試せるツール", "es": "Prueba ahora", "pt": "Experimente agora", "id": "Coba sekarang", "tr": "Hemen deneyin", "de": "Direkt ausprobieren", "fr": "À essayer maintenant"}
    };
    var STATIC_LABEL_EN = /^(?:Skip to|RECOMMENDED|Curated |Editorial note:|View on Amazon|Continue with DopaBrain|Quick next paths)/;
    function localizeStaticLabels() {
        if (!/^\/portal\/blog\//i.test(window.location.pathname || '')) return;
        var loc = getLocale();
        if (loc === 'en') return;
        Object.keys(STATIC_LABEL_I18N).forEach(function(selector) {
            var text = STATIC_LABEL_I18N[selector][loc];
            if (!text) return;
            document.querySelectorAll(selector).forEach(function(el) {
                if (el.children.length || !STATIC_LABEL_EN.test((el.textContent || '').trim())) return;
                el.textContent = text;
                if (selector === '.curated-title') {
                    var card = el.closest('.curated-resources-card');
                    if (card) card.setAttribute('aria-label', text);
                }
            });
        });
    }

    // End of the opening paragraphs. The tool rail and contents list go here, so the answer comes first on phones.
    function findIntroEnd(article) {
        var h1 = article.querySelector('h1') || document.querySelector('h1');
        var skip = 'aside, nav, footer, form, label, button, a, .meta, .indexing-quick-rail, .indexing-followup-section, .curated-resources-card, .category-header, '
            + '[class*="triage"], [class*="cta"], [class*="bridge"], [class*="quick"], [class*="promo"], [class*="faq"], [class*="related"], [class*="sticky"]';
        var paragraphs = article.querySelectorAll('p');
        for (var i = 0; i < paragraphs.length; i++) {
            var p = paragraphs[i];
            var boxed = p.closest(skip);
            if ((p.textContent || '').trim().length < 40 || (boxed && boxed !== article && article.contains(boxed))) continue;
            if (h1 && !(h1.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
            var end = p;
            while (end.parentNode !== article && !end.parentNode.querySelector('h1, h2')) end = end.parentNode;
            while (end.nextElementSibling && end.nextElementSibling.tagName === 'P') end = end.nextElementSibling;
            return end;
        }
        return null;
    }

    var BLOG_NAV_I18N = {
        ko: { guides: '가이드', tools: '전체 도구 ↗', homeAria: 'DopaBrain 홈' },
        en: { guides: 'Guides', tools: 'All tools ↗', homeAria: 'DopaBrain Home' },
        zh: { guides: '指南', tools: '全部工具 ↗', homeAria: 'DopaBrain 首页' },
        ja: { guides: 'ガイド', tools: 'すべてのツール ↗', homeAria: 'DopaBrain ホーム' },
        es: { guides: 'Guías', tools: 'Herramientas ↗', homeAria: 'Inicio DopaBrain' },
        pt: { guides: 'Guias', tools: 'Ferramentas ↗', homeAria: 'Início DopaBrain' },
        de: { guides: 'Ratgeber', tools: 'Alle Tools ↗', homeAria: 'DopaBrain Startseite' },
        fr: { guides: 'Guides', tools: 'Tous les outils ↗', homeAria: 'Accueil DopaBrain' },
        id: { guides: 'Panduan', tools: 'Semua alat ↗', homeAria: 'Beranda DopaBrain' },
        tr: { guides: 'Rehberler', tools: 'Tüm araçlar ↗', homeAria: 'DopaBrain Ana Sayfa' },
        hi: { guides: 'गाइड', tools: 'सभी टूल ↗', homeAria: 'DopaBrain होम' },
        ru: { guides: 'Гайды', tools: 'Все инструменты ↗', homeAria: 'Главная DopaBrain' }
    };

    function ensureOptionDFonts() {
        try {
            if (document.querySelector('link[href*="Noto+Sans+KR"]')) return;
            var link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&display=swap';
            document.head.appendChild(link);
        } catch (e) {}
    }

    function initBlogOptionDShell() {
        var path = window.location.pathname || '';
        if (path.indexOf('/portal/blog/') !== 0) return;

        var isArticle = /^\/portal\/blog\/(?:[a-z]{2}\/)?[^\/]+\.html$/i.test(path) && !/\/index\.html$/i.test(path);
        document.documentElement.classList.add('bm-blog-d');
        document.documentElement.classList.add(isArticle ? 'bm-blog-article' : 'bm-blog-hub');
        if (!document.documentElement.getAttribute('data-dopabrain-theme')) {
            document.documentElement.setAttribute('data-dopabrain-theme', 'd');
        }
        ensureOptionDFonts();

        if (!isArticle) return;

        var loc = getLocale();
        var navCopy = BLOG_NAV_I18N[loc] || BLOG_NAV_I18N.en;

        if (!document.querySelector('.bm-d-header')) {
            var header = document.createElement('header');
            header.className = 'bm-d-header';
            header.setAttribute('role', 'banner');
            var inner = document.createElement('div');
            inner.className = 'bm-d-header-inner';

            var brand = document.createElement('a');
            brand.className = 'bm-d-brand';
            brand.href = '/?lang=' + encodeURIComponent(loc);
            brand.setAttribute('aria-label', navCopy.homeAria);
            var img = document.createElement('img');
            img.src = '/portal/img/d/logo.svg';
            img.alt = '';
            img.width = 30;
            img.height = 30;
            img.decoding = 'async';
            var brandText = document.createElement('span');
            brandText.textContent = 'DopaBrain';
            brand.appendChild(img);
            brand.appendChild(brandText);

            var nav = document.createElement('nav');
            nav.className = 'bm-d-nav';
            nav.setAttribute('aria-label', 'DopaBrain navigation');

            var guidesLink = document.createElement('a');
            guidesLink.className = 'bm-d-nav-link';
            guidesLink.href = '/portal/blog/' + encodeURIComponent(loc) + '/';
            guidesLink.textContent = navCopy.guides;

            var toolsLink = document.createElement('a');
            toolsLink.className = 'bm-d-nav-cta';
            toolsLink.href = '/portal/?lang=' + encodeURIComponent(loc);
            toolsLink.textContent = navCopy.tools;

            nav.appendChild(guidesLink);
            nav.appendChild(toolsLink);
            inner.appendChild(brand);
            inner.appendChild(nav);
            header.appendChild(inner);

            var skip = document.body.querySelector('.skip-link');
            if (skip && skip.parentNode === document.body) {
                skip.parentNode.insertBefore(header, skip.nextSibling);
            } else {
                document.body.insertBefore(header, document.body.firstChild);
            }
        }

        var article = document.querySelector('article#main-content, article, #main-content');
        var title = document.querySelector('h1');
        if ((!article || article.tagName === 'H1') && title) article = title.closest('main, .container') || title.parentNode;
        if (article) {
            var anchor = article.querySelector('.meta') || article.querySelector('h1') || (title && (title.closest('header') || title));
            var kt = document.querySelector('.bm-key-takeaways');
            var rail = document.querySelector('.indexing-quick-rail');
            if (anchor && anchor.parentNode) {
                var cursor = anchor;
                if (kt && !article.contains(kt)) {
                    anchor.parentNode.insertBefore(kt, cursor.nextSibling);
                    cursor = kt;
                }
                var introEnd = rail && findIntroEnd(article);
                if (introEnd) {
                    if (!article.contains(rail) || (rail.compareDocumentPosition(introEnd) & Node.DOCUMENT_POSITION_FOLLOWING)) {
                        introEnd.parentNode.insertBefore(rail, introEnd.nextSibling);
                    }
                } else if (rail && !article.contains(rail)) {
                    anchor.parentNode.insertBefore(rail, cursor.nextSibling);
                }
            }
        }
    }

    // Articles were written for a dark theme. The Option D shell forces dark ink, so any leftover dark card
    // hides its own text. Measure real contrast and repair only what fails, instead of listing every class.
    function repairBlogContrast() {
        var MIN_RATIO = 4.5;
        var INK = '#3E3A4E';
        var ACCENT = '#5B3AA6';

        function parseColor(value) {
            var n = (value.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);
            return [n[0], n[1], n[2], n[3] === undefined ? 1 : n[3]];
        }
        function luminance(rgb) {
            var c = [0, 1, 2].map(function(i) {
                var v = rgb[i] / 255;
                return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
        }
        function blend(top, base) {
            return [0, 1, 2].map(function(i) { return top[i] * top[3] + base[i] * (1 - top[3]); });
        }
        function ratio(a, b) {
            return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        }
        function ownBackground(el, cache) {
            if (cache.has(el)) return cache.get(el);
            var style = getComputedStyle(el);
            var color = parseColor(style.backgroundColor);
            if (style.backgroundImage.indexOf('gradient') !== -1) {
                var stops = (style.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(parseColor);
                if (stops.length) {
                    var avg = [0, 1, 2, 3].map(function(i) {
                        return stops.reduce(function(sum, stop) { return sum + stop[i]; }, 0) / stops.length;
                    });
                    color = blend(avg, color).concat(Math.max(avg[3], color[3]));
                }
            }
            cache.set(el, color);
            return color;
        }

        function pass() {
            var cache = new Map();
            var surfaces = [];
            var texts = [];
            var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            var seen = new Set();
            var node;
            while ((node = walker.nextNode())) {
                var el = node.parentElement;
                if (!el || seen.has(el) || node.data.trim().length < 2) continue;
                seen.add(el);
                if (el.closest('script,style,noscript,.skip-link,.bm-d-header,ins,iframe') || !el.getClientRects().length) continue;
                var style = getComputedStyle(el);
                var fill = parseColor(style.webkitTextFillColor || style.color);
                if (fill[3] < 0.1) continue;

                var layers = [];
                var owner = null;
                for (var cur = el; cur; cur = cur.parentElement) {
                    var bg = ownBackground(cur, cache);
                    if (bg[3] < 0.02) continue;
                    layers.push(bg);
                    if (!owner && bg[3] > 0.1) owner = cur;
                    if (bg[3] >= 0.99) break;
                }
                var back = [255, 255, 255];
                for (var i = layers.length - 1; i >= 0; i--) back = blend(layers[i], back);
                var backLum = luminance(back);
                var textLum = luminance(blend(fill, back));
                if (ratio(backLum, textLum) >= MIN_RATIO) continue;

                var saturated = Math.max.apply(null, back) - Math.min.apply(null, back) > 70;
                var action = el.closest('a,button');
                var filledAction = action && owner && action.contains(owner) && (saturated || backLum < 0.2);
                if (filledAction) {
                    texts.push([el, backLum < 0.18 ? '#FFFFFF' : '#1B1728']);
                } else if (backLum < 0.4 && owner && owner !== document.body) {
                    surfaces.push(owner);
                } else {
                    texts.push([el, style.fontWeight >= 700 && parseFloat(style.fontSize) < 15 ? ACCENT : INK]);
                }
            }
            surfaces.forEach(function(el) { el.classList.add('bm-light-surface'); });
            texts.forEach(function(item) {
                item[0].style.setProperty('color', item[1], 'important');
                item[0].style.setProperty('-webkit-text-fill-color', item[1], 'important');
            });
            return surfaces.length;
        }

        // Nested dark cards surface one layer at a time.
        for (var round = 0; round < 4; round++) {
            if (!pass()) break;
        }
    }

    function initBlogContrast() {
        if (!document.documentElement.classList.contains('bm-blog-article')) return;
        var timer = null;
        function schedule() {
            clearTimeout(timer);
            timer = setTimeout(repairBlogContrast, 120);
        }
        repairBlogContrast();
        window.addEventListener('load', function() {
            schedule();
            setTimeout(repairBlogContrast, 700); // colors measured during a CSS transition settle by now
        }, { once: true });
        // Widgets add results and links after a tap or once their script loads.
        document.addEventListener('click', schedule);
        document.addEventListener('change', schedule);
        new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    }

    function initToolBrandHeader() {
        var path = window.location.pathname || '';
        if (path.indexOf('/portal/tools/') !== 0) return;
        if (!document.documentElement.getAttribute('data-dopabrain-theme')) {
            document.documentElement.setAttribute('data-dopabrain-theme', 'd');
        }
        ensureOptionDFonts();

        var topNav = document.querySelector('header.hero .top-nav');
        if (!topNav || topNav.querySelector('.wl-brand-link')) return;

        var loc = getLocale();
        var navCopy = BLOG_NAV_I18N[loc] || BLOG_NAV_I18N.en;
        var backLink = topNav.querySelector('#backLink');
        if (!backLink) return;

        var leftGroup = document.createElement('div');
        leftGroup.className = 'wl-nav-left';

        var brand = document.createElement('a');
        brand.className = 'wl-brand-link';
        brand.href = '/?lang=' + encodeURIComponent(loc);
        brand.setAttribute('aria-label', navCopy.homeAria);

        var img = document.createElement('img');
        img.src = '/portal/img/d/logo.svg';
        img.alt = '';
        img.width = 28;
        img.height = 28;
        img.decoding = 'async';

        var label = document.createElement('span');
        label.textContent = 'DopaBrain';

        brand.appendChild(img);
        brand.appendChild(label);

        topNav.insertBefore(leftGroup, backLink);
        leftGroup.appendChild(brand);
        leftGroup.appendChild(backLink);
    }

    function boot() {
        localizeStaticLabels();
        initBlogOptionDShell();
        initToolBrandHeader();
        initReadingProgressAndToc();
        initCuratedCard();
        localizeStaticLabels();
        initStickyCta();
        initQuickCheck();
        initToolBridge();
        initMidArticleToolJump();
        initShareBar();
        initNextGuides();
        initToolChromeI18n();
        initToolCalmPacer();
        initBlogContrast();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
})();
