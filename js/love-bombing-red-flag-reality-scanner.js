/* Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner | DopaBrain",
    "metaDesc": "Soulmate declarations on Date 2, constant texting, and subtle guilt when you slow down? Separate genuine warm enthusiasm from rushed love-bombing red flags locally.",
    "kicker": "RELATIONSHIP SAFETY & PACING • LOVE-BOMBING REALITY SCANNER",
    "heroTitle": "Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner",
    "heroLead": "Soulmate declarations on Date 2, constant texting, and subtle guilt when you slow down? Separate genuine warm enthusiasm from rushed love-bombing red flags locally.",
    "chip1": "5 Pacing Checks",
    "chip2": "Boundary Test Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK EARLY-STAGE PACING & BOUNDARY REACTIONS (1 = RESPECTFUL, 5 = RUSHED/CONTROLLING)",
    "step1Title": "How do they react when you ask for normal, healthy pacing and personal space?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One personal pace boundary I will hold for the first 90 days (100% local):",
    "ctaBtn": "Scan Pacing Pattern & Get Boundary Test",
    "resultBadge": "STEP 2 • YOUR EARLY-PACING & SAFETY ASSESSMENT",
    "noteTitle": "My 90-Day Pace Anchor",
    "meterLabel": "Healthy Pacing & Respect",
    "scriptTitle": "The Litmus-Test Boundary Script (Observe Their Reaction, Not Promises)",
    "stepsTitle": "3 Ways to Test Authenticity Without Drama",
    "stickyTitle": "Learn how secure pacing differs from intense rollercoaster chemistry",
    "stickySub": "Take the free Attachment Style Test",
    "stickyBtn": "Attachment Style →",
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
    "title": "러브바밍(과잉 애정 공세) vs 진짜 호감 판독기 | DopaBrain",
    "metaDesc": "초반 과속 애정 공세와 건강한 호감을 경계 존중 반응으로 구분하고 리트머스 테스트 멘트를 제공합니다.",
    "kicker": "연애 경계·안전 심리 · 러브바밍(과잉 애정 공세) vs 진짜 호감 판독기",
    "heroTitle": "러브바밍(과잉 애정 공세) vs 진짜 호감 판독기",
    "heroLead": "초반 과속 애정 공세와 건강한 호감을 경계 존중 반응으로 구분하고 리트머스 테스트 멘트를 제공합니다.",
    "chip1": "5가지 속도 점검",
    "chip2": "경계 테스트 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 초반 애정 속도와 경계 존중 반응 점검 (1 = 존중·안정, 5 = 과속·통제)",
    "step1Title": "내가 평범한 개인 시간이나 건강한 속도를 요청했을 때 상대는 어떻게 반응하나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 연애 초반 90일간 꼭 지킬 나만의 속도 경계 1가지 (100% 로컬):",
    "ctaBtn": "러브바밍 패턴 판독 & 경계 멘트 보기",
    "resultBadge": "2단계 • 초반 관계 속도 및 경계 반응 분석",
    "noteTitle": "나의 90일 속도 원칙",
    "meterLabel": "건강한 속도·존중 지수",
    "scriptTitle": "진짜 호감인지 러브바밍인지 바로 드러나는 경계 테스트 1문장",
    "stepsTitle": "감정싸움 없이 진정성을 확인하는 3가지 방법",
    "stickyTitle": "강렬한 롤러코스터 설렘과 건강한 안정 애착의 차이를 확인해 볼까요?",
    "stickySub": "무료 애착유형 테스트 바로가기",
    "stickyBtn": "애착유형 테스트 →",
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
    "title": "爱情轰炸（Love-Bombing）与真诚好感现实扫描器 | DopaBrain",
    "heroTitle": "爱情轰炸（Love-Bombing）与真诚好感现实扫描器",
    "heroLead": "认识两天就说你是灵魂伴侣？本地识别情感过速红旗与边界反应，获取温和试探话术。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "ラブボミング（過剰な愛情攻勢）vs 本物の好意チェッカー | DopaBrain",
    "heroTitle": "ラブボミング（過剰な愛情攻勢）vs 本物の好意チェッカー",
    "heroLead": "急すぎる距離詰めと誠実な好意を、境界線への反応から冷静に見分けます。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Escáner de Love-Bombing vs. Interés Genuino | DopaBrain",
    "heroTitle": "Escáner de Love-Bombing vs. Interés Genuino",
    "heroLead": "Distingue el entusiasmo sano de las prisas manipuladoras probando un límite amable localmente.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Scanner de Love-Bombing vs. Interesse Genuíno | DopaBrain",
    "heroTitle": "Scanner de Love-Bombing vs. Interesse Genuíno",
    "heroLead": "Separe afeto autêntico de pressa excessiva observando o respeito aos seus limites localmente.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Love-Bombing vs. Echtes Interesse Realitäts-Scanner | DopaBrain",
    "heroTitle": "Love-Bombing vs. Echtes Interesse Realitäts-Scanner",
    "heroLead": "Unterscheide echte Wärme von überstürztem Love-Bombing anhand eines ruhigen Grenzen-Tests.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Scanner Love-Bombing vs Intérêt Authentique | DopaBrain",
    "heroTitle": "Scanner Love-Bombing vs Intérêt Authentique",
    "heroLead": "Distinguez enthousiasme sincère et précipitation contrôlante grâce à un test de limite simple.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Сканер лавбомбинга vs искреннего интереса | DopaBrain",
    "heroTitle": "Сканер лавбомбинга vs искреннего интереса",
    "heroLead": "Отличите здоровое тепло от форсирования границ с помощью спокойного локального теста.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लव-बॉम्बिंग बनाम सच्ची दिलचस्पी रियलिटी स्कैनर | DopaBrain",
    "heroTitle": "लव-बॉम्बिंग बनाम सच्ची दिलचस्पी रियलिटी स्कैनर",
    "heroLead": "शुरुआती तेज़ आकर्षण और स्वस्थ सम्मान के बीच फर्क पहचानें और बाउंड्री स्क्रिप्ट पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemindai Love-Bombing vs Ketertarikan Tulus | DopaBrain",
    "heroTitle": "Pemindai Love-Bombing vs Ketertarikan Tulus",
    "heroLead": "Bedakan antusiasme sehat dari love-bombing lewat reaksi terhadap batasan sopan secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Love-Bombing vs Gerçek İlgi Gerçeklik Tarayıcısı | DopaBrain",
    "heroTitle": "Love-Bombing vs Gerçek İlgi Gerçeklik Tarayıcısı",
    "heroLead": "Erken aşama aşırı ilgi ile sağlıklı saygıyı nazik bir sınır testiyle yerel olarak ayırın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "premature_soulmate",
    "en": "Premature \"Soulmate\" Rush — Intense future-faking or exclusivity pressure within days",
    "ko": "초고속 운명론 — 만난 지 며칠 만에 영원·결혼·운명 같은 과도한 미래 약속을 쏟아냄"
  },
  {
    "id": "boundary_guilt",
    "en": "Guilt When You Say \"Slow Down\" — Sulking, withdrawing, or acting hurt when you take normal space",
    "ko": "속도 조절 시 죄책감 유발 — \"오늘 쉬고 싶어\"라고 하면 서운해하거나 차갑게 돌변함"
  },
  {
    "id": "text_monopoly",
    "en": "Attention Monopoly — Expecting instant 24/7 replies and subtly crowding out friends/hobbies",
    "ko": "시간·관심 독점 — 24시간 즉답을 은근히 기대하며 친구·취미 시간을 줄이게 만듦"
  },
  {
    "id": "flattery_vs_curiosity",
    "en": "Grand Flattery Over Real Curiosity — Idolizing an idealized version of you instead of learning the real you",
    "ko": "과장된 찬사 vs 진짜 호기심 — 실제 내 생각보다 \"완벽한 이상형\" 프레임에 나를 끼워 맞춤"
  },
  {
    "id": "gut_unease",
    "en": "Nervous-System Overwhelm — Feeling swept off balance or subtly pressured rather than safely warm",
    "ko": "직감적 숨막힘 — 편안한 설렘보다 뭔가 급하고 압도되는 불편한 긴장감이 스침"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Love-Bombing Signals — Slow Down Immediately & Test One Small \"No\"",
    "koT": "뚜렷한 러브바밍(과속) 신호 — 지금 속도를 늦추고 작은 \"거절\" 반응을 보세요",
    "enD": "Genuine interest celebrates your boundaries; manipulation punishes them. Saying one small, polite \"no\" to a plan or text pace is the fastest reality check in relationship psychology.",
    "koD": "진짜 호감은 내 경계를 존중하고 기뻐하지만, 통제형 러브바밍은 작은 경계에 불쾌함이나 죄책감으로 반응합니다. 정중한 작은 \"거절\" 1번에 상대가 어떻게 반응하는지가 가장 정확한 리트머스 시험지입니다.",
    "enS": "\"I’m really enjoying getting to know you, and I prefer taking things at a steady pace while keeping my usual weekly routine. Let’s catch up this weekend instead of tonight!\"",
    "koS": "\"알아가는 시간이 즐거워요! 다만 저는 평소 제 루틴과 친구 시간도 지키면서 천천히 깊어지는 속도가 편해요. 오늘은 쉬고 주말에 반갑게 봐요!\"",
    "enL": [
      "Deliver one small polite \"no\" and watch their behavior over the next 48 hours.",
      "Never cancel close friends, sleep, or work focus for someone you met weeks ago.",
      "Trust patterns over 90 days—not poetic promises made in Week 1."
    ],
    "koL": [
      "정중하게 작은 \"오늘은 쉴게요\"를 말한 뒤 48시간 동안 상대의 태도를 관찰하세요.",
      "만난 지 몇 주 된 사람 때문에 오래된 친구·수면·일상을 포기하지 마세요.",
      "첫 주의 화려한 말이 아니라 90일간의 일관된 존중을 기준으로 판단하세요."
    ]
  },
  "mid": {
    "enT": "Fast Early Intensity — Gently Anchor Your Own Rhythm & Observe",
    "koT": "초반 강도가 빠른 편 — 내 리듬을 부드럽게 고정하고 지켜보세요",
    "enD": "Sometimes high enthusiasm is simply excited, anxious affection. Setting a gentle pace shows whether they can self-regulate calmly.",
    "koD": "단순히 설레서 과속하는 순수한 호감일 수도 있습니다. 부드럽게 속도를 맞췄을 때 편안히 따라온다면 건강한 신호입니다.",
    "enS": "\"I love our energy—let’s savor getting to know each other step by step without rushing.\"",
    "koS": "\"우리 대화가 참 좋네요! 서두르지 말고 한 걸음씩 천천히 알아가 봐요.\"",
    "enL": [
      "Keep 2–3 nights a week reserved for your own routine.",
      "Notice whether they ask genuine questions about your real life.",
      "Check in with how rested and grounded you feel after seeing them."
    ],
    "koL": [
      "일주일에 2~3일은 온전히 나만의 루틴과 휴식으로 유지하세요.",
      "상대가 과장된 칭찬 외에 나의 평범한 일상에도 진심으로 귀 기울이는지 보세요.",
      "만나고 돌아온 날 마음이 편안하고 충만한지 점검하세요."
    ]
  },
  "high": {
    "enT": "Warm, Respectful Pacing — Authentic Green-Flag Energy",
    "koT": "따뜻하고 존중 있는 속도 — 건강한 그린 플래그 호감",
    "enD": "Enthusiasm is paired with genuine respect for your boundaries, friends, and pace. That is what healthy attraction looks like.",
    "koD": "적극적인 호감과 함께 나의 시간·경계·주변 사람에 대한 존중이 균형을 이루고 있습니다.",
    "enS": "\"Real care feels steady, respectful, and unhurried.\"",
    "koS": "\"진짜 배려는 요란하게 몰아붙이지 않고, 차분하고 안전하게 다가온다.\"",
    "enL": [
      "Enjoy building trust organically over time.",
      "Continue communicating your needs openly.",
      "Appreciate the calm feeling of mutual respect."
    ],
    "koL": [
      "시간을 두고 자연스럽게 신뢰를 쌓아 가세요.",
      "앞으로도 편안하게 서로의 속도와 필요를 나누세요.",
      "불안 없이 따뜻한 상호 존중의 감각을 즐기세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_love_bomb_scan_v1";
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
      window.gtag('event', "love_bomb_scan_complete", { tool_slug: "love-bombing-red-flag-reality-scanner", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/love-bombing-red-flag-reality-scanner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "love-bombing-red-flag-reality-scanner", filename: "dopabrain-love-bombing-red-flag-reality-scanner-card.png",
        badge: "RELATIONSHIP SAFETY & PACING • LOVE-BOMBING REALITY SCANNER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#ef4444", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();