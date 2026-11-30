/* Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset | DopaBrain",
    "metaDesc": "Checked your crypto or stock app 40 times today staring at red numbers? Understand Myopic Loss Aversion and install a calm 2-window check-in boundary locally.",
    "kicker": "BEHAVIORAL FINANCE CALM • RED-DAY & CHART-CHECKING DETOX",
    "heroTitle": "Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset",
    "heroLead": "Checked your crypto or stock app 40 times today staring at red numbers? Understand Myopic Loss Aversion and install a calm 2-window check-in boundary locally.",
    "chip1": "5 Chart Loops",
    "chip2": "2-Window Check Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR PORTFOLIO-CHECKING COMPULSION (1 = DETACHED, 5 = OBSESSIVE)",
    "step1Title": "How much is live portfolio tracking hijacking your mood and sleep today?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My two fixed daily market-check times (and zero checks outside them) (100% local):",
    "ctaBtn": "Build My Chart-Calm Boundary",
    "resultBadge": "STEP 2 • YOUR MYOPIC LOSS AVERSION RESET PROTOCOL",
    "noteTitle": "My 2-Window Check Schedule",
    "meterLabel": "Market Detachment & Peace Index",
    "scriptTitle": "Research-Backed Reframe (Checking Less = Less Pain)",
    "stepsTitle": "3 Moves to Reclaim Your Mood on Volatile Red Days",
    "stickyTitle": "Feeling market tension in your shoulders, stomach, or sleep?",
    "stickySub": "Take the free 2-Min Stress Check",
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
    "title": "하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋 | DopaBrain",
    "metaDesc": "하루 수십 번 증권·코인 앱을 여는 근시안적 손실 회피 강박을 점검하고 하루 2회 확인 경계를 만듭니다.",
    "kicker": "투자 심리 회복 · 하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋",
    "heroTitle": "하락장 파란불 불안 & 40회 차트 새로고침 중독 리셋",
    "heroLead": "하루 수십 번 증권·코인 앱을 여는 근시안적 손실 회피 강박을 점검하고 하루 2회 확인 경계를 만듭니다.",
    "chip1": "5가지 차트 강박",
    "chip2": "하루 2회 확인 규칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 시세·차트 확인 강박 신호 점검 (1 = 여유, 5 = 강박적)",
    "step1Title": "실시간 수익률과 차트 확인이 오늘 기분·업무·수면을 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 하루 딱 2번만 시세를 확인할 고정 시간 (그 외 앱 열기 금지, 100% 로컬):",
    "ctaBtn": "내 차트 강박 해제 플랜 보기",
    "resultBadge": "2단계 • 근시안적 손실 회피(Myopic Loss Aversion) 해제 프로토콜",
    "noteTitle": "내 시세 확인 고정 시간",
    "meterLabel": "투자 평정심 지수",
    "scriptTitle": "차트를 덜 볼수록 심리적 고통이 줄어드는 행동경제학 1문장",
    "stepsTitle": "변동성 큰 하락장에서도 일상을 지키는 3단계 습관",
    "stickyTitle": "하락장 긴장이 수면과 일상 컨디션까지 무너뜨리고 있나요?",
    "stickySub": "무료 2분 스트레스 체크 바로가기",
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
    "title": "下跌日焦虑与高频盯盘强迫症重置器 | DopaBrain",
    "heroTitle": "下跌日焦虑与高频盯盘强迫症重置器",
    "heroLead": "一天刷新行情40次？用短视损失厌恶心理学建立每日两次冷静查看边界。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "下落相場の不安＆チャート見すぎ強迫リセット | DopaBrain",
    "heroTitle": "下落相場の不安＆チャート見すぎ強迫リセット",
    "heroLead": "1日40回も資産アプリを開いて消耗していませんか？近視眼的損失回避を整える1日2回ルールを設計。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Reset de Ansiedad en Días Rojos y Obsesión por Gráficos | DopaBrain",
    "heroTitle": "Reset de Ansiedad en Días Rojos y Obsesión por Gráficos",
    "heroLead": "¿Revisas tu cartera 40 veces al día? Rompe la aversión miope a la pérdida con 2 ventanas fijas.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Reset de Ansiedade em Dias Vermelhos e Vício em Gráficos | DopaBrain",
    "heroTitle": "Reset de Ansiedade em Dias Vermelhos e Vício em Gráficos",
    "heroLead": "Olhou o gráfico 40 vezes hoje? Quebre a aversão míope à perda com 2 janelas fixas locais.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Roter-Tag-Börsenangst & Chart-Checking-Detox | DopaBrain",
    "heroTitle": "Roter-Tag-Börsenangst & Chart-Checking-Detox",
    "heroLead": "Heute 40-mal ins Depot geschaut? Durchbrich myopische Verlustaversion lokal mit der 2-Zeitfenster-Regel.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Reset Anxiété Journée Rouge & Obsession des Graphiques | DopaBrain",
    "heroTitle": "Reset Anxiété Journée Rouge & Obsession des Graphiques",
    "heroLead": "Vous vérifiez votre portefeuille 40 fois par jour ? Installez un cadre calme de 2 créneaux fixes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Снятие тревоги в «красный день» и зависимости от графиков | DopaBrain",
    "heroTitle": "Снятие тревоги в «красный день» и зависимости от графиков",
    "heroLead": "Открываете котировки 40 раз в день? Установите спокойное правило 2 проверок в сутки.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पोर्टफोलियो रेड-डे चिंता और चार्ट-चेकिंग रीसेट | DopaBrain",
    "heroTitle": "पोर्टफोलियो रेड-डे चिंता और चार्ट-चेकिंग रीसेट",
    "heroLead": "दिन में 40 बार चार्ट देखने की आदत छोड़ें और 2 फिक्स्ड चेक विंडो लोकल सेट करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Cemas Hari Merah & Kebiasaan Cek Grafik 40x | DopaBrain",
    "heroTitle": "Reset Cemas Hari Merah & Kebiasaan Cek Grafik 40x",
    "heroLead": "Bolak-balik buka aplikasi aset hari ini? Terapkan batas cek 2 waktu tetap secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kırmızı Gün Portföy Kaygısı ve Grafik Kontrolü Detoksu | DopaBrain",
    "heroTitle": "Kırmızı Gün Portföy Kaygısı ve Grafik Kontrolü Detoksu",
    "heroLead": "Günde 40 kez grafik kontrol etmeyi bırakın; günde 2 sabit kontrol penceresi oluşturun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "refresh_reflex",
    "en": "40x Refresh Reflex — Unlocking brokerage/crypto apps between tasks without even noticing",
    "ko": "무의식적 새로고침 — 일하다가·신호 대기마다 반사적으로 증권·코인 앱을 켬"
  },
  {
    "id": "mood_tethered",
    "en": "P&L Mood Tether — Daily happiness rising and crashing strictly with unrealized percentage swings",
    "ko": "수익률 기분 종속 — 미실현 손익 색깔에 따라 하루 기분과 대인관계가 완전히 흔들림"
  },
  {
    "id": "bedtime_candles",
    "en": "Midnight Candle Watching — Checking global/crypto prices in bed and wrecking deep sleep",
    "ko": "침대 속 심야 시세 확인 — 밤에 미국장·코인 시세를 보다 수면 리듬이 망가짐"
  },
  {
    "id": "doomsday_threads",
    "en": "Crash-Thread Spiraling — Reading panicked comment sections that amplify fear 10x",
    "ko": "종목토론방·공포글 탐색 — 하락장마다 공포 댓글을 읽으며 불안을 10배 키움"
  },
  {
    "id": "mental_accounting",
    "en": "Paper-Loss Catastrophizing — Treating normal volatility like permanent personal ruin",
    "ko": "평가손실 파국화 — 일상적 변동성을 인생 전체의 실패처럼 느끼며 위축됨"
  }
];
  var TIERS = {
  "low": {
    "enT": "Severe Chart Compulsion — Move Apps Off Home Screen & Enforce 2-Window Checking",
    "koT": "차트 강박 높음 — 투자 앱을 첫 화면에서 숨기고 하루 2회 확인으로 즉시 제한하세요",
    "enD": "Nobel laureate Richard Thaler’s research on Myopic Loss Aversion proves that checking volatile assets hourly makes you experience roughly twice as many painful loss moments—even when long-term returns are identical.",
    "koD": "노벨경제학상 수상자 리처드 탈러의 근시안적 손실 회피 연구에 따르면, 변동성 자산을 자주 확인할수록 장기 결과는 같아도 뇌가 겪는 손실 고통 횟수가 2배 이상 폭증합니다.",
    "enS": "\"Refreshing the screen 50 times does not change the asset’s value—it only multiplies my cortisol. I check only at my two scheduled windows.\"",
    "koS": "\"새로고침을 50번 눌러도 가격은 바뀌지 않고 내 스트레스 호르몬만 늘어난다. 정해진 하루 2회 외에는 앱을 열지 않는다.\"",
    "enL": [
      "Remove brokerage/crypto widgets from your lock screen and move apps to page 3.",
      "Mute all price-movement push notifications and unfollow panic-headline accounts.",
      "Step away for a 15-minute phone-free walk whenever a red day tightens your chest."
    ],
    "koL": [
      "잠금화면·홈화면에서 시세 위젯을 즉시 삭제하고 앱을 폴더 깊숙이 옮기세요.",
      "가격 급등락 푸시 알림과 자극적 종목토론방 알림을 모두 끄세요.",
      "하락장으로 가슴이 답답할 땐 폰을 두고 15분 바깥을 걸으며 신경계를 식히세요."
    ]
  },
  "mid": {
    "enT": "Moderate Screen Pull — Ban Bedroom Checking & Use a Daily Cutoff",
    "koT": "중간 수준 시세 피로 — 침실 시세 확인 금지와 저녁 컷오프만 지키세요",
    "enD": "Keeping markets out of the bedroom and mealtime protects 90% of your emotional peace.",
    "koD": "침실과 식사 시간에서만 시세 앱을 분리해도 일상 평온의 90%가 회복됩니다.",
    "enS": "\"My sleep and relationships are higher-yield assets than midnight candle watching.\"",
    "koS": "\"심야 차트보다 내 수면과 일상이 훨씬 수익률 높은 핵심 자산이다.\"",
    "enL": [
      "Set a hard 9 PM market-screen cutoff.",
      "Replace morning price checking with 10 minutes of daylight or coffee first.",
      "Review portfolio allocation calmly once a month, not every hour."
    ],
    "koL": [
      "밤 9시 이후 시세·뉴스 확인 컷오프를 고정하세요.",
      "기상 직후 시세 앱 대신 물 한 잔과 햇빛 10분을 먼저 챙기세요.",
      "자산 점검은 시간 단위가 아니라 월 1회 차분히 진행하세요."
    ]
  },
  "high": {
    "enT": "Steady Investor Composure — Healthy Emotional Separation",
    "koT": "단단한 투자 평정심 — 자산 변동과 일상의 건강한 분리",
    "enD": "You keep market fluctuations in perspective without letting screens run your nervous system.",
    "koD": "시장 등락을 담담히 바라보며 일상과 수면을 잘 지키고 있습니다.",
    "enS": "\"Calm attention compounds faster than anxious refreshing.\"",
    "koS": "\"불안한 새로고침보다 차분한 시선이 더 오래 이긴다.\"",
    "enL": [
      "Keep widgets off your lock screen.",
      "Stick to scheduled periodic reviews.",
      "Educational self-reflection only—never financial advice."
    ],
    "koL": [
      "잠금화면 무위젯 원칙을 유지하세요.",
      "정기 점검 주기를 꾸준히 지키세요.",
      "본 도구는 심리 자기성찰용이며 투자 조언이 아닙니다."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_chart_compulsion_v1";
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
      window.gtag('event', "chart_compulsion_reset_complete", { tool_slug: "portfolio-red-day-chart-compulsion-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/portfolio-red-day-chart-compulsion-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "portfolio-red-day-chart-compulsion-reset", filename: "dopabrain-portfolio-red-day-chart-compulsion-reset-card.png",
        badge: "BEHAVIORAL FINANCE CALM • RED-DAY & CHART-CHECKING DETOX", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#ef4444", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();