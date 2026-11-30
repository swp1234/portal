/* Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker | DopaBrain",
    "metaDesc": "Tempted to chase a sudden 12% green candle or revenge-trade after a red-day loss? Audit 5 behavioral-finance impulse loops and activate a 15-minute cooling-off shield locally.",
    "kicker": "BEHAVIORAL FINANCE PSYCHOLOGY • FOMO & REVENGE-TRADING BREAKER",
    "heroTitle": "Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker",
    "heroLead": "Tempted to chase a sudden 12% green candle or revenge-trade after a red-day loss? Audit 5 behavioral-finance impulse loops and activate a 15-minute cooling-off shield locally.",
    "chip1": "5 Trading Traps",
    "chip2": "15-Min Cool-Off",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TRADING IMPULSE SIGNALS BEFORE TAPPING BUY/SELL (1 = CALM, 5 = TILTED)",
    "step1Title": "How strongly are FOMO, loss aversion, or chart adrenaline pulling your hand right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My pre-written rule before making any trade (educational self-note, 100% local):",
    "ctaBtn": "Run My 15-Min Trading Calm Check",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL-FINANCE IMPULSE SHIELD",
    "noteTitle": "My Personal Trading Guardrail",
    "meterLabel": "Decision Composure Index",
    "scriptTitle": "15-Minute Anti-Tilt Rule (Pause Before Acting on Adrenaline)",
    "stepsTitle": "3 Behavioral-Finance Moves to Prevent Regretful Trades",
    "stickyTitle": "Are market swings spiking your daily stress load?",
    "stickySub": "Check your 5-axis Stress Profile (Free 2 Min)",
    "stickyBtn": "Stress Check →",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Summary Card (PNG)",
    "copyBtn": "Copy Script",
    "shareBtn": "Share Tool",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기 | DopaBrain",
    "metaDesc": "급등 추격 포모와 손실 직후 복구매매 충동을 행동재무 심리학으로 점검하고 15분 쿨다운을 실행합니다.",
    "kicker": "행동재무 심리 · 비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기",
    "heroTitle": "비트코인·코인·주식 FOMO & 뇌동매매·복구매매 차단기",
    "heroLead": "급등 추격 포모와 손실 직후 복구매매 충동을 행동재무 심리학으로 점검하고 15분 쿨다운을 실행합니다.",
    "chip1": "5가지 뇌동매매 함정",
    "chip2": "15분 쿨다운 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 매수·매도 버튼 누르기 전 충동 신호 점검 (1 = 냉정, 5 = 흥분/패닉)",
    "step1Title": "지금 차트 급등락·포모(FOMO)·손실 복구 심리가 얼마나 강하게 올라오고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 매매 버튼 전 스스로 지킬 나만의 원칙 1줄 (교육용 개인 메모, 100% 로컬):",
    "ctaBtn": "내 뇌동매매 쿨다운 진단 보기",
    "resultBadge": "2단계 • 행동재무학 기반 뇌동매매 차단 프로토콜",
    "noteTitle": "나의 매매 원칙 메모",
    "meterLabel": "투자 판단 냉정 지수",
    "scriptTitle": "아드레날린 매매를 멈추는 15분 쿨다운 1문장 원칙",
    "stepsTitle": "후회하는 뇌동매매를 막는 3단계 행동심리 수칙",
    "stickyTitle": "코인·주식 급등락이 일상 스트레스까지 흔들고 있나요?",
    "stickySub": "무료 2분 5영역 스트레스 체크 바로가기",
    "stickyBtn": "스트레스 체크 →",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 요약 카드 저장 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "도구 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "比特币与股票FOMO及报复性交易冷静中断器 | DopaBrain",
    "heroTitle": "比特币与股票FOMO及报复性交易冷静中断器",
    "heroLead": "评估追涨FOMO与亏损后报复性交易冲动，本地启动15分钟行为金融冷静盾。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "ビットコイン・株FOMO＆リベンジ売買ストッパー | DopaBrain",
    "heroTitle": "ビットコイン・株FOMO＆リベンジ売買ストッパー",
    "heroLead": "急騰への焦りや損失直後の取り返し売買衝動を点検し、15分クールダウンを実行します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Freno de FOMO Cripto/Bolsa y Trading por Revancha | DopaBrain",
    "heroTitle": "Freno de FOMO Cripto/Bolsa y Trading por Revancha",
    "heroLead": "Evalúa 5 impulsos de psicología financiera y activa una pausa de 15 minutos antes de operar.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Freio de FOMO Cripto/Ações e Trade de Vingança | DopaBrain",
    "heroTitle": "Freio de FOMO Cripto/Ações e Trade de Vingança",
    "heroLead": "Audite 5 armadilhas emocionais do mercado e ative uma pausa local de 15 minutos antes de agir.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Krypto- & Aktien-FOMO / Revenge-Trading-Stopper | DopaBrain",
    "heroTitle": "Krypto- & Aktien-FOMO / Revenge-Trading-Stopper",
    "heroLead": "Prüfe 5 Verhaltensfinanz-Impulse lokal und aktiviere eine 15-Minuten-Abkühlpause vor jedem Order-Klick.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Coupe-Circuit FOMO Crypto/Bourse & Revenge Trading | DopaBrain",
    "heroTitle": "Coupe-Circuit FOMO Crypto/Bourse & Revenge Trading",
    "heroLead": "Évaluez 5 pièges de finance comportementale en local et activez une pause calme de 15 minutes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Стоп-кран для крипто/биржевого FOMO и тильта | DopaBrain",
    "heroTitle": "Стоп-кран для крипто/биржевого FOMO и тильта",
    "heroLead": "Оцените 5 импульсов поведенческих финансов и включите 15-минутную паузу до сделки.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "क्रिप्टो/स्टॉक FOMO और रिवेंज-ट्रेडिंग ब्रेकर | DopaBrain",
    "heroTitle": "क्रिप्टो/स्टॉक FOMO और रिवेंज-ट्रेडिंग ब्रेकर",
    "heroLead": "बाज़ार के आवेग और FOMO को जांचें और कोई भी कदम उठाने से पहले 15-मिनट शांत ब्रेक लें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemutus FOMO Kripto/Saham & Revenge Trading | DopaBrain",
    "heroTitle": "Pemutus FOMO Kripto/Saham & Revenge Trading",
    "heroLead": "Audit 5 jebakan psikologi trading secara lokal dan aktifkan jeda tenang 15 menit sebelum transaksi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kripto ve Borsa FOMO / İntikam İşlemi Kırıcı | DopaBrain",
    "heroTitle": "Kripto ve Borsa FOMO / İntikam İşlemi Kırıcı",
    "heroLead": "5 davranışsal finans dürtüsünü kontrol edin ve işlem öncesi 15 dakikalık sakinleşme molası verin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "green_candle_fomo",
    "en": "Green-Candle FOMO — Feeling panicked that everyone else is getting rich right now if you don’t jump in",
    "ko": "급등 추격 포모(FOMO) — 지금 안 사면 나만 벼락거지 될 것 같은 극심한 조급함"
  },
  {
    "id": "revenge_loss_chase",
    "en": "Revenge-Trading Urge — Wanting to immediately double risk to win back today’s red-day loss",
    "ko": "복구매매 충동 — 방금 본 손실을 오늘 안에 바로 만회하려고 레버리지·비중을 키우고 싶음"
  },
  {
    "id": "one_min_chart_glued",
    "en": "1-Minute Chart Trance — Staring at live ticks and feeling your heart race on every 0.5% wiggle",
    "ko": "1분봉 중독 — 실시간 호가창에서 눈을 떼지 못하고 작은 등락마다 심장이 뜀"
  },
  {
    "id": "social_hype_trigger",
    "en": "Social-Feed Hype — Acting on a viral X/YouTube/Telegram screenshot instead of your own thesis",
    "ko": "커뮤니티·숏폼 선동 — 수익 인증샷이나 자극적 썸네일을 보고 충동적으로 흔들림"
  },
  {
    "id": "sleep_deprived_trade",
    "en": "Late-Night Fatigue — Making money decisions past midnight when prefrontal impulse control is lowest",
    "ko": "심야 피로 매매 — 전전두엽 판단력이 바닥난 밤 11시 이후에 큰 결정을 내리려 함"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Emotional Tilt — Lock the App for 15 Minutes Before Touching Any Order",
    "koT": "강한 감정 흥분(틸트) — 지금 당장 앱을 15분 닫고 손부터 떼세요",
    "enD": "Kahneman & Tversky’s Prospect Theory shows losses hurt ~2.25x more than equal gains feel good, hijacking rational risk control. Stepping away for 15 minutes saves more money than any indicator.",
    "koD": "카너먼과 트버스키의 전망이론에 따르면 손실의 고통은 같은 이익의 기쁨보다 약 2.25배 크게 뇌를 강타합니다. 지금 15분만 화면에서 손을 떼는 것이 어떤 차트 지표보다 자산을 크게 지킵니다.",
    "enS": "\"The market will still be open in 15 minutes. I never place an order while my heart rate is elevated or right after a loss.\"",
    "koS": "\"시장은 15분 뒤에도 열려 있다. 심장이 뛰거나 손실 직후 흥분한 상태에서는 절대 주문을 넣지 않는다.\"",
    "enL": [
      "Close the 1-minute chart and put your phone in another room for 15 full minutes.",
      "Drink a glass of cold water and take 3 slow physiological sighs (double inhale, long exhale).",
      "Write down your thesis and maximum downside on paper before ever reopening the app."
    ],
    "koL": [
      "지금 바로 1분봉·호가창을 닫고 15분간 스마트폰을 다른 방에 두세요.",
      "찬물 한 잔을 마시고 생리적 한숨 호흡(짧게 두 번 들이마시고 길게 내쉬기)을 3회 하세요.",
      "앱을 다시 열기 전, 진입 근거와 감당 가능한 최대 손실을 종이에 3줄 적어 보세요."
    ]
  },
  "mid": {
    "enT": "Elevated Market Noise — Zoom Out to Weekly Timeframe & Mute Hype Feeds",
    "koT": "시장 소음 과다 — 일봉/주봉으로 시야를 넓히고 자극적 커뮤니티를 닫으세요",
    "enD": "Your impulses are manageable, but noisy social alerts and short-timeframe charts are creating artificial urgency.",
    "koD": "아직 통제 가능하지만, 실시간 알림과 커뮤니티 소음이 가짜 긴급함을 만들고 있습니다.",
    "enS": "\"Noise moves prices by the minute; calm written rules protect capital by the year.\"",
    "koS": "\"소음은 분 단위로 마음을 흔들지만, 미리 적어 둔 원칙은 연 단위로 나를 지킨다.\"",
    "enL": [
      "Turn off real-time price-alert push notifications today.",
      "Zoom charts out from 5-min ticks to daily/weekly context.",
      "Set a strict rule: zero financial decisions after 10 PM."
    ],
    "koL": [
      "오늘 바로 실시간 가격 급등락 푸시 알림을 끄세요.",
      "분봉 대신 일봉·주봉 단위로만 시야를 넓혀 보세요.",
      "밤 10시 이후엔 절대 매매 버튼을 누르지 않는 원칙을 고정하세요."
    ]
  },
  "high": {
    "enT": "Calm Behavioral Discipline — Process Over Adrenaline",
    "koT": "냉정한 행동 규율 — 아드레날린이 아닌 원칙 중심의 판단",
    "enD": "You are observing market volatility with emotional distance rather than impulsive chasing.",
    "koD": "변동성 속에서도 감정에 휘둘리지 않고 원칙과 거리두기를 잘 유지하고 있습니다.",
    "enS": "\"Skipping an impulsive trade is also a winning decision.\"",
    "koS": "\"충동 매매를 건너뛴 하루도 훌륭한 승리다.\"",
    "enL": [
      "Log one calm non-trade decision you are proud of.",
      "Keep fixed check-in windows (max 2x/day).",
      "Remember: this tool is behavioral self-reflection only, not financial advice."
    ],
    "koL": [
      "오늘 충동을 참고 지킨 원칙 1줄을 기록해 두세요.",
      "시세 확인은 하루 최대 2회 정해진 시간으로만 유지하세요.",
      "참고: 본 도구는 행동심리 자기성찰 도구이며 투자 자문이 아닙니다."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_crypto_fomo_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "crypto_fomo_breaker_complete", { tool_slug: "crypto-fomo-revenge-trading-breaker", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = state.lang === 'ko' ? ax.ko : ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var isKo = state.lang === 'ko';
    document.getElementById('verdictTitle').textContent = isKo ? res.tier.koT : res.tier.enT;
    document.getElementById('verdictDesc').textContent = isKo ? res.tier.koD : res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = isKo ? res.tier.koS : res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (isKo ? res.tier.koL : res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/crypto-fomo-revenge-trading-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crypto-fomo-revenge-trading-breaker", filename: "dopabrain-crypto-fomo-revenge-trading-breaker-card.png",
        badge: "BEHAVIORAL FINANCE PSYCHOLOGY • FOMO & REVENGE-TRADING BREAKER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#f59e0b", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();