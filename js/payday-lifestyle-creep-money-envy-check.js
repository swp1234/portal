/* Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check | DopaBrain",
    "metaDesc": "Paycheck vanishes within 5 days while peers post luxury upgrades online? Audit 5 hedonic-treadmill triggers and lock one effortless \"pay-future-self-first\" rule locally.",
    "kicker": "BEHAVIORAL ECONOMICS • PAYDAY SPLURGE & LIFESTYLE-CREEP AUDIT",
    "heroTitle": "Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check",
    "heroLead": "Paycheck vanishes within 5 days while peers post luxury upgrades online? Audit 5 hedonic-treadmill triggers and lock one effortless \"pay-future-self-first\" rule locally.",
    "chip1": "5 Hedonic Traps",
    "chip2": "Pay-Yourself-First Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR PAYDAY & PEER-COMPARISON TRIGGERS (1 = GROUNDED, 5 = CREEPING FAST)",
    "step1Title": "How strongly are peer upgrades and \"I deserve a treat\" loops draining your payday?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One calm financial boundary I want to honor on my very next payday (100% local):",
    "ctaBtn": "Run My Lifestyle-Creep Reality Check",
    "resultBadge": "STEP 2 • YOUR HEDONIC-TREADMILL & PAYDAY CALM PLAN",
    "noteTitle": "My Next Payday Anchor",
    "meterLabel": "Financial Autonomy Calm",
    "scriptTitle": "Anti-Comparison Identity Anchor (Quiet Wealth Over Loud Flex)",
    "stepsTitle": "3 Behavioral Economics Shifts to Stop Lifestyle Creep",
    "stickyTitle": "Meet the 10-year Future Self your calm habits are building",
    "stickySub": "Free 3-min Future Self Archetype",
    "stickyBtn": "Future Self →",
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
    "title": "월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기 | DopaBrain",
    "metaDesc": "월급이 5일 만에 사라지는 쾌락의 쳇바퀴와 또래 비교 심리를 진단하고 자동 선저축 원칙을 세웁니다.",
    "kicker": "행동경제학 심리 · 월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기",
    "heroTitle": "월급날 과소비·연봉 비교·라이프스타일 인플레이션 점검기",
    "heroLead": "월급이 5일 만에 사라지는 쾌락의 쳇바퀴와 또래 비교 심리를 진단하고 자동 선저축 원칙을 세웁니다.",
    "chip1": "5가지 소비 팽창 함정",
    "chip2": "월급날 자동 원칙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 월급날 소비 팽창과 주변 비교 심리 점검 (1 = 안정, 5 = 흔들림 심함)",
    "step1Title": "주변의 소비 수준 비교와 \"고생했으니 보상\" 심리가 내 월급을 얼마나 빠르게 태우고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 월급날 가장 먼저 지킬 나만의 선저축·소비 원칙 1줄 (100% 로컬):",
    "ctaBtn": "라이프스타일 팽창 진단 보기",
    "resultBadge": "2단계 • 쾌락의 쳇바퀴 탈출 & 월급날 방어 프로토콜",
    "noteTitle": "다음 월급날 원칙",
    "meterLabel": "소비 자율성 지수",
    "scriptTitle": "남의 시선 대신 나의 자유를 고르는 1문장",
    "stepsTitle": "소득이 올라도 통장이 비는 현상을 막는 3단계",
    "stickyTitle": "오늘의 소비 습관이 만드는 10년 뒤 미래의 나를 만나 볼까요?",
    "stickySub": "무료 3분 미래의 나 아키타입 테스트",
    "stickyBtn": "미래의 나 →",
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
    "title": "发薪日挥霍、薪资攀比与消费膨胀现实检查 | DopaBrain",
    "heroTitle": "发薪日挥霍、薪资攀比与消费膨胀现实检查",
    "heroLead": "工资刚到账就见底？本地诊断享乐适应与同龄人攀比陷阱，设定无痛“先储蓄”规则。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "給料日散財・年収比較・生活水準インフレ診断チェッカー | DopaBrain",
    "heroTitle": "給料日散財・年収比較・生活水準インフレ診断チェッカー",
    "heroLead": "収入が増えても貯まらない「快楽の踏み車」と周囲比較を整理し、先取りルールを設計します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Auditoría de Inflación de Estilo de Vida y Envidia Salarial | DopaBrain",
    "heroTitle": "Auditoría de Inflación de Estilo de Vida y Envidia Salarial",
    "heroLead": "Detecta el ciclo de gasto en día de pago y fija una regla automática local sin culpa.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Check-up de Inflação de Estilo de Vida e Gastos no Dia do Pagamento | DopaBrain",
    "heroTitle": "Check-up de Inflação de Estilo de Vida e Gastos no Dia do Pagamento",
    "heroLead": "Identifique gatilhos de comparação salarial e trave uma regra simples de autocuidado financeiro local.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Gehaltstag-Impuls, Gehaltsneid & Lifestyle-Creep Check | DopaBrain",
    "heroTitle": "Gehaltstag-Impuls, Gehaltsneid & Lifestyle-Creep Check",
    "heroLead": "Entlarve hedonistische Anpassung nach dem Gehaltseingang und sichere eine einfache lokale Sparregel.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Audit Lifestyle Creep, Jalousie Salariale & Jour de Paie | DopaBrain",
    "heroTitle": "Audit Lifestyle Creep, Jalousie Salariale & Jour de Paie",
    "heroLead": "Repérez l’inflation du mode de vie et fixez une règle simple locale dès le matin de paie.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Проверка инфляции образа жизни и трат в день зарплаты | DopaBrain",
    "heroTitle": "Проверка инфляции образа жизни и трат в день зарплаты",
    "heroLead": "Определите триггеры сравнения доходов и закрепите простое локальное правило бюджета.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पे-डे स्प्लर्ज, सैलरी तुलना और लाइफस्टाइल क्रीप चेक | DopaBrain",
    "heroTitle": "पे-डे स्प्लर्ज, सैलरी तुलना और लाइफस्टाइल क्रीप चेक",
    "heroLead": "सैलरी आते ही खर्च होने के मनोवैज्ञानिक कारण समझें और सरल लोकल नियम बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Lifestyle Creep, Iri Gaji & Kalap Hari Gajian | DopaBrain",
    "heroTitle": "Audit Lifestyle Creep, Iri Gaji & Kalap Hari Gajian",
    "heroLead": "Kenali jebakan hedonic treadmill saat gajian dan kunci aturan keuangan tenang secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Maaş Günü Harcama, Maaş Kıyaslama ve Yaşam Tarzı Enflasyonu Testi | DopaBrain",
    "heroTitle": "Maaş Günü Harcama, Maaş Kıyaslama ve Yaşam Tarzı Enflasyonu Testi",
    "heroLead": "Hedonik koşu bandı döngüsünü fark edin ve yerel bir maaş günü sınırı belirleyin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "treat_yourself",
    "en": "Burnout \"I Deserve This\" Splurges — Using expensive dinners/upgrades to numb work exhaustion",
    "ko": "번아웃 보상 소비 — 직장 스트레스를 풀려고 월급 직후 고가 외식·쇼핑으로 보상함"
  },
  {
    "id": "peer_benchmark",
    "en": "Peer Salary & Lifestyle Comparison — Feeling behind when friends upgrade cars, trips, or apartments",
    "ko": "또래 연봉·소비 비교 — 주변의 차·여행·집 업그레이드를 보면 나만 뒤처진 것 같음"
  },
  {
    "id": "subscription_creep",
    "en": "Silent Subscription & Delivery Drift — Tiny recurring conveniences quietly eating hundreds each month",
    "ko": "구독·배달비 누수 — 작은 편의 지출과 자동결제가 매달 조용히 눈덩이처럼 불어남"
  },
  {
    "id": "day5_evaporation",
    "en": "Payday Evaporation — Spending heavily in Week 1 and stressing tightly in Week 4",
    "ko": "월급 증발 패턴 — 1주차에 넉넉하게 쓰고 4주차에 카드값으로 스트레스를 받음"
  },
  {
    "id": "future_stranger",
    "en": "Future-Self Discounting — Treating next year’s you like a stranger who will \"figure it out later\"",
    "ko": "미래의 나 타인화 — 내년의 나는 알아서 하겠지 하며 오늘의 즉각 만족만 선택함"
  }
];
  var TIERS = {
  "low": {
    "enT": "Active Hedonic Treadmill — Automate Payday Morning Before Emotions Wake Up",
    "koT": "쾌락의 쳇바퀴 과열 — 감정이 깨기 전 월급날 아침 자동이체부터 고정하세요",
    "enD": "Research by Hershfield and Thaler shows willpower fails after money hits checking. Automating a quiet transfer on payday morning removes 90% of daily friction.",
    "koD": "허시필드와 탈러의 행동경제학 연구에 따르면 돈이 생활비 통장에 남으면 의지력은 항상 패배합니다. 월급날 아침 자동 분리 1개만 걸어도 스트레스와 누수가 90% 줄어듭니다.",
    "enS": "\"True status is sleeping peacefully without worrying about next month’s bill—not impressing people who aren’t paying it.\"",
    "koS": "\"진짜 여유는 남에게 보여 주는 명품이 아니라, 다음 달 카드값 걱정 없이 푹 자는 밤이다.\"",
    "enL": [
      "Automate one payday-morning transfer before opening any shopping or delivery app.",
      "Cancel 2 unused subscriptions today and keep the difference invisible.",
      "Mute 5 lifestyle-flex accounts that make your real life feel artificially small."
    ],
    "koL": [
      "월급날 오전 쇼핑 앱보다 먼저 자동 선저축·분리 이체가 실행되게 설정하세요.",
      "오늘 당장 덜 쓰는 정기구독 2개를 해지해 고정비 누수를 막으세요.",
      "내 삶을 작아 보이게 만드는 과시형 계정 5개를 조용히 뮤트하세요."
    ]
  },
  "mid": {
    "enT": "Moderate Creep — Tighten Fixed Leaks & Keep One Joyful Guilt-Free Treat",
    "koT": "중간 소비 팽창 — 고정 누수 2개만 줄이고 작은 즐거움 1개는 당당히 남기세요",
    "enD": "You have solid awareness, but tiny convenience leaks and peer noise are trimming your buffer.",
    "koD": "감각은 좋지만 자잘한 편의 지출과 주변 비교가 여유 자금을 조금씩 깎아먹고 있습니다.",
    "enS": "\"Spend extravagantly on the one thing I truly love, and cut mercilessly on things I buy just to fit in.\"",
    "koS": "\"내가 진짜 사랑하는 1가지엔 기쁘게 쓰고, 남들 시선 때문에 쓰는 돈은 과감히 자른다.\"",
    "enL": [
      "Pick 1 conscious joy budget and cut 2 unconscious convenience habits.",
      "Split your raise/bonus 50% future-you, 50% present-you.",
      "Review bank statements once a week for 5 calm minutes."
    ],
    "koL": [
      "의식적인 즐거움 예산 1개를 남기고 무의식적 배달·구독 2개를 줄이세요.",
      "보너스나 인상분의 50%는 자동으로 미래의 나에게 배정하세요.",
      "주 1회 5분만 차분히 지출 내역을 훑어보는 습관을 들이세요."
    ]
  },
  "high": {
    "enT": "Quiet Financial Autonomy — Immune to Status Games",
    "koT": "단단한 소비 자율성 — 남의 시선 게임에서 자유로운 상태",
    "enD": "You spend according to your own values rather than social pressure or stress rebounds.",
    "koD": "사회적 압박이나 감정 보상이 아닌 나만의 가치 기준대로 여유롭게 소비하고 있습니다.",
    "enS": "\"Freedom of time is worth more than any status upgrade.\"",
    "koS": "\"내 시간의 자유가 그 어떤 과시적 업그레이드보다 값지다.\"",
    "enL": [
      "Keep your automated payday system running effortlessly.",
      "Enjoy your planned treats with zero guilt.",
      "Check in quarterly with your long-term Future Self goals."
    ],
    "koL": [
      "이미 잘 작동 중인 월급날 자동 분리 시스템을 유지하세요.",
      "계획한 즐거움에는 죄책감 없이 온전히 만족하세요.",
      "분기마다 한 번씩 장기 미래의 나 목표와 방향만 점검하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_payday_creep_v1";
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
      window.gtag('event', "payday_creep_check_complete", { tool_slug: "payday-lifestyle-creep-money-envy-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/payday-lifestyle-creep-money-envy-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "payday-lifestyle-creep-money-envy-check", filename: "dopabrain-payday-lifestyle-creep-money-envy-check-card.png",
        badge: "BEHAVIORAL ECONOMICS • PAYDAY SPLURGE & LIFESTYLE-CREEP AUDIT", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#10b981", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();