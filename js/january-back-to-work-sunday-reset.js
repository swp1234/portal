/* First Monday of 2027 Back-to-Work Calm Re-Entry Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "First Monday of 2027 Back-to-Work Calm Re-Entry Plan | DopaBrain",
    "metaDesc": "Dreading the first January workday, 300 unread emails, and post-holiday shock? Use a 2-hour Day-1 triage ramp and Sunday night calm anchor locally.",
    "kicker": "2027 JANUARY RE-ENTRY • FIRST MONDAY BACK-TO-WORK CALM PLAN",
    "heroTitle": "First Monday of 2027 Back-to-Work Calm Re-Entry Plan",
    "heroLead": "Dreading the first January workday, 300 unread emails, and post-holiday shock? Use a 2-hour Day-1 triage ramp and Sunday night calm anchor locally.",
    "chip1": "5 Re-Entry Shocks",
    "chip2": "2-Hour Day-1 Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR JANUARY BACK-TO-WORK DREAD SIGNALS (1 = READY, 5 = DREADING)",
    "step1Title": "What makes returning to full 2027 routine feel heaviest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ONE non-negotiable Day-1 task (ignoring the rest until Tuesday) (100% local):",
    "ctaBtn": "Build My Calm January Re-Entry Plan",
    "resultBadge": "STEP 2 • YOUR CALM 2027 DAY-1 RE-ENTRY PROTOCOL",
    "noteTitle": "My Only Day-1 Must-Do",
    "meterLabel": "Re-Entry Composure Index",
    "scriptTitle": "Calm Boundary Message for Day-1 Inbox Overload",
    "stepsTitle": "3 Moves for a Zero-Panic First Workweek of 2027",
    "stickyTitle": "Map a realistic, low-stress first workweek of 2027",
    "stickySub": "Open the free Routine Planner",
    "stickyBtn": "Routine Planner →",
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
    "title": "2027 새해 첫 출근·복귀 증후군 완화 & 2시간 트리아지 플랜 | DopaBrain",
    "metaDesc": "연휴 뒤 300개 미확인 메일과 첫 월요일 부담을 2시간 최신순 트리아지와 일요일 앵커로 진정시킵니다.",
    "kicker": "2027 1월 복귀 · 새해 첫 출근·개학 증후군 완화 & 2시간 트리아지 플랜",
    "heroTitle": "2027 새해 첫 출근·복귀 증후군 완화 & 2시간 트리아지 플랜",
    "heroLead": "연휴 뒤 300개 미확인 메일과 첫 월요일 부담을 2시간 최신순 트리아지와 일요일 앵커로 진정시킵니다.",
    "chip1": "5가지 복귀 충격",
    "chip2": "첫날 2시간 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027 첫 출근·복귀 불안 신호 점검 (1 = 여유, 5 = 매우 부담)",
    "step1Title": "연휴 뒤 2027년 일상·업무 복귀를 앞두고 가장 무겁게 느껴지는 부분은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 첫 출근 날 딱 하나만 끝낼 핵심 업무 1가지 (나머지는 화요일로) (100% 로컬):",
    "ctaBtn": "내 1월 첫 출근 안정 플랜 보기",
    "resultBadge": "2단계 • 2027 새해 첫 주 부드러운 복귀 프로토콜",
    "noteTitle": "첫날 핵심 1가지",
    "meterLabel": "복귀 안정 지수",
    "scriptTitle": "첫날 메일·메신저 폭주 속 속도를 지키는 1문장",
    "stepsTitle": "2027년 첫 주를 패닉 없이 여는 3단계 복귀 전략",
    "stickyTitle": "2027년 첫 출근 주간 루틴을 무리 없이 설계해 볼까요?",
    "stickySub": "무료 루틴 플래너 열기",
    "stickyBtn": "루틴 플래너 →",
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
    "title": "2027节后首个周一复工减压与2小时清箱计划 | DopaBrain",
    "heroTitle": "2027节后首个周一复工减压与2小时清箱计划",
    "heroLead": "缓解元旦假期后复工焦虑与未读邮件堆压，本地定制温和第一周重启节奏。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "2027年仕事始め・休み明けブルー緩和＆2時間整理プラン | DopaBrain",
    "heroTitle": "2027年仕事始め・休み明けブルー緩和＆2時間整理プラン",
    "heroLead": "正月休み明けのメール山積みと初出社の重さを、2時間トリアージで穏やかに整えます。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Plan de Regreso Calmo al Trabajo — Primer Lunes 2027 | DopaBrain",
    "heroTitle": "Plan de Regreso Calmo al Trabajo — Primer Lunes 2027",
    "heroLead": "Supera el choque posvacacional y la bandeja llena con un triaje de 2 horas y ritmo sostenible.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Volta ao Trabalho Calma — Primeira Segunda de 2027 | DopaBrain",
    "heroTitle": "Volta ao Trabalho Calma — Primeira Segunda de 2027",
    "heroLead": "Vença o choque pós-feriado e a caixa cheia com triagem de 2 horas e ritmo leve na semana 1.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Ruhiger Arbeitsstart 2027 & Postfach-Triage-Plan | DopaBrain",
    "heroTitle": "Ruhiger Arbeitsstart 2027 & Postfach-Triage-Plan",
    "heroLead": "Starte nach den Feiertagen ohne Panik mit 2-Stunden-Triage und ruhigem Neujahrsmontag.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Reprise Sereine du Travail — Premier Lundi 2027 | DopaBrain",
    "heroTitle": "Reprise Sereine du Travail — Premier Lundi 2027",
    "heroLead": "Surmontez le choc de rentrée et les e-mails accumulés avec un triage local de 2 heures.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Спокойный выход на работу — первый понедельник 2027 | DopaBrain",
    "heroTitle": "Спокойный выход на работу — первый понедельник 2027",
    "heroLead": "Смягчите шок после праздников с 2-часовой разборкой почты и плавным ритмом первой недели.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "2027 का पहला वर्किंग मंडे शांत री-एंट्री प्लान | DopaBrain",
    "heroTitle": "2027 का पहला वर्किंग मंडे शांत री-एंट्री प्लान",
    "heroLead": "छुट्टियों के बाद के इनबॉक्स और काम के तनाव को 2-घंटे के ट्राइएज से शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Kembali Kerja Tenang — Senin Pertama 2027 | DopaBrain",
    "heroTitle": "Rencana Kembali Kerja Tenang — Senin Pertama 2027",
    "heroLead": "Atasi stres masuk kerja pascalibur & inbox menumpuk dengan triase 2 jam secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "2027 İlk İş Günü Sakin Dönüş ve 2 Saatlik Triyaj Planı | DopaBrain",
    "heroTitle": "2027 İlk İş Günü Sakin Dönüş ve 2 Saatlik Triyaj Planı",
    "heroLead": "Tatil sonrası e-posta yığınını ve ilk hafta stresini 2 saatlik sakin planla yönetin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "inbox_avalanche",
    "en": "Inbox Avalanche Dread — Imagining hundreds of holiday messages demanding instant replies",
    "ko": "받은편지함 폭주 공포 — 연휴 동안 쌓인 메시지에 즉시 답해야 할 것 같은 압박"
  },
  {
    "id": "sleep_shift_shock",
    "en": "Holiday Sleep Shift — Staying up 2 hours later during the break and fearing the 7 AM alarm",
    "ko": "연휴 수면 시차 — 늦게 자고 늦게 일어나다 첫날 7시 알람이 두려움"
  },
  {
    "id": "jan_mega_expectations",
    "en": "Week-1 Hero Syndrome — Expecting yourself to operate at 110% output on Day 1",
    "ko": "첫 주 완벽주의 — 첫 출근 날부터 110% 최대 효율을 내야 한다는 부담"
  },
  {
    "id": "meeting_pack",
    "en": "Wall-to-Wall Kickoffs — Calendar packed with Q1 kickoff meetings leaving zero catch-up time",
    "ko": "킥오프 회의 과밀 — 1분기 회의가 빼곡해 정작 정리할 시간이 없음"
  },
  {
    "id": "sunday_dread_spike",
    "en": "First-Sunday Scaries — Tight chest on Sunday afternoon before the year officially starts",
    "ko": "새해 첫 일요일 블루 — 출근 전날 오후부터 가슴이 답답하고 잠이 안 옴"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Re-Entry Shock — Block a 2-Hour Private Triage Window & Aim for 70% Day-1 Pace",
    "koT": "복귀 충격 높음 — 첫날 오전 2시간 정리 블록을 잠그고 70% 속도로 시동을 거세요",
    "enD": "Trying to clear 2 weeks of messages by noon burns your January battery on Day 1. Protect a 2-hour newest-first triage block and treat Monday as a warm-up ramp.",
    "koD": "첫날 오전 안에 모든 걸 해결하려 하면 1월 에너지를 하루 만에 다 써 버립니다. 최신순 2시간 트리아지 블록을 걸고 월요일은 워밍업 날로 잡으세요.",
    "enS": "\"Happy New Year! I’m triaging holiday messages this morning and will follow up with full details on non-urgent items by Wednesday.\"",
    "koS": "\"새해 복 많이 받으세요! 오늘 오전은 연휴 기간 안건을 우선순위별로 정리 중이며, 시급하지 않은 건은 수요일까지 순차적으로 회신드리겠습니다.\"",
    "enL": [
      "Block 9:00–11:00 AM on your calendar as \"Q1 Triage\" before answering anything.",
      "Read your inbox NEWEST-FIRST (half of older threads already resolved themselves).",
      "Prepare clothes, bag, and a 3-line Monday note on Sunday afternoon, then close work thoughts completely."
    ],
    "koL": [
      "첫날 오전 9~11시를 캘린더에 \"1분기 우선순위 정리\"로 먼저 잠가 두세요.",
      "이메일·메신저는 오래된 글이 아니라 \"최신순\"으로 읽으세요(옛 스레드 절반은 이미 해결됐습니다).",
      "일요일 오후에 월요일 3줄 메모와 준비물만 챙기고 저녁엔 업무 생각을 완전히 닫으세요."
    ]
  },
  "mid": {
    "enT": "Normal Transition Jitters — Ease Your Clock 30 Min Earlier & Cap Monday at 3 Priorities",
    "koT": "자연스러운 복귀 긴장 — 취침을 30분만 당기고 월요일 핵심은 3개로 제한하세요",
    "enD": "A gentle Sunday wind-down and a short 3-item Monday list turn first-week nerves into steady rhythm.",
    "koD": "일요일 밤 부드러운 이완과 월요일 핵심 3개 리스트만으로 첫 주 긴장이 차분한 리듬으로 바뀝니다.",
    "enS": "\"Monday is for orientation and clarity—not solving all of Q1 in 8 hours.\"",
    "koS": "\"월요일은 1분기 전체를 끝내는 날이 아니라, 방향을 정렬하고 시동을 거는 날이다.\"",
    "enL": [
      "Start winding down 30 minutes earlier the night before.",
      "Pick 1 small win you can finish before lunch on Day 1.",
      "Keep Monday evening light with a cozy meal and zero overtime."
    ],
    "koL": [
      "전날 밤 취침 준비만 30분 앞당겨 주세요.",
      "첫날 점심 전에 끝낼 수 있는 작은 완료 과제 1개를 먼저 처리하세요.",
      "첫 출근 저녁은 야근 없이 가볍고 편안한 휴식으로 마무리하세요."
    ]
  },
  "high": {
    "enT": "Smooth 2027 Launch — Calm Pace & Clear First-Week Boundaries",
    "koT": "부드러운 2027 출발 — 여유 있는 속도와 명확한 첫 주 경계",
    "enD": "You have realistic expectations for Week 1. Keep your focus blocks protected as Q1 ramps up.",
    "koD": "첫 주에 대한 현실적인 기대치와 경계선이 잘 잡혀 있습니다.",
    "enS": "\"Steady ramp beats frantic sprint—this is how I pace all of 2027.\"",
    "koS": "\"조급한 질주보다 꾸준한 가속이 2027년 전체를 이긴다.\"",
    "enL": [
      "Keep 2 focus blocks on your calendar for Week 1.",
      "Celebrate getting back into flow smoothly.",
      "Check in with your energy on Wednesday afternoon."
    ],
    "koL": [
      "첫 주 캘린더에 집중 블록 2개를 미리 확보하세요.",
      "무사히 리듬에 올라탄 자신을 가볍게 격려하세요.",
      "수요일 오후에 체력 게이지를 한 번 점검하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_jan_reentry_2027_v1";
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
      window.gtag('event', "jan_reentry_2027_complete", {
        tool_slug: "january-back-to-work-sunday-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/january-back-to-work-sunday-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "january-back-to-work-sunday-reset",
        filename: "dopabrain-january-back-to-work-sunday-reset-card.png",
        badge: "2027 JANUARY RE-ENTRY • FIRST MONDAY BACK-TO-WORK CALM PLAN",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#0ea5e9",
        accent2: "#14b8a6"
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