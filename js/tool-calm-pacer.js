/**
 * DopaBrain Shared 12-Language 60-Second Physiological Sigh Calm Pacer
 * Auto-mounts cleanly inside #resultCard on Wellness Lab tools without a native timer.
 * 100% browser-local; emits only categorical start/complete engagement events (zero PII).
 */
(function (global) {
  'use strict';

  var I18N = {
    en: {
      kicker: '60-SECOND NERVOUS SYSTEM RESET',
      title: 'Physiological Sigh Pacer (Double Inhale + Long Exhale)',
      sub: 'Clinically studied double-inhale breathing lowers acute heart rate in 6 calm cycles.',
      ready: 'Ready · Tap Start to begin 60s guided pacing',
      inhale1: 'Inhale gently through your nose…',
      inhale2: 'Short top-up sip of air…',
      exhale: 'Long, slow exhale through your mouth…',
      done: '60s Reset Complete — notice your shoulders softening.',
      start: 'Start 60s Calm Pacer',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset'
    },
    ko: {
      kicker: '60초 자율신경 안정 페이서',
      title: '생리적 한숨 호흡 (두 번 들이쉬고 길게 내쉬기)',
      sub: '짧게 두 번 들이마시고 길게 내쉬는 6회 사이클로 심박수와 긴장을 부드럽게 낮춥니다.',
      ready: '준비됨 · 시작 버튼을 눌러 60초 호흡을 따라가세요',
      inhale1: '코로 천천히 들이마세요…',
      inhale2: '짧게 한 모금 더 들이마세요…',
      exhale: '입으로 길고 부드럽게 내쉬세요…',
      done: '60초 리셋 완료 — 어깨와 턱의 힘이 풀리는 느낌을 확인해 보세요.',
      start: '60초 안정 호흡 시작',
      pause: '일시정지',
      resume: '계속하기',
      reset: '초기화'
    },
    zh: {
      kicker: '60秒神经系统舒缓节拍器',
      title: '生理性叹息呼吸（两次吸气 + 长呼气）',
      sub: '经研究验证的双吸长呼节律，在6个温和循环中快速放慢心率。',
      ready: '已就绪 · 点击开始60秒引导呼吸',
      inhale1: '用鼻子缓慢吸气…',
      inhale2: '再轻吸一小口空气…',
      exhale: '用嘴缓慢而悠长地呼气…',
      done: '60秒重置完成 — 感受双肩渐渐放松。',
      start: '开始60秒舒缓呼吸',
      pause: '暂停',
      resume: '继续',
      reset: '重置'
    },
    ja: {
      kicker: '60秒・自律神経リセットペーサー',
      title: '生理的ため息呼吸（2回吸って長く吐く）',
      sub: '2回吸って長く吐く6サイクルの呼吸で、高ぶった心拍と緊張を穏やかに整えます。',
      ready: '準備完了 · スタートを押して60秒ガイドを開始',
      inhale1: '鼻からゆっくり吸い込んで…',
      inhale2: 'もうひと吸い小さく足して…',
      exhale: '口から長く細く吐き出します…',
      done: '60秒リセット完了 — 肩の力が少し抜けた感覚を確かめてください。',
      start: '60秒呼吸ガイドを開始',
      pause: '一時停止',
      resume: '再開',
      reset: 'リセット'
    },
    es: {
      kicker: 'REINICIO NERVIOSO DE 60 SEGUNDOS',
      title: 'Suspiro Fisiológico Guiado (Doble Inhalación + Exhalación Larga)',
      sub: 'Seis ciclos suaves de doble inhalación ayudan a bajar la activación física rápidamente.',
      ready: 'Listo · Pulsa Iniciar para 60s de respiración guiada',
      inhale1: 'Inhala suave por la nariz…',
      inhale2: 'Un pequeño sorbo extra de aire…',
      exhale: 'Exhala largo y despacio por la boca…',
      done: 'Reinicio de 60s completado — nota cómo se aflojan tus hombros.',
      start: 'Iniciar Pausa de 60s',
      pause: 'Pausar',
      resume: 'Continuar',
      reset: 'Reiniciar'
    },
    pt: {
      kicker: 'RESET DO SISTEMA NERVOSO EM 60s',
      title: 'Suspiro Fisiológico Guiado (Inspiração Dupla + Expiração Longa)',
      sub: 'Seis ciclos calmos de respiração dupla ajudam a reduzir a tensão física em 1 minuto.',
      ready: 'Pronto · Toque em Iniciar para 60s de respiração guiada',
      inhale1: 'Inspire devagar pelo nariz…',
      inhale2: 'Mais um pequeno gole de ar…',
      exhale: 'Expire longo e devagar pela boca…',
      done: 'Reset de 60s concluído — perceba seus ombros relaxando.',
      start: 'Iniciar Guia de 60s',
      pause: 'Pausar',
      resume: 'Retomar',
      reset: 'Redefinir'
    },
    de: {
      kicker: '60-SEKUNDEN-NERVENSYSTEM-RESET',
      title: 'Physiologischer Seufzer (Doppelt einatmen + lang ausatmen)',
      sub: 'Sechs ruhige Zyklen dieser Atemtechnik senken akute körperliche Anspannung spürbar.',
      ready: 'Bereit · Tippe auf Start für 60s geführte Atmung',
      inhale1: 'Ruhig durch die Nase einatmen…',
      inhale2: 'Kurz noch etwas Luft nachziehen…',
      exhale: 'Lang und sanft durch den Mund ausatmen…',
      done: '60s-Reset abgeschlossen — spüre, wie deine Schultern weicher werden.',
      start: '60s Atem-Guide starten',
      pause: 'Pause',
      resume: 'Fortsetzen',
      reset: 'Zurücksetzen'
    },
    fr: {
      kicker: 'RESET NERVEUX DE 60 SECONDES',
      title: 'Soupir Physiologique (Double Inspiration + Longue Expiration)',
      sub: 'Six cycles apaisants de double inspiration aident à ralentir rapidement la tension.',
      ready: 'Prêt · Appuyez sur Démarrer pour 60s de respiration guidée',
      inhale1: 'Inspirez doucement par le nez…',
      inhale2: 'Une petite gorgée d’air en plus…',
      exhale: 'Expirez longuement par la bouche…',
      done: 'Reset de 60s terminé — sentez vos épaules se relâcher.',
      start: 'Démarrer le guide 60s',
      pause: 'Pause',
      resume: 'Reprendre',
      reset: 'Réinitialiser'
    },
    id: {
      kicker: 'RESET SISTEM SARAF 60 DETIK',
      title: 'Napas Desahan Fisiologis (Tarik Ganda + Hembus Panjang)',
      sub: 'Enam siklus pernapasan tenang membantu menurunkan detak jantung dan ketegangan.',
      ready: 'Siap · Ketuk Mulai untuk panduan napas 60 detik',
      inhale1: 'Tarik napas pelan lewat hidung…',
      inhale2: 'Tambah tarikan napas singkat…',
      exhale: 'Hembuskan panjang dan lembut lewat mulut…',
      done: 'Reset 60 detik selesai — rasakan bahu Anda mulai rileks.',
      start: 'Mulai Panduan 60d',
      pause: 'Jeda',
      resume: 'Lanjutkan',
      reset: 'Atur Ulang'
    },
    tr: {
      kicker: '60 SANİYELİK SİNİR SİSTEMİ SIFIRLAMA',
      title: 'Fizyolojik İç Çekme (Çift Nefes Al + Uzun Ver)',
      sub: 'Altı sakin döngüde ani gerginliği ve kalp ritmini doğal olarak yatıştırır.',
      ready: 'Hazır · 60 saniyelik rehber için Başlat’a dokunun',
      inhale1: 'Burundan yavaşça nefes alın…',
      inhale2: 'Kısa bir ek nefes daha alın…',
      exhale: 'Ağızdan uzun ve yumuşak şekilde verin…',
      done: '60 saniyelik sıfırlama tamamlandı — omuzlarınızın gevşediğini fark edin.',
      start: '60s Nefes Rehberini Başlat',
      pause: 'Duraklat',
      resume: 'Devam Et',
      reset: 'Sıfırla'
    },
    hi: {
      kicker: '60-सेकंड नर्वस सिस्टम रीसेट',
      title: 'फिजियोलॉजिकल साई (दोहरी श्वास + लंबा उच्छ्वास)',
      sub: '6 शांत चक्रों में यह श्वास तकनीक तनाव और तेज धड़कन को स्वाभाविक रूप से शांत करती है।',
      ready: 'तैयार · 60 सेकंड गाइडेड ब्रीदिंग के लिए शुरू करें',
      inhale1: 'नाक से धीरे-धीरे सांस अंदर लें…',
      inhale2: 'एक छोटी अतिरिक्त सांस और लें…',
      exhale: 'मुंह से धीरे और लंबा सांस छोड़ें…',
      done: '60 सेकंड रीसेट पूरा हुआ — अपने कंधों को ढीला महसूस करें।',
      start: '60 सेकंड शांत श्वास शुरू करें',
      pause: 'रोकें',
      resume: 'जारी रखें',
      reset: 'रीसेट'
    },
    ru: {
      kicker: '60-СЕКУНДНАЯ ПЕРЕЗАГРУЗКА',
      title: 'Физиологический вздох (двойной вдох + долгий выдох)',
      sub: '6 спокойных циклов мягко снижают телесное напряжение и выравнивают пульс.',
      ready: 'Готово · Нажмите «Старт» для 60-секундной практики',
      inhale1: 'Плавно вдохните через нос…',
      inhale2: 'Короткий дополнительный довдох…',
      exhale: 'Долгий спокойный выдох через рот…',
      done: '60 секунд завершены — почувствуйте, как расслабились плечи.',
      start: 'Запустить практику (60с)',
      pause: 'Пауза',
      resume: 'Продолжить',
      reset: 'Сбросить'
    }
  };

  var EXISTING_TIMER_SELECTORS = [
    '#sighClock', '#waveClock', '#groundClock', '#pmrClock',
    '#sprintClock', '#shuffleClock', '#pacerClock', '#breathClock',
    '#timerBtn', '#sighStartBtn', '#waveBtn', '#pmrBtn', '#calmPacerBox'
  ];

  function getLocale() {
    var l = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
    return I18N[l] ? l : 'en';
  }

  function getToolSlug() {
    var m = /^\/portal\/tools\/([a-z0-9-]+)\.html$/i.exec(global.location.pathname || '');
    return m ? m[1].toLowerCase() : 'wellness-tool';
  }

  function track(evName, slug) {
    if (typeof global.gtag === 'function') {
      try {
        global.gtag('event', evName, {
          event_category: 'engagement',
          tool_slug: slug,
          content_locale: getLocale()
        });
      } catch (_) {}
    }
  }

  function injectStyles() {
    if (document.getElementById('dbCalmPacerStyles')) return;
    var st = document.createElement('style');
    st.id = 'dbCalmPacerStyles';
    st.textContent = [
      '.db-pacer-box{margin:18px 0 0;padding:16px 18px;border-radius:16px;border:1px solid rgba(45,212,191,0.32);background:linear-gradient(135deg,rgba(20,184,166,0.11),rgba(99,102,241,0.1));box-sizing:border-box;max-width:100%;overflow:hidden}',
      '.db-pacer-kicker{font-size:0.74rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#2dd4bf;margin:0 0 4px}',
      '.db-pacer-title{font-size:1rem;font-weight:800;color:#f8fafc;margin:0 0 4px;line-height:1.35}',
      '.db-pacer-sub{font-size:0.84rem;color:#cbd5e1;margin:0 0 14px;line-height:1.45}',
      '.db-pacer-stage{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}',
      '.db-pacer-ring{width:64px;height:64px;border-radius:50%;flex:0 0 64px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.95rem;color:#f0fdfa;background:radial-gradient(circle,rgba(45,212,191,0.36),rgba(15,23,42,0.82));border:2px solid rgba(45,212,191,0.6);transition:transform 0.9s ease,border-color 0.4s ease,box-shadow 0.4s ease}',
      '.db-pacer-ring.is-in1{transform:scale(1.1);border-color:#2dd4bf;box-shadow:0 0 20px rgba(45,212,191,0.35)}',
      '.db-pacer-ring.is-in2{transform:scale(1.18);border-color:#818cf8;box-shadow:0 0 24px rgba(129,140,248,0.45)}',
      '.db-pacer-ring.is-out{transform:scale(0.94);border-color:#38bdf8;box-shadow:0 0 12px rgba(56,189,248,0.2)}',
      '.db-pacer-phase{flex:1 1 180px;font-size:0.92rem;font-weight:700;color:#f8fafc;line-height:1.4;margin:0}',
      '.db-pacer-actions{display:flex;flex-wrap:wrap;gap:8px}',
      '.db-pacer-btn{min-height:44px;min-width:44px;padding:10px 16px;border-radius:12px;font:inherit;font-size:0.88rem;font-weight:700;cursor:pointer;border:1px solid rgba(45,212,191,0.45);background:rgba(20,184,166,0.2);color:#f0fdfa}',
      '.db-pacer-btn.secondary{background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.16);color:#cbd5e1}',
      'html[data-dopabrain-theme="d"] .db-pacer-ring{color:var(--t-ink);background:radial-gradient(circle,rgba(45,212,191,0.36),var(--t-surface))}',
      'html[data-dopabrain-theme="d"] .db-pacer-btn{color:var(--t-ink);border-color:var(--t-line-strong);background:var(--t-tint)}',
      'html[data-dopabrain-theme="d"] .db-pacer-btn.secondary{color:var(--t-ink);border-color:var(--t-line-strong);background:var(--t-surface)}',
      '@media (prefers-reduced-motion:reduce){.db-pacer-ring{transition:none;transform:none!important}}'
    ].join('');
    document.head.appendChild(st);
  }

  function formatSec(sec) {
    var s = Math.max(0, sec);
    return '00:' + (s < 10 ? '0' + s : String(s));
  }

  function mountPacer() {
    var resultCard = document.getElementById('resultCard');
    if (!resultCard) return;
    for (var i = 0; i < EXISTING_TIMER_SELECTORS.length; i++) {
      if (document.querySelector(EXISTING_TIMER_SELECTORS[i])) return;
    }

    injectStyles();
    var slug = getToolSlug();
    var totalSec = 60;
    var remaining = totalSec;
    var running = false;
    var completed = false;
    var timerId = null;

    var box = document.createElement('div');
    box.id = 'calmPacerBox';
    box.className = 'db-pacer-box';
    box.setAttribute('data-calm-pacer', '1');

    var kicker = document.createElement('p');
    kicker.className = 'db-pacer-kicker';
    var title = document.createElement('h3');
    title.className = 'db-pacer-title';
    var sub = document.createElement('p');
    sub.className = 'db-pacer-sub';

    var stage = document.createElement('div');
    stage.className = 'db-pacer-stage';
    var ring = document.createElement('div');
    ring.className = 'db-pacer-ring';
    ring.id = 'calmPacerClock';
    ring.textContent = formatSec(remaining);
    var phase = document.createElement('p');
    phase.className = 'db-pacer-phase';
    phase.setAttribute('aria-live', 'polite');
    stage.appendChild(ring);
    stage.appendChild(phase);

    var actions = document.createElement('div');
    actions.className = 'db-pacer-actions';
    var startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.id = 'calmPacerStartBtn';
    startBtn.className = 'db-pacer-btn';
    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'calmPacerResetBtn';
    resetBtn.className = 'db-pacer-btn secondary';
    actions.appendChild(startBtn);
    actions.appendChild(resetBtn);

    box.appendChild(kicker);
    box.appendChild(title);
    box.appendChild(sub);
    box.appendChild(stage);
    box.appendChild(actions);

    var anchor = resultCard.querySelector('.action-row, .btn-row, .actions');
    if (anchor && anchor.parentNode === resultCard) {
      resultCard.insertBefore(box, anchor);
    } else {
      resultCard.appendChild(box);
    }

    function phaseKeyFor(elapsed) {
      var step = elapsed % 10;
      if (step < 4) return 'inhale1';
      if (step === 4) return 'inhale2';
      return 'exhale';
    }

    function syncUI() {
      var pack = I18N[getLocale()] || I18N.en;
      kicker.textContent = pack.kicker;
      title.textContent = pack.title;
      sub.textContent = pack.sub;
      ring.textContent = formatSec(remaining);
      resetBtn.textContent = pack.reset;

      ring.classList.remove('is-in1', 'is-in2', 'is-out');
      if (completed) {
        phase.textContent = pack.done;
        startBtn.textContent = pack.start;
      } else if (running) {
        var pk = phaseKeyFor(totalSec - remaining);
        phase.textContent = pack[pk];
        ring.classList.add(pk === 'inhale1' ? 'is-in1' : (pk === 'inhale2' ? 'is-in2' : 'is-out'));
        startBtn.textContent = pack.pause;
      } else if (remaining < totalSec) {
        phase.textContent = pack[phaseKeyFor(totalSec - remaining)];
        startBtn.textContent = pack.resume;
      } else {
        phase.textContent = pack.ready;
        startBtn.textContent = pack.start;
      }
    }

    function stopTimer() {
      if (timerId) {
        global.clearInterval(timerId);
        timerId = null;
      }
      running = false;
    }

    startBtn.addEventListener('click', function () {
      if (running) {
        stopTimer();
        syncUI();
        return;
      }
      if (completed || remaining <= 0) {
        remaining = totalSec;
        completed = false;
      }
      var isFreshStart = remaining === totalSec;
      running = true;
      if (isFreshStart) track('wellness_pacer_start', slug);
      syncUI();
      // Counted from the end time: a phone stops the page while its screen is off.
      var endAt = Date.now() + remaining * 1000;
      timerId = global.setInterval(function () {
        remaining = Math.ceil((endAt - Date.now()) / 1000);
        if (remaining <= 0) {
          remaining = 0;
          completed = true;
          stopTimer();
          track('wellness_pacer_complete', slug);
        }
        syncUI();
      }, 1000);
    });

    resetBtn.addEventListener('click', function () {
      stopTimer();
      remaining = totalSec;
      completed = false;
      syncUI();
    });

    if (typeof global.MutationObserver === 'function') {
      var mo = new global.MutationObserver(syncUI);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    syncUI();
  }

  var IMPULSE_DEFAULTS = {
    'crypto-fomo-revenge-trading-breaker': 900,
    'altcoin-leverage-liquidation-panic-reset': 90,
    'portfolio-red-day-chart-compulsion-reset': 300,
    'late-night-impulse-shopping-cart-cooler': 300,
    'payday-lifestyle-creep-money-envy-check': 300,
    'situationship-mixed-signals-reality-check': 300,
    'ex-partner-1am-texting-orbiting-shield': 300,
    'ghosting-unread-message-spiral-breaker': 600,
    'dating-app-burnout-swipe-fatigue-reset': 300,
    'love-bombing-red-flag-reality-scanner': 300,
    'retroactive-jealousy-partner-phone-calm': 90,
    'toxic-workplace-boss-text-boundary-shield': 300,
    'shortform-2am-scroll-trance-breaker': 90,
    'bedtime-revenge-procrastination-phone-drop': 90,
    'social-flex-ragebait-envy-detox': 180,
    'comment-section-argument-rage-exit': 90,
    'sunday-night-dread-monday-cortisol-reset': 300,
    'meme-coin-rugpull-sunk-cost-exit': 600,
    'stock-earnings-gamble-fomo-pause': 600,
    'crypto-whale-alert-doomcheck-stopper': 300,
    'breadcrumbing-mixed-signals-truth-check': 300,
    'stalking-ex-social-media-detox-lock': 300,
    'jealousy-partner-phone-check-pause': 300,
    'reels-tiktok-comparison-body-money-reset': 180,
    'late-night-food-delivery-dopamine-pause': 300,
    'gacha-lootbox-one-more-pull-stopper': 300,
    'burnout-rage-quit-email-cooldown': 600,
    'crypto-airdrop-scam-fomo-pause': 300,
    'credit-card-bnpl-installment-trap-check': 600,
    'housing-rent-salary-comparison-spiral': 180,
    'texting-anxiety-typing-dots-spiral-calm': 300,
    'toxic-ex-hoovering-comeback-reality-check': 600,
    'one-sided-friendship-energy-drain-audit': 300,
    'youtube-shorts-autoplay-binge-eject': 90,
    'news-doom-war-economy-cortisol-detox': 180,
    'ai-job-replacement-midnight-panic-reset': 300,
    'perfectionist-all-or-nothing-diet-habit-reset': 180
  };

  var COOLDOWN_I18N = {
    en: { kicker: 'LIVE IMPULSE COOL-OFF LOCK', title: 'Hands-Off Adrenaline Cooldown Timer', sub: 'Put the buy/send/scroll trigger on pause while the acute wave naturally drops.', ready: 'Choose a buffer (90s–15m) and lock your hands off the trigger.', running: 'Wave peaking — keep hands off the trigger and exhale slowly…', halfway: 'Past halfway — rational prefrontal clarity is coming back online.', done: 'Cool-off complete — you just beat an autopilot impulse.', start: 'Start Cool-Off Lock', pause: 'Pause', resume: 'Resume', reset: 'Reset' },
    ko: { kicker: '실시간 충동 쿨다운 잠금 타이머', title: '매수·전송·스크롤 멈춤 카운트다운', sub: '급성 아드레날린 파도가 자연 하강할 때까지 손가락을 잠시 멈춰 두세요.', ready: '유예 시간(90초~15분)을 고르고 충동 잠금을 시작하세요.', running: '충동 파도 통과 중 — 버튼에서 손을 떼고 길게 내쉬세요…', halfway: '절반 통과 — 전전두엽의 냉정한 판단력이 돌아오고 있습니다.', done: '쿨다운 완료 — 자동반사 충동을 성공적으로 이겨냈습니다!', start: '쿨다운 잠금 시작', pause: '일시정지', resume: '계속하기', reset: '초기화' },
    zh: { kicker: '实时冲动冷却倒计时锁', title: '下单 / 发送 / 刷屏冷静缓冲器', sub: '在肾上腺素急性波峰自然回落前，先让手指离开冲动按钮。', ready: '选择缓冲时长（90秒–15分钟）开启冷静锁。', running: '情绪波峰期 — 保持双手离开按钮，缓慢呼气…', halfway: '已过半程 — 前额叶的理性判断正在恢复上线。', done: '冷却完成 — 你刚刚战胜了一次自动冲动循环！', start: '启动冷却锁', pause: '暂停', resume: '继续', reset: '重置' },
    ja: { kicker: 'リアルタイム衝動クールダウンタイマー', title: '売買・送信・スクロール停止ロック', sub: '急性衝動の波が自然に下がるまで、ボタンから手を離しておきましょう。', ready: '待機時間（90秒〜15分）を選びロックを開始してください。', running: '波を通過中 — 画面から手を離し、ゆっくり息を吐いて…', halfway: '折り返し通過 — 前頭前野の冷静な判断が戻ってきています。', done: 'クールダウン完了 — 衝動の自動反応に打ち勝ちました！', start: '冷却ロック開始', pause: '一時停止', resume: '再開', reset: 'リセット' },
    de: { kicker: 'LIVE-IMPULS-ABKÜHL-TIMER', title: 'Hände-weg-Countdown gegen Impuls-Klicks', sub: 'Pausiere Order, Nachricht oder Scroll-Trigger, bis die Adrenalinwelle abklingt.', ready: 'Wähle 90s–15m Puffer und starte die Abkühlpause.', running: 'Welle läuft ab — Hände weg vom Auslöser, ruhig ausatmen…', halfway: 'Halbzeit — ruhige Vernunft übernimmt wieder die Führung.', done: 'Abkühlung geschafft — du hast den Autopilot-Impuls gestoppt!', start: 'Abkühl-Timer starten', pause: 'Pause', resume: 'Fortsetzen', reset: 'Zurücksetzen' },
    fr: { kicker: 'MINUTEUR DE REFROIDISSEMENT IMPULSIF', title: 'Verrou Mains-Libres Anti-Clic Impulsif', sub: 'Laissez retomber la vague d’adrénaline avant d’acheter, d’envoyer ou de scroller.', ready: 'Choisissez un délai (90s–15m) et lancez la pause.', running: 'Vague en cours — mains loin du bouton, expirez lentement…', halfway: 'Mi-parcours — la clarté rationnelle revient en ligne.', done: 'Pause terminée — vous venez de briser un réflexe impulsif !', start: 'Lancer le verrou', pause: 'Pause', resume: 'Reprendre', reset: 'Réinitialiser' },
    es: { kicker: 'TEMPORIZADOR ANTI-IMPULSOS EN VIVO', title: 'Pausa Manos-Fuera para Impulsos', sub: 'Detén la compra, el mensaje o el scroll mientras baja la ola de adrenalina.', ready: 'Elige de 90s a 15m e inicia el bloqueo de calma.', running: 'Ola activa — aleja la mano del botón y exhala despacio…', halfway: 'Mitad superada — vuelve la claridad racional.', done: 'Pausa completada — venciste el piloto automático.', start: 'Iniciar pausa', pause: 'Pausar', resume: 'Continuar', reset: 'Reiniciar' },
    pt: { kicker: 'BLOQUEIO DE RESFRIAMENTO AO VIVO', title: 'Timer Mãos-Fora contra Impulsos', sub: 'Pause compras, mensagens ou scroll enquanto a onda de adrenalina cede.', ready: 'Escolha 90s–15m e ative o bloqueio de calma.', running: 'Onda passando — mãos longe do gatilho, expire devagar…', halfway: 'Metade concluída — a clareza racional está voltando.', done: 'Resfriamento completo — você venceu o impulso automático.', start: 'Iniciar bloqueio', pause: 'Pausar', resume: 'Retomar', reset: 'Redefinir' },
    id: { kicker: 'KUNCI PENDINGINAN IMPULS LANGSUNG', title: 'Timer Jeda Tangan Anti-Klik Impulsif', sub: 'Tahan tombol beli, kirim, atau scroll saat gelombang adrenalin mereda.', ready: 'Pilih jeda 90d–15m lalu mulai kunci pendinginan.', running: 'Gelombang memuncak — jauhkan jari dari tombol, hembuskan napas…', halfway: 'Lewat setengah jalan — kejernihan logika mulai kembali.', done: 'Pendinginan selesai — kamu berhasil memutus impuls otomatis.', start: 'Mulai Kunci Jeda', pause: 'Jeda', resume: 'Lanjutkan', reset: 'Atur Ulang' },
    tr: { kicker: 'CANLI DÜRTÜ SOĞUTMA KİLİDİ', title: 'Eller-Serbest Dürtü Geri Sayımı', sub: 'Adrenalin dalgası inerken alım, mesaj veya kaydırma tetikleyicisini durdurun.', ready: '90sn–15dk arası süre seçip soğutmayı başlatın.', running: 'Dalga geçiyor — elinizi tuştan çekip yavaşça nefes verin…', halfway: 'Yarıyı geçtiniz — sakin mantık geri dönüyor.', done: 'Soğutma tamamlandı — otomatik dürtüyü durdurdunuz.', start: 'Kilidi Başlat', pause: 'Duraklat', resume: 'Devam Et', reset: 'Sıfırla' },
    hi: { kicker: 'लाइव इम्पल्स कूल-ऑफ लॉक', title: 'हैंड्स-ऑफ कूलडाउन काउंटडाउन टाइमर', sub: 'जब तक एड्रेनालिन की लहर शांत न हो, बटन और स्क्रीन से हाथ दूर रखें।', ready: '90 सेकंड से 15 मिनट चुनें और कूल-ऑफ लॉक शुरू करें।', running: 'लहर जारी है — बटन से हाथ दूर रखें और धीरे सांस छोड़ें…', halfway: 'आधा समय पूरा — शांत विवेक वापस आ रहा है।', done: 'कूल-ऑफ पूरा — आपने आवेग पर नियंत्रण पा लिया।', start: 'कूल-ऑफ शुरू करें', pause: 'रोकें', resume: 'जारी रखें', reset: 'रीसेट' },
    ru: { kicker: 'ЖИВОЙ ТАЙМЕР ОХЛАЖДЕНИЯ ИМПУЛЬСА', title: 'Пауза «Руки прочь от кнопки»', sub: 'Отложите сделку, сообщение или ленту, пока волна адреналина спадает.', ready: 'Выберите буфер (90с–15м) и запустите паузу.', running: 'Волна проходит — уберите палец от экрана и плавно выдохните…', halfway: 'Половина пути — возвращается ясное мышление.', done: 'Пауза завершена — вы остановили импульс на автопилоте.', start: 'Запустить паузу', pause: 'Пауза', resume: 'Продолжить', reset: 'Сбросить' }
  };

  function formatMinSec(sec) {
    var s = Math.max(0, sec);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (r < 10 ? '0' + r : String(r));
  }

  function injectCooldownStyles() {
    if (document.getElementById('dbImpulseCooldownStyles')) return;
    var st = document.createElement('style');
    st.id = 'dbImpulseCooldownStyles';
    st.textContent = [
      '.db-cool-box{margin:18px 0 0;padding:18px;border-radius:16px;border:1px solid rgba(245,158,11,0.38);background:linear-gradient(135deg,rgba(245,158,11,0.12),rgba(99,102,241,0.12));box-sizing:border-box;max-width:100%;overflow:hidden}',
      '.db-cool-kicker{font-size:0.74rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#fbbf24;margin:0 0 4px}',
      '.db-cool-title{font-size:1.02rem;font-weight:800;color:#f8fafc;margin:0 0 4px;line-height:1.35}',
      '.db-cool-sub{font-size:0.85rem;color:#cbd5e1;margin:0 0 12px;line-height:1.45}',
      '.db-cool-presets{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}',
      '.db-cool-pill{min-height:44px;min-width:56px;padding:8px 14px;border-radius:999px;font:inherit;font-size:0.84rem;font-weight:700;cursor:pointer;border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.55);color:#cbd5e1}',
      '.db-cool-pill.is-active{background:rgba(245,158,11,0.24);border-color:#fbbf24;color:#fef3c7}',
      '.db-cool-stage{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px}',
      '.db-cool-dial{position:relative;width:76px;height:76px;flex:0 0 76px;display:flex;align-items:center;justify-content:center}',
      '.db-cool-dial svg{position:absolute;inset:0;width:76px;height:76px;transform:rotate(-90deg)}',
      '.db-cool-clock{position:relative;font-size:0.98rem;font-weight:800;font-variant-numeric:tabular-nums;color:#f8fafc}',
      '.db-cool-msg{flex:1 1 180px;font-size:0.9rem;font-weight:700;color:#f8fafc;line-height:1.45;margin:0}',
      '.db-cool-actions{display:flex;flex-wrap:wrap;gap:8px}',
      '.db-cool-btn{min-height:44px;min-width:44px;padding:10px 16px;border-radius:12px;font:inherit;font-size:0.88rem;font-weight:700;cursor:pointer;border:1px solid rgba(245,158,11,0.5);background:rgba(245,158,11,0.22);color:#fef3c7}',
      '.db-cool-btn.secondary{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.16);color:#cbd5e1}',
      '@media (prefers-reduced-motion:reduce){.db-cool-dial circle{transition:none!important}}'
    ].join('');
    document.head.appendChild(st);
  }

  function mountImpulseCooldown() {
    var slug = getToolSlug();
    if (!IMPULSE_DEFAULTS[slug]) return;
    if (document.getElementById('impulseCooldownBox')) return;
    var main = document.getElementById('main');
    if (!main) return;
    var firstPanel = main.querySelector('.panel');
    if (!firstPanel) return;

    injectCooldownStyles();
    var totalSec = IMPULSE_DEFAULTS[slug];
    var remaining = totalSec;
    var running = false;
    var completed = false;
    var timerId = null;
    var CIRC = 2 * Math.PI * 33;

    var box = document.createElement('section');
    box.id = 'impulseCooldownBox';
    box.className = 'db-cool-box';
    box.setAttribute('data-impulse-cooldown', '1');

    var kicker = document.createElement('p');
    kicker.className = 'db-cool-kicker';
    var title = document.createElement('h3');
    title.className = 'db-cool-title';
    var sub = document.createElement('p');
    sub.className = 'db-cool-sub';

    var presetsRow = document.createElement('div');
    presetsRow.className = 'db-cool-presets';
    var presetDefs = [[90, '90s'], [300, '5m'], [600, '10m'], [900, '15m']];
    var pillEls = [];

    var stage = document.createElement('div');
    stage.className = 'db-cool-stage';
    var dial = document.createElement('div');
    dial.className = 'db-cool-dial';
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 76 76');
    svg.setAttribute('aria-hidden', 'true');
    var bgC = document.createElementNS(svgNS, 'circle');
    bgC.setAttribute('cx', '38'); bgC.setAttribute('cy', '38'); bgC.setAttribute('r', '33');
    bgC.setAttribute('fill', 'none'); bgC.setAttribute('stroke', 'rgba(255,255,255,0.12)'); bgC.setAttribute('stroke-width', '5');
    var fgC = document.createElementNS(svgNS, 'circle');
    fgC.setAttribute('cx', '38'); fgC.setAttribute('cy', '38'); fgC.setAttribute('r', '33');
    fgC.setAttribute('fill', 'none'); fgC.setAttribute('stroke', '#fbbf24'); fgC.setAttribute('stroke-width', '5');
    fgC.setAttribute('stroke-linecap', 'round');
    fgC.setAttribute('stroke-dasharray', CIRC.toFixed(2));
    fgC.setAttribute('stroke-dashoffset', '0');
    fgC.style.transition = 'stroke-dashoffset 0.8s linear';
    svg.appendChild(bgC);
    svg.appendChild(fgC);
    var clock = document.createElement('span');
    clock.id = 'impulseCooldownClock';
    clock.className = 'db-cool-clock';
    dial.appendChild(svg);
    dial.appendChild(clock);

    var msg = document.createElement('p');
    msg.className = 'db-cool-msg';
    msg.setAttribute('aria-live', 'polite');
    stage.appendChild(dial);
    stage.appendChild(msg);

    var actions = document.createElement('div');
    actions.className = 'db-cool-actions';
    var startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.id = 'impulseCooldownStartBtn';
    startBtn.className = 'db-cool-btn';
    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'impulseCooldownResetBtn';
    resetBtn.className = 'db-cool-btn secondary';
    actions.appendChild(startBtn);
    actions.appendChild(resetBtn);

    function stopClock() {
      if (timerId) { global.clearInterval(timerId); timerId = null; }
      running = false;
    }

    function syncCooldownUI() {
      var pack = COOLDOWN_I18N[getLocale()] || COOLDOWN_I18N.en;
      kicker.textContent = pack.kicker;
      title.textContent = pack.title;
      sub.textContent = pack.sub;
      clock.textContent = formatMinSec(remaining);
      resetBtn.textContent = pack.reset;
      var frac = totalSec > 0 ? Math.max(0, Math.min(1, remaining / totalSec)) : 0;
      fgC.setAttribute('stroke-dashoffset', (CIRC * (1 - frac)).toFixed(2));
      pillEls.forEach(function (pair) {
        var active = pair.sec === totalSec;
        pair.el.classList.toggle('is-active', active);
        pair.el.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (completed) {
        msg.textContent = pack.done;
        startBtn.textContent = pack.start;
      } else if (running) {
        msg.textContent = remaining <= totalSec / 2 ? pack.halfway : pack.running;
        startBtn.textContent = pack.pause;
      } else if (remaining < totalSec) {
        msg.textContent = remaining <= totalSec / 2 ? pack.halfway : pack.running;
        startBtn.textContent = pack.resume;
      } else {
        msg.textContent = pack.ready;
        startBtn.textContent = pack.start;
      }
    }

    presetDefs.forEach(function (def) {
      var pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'db-cool-pill';
      pBtn.setAttribute('data-cool-sec', String(def[0]));
      pBtn.textContent = def[1];
      pBtn.addEventListener('click', function () {
        stopClock();
        totalSec = def[0];
        remaining = totalSec;
        completed = false;
        syncCooldownUI();
      });
      presetsRow.appendChild(pBtn);
      pillEls.push({ sec: def[0], el: pBtn });
    });

    startBtn.addEventListener('click', function () {
      if (running) { stopClock(); syncCooldownUI(); return; }
      if (completed || remaining <= 0) { remaining = totalSec; completed = false; }
      var isFresh = remaining === totalSec;
      running = true;
      if (isFresh && typeof global.gtag === 'function') {
        try { global.gtag('event', 'impulse_cooldown_start', { event_category: 'engagement', tool_slug: slug, duration_sec: totalSec, content_locale: getLocale() }); } catch (_) {}
      }
      syncCooldownUI();
      // Counted from the end time: a phone stops the page while its screen is off.
      var endAt = Date.now() + remaining * 1000;
      timerId = global.setInterval(function () {
        remaining = Math.ceil((endAt - Date.now()) / 1000);
        if (remaining <= 0) {
          remaining = 0;
          completed = true;
          stopClock();
          if (typeof global.gtag === 'function') {
            try { global.gtag('event', 'impulse_cooldown_complete', { event_category: 'engagement', tool_slug: slug, duration_sec: totalSec, content_locale: getLocale() }); } catch (_) {}
          }
        }
        syncCooldownUI();
      }, 1000);
    });

    resetBtn.addEventListener('click', function () {
      stopClock();
      remaining = totalSec;
      completed = false;
      syncCooldownUI();
    });

    box.appendChild(kicker);
    box.appendChild(title);
    box.appendChild(sub);
    box.appendChild(presetsRow);
    box.appendChild(stage);
    box.appendChild(actions);

    main.insertBefore(box, firstPanel);

    if (typeof global.MutationObserver === 'function') {
      var mo2 = new global.MutationObserver(syncCooldownUI);
      mo2.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    syncCooldownUI();
  }

  function mountAll() {
    mountPacer();
    mountImpulseCooldown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll, { once: true });
  } else {
    mountAll();
  }

  global.DopaBrainCalmPacer = { version: '2026-12-03', mount: mountAll, mountImpulseCooldown: mountImpulseCooldown };
})(window);
