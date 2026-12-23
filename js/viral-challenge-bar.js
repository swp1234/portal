/* DopaBrain 12-Locale Friend Challenge & Viral Distribution Bar */
(function() {
    'use strict';

    if (window.__dopabrainViralChallengeInit) return;
    window.__dopabrainViralChallengeInit = true;

    var COPY = {
        en: { inTitle: 'A friend sent you this page', inSub: 'Free, no sign-up needed', outKicker: 'SHARE', outTitle: 'Send this page to a friend', copy: 'Copy link', copied: 'Link copied!', share: 'Share', wa: 'WhatsApp', x: 'X' },
        ko: { inTitle: '친구가 이 페이지를 보냈어요', inSub: '무료이고 가입하지 않아도 돼요', outKicker: '공유', outTitle: '친구에게 이 페이지 보내기', copy: '링크 복사', copied: '링크를 복사했어요', share: '공유하기', wa: 'WhatsApp', x: 'X' },
        zh: { inTitle: '朋友给你发来了这个页面', inSub: '免费，无需注册', outKicker: '分享', outTitle: '把这个页面发给朋友', copy: '复制链接', copied: '链接已复制', share: '分享', wa: 'WhatsApp', x: 'X' },
        ja: { inTitle: '友だちがこのページを送ってくれました', inSub: '無料、登録不要', outKicker: 'シェア', outTitle: '友だちにこのページを送る', copy: 'リンクをコピー', copied: 'コピーしました', share: '共有する', wa: 'WhatsApp', x: 'X' },
        es: { inTitle: 'Alguien te envió esta página', inSub: 'Gratis y sin registro', outKicker: 'COMPARTIR', outTitle: 'Envía esta página a alguien', copy: 'Copiar enlace', copied: '¡Enlace copiado!', share: 'Compartir', wa: 'WhatsApp', x: 'X' },
        pt: { inTitle: 'Alguém enviou esta página para você', inSub: 'Grátis e sem cadastro', outKicker: 'COMPARTILHAR', outTitle: 'Envie esta página para alguém', copy: 'Copiar link', copied: 'Link copiado!', share: 'Compartilhar', wa: 'WhatsApp', x: 'X' },
        de: { inTitle: 'Jemand hat dir diese Seite geschickt', inSub: 'Kostenlos und ohne Anmeldung', outKicker: 'TEILEN', outTitle: 'Diese Seite verschicken', copy: 'Link kopieren', copied: 'Link kopiert!', share: 'Teilen', wa: 'WhatsApp', x: 'X' },
        fr: { inTitle: 'On vous a envoyé cette page', inSub: 'Gratuit et sans inscription', outKicker: 'PARTAGER', outTitle: 'Envoyer cette page à un proche', copy: 'Copier le lien', copied: 'Lien copié !', share: 'Partager', wa: 'WhatsApp', x: 'X' },
        id: { inTitle: 'Teman mengirimkan halaman ini', inSub: 'Gratis, tanpa mendaftar', outKicker: 'BAGIKAN', outTitle: 'Kirim halaman ini ke teman', copy: 'Salin tautan', copied: 'Tautan disalin!', share: 'Bagikan', wa: 'WhatsApp', x: 'X' },
        tr: { inTitle: 'Bir arkadaşın sana bu sayfayı gönderdi', inSub: 'Ücretsiz, üyelik gerekmez', outKicker: 'PAYLAŞ', outTitle: 'Bu sayfayı bir arkadaşına gönder', copy: 'Bağlantıyı kopyala', copied: 'Bağlantı kopyalandı!', share: 'Paylaş', wa: 'WhatsApp', x: 'X' },
        hi: { inTitle: 'एक दोस्त ने आपको यह पेज भेजा है', inSub: 'मुफ़्त, साइन-अप की ज़रूरत नहीं', outKicker: 'शेयर करें', outTitle: 'यह पेज किसी दोस्त को भेजें', copy: 'लिंक कॉपी करें', copied: 'लिंक कॉपी हो गया!', share: 'शेयर', wa: 'WhatsApp', x: 'X' },
        ru: { inTitle: 'Друг прислал вам эту страницу', inSub: 'Бесплатно и без регистрации', outKicker: 'ПОДЕЛИТЬСЯ', outTitle: 'Отправьте эту страницу другу', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована!', share: 'Поделиться', wa: 'WhatsApp', x: 'X' }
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
