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

    // Which next step readers pick at the end of a guide.
    document.addEventListener('click', function(event) {
        var link = event.target.closest && event.target.closest('.db-next a');
        if (!link) return;
        sendEvent('blog_next_step_click', {
            event_category: 'content',
            step_kind: link.closest('.db-next-apps') ? 'app' : 'guide',
            step_position: Array.prototype.indexOf.call(link.closest('ul').children, link.closest('li')) + 1,
            target_path: link.pathname
        });
    });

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

    // Book cards on game, idol and story tools: the psychology wording above does not describe their books.
    var CURATED_GENERAL = {
        en: ['RELATED READING', 'Related books'], ko: ['함께 읽을 책', '관련 도서 (영문)'], zh: ['延伸阅读', '相关书籍（英文）'], ja: ['関連書籍', '関連する本（英語）'],
        es: ['LECTURA RELACIONADA', 'Libros relacionados (en inglés)'], pt: ['LEITURA RELACIONADA', 'Livros relacionados (em inglês)'],
        de: ['PASSENDE BÜCHER', 'Passende Bücher (auf Englisch)'], fr: ['À LIRE AUSSI', 'Livres sur le sujet (en anglais)'],
        id: ['BACAAN TERKAIT', 'Buku terkait (bahasa Inggris)'], tr: ['İLGİLİ KİTAPLAR', 'İlgili kitaplar (İngilizce)'],
        hi: ['संबंधित किताबें', 'संबंधित किताबें (अंग्रेज़ी)'], ru: ['КНИГИ ПО ТЕМЕ', 'Книги по теме (на английском)']
    };

    function localizeCuratedCard(card) {
        if (!card) return;
        var loc = getLocale();
        var copy = CURATED_I18N[loc];
        if (!copy) return;
        var general = card.hasAttribute('data-bm-general') ? CURATED_GENERAL[loc] : null;
        var badge = card.querySelector('.curated-badge');
        if (badge && !badge.hasAttribute('data-i18n')) badge.textContent = general ? general[0] : copy.badge;
        var title = card.querySelector('.curated-title');
        if (title && !title.hasAttribute('data-i18n')) {
            var origTitle = title.getAttribute('data-bm-orig-title');
            if (origTitle === null) {
                origTitle = (title.textContent || '').trim();
                title.setAttribute('data-bm-orig-title', origTitle);
            }
            if (general) title.textContent = general[1];
            else if (/^Curated Evidence-Based Books$/i.test(origTitle)) {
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

    // Our "next step" bar must not float at the bottom edge: Google's anchor ad sits there, and AdSense
    // policy forbids ads next to buttons. It ends the article instead. The two pages in the 2026-12-30
    // index check keep the old bar until then (scripts/specs/held-edits-2026-12-30.json).
    var FLOATING_CTA_HELD = /\/portal\/blog\/(ko|zh)\/dopamine-detox-guide-reset-brain\.html$/.test(window.location.pathname);
    if (FLOATING_CTA_HELD) document.documentElement.classList.add('bm-cta-floats');

    function dockStickyCta() {
        var box = document.querySelector('.revenue-sticky-cta-wrap') || document.querySelector('a.revenue-sticky-cta');
        if (!box) return;
        var main = document.querySelector('main');
        var footers = document.querySelectorAll('footer');
        var footer = footers[footers.length - 1];
        var article = document.querySelector('article');
        if (main) main.appendChild(box);
        else if (footer) footer.parentNode.insertBefore(box, footer);
        else if (article) article.appendChild(box);
        var link = box.matches('a') ? box : box.querySelector('a.revenue-sticky-cta');
        if (!link || !box.matches('[data-bm-sticky="1"]') || typeof IntersectionObserver !== 'function') return;
        var seen = new IntersectionObserver(function(entries) {
            if (!entries.some(function(entry) { return entry.isIntersecting; })) return;
            seen.disconnect();
            sendEvent('content_sticky_cta_view', {
                event_category: 'content',
                cta_surface: 'sticky_revenue_cta',
                target_slug: link.getAttribute('data-target-slug') || ''
            });
        }, { threshold: 0.5 });
        seen.observe(box);
    }

    function floatStickyCta(wrap, link, dismissBtn) {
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
    }

    function initStickyCta() {
        var wrap = document.querySelector('.revenue-sticky-cta-wrap[data-bm-sticky="1"]');
        if (!wrap) return;
        var link = wrap.querySelector('a.revenue-sticky-cta');
        var dismissBtn = wrap.querySelector('.revenue-sticky-dismiss');
        if (!link) return;

        if (FLOATING_CTA_HELD) floatStickyCta(wrap, link, dismissBtn);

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

    var TOOL_CHROME_I18N = {
        zh: { skip: '跳至工具', back: '← 全部工具', langLabel: '语言：', chip3: '100% 本地隐私', step1Sub: '所有输入与评分 100% 仅保存在本地浏览器中。', ctaBtn: '生成我的专属缓解方案', buildBtn: '生成我的专属回应脚本与方案', resetBtn: '重置', resultBadge: '第 2 步 • 你的专属行动方案', meterLabel: '当前身心平衡指数', stepsTitle: '3 个立即可行的舒缓步骤', scriptTitle: '可直接使用的温和回应脚本', noteTitle: '我的私人锚点笔记', storyBtn: '保存 1080×1920 总结卡 (PNG)', copyBtn: '复制内容', shareBtn: '分享工具', faqTitle: '常见问题', refTitle: '心理学框架与参考文献', discTitle: '自我觉察说明：', discText: '本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。', privacy: '隐私政策', terms: '使用条款' },
        ja: { skip: 'ツールへ移動', back: '← すべてのツール', langLabel: '言語：', chip3: '100% ローカル完結', step1Sub: '入力内容と評価は 100% ブラウザ内にのみ保存されます。', ctaBtn: 'あなた専用のリセットプランを作成', buildBtn: '専用スクリプトと行動プランを作成', resetBtn: 'リセット', resultBadge: 'ステップ 2 • あなた専用のアクションプラン', meterLabel: '現在のバランス指標', stepsTitle: '今すぐ試せる 3 つの実践ステップ', scriptTitle: 'そのまま使える落ち着いたフレーズ', noteTitle: 'マイ・プライベートメモ', storyBtn: '1080×1920 要約カードを保存 (PNG)', copyBtn: 'コピー', shareBtn: 'ツールを共有', faqTitle: 'よくある質問', refTitle: '心理学的フレームワークと参考文献', discTitle: 'セルフケアに関するご案内：', discText: '本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。', privacy: 'プライバシーポリシー', terms: '利用規約' },
        es: { skip: 'Ir a la herramienta', back: '← Todas las herramientas', langLabel: 'Idioma:', chip3: '100% Privado (Local)', step1Sub: 'Tus respuestas permanecen 100% privadas en tu navegador.', ctaBtn: 'Generar mi plan personalizado', buildBtn: 'Generar mi guion y plan', resetBtn: 'Reiniciar', resultBadge: 'PASO 2 • TU PLAN DE ACCIÓN PERSONALIZADO', meterLabel: 'Índice actual de equilibrio', stepsTitle: '3 pasos prácticos inmediatos', scriptTitle: 'Guion sereno listo para usar', noteTitle: 'Mi nota personal de anclaje', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar texto', shareBtn: 'Compartir', faqTitle: 'Preguntas Frecuentes', refTitle: 'Marcos Psicológicos y Referencias', discTitle: 'Aviso de autorreflexión:', discText: 'Esta herramienta interactiva es un recurso educativo de autorreflexión, no un diagnóstico clínico ni tratamiento médico.', privacy: 'Política de Privacidad', terms: 'Términos' },
        pt: { skip: 'Ir para a ferramenta', back: '← Todas as ferramentas', langLabel: 'Idioma:', chip3: '100% Privado (Local)', step1Sub: 'Suas respostas permanecem 100% locais no seu navegador.', ctaBtn: 'Gerar meu plano personalizado', buildBtn: 'Gerar meu roteiro e plano', resetBtn: 'Redefinir', resultBadge: 'PASSO 2 • SEU PLANO DE AÇÃO PERSONALIZADO', meterLabel: 'Índice atual de equilíbrio', stepsTitle: '3 passos práticos imediatos', scriptTitle: 'Roteiro calmo pronto para usar', noteTitle: 'Minha nota pessoal de apoio', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar texto', shareBtn: 'Compartilhar', faqTitle: 'Perguntas Frequentes', refTitle: 'Referências Psicológicas', discTitle: 'Aviso de autorreflexão:', discText: 'Esta ferramenta interativa é um recurso educativo de autorreflexão, não diagnóstico clínico nem tratamento médico.', privacy: 'Privacidade', terms: 'Termos' },
        de: { skip: 'Zum Tool springen', back: '← Alle Tools', langLabel: 'Sprache:', chip3: '100% Privat (Lokal)', step1Sub: 'Deine Angaben bleiben zu 100% lokal in deinem Browser.', ctaBtn: 'Meinen persönlichen Reset-Plan erstellen', buildBtn: 'Persönliches Skript & Plan erstellen', resetBtn: 'Zurücksetzen', resultBadge: 'SCHRITT 2 • DEIN PERSÖNLICHER AKTIONSPLAN', meterLabel: 'Aktueller Stabilitäts-Index', stepsTitle: '3 sofort umsetzbare Schritte', scriptTitle: 'Ruhiges Gesprächsskript zum Kopieren', noteTitle: 'Meine persönliche Anker-Notiz', storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Kopieren', shareBtn: 'Tool teilen', faqTitle: 'Häufig gestellte Fragen', refTitle: 'Psychologische Grundlagen & Quellen', discTitle: 'Hinweis zur Selbstreflexion:', discText: 'Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen' },
        fr: { skip: 'Aller à l’outil', back: '← Tous les outils', langLabel: 'Langue :', chip3: '100% Privé (Local)', step1Sub: 'Vos réponses restent 100% locales dans votre navigateur.', ctaBtn: 'Générer mon plan personnalisé', buildBtn: 'Générer mon script et mon plan', resetBtn: 'Réinitialiser', resultBadge: 'ÉTAPE 2 • VOTRE PLAN D’ACTION PERSONNALISÉ', meterLabel: 'Indice actuel d’équilibre', stepsTitle: '3 gestes pratiques immédiats', scriptTitle: 'Script apaisé prêt à l’emploi', noteTitle: 'Ma note d’ancrage privée', storyBtn: 'Enregistrer la carte 1080×1920 (PNG)', copyBtn: 'Copier', shareBtn: 'Partager', faqTitle: 'Questions Fréquentes', refTitle: 'Cadres Psychologiques et Références', discTitle: 'Note d’auto-réflexion :', discText: 'Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.', privacy: 'Confidentialité', terms: 'Conditions' },
        id: { skip: 'Lompat ke Alat', back: '← Semua alat', langLabel: 'Bahasa:', chip3: '100% Privat (Lokal)', step1Sub: 'Jawaban Anda tetap 100% privat di browser Anda.', ctaBtn: 'Buat Rencana Pemulihan Saya', buildBtn: 'Buat Skrip & Rencana Saya', resetBtn: 'Atur Ulang', resultBadge: 'LANGKAH 2 • RENCANA AKSI PRIBADI ANDA', meterLabel: 'Indeks Keseimbangan Saat Ini', stepsTitle: '3 Langkah Praktis Segera', scriptTitle: 'Skrip Komunikasi Tenang Siap Pakai', noteTitle: 'Catatan Pribadi Saya', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin Teks', shareBtn: 'Bagikan', faqTitle: 'Pertanyaan Umum', refTitle: 'Kerangka Psikologi & Referensi', discTitle: 'Catatan refleksi diri:', discText: 'Alat interaktif ini adalah sarana refleksi diri edukatif, bukan diagnosis klinis atau perawatan medis.', privacy: 'Kebijakan Privasi', terms: 'Ketentuan' },
        tr: { skip: 'Araca Geç', back: '← Tüm araçlar', langLabel: 'Dil:', chip3: '%100 Gizli (Yerel)', step1Sub: 'Yanıtlarınız %100 tarayıcınızda yerel olarak kalır.', ctaBtn: 'Kişisel Sıfırlama Planımı Oluştur', buildBtn: 'Kişisel Metin ve Planımı Oluştur', resetBtn: 'Sıfırla', resultBadge: 'ADIM 2 • KİŞİSEL EYLEM PLANINIZ', meterLabel: 'Güncel Denge İndeksi', stepsTitle: 'Hemen Uygulanabilir 3 Adım', scriptTitle: 'Kullanıma Hazır Sakin İfade', noteTitle: 'Kişisel Çapa Notum', storyBtn: '1080×1920 Özet Kartını Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', faqTitle: 'Sık Sorulan Sorular', refTitle: 'Psikolojik Çerçeveler ve Kaynaklar', discTitle: 'Öz-yansıtma uyarısı:', discText: 'Bu etkileşimli alan günlük farkındalık içindir; klinik tanı veya tıbbi tedavi yerine geçmez.', privacy: 'Gizlilik Politikası', terms: 'Koşullar' },
        hi: { skip: 'टूल पर जाएँ', back: '← सभी टूल', langLabel: 'भाषा:', chip3: '100% निजी (लोकल)', step1Sub: 'आपके उत्तर 100% आपके ब्राउज़र में निजी रहते हैं।', ctaBtn: 'मेरा पर्सनल रीसेट प्लान बनाएं', buildBtn: 'मेरा स्क्रिप्ट और प्लान बनाएं', resetBtn: 'रीसेट करें', resultBadge: 'चरण 2 • आपका पर्सनल एक्शन प्लान', meterLabel: 'वर्तमान संतुलन सूचकांक', stepsTitle: 'तुरंत करने योग्य 3 व्यावहारिक कदम', scriptTitle: 'उपयोग के लिए तैयार शांत संवाद', noteTitle: 'मेरा निजी नोट', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', faqTitle: 'अक्सर पूछे जाने वाले प्रश्न', refTitle: 'मनोवैज्ञानिक संदर्भ', discTitle: 'आत्म-चिंतन सूचना:', discText: 'यह इंटरैक्टिव टूल केवल शैक्षिक आत्म-चिंतन के लिए है, यह चिकित्सीय निदान या उपचार नहीं है।', privacy: 'गोपनीयता नीति', terms: 'शर्तें' },
        ru: { skip: 'Перейти к инструменту', back: '← Все инструменты', langLabel: 'Язык:', chip3: '100% Приватно (Локально)', step1Sub: 'Все ваши ответы остаются на 100% локально в браузере.', ctaBtn: 'Создать персональный план', buildBtn: 'Создать фразу и план действий', resetBtn: 'Сбросить', resultBadge: 'ШАГ 2 • ВАШ ПЕРСОНАЛЬНЫЙ ПЛАН ДЕЙСТВИЙ', meterLabel: 'Текущий индекс баланса', stepsTitle: '3 практических шага прямо сейчас', scriptTitle: 'Готовая спокойная фраза', noteTitle: 'Моя личная заметка', storyBtn: 'Сохранить карточку 1080×1920 (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', faqTitle: 'Частые вопросы', refTitle: 'Психологические основы и источники', discTitle: 'Примечание о самопомощи:', discText: 'Этот интерактивный инструмент предназначен для личной рефлексии и не заменяет клиническую диагностику или терапию.', privacy: 'Конфиденциальность', terms: 'Условия' }
    };

    var EN_CHROME_RE = /^(?:Skip to|←\s*(?:Mental Wellness Lab|Wellness Lab|Tools Catalog|All \d+ Tools)|Language:|100% Private|Reset|Clear All|Save 1080|Copy |Share |Frequently Asked Questions|Psychological Frameworks|Editorial Self-Reflection|This interactive workspace|Privacy Policy|Terms)/i;
    var EN_WORK_RE = /\b(?:your|my|the|stays?|browser|device|uploaded|tracked|step\s*[123]|moves|steps|build|generate|calculate|decode|filter|cool\s+down|run\s+safety|rate\s+each|slide\s+|tap\s+every|choose\s+the|pick\s+a|select\s+the|today['’]?s?|grounded|permission|reframe|anchor|protecting|margin|reserve|capacity|freedom|stability|statement|boundary|guilt-free|self-soothing|ready-to-send|zero-pressure|gentle|unfair|honest|present-time|present-room|prefrontal|autonomy|reconnection|emotional|nervous\s+system|friction|blueprint|toolkit)\b/i;
    var WORK_KEYS = { step1Sub: 1, resultBadge: 1, stepsTitle: 1, scriptTitle: 1, noteTitle: 1, meterLabel: 1, ctaBtn: 1, buildBtn: 1 };
    var EN_LEAD_RE = /\b(?:your|locally|browser|private|seconds|minutes|generate|check|rate|identify|calm|build|spot|stop|track|feeling|tired|stuck|find|turn|decode|audit|separate|measure|distinguish|free|anxiety|burnout|stress|boundaries|anger|guilt|loneliness|sunday|monday|pause|reset|plan|script|overwhelm|nervous|emotion|energy|sleep|focus|trigger)\b/i;
    var FOREIGN_LATIN_RE = /(?:^|\s)(?:de|del|para|con|sin|com|sem|em|por|y|les|des|pour|sans|mit|und|der|die|das)\s/i;
    var leadsCache = null;
    var leadsPromise = null;

    function getToolSlug() {
        var m = /^\/portal\/tools\/([a-z0-9-]+)\.html$/i.exec(window.location.pathname || '');
        if (!m || m[1] === 'index') return '';
        return m[1].toLowerCase();
    }

    function applyToolLeads(slug, loc) {
        if (!slug) return;
        function apply(data) {
            if (getLocale() !== loc) return;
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
        // A page can keep its own tool on the first screen by marking the element the contents list should follow.
        var tocAfter = scope.querySelector('[data-toc-after]');
        var introEnd = tocAfter || findIntroEnd(scope);
        if (introEnd) introEnd.parentNode.insertBefore(nav, introEnd.nextSibling);
        else headings[0].parentNode.insertBefore(nav, headings[0]);
    }

    // Static labels left in English on translated articles. Only these known English strings are replaced, so page copy stays.
    var STATIC_LABEL_I18N = {
        ".skip-link": {"ko": "본문으로 바로가기", "zh": "跳到正文", "hi": "मुख्य सामग्री पर जाएँ", "ru": "Перейти к содержанию", "ja": "本文へ移動", "es": "Ir al contenido principal", "pt": "Ir para o conteúdo principal", "id": "Langsung ke konten utama", "tr": "Ana içeriğe geç", "de": "Zum Hauptinhalt springen", "fr": "Aller au contenu principal"},
        ".curated-title": {"ko": "함께 읽을 책 (영문)", "zh": "延伸阅读书籍（英文）", "hi": "आगे पढ़ने के लिए किताबें (अंग्रेज़ी)", "ru": "Книги по теме (на английском)", "ja": "あわせて読みたい本（英語）", "es": "Libros sobre el tema (en inglés)", "pt": "Livros sobre o tema (em inglês)", "id": "Buku terkait (bahasa Inggris)", "tr": "Konuyla ilgili kitaplar (İngilizce)", "de": "Bücher zum Thema (auf Englisch)", "fr": "Livres sur le sujet (en anglais)"},
        "#indexing-followup-title": {"ko": "DopaBrain에서 이어 보기", "zh": "继续探索 DopaBrain", "hi": "DopaBrain पर आगे देखें", "ru": "Продолжите на DopaBrain", "ja": "DopaBrainで続ける", "es": "Sigue en DopaBrain", "pt": "Continue no DopaBrain", "id": "Lanjutkan di DopaBrain", "tr": "DopaBrain’de devam edin", "de": "Weiter bei DopaBrain", "fr": "Continuez sur DopaBrain"},
        "#indexing-quick-rail-title": {"ko": "바로 해 볼 도구", "zh": "快速入口", "hi": "तुरंत आज़माएँ", "ru": "Попробуйте сейчас", "ja": "すぐ試せるツール", "es": "Prueba ahora", "pt": "Experimente agora", "id": "Coba sekarang", "tr": "Hemen deneyin", "de": "Direkt ausprobieren", "fr": "À essayer maintenant"}
    };
    var STATIC_LABEL_EN = /^(?:Skip to|Curated |Continue with DopaBrain|Quick next paths)/;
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

    // Book notes are one small file per language, loaded only when an English note is on the page.
    function localizeBookNotes() {
        if (!/^\/portal\/blog\//i.test(window.location.pathname || '') || typeof fetch !== 'function') return;
        var loc = getLocale();
        if (loc === 'en') return;
        var notes = [];
        document.querySelectorAll('.curated-item .curated-info').forEach(function(info) {
            var name = info.querySelector('strong');
            var note = info.querySelector('span');
            if (!name || !note || note.children.length) return;
            var parts = (note.textContent || '').trim().split(' \u2022 ');
            if (parts.length !== 2 || /[^\x20-\x7e\u2013\u2014\u2019]/.test(parts[1])) return;
            notes.push({ el: note, author: parts[0], title: name.textContent.trim().replace(/'/g, '\u2019') });
        });
        if (!notes.length) return;
        fetch('/portal/js/book-notes/' + loc + '.json').then(function(response) {
            return response.ok ? response.json() : null;
        }).then(function(copy) {
            if (!copy) return;
            notes.forEach(function(item) {
                if (copy[item.title]) item.el.textContent = item.author + ' \u2022 ' + copy[item.title];
            });
        }).catch(function() {});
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
            toolsLink.href = loc === 'ko' ? '/portal/' : '/portal/' + loc + '/';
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
                // An intro in a header outside the article is already above a rail that opens the article: leave that rail alone.
                var titleHeader = title && !article.contains(title) && title.closest('header');
                var introAbove = titleHeader && Array.prototype.some.call(titleHeader.querySelectorAll('p'), function (p) {
                    return (p.textContent || '').trim().length >= 40;
                });
                if (introAbove && rail && article.firstElementChild === rail) rail = null;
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
        localizeBookNotes();
        if (!FLOATING_CTA_HELD) dockStickyCta();
        initStickyCta();
        initShareBar();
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
