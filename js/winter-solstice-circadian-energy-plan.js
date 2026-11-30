/* Dark Winter Mornings & January Blue Monday Energy Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dark Winter Mornings & January Blue Monday Energy Plan | DopaBrain",
    "metaDesc": "Waking up sluggish in pitch-dark December mornings or dreading January’s Blue Monday slump? Audit 5 circadian winter drains and build a morning light + energy protocol locally.",
    "kicker": "2026–2027 WINTER WELLNESS • CIRCADIAN LIGHT & BLUE MONDAY ENERGY",
    "heroTitle": "Dark Winter Mornings & January Blue Monday Energy Plan",
    "heroLead": "Waking up sluggish in pitch-dark December mornings or dreading January’s Blue Monday slump? Audit 5 circadian winter drains and build a morning light + energy protocol locally.",
    "chip1": "5 Winter Drains",
    "chip2": "Morning Light Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WINTER CIRCADIAN & MOOD SIGNALS (1 = STEADY, 5 = SLUGGISH)",
    "step1Title": "How are short dark winter days affecting your sleep and mood right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 10-minute morning daylight or movement anchor this week (100% local):",
    "ctaBtn": "Build My Winter Circadian Plan",
    "resultBadge": "STEP 2 • YOUR DECEMBER–JANUARY LIGHT & ENERGY PROTOCOL",
    "noteTitle": "My Morning Light Anchor",
    "meterLabel": "Winter Circadian Alignment",
    "scriptTitle": "Gentle Winter Reframe (Biology, Not Laziness)",
    "stepsTitle": "3 Evidence-Backed Moves to Beat Dark-Season Sluggishness",
    "stickyTitle": "Pair your winter evening wind-down with cozy ambient soundscapes",
    "stickySub": "Open free White Noise & Brown Noise",
    "stickyBtn": "White Noise →",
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
    "title": "어두운 겨울 아침 & 1월 블루 먼데이 생체리듬 에너지 플랜 | DopaBrain",
    "metaDesc": "짧은 일조량과 겨울 아침 무기력·1월 침체를 아침 빛 앵커와 일주기 루틴으로 회복합니다.",
    "kicker": "2026–2027 겨울 웰빙 · 어두운 겨울 아침 & 1월 블루 먼데이 에너지 플랜",
    "heroTitle": "어두운 겨울 아침 & 1월 블루 먼데이 생체리듬 에너지 플랜",
    "heroLead": "짧은 일조량과 겨울 아침 무기력·1월 침체를 아침 빛 앵커와 일주기 루틴으로 회복합니다.",
    "chip1": "5가지 겨울 저하 요인",
    "chip2": "아침 빛 앵커 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 겨울 일조량·아침 무기력 신호 점검 (1 = 양호, 5 = 매우 처짐)",
    "step1Title": "짧아진 겨울 해와 추위가 지금 수면과 활력에 어떤 영향을 주고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 매일 지킬 아침 10분 햇빛·움직임 앵커 (100% 로컬):",
    "ctaBtn": "내 겨울 일주기 에너지 플랜 보기",
    "resultBadge": "2단계 • 12~1월 겨울 아침 활력 & 블루 먼데이 방어 프로토콜",
    "noteTitle": "내 아침 빛·움직임 앵커",
    "meterLabel": "겨울 생체리듬 정렬 지수",
    "scriptTitle": "겨울 무기력을 자책하지 않는 생체리듬 리프레임 1문장",
    "stepsTitle": "어두운 겨울과 1월 침체를 이기는 3가지 과학적 루틴",
    "stickyTitle": "긴 겨울밤 수면 루틴에 따뜻한 백색소음·빗소리를 더해 볼까요?",
    "stickySub": "무료 백색소음 사운드스케이프 열기",
    "stickyBtn": "백색소음 →",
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
    "title": "冬日暗晨与一月蓝色星期一节律能量计划 | DopaBrain",
    "heroTitle": "冬日暗晨与一月蓝色星期一节律能量计划",
    "heroLead": "应对12月至1月日照不足与起床困难，本地定制晨光锚点与昼夜节律恢复方案。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "暗い冬の朝＆1月ブルーマンデー体内時計エネルギー計画 | DopaBrain",
    "heroTitle": "暗い冬の朝＆1月ブルーマンデー体内時計エネルギー計画",
    "heroLead": "日照不足による朝の重だるさと1月の気力低下を、朝の光アンカーで整えます。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Plan de Energía Invernal y Blue Monday 2027 | DopaBrain",
    "heroTitle": "Plan de Energía Invernal y Blue Monday 2027",
    "heroLead": "Combate las mañanas oscuras de invierno y el bajón de enero con anclajes de luz circadiana.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Plano de Energia de Inverno e Blue Monday 2027 | DopaBrain",
    "heroTitle": "Plano de Energia de Inverno e Blue Monday 2027",
    "heroLead": "Supere manhãs escuras e a queda de humor de janeiro com âncoras de luz circadiana locais.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Dunkle Wintermorgen & Blue-Monday-Energieplan 2027 | DopaBrain",
    "heroTitle": "Dunkle Wintermorgen & Blue-Monday-Energieplan 2027",
    "heroLead": "Begegne Wintermüdigkeit und Januar-Tief lokal mit Morgenlicht-Ankern und Schlafrhythmus.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Matins Sombres d’Hiver & Plan Énergie Blue Monday 2027 | DopaBrain",
    "heroTitle": "Matins Sombres d’Hiver & Plan Énergie Blue Monday 2027",
    "heroLead": "Contrez la fatigue hivernale et la baisse de janvier grâce aux ancrages lumineux circadiens.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Энергия тёмных зимних утр и план против Blue Monday 2027 | DopaBrain",
    "heroTitle": "Энергия тёмных зимних утр и план против Blue Monday 2027",
    "heroLead": "Справьтесь с зимней сонливостью декабря–января с помощью утреннего света и циркадных якорей.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सर्दियों की सुबह और ब्लू मंडे 2027 एनर्जी प्लान | DopaBrain",
    "heroTitle": "सर्दियों की सुबह और ब्लू मंडे 2027 एनर्जी प्लान",
    "heroLead": "कम धूप और जनवरी की सुस्ती को मॉर्निंग लाइट और सर्कैडियन रूटीन से दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Energi Musim Dingin & Blue Monday 2027 | DopaBrain",
    "heroTitle": "Rencana Energi Musim Dingin & Blue Monday 2027",
    "heroLead": "Atasi lesu pagi gelap & penurunan mood Januari dengan jangkar cahaya sirkadian lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Karanlık Kış Sabahları ve Blue Monday 2027 Enerji Planı | DopaBrain",
    "heroTitle": "Karanlık Kış Sabahları ve Blue Monday 2027 Enerji Planı",
    "heroLead": "Kış yorgunluğu ve Ocak düşüşünü sabah ışığı ve sirkadiyen rutinle dengeleyin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "dark_wake_inertia",
    "en": "Pitch-Dark Wake Inertia — Hitting snooze 3+ times because your brain still thinks it is night",
    "ko": "어두운 기상 관성 — 아침이 깜깜해 뇌가 밤으로 착각하고 스누즈를 반복함"
  },
  {
    "id": "indoor_all_day",
    "en": "Zero Outdoor Daylight — Going to work/school and returning without real sky exposure",
    "ko": "낮 햇빛 결핍 — 실내에만 머물러 자연광을 거의 쬐지 못한 채 해가 짐"
  },
  {
    "id": "4pm_sunset_dip",
    "en": "4 PM Sunset Crash — Energy and mood plummeting as soon as dusk hits early",
    "ko": "오후 4시 일몰 급락 — 해가 일찍 지면서 저녁 기분과 집중력이 급격히 가라앉음"
  },
  {
    "id": "carb_caffeine_loop",
    "en": "Late Caffeine & Heavy Cravings — Reaching for 4 PM coffee to push through winter fog",
    "ko": "늦은 카페인 의존 — 겨울 오후 졸음을 버티려 4시 이후 커피를 마셔 밤잠을 해침"
  },
  {
    "id": "hibernation_isolation",
    "en": "Winter Isolation Drift — Canceling walks and cozy low-key plans because of cold weather",
    "ko": "겨울 고립 습관 — 추워서 외출과 가벼운 산책까지 모두 멈춰 기분이 더 가라앉음"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Winter Circadian Drift — Anchor Bright Morning Light Within 30 Min of Waking",
    "koT": "겨울 생체리듬 지연 큼 — 기상 30분 내 밝은 빛 노출과 정오 산책을 고정하세요",
    "enD": "Dark mornings delay melatonin shutoff, creating heavy grogginess and low mood. Bright indoor/outdoor light within 30 minutes of waking is the fastest biological reset.",
    "koD": "어두운 아침은 멜라토닌 분비를 늦춰 깊은 무기력을 만듭니다. 기상 후 30분 내 밝은 빛 노출과 점심 10분 외출이 가장 빠른 생물학적 리셋입니다.",
    "enS": "\"My sluggishness in December and January is a predictable circadian light response, not a lack of drive. I will give my eyes bright morning light first.\"",
    "koS": "\"12~1월의 무기력은 의지 부족이 아니라 일조량 감소에 대한 자연스러운 생체 반응이다. 아침 첫 30분에 밝은 빛부터 뇌에 신호로 주자.\"",
    "enL": [
      "Turn on bright overhead light (or a 10,000-lux lamp) immediately upon waking while it is dark outside.",
      "Step outside for 10 minutes at midday even on cloudy days (outdoor sky is 10x brighter than indoor bulbs).",
      "Keep a fixed wake time within 45 minutes on weekends to avoid Monday winter jetlag."
    ],
    "koL": [
      "어두운 아침엔 눈 뜨자마자 실내 조명을 밝게 켜(또는 라이트 테라피 활용) 뇌에 아침 신호를 주세요.",
      "흐린 날이라도 점심에 10분 바깥 하늘빛을 쬐세요(실내 조명보다 10배 이상 밝습니다).",
      "주말 기상 시간 차이를 45분 이내로 유지해 1월 월요일 시차 피로를 막으세요."
    ]
  },
  "mid": {
    "enT": "Mild Seasonal Dip — Lock Midday Daylight & Cozy 5 PM Lighting Transition",
    "koT": "가벼운 겨울 처짐 — 점심 10분 야외 빛과 오후 5시 아늑한 전환을 고정하세요",
    "enD": "A short midday sky break plus warm cozy evening light keeps winter evenings comforting rather than gloomy.",
    "koD": "낮 10분 자연광과 저녁의 따뜻한 간접 조명 전환만으로도 겨울 저녁이 우울함 대신 포근함으로 바뀝니다.",
    "enS": "\"Bright mornings for energy, warm cozy lamps at dusk for calm.\"",
    "koS": "\"아침엔 밝은 빛으로 깨우고, 해 질 녘엔 따뜻한 조명으로 포근히 전환한다.\"",
    "enL": [
      "Take one phone call or coffee break near a sunlit window or outdoors.",
      "Cut caffeine 8–10 hours before bed to protect deep winter sleep.",
      "Add one \"hygge\" evening cue (warm tea, lamp, calm audio) at 5 PM."
    ],
    "koL": [
      "하루 한 번 창가나 야외에서 10분간 자연광을 받으며 휴식하세요.",
      "취침 8~10시간 전 카페인 컷오프를 지켜 겨울 수면의 질을 높이세요.",
      "오후 5시에 따뜻한 차·스탠드 조명 같은 포근한 전환 의식을 두세요."
    ]
  },
  "high": {
    "enT": "Steady Winter Rhythm — Strong Daylight & Sleep Anchors",
    "koT": "안정적인 겨울 생체리듬 — 빛과 수면 앵커가 잘 잡혀 있습니다",
    "enD": "Your winter habits keep mood and energy remarkably resilient through dark months.",
    "koD": "일조량이 적은 계절에도 빛과 수면 루틴으로 활력을 건강하게 지키고 있습니다.",
    "enS": "\"Winter asks for steadier light and gentler pacing—and I am honoring both.\"",
    "koS": "\"겨울은 더 꾸준한 아침 빛과 부드러운 호흡을 요구한다.\"",
    "enL": [
      "Keep your midday walk streak alive through January.",
      "Pair weekend mornings with warm light and movement.",
      "Notice if energy drops for 2+ weeks and check in with a healthcare pro if needed."
    ],
    "koL": [
      "1월에도 점심 10분 야외 걷기 루틴을 꾸준히 이어가세요.",
      "주말 아침에도 밝은 빛과 가벼운 스트레칭으로 시작하세요.",
      "무기력이 2주 이상 지속된다면 전문가 상담도 편안히 고려하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_winter_energy_2027_v1";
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
      window.gtag('event', "winter_energy_2027_complete", {
        tool_slug: "winter-solstice-circadian-energy-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/winter-solstice-circadian-energy-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "winter-solstice-circadian-energy-plan",
        filename: "dopabrain-winter-solstice-circadian-energy-plan-card.png",
        badge: "2026–2027 WINTER WELLNESS • CIRCADIAN LIGHT & BLUE MONDAY ENERGY",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#f59e0b",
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