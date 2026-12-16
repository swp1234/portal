/* DopaBrain 12-Locale Friend Challenge & Viral Distribution Bar */
(function() {
    'use strict';

    if (window.__dopabrainViralChallengeInit) return;
    window.__dopabrainViralChallengeInit = true;

    var COPY = {
        en: { inTitle: 'A friend challenged you to compare results', inSub: 'Takes 60 seconds · 100% private in your browser', outKicker: 'FRIEND CHALLENGE', outTitle: 'Send this test to a friend & compare results', copy: 'Copy Challenge Link', copied: 'Challenge Copied!', share: 'Share', wa: 'WhatsApp', x: 'X' },
        ko: { inTitle: '친구가 테스트 결과를 비교해 보자고 초대했어요', inSub: '약 60초 소요 · 브라우저 내 100% 비공개', outKicker: '친구 챌린지', outTitle: '친구에게 보내고 서로의 결과 비교하기', copy: '초대 링크 복사', copied: '링크 복사됨!', share: '공유하기', wa: 'WhatsApp', x: 'X' },
        zh: { inTitle: '朋友邀请你一起来测测看并对比结果', inSub: '仅需 60 秒 · 浏览器本地 100% 隐私', outKicker: '好友挑战', outTitle: '发给好友对比你们的测试结果', copy: '复制挑战链接', copied: '已复制链接!', share: '分享', wa: 'WhatsApp', x: 'X' },
        ja: { inTitle: '友達から結果比較チャレンジが届いています', inSub: '約60秒で完了・完全プライベート', outKicker: '友達チャレンジ', outTitle: '友達に送って結果を比べてみよう', copy: '招待リンクをコピー', copied: 'コピー完了!', share: '共有する', wa: 'WhatsApp', x: 'X' },
        es: { inTitle: 'Un amigo te retó a comparar resultados', inSub: 'Toma 60 segundos · 100% privado en tu navegador', outKicker: 'RETO ENTRE AMIGOS', outTitle: 'Envía este test a un amigo y compara resultados', copy: 'Copiar enlace de reto', copied: '¡Copiado!', share: 'Compartir', wa: 'WhatsApp', x: 'X' },
        pt: { inTitle: 'Um amigo desafiou você para comparar resultados', inSub: 'Leva 60 segundos · 100% privado no navegador', outKicker: 'DESAFIO COM AMIGOS', outTitle: 'Envie para um amigo e compare os resultados', copy: 'Copiar link do desafio', copied: 'Link copiado!', share: 'Compartilhar', wa: 'WhatsApp', x: 'X' },
        de: { inTitle: 'Ein Freund hat dich zum Ergebnis-Vergleich eingeladen', inSub: 'Dauert 60 Sekunden · 100 % privat im Browser', outKicker: 'FREUNDE-CHALLENGE', outTitle: 'An Freunde senden & Ergebnisse vergleichen', copy: 'Einladungslink kopieren', copied: 'Kopiert!', share: 'Teilen', wa: 'WhatsApp', x: 'X' },
        fr: { inTitle: 'Un ami vous met au défi de comparer vos résultats', inSub: 'Prend 60 secondes · 100 % privé', outKicker: 'DÉFI ENTRE AMIS', outTitle: 'Envoyez ce test à un ami pour comparer', copy: 'Copier le lien du défi', copied: 'Lien copié !', share: 'Partager', wa: 'WhatsApp', x: 'X' },
        id: { inTitle: 'Teman mengajakmu membandingkan hasil tes', inSub: 'Cuma 60 detik · 100% privat di browser', outKicker: 'TANTANGAN TEMAN', outTitle: 'Kirim ke teman & bandingkan hasilnya', copy: 'Salin Link Tantangan', copied: 'Tersalin!', share: 'Bagikan', wa: 'WhatsApp', x: 'X' },
        tr: { inTitle: 'Bir arkadaşın sonuçları karşılaştırmak için davet etti', inSub: '60 saniye · %100 tarayıcında gizli', outKicker: 'ARKADAŞ MEYDAN OKUMASI', outTitle: 'Arkadaşına gönder ve sonuçları karşılaştır', copy: 'Davet Linkini Kopyala', copied: 'Kopyalandı!', share: 'Paylaş', wa: 'WhatsApp', x: 'X' },
        hi: { inTitle: 'एक दोस्त ने आपको परिणाम तुलना की चुनौती दी है', inSub: 'केवल 60 सेकंड · 100% निजी', outKicker: 'फ्रेंड चैलेंज', outTitle: 'दोस्त को भेजें और परिणामों की तुलना करें', copy: 'चैलेंज लिंक कॉपी करें', copied: 'कॉपी हो गया!', share: 'शेयर', wa: 'WhatsApp', x: 'X' },
        ru: { inTitle: 'Друг приглашает сравнить результаты теста', inSub: 'Займёт 60 секунд · 100% приватно в браузере', outKicker: 'ЧЕЛЛЕНДЖ ДЛЯ ДРУЗЕЙ', outTitle: 'Отправьте другу, чтобы сравнить результаты', copy: 'Копировать ссылку', copied: 'Скопировано!', share: 'Поделиться', wa: 'WhatsApp', x: 'X' }
    };

    var langMutated = false;

    function getQueryLang() {
        try {
            var q = new URLSearchParams(window.location.search || '').get('lang');
            var qc = (q || '').trim().slice(0, 2).toLowerCase();
            return COPY[qc] ? qc : '';
        } catch (e) {
            return '';
        }
    }

    function getLang() {
        var ql = getQueryLang();
        var h = (document.documentElement && document.documentElement.getAttribute('lang')) || '';
        var hl = h.trim().slice(0, 2).toLowerCase();
        if (!langMutated && ql) return ql;
        if (COPY[hl]) return hl;
        return ql || 'en';
    }

    function sendEvent(name, params) {
        if (typeof window.gtag === 'function') {
            window.gtag('event', name, params || {});
        }
    }

    function injectStyles() {
        if (document.getElementById('dbViralChallengeCss')) return;
        var st = document.createElement('style');
        st.id = 'dbViralChallengeCss';
        st.textContent = [
            '.db-vc-inbound{max-width:680px;margin:10px auto 12px;padding:12px 14px;border-radius:14px;border:1px solid rgba(56,189,248,0.4);background:linear-gradient(135deg,rgba(14,165,233,0.16),rgba(99,102,241,0.16));color:#f8fafc;display:flex;align-items:center;justify-content:space-between;gap:10px;box-sizing:border-box;font-family:inherit}',
            '.db-vc-inbound-copy strong{display:block;font-size:14px;line-height:1.35}',
            '.db-vc-inbound-copy span{display:block;font-size:12px;color:#cbd5e1;margin-top:2px}',
            '.db-vc-close{min-width:44px;min-height:44px;border:1px solid rgba(255,255,255,0.25);border-radius:10px;background:rgba(15,23,42,0.55);color:#fff;font-size:16px;font-weight:700;cursor:pointer;flex-shrink:0}',
            '.db-vc-dock{max-width:100%;margin:16px auto;padding:16px;border-radius:16px;border:1px solid rgba(99,102,241,0.38);background:linear-gradient(135deg,rgba(30,41,59,0.92),rgba(15,23,42,0.95));color:#f8fafc;box-sizing:border-box;text-align:left}',
            '.db-vc-kicker{font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;margin:0 0 4px}',
            '.db-vc-title{font-size:15px;font-weight:700;margin:0 0 12px;color:#fff;line-height:1.35}',
            '.db-vc-actions{display:flex;flex-wrap:wrap;gap:8px}',
            '.db-vc-btn{min-height:44px;min-width:44px;padding:10px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(51,65,85,0.72);color:#fff;font:inherit;font-size:13px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-sizing:border-box}',
            '.db-vc-btn.is-primary{background:linear-gradient(135deg,#6366f1,#0ea5e9);border-color:transparent}',
            '.db-vc-btn.is-wa{border-color:rgba(34,197,94,0.5)}'
        ].join('');
        document.head.appendChild(st);
    }

    function challengeUrl(loc) {
        return window.location.origin + window.location.pathname + '?lang=' + loc + '&utm_source=friend_challenge&utm_medium=social#friend';
    }

    function copyText(text, done) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(done, function() {
                try {
                    var ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.top = '-9999px';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    done();
                } catch (e) {}
            });
            return;
        }
        try {
            var ta2 = document.createElement('textarea');
            ta2.value = text;
            ta2.style.position = 'fixed';
            ta2.style.top = '-9999px';
            document.body.appendChild(ta2);
            ta2.select();
            document.execCommand('copy');
            document.body.removeChild(ta2);
            done();
        } catch (e) {}
    }

    function mountInboundBanner() {
        var params = new URLSearchParams(window.location.search || '');
        var isFriend = window.location.hash === '#friend' || params.get('ref') === 'friend' || params.get('utm_source') === 'friend_challenge';
        if (!isFriend || document.getElementById('dbVcInbound')) return;
        injectStyles();
        var t = COPY[getLang()];
        var banner = document.createElement('aside');
        banner.id = 'dbVcInbound';
        banner.className = 'db-vc-inbound';
        banner.setAttribute('aria-label', t.inTitle);

        var cp = document.createElement('div');
        cp.className = 'db-vc-inbound-copy';
        var st = document.createElement('strong');
        st.textContent = t.inTitle;
        var sp = document.createElement('span');
        sp.textContent = t.inSub;
        cp.appendChild(st);
        cp.appendChild(sp);

        var closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'db-vc-close';
        closeBtn.setAttribute('aria-label', 'Close');
        closeBtn.textContent = '✕';
        closeBtn.addEventListener('click', function() {
            banner.remove();
        });

        banner.appendChild(cp);
        banner.appendChild(closeBtn);
        var host = document.querySelector('main, .container, .app-container, body');
        if (host && host.firstChild) {
            host.insertBefore(banner, host.firstChild);
        } else if (document.body) {
            document.body.insertBefore(banner, document.body.firstChild);
        }
        sendEvent('viral_challenge_inbound_view', { event_category: 'engagement', page_path: window.location.pathname });
    }

    function mountOutboundDock() {
        if (document.getElementById('dbVcDock')) return;
        var target = document.querySelector('#result-screen, #resultScreen, #resultSection, #result-section, #result-card, #resultCard, #result, .result-actions, .share-section');
        if (!target) return;
        injectStyles();
        var loc = getLang();
        var t = COPY[loc];
        var url = challengeUrl(loc);

        var dock = document.createElement('section');
        dock.id = 'dbVcDock';
        dock.className = 'db-vc-dock';
        dock.setAttribute('aria-label', t.outTitle);

        var k = document.createElement('p');
        k.className = 'db-vc-kicker';
        k.textContent = t.outKicker;
        var h = document.createElement('p');
        h.className = 'db-vc-title';
        h.textContent = t.outTitle;

        var row = document.createElement('div');
        row.className = 'db-vc-actions';

        var cpBtn = document.createElement('button');
        cpBtn.type = 'button';
        cpBtn.className = 'db-vc-btn is-primary';
        cpBtn.setAttribute('data-vc-role', 'copy');
        cpBtn.textContent = t.copy;
        cpBtn.addEventListener('click', function() {
            var curLoc = getLang();
            var curT = COPY[curLoc];
            copyText(challengeUrl(curLoc), function() {
                cpBtn.textContent = curT.copied;
                window.setTimeout(function() { cpBtn.textContent = curT.copy; }, 2000);
            });
            sendEvent('viral_challenge_copy', { event_category: 'engagement', page_path: window.location.pathname });
        });
        row.appendChild(cpBtn);

        if (typeof navigator.share === 'function') {
            var nat = document.createElement('button');
            nat.type = 'button';
            nat.className = 'db-vc-btn';
            nat.setAttribute('data-vc-role', 'share');
            nat.textContent = t.share;
            nat.addEventListener('click', function() {
                try { navigator.share({ title: document.title || 'DopaBrain', url: challengeUrl(getLang()) }).catch(function() {}); } catch (e) {}
                sendEvent('viral_challenge_share', { event_category: 'engagement', method: 'native', page_path: window.location.pathname });
            });
            row.appendChild(nat);
        }

        var wa = document.createElement('a');
        wa.className = 'db-vc-btn is-wa';
        wa.setAttribute('data-vc-role', 'wa');
        wa.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent((document.title || 'DopaBrain') + ' ' + url);
        wa.target = '_blank';
        wa.rel = 'noopener noreferrer';
        wa.textContent = t.wa;
        wa.addEventListener('click', function() {
            sendEvent('viral_challenge_share', { event_category: 'engagement', method: 'whatsapp', page_path: window.location.pathname });
        });
        row.appendChild(wa);

        var x = document.createElement('a');
        x.className = 'db-vc-btn';
        x.setAttribute('data-vc-role', 'x');
        x.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(document.title || 'DopaBrain') + '&url=' + encodeURIComponent(url);
        x.target = '_blank';
        x.rel = 'noopener noreferrer';
        x.textContent = t.x;
        x.addEventListener('click', function() {
            sendEvent('viral_challenge_share', { event_category: 'engagement', method: 'x', page_path: window.location.pathname });
        });
        row.appendChild(x);

        dock.appendChild(k);
        dock.appendChild(h);
        dock.appendChild(row);
        target.appendChild(dock);
    }

    function refreshCopy() {
        var loc = getLang();
        var t = COPY[loc];
        var url = challengeUrl(loc);
        var inbound = document.getElementById('dbVcInbound');
        if (inbound) {
            inbound.setAttribute('aria-label', t.inTitle);
            var st = inbound.querySelector('strong');
            var sp = inbound.querySelector('span');
            if (st) st.textContent = t.inTitle;
            if (sp) sp.textContent = t.inSub;
        }
        var dock = document.getElementById('dbVcDock');
        if (dock) {
            dock.setAttribute('aria-label', t.outTitle);
            var k = dock.querySelector('.db-vc-kicker');
            var h = dock.querySelector('.db-vc-title');
            if (k) k.textContent = t.outKicker;
            if (h) h.textContent = t.outTitle;
            var cp = dock.querySelector('[data-vc-role="copy"]');
            if (cp) cp.textContent = t.copy;
            var sh = dock.querySelector('[data-vc-role="share"]');
            if (sh) sh.textContent = t.share;
            var wa = dock.querySelector('[data-vc-role="wa"]');
            if (wa) {
                wa.textContent = t.wa;
                wa.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent((document.title || 'DopaBrain') + ' ' + url);
            }
            var x = dock.querySelector('[data-vc-role="x"]');
            if (x) {
                x.textContent = t.x;
                x.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(document.title || 'DopaBrain') + '&url=' + encodeURIComponent(url);
            }
        }
    }

    function boot() {
        mountInboundBanner();
        mountOutboundDock();
        if (typeof MutationObserver === 'function' && document.documentElement) {
            var langObs = new MutationObserver(function() {
                langMutated = true;
                refreshCopy();
            });
            langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
        if (typeof MutationObserver === 'function' && document.body && !document.getElementById('dbVcDock')) {
            var obs = new MutationObserver(function() {
                if (document.getElementById('dbVcDock')) {
                    obs.disconnect();
                    return;
                }
                mountOutboundDock();
            });
            obs.observe(document.body, { childList: true, subtree: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
})();
