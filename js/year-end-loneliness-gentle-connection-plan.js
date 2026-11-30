/* Year-End & Holiday Loneliness Gentle Connection Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Year-End & Holiday Loneliness Gentle Connection Plan | DopaBrain",
    "metaDesc": "Feeling isolated while social feeds showcase curated holiday parties? Ease December/New Year loneliness with 3 low-pressure micro-connection steps and warm solo rituals locally.",
    "kicker": "2026–2027 GENTLE CARE • HOLIDAY LONELINESS & WARM CONNECTION",
    "heroTitle": "Year-End & Holiday Loneliness Gentle Connection Plan",
    "heroLead": "Feeling isolated while social feeds showcase curated holiday parties? Ease December/New Year loneliness with 3 low-pressure micro-connection steps and warm solo rituals locally.",
    "chip1": "5 Isolation Loops",
    "chip2": "Low-Pressure Pings",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR YEAR-END DISCONNECTION SIGNALS (1 = WARM, 5 = HEAVY)",
    "step1Title": "What makes this year-end season feel lonely or heavy right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One low-pressure person I can text a 1-line warm wish to this week (100% local):",
    "ctaBtn": "Build My Gentle Connection Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-PRESSURE YEAR-END WARMTH PROTOCOL",
    "noteTitle": "My Gentle Connection Step",
    "meterLabel": "Emotional Warmth & Grounding Index",
    "scriptTitle": "Zero-Pressure 1-Line Text That Opens Warm Connection",
    "stepsTitle": "3 Gentle Moves to Soften Holiday & New Year Loneliness",
    "stickyTitle": "Check in with your emotional temperature gently today",
    "stickySub": "Take the free Emotion Temperature Check",
    "stickyBtn": "Emotion Check →",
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
    "title": "연말연시 외로움 완화 & 따뜻한 마이크로 연결 플랜 | DopaBrain",
    "metaDesc": "SNS 비교로 쓸쓸해지는 12월·새해 전야를 부담 없는 1줄 안부와 포근한 의식으로 돌봅니다.",
    "kicker": "2026–2027 마음 돌봄 · 연말연시 외로움 완화 & 따뜻한 연결 플랜",
    "heroTitle": "연말연시 외로움 완화 & 따뜻한 마이크로 연결 플랜",
    "heroLead": "SNS 비교로 쓸쓸해지는 12월·새해 전야를 부담 없는 1줄 안부와 포근한 의식으로 돌봅니다.",
    "chip1": "5가지 외로움 루프",
    "chip2": "부담 없는 안부 핑",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연말연시 외로움·비교 신호 점검 (1 = 편안함, 5 = 무거움)",
    "step1Title": "이번 연말연시에 마음을 가장 쓸쓸하게 만드는 순간은 언제인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 가볍게 1줄 안부를 보내고 싶은 사람 또는 나를 위한 따뜻한 의식 (100% 로컬):",
    "ctaBtn": "내 따뜻한 연말 연결 플랜 보기",
    "resultBadge": "2단계 • 부담 없는 연말연시 온기 회복 프로토콜",
    "noteTitle": "이번 주 작은 연결 한 걸음",
    "meterLabel": "마음 온기·안정 지수",
    "scriptTitle": "답장 부담 없이 따뜻한 연결을 여는 1줄 안부 문자",
    "stepsTitle": "연말연시 외로움을 부드럽게 녹이는 3가지 실천법",
    "stickyTitle": "오늘 내 마음의 감정 온도를 부드럽게 확인해 볼까요?",
    "stickySub": "무료 감정 온도 테스트 바로가기",
    "stickyBtn": "감정 온도 →",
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
    "title": "年末节日孤独感舒缓与温暖微连接计划 | DopaBrain",
    "heroTitle": "年末节日孤独感舒缓与温暖微连接计划",
    "heroLead": "远离社交媒体对比焦虑，用零压力问候与温暖独处仪式温柔度过岁末年初。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "年末年始の孤独感ケア＆やさしいマイクロ接続プラン | DopaBrain",
    "heroTitle": "年末年始の孤独感ケア＆やさしいマイクロ接続プラン",
    "heroLead": "SNS比較による寂しさを和らげ、負担のない一言連絡と心地よい年越し儀式を作ります。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Plan de Conexión Suave ante la Soledad de Fin de Año | DopaBrain",
    "heroTitle": "Plan de Conexión Suave ante la Soledad de Fin de Año",
    "heroLead": "Alivia el aislamiento decembrino con micro-conexiones sin presión y rituales cálidos.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Plano de Conexão Gentil para Solidão de Fim de Ano | DopaBrain",
    "heroTitle": "Plano de Conexão Gentil para Solidão de Fim de Ano",
    "heroLead": "Suavize a solidão das festas com micro-conexões sem pressão e rituais acolhedores locais.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Jahresend-Einsamkeit & Sanfter Verbindungsplan | DopaBrain",
    "heroTitle": "Jahresend-Einsamkeit & Sanfter Verbindungsplan",
    "heroLead": "Löse Feiertags-Vergleichsstress mit leichten Mikro-Kontakten und wohltuenden Solo-Ritualen.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Solitude des Fêtes & Plan de Connexion Douce | DopaBrain",
    "heroTitle": "Solitude des Fêtes & Plan de Connexion Douce",
    "heroLead": "Apaisez la solitude de fin d’année avec des micro-liens sans pression et des rituels chaleureux.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "План мягкой связи при новогоднем одиночестве | DopaBrain",
    "heroTitle": "План мягкой связи при новогоднем одиночестве",
    "heroLead": "Смягчите декабрьскую тоску без давления с помощью тёплых микро-контактов и уютных ритуалов.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "साल के अंत का अकेलापन और कोमल जुड़ाव प्लान | DopaBrain",
    "heroTitle": "साल के अंत का अकेलापन और कोमल जुड़ाव प्लान",
    "heroLead": "सोशल मीडिया तुलना कम करें और हल्के माइक्रो-कनेक्शन से मन को गर्माहट दें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Koneksi Hangat Atasi Kesepian Akhir Tahun | DopaBrain",
    "heroTitle": "Rencana Koneksi Hangat Atasi Kesepian Akhir Tahun",
    "heroLead": "Redakan kesepian Desember tanpa tekanan lewat sapaan ringan dan ritual nyaman lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yıl Sonu Yalnızlığı ve Nazik Bağlantı Planı | DopaBrain",
    "heroTitle": "Yıl Sonu Yalnızlığı ve Nazik Bağlantı Planı",
    "heroLead": "Sosyal medya kıyaslamasını bırakın, baskısız mikro bağlantılar ve sıcak ritüeller kurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "feed_comparison",
    "en": "Highlight-Reel Comparison — Scrolling curated family and party photos and feeling left out",
    "ko": "SNS 비교 외로움 — 화려한 연말 파티·가족 사진 피드를 보며 나만 동떨어진 기분"
  },
  {
    "id": "eve_pressure",
    "en": "Dec 31 Countdown Dread — Feeling like spending New Year’s Eve quietly means something is wrong",
    "ko": "연말 카운트다운 압박 — 조용히 혼자 보내는 12월 31일이 초라하게 느껴짐"
  },
  {
    "id": "reach_out_hesitation",
    "en": "Reach-Out Hesitation — Assuming friends are too busy and holding back from sending a simple hello",
    "ko": "연락 망설임 — 다들 바쁠 거라 미리 짐작하고 가벼운 안부조차 보내지 못함"
  },
  {
    "id": "missing_third_place",
    "en": "Zero Ambient Presence — Spending multiple winter days completely indoors without casual human faces",
    "ko": "일상 접촉 공백 — 며칠씩 집에만 머물러 카페·서점 같은 가벼운 사람 온기조차 없음"
  },
  {
    "id": "grief_anniversary",
    "en": "Seasonal Missing — Year-end amplifying memories of people, chapters, or versions of life you miss",
    "ko": "연말 그리움 증폭 — 한 해가 바뀔 때 떠나간 사람이나 지난 시절이 유독 크게 떠오름"
  }
];
  var TIERS = {
  "low": {
    "enT": "Heavy Seasonal Loneliness — Mute Highlight Feeds & Anchor 1 Warm Micro-Contact",
    "koT": "깊은 연말 외로움 — SNS 비교 피드를 잠시 끄고 가벼운 온기 접촉 1개를 먼저 만드세요",
    "enD": "Research shows holiday loneliness spikes most from passive social-media comparison. Stepping into a cozy third place (café, library) and sending one zero-pressure text shifts your nervous system quickly.",
    "koD": "연말 외로움은 실제 고립보다 SNS 비교 소비에서 가장 크게 증폭됩니다. 피드를 잠시 끄고 동네 서점·카페 같은 편안한 공간에 20분 머무는 것만으로도 신경계가 부드러워집니다.",
    "enS": "\"No need to reply right away—just saw something that reminded me of you and wanted to wish you a gentle end to 2026!\"",
    "koS": "\"바쁘면 답장 천천히 해도 돼! 문득 생각나서 2026년 연말 따뜻하게 잘 보내라고 인사 남기고 가.\"",
    "enL": [
      "Mute or log out of visual social feeds on Dec 24–25 and Dec 31–Jan 1.",
      "Visit a cozy public third place (bookshop, library, bakery) for 25 minutes of gentle ambient warmth.",
      "Plan one intentional solo comfort ritual (favorite meal, classic movie, warm bath) rather than waiting passively."
    ],
    "koL": [
      "12월 24~25일, 31일~1월 1일에는 비교를 부르는 SNS 앱 알림을 잠시 꺼 두세요.",
      "동네 서점·도서관·카페에서 25분간 부드러운 일상의 온기를 느껴 보세요.",
      "그냥 흘려보내기보다 좋아하는 음식·영화·반신욕으로 나만의 근사한 연말 의식을 예약하세요."
    ]
  },
  "mid": {
    "enT": "Tender Season — Blend Cozy Solitude With 2 Light Check-Ins",
    "koT": "마음이 말랑해지는 시기 — 포근한 혼자의 시간과 가벼운 안부 2개를 섞어 보세요",
    "enD": "A tiny reach-out often surprises you—many people feel quietly lonely in December and welcome a simple note.",
    "koD": "사실 12월에 조용히 외로움을 느끼는 사람이 매우 많습니다. 짧은 안부 하나가 서로에게 큰 온기가 됩니다.",
    "enS": "\"Want to do a low-key 30-min walk or coffee sometime in early January?\"",
    "koS": "\"1월 초에 부담 없이 30분 정도 커피나 산책 한 번 할래요?\"",
    "enL": [
      "Send 2 one-line thinking-of-you texts this week.",
      "Book one low-key January meetup to give yourself something warm to look forward to.",
      "Write down 1 kind thing you appreciated about yourself in 2026."
    ],
    "koL": [
      "이번 주 가벼운 1줄 안부를 딱 2명에게 보내 보세요.",
      "1월 초 가벼운 만남 1개를 미리 잡아 기대감을 만들어 두세요.",
      "2026년 한 해 동안 애쓴 나에게 따뜻한 말 1줄을 적어 주세요."
    ]
  },
  "high": {
    "enT": "Grounded Warmth — Comfortable in Both Connection & Solitude",
    "koT": "단단한 마음 온기 — 연결과 고독 모두 편안히 누리는 상태",
    "enD": "You hold steady warmth without needing noisy crowds to validate the season.",
    "koD": "시끄러운 파티가 없어도 스스로의 온기와 소중한 연결을 건강하게 지키고 있습니다.",
    "enS": "\"Quiet, honest warmth beats loud, performative celebration.\"",
    "koS": "\"요란한 축하보다 조용하고 진심 어린 온기가 마음을 더 깊게 채운다.\"",
    "enL": [
      "Check in on one friend who might be having a quiet holiday.",
      "Keep your cozy winter reading or walking habit.",
      "Carry one gentle weekly reach-out habit into 2027."
    ],
    "koL": [
      "조용한 연말을 보내고 있을 친구 한 명에게 먼저 안부를 건네 보세요.",
      "나만의 포근한 겨울 산책·독서 루틴을 이어가세요.",
      "2027년에도 매주 1명 안부 묻기 습관을 가볍게 가져가 보세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_holiday_loneliness_2026_v1";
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
      window.gtag('event', "holiday_loneliness_2026_complete", {
        tool_slug: "year-end-loneliness-gentle-connection-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/year-end-loneliness-gentle-connection-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "year-end-loneliness-gentle-connection-plan",
        filename: "dopabrain-year-end-loneliness-gentle-connection-plan-card.png",
        badge: "2026–2027 GENTLE CARE • HOLIDAY LONELINESS & WARM CONNECTION",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#a855f7",
        accent2: "#38bdf8"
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