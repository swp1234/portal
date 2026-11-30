/* 2027 Future-Self Quarterly Compass & Energy Map
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Future-Self Quarterly Compass & Energy Map | DopaBrain",
    "metaDesc": "Overwhelmed by blank 12-month planners? Bridge temporal discounting by choosing 1 calm Q1–Q4 2027 theme, 3 Stop-Doing boundaries, and one weekly anchor locally.",
    "kicker": "2027 NEW YEAR PLANNING • FUTURE-SELF QUARTERLY COMPASS",
    "heroTitle": "2027 Future-Self Quarterly Compass & Energy Map",
    "heroLead": "Overwhelmed by blank 12-month planners? Bridge temporal discounting by choosing 1 calm Q1–Q4 2027 theme, 3 Stop-Doing boundaries, and one weekly anchor locally.",
    "chip1": "5 Planning Traps",
    "chip2": "Q1–Q4 Calm Themes",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 2027 PLANNING CLARITY & ENERGY SIGNALS (1 = CLEAR, 5 = FOGGY)",
    "step1Title": "What makes planning 2027 feel overwhelming or unfocused right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ONE word or theme for Q1 2027 (e.g., \"Steady\", \"Craft\", \"Rest\", \"Space\") (100% local):",
    "ctaBtn": "Generate My 2027 Quarterly Compass",
    "resultBadge": "STEP 2 • YOUR 2027 FUTURE-SELF COMPASS PROTOCOL",
    "noteTitle": "My 2027 North-Star Theme",
    "meterLabel": "2027 Direction & Energy Clarity",
    "scriptTitle": "Letter From Your Calm December 2027 Future Self",
    "stepsTitle": "3 Moves to Design a High-Meaning, Low-Burnout 2027",
    "stickyTitle": "Explore your long-term Future Self Archetype & Story Card",
    "stickySub": "Take the free 3-Min Future Self Test",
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
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "2027 미래의 나 분기별 나침반 & 에너지 맵 | DopaBrain",
    "metaDesc": "12개월 과잉 계획 대신 1분기 테마 1개·안 할 일 3가지·미래의 나 편지로 2027년을 설계합니다.",
    "kicker": "2027 신년 설계 · 미래의 나 분기별 나침반 & 에너지 맵",
    "heroTitle": "2027 미래의 나 분기별 나침반 & 에너지 맵",
    "heroLead": "12개월 과잉 계획 대신 1분기 테마 1개·안 할 일 3가지·미래의 나 편지로 2027년을 설계합니다.",
    "chip1": "5가지 연간 계획 함정",
    "chip2": "1~4분기 에너지 테마",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027년 방향성과 에너지 설계 점검 (1 = 선명함, 5 = 막막함)",
    "step1Title": "다가오는 2027년을 그려볼 때 가장 막막하거나 부담되는 부분은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 1분기를 대표할 나의 한 단어 테마 (예: 회복·밀도·여백·단단함) (100% 로컬):",
    "ctaBtn": "내 2027 분기별 나침반 만들기",
    "resultBadge": "2단계 • 2027 미래의 나 분기별 나침반 프로토콜",
    "noteTitle": "내 2027년 핵심 테마",
    "meterLabel": "2027 방향·에너지 선명도",
    "scriptTitle": "2027년 12월의 평온한 내가 지금의 나에게 보내는 1문장",
    "stepsTitle": "번아웃 없이 의미 있는 2027년을 설계하는 3단계 방법",
    "stickyTitle": "나의 10년 뒤 미래의 나 유형과 스토리 카드를 받아 볼까요?",
    "stickySub": "무료 3분 미래의 나 테스트 바로가기",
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
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "2027未来自我季度指南针与能量地图 | DopaBrain",
    "heroTitle": "2027未来自我季度指南针与能量地图",
    "heroLead": "告别空泛年度计划，本地设定Q1主题词、3项停止清单与未来自我书信。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "2027未来の自分・四半期コンパス＆エネルギーマップ | DopaBrain",
    "heroTitle": "2027未来の自分・四半期コンパス＆エネルギーマップ",
    "heroLead": "1年詰め込み計画をやめ、Q1テーマ1つと「やらないこと3つ」で2027年を軽やかに設計します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Brújula Trimestral del Yo Futuro 2027 | DopaBrain",
    "heroTitle": "Brújula Trimestral del Yo Futuro 2027",
    "heroLead": "Reemplaza planes anuales agotadores por un tema de Q1 y 3 límites de “Dejar de Hacer” para 2027.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Bússola Trimestral do Eu Futuro 2027 | DopaBrain",
    "heroTitle": "Bússola Trimestral do Eu Futuro 2027",
    "heroLead": "Troque planos anuais pesados por 1 tema de Q1 e 3 limites “Parar de Fazer” para 2027.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "2027 Zukunfts-Ich Quartalskompass & Energieplan | DopaBrain",
    "heroTitle": "2027 Zukunfts-Ich Quartalskompass & Energieplan",
    "heroLead": "Plane 2027 ohne Burnout: 1 Q1-Fokusthema, 3 Stop-Doing-Grenzen und ein ruhiger Wochenanker.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Boussole Trimestrielle du Moi Futur 2027 | DopaBrain",
    "heroTitle": "Boussole Trimestrielle du Moi Futur 2027",
    "heroLead": "Remplacez les plans annuels rigides par 1 thème T1 et 3 limites « À arrêter » pour 2027.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Квартальный компас «Будущего Я» на 2027 год | DopaBrain",
    "heroTitle": "Квартальный компас «Будущего Я» на 2027 год",
    "heroLead": "Замените перегруженный годовой план одной темой Q1 и списком из 3 дел «перестать делать».",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "2027 फ्यूचर-सेल्फ क्वार्टरली कंपास और एनर्जी मैप | DopaBrain",
    "heroTitle": "2027 फ्यूचर-सेल्फ क्वार्टरली कंपास और एनर्जी मैप",
    "heroLead": "बिना बर्नआउट 2027 की योजना बनाएं: 1 Q1 थीम और 3 स्टॉप-डूइंग सीमाएं लोकल तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kompas Kuartalan Diri Masa Depan 2027 | DopaBrain",
    "heroTitle": "Kompas Kuartalan Diri Masa Depan 2027",
    "heroLead": "Ganti rencana tahunan yang melelahkan dengan 1 tema Q1 & 3 daftar Stop-Doing untuk 2027.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "2027 Gelecek Ben Çeyrek Pusulası ve Enerji Haritası | DopaBrain",
    "heroTitle": "2027 Gelecek Ben Çeyrek Pusulası ve Enerji Haritası",
    "heroLead": "Yorucu yıllık planlar yerine 1. çeyrek teması ve 3 \"Yapmayı Bırak\" sınırı belirleyin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "twelve_month_overload",
    "en": "12-Month Over-Scheduling — Trying to predict and lock all 12 months at once",
    "ko": "12개월 과잉 설계 — 1년 전체를 한꺼번에 완벽히 계획하려다 지쳐 버림"
  },
  {
    "id": "no_stop_doing",
    "en": "Missing Stop-Doing List — Adding new 2027 commitments without dropping old drains",
    "ko": "안 할 일 목록 부재 — 기존 소모 일정을 비우지 않고 새 목표만 계속 덧붙임"
  },
  {
    "id": "comparison_goals",
    "en": "Borrowed Goals — Chasing milestones that look impressive online rather than feeling good",
    "ko": "빌려 온 목표 — 내 진짜 욕구가 아니라 남들 보기에 그럴듯한 목표를 적음"
  },
  {
    "id": "future_stranger",
    "en": "Temporal Disconnection — Feeling distant from your December 2027 self and procrastinating",
    "ko": "미래의 나 단절감 — 2027년 말의 내가 남처럼 느껴져 오늘의 선택이 흔들림"
  },
  {
    "id": "energy_ignored",
    "en": "Energy-Blind Calendar — Planning ambitious projects without seasonal rest cycles",
    "ko": "에너지 무시 일정 — 계절별 체력과 휴식 주기를 빼고 목표만 채워 넣음"
  }
];
  var TIERS = {
  "low": {
    "enT": "Plan Fog — Zoom Into Q1 Only & Write a 3-Item \"Stop-Doing in 2027\" List",
    "koT": "계획 막막함 — 1년 전체를 내려놓고 1분기 테마 1개와 \"안 할 일 3가지\"만 정하세요",
    "enD": "Twelve-month blueprints break by March. Designing only the next 90 days around one clear energy theme—and deleting 3 drains—creates instant relief and momentum.",
    "koD": "12개월 풀 플랜은 3월 전에 무너집니다. 앞으로 90일(1분기) 테마 딱 1개와 2027년에 그만둘 소모 3가지만 정하면 마음이 즉각 가벼워집니다.",
    "enS": "\"Thank you for choosing calm focus over frantic busyness in Q1 2027. Dropping those three drains gave us our best energy all year.\"",
    "koS": "\"2027년 1분기에 조급한 바쁨 대신 차분한 집중을 선택해 줘서 고마워. 그 3가지 소모를 내려놓은 덕분에 한 해가 훨씬 단단해졌어.\"",
    "enL": [
      "Plan ONLY Q1 (Jan–Mar 2027) in detail; keep Q2–Q4 as single-word seasons.",
      "Write 3 specific things you will STOP doing in 2027 before adding any new goal.",
      "Pick one 15-minute Sunday ritual to check in with your Future Self."
    ],
    "koL": [
      "1~3월(1분기)만 구체적으로 잡고 2~4분기는 한 단어 계절 테마로만 비워 두세요.",
      "새 목표를 쓰기 전에 2027년에 \"그만둘 일(Stop-Doing)\" 3가지를 먼저 적으세요.",
      "매주 일요일 15분 미래의 나와 체크인하는 작은 의식을 고정하세요."
    ]
  },
  "mid": {
    "enT": "Emerging Clarity — Pair Your Q1 Theme With One Measurable Energy Boundary",
    "koT": "방향성 형성 중 — 1분기 테마에 에너지 보호 경계선 1개를 결합하세요",
    "enD": "You have solid instincts for 2027; protecting your weekly rest rhythm ensures your big rocks actually move.",
    "koD": "2027년 방향 감각이 좋습니다. 주간 회복 리듬을 먼저 고정하면 중요한 목표가 자연스럽게 전진합니다.",
    "enS": "\"In 2027 I measure success by steady energy and honest alignment, not an overflowing calendar.\"",
    "koS": "\"2027년의 성공 기준은 빽빽한 일정표가 아니라, 꾸준한 에너지와 나다운 정렬이다.\"",
    "enL": [
      "Choose 1 anchor project, 1 health floor, and 1 joy ritual for Q1.",
      "Schedule a 20-minute review on March 31 to design Q2 calmly.",
      "Save your 1080×1920 compass card as a phone lock-screen reminder."
    ],
    "koL": [
      "1분기 핵심 프로젝트 1개, 건강 최소 기준 1개, 즐거움 의식 1개만 고르세요.",
      "3월 31일 20분 분기 회고 일정을 캘린더에 미리 넣어 두세요.",
      "아래 1080×1920 나침반 카드를 저장해 1월 배경화면으로 활용해 보세요."
    ]
  },
  "high": {
    "enT": "Clear 2027 North Star — Intentional, Paced & Sustainable",
    "koT": "선명한 2027 북극성 — 속도와 여백이 조화로운 설계",
    "enD": "Your 2027 vision respects both your ambition and your nervous system.",
    "koD": "성장의 방향과 신경계의 여백을 모두 존중하는 건강한 2027년 설계입니다.",
    "enS": "\"My December 2027 self is built one calm, honest Tuesday at a time.\"",
    "koS": "\"2027년 12월의 나는 평범한 화요일의 차분한 선택들이 모여 완성된다.\"",
    "enL": [
      "Keep your quarterly Stop-Doing list visible.",
      "Revisit your Future Self letter at the start of every season.",
      "Share your Q1 theme word with one trusted friend."
    ],
    "koL": [
      "분기별 안 할 일 목록을 눈에 보이는 곳에 두세요.",
      "매 계절 첫 주마다 미래의 나 편지를 다시 읽어 보세요.",
      "믿을 수 있는 친구 한 명과 2027년 1분기 테마 단어를 나눠 보세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_future_compass_2027_v1";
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
      window.gtag('event', "future_compass_2027_complete", {
        tool_slug: "future-self-2027-quarterly-compass",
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
      var shareUrl = "https://dopabrain.com/portal/tools/future-self-2027-quarterly-compass.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "future-self-2027-quarterly-compass",
        filename: "dopabrain-future-self-2027-quarterly-compass-card.png",
        badge: "2027 NEW YEAR PLANNING • FUTURE-SELF QUARTERLY COMPASS",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#6366f1",
        accent2: "#a855f7"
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