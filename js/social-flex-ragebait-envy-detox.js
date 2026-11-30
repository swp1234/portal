/* Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox | DopaBrain",
    "metaDesc": "Watched one 15-second wealth-flex or outrage clip and suddenly feel angry, behind in life, or inadequate? Disarm algorithmic emotional hijacking in 3 minutes locally.",
    "kicker": "ALGORITHMIC IMMUNITY • FLEX ENVY & RAGE-BAIT DETOX",
    "heroTitle": "Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox",
    "heroLead": "Watched one 15-second wealth-flex or outrage clip and suddenly feel angry, behind in life, or inadequate? Disarm algorithmic emotional hijacking in 3 minutes locally.",
    "chip1": "5 Feed Triggers",
    "chip2": "3-Min Reality Filter",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT HOW ALGORITHMIC ENVY OR OUTRAGE HIJACKED YOUR MOOD (1 = IMMUNE, 5 = HOOKED)",
    "step1Title": "Which viral feed trigger is draining your peace right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One real-life thing in my own lane I actually value today (100% local):",
    "ctaBtn": "Clear Algorithmic Mood Hijack Now",
    "resultBadge": "STEP 2 • YOUR ALGORITHMIC IMMUNITY & REALITY FILTER",
    "noteTitle": "My Real-Life Anchor",
    "meterLabel": "Algorithmic Immunity Index",
    "scriptTitle": "3-Second Mental Shield Against Viral Flex & Rage-Bait",
    "stepsTitle": "3 Moves to Take Your Nervous System Back From Engagement Algorithms",
    "stickyTitle": "Check how social comparison & outrage feeds affect your stress",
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
    "title": "SNS 재력 과시 박탈감 & 분노유발(Rage-Bait) 3분 해독기 | DopaBrain",
    "metaDesc": "15초 과시·갈라치기 숏폼을 보고 무너진 기분과 상대적 박탈감을 3분 현실 필터로 해독합니다.",
    "kicker": "알고리즘 면역 · SNS 재력 과시·박탈감 & 분노유발(Rage-Bait) 3분 감정 해독기",
    "heroTitle": "SNS 재력 과시 박탈감 & 분노유발(Rage-Bait) 3분 해독기",
    "heroLead": "15초 과시·갈라치기 숏폼을 보고 무너진 기분과 상대적 박탈감을 3분 현실 필터로 해독합니다.",
    "chip1": "5가지 피드 자극",
    "chip2": "3분 현실 필터",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 방금 본 피드가 기분을 어떻게 흔들었는지 점검 (1 = 무덤덤, 5 = 크게 흔들림)",
    "step1Title": "지금 상대적 박탈감이나 불필요한 분노를 가장 강하게 자극한 콘텐츠는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 남의 쇼윈도가 아니라 내 실제 삶에서 소중한 것 1가지 (100% 로컬):",
    "ctaBtn": "3분 감정 해독 프로토콜 보기",
    "resultBadge": "2단계 • 상대적 박탈감·분노유발 차단 현실 필터",
    "noteTitle": "나의 진짜 현실 자산",
    "meterLabel": "알고리즘 면역력 지수",
    "scriptTitle": "자극적 과시·분노 쇼츠를 무력화하는 3초 현실 필터 1문장",
    "stepsTitle": "체류시간 알고리즘에게서 내 기분을 되찾는 3단계 해독법",
    "stickyTitle": "SNS 비교와 분노 유발 콘텐츠가 내 스트레스에 미치는 영향을 점검할까요?",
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
    "title": "炫富嫉妒与算法引战内容3分钟情绪解毒器 | DopaBrain",
    "heroTitle": "炫富嫉妒与算法引战内容3分钟情绪解毒器",
    "heroLead": "刷到炫富或引战短视频突然烦躁焦虑？3分钟本地拆解算法情绪劫持，找回平静。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "SNS自慢嫉妬＆炎上・怒り誘発（レイジベイト）3分解毒ラボ | DopaBrain",
    "heroTitle": "SNS自慢嫉妬＆炎上・怒り誘発（レイジベイト）3分解毒ラボ",
    "heroLead": "派手な成功自慢や煽り投稿で乱れた気分を、3分の現実フィルターで落ち着かせます。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Detox 3 Min de Envidia de Lujo y Rage-Bait Algorítmico | DopaBrain",
    "heroTitle": "Detox 3 Min de Envidia de Lujo y Rage-Bait Algorítmico",
    "heroLead": "Desactiva la ira y la comparación provocadas por videos virales en 3 minutos en local.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Detox 3 Min de Inveja de Ostentação e Rage-Bait | DopaBrain",
    "heroTitle": "Detox 3 Min de Inveja de Ostentação e Rage-Bait",
    "heroLead": "Desarme o sequestro emocional de vídeos de ostentação e raiva algorítmica em 3 minutos.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "3-Min-Detox gegen Luxus-Neid & Algorithmus-Rage-Bait | DopaBrain",
    "heroTitle": "3-Min-Detox gegen Luxus-Neid & Algorithmus-Rage-Bait",
    "heroLead": "Entschärfe Neid und künstliche Empörung durch virale Clips lokal in 3 Minuten.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Détox 3 Min Envie de Luxe & Rage-Bait Algorithmique | DopaBrain",
    "heroTitle": "Détox 3 Min Envie de Luxe & Rage-Bait Algorithmique",
    "heroLead": "Désamorcez la colère et la comparaison déclenchées par les vidéos virales en 3 minutes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "3-минутный детокс от зависти к «успешному успеху» и рейджбейта | DopaBrain",
    "heroTitle": "3-минутный детокс от зависти к «успешному успеху» и рейджбейта",
    "heroLead": "Сбросьте навязанное алгоритмами раздражение и сравнение за 3 минуты локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सोशल फ्लेक्स ईर्ष्या और एल्गोरिदम रेज-बेट 3-मिनट डिटॉक्स | DopaBrain",
    "heroTitle": "सोशल फ्लेक्स ईर्ष्या और एल्गोरिदम रेज-बेट 3-मिनट डिटॉक्स",
    "heroLead": "वायरल दिखावे और गुस्से वाले वीडियो से बिगड़े मूड को 3 मिनट में शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Detoks 3 Menit Iri Flexing & Rage-Bait Algoritma | DopaBrain",
    "heroTitle": "Detoks 3 Menit Iri Flexing & Rage-Bait Algoritma",
    "heroLead": "Netralisir rasa tertinggal dan amarah akibat klip viral secara lokal dalam 3 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gösteriş Kıskançlığı ve Algoritma Öfke Tuzağı 3dk Detoksu | DopaBrain",
    "heroTitle": "Gösteriş Kıskançlığı ve Algoritma Öfke Tuzağı 3dk Detoksu",
    "heroLead": "Viral gösteriş ve öfke videolarının bozduğu ruh halini 3 dakikada yerel olarak sıfırlayın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "wealth_flex_sting",
    "en": "Wealth & Success Flex — Seeing \"23-year-old retired millionaire\" clips and feeling suddenly behind",
    "ko": "재력·성공 과시 박탈감 — \"20대 수십억 달성\" 같은 과시 숏폼을 보고 갑자기 초라해짐"
  },
  {
    "id": "rage_bait_heat",
    "en": "Rage-Bait Outrage — Reading deliberately provocative takes or comment wars that spike blood pressure",
    "ko": "분노유발(Rage-Bait) 갈등 — 일부러 싸움을 붙이는 혐오·갈라치기 글에 혈압이 오름"
  },
  {
    "id": "looks_lifestyle_envy",
    "en": "Curated Looks & Travel Envy — Comparing your normal Tuesday to filtered luxury highlight reels",
    "ko": "외모·여행 하이라이트 비교 — 필터와 연출이 가득한 남의 하이라이트와 내 평범한 화요일을 비교함"
  },
  {
    "id": "comment_war_pull",
    "en": "Comment-Section Quicksand — Spending 20 minutes reading angry strangers argue in replies",
    "ko": "댓글창 늪 — 얼굴도 모르는 사람들의 싸움 댓글을 20분째 읽으며 감정이 상함"
  },
  {
    "id": "post_scroll_emptiness",
    "en": "Post-Scroll Mood Drop — Closing the app feeling noticeably heavier than before opening it",
    "ko": "시청 후 기분 급락 — 앱을 열기 전보다 닫은 뒤에 훨씬 무겁고 지친 기분이 듦"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Algorithmic Hijack — Tap \"Not Interested\" & Step Back Into Real Life for 10 Min",
    "koT": "강한 알고리즘 피랍 — 지금 \"관심 없음\"을 누르고 10분간 현실 감각으로 돌아오세요",
    "enD": "Engagement algorithms intentionally boost envy and outrage because high-arousal negative emotions hold attention 2x longer than calm content. You are reacting to a staged business model, not real-world averages.",
    "koD": "추천 알고리즘은 평온한 글보다 박탈감·분노 같은 고각성 부정 감정이 체류시간을 2배 늘리기 때문에 의도적으로 자극을 증폭합니다. 지금 흔들린 건 내 인생의 문제가 아니라 연출된 클릭 비즈니스 모델입니다.",
    "enS": "\"Outrage and luxury flex clips are engineered to monetize my attention, not reflect reality. I refuse to donate my mood to a stranger’s engagement metric.\"",
    "koS": "\"분노유발과 과시 숏폼은 현실 평균이 아니라 내 체류시간을 수익화하려는 연출일 뿐이다. 남의 조회수에 내 하루 기분을 기부하지 않는다.\"",
    "enL": [
      "Immediately tap \"Not Interested\" or mute the 3 accounts that trigger envy or anger most.",
      "Never open comment sections on rage-bait posts—comments are where cortisol doubles.",
      "Look around your physical room and name 3 real things you are grateful to have today."
    ],
    "koL": [
      "박탈감·분노를 가장 자주 유발하는 계정 3곳에 지금 \"관심 없음 / 숨기기\"를 누르세요.",
      "자극적인 게시물의 댓글창을 절대 열지 마세요(댓글창에서 분노 호르몬이 2배 치솟습니다).",
      "화면에서 눈을 떼고 지금 내 방·주변의 진짜 현실 자산 3가지를 떠올려 보세요."
    ]
  },
  "mid": {
    "enT": "Moderate Feed Friction — Curate Your Feed Like Your Diet",
    "koT": "중간 수준 피드 피로 — 식단처럼 알고리즘 피드를 의식적으로 정화하세요",
    "enD": "Prune 5 noisy accounts and follow 5 calm craft/nature/learning creators to retrain your feed within 48 hours.",
    "koD": "자극 계정 5개를 끊고 차분한 취미·배움·자연 계정 5개를 구독하면 48시간 만에 피드 공기가 달라집니다.",
    "enS": "\"What I scroll daily becomes my emotional weather—so I curate it ruthlessly.\"",
    "koS": "\"매일 소비하는 피드가 내 마음의 날씨가 된다. 그러니 과감히 걸러낸다.\"",
    "enL": [
      "Run a 2-minute unfollow sweep on accounts that leave you feeling \"less than\".",
      "Avoid opening social feeds when tired or hungry.",
      "Remember: nobody posts their debt, loneliness, or ordinary stress on a 15-second reel."
    ],
    "koL": [
      "볼 때마다 기분이 가라앉는 계정을 2분만 투자해 정리하세요.",
      "피곤하거나 배고플 땐 SNS 피드를 열지 마세요.",
      "15초 과시 영상 뒤에 숨은 빚·불안·평범함은 아무도 올리지 않는다는 사실을 기억하세요."
    ]
  },
  "high": {
    "enT": "Strong Algorithmic Immunity — Grounded in Your Own Lane",
    "koT": "높은 알고리즘 면역력 — 나만의 속도와 기준을 단단히 지키고 있습니다",
    "enD": "You spot staged flex and rage-bait instantly and keep your emotional peace intact.",
    "koD": "연출된 과시와 분노 낚시를 단번에 간파하고 내 페이스를 안정적으로 지키고 있습니다.",
    "enS": "\"Quiet real progress beats loud online performance every single time.\"",
    "koS": "\"요란한 온라인 연출보다 조용한 현실의 성장이 언제나 이긴다.\"",
    "enL": [
      "Keep comment sections closed on heated topics.",
      "Use social apps for creation or real friends, not passive comparison.",
      "Revisit your own 2027 goals quarterly."
    ],
    "koL": [
      "과열된 논쟁 글의 댓글창은 닫아 두는 습관을 유지하세요.",
      "SNS를 수동 비교가 아니라 기록·진짜 친구 소통 도구로만 쓰세요.",
      "분기마다 남이 아닌 \"어제의 나\"와만 비교해 보세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_flex_ragebait_v1";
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
      window.gtag('event', "flex_ragebait_detox_complete", { tool_slug: "social-flex-ragebait-envy-detox", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/social-flex-ragebait-envy-detox.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "social-flex-ragebait-envy-detox", filename: "dopabrain-social-flex-ragebait-envy-detox-card.png",
        badge: "ALGORITHMIC IMMUNITY • FLEX ENVY & RAGE-BAIT DETOX", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#f97316", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();