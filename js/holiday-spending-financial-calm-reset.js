/* Year-End Spending Guilt & 2027 Money Calm Triage
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Year-End Spending Guilt & 2027 Money Calm Triage | DopaBrain",
    "metaDesc": "Feeling December gift pressure, inflation fatigue, or January credit-card dread? Triage 5 money-anxiety loops and draft a calm 3-bucket 2027 financial boundary plan locally.",
    "kicker": "2026–2027 FINANCIAL WELLNESS • SPENDING GUILT & MONEY CALM",
    "heroTitle": "Year-End Spending Guilt & 2027 Money Calm Triage",
    "heroLead": "Feeling December gift pressure, inflation fatigue, or January credit-card dread? Triage 5 money-anxiety loops and draft a calm 3-bucket 2027 financial boundary plan locally.",
    "chip1": "5 Money-Stress Loops",
    "chip2": "3-Bucket Calm Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR YEAR-END & JANUARY MONEY STRESS SIGNALS (1 = CALM, 5 = HIGH)",
    "step1Title": "Where is year-end financial pressure hitting hardest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete 2027 spending cap or subscription cut I will make this week (100% local):",
    "ctaBtn": "Build My 2027 Money Calm Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-SHAME FINANCIAL CLARITY PROTOCOL",
    "noteTitle": "My Concrete Money Boundary",
    "meterLabel": "Financial Calm & Clarity Index",
    "scriptTitle": "Warm, Zero-Awkwardness Script for Gift & Dinner Budgets",
    "stepsTitle": "3 Moves to Calm Year-End Money Anxiety in 15 Minutes",
    "stickyTitle": "Check how financial stress interacts with your overall stress load",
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
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "연말 지출 죄책감 & 2027 재정 안정(머니 캘름) 트리아지 | DopaBrain",
    "metaDesc": "12월 선물·물가 압박과 1월 카드값 불안을 10분 스냅샷과 3버킷 경계선으로 차분히 정리합니다.",
    "kicker": "2026–2027 재정 심리 · 연말 지출 죄책감 & 2027 머니 캘름 트리아지",
    "heroTitle": "연말 지출 죄책감 & 2027 재정 안정(머니 캘름) 트리아지",
    "heroLead": "12월 선물·물가 압박과 1월 카드값 불안을 10분 스냅샷과 3버킷 경계선으로 차분히 정리합니다.",
    "chip1": "5가지 지출 불안",
    "chip2": "3버킷 안정 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말 지출·1월 카드값 불안 신호 점검 (1 = 여유, 5 = 매우 불안)",
    "step1Title": "연말연시 재정 스트레스가 가장 크게 느껴지는 부분은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 정리할 2027년 지출 상한선 또는 구독 해지 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 재정 안정 플랜 만들기",
    "resultBadge": "2단계 • 자책 없는 연말·2027 재정 명료화 프로토콜",
    "noteTitle": "이번 주 실행할 재정 경계",
    "meterLabel": "재정 평온·명료 지수",
    "scriptTitle": "선물·연말 모임 예산을 부담 없이 제안하는 1문장",
    "stepsTitle": "15분 만에 연말연시 돈 불안을 가라앉히는 3단계 실행법",
    "stickyTitle": "재정 스트레스가 전체 스트레스 지수에 미치는 영향을 확인해 볼까요?",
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
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "年末消费愧疚与2027财务减压分诊器 | DopaBrain",
    "heroTitle": "年末消费愧疚与2027财务减压分诊器",
    "heroLead": "缓解年底送礼压力与一月账单焦虑，本地制定无羞耻的三桶2027财务边界计划。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "年末の出費ストレス＆2027マネー安心トリアージ | DopaBrain",
    "heroTitle": "年末の出費ストレス＆2027マネー安心トリアージ",
    "heroLead": "年末の交際費や1月のカード請求不安を整理し、3バケットの安心予算プランを作ります。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Calma Financiera Fin de Año y Presupuesto 2027 | DopaBrain",
    "heroTitle": "Calma Financiera Fin de Año y Presupuesto 2027",
    "heroLead": "Reduce la culpa por gastos navideños y organiza un plan tranquilo de 3 bloques para 2027.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Calma Financeira Fim de Ano e Plano 2027 | DopaBrain",
    "heroTitle": "Calma Financeira Fim de Ano e Plano 2027",
    "heroLead": "Alivie a ansiedade dos gastos de dezembro e crie um plano local de 3 blocos para 2027.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Jahresend-Ausgabenstress & 2027 Finanz-Ruhe-Check | DopaBrain",
    "heroTitle": "Jahresend-Ausgabenstress & 2027 Finanz-Ruhe-Check",
    "heroLead": "Löse Dezember-Geschenkdruck und Januar-Kontostress mit einem ruhigen 3-Töpfe-Plan lokal.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Apaisement Dépenses Fêtes & Budget Calme 2027 | DopaBrain",
    "heroTitle": "Apaisement Dépenses Fêtes & Budget Calme 2027",
    "heroLead": "Calmez la pression des cadeaux et des factures de janvier avec un plan local en 3 enveloppes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Финансовое спокойствие: итоги 2026 и план 2027 | DopaBrain",
    "heroTitle": "Финансовое спокойствие: итоги 2026 и план 2027",
    "heroLead": "Снимите тревогу из-за декабрьских трат и соберите спокойный план из 3 корзин на 2027 год.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "साल के अंत का खर्च तनाव और 2027 मनी काम प्लान | DopaBrain",
    "heroTitle": "साल के अंत का खर्च तनाव और 2027 मनी काम प्लान",
    "heroLead": "दिसंबर के खर्च और जनवरी के बिल तनाव को 3-बकेट बजट से शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Triase Stres Pengeluaran Akhir Tahun & Tenang 2027 | DopaBrain",
    "heroTitle": "Triase Stres Pengeluaran Akhir Tahun & Tenang 2027",
    "heroLead": "Redakan tekanan belanja Desember & susun rencana keuangan 3 pos yang tenang untuk 2027.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yıl Sonu Harcama Kaygısı ve 2027 Finansal Sakinlik | DopaBrain",
    "heroTitle": "Yıl Sonu Harcama Kaygısı ve 2027 Finansal Sakinlik",
    "heroLead": "Aralık harcama stresini ve Ocak fatura kaygısını 3 bölmeli sakin planla azaltın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "statement_avoidance",
    "en": "Ostrich Avoidance — Avoiding opening your banking app because you fear the December total",
    "ko": "명세서 회피(타조 효과) — 12월 합계 보기 두려워 은행·카드 앱을 열지 못함"
  },
  {
    "id": "gift_comparison",
    "en": "Gift & Gathering Pressure — Overspending to match others’ holiday generosity or expectations",
    "ko": "선물·모임 체면 지출 — 주변 기대치에 맞추려 예산 밖 지출을 감행함"
  },
  {
    "id": "inflation_fatigue",
    "en": "Living-Cost Squeeze — Constant background tension about groceries, rent, and 2027 prices",
    "ko": "물가 피로감 — 식비·주거비와 2027년 생활비 전망에 대한 만성 긴장"
  },
  {
    "id": "late_night_spiral",
    "en": "2 AM Money Rumination — Running worst-case math in your head instead of on paper",
    "ko": "새벽 재정 반추 — 종이에 정리하지 않고 머릿속으로만 최악의 계산을 반복함"
  },
  {
    "id": "post_purchase_guilt",
    "en": "Spending Guilt Hangover — Beating yourself up over past purchases instead of planning forward",
    "ko": "지출 후 자책 — 이미 쓴 돈을 곱씹으며 1월 회복 계획을 미룸"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Money Tension — Replace Vague Dread With a 10-Minute Numbers Snapshot",
    "koT": "재정 불안 높음 — 막연한 공포를 10분 \"숫자 직면 스냅샷\"으로 바꾸세요",
    "enD": "Unseen numbers always feel 2x scarier in your head than on paper. One 10-minute daytime look plus a calm 3-bucket January recovery plan immediately drops cortisol.",
    "koD": "보지 않은 숫자는 머릿속에서 실제보다 두 배 이상 무섭게 커집니다. 낮 시간에 딱 10분 현황을 적고 3버킷 1월 회복안을 세우면 불안이 즉각 줄어듭니다.",
    "enS": "\"I’m keeping things simple and cozy this season—how about we skip gift exchanges and just grab coffee or do a $20 secret swap?\"",
    "koS": "\"올해 연말은 서로 부담 없이 소박하게 보내고 싶어요. 선물 교환 대신 따뜻한 식사나 2만 원 이하 작은 교환으로 해볼까요?\"",
    "enL": [
      "Open your banking app for 10 minutes in daylight (never at midnight) and list exact totals.",
      "Cancel 2 unused recurring subscriptions right now for an instant 2027 cashflow win.",
      "Set a simple 3-bucket January plan: Essentials, Mini-Debt/Buffer, Guilt-Free Fun."
    ],
    "koL": [
      "밤이 아닌 낮 시간에 딱 10분 앱을 열어 정확한 숫자를 종이에 적으세요.",
      "안 쓰는 정기구독 2개를 지금 바로 해지해 즉각적인 2027년 여유 현금을 만드세요.",
      "1월 예산을 필수·비상금/상환·죄책감 없는 소확행 3버킷으로 단순화하세요."
    ]
  },
  "mid": {
    "enT": "Manageable Squeeze — Pre-Commit Your Cap & Automate One January Reset",
    "koT": "관리 가능한 압박 — 지출 상한선을 먼저 정하고 1월 저축을 자동화하세요",
    "enD": "Setting a single visible ceiling for December removes decision guilt and protects your January peace.",
    "koD": "12월 총액 상한선 하나만 미리 정해 두면 죄책감 없는 소비와 편안한 1월이 동시에 지켜집니다.",
    "enS": "\"I’m focusing on a calm 2027 savings goal, so I’m sticking to a set budget for gatherings this month.\"",
    "koS": "\"2027년 재정 목표를 차분히 지키기 위해 이번 달 모임 예산을 정해 두고 참여하고 있어요.\"",
    "enL": [
      "Use a 24-hour cooling-off rule for any non-essential online cart.",
      "Schedule a 15-minute Sunday Money Admin check once a week.",
      "Automate even a tiny $25/week transfer on Jan 2 to build momentum."
    ],
    "koL": [
      "비필수 온라인 장바구니는 24시간 보류 규칙을 적용하세요.",
      "매주 일요일 15분 재정 점검 루틴을 고정하세요.",
      "1월 2일부터 아주 작은 금액이라도 자동이체를 걸어 추진력을 만드세요."
    ]
  },
  "high": {
    "enT": "Grounded Financial Composure — Clear Boundaries & Calm 2027 Outlook",
    "koT": "안정적인 재정 평온 — 명확한 기준과 건강한 2027 전망",
    "enD": "Your spending matches your values without shame spirals. Do a quick annual subscription audit to start 2027 lean.",
    "koD": "불안이나 자책 없이 가치에 맞는 지출 기준을 지키고 있습니다. 연말 구독 정리만 가볍게 더해 보세요.",
    "enS": "\"Clarity beats perfection—every calm check-in builds financial trust with myself.\"",
    "koS": "\"완벽함보다 명료함이 중요하다. 차분한 점검이 나에 대한 재정 신뢰를 만든다.\"",
    "enL": [
      "Audit annual auto-renewals before Dec 31.",
      "Set one joyful, guilt-free mini-budget for January.",
      "Review your 2027 emergency buffer quarterly."
    ],
    "koL": [
      "12월 31일 전 연간 자동결제 항목을 한 번 점검하세요.",
      "1월에 죄책감 없이 즐길 작은 여가 예산을 따로 배정하세요.",
      "분기마다 2027 비상금 버퍼를 가볍게 확인하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_holiday_money_2026_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "holiday_money_2026_complete", {
        tool_slug: "holiday-spending-financial-calm-reset",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = state.lang === 'ko' ? ax.ko : ax.en;
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
  }

  function compute() {
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var isKo = state.lang === 'ko';

    document.getElementById('verdictTitle').textContent = isKo ? res.tier.koT : res.tier.enT;
    document.getElementById('verdictDesc').textContent = isKo ? res.tier.koD : res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = isKo ? res.tier.koS : res.tier.enS;

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) {
      no.textContent = state.note;
      nb.hidden = false;
    } else {
      no.textContent = '';
      nb.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    (isKo ? res.tier.koL : res.tier.enL).forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }

  function showToast(msg) {
    var toast = document.getElementById('statusToast');
    if (toast) toast.textContent = msg;
  }

  function init() {
    state.lang = detectLang();
    loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href);
        u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString());
        applyI18n();
      });
    }
    var ni = document.getElementById('noteInput');
    if (ni && state.note) ni.value = state.note;

    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; });
      state.note = '';
      if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/holiday-spending-financial-calm-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "holiday-spending-financial-calm-reset",
        filename: "dopabrain-holiday-spending-financial-calm-reset-card.png",
        badge: "2026–2027 FINANCIAL WELLNESS • SPENDING GUILT & MONEY CALM",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#10b981",
        accent2: "#0ea5e9"
      });
      showToast(t('savedCard'));
    });

    window.i18n = {
      getLanguage: function () { return state.lang; },
      setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } },
      t: t
    };

    applyI18n();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();