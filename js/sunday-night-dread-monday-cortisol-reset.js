/* Sunday Scaries & Monday Morning Cortisol 5-Min Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sunday Scaries & Monday Morning Cortisol 5-Min Reset | DopaBrain",
    "metaDesc": "Chest tightening at 4 PM Sunday as weekend freedom fades and Monday meetings loom? Offload anticipatory anxiety into 1 tiny Monday opener and reclaim your Sunday night locally.",
    "kicker": "WEEKLY ANTICIPATORY ANXIETY • SUNDAY SCARIES 5-MIN RESET",
    "heroTitle": "Sunday Scaries & Monday Morning Cortisol 5-Min Reset",
    "heroLead": "Chest tightening at 4 PM Sunday as weekend freedom fades and Monday meetings loom? Offload anticipatory anxiety into 1 tiny Monday opener and reclaim your Sunday night locally.",
    "chip1": "5 Sunday Triggers",
    "chip2": "1-Task Monday Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SUNDAY ANTICIPATORY-ANXIETY SIGNALS (1 = PEACEFUL, 5 = DREADING MONDAY)",
    "step1Title": "How intensely is Monday morning ruining the actual Sunday evening you still have?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE tiny 10-minute starter task I will do first at 9 AM Monday (100% local):",
    "ctaBtn": "Reset My Sunday Scaries in 5 Min",
    "resultBadge": "STEP 2 • YOUR SUNDAY NIGHT CALM & MONDAY OPENER",
    "noteTitle": "My 9 AM Monday 10-Min Opener",
    "meterLabel": "Sunday Peace & Clarity",
    "scriptTitle": "Anti-Dread Reframe (Separate Today’s Rest From Tomorrow’s Tasks)",
    "stepsTitle": "3 Evidence-Based Moves to Dissolve Sunday Scaries",
    "stickyTitle": "See which life axis is fueling your weekly Sunday dread",
    "stickySub": "Free 2-min 5-axis Stress Check",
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
    "title": "일요일 밤 월요병(Sunday Scaries) & 코르티솔 5분 리셋 | DopaBrain",
    "metaDesc": "일요일 오후부터 치밀어 오르는 월요병 예기불안을 첫 10분 앵커와 5분 루틴으로 부드럽게 녹입니다.",
    "kicker": "주간 예기불안 심리 · 일요일 밤 월요병(Sunday Scaries) & 월요일 코르티솔 5분 리셋",
    "heroTitle": "일요일 밤 월요병(Sunday Scaries) & 코르티솔 5분 리셋",
    "heroLead": "일요일 오후부터 치밀어 오르는 월요병 예기불안을 첫 10분 앵커와 5분 루틴으로 부드럽게 녹입니다.",
    "chip1": "5가지 월요병 신호",
    "chip2": "월요일 첫 10분 앵커",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일요일 오후·밤의 월요병 예기불안 점검 (1 = 평온, 5 = 숨막힘)",
    "step1Title": "아직 오지도 않은 월요일 아침이 지금 남아 있는 소중한 일요일 저녁을 얼마나 망치고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 월요일 오전 9시 출근해서 딱 10분만 먼저 할 아주 작은 첫 행동 1가지 (100% 로컬):",
    "ctaBtn": "월요병 5분 리셋 프로토콜 보기",
    "resultBadge": "2단계 • 일요일 밤 회복 & 월요일 부드러운 시동 플랜",
    "noteTitle": "월요일 오전 9시 첫 10분 행동",
    "meterLabel": "일요일 저녁 평온 지수",
    "scriptTitle": "일요일 저녁을 되찾는 1문장 리프레임",
    "stepsTitle": "일요일 밤 예기불안을 녹이는 3단계 심리 루틴",
    "stickyTitle": "매주 일요일 밤 월요병 불안을 키우는 핵심 원인을 확인해 볼까요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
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
    "title": "周日晚间“周一恐惧症”与皮质醇 5 分钟重置 | DopaBrain",
    "heroTitle": "周日晚间“周一恐惧症”与皮质醇 5 分钟重置",
    "heroLead": "周日下午就开始焦虑周一工作？用“周一首个10分钟任务”关闭未完成焦虑，找回周日平静。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "サザエさん症候群（日曜夜の憂鬱）＆月曜コルチゾール5分リセット | DopaBrain",
    "heroTitle": "サザエさん症候群（日曜夜の憂鬱）＆月曜コルチゾール5分リセット",
    "heroLead": "日曜夕方からの予期不安を「月曜朝の最初の10分タスク」で鎮め、日曜夜の休息を取り戻します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Reset de 5 Min para la Ansiedad del Domingo (Sunday Scaries) | DopaBrain",
    "heroTitle": "Reset de 5 Min para la Ansiedad del Domingo (Sunday Scaries)",
    "heroLead": "Disuelve el agobio anticipatorio del lunes con una micro-tarea de 10 minutos localmente.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Reset de 5 Min para a Ansiedade de Domingo à Noite | DopaBrain",
    "heroTitle": "Reset de 5 Min para a Ansiedade de Domingo à Noite",
    "heroLead": "Desarme o aperto no peito pré-segunda com uma tarefa de abertura de 10 minutos localmente.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "5-Min-Reset gegen Sunday Scaries & Montags-Cortisol | DopaBrain",
    "heroTitle": "5-Min-Reset gegen Sunday Scaries & Montags-Cortisol",
    "heroLead": "Löse sonntägliche Vorab-Anspannung mit einer kleinen 10-Minuten-Montagsaufgabe lokal.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Reset 5 Min Anti-Blues du Dimanche Soir (Sunday Scaries) | DopaBrain",
    "heroTitle": "Reset 5 Min Anti-Blues du Dimanche Soir (Sunday Scaries)",
    "heroLead": "Apaisez l’angoisse du lundi avec une micro-tâche d’ouverture de 10 minutes en local.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "5-минутный сброс воскресной тревоги перед понедельником | DopaBrain",
    "heroTitle": "5-минутный сброс воскресной тревоги перед понедельником",
    "heroLead": "Снимите предвкушающий стресс воскресного вечера с помощью одной 10-минутной задачи локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "संडे स्केरीज़ और मंडे कॉर्टिसोल 5-मिनट रीसेट | DopaBrain",
    "heroTitle": "संडे स्केरीज़ और मंडे कॉर्टिसोल 5-मिनट रीसेट",
    "heroLead": "रविवार शाम की घबराहट को सोमवार के पहले 10-मिनट कार्य के साथ लोकल शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset 5 Menit Sunday Scaries & Cemas Hari Senin | DopaBrain",
    "heroTitle": "Reset 5 Menit Sunday Scaries & Cemas Hari Senin",
    "heroLead": "Redakan cemas Minggu malam dengan satu tugas pembuka 10 menit secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Pazar Sendromu & Pazartesi Kortizolü 5 Dk Reset | DopaBrain",
    "heroTitle": "Pazar Sendromu & Pazartesi Kortizolü 5 Dk Reset",
    "heroLead": "Pazar akşamı kaygısını tek bir 10 dakikalık Pazartesi açılış göreviyle yerel olarak azaltın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "4pm_drop",
    "en": "4 PM Mood Drop — Feeling a sudden heaviness as daylight fades on Sunday afternoon",
    "ko": "오후 4시 기분 급락 — 일요일 해가 기울기 시작하면 갑자기 명치가 답답해짐"
  },
  {
    "id": "inbox_fear",
    "en": "Unopened-Inbox Dread — Worrying about vague Monday tasks without having them written down",
    "ko": "미확인 업무 불안 — 구체적으로 적지 않은 월요일 할 일들이 머릿속에서 거대하게 부풀어 오름"
  },
  {
    "id": "weekend_guilt",
    "en": "\"Wasted Weekend\" Guilt — Feeling stressed that you didn’t rest or accomplish \"enough\"",
    "ko": "주말 허무감 — \"주말에 제대로 쉬지도, 생산적으로 보내지도 못했다\"는 자책감"
  },
  {
    "id": "sunday_insomnia",
    "en": "Sunday Night Insomnia — Tossing and turning specifically on Sunday night before the alarm",
    "ko": "일요일 불면 — 평일엔 잘 자다가 유독 일요일 밤에만 잠이 안 오고 새벽에 깸"
  },
  {
    "id": "monday_cliff",
    "en": "Zero Monday Pleasure — Treating Monday as pure punishment with nothing small to look forward to",
    "ko": "월요일 즐거움 0% — 월요일에 기대할 작은 보상 하나 없이 순수한 고행으로만 느껴짐"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Sunday Scaries — Park Monday on 1 Sticky Note & Claim a Warm Sunday Treat",
    "koT": "강한 월요병 예기불안 — 월요일 할 일 1줄만 종이에 덜어 내고 오늘 저녁 작은 즐거움을 여세요",
    "enD": "Anticipatory anxiety spikes because your brain tries to solve an undefined Monday inside a dark bedroom. Writing down just the FIRST 10-minute task closes the Zeigarnik open loop so you can actually rest.",
    "koD": "예기불안은 정체불명의 월요일 전체를 머릿속에서 한꺼번에 해결하려 할 때 폭주합니다. 월요일 아침 첫 10분 행동 1줄만 종이에 적어 두면 뇌의 미완료 루프(자이가르닉 효과)가 닫히며 긴장이 급격히 내려갑니다.",
    "enS": "\"Monday is handled by tomorrow’s rested me starting with one 10-minute task. Tonight still belongs 100% to Sunday.\"",
    "koS": "\"월요일은 내일 잘 쉰 내가 첫 10분 행동 하나로 풀면 된다. 지금 이 저녁은 100% 나의 일요일이다.\"",
    "enL": [
      "Write ONLY your first 10-minute Monday opener on paper—then forbid yourself from checking work email.",
      "Schedule one tiny Monday pleasure (favorite iced latte, warm lunch, or favorite playlist).",
      "Take a warm shower and dim lights 45 minutes early to offset Sunday insomnia."
    ],
    "koL": [
      "종이에 월요일 오전 첫 10분 행동 1줄만 적어 두고 업무 메일 확인을 금지하세요.",
      "월요일에 즐길 작은 보상 1개(좋아하는 커피·점심·플레이리스트)를 미리 예약하세요.",
      "일요일 불면을 막기 위해 따뜻한 샤워 후 평소보다 45분 일찍 조명을 낮추세요."
    ]
  },
  "mid": {
    "enT": "Moderate Sunday Tension — Smooth the Transition With a 15-Min Reset",
    "koT": "중간 월요병 긴장 — 15분 사전 준비로 월요일 진입 마찰을 낮추세요",
    "enD": "A tiny bit of Sunday evening friction is normal. Laying out clothes/keys and one calm ritual removes Monday morning chaos.",
    "koD": "일요일 저녁의 약간의 긴장은 자연스럽습니다. 15분만 미리 준비해 두면 월요일 아침의 급한 코르티솔 급등을 막을 수 있습니다.",
    "enS": "\"A calm 15-minute prep gives me a peaceful evening AND a smooth Monday morning.\"",
    "koS": "\"15분의 가벼운 준비가 편안한 일요일 밤과 부드러운 월요일 아침을 동시에 선물한다.\"",
    "enL": [
      "Prep tomorrow’s outfit, bag, or coffee setup in 5 minutes.",
      "Enjoy a genuinely cozy Sunday night ritual (film, tea, stretch).",
      "Keep Monday’s first hour meeting-light whenever possible."
    ],
    "koL": [
      "내일 입을 옷·가방·커피 준비만 5분 만에 끝내 두세요.",
      "차 한 잔·좋아하는 영화 등 일요일 밤만의 포근한 루틴을 즐기세요.",
      "가능하다면 월요일 첫 1시간은 가벼운 워밍업으로 시작하세요."
    ]
  },
  "high": {
    "enT": "Peaceful Sunday Energy — Rested & Ready at Your Own Pace",
    "koT": "평온한 일요일 에너지 — 여유롭게 한 주를 맞이할 준비 완료",
    "enD": "You have separated weekend recovery from weekday pressure cleanly. Carry that steady rhythm into Monday.",
    "koD": "주말의 회복과 평일의 압박을 건강하게 분리해 두었습니다. 이 차분한 리듬 그대로 월요일을 맞이하세요.",
    "enS": "\"I enter the week rested, clear, and one calm step at a time.\"",
    "koS": "\"충분히 쉰 맑은 마음으로 한 걸음씩 차분하게 한 주를 연다.\"",
    "enL": [
      "Savor the rest of your Sunday evening guilt-free.",
      "Start Monday with water, sunlight, and your single opener task.",
      "Protect one small evening pocket mid-week too."
    ],
    "koL": [
      "남은 일요일 저녁을 죄책감 없이 온전히 만끽하세요.",
      "월요일 아침 물 한 잔·햇빛·첫 10분 과제로 부드럽게 시작하세요.",
      "수요일 저녁에도 작은 나만의 휴식 시간을 미리 확보해 두세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_sunday_scaries_v1";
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
      window.gtag('event', "sunday_scaries_complete", { tool_slug: "sunday-night-dread-monday-cortisol-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-night-dread-monday-cortisol-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-night-dread-monday-cortisol-reset", filename: "dopabrain-sunday-night-dread-monday-cortisol-reset-card.png",
        badge: "WEEKLY ANTICIPATORY ANXIETY • SUNDAY SCARIES 5-MIN RESET", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#38bdf8", accent2: "#818cf8"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();