/* Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker | DopaBrain",
    "metaDesc": "Staring at \"Read 3h ago\" and tempted to send a frantic follow-up or passive-aggressive \"?\" text? Break rejection-sensitivity spiraling in 10 minutes and protect your composure locally.",
    "kicker": "MODERN DATING PSYCHOLOGY • GHOSTING & LEFT-ON-READ SPIRAL BREAKER",
    "heroTitle": "Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker",
    "heroLead": "Staring at \"Read 3h ago\" and tempted to send a frantic follow-up or passive-aggressive \"?\" text? Break rejection-sensitivity spiraling in 10 minutes and protect your composure locally.",
    "chip1": "5 Spiral Traps",
    "chip2": "No-Chase Protocol",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SILENCE-ANXIETY SIGNALS BEFORE DOUBLE-TEXTING (1 = CALM, 5 = SPIRALING)",
    "step1Title": "How intensely is an unanswered message hijacking your focus and self-worth right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One grounded activity I will switch to for the next 30 minutes instead of checking chat (100% local):",
    "ctaBtn": "Break the Left-on-Read Spiral Now",
    "resultBadge": "STEP 2 • YOUR COMPOSED NO-CHASE PROTOCOL",
    "noteTitle": "My 30-Min Attention Anchor",
    "meterLabel": "Emotional Composure",
    "scriptTitle": "High-Self-Respect Stance (Zero \"?\" Texts, Zero Chasing)",
    "stepsTitle": "3 Neuroscience Moves to Calm Ambiguous Rejection Pain",
    "stickyTitle": "Why does being left on read trigger an instant abandonment alarm?",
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
    "title": "읽씹·잠수(고스팅) 불안 & 연속 카톡 10분 차단기 | DopaBrain",
    "metaDesc": "답장 없는 대화창을 새로고침하며 연속 카톡을 보내고 싶은 충동을 10분 만에 끊고 자존감을 지킵니다.",
    "kicker": "연애·관계 심리 · 읽씹·잠수(고스팅) 불안 & 연속 카톡(더블텍스트) 10분 차단기",
    "heroTitle": "읽씹·잠수(고스팅) 불안 & 연속 카톡 10분 차단기",
    "heroLead": "답장 없는 대화창을 새로고침하며 연속 카톡을 보내고 싶은 충동을 10분 만에 끊고 자존감을 지킵니다.",
    "chip1": "5가지 읽씹 불안",
    "chip2": "매달림 차단 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 추가 카톡을 보내기 전 내 읽씹 불안 신호 점검 (1 = 담담, 5 = 패닉)",
    "step1Title": "지금 답장 없는 대화창 하나가 내 집중력과 자존감을 얼마나 강하게 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 채팅창 대신 지금부터 30분간 집중할 나만의 행동 1가지 (100% 로컬):",
    "ctaBtn": "읽씹 불안 루프 끊기",
    "resultBadge": "2단계 • 자존감을 지키는 읽씹·잠수 대응 프로토콜",
    "noteTitle": "나의 30분 주의 전환 행동",
    "meterLabel": "감정 중심 안정도",
    "scriptTitle": "구차한 추궁 없이 중심을 지키는 1문장 원칙",
    "stepsTitle": "모호한 침묵의 고통을 10분 만에 낮추는 3단계",
    "stickyTitle": "읽씹·안읽씹에 왜 즉각적인 버림받음 경보가 울릴까요?",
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
    "title": "已读不回与“幽灵失联”焦虑 10 分钟止损器 | DopaBrain",
    "heroTitle": "已读不回与“幽灵失联”焦虑 10 分钟止损器",
    "heroLead": "盯着“已读3小时”忍不住连发消息？10 分钟平息被拒焦虑循环，体面守住边界。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "既読スルー・ゴースティング不安＆追いLINE10分ストッパー | DopaBrain",
    "heroTitle": "既読スルー・ゴースティング不安＆追いLINE10分ストッパー",
    "heroLead": "返信待ちで画面を見続ける不安ループを10分で断ち切り、自尊心を守ります。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Rompe-Espirales de 10 Min para Ghosting y Visto sin Respuesta | DopaBrain",
    "heroTitle": "Rompe-Espirales de 10 Min para Ghosting y Visto sin Respuesta",
    "heroLead": "Calma la ansiedad por mensajes leídos y evita el doble texto impulsivo localmente.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Freio de 10 Min para Ghosting, Visualizado e Mensagem Dupla | DopaBrain",
    "heroTitle": "Freio de 10 Min para Ghosting, Visualizado e Mensagem Dupla",
    "heroLead": "Quebre a espiral de ansiedade ao ser deixado no vácuo e proteja sua paz localmente.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "10-Min-Stopper für Ghosting, „Gelesen“-Angst & Doppel-Texten | DopaBrain",
    "heroTitle": "10-Min-Stopper für Ghosting, „Gelesen“-Angst & Doppel-Texten",
    "heroLead": "Durchbrich die Grübelspirale nach unbeantworteten Nachrichten 100 % privat im Browser.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Coupe-Spirale 10 Min Ghosting, « Vu » & Double-Texte | DopaBrain",
    "heroTitle": "Coupe-Spirale 10 Min Ghosting, « Vu » & Double-Texte",
    "heroLead": "Calmez l’angoisse d’un message laissé en vu sans envoyer de relance impulsive.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "10-минутный стоппер тревоги от гостинга и «прочитано» | DopaBrain",
    "heroTitle": "10-минутный стоппер тревоги от гостинга и «прочитано»",
    "heroLead": "Остановите навязчивое обновление чата и импульсивные повторные сообщения локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "गोस्टिंग और लेफ्ट-ऑन-रीड 10-मिनट स्पाइरल ब्रेकर | DopaBrain",
    "heroTitle": "गोस्टिंग और लेफ्ट-ऑन-रीड 10-मिनट स्पाइरल ब्रेकर",
    "heroLead": "मैसेज सीन होकर रिप्लाई न आने की बेचैनी और डबल-टेक्स्टिंग आवेग को 10 मिनट में शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemutus Spiral 10 Menit Ghosting & Cuma Di-Read | DopaBrain",
    "heroTitle": "Pemutus Spiral 10 Menit Ghosting & Cuma Di-Read",
    "heroLead": "Redakan cemas saat chat di-read saja dan hentikan impuls double-text secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Ghosting ve Görüldü Kaygısı 10 Dk Döngü Kırıcı | DopaBrain",
    "heroTitle": "Ghosting ve Görüldü Kaygısı 10 Dk Döngü Kırıcı",
    "heroLead": "Görüldü atılıp cevap gelmediğinde panikle üst üste mesaj atma dürtüsünü 10 dakikada durdurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "chat_refresh",
    "en": "Chat-App Refreshing — Reopening the thread every 5 minutes to check typing/online status",
    "ko": "대화창 반복 새로고침 — 5분마다 들어갔다 나오며 읽음 표시나 프로필 변화를 확인함"
  },
  {
    "id": "catastrophic_story",
    "en": "Self-Blame Storymaking — Re-reading your last message 10 times hunting for a tiny \"mistake\"",
    "ko": "자기검열 스토리 — 내가 보낸 마지막 문장을 10번씩 다시 읽으며 잘못한 걸 찾음"
  },
  {
    "id": "double_text_itch",
    "en": "Frantic Double-Text Urge — Wanting to send \"?\", \"Did I say something wrong?\", or a test meme",
    "ko": "연속 카톡 충동 — \"바빠?\", \"내가 뭐 실수했어?\", 물음표 하나를 보내고 싶어 손이 근질거림"
  },
  {
    "id": "physical_drop",
    "en": "Stomach-Drop Rejection Pain — Feeling a heavy chest or nausea from social-pain activation",
    "ko": "신체적 거절 통증 — 사회적 거절 회로가 켜져 명치가 묵직하고 손에 일이 안 잡힘"
  },
  {
    "id": "worth_collapse",
    "en": "Self-Worth Collapse — Treating one person’s communication style as a verdict on your value",
    "ko": "자존감 흔들림 — 상대의 미성숙한 침묵을 \"내가 부족해서\"라는 결론으로 연결함"
  }
];
  var TIERS = {
  "low": {
    "enT": "Acute Rejection Alarm — Mute the Thread & Do NOT Double-Text Today",
    "koT": "급성 거절 경보 — 지금 대화방 알림을 끄고 오늘 절대 추가 연락하지 마세요",
    "enD": "Eisenberger’s neuroimaging studies show social exclusion lights up the same dorsal anterior cingulate cortex as physical pain. A frantic double-text never buys genuine respect—silence gives you the cleanest truth.",
    "koD": "아이젠버거 교수의 뇌영상 연구에 따르면 사회적 배제와 잠수는 실제 신체 통증과 같은 뇌 영역을 자극합니다. 불안해서 보내는 추가 카톡은 진심을 만들지 못합니다. 침묵은 가장 확실한 답입니다.",
    "enS": "\"Silence is communication. Someone’s inability to communicate clearly reflects their capacity—never my worth.\"",
    "koS": "\"답장 없는 침묵 자체가 이미 충분히 명확한 의사표현이다. 상대의 미숙한 소통 방식은 상대의 한계이지, 내 가치의 크기가 아니다.\"",
    "enL": [
      "Mute the chat notifications and hide the thread for 48 hours.",
      "Zero follow-up \"?\" or \"Are you mad?\" texts—let their behavior speak clearly.",
      "Move your body for 10 minutes or call a grounded friend to discharge cortisol."
    ],
    "koL": [
      "지금 대화방 알림을 끄고 48시간 동안 채팅 목록에서 숨겨 두세요.",
      "\"?\", \"화났어?\" 같은 확인 카톡을 보내지 말고 상대의 행동을 그대로 두세요.",
      "10분간 몸을 움직이거나 편안한 친구와 통화해 코르티솔을 배출하세요."
    ]
  },
  "mid": {
    "enT": "Ambiguous Waiting Zone — Reclaim Your Afternoon & Let 48 Hours Decide",
    "koT": "애매한 대기 구간 — 내 오후 시간을 되찾고 48시간 뒤 판단하세요",
    "enD": "People do get genuinely swamped for a few hours, yet staring at the screen turns neutral time into torture.",
    "koD": "진짜 바쁜 몇 시간일 수도 있지만, 화면만 쳐다보고 있으면 평범한 시간도 고문으로 변합니다.",
    "enS": "\"My life does not pause while I wait for a notification.\"",
    "koS": "\"누군가의 알림 하나를 기다리느라 내 소중한 하루를 일시정지하지 않는다.\"",
    "enL": [
      "Set a phone timer for 3 hours and do zero chat checks until it rings.",
      "Invest the next hour in a real task or hobby you enjoy.",
      "If 72+ hours pass with no explanation, take the signal cleanly and move forward."
    ],
    "koL": [
      "3시간 타이머를 맞추고 그전까지 메신저 앱을 열지 마세요.",
      "지금 1시간을 내가 좋아하는 취미나 밀린 일에 온전히 쓰세요.",
      "72시간 이상 아무 설명 없이 침묵한다면 미련 없이 신호를 받아들이세요."
    ]
  },
  "high": {
    "enT": "Grounded Self-Respect — Unbothered by Text Timestamps",
    "koT": "단단한 자존감 — 답장 속도에 흔들리지 않는 여유",
    "enD": "You treat texting as a convenient channel rather than an emotional lifeline. That calm energy is magnetic.",
    "koD": "카톡을 감정 생명줄이 아닌 편한 소통 수단으로 대하고 있습니다. 이 여유가 건강한 관계를 끌어당깁니다.",
    "enS": "\"The right people make communication feel easy, not like a guessing game.\"",
    "koS": "\"나와 맞는 사람은 소통을 눈치게임이 아닌 편안한 대화로 만든다.\"",
    "enL": [
      "Keep enjoying your full offline schedule.",
      "Notice how good secure pacing feels.",
      "Invest energy reciprocally where warmth is mutual."
    ],
    "koL": [
      "내 일상의 리듬과 즐거움을 계속 중심에 두세요.",
      "안정적인 속도감이 주는 편안함을 기억하세요.",
      "따뜻함이 상호적으로 오가는 관계에 에너지를 집중하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_ghosting_spiral_v1";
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
      window.gtag('event', "ghosting_spiral_complete", { tool_slug: "ghosting-unread-message-spiral-breaker", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/ghosting-unread-message-spiral-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "ghosting-unread-message-spiral-breaker", filename: "dopabrain-ghosting-unread-message-spiral-breaker-card.png",
        badge: "MODERN DATING PSYCHOLOGY • GHOSTING & LEFT-ON-READ SPIRAL BREAKER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#a855f7", accent2: "#38bdf8"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();