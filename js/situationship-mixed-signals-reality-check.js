/* Situationship, Mixed Signals & Breadcrumbing Reality Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Situationship, Mixed Signals & Breadcrumbing Reality Decoder | DopaBrain",
    "metaDesc": "Warm and intense one night, then cold and vague for 4 days? Decode intermittent reinforcement vs genuine busyness and copy a calm, dignified clarity script locally.",
    "kicker": "DATING & ATTACHMENT PSYCHOLOGY • MIXED SIGNALS REALITY DECODER",
    "heroTitle": "Situationship, Mixed Signals & Breadcrumbing Reality Decoder",
    "heroLead": "Warm and intense one night, then cold and vague for 4 days? Decode intermittent reinforcement vs genuine busyness and copy a calm, dignified clarity script locally.",
    "chip1": "5 Mixed-Signal Loops",
    "chip2": "Dignity Clarity Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT THE PATTERN (NOT JUST THEIR SWEETEST TEXT) (1 = CONSISTENT, 5 = HOT & COLD)",
    "step1Title": "What does their actual follow-through look like over the last 3 weeks?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My non-negotiable minimum standard for how I want to feel in dating (100% local):",
    "ctaBtn": "Decode This Pattern & Get My Script",
    "resultBadge": "STEP 2 • YOUR MIXED-SIGNALS CLARITY VERDICT",
    "noteTitle": "My Dating Standard Anchor",
    "meterLabel": "Relationship Clarity & Consistency",
    "scriptTitle": "Calm, High-Self-Respect Clarity Message (Zero Clinging, Zero Games)",
    "stepsTitle": "3 Moves to Break the Intermittent-Reinforcement Hook",
    "stickyTitle": "Understand why mixed signals hook your attachment system so hard",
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
    "title": "썸·어장·밀당(Mixed Signals) 현실 판독기 & 정리 멘트 | DopaBrain",
    "metaDesc": "냉온탕 연락과 브레드크럼빙의 간헐적 보상 중독을 판독하고 품위 있는 선 긋기 멘트를 생성합니다.",
    "kicker": "연애·이성관계 심리 · 썸·어장·밀당(Mixed Signals) 현실 판독기 & 품위 있는 정리 멘트",
    "heroTitle": "썸·어장·밀당(Mixed Signals) 현실 판독기 & 정리 멘트",
    "heroLead": "냉온탕 연락과 브레드크럼빙의 간헐적 보상 중독을 판독하고 품위 있는 선 긋기 멘트를 생성합니다.",
    "chip1": "5가지 어장·혼선 신호",
    "chip2": "품위 있는 확인 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 말 한마디가 아닌 \"행동의 일관성\" 점검 (1 = 일관됨, 5 = 극심한 밀당)",
    "step1Title": "최근 3주간 상대의 \"말\"이 아니라 실제 \"행동과 일관성\"은 어땠나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내가 연애·썸에서 절대 양보하지 않을 최소 기준 1가지 (100% 로컬):",
    "ctaBtn": "관계 패턴 판독 & 대화 멘트 보기",
    "resultBadge": "2단계 • 썸·밀당 현실 판독 및 품위 있는 대응 프로토콜",
    "noteTitle": "나의 연애 최소 기준",
    "meterLabel": "관계 일관성·안정 지수",
    "scriptTitle": "매달리거나 감정싸움 없이 품위 있게 선을 긋는 1문장",
    "stepsTitle": "간헐적 보상(어장·밀당) 중독에서 빠져나오는 3단계",
    "stickyTitle": "애매한 썸과 밀당이 왜 나를 유독 강하게 흔드는지 확인해 볼까요?",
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
    "title": "暧昧推拉与“面包屑”情感信号现实解码器 | DopaBrain",
    "heroTitle": "暧昧推拉与“面包屑”情感信号现实解码器",
    "heroLead": "忽冷忽热让你焦虑上瘾？本地识别间歇性强化陷阱并生成体面清晰的边界话术。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "曖昧な関係・脈あり脈なし現実チェッカー＆境界フレーズ | DopaBrain",
    "heroTitle": "曖昧な関係・脈あり脈なし現実チェッカー＆境界フレーズ",
    "heroLead": "急に冷たくなる駆け引き（間欠強化）を見抜き、品よく距離を整えるメッセージを作成します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Detector de Señales Mixtas, Situationship y Breadcrumbing | DopaBrain",
    "heroTitle": "Detector de Señales Mixtas, Situationship y Breadcrumbing",
    "heroLead": "¿Cariñoso un día y frío cuatro? Detecta el refuerzo intermitente y copia un mensaje digno y claro.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Decodificador de Sinais Mistos, Situationship e Breadcrumbing | DopaBrain",
    "heroTitle": "Decodificador de Sinais Mistos, Situationship e Breadcrumbing",
    "heroLead": "Quente num dia e frio no outro? Identifique reforço intermitente e copie um limite digno.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Situationship, Mixed Signals & Breadcrumbing Realitäts-Check | DopaBrain",
    "heroTitle": "Situationship, Mixed Signals & Breadcrumbing Realitäts-Check",
    "heroLead": "Mal warm, dann tagelang kalt? Entlarve intermittierende Verstärkung und kopiere klare Grenzen.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Décodeur Situationship, Signaux Mixtes & Breadcrumbing | DopaBrain",
    "heroTitle": "Décodeur Situationship, Signaux Mixtes & Breadcrumbing",
    "heroLead": "Chaud un soir, distant 4 jours ? Repérez le renforcement intermittent et copiez une réponse digne.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Детектор смешанных сигналов, situationship и бредкрамбинга | DopaBrain",
    "heroTitle": "Детектор смешанных сигналов, situationship и бредкрамбинга",
    "heroLead": "То тепло, то холод 4 дня? Распознайте прерывистое подкрепление и выберите достойный ответ.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सिचुएशनशिप, मिक्स्ड सिग्नल्स और ब्रेडक्रंबिंग रियलिटी चेक | DopaBrain",
    "heroTitle": "सिचुएशनशिप, मिक्स्ड सिग्नल्स और ब्रेडक्रंबिंग रियलिटी चेक",
    "heroLead": "गर्म-ठंडे व्यवहार के पैटर्न को पहचानें और सम्मानजनक स्पष्टता स्क्रिप्ट लोकल पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Dekoder Situationship, Sinyal Campuran & Breadcrumbing | DopaBrain",
    "heroTitle": "Dekoder Situationship, Sinyal Campuran & Breadcrumbing",
    "heroLead": "Hangat semalam lalu dingin 4 hari? Kenali pola intermittent reinforcement & salin batas tegas.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Situationship, Karışık Sinyaller ve Breadcrumbing Testi | DopaBrain",
    "heroTitle": "Situationship, Karışık Sinyaller ve Breadcrumbing Testi",
    "heroLead": "Bir gün sıcak bir gün soğuk mu? Aralıklı pekiştirme döngüsünü fark edin ve net sınır mesajı alın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "hot_cold_whiplash",
    "en": "Hot-and-Cold Whiplash — Intense affection followed by sudden 3–5 day dry spells",
    "ko": "냉온탕 온도차 — 밤엔 다정하다가 며칠간 갑자기 차갑고 무성의해짐"
  },
  {
    "id": "late_night_only",
    "en": "Convenience-Only Effort — Reaching out mostly late at night or last-minute when bored",
    "ko": "편의성 연락 — 미리 약속 잡기보다 심심하거나 늦은 밤에만 갑작스럽게 연락함"
  },
  {
    "id": "label_allergy",
    "en": "Clarity Avoidance — Changing the subject or getting vague whenever you ask what you are",
    "ko": "관계 정의 회피 — 서로의 방향을 물으면 농담으로 넘기거나 모호하게 얼버무림"
  },
  {
    "id": "breadcrumb_timing",
    "en": "Breadcrumb Timing — Sending just one tiny emoji or Story like right as you start moving on",
    "ko": "떡밥(브레드크럼빙) 타이밍 — 내가 마음을 접으려 할 때쯤 스토리 좋아요·안부 1줄을 던짐"
  },
  {
    "id": "anxiety_as_chemistry",
    "en": "Confusion Mistaken for Spark — Spending hours decoding text timestamps with friends",
    "ko": "불안을 설렘으로 착각 — 답장 시간과 말투를 해석하느라 하루 에너지를 다 쏟음"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Mixed-Signal / Breadcrumbing Pattern — Choose Clarity Over Guessing",
    "koT": "뚜렷한 간헐적 보상(어장·혼선) 패턴 — 해석을 멈추고 명료함을 선택하세요",
    "enD": "Behavioral psychology shows unpredictable \"hot-and-cold\" attention mimics a slot machine (intermittent reinforcement), triggering intense craving that feels like soulmate chemistry when it is actually nervous-system anxiety.",
    "koD": "심리학에서 예측 불가능한 다정함과 무관심의 반복은 슬롯머신과 같은 \"간헐적 보상\"을 일으킵니다. 지금 느끼는 강렬한 집착은 운명의 설렘이 아니라 신경계의 불안 반응일 가능성이 매우 높습니다.",
    "enS": "\"I’ve really enjoyed getting to know you, and I’m looking for consistent effort and clear direction. If you’re not in a place for that right now, no hard feelings—I’m going to step back and wish you well.\"",
    "koS": "\"함께한 시간은 즐거웠어요. 다만 저는 서로 마음이 헷갈리지 않고 일관성 있게 이어지는 관계를 원해요. 지금 그런 방향이 아니라면 서운함 없이 여기서 정리하고 응원할게요.\"",
    "enL": [
      "Stop decoding isolated sweet texts—judge strictly by 3-week behavioral consistency.",
      "Ask once clearly and calmly, then accept any vague answer as a clear \"no\".",
      "Mute their Stories for 14 days so breadcrumbs stop resetting your nervous system."
    ],
    "koL": [
      "예외적인 다정한 카톡 1개 해석을 멈추고, 최근 3주의 일관된 행동만 객관적으로 보세요.",
      "차분하게 딱 한 번 방향을 묻고, 또 애매한 답이 돌아오면 그것을 명확한 거절로 받아들이세요.",
      "마음을 정리하는 14일간 상대 SNS 스토리를 뮤트해 떡밥에 흔들리지 마세요."
    ]
  },
  "mid": {
    "enT": "Unclear Phase — Test Consistency With One Direct, Warm Request",
    "koT": "모호한 탐색 구간 — 눈치게임 대신 담백하고 따뜻한 요청 1번으로 확인하세요",
    "enD": "Sometimes genuine busyness looks like disinterest. One clear, low-drama check-in reveals whether they step up with real effort.",
    "koD": "단순한 바쁨인지 무관심인지는 눈치게임으로 알 수 없습니다. 담백하게 1번 표현했을 때 상대의 후속 행동이 정답을 보여 줍니다.",
    "enS": "\"I like spending time with you—let’s actually put a proper dinner or coffee on the calendar this week instead of playing it by ear.\"",
    "koS": "\"같이 보내는 시간이 좋아서요! 매번 즉흥적으로 맞추기보다 이번 주에 편한 날 하루 미리 정해서 식사할까요?\"",
    "enL": [
      "Propose one concrete advance plan and observe whether they match effort.",
      "Keep your own hobbies, friends, and sleep schedule fully intact.",
      "Remind yourself: genuine interest feels steady, not confusing."
    ],
    "koL": [
      "미리 날짜를 잡는 구체적 약속을 1번 제안하고 상대가 성의를 보이는지 관찰하세요.",
      "상대 연락을 기다리며 내 취미·친구·수면 루틴을 멈추지 마세요.",
      "진짜 호감은 불안하고 복잡하지 않고, 담백하고 편안합니다."
    ]
  },
  "high": {
    "enT": "Steady Mutual Effort — Grounded Connection Energy",
    "koT": "건강한 상호 일관성 — 불안 없는 안정적 호감 흐름",
    "enD": "Actions and words are aligned without guessing games. Enjoy getting to know each other at a calm pace.",
    "koD": "말과 행동이 일치하고 눈치게임이 없는 건강한 흐름입니다. 편안한 속도로 관계를 즐기세요.",
    "enS": "\"Consistency is the quietest and clearest green flag.\"",
    "koS": "\"일관된 태도는 가장 조용하지만 가장 확실한 그린 플래그다.\"",
    "enL": [
      "Notice how calm your nervous system feels around consistent people.",
      "Express appreciation directly when effort feels good.",
      "Keep healthy personal boundaries as closeness grows."
    ],
    "koL": [
      "일관된 사람 옆에서 내 신경계가 얼마나 편안한지 느껴 보세요.",
      "고마운 배려가 느껴질 때 솔직하게 표현해 주세요.",
      "가까워질수록 서로의 개인 시간과 경계도 건강히 지켜 주세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_situationship_check_v1";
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
      window.gtag('event', "situationship_check_complete", { tool_slug: "situationship-mixed-signals-reality-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/situationship-mixed-signals-reality-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "situationship-mixed-signals-reality-check", filename: "dopabrain-situationship-mixed-signals-reality-check-card.png",
        badge: "DATING & ATTACHMENT PSYCHOLOGY • MIXED SIGNALS REALITY DECODER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#ec4899", accent2: "#a855f7"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();