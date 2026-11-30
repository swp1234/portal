/* Dry January & 2027 Habit-Break 10-Min Urge Surfer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dry January & 2027 Habit-Break 10-Min Urge Surfer | DopaBrain",
    "metaDesc": "Doing Dry January, Sugar-Free January, or a No-Scroll reset in 2027? Spot 5 evening craving triggers and ride out the 10-minute wave with a proven urge-surfing script locally.",
    "kicker": "2027 JANUARY RESET • DRY JANUARY & 10-MIN URGE SURFER",
    "heroTitle": "Dry January & 2027 Habit-Break 10-Min Urge Surfer",
    "heroLead": "Doing Dry January, Sugar-Free January, or a No-Scroll reset in 2027? Spot 5 evening craving triggers and ride out the 10-minute wave with a proven urge-surfing script locally.",
    "chip1": "5 Craving Triggers",
    "chip2": "10-Min Wave Protocol",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR EVENING CRAVING TRIGGERS RIGHT NOW (1 = CALM, 5 = STRONG PULL)",
    "step1Title": "What is driving the urge to break your January reset right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 10-minute replacement cue (sparkling water, herbal tea, 5-min walk) tonight (100% local):",
    "ctaBtn": "Start My 10-Min Urge-Surf Plan",
    "resultBadge": "STEP 2 • YOUR 10-MINUTE URGE-SURFING PROTOCOL",
    "noteTitle": "My Tonight Replacement Cue",
    "meterLabel": "Wave Composure & Control Index",
    "scriptTitle": "Mindful Urge-Surfing Script (Ride the Peak Without Fighting It)",
    "stepsTitle": "3 Evidence-Based Moves to Outlast an Evening Craving Wave",
    "stickyTitle": "Notice cravings spiking on high-stress evenings?",
    "stickySub": "Check your 5-axis Stress Load (Free 2 Min)",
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
    "title": "드라이 재뉴어리 & 2027 습관 교정 10분 충동 서핑 | DopaBrain",
    "metaDesc": "1월 금주·금당·야식·스마트폰 절제 중 올라오는 저녁 충동을 10분 충동 서핑으로 안전하게 넘깁니다.",
    "kicker": "2027 1월 리셋 · 드라이 재뉴어리 & 습관 교정 10분 충동 서핑(Urge Surfing)",
    "heroTitle": "드라이 재뉴어리 & 2027 습관 교정 10분 충동 서핑",
    "heroLead": "1월 금주·금당·야식·스마트폰 절제 중 올라오는 저녁 충동을 10분 충동 서핑으로 안전하게 넘깁니다.",
    "chip1": "5가지 저녁 충동 트리거",
    "chip2": "10분 파도타기 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 올라오는 저녁 습관 충동 트리거 점검 (1 = 잔잔함, 5 = 매우 강함)",
    "step1Title": "지금 1월 절제·습관 리셋을 깨고 싶게 만드는 가장 큰 자극은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 충동이 올 때 10분간 대체할 행동(탄산수·허브티·산책 등) (100% 로컬):",
    "ctaBtn": "내 10분 충동 서핑 플랜 보기",
    "resultBadge": "2단계 • 10분 충동 서핑(Urge Surfing) 실행 프로토콜",
    "noteTitle": "오늘 밤 10분 대체 행동",
    "meterLabel": "충동 파도 조절력 지수",
    "scriptTitle": "충동과 싸우지 않고 10분 파도를 넘기는 마인드풀 문장",
    "stepsTitle": "저녁 습관 충동 파도를 넘기는 3단계 심리 전략",
    "stickyTitle": "스트레스가 높은 저녁에 유독 습관적 충동이 커지시나요?",
    "stickySub": "무료 2분 스트레스 지수 점검하기",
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
    "title": "一月戒断与2027习惯重塑10分钟冲动冲浪器 | DopaBrain",
    "heroTitle": "一月戒断与2027习惯重塑10分钟冲动冲浪器",
    "heroLead": "识别晚间饮酒、甜食或刷手机诱因，用10分钟正念冲动冲浪法平稳度过波峰。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "ドライジャニュアリー＆2027習慣リセット10分衝動サーフィン | DopaBrain",
    "heroTitle": "ドライジャニュアリー＆2027習慣リセット10分衝動サーフィン",
    "heroLead": "1月の禁酒・間食・スマホ断ちで起きる夜の衝動を10分間のアージサーフィンで乗り切ります。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Dry January y Surf de Impulsos de 10 Min (2027) | DopaBrain",
    "heroTitle": "Dry January y Surf de Impulsos de 10 Min (2027)",
    "heroLead": "Supera antojos nocturnos de alcohol, azúcar o pantallas con un guion probado de 10 minutos.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Dry January e Surf de Impulsos 10 Min (2027) | DopaBrain",
    "heroTitle": "Dry January e Surf de Impulsos 10 Min (2027)",
    "heroLead": "Atravesse vontades noturnas de álcool, açúcar ou telas com a técnica local de 10 minutos.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Dry January & 10-Min-Urge-Surfing-Begleiter 2027 | DopaBrain",
    "heroTitle": "Dry January & 10-Min-Urge-Surfing-Begleiter 2027",
    "heroLead": "Überstehe abendliche Gewohnheits-Impulse (Alkohol, Zucker, Handy) lokal mit der 10-Minuten-Welle.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Dry January & Compagnon Urge-Surfing 10 Min (2027) | DopaBrain",
    "heroTitle": "Dry January & Compagnon Urge-Surfing 10 Min (2027)",
    "heroLead": "Traversez les envies du soir (alcool, sucre, écrans) en local grâce à la vague de 10 minutes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "«Сухой январь» и 10-минутный сёрфинг тяги 2027 | DopaBrain",
    "heroTitle": "«Сухой январь» и 10-минутный сёрфинг тяги 2027",
    "heroLead": "Переживите вечернюю волну тяги к алкоголю, сладкому или ленте с 10-минутной техникой.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ड्राई जनवरी और 2027 10-मिनट अर्ज सर्फर | DopaBrain",
    "heroTitle": "ड्राई जनवरी और 2027 10-मिनट अर्ज सर्फर",
    "heroLead": "शाम की आदतों की तलब को 10-मिनट अर्ज सर्फिंग स्क्रिप्ट से शांतिपूर्वक पार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pendamping Dry January & Urge Surfing 10 Menit 2027 | DopaBrain",
    "heroTitle": "Pendamping Dry January & Urge Surfing 10 Menit 2027",
    "heroLead": "Lewati gelombang keinginan malam (gula, scroll, alkohol) dengan teknik urge surfing 10 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Dry January ve 2027 10 Dakikalık Dürtü Sörfü | DopaBrain",
    "heroTitle": "Dry January ve 2027 10 Dakikalık Dürtü Sörfü",
    "heroLead": "Akşam alışkanlık dürtülerini 10 dakikalık farkındalık dalgasıyla sakin biçimde aşın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "five_pm_transition",
    "en": "5 PM Decompression Reflex — Reaching for a drink, snack, or scroll to mark \"work is over\"",
    "ko": "퇴근 전환 반사 — \"하루 끝났다\"는 신호로 술·야식·숏폼을 자동적으로 찾음"
  },
  {
    "id": "halt_load",
    "en": "HALT Overload — Hungry, Angry, Lonely, or Tired amplifying an ordinary habit cue",
    "ko": "HALT 누적 — 배고픔·화남·외로움·피로가 겹쳐 충동이 평소보다 2배 강해짐"
  },
  {
    "id": "social_mirroring",
    "en": "Social Mirroring — Feeling awkward holding an empty hand when others drink or snack",
    "ko": "모임 동조 압박 — 주변 사람들이 마시거나 먹을 때 빈손이 어색함"
  },
  {
    "id": "emotional_numbing",
    "en": "Stress Numbing Pull — Wanting instant off-switch relief from an annoying day",
    "ko": "감정 마비 욕구 — 짜증 나고 고단한 하루를 즉각 덮어 줄 자극을 원함"
  },
  {
    "id": "forever_pressure",
    "en": "\"30 Days Feels Too Long\" — Thinking about the whole month instead of just tonight",
    "ko": "한 달 전체 압박 — 오늘 밤 하루가 아니라 남은 30일 전체를 떠올리며 지침"
  }
];
  var TIERS = {
  "low": {
    "enT": "Peak Craving Wave — Delay 10 Minutes, Change Sensory Input & Surf the Crest",
    "koT": "충동 파도 정점 — 딱 10분만 유예하고 감각을 바꿔 파도가 꺾이길 기다리세요",
    "enD": "Psychologist Alan Marlatt’s urge-surfing research shows acute cravings crest and naturally subside in 10–15 minutes when you observe them without acting.",
    "koD": "앨런 말랫의 충동 서핑 연구에 따르면, 충동은 싸워 없애려 하지 않고 10~15분만 관찰하며 대체 감각을 주면 파도처럼 자연스레 꺾입니다.",
    "enS": "\"This urge is a 10-minute wave, not an emergency order. I am pouring my cold sparkling drink, setting a 10-minute timer, and noticing where the tension sits until it fades.\"",
    "koS": "\"이 충동은 명령이 아니라 10분짜리 파도다. 지금 시원한 대체 음료를 마시며 10분 타이머를 켜고, 파도가 자연스레 내려가는 걸 지켜보겠다.\"",
    "enL": [
      "Check HALT right now: eat a real protein/warm snack or drink a full glass of water first.",
      "Set a 10-minute \"decide later\" timer—you are only delaying, not fighting forever.",
      "Change rooms or wash your face with cool water to break the autopilot loop."
    ],
    "koL": [
      "지금 HALT(배고픔·피로)를 먼저 점검하고 물 한 잔이나 가벼운 식사로 허기를 채우세요.",
      "\"평생 참기\" 대신 \"딱 10분 뒤에 다시 결정하기\" 타이머를 켜세요.",
      "방을 옮기거나 찬물로 세수해 자동 습관 고리를 물리적으로 끊으세요."
    ]
  },
  "mid": {
    "enT": "Manageable Pull — Keep Your Replacement Ritual Ready at 5 PM",
    "koT": "관리 가능한 충동 — 오후 5~6시 전환 의식만 미리 준비해 두세요",
    "enD": "Most January slips happen in the 30-minute transition window between work and dinner. Having a tactile swap waiting eliminates willpower strain.",
    "koD": "1월 이탈의 대부분은 퇴근 직후 30분 전환 구간에서 일어납니다. 손에 쥘 대체 의식만 미리 두면 의지력 없이도 넘어갑니다.",
    "enS": "\"I’m not depriving myself tonight—I’m trading a 10-minute buzz for waking up clear-headed tomorrow morning.\"",
    "koS": "\"오늘 밤 뭔가를 빼앗기는 게 아니라, 내일 아침 맑은 컨디션을 선택하는 것이다.\"",
    "enL": [
      "Keep your favorite zero-proof drink or herbal tea chilled and visible.",
      "Play the tape forward 12 hours: picture how 7 AM will feel tomorrow.",
      "Focus strictly on tonight (\"Just today\") instead of counting down 30 days."
    ],
    "koL": [
      "좋아하는 무알코올 음료·탄산수·허브티를 가장 눈에 띄는 곳에 준비해 두세요.",
      "12시간 뒤 내일 아침 7시의 상쾌한 기분을 10초만 먼저 상상해 보세요.",
      "30일 전체를 세지 말고 \"딱 오늘 밤 하루만\"에 집중하세요."
    ]
  },
  "high": {
    "enT": "Steady Reset Momentum — New Reward Loop Taking Hold",
    "koT": "안정적인 리셋 흐름 — 새로운 보상 회로가 자리 잡고 있습니다",
    "enD": "Your brain is learning that calmer evenings bring better sleep and morning energy.",
    "koD": "뇌가 자극 대신 깊은 수면과 맑은 아침을 새로운 보상으로 학습하고 있습니다.",
    "enS": "\"Every calm morning is proof that my new 2027 rhythm works.\"",
    "koS": "\"맑게 깨어나는 매일이 2027년 새 리듬이 작동한다는 증거다.\"",
    "enL": [
      "Note one sleep or energy upgrade you felt this week.",
      "Reinvest money saved from the reset into one joyful experience.",
      "If experiencing physical withdrawal symptoms, always consult a medical professional."
    ],
    "koL": [
      "이번 주 느낀 수면·컨디션 변화 1가지를 메모해 두세요.",
      "절약한 비용으로 나를 위한 건강한 경험 1가지를 선물하세요.",
      "심한 금단 증상이 있다면 반드시 의료 전문가와 상담하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_dry_jan_urge_2027_v1";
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
      window.gtag('event', "dry_jan_urge_2027_complete", {
        tool_slug: "dry-january-urge-surf-companion",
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
      var shareUrl = "https://dopabrain.com/portal/tools/dry-january-urge-surf-companion.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dry-january-urge-surf-companion",
        filename: "dopabrain-dry-january-urge-surf-companion-card.png",
        badge: "2027 JANUARY RESET • DRY JANUARY & 10-MIN URGE SURFER",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#14b8a6",
        accent2: "#6366f1"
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