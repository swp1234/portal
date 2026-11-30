/* December Party Fatigue & Polite RSVP Decline Filter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "December Party Fatigue & Polite RSVP Decline Filter | DopaBrain",
    "metaDesc": "Stretched thin by office parties, reunions, and holiday dinners? Score any invite against your social battery and copy warm, guilt-free decline or 60-min cameo scripts locally.",
    "kicker": "2026 YEAR-END BOUNDARIES • SOCIAL FATIGUE & RSVP FILTER",
    "heroTitle": "December Party Fatigue & Polite RSVP Decline Filter",
    "heroLead": "Stretched thin by office parties, reunions, and holiday dinners? Score any invite against your social battery and copy warm, guilt-free decline or 60-min cameo scripts locally.",
    "chip1": "5 Battery Drains",
    "chip2": "Warm Decline Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SOCIAL BATTERY BEFORE SAYING YES (1 = ENERGIZED, 5 = DEPLETED)",
    "step1Title": "How heavy does your December/New Year social calendar feel right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 upcoming gathering I want to decline or shorten gracefully (100% local):",
    "ctaBtn": "Get My RSVP Verdict & Polite Script",
    "resultBadge": "STEP 2 • YOUR SOCIAL-BATTERY RSVP PROTOCOL",
    "noteTitle": "Event Under Review",
    "meterLabel": "December Social Battery Reserve",
    "scriptTitle": "Warm, Zero-Guilt RSVP Script (No Over-Explaining Needed)",
    "stepsTitle": "3 Moves to Enjoy Year-End Connection Without Social Hangover",
    "stickyTitle": "Drained quickly by loud holiday parties and crowded venues?",
    "stickySub": "Check your HSP Sensory Profile (Free 3 Min)",
    "stickyBtn": "HSP Test →",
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
    "title": "송년회·연말 모임 피로 점검 & 정중한 RSVP 거절 필터 | DopaBrain",
    "metaDesc": "연말연시 모임 초대를 소셜 배터리 기준으로 점검하고 죄책감 없는 거절·60분 참석 멘트를 복사합니다.",
    "kicker": "2026 연말 경계선 · 송년회 피로 점검 & 정중한 불참·단축 참석 필터",
    "heroTitle": "송년회·연말 모임 피로 점검 & 정중한 RSVP 거절 필터",
    "heroLead": "연말연시 모임 초대를 소셜 배터리 기준으로 점검하고 죄책감 없는 거절·60분 참석 멘트를 복사합니다.",
    "chip1": "5가지 모임 방전 신호",
    "chip2": "정중한 거절 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 참석을 수락하기 전 소셜 배터리 점검 (1 = 여유, 5 = 방전 직전)",
    "step1Title": "지금 잡혀 있는 송년회·신년회 일정이 얼마나 버겁게 느껴지나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 정중히 불참하거나 1시간만 들르고 싶은 모임 1가지 (100% 로컬):",
    "ctaBtn": "참석 판정 & 정중한 멘트 보기",
    "resultBadge": "2단계 • 소셜 배터리 보호 참석·거절 프로토콜",
    "noteTitle": "점검 중인 모임",
    "meterLabel": "연말 소셜 배터리 잔량",
    "scriptTitle": "구구절절 변명 없이 따뜻하게 거절·조율하는 1문장",
    "stepsTitle": "사교 숙취 없이 따뜻한 연말을 보내는 3가지 경계 전략",
    "stickyTitle": "시끄러운 송년회와 모임에서 유독 빨리 방전되시나요?",
    "stickySub": "무료 3분 HSP 민감성 테스트 바로가기",
    "stickyBtn": "HSP 테스트 →",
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
    "title": "十二月聚会疲劳与礼貌婉拒过滤器 | DopaBrain",
    "heroTitle": "十二月聚会疲劳与礼貌婉拒过滤器",
    "heroLead": "对照社交电量评估年底聚会邀请，本地生成得体无愧疚的婉拒或短留话术。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "忘年会・年末パーティ疲れ＆丁寧な断り方フィルター | DopaBrain",
    "heroTitle": "忘年会・年末パーティ疲れ＆丁寧な断り方フィルター",
    "heroLead": "年末の誘いをソーシャルバッテリーで判定し、角の立たない辞退・60分参加フレーズを作成します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Filtro de Fatiga Social de Diciembre y RSVP Amable | DopaBrain",
    "heroTitle": "Filtro de Fatiga Social de Diciembre y RSVP Amable",
    "heroLead": "Evalúa invitaciones festivas según tu batería social y copia respuestas cálidas sin culpa.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Filtro de Fadiga Social de Dezembro e RSVP Educado | DopaBrain",
    "heroTitle": "Filtro de Fadiga Social de Dezembro e RSVP Educado",
    "heroLead": "Avalie convites de fim de ano pela sua bateria social e copie recusas gentis sem culpa.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Dezember-Party-Müdigkeit & Höflicher Absage-Filter | DopaBrain",
    "heroTitle": "Dezember-Party-Müdigkeit & Höflicher Absage-Filter",
    "heroLead": "Prüfe Weihnachtsfeiern anhand deiner Sozial-Batterie und kopiere warme Absage-Skripte lokal.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Filtre Fatigue Sociale de Décembre & Refus Poli | DopaBrain",
    "heroTitle": "Filtre Fatigue Sociale de Décembre & Refus Poli",
    "heroLead": "Évaluez les invitations de fin d’année selon votre batterie sociale et copiez un refus doux.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Фильтр декабрьской усталости от вечеринок и вежливый отказ | DopaBrain",
    "heroTitle": "Фильтр декабрьской усталости от вечеринок и вежливый отказ",
    "heroLead": "Оцените приглашения по запасу сил и скопируйте тёплые фразы отказа без чувства вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "दिसंबर पार्टी थकान और विनम्र RSVP फ़िल्टर | DopaBrain",
    "heroTitle": "दिसंबर पार्टी थकान और विनम्र RSVP फ़िल्टर",
    "heroLead": "सोशल बैटरी के हिसाब से निमंत्रण जांचें और बिना अपराधबोध के विनम्र स्क्रिप्ट कॉपी करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Filter Lelah Pesta Desember & Skrip Tolak Sopan | DopaBrain",
    "heroTitle": "Filter Lelah Pesta Desember & Skrip Tolak Sopan",
    "heroLead": "Nilai undangan akhir tahun sesuai baterai sosial dan salin skrip penolakan hangat tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aralık Parti Yorgunluğu ve Nazik Davet Filtresi | DopaBrain",
    "heroTitle": "Aralık Parti Yorgunluğu ve Nazik Davet Filtresi",
    "heroLead": "Yıl sonu davetlerini sosyal pilinize göre ölçün ve suçluluk duymadan nazik yanıt kopyalayın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "back_to_back",
    "en": "Back-to-Back Nights — Two or more social evenings in the same week with zero recovery night",
    "ko": "연속 약속 피로 — 회복할 저녁 없이 일주일에 2번 이상 모임이 겹쳐 있음"
  },
  {
    "id": "obligation_yes",
    "en": "Guilt-Driven Yes — Attending out of fear of disappointing someone rather than genuine desire",
    "ko": "의무감 수락 — 가고 싶어서가 아니라 서운해할까 봐 억지로 참석하려 함"
  },
  {
    "id": "noise_sensory",
    "en": "Loud Venue Dread — Crowded restaurants, bright lights, or heavy drinking settings drain you fast",
    "ko": "소음·감각 과부하 — 시끄러운 술자리·밝은 조명·인파 자체가 큰 에너지를 소모함"
  },
  {
    "id": "masking_load",
    "en": "High Masking Effort — Feeling you have to perform upbeat small talk for 3+ hours",
    "ko": "가면 피로 — 3시간 넘게 억지로 밝은 스몰토크를 이어가야 한다는 부담"
  },
  {
    "id": "next_day_crash",
    "en": "Next-Day Crash Cost — Losing your whole weekend or sleep rhythm to recover afterward",
    "ko": "다음 날 회복 비용 — 모임 한 번 다녀오면 주말 전체와 수면 리듬이 무너짐"
  }
];
  var TIERS = {
  "low": {
    "enT": "Battery Critical — Send a Warm Decline & Protect a Quiet Recovery Evening",
    "koT": "배터리 위험 — 따뜻하게 불참을 알리고 조용한 회복 저녁을 지키세요",
    "enD": "Showing up resentful and exhausted helps nobody. A brief, warm decline without fake excuses preserves the friendship and your nervous system.",
    "koD": "방전된 채 억지로 참석하면 나도 지치고 관계도 멀어집니다. 거짓 변명 없이 짧고 따뜻하게 불참을 전하는 편이 서로에게 훨씬 좋습니다.",
    "enS": "\"Thank you so much for inviting me! I’m keeping my schedule really light this week to recharge, so I’ll have to sit this one out—wishing you all a wonderful time, and let’s grab a quiet coffee in January!\"",
    "koS": "\"초대해 주셔서 정말 감사해요! 이번 주는 체력 회복을 위해 일정을 조금 비우고 있어서 아쉽지만 이번 모임은 마음만 함께할게요. 즐거운 시간 보내시고, 1월에 조용히 커피 한잔해요!\"",
    "enL": [
      "Decline with warmth + zero long justification (avoid JADE: Justify, Argue, Defend, Explain).",
      "Offer a low-key 1-on-1 January coffee only for people you truly want to see.",
      "Protect at least 2 completely unscheduled evenings every week in December."
    ],
    "koL": [
      "긴 변명(JADE) 없이 감사 + 간단한 불참 의사만 따뜻하게 전하세요.",
      "진짜 보고 싶은 분께만 1월 1:1 커피 같은 가벼운 대안을 제안하세요.",
      "12월 매주 최소 2일 저녁은 어떤 약속도 잡지 않는 회복일로 고정하세요."
    ]
  },
  "mid": {
    "enT": "Yellow Battery — Use the \"60-Minute Cameo\" Strategy",
    "koT": "주의 구간 — \"60분 단축 참석(카메오)\" 전략을 쓰세요",
    "enD": "You have enough energy to say hello, share warm wishes, and exit gracefully before noise and fatigue peak.",
    "koD": "반갑게 인사하고 따뜻한 마음을 나눈 뒤, 피로가 치솟기 전에 우아하게 퇴장할 여력이 있습니다.",
    "enS": "\"I’d love to swing by from 6:30 to 7:30 to say hi and toast the year before heading home early!\"",
    "koS": "\"연말 인사드리러 6시 반부터 7시 반까지 잠깐 들러서 건배하고 먼저 들어가려 해요!\"",
    "enL": [
      "State your departure time upfront when arriving so leaving feels effortless.",
      "Drive or commute independently so you control your exit.",
      "Schedule 20 minutes of quiet decompression right when you get home."
    ],
    "koL": [
      "도착하자마자 가볍게 귀가 예정 시간을 알려 두면 퇴장이 훨씬 자연스럽습니다.",
      "원할 때 바로 귀가할 수 있도록 단독 이동 수단을 확보하세요.",
      "귀가 직후 20분 조용한 이완 루틴을 미리 마련해 두세요."
    ]
  },
  "high": {
    "enT": "Healthy Social Battery — Enjoy Intentional Year-End Connection",
    "koT": "넉넉한 소셜 배터리 — 진심으로 즐거운 연말 만남을 누리세요",
    "enD": "Your energy is steady. Prioritize the 2–3 gatherings that genuinely fill your cup.",
    "koD": "에너지가 충분합니다. 진짜 마음을 채워 주는 2~3개 핵심 모임에 집중하세요.",
    "enS": "\"Warm presence for one hour beats exhausted attendance for four.\"",
    "koS": "\"지친 4시간 참석보다 반가운 1시간의 진심이 더 오래 남는다.\"",
    "enL": [
      "Focus on meaningful 1-on-1 conversations at large parties.",
      "Hydrate and step outside for 3 minutes if rooms get loud.",
      "Keep the morning after unhurried."
    ],
    "koL": [
      "큰 모임에서도 마음이 통하는 1:1 대화에 집중해 보세요.",
      "실내가 시끄러워지면 잠깐 바깥 공기를 3분 쐬고 돌아오세요.",
      "모임 다음 날 아침은 여유 있게 비워 두세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_dec_rsvp_2026_v1";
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
      window.gtag('event', "dec_rsvp_filter_complete", {
        tool_slug: "december-social-fatigue-rsvp-filter",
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
      var shareUrl = "https://dopabrain.com/portal/tools/december-social-fatigue-rsvp-filter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "december-social-fatigue-rsvp-filter",
        filename: "dopabrain-december-social-fatigue-rsvp-filter-card.png",
        badge: "2026 YEAR-END BOUNDARIES • SOCIAL FATIGUE & RSVP FILTER",
        headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: isKo ? res.tier.koS : res.tier.enS,
        accent: "#ec4899",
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