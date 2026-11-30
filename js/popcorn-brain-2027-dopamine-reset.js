/* Popcorn Brain & Short-Form 2027 Dopamine Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Popcorn Brain & Short-Form 2027 Dopamine Reset | DopaBrain",
    "metaDesc": "Struggling to read 3 pages or watch a movie without grabbing your phone? Measure short-form attention fragmentation and build a 7-day 2027 analog focus reset locally.",
    "kicker": "2026–2027 DIGITAL WELLBEING • POPCORN BRAIN DOPAMINE RESET",
    "heroTitle": "Popcorn Brain & Short-Form 2027 Dopamine Reset",
    "heroLead": "Struggling to read 3 pages or watch a movie without grabbing your phone? Measure short-form attention fragmentation and build a 7-day 2027 analog focus reset locally.",
    "chip1": "5 Fragmentation Loops",
    "chip2": "7-Day Analog Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR SHORT-FORM ATTENTION FRAGMENTATION (1 = CALM, 5 = POPPING)",
    "step1Title": "How strongly do rapid feeds pull your attention right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One analog low-stimulus habit I will swap in for 20 min daily in 2027 (100% local):",
    "ctaBtn": "Build My 2027 Popcorn-Brain Reset",
    "resultBadge": "STEP 2 • YOUR 2027 ANALOG ATTENTION RECOVERY PROTOCOL",
    "noteTitle": "My Daily Analog Swap",
    "meterLabel": "Sustained Focus Baseline",
    "scriptTitle": "2027 Friction Rule (Beat Algorithms With Environment, Not Willpower)",
    "stepsTitle": "3 Moves to Rebuild Deep Reading & Calm Attention in 2027",
    "stickyTitle": "Curious what drives your brain’s reward & attention loops?",
    "stickySub": "Take the free Dopamine Type Test",
    "stickyBtn": "Dopamine Type →",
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
    "title": "팝콘 브레인 & 2027 숏폼 도파민 리셋 | DopaBrain",
    "metaDesc": "숏폼 자극으로 흩어진 주의력을 점검하고 타임락·아날로그 7일 집중 회복 프로토콜을 만듭니다.",
    "kicker": "2026–2027 디지털 웰빙 · 팝콘 브레인 & 숏폼 도파민 리셋",
    "heroTitle": "팝콘 브레인 & 2027 숏폼 도파민 리셋",
    "heroLead": "숏폼 자극으로 흩어진 주의력을 점검하고 타임락·아날로그 7일 집중 회복 프로토콜을 만듭니다.",
    "chip1": "5가지 주의력 분산",
    "chip2": "7일 아날로그 회복",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 숏폼·알고리즘 주의력 분산(팝콘 브레인) 점검 (1 = 차분함, 5 = 매우 산만)",
    "step1Title": "릴스·숏츠·알림 같은 고속 자극이 지금 뇌를 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 매일 20분 숏폼 대신 넣을 아날로그 무자극 활동 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 팝콘 브레인 리셋 플랜 보기",
    "resultBadge": "2단계 • 2027 아날로그 집중력 회복 프로토콜",
    "noteTitle": "매일 20분 아날로그 대체 루틴",
    "meterLabel": "깊은 집중 지속력 지수",
    "scriptTitle": "의지력이 아닌 환경 마찰로 알고리즘을 이기는 1문장 규칙",
    "stepsTitle": "2027년 흩어진 주의력을 되찾는 3단계 아날로그 프로토콜",
    "stickyTitle": "내 뇌의 보상 회로와 도파민 성향을 더 자세히 알아볼까요?",
    "stickySub": "무료 도파민 유형 테스트 바로가기",
    "stickyBtn": "도파민 유형 →",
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
    "title": "爆米花大脑与2027短视频多巴胺重启 | DopaBrain",
    "heroTitle": "爆米花大脑与2027短视频多巴胺重启",
    "heroLead": "评估短视频导致的注意力碎片化，本地生成7天模拟专注恢复方案。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "ポップコーン脳＆2027ショート動画ドーパミンリセット | DopaBrain",
    "heroTitle": "ポップコーン脳＆2027ショート動画ドーパミンリセット",
    "heroLead": "ショート動画による注意散漫を点検し、7日間のアナログ集中回復プランを作成します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Cerebro Palomita y Reset de Dopamina 2027 | DopaBrain",
    "heroTitle": "Cerebro Palomita y Reset de Dopamina 2027",
    "heroLead": "Mide la fragmentación por videos cortos y crea un plan analógico de 7 días para recuperar tu foco.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Cérebro Pipoca e Reset de Dopamina 2027 | DopaBrain",
    "heroTitle": "Cérebro Pipoca e Reset de Dopamina 2027",
    "heroLead": "Meça a dispersão por vídeos curtos e monte um plano analógico de 7 dias de foco profundo.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Popcorn-Brain & Kurzvideo-Dopamin-Reset 2027 | DopaBrain",
    "heroTitle": "Popcorn-Brain & Kurzvideo-Dopamin-Reset 2027",
    "heroLead": "Prüfe deine Kurzvideo-Zerstreuung und erstelle lokal einen 7-Tage-Analog-Fokusplan.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Cerveau Pop-Corn & Reset Dopamine 2027 | DopaBrain",
    "heroTitle": "Cerveau Pop-Corn & Reset Dopamine 2027",
    "heroLead": "Mesurez la fragmentation liée aux vidéos courtes et créez un protocole analogique de 7 jours.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "«Попкорн-мозг» и дофаминовый ресет 2027 | DopaBrain",
    "heroTitle": "«Попкорн-мозг» и дофаминовый ресет 2027",
    "heroLead": "Оцените клиповую фрагментацию внимания и соберите 7-дневный аналоговый план фокуса.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पॉपकॉर्न ब्रेन और 2027 डोपामिन रीसेट | DopaBrain",
    "heroTitle": "पॉपकॉर्न ब्रेन और 2027 डोपामिन रीसेट",
    "heroLead": "शॉर्ट-वीडियो ध्यान भटकाव जांचें और 7-दिन का शांत एनालॉग फोकस प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Popcorn Brain & Reset Dopamin Video Pendek 2027 | DopaBrain",
    "heroTitle": "Popcorn Brain & Reset Dopamin Video Pendek 2027",
    "heroLead": "Ukur distraksi video pendek dan susun protokol fokus analog 7 hari secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Patlamış Mısır Beyni ve 2027 Dopamin Sıfırlama | DopaBrain",
    "heroTitle": "Patlamış Mısır Beyni ve 2027 Dopamin Sıfırlama",
    "heroLead": "Kısa video kaynaklı dikkat dağınıklığını ölçün ve 7 günlük analog odak planı oluşturun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "shortform_reflex",
    "en": "Micro-Boredom Reflex — Reaching for Reels/Shorts/TikTok within 5 seconds of waiting",
    "ko": "5초 지루함 반사 — 엘리베이터·신호등·로딩 5초만 비어도 무의식적으로 숏폼을 켬"
  },
  {
    "id": "dual_screening",
    "en": "Second-Screen Compulsion — Unable to watch a show or eat a meal without scrolling simultaneously",
    "ko": "투스크린 습관 — 영상 시청이나 식사 중에도 손에서 스마트폰을 놓지 못함"
  },
  {
    "id": "reading_drop",
    "en": "Long-Form Impatience — Skimming articles or abandoning books after 2 paragraphs",
    "ko": "긴 글 인내심 저하 — 책이나 긴 글을 두 문단만 읽어도 답답해서 훑고 넘김"
  },
  {
    "id": "phantom_buzz",
    "en": "Notification Vigilance — Checking apps repeatedly even when no alert sounded",
    "ko": "알림 과각성 — 진동이 울리지 않았는데도 습관적으로 잠금을 풀어 확인함"
  },
  {
    "id": "morning_spike",
    "en": "First-10-Min Feed Spike — Scrolling high-arousal feeds before getting out of bed",
    "ko": "기상 직후 도파민 스파이크 — 눈 뜨자마자 침대에서 10분 이상 알고리즘 피드를 소비함"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Popcorn-Brain Load — Install Physical Distance & 7-Day Short-Form Fast",
    "koT": "팝콘 브레인 고부하 — 물리적 거리두기(타임락)와 7일 숏폼 단식을 시작하세요",
    "enD": "Constant 15-second novelty spikes train your brain to experience normal life as painfully slow. Adding physical friction restores natural focus within 7–10 days.",
    "koD": "15초 단위 고속 자극에 길들여진 뇌는 평범한 독서와 휴식을 고통스럽게 느낍니다. 물리적 마찰을 넣으면 7~10일 만에 깊은 몰입이 살아납니다.",
    "enS": "\"My phone charges outside the bedroom at 10 PM, stays in grayscale until noon, and lives in another room during my first 25-minute deep block.\"",
    "koS": "\"밤 10시 이후 스마트폰은 침실 밖에서 충전하고, 오전에는 흑백 모드를 유지하며, 첫 25분 집중 블록 동안 다른 방(또는 타임락 박스)에 둔다.\"",
    "enL": [
      "Switch your phone to Grayscale mode during weekday mornings.",
      "Delay your first feed check until 30 minutes after waking up.",
      "Practice 10 minutes of single-task analog reading or walking with zero audio."
    ],
    "koL": [
      "평일 오전 동안 스마트폰 화면을 흑백 모드로 전환하세요.",
      "기상 후 최소 30분 동안은 SNS·숏폼 앱을 열지 마세요.",
      "하루 10분 오디오 없이 종이책 읽기나 산책으로 뇌의 속도를 낮추세요."
    ]
  },
  "mid": {
    "enT": "Moderate Feed Drift — Add 2 Daily Phone-Free Islands",
    "koT": "중간 수준 자극 분산 — 하루 2번 \"스마트폰 없는 섬\" 시간을 고정하세요",
    "enD": "Your focus rebounds quickly once you protect two predictable offline blocks each day.",
    "koD": "하루 중 예측 가능한 오프라인 블록 2개만 지켜도 집중력이 빠르게 회복됩니다.",
    "enS": "\"Meals and the first 30 minutes of my morning belong to my own thoughts, not a recommendation algorithm.\"",
    "koS": "\"식사 시간과 아침 첫 30분은 추천 알고리즘이 아니라 내 생각의 시간이다.\"",
    "enL": [
      "Move short-form apps off your home screen into a nested folder.",
      "Eat one meal per day with zero screens.",
      "Read 5 pages of a physical book before opening evening entertainment."
    ],
    "koL": [
      "숏폼·SNS 아이콘을 첫 화면에서 빼서 폴더 깊숙이 옮기세요.",
      "하루 한 끼는 화면 없이 오롯이 식사에만 집중하세요.",
      "저녁 영상을 켜기 전 종이책 5쪽을 먼저 읽으세요."
    ]
  },
  "high": {
    "enT": "Calm Analog Agency — Strong Control Over Digital Inputs",
    "koT": "높은 아날로그 주도권 — 디지털 자극을 스스로 통제하고 있습니다",
    "enD": "You consume technology intentionally rather than reflexively. Guard your morning and bedroom boundaries.",
    "koD": "알고리즘에 끌려가지 않고 의도적으로 미디어를 활용하고 있습니다. 아침·침실 경계만 유지하세요.",
    "enS": "\"Slow attention is my unfair advantage in 2027.\"",
    "koS": "\"느리고 깊은 주의력이 2027년 나의 가장 큰 경쟁력이다.\"",
    "enL": [
      "Keep 1 weekly analog half-day (bookstore, walk, journaling).",
      "Audit notifications once a month.",
      "Enjoy one long-form book or film uninterrupted each week."
    ],
    "koL": [
      "일주일에 반나절은 아날로그(서점·산책·필사) 시간으로 지키세요.",
      "한 달에 한 번 불필요한 앱 알림을 일괄 정리하세요.",
      "매주 긴 호흡의 책이나 영화를 끊김 없이 완주해 보세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_popcorn_brain_2027_v1";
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
      window.gtag('event', "popcorn_brain_2027_complete", {
        tool_slug: "popcorn-brain-2027-dopamine-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/popcorn-brain-2027-dopamine-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "popcorn-brain-2027-dopamine-reset",
        filename: "dopabrain-popcorn-brain-2027-dopamine-reset-card.png",
        badge: "2026–2027 DIGITAL WELLBEING • POPCORN BRAIN DOPAMINE RESET",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#8b5cf6",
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