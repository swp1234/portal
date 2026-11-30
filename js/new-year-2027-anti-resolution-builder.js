/* 2027 Anti-Resolution & Identity Habit Architect
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Anti-Resolution & Identity Habit Architect | DopaBrain",
    "metaDesc": "Tired of January resolutions dying by week three? Replace willpower goals with 1 identity anchor, an If-Then cue, and a \"Bad-Day\" Minimum Viable Habit locally.",
    "kicker": "2027 NEW YEAR TREND • ANTI-RESOLUTION HABIT ARCHITECT",
    "heroTitle": "2027 Anti-Resolution & Identity Habit Architect",
    "heroLead": "Tired of January resolutions dying by week three? Replace willpower goals with 1 identity anchor, an If-Then cue, and a \"Bad-Day\" Minimum Viable Habit locally.",
    "chip1": "5 Resolution Traps",
    "chip2": "Bad-Day MVH Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR 2027 HABIT FRAGILITY POINTS (1 = SOLID, 5 = HIGH RISK)",
    "step1Title": "Why have past New Year resolutions faded by February?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 2-minute \"Bad-Day\" Minimum Viable Habit for 2027 (100% local):",
    "ctaBtn": "Build My 2027 Anti-Resolution Blueprint",
    "resultBadge": "STEP 2 • YOUR 2027 IDENTITY & MINIMUM VIABLE HABIT SYSTEM",
    "noteTitle": "My 2027 Bad-Day Minimum Habit",
    "meterLabel": "2027 Habit Durability Index",
    "scriptTitle": "Your 2027 Implementation Intention (If-Then Formula)",
    "stepsTitle": "3 Behavioral Science Rules to Make 2027 Stick Past February",
    "stickyTitle": "Meet the 2027+ Future Self your habits are building toward",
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
    "title": "2027 안티-결심 & 최소 실행 습관(MVH) 설계기 | DopaBrain",
    "metaDesc": "작심삼일 대신 정체성 문장·If-Then 트리거·지친 날 2분 최소 습관으로 2027 루틴을 설계합니다.",
    "kicker": "2027 신년 트렌드 · 안티-결심 & 최소 실행 습관(MVH) 설계기",
    "heroTitle": "2027 안티-결심 & 최소 실행 습관(MVH) 설계기",
    "heroLead": "작심삼일 대신 정체성 문장·If-Then 트리거·지친 날 2분 최소 습관으로 2027 루틴을 설계합니다.",
    "chip1": "5가지 작심삼일 함정",
    "chip2": "컨디션 저하일 최소습관",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027 새해 계획이 무너지는 지점 점검 (1 = 탄탄함, 5 = 붕괴 위험)",
    "step1Title": "과거 새해 결심이 2월 전에 흐지부지됐던 가장 큰 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지친 날에도 지킬 2027년 2분 최소 실행 습관 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 안티-결심 설계도 보기",
    "resultBadge": "2단계 • 2027 정체성 기반 최소 실행 습관(MVH) 시스템",
    "noteTitle": "내 2027 최소 실행 습관",
    "meterLabel": "2027 습관 지속력 지수",
    "scriptTitle": "뇌과학 기반 2027 실행 의도(If-Then) 공식",
    "stepsTitle": "2027년 루틴을 2월 이후까지 유지하는 3가지 행동과학 원칙",
    "stickyTitle": "2027년 새 습관이 만들어 갈 미래의 나 유형을 확인해 볼까요?",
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
    "title": "2027反新年决心与最小可行习惯架构师 | DopaBrain",
    "heroTitle": "2027反新年决心与最小可行习惯架构师",
    "heroLead": "告别三分钟热度，用身份锚点、If-Then触发器和“低电量2分钟习惯”稳步开启2027。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "2027アンチ新年の抱負＆最小習慣アーキテクト | DopaBrain",
    "heroTitle": "2027アンチ新年の抱負＆最小習慣アーキテクト",
    "heroLead": "三日坊主を防ぎ、アイデンティティ・If-Then計画・疲れた日の2分最小習慣を設計します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Arquitecto de Anti-Propósitos y Hábitos 2027 | DopaBrain",
    "heroTitle": "Arquitecto de Anti-Propósitos y Hábitos 2027",
    "heroLead": "Sustituye metas frágiles por identidad, reglas Si-Entonces y un hábito mínimo de 2 minutos.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Arquiteto de Anti-Resoluções e Hábitos 2027 | DopaBrain",
    "heroTitle": "Arquiteto de Anti-Resoluções e Hábitos 2027",
    "heroLead": "Troque promessas frágeis por identidade, gatilho Se-Então e hábito mínimo de 2 minutos.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "2027 Anti-Vorsatz & Minimal-Gewohnheits-Architekt | DopaBrain",
    "heroTitle": "2027 Anti-Vorsatz & Minimal-Gewohnheits-Architekt",
    "heroLead": "Ersetze Neujahrsvorsätze durch Identität, Wenn-Dann-Pläne und 2-Minuten-Schlechttag-Habits.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Architecte Anti-Résolutions & Habitudes 2027 | DopaBrain",
    "heroTitle": "Architecte Anti-Résolutions & Habitudes 2027",
    "heroLead": "Remplacez la volonté fragile par l’identité, le plan Si-Alors et une micro-habitude de 2 min.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Архитектор анти-обещаний и микропривычек 2027 | DopaBrain",
    "heroTitle": "Архитектор анти-обещаний и микропривычек 2027",
    "heroLead": "Замените хрупкие цели на идентичность, триггер «Если–То» и 2-минутную привычку для сложных дней.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "2027 एंटी-रेज़ोल्यूशन व मिनी-हैबिट आर्किटेक्ट | DopaBrain",
    "heroTitle": "2027 एंटी-रेज़ोल्यूशन व मिनी-हैबिट आर्किटेक्ट",
    "heroLead": "कमज़ोर संकल्पों की जगह पहचान, If-Then ट्रिगर और 2-मिनट की न्यूनतम आदत लोकल बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Arsitek Anti-Resolusi & Kebiasaan Mini 2027 | DopaBrain",
    "heroTitle": "Arsitek Anti-Resolusi & Kebiasaan Mini 2027",
    "heroLead": "Ganti resolusi rapuh dengan identitas, pemicu Jika-Maka, dan kebiasaan minimal 2 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "2027 Anti-Karar ve Mini Alışkanlık Mimarı | DopaBrain",
    "heroTitle": "2027 Anti-Karar ve Mini Alışkanlık Mimarı",
    "heroLead": "Kırılgan yılbaşı kararlarını kimlik, Eğer-O Zaman planı ve 2 dakikalık mini alışkanlıkla değiştirin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "too_many_goals",
    "en": "Resolution Overload — Trying to overhaul sleep, gym, diet, money & reading all on Jan 1",
    "ko": "목표 과적 — 1월 1일부터 운동·독서·저축·수면을 한꺼번에 5개씩 바꾸려 함"
  },
  {
    "id": "best_day_only",
    "en": "Best-Day-Only Design — Routine requires 60 minutes of peak energy and collapses on busy days",
    "ko": "최상 컨디션 전용 설계 — 여유로운 날에만 가능한 1시간 루틴이라 바쁜 날 바로 무너짐"
  },
  {
    "id": "all_or_nothing",
    "en": "All-or-Nothing Streak Guilt — Missing 1 day feels like failure and triggers quitting the whole month",
    "ko": "전부 아니면 전무 사고 — 하루 빠지면 실패했다고 느껴 한 달 전체를 포기함"
  },
  {
    "id": "no_anchor_cue",
    "en": "Vague Timing — Saying \"I will exercise more\" without tying it to an existing daily cue",
    "ko": "모호한 시간 트리거 — \"더 자주 하기\"만 적고 기존 일상 행동(커피·퇴근)에 묶지 않음"
  },
  {
    "id": "outcome_only",
    "en": "Outcome Obsession — Focusing on a distant metric instead of a daily identity vote",
    "ko": "결과 수치 집착 — 오늘의 작은 정체성 행동보다 멀리 있는 최종 숫자만 바라봄"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Willpower Fragility — Cut to 1 Single Habit & Shrink It to 2 Minutes",
    "koT": "의지력 소모 위험 높음 — 목표를 딱 1개로 줄이고 2분 최소 버전으로 축소하세요",
    "enD": "Willpower drops sharply in week two of January. Shrink your 2027 goal to a \"Bad-Day\" floor so tiny you can do it while exhausted.",
    "koD": "1월 둘째 주부터 의지력은 급격히 떨어집니다. 야근하고 피곤한 날에도 할 수 있는 2분 바닥 버전(MVH) 하나만 남기세요.",
    "enS": "\"In 2027, I am the kind of person who never misses twice. Right after [existing morning cue], I will do my 2-minute floor version—and count it as a full win.\"",
    "koS": "\"2027년의 나는 이틀 연속 쉬지 않는 사람이다. [아침 커피/퇴근 직후]에 2분 최소 버전을 실행하고, 그것만으로도 오늘의 성공으로 인정한다.\"",
    "enL": [
      "Pause 4 of your 5 New Year goals until April; keep only ONE Q1 anchor habit.",
      "Define both a Good-Day version (20 min) and a Bad-Day floor (2 min).",
      "Track quantitative micro-wins (e.g., 2 pages) instead of harsh pass/fail checkboxes."
    ],
    "koL": [
      "새해 목표 5개 중 4개는 4월로 보류하고 1분기 핵심 습관 딱 1개만 남기세요.",
      "컨디션 좋은 날 버전(20분)과 지친 날 바닥 버전(2분)을 둘 다 적어 두세요.",
      "성공/실패 O·X 대신 2페이지·5분 같은 정량 마이크로 기록으로 연속성을 지키세요."
    ]
  },
  "mid": {
    "enT": "Solid Intent — Lock Your If-Then Cue & Pre-Plan Your Bad-Day Floor",
    "koT": "좋은 출발 — If-Then 트리거를 고정하고 컨디션 저하일 플랜만 붙이세요",
    "enD": "You have clear direction; tying your habit to an existing daily anchor removes decision friction when January gets busy.",
    "koD": "방향은 잘 잡혀 있습니다. 기존 일상 신호에 습관을 묶어 두면 바쁜 평일에도 고민 없이 자동 실행됩니다.",
    "enS": "\"After I [brush teeth / brew coffee / close my laptop], I will immediately spend 5 minutes on [one Q1 priority].\"",
    "koS": "\"[아침 커피를 내린 직후 / 노트북을 덮은 직후] 바로 5분간 [1분기 핵심 루틴]을 시작한다.\"",
    "enL": [
      "Prepare the environment the night before (shoes by door, book on pillow).",
      "Apply the \"Never Miss Twice\" recovery rule after any hectic day.",
      "Review and adjust scope every Sunday in 3 minutes."
    ],
    "koL": [
      "전날 밤 환경 마찰을 없애 두세요(운동화 현관 배치, 책 베개 옆).",
      "바쁜 날 하루 쉬었다면 자책 대신 \"이틀 연속은 안 쉰다\" 규칙만 적용하세요.",
      "매주 일요일 3분만 투자해 난이도를 현실적으로 조율하세요."
    ]
  },
  "high": {
    "enT": "Durable 2027 Habit Architecture — Identity-Driven & Sustainable",
    "koT": "탄탄한 2027 습관 시스템 — 정체성 중심의 지속 가능한 설계",
    "enD": "Your system relies on cues and realistic floors rather than fleeting New Year hype.",
    "koD": "반짝 의욕이 아니라 환경 트리거와 최소 기준에 기반한 지속 가능한 설계입니다.",
    "enS": "\"Small repeatable votes every week beat heroic January sprints.\"",
    "koS": "\"1월의 거창한 질주보다 매주 반복되는 작은 투표가 2027년을 바꾼다.\"",
    "enL": [
      "Include one deliberate rest ritual in your weekly habit list.",
      "Celebrate your first 14 non-zero days.",
      "Expand scope only after 30 calm, repeatable days."
    ],
    "koL": [
      "주간 루틴 목록에 의도적인 \"무자극 휴식 루틴\"도 1개 포함하세요.",
      "첫 14일 연속 비제로(Non-Zero) 기록을 스스로 축하하세요.",
      "30일간 무리 없이 정착된 뒤에만 강도를 높이세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_anti_resolution_2027_v1";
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
      window.gtag('event', "anti_resolution_2027_complete", {
        tool_slug: "new-year-2027-anti-resolution-builder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/new-year-2027-anti-resolution-builder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "new-year-2027-anti-resolution-builder",
        filename: "dopabrain-new-year-2027-anti-resolution-builder-card.png",
        badge: "2027 NEW YEAR TREND • ANTI-RESOLUTION HABIT ARCHITECT",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#6366f1",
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