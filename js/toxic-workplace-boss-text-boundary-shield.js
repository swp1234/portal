/* Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield | DopaBrain",
    "metaDesc": "Stomach knotted by a 9:40 PM \"Quick question...\" Slack or vague \"We need to talk tomorrow\" text? Cool threat-rumination fast and copy a polite, rock-solid boundary reply locally.",
    "kicker": "WORKPLACE BOUNDARIES • LATE-NIGHT BOSS TEXT & SLACK SHIELD",
    "heroTitle": "Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield",
    "heroLead": "Stomach knotted by a 9:40 PM \"Quick question...\" Slack or vague \"We need to talk tomorrow\" text? Cool threat-rumination fast and copy a polite, rock-solid boundary reply locally.",
    "chip1": "5 Threat Loops",
    "chip2": "Polite Firm Replies",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WORK-MESSAGE THREAT LEVEL BEFORE REPLYING (1 = ROUTINE, 5 = HIJACKED)",
    "step1Title": "How hard is an after-hours ping or passive-aggressive message hijacking your evening?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact time I will handle this calmly during work hours tomorrow (100% local):",
    "ctaBtn": "Cool Work Panic & Get Polite Boundary Reply",
    "resultBadge": "STEP 2 • YOUR CALM WORKPLACE BOUNDARY PROTOCOL",
    "noteTitle": "Tomorrow’s Work-Hours Slot",
    "meterLabel": "Off-Duty Peace Index",
    "scriptTitle": "Polite, High-Professionalism Boundary Script (Zero Guilt, Zero Snark)",
    "stepsTitle": "3 Moves to Reclaim Your Nervous System After Work Hours",
    "stickyTitle": "Is after-hours workplace tension pushing you toward burnout?",
    "stickySub": "Take the free Burnout Level Check",
    "stickyBtn": "Burnout Check →",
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
    "title": "퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트 | DopaBrain",
    "metaDesc": "밤늦은 업무 메시지와 애매한 압박 말투로 인한 불안을 진정시키고 프로페셔널한 경계 답장을 제공합니다.",
    "kicker": "직장 심리·경계 · 퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트",
    "heroTitle": "퇴근 후 상사 카톡·압박 슬랙 불안 진정 & 정중한 선 긋기 멘트",
    "heroLead": "밤늦은 업무 메시지와 애매한 압박 말투로 인한 불안을 진정시키고 프로페셔널한 경계 답장을 제공합니다.",
    "chip1": "5가지 직장 긴장",
    "chip2": "정중한 선 긋기 답장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 성급히 답장하기 전 퇴근 후 업무 알림 스트레스 점검 (1 = 평온, 5 = 과긴장)",
    "step1Title": "퇴근 후 업무 메시지나 애매한 압박 멘트가 지금 내 저녁 시간을 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 출근 후 차분히 처리할 정확한 시간 1줄 (100% 로컬):",
    "ctaBtn": "직장 불안 진정 & 정중한 답장 보기",
    "resultBadge": "2단계 • 퇴근 후 평온을 지키는 정중한 직장 경계 프로토콜",
    "noteTitle": "내일 업무시간 처리 예약",
    "meterLabel": "퇴근 후 평온 지수",
    "scriptTitle": "기분 나쁘지 않으면서도 확실히 선을 긋는 프로페셔널 1문장",
    "stepsTitle": "퇴근 후 업무 알림에서 신경계를 지키는 3단계",
    "stickyTitle": "퇴근 후 업무 카톡·눈치가 번아웃으로 쌓이고 있나요?",
    "stickySub": "무료 번아웃 자가 점검 바로가기",
    "stickyBtn": "번아웃 체크 →",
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
    "title": "下班后老板微信与工作群消息焦虑缓冲器 | DopaBrain",
    "heroTitle": "下班后老板微信与工作群消息焦虑缓冲器",
    "heroLead": "晚上9点收到“明天聊一下”心慌？本地平息职场反刍焦虑并复制体面边界回复。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "退勤後の上司連絡・夜間チャット不安リセット＆丁寧な境界フレーズ | DopaBrain",
    "heroTitle": "退勤後の上司連絡・夜間チャット不安リセット＆丁寧な境界フレーズ",
    "heroLead": "夜間の業務連絡による動悸や考えすぎを鎮め、感じよく線引きする返信文を作成します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Escudo para Mensajes Nocturnos del Jefe y Límites en Slack | DopaBrain",
    "heroTitle": "Escudo para Mensajes Nocturnos del Jefe y Límites en Slack",
    "heroLead": "Calma la ansiedad laboral fuera de horario y copia una respuesta profesional y firme localmente.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Escudo contra Mensagens Noturnas do Chefe e Limites no Slack | DopaBrain",
    "heroTitle": "Escudo contra Mensagens Noturnas do Chefe e Limites no Slack",
    "heroLead": "Alivie a ansiedade fora do expediente e copie uma resposta educada e firme localmente.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Feierabend-Schutzschild gegen späte Chef-Nachrichten & Slack | DopaBrain",
    "heroTitle": "Feierabend-Schutzschild gegen späte Chef-Nachrichten & Slack",
    "heroLead": "Stoppe Arbeitsgrübeln am Abend und kopiere eine höfliche, klare Antwort 100 % lokal.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Bouclier Messages Tardifs du Boss & Droit à la Déconnexion | DopaBrain",
    "heroTitle": "Bouclier Messages Tardifs du Boss & Droit à la Déconnexion",
    "heroLead": "Calmez le stress professionnel du soir et copiez une réponse polie et ferme en local.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Защита от вечерних сообщений начальника и выгорания | DopaBrain",
    "heroTitle": "Защита от вечерних сообщений начальника и выгорания",
    "heroLead": "Успокойте тревогу от рабочих чатов после смены и скопируйте вежливый ответ локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "देर रात बॉस मैसेज और ऑफिस स्लैक बाउंड्री शील्ड | DopaBrain",
    "heroTitle": "देर रात बॉस मैसेज और ऑफिस स्लैक बाउंड्री शील्ड",
    "heroLead": "ऑफिस के बाद आने वाले मैसेज की घबराहट शांत करें और विनम्र प्रोफेशनल जवाब पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perisai Chat Bos Larut Malam & Batasan Kerja Sehat | DopaBrain",
    "heroTitle": "Perisai Chat Bos Larut Malam & Batasan Kerja Sehat",
    "heroLead": "Redakan cemas pesan kerja di luar jam kantor dan salin balasan sopan yang tegas secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mesai Dışı Patron Mesajı & Slack Sınır Kalkanı | DopaBrain",
    "heroTitle": "Mesai Dışı Patron Mesajı & Slack Sınır Kalkanı",
    "heroLead": "Akşam gelen iş mesajlarının kaygısını azaltın ve nazik, net bir yanıt şablonu alın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "instant_reply_reflex",
    "en": "Instant-Reply Panic — Feeling guilty if you don’t answer a 9 PM message within 3 minutes",
    "ko": "즉답 강박 — 밤 9시 연락에 3분 안에 답하지 않으면 큰일이 날 것 같은 죄책감"
  },
  {
    "id": "vague_dread",
    "en": "Vague-Message Catastrophizing — Spinning worst-case scenarios over \"Can we sync tomorrow?\"",
    "ko": "애매한 말 확대해석 — \"내일 잠깐 얘기하자\" 한 줄에 최악의 시나리오를 밤새 돌림"
  },
  {
    "id": "passive_tone",
    "en": "Passive-Aggressive Sting — Replaying a curt \"Per my last email\" or cold tone for hours",
    "ko": "차가운 말투 곱씹기 — 무례하거나 비꼬는 뉘앙스의 메시지를 몇 시간씩 되새김질함"
  },
  {
    "id": "weekend_intrusion",
    "en": "Always-On Vigilance — Checking Slack/work chat on weekends \"just in case\"",
    "ko": "주말 상시 대기 — 쉬는 날에도 \"혹시 급한 일 있나\" 싶어 업무 메신저를 계속 켬"
  },
  {
    "id": "sleep_hijack",
    "en": "Work-Dream Sleep Loss — Rehearsing defensive speeches in bed instead of resting",
    "ko": "수면 침탈 — 침대에 누워서도 내일 회의 변명·반박 시뮬레이션을 하느라 잠을 설침"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Threat-Hijack — Do NOT Reply Tonight; Schedule 9:05 AM Professional Response",
    "koT": "강한 직장 위협 반응 — 오늘 밤 즉답하지 말고 내일 오전 9시 5분으로 예약하세요",
    "enD": "Organizational psychology shows replying at 10 PM trains others to expect 24/7 availability while raising your cortisol. A calm, crisp morning reply projects far higher competence and authority.",
    "koD": "조직심리학 연구상 밤 10시 즉답은 \"언제든 연락 가능한 사람\"이라는 기대를 학습시키고 번아웃만 키웁니다. 내일 아침 9시 정각의 명료하고 차분한 답장이 훨씬 프로페셔널해 보입니다.",
    "enS": "\"Thanks for flagging this! I’m offline for the evening and will review this first thing at 9:00 AM tomorrow and share an update right away.\"",
    "koS": "\"공유 감사합니다! 현재 퇴근 후 개인 일정 중이라 내일 오전 9시 출근 즉시 최우선으로 확인하고 바로 회신드리겠습니다.\"",
    "enL": [
      "Pause Slack/Teams notifications from 7 PM to 8:30 AM permanently.",
      "Write down one factual sentence for tomorrow morning, then close the work app.",
      "Do a 60-second exhale reset to shift your body out of threat mode."
    ],
    "koL": [
      "업무 메신저 알림을 오후 7시~오전 8시 30분 자동 방해금지로 영구 설정하세요.",
      "내일 아침 보낼 사실 중심 답장 1줄만 메모하고 업무 앱을 닫으세요.",
      "60초간 길게 내쉬는 호흡으로 몸의 긴장 모드를 먼저 해제하세요."
    ]
  },
  "mid": {
    "enT": "Boundary Creep — Clarify Urgency & Protect Evening Recovery",
    "koT": "경계 침범 주의 — 긴급도를 명확히 분리하고 저녁 회복을 지키세요",
    "enD": "You handle work well, yet occasional off-hours pings are quietly blurring work and rest.",
    "koD": "업무 역량은 탄탄하지만 간헐적인 퇴근 후 연락이 휴식의 질을 조금씩 흐리고 있습니다.",
    "enS": "\"Got it—I’ll slot this into my morning priority block tomorrow at 9:30 AM.\"",
    "koS": "\"확인했습니다! 내일 오전 9시 30분 첫 우선순위 블록에 넣어 깔끔히 처리하겠습니다.\"",
    "enL": [
      "Use scheduled send for 9:00 AM so you never reward late-night threads.",
      "Keep work apps in a secondary folder off your home screen.",
      "Separate facts from tone when reading rushed messages."
    ],
    "koL": [
      "답장을 미리 써 두더라도 오전 9시 예약 전송을 활용하세요.",
      "업무 앱은 스마트폰 첫 화면에서 빼서 두 번째 폴더로 옮기세요.",
      "바쁜 상대의 짧은 말투를 개인적 공격으로 확대해석하지 마세요."
    ]
  },
  "high": {
    "enT": "Strong Professional Boundaries — Rested & Respected",
    "koT": "단단한 직장 경계 — 쉴 때 쉬고 일할 때 빛나는 상태",
    "enD": "You protect off-duty recovery cleanly without guilt, which sustains sharp performance all week.",
    "koD": "죄책감 없이 퇴근 후 회복을 지켜내며 업무 효율과 멘탈을 모두 건강히 유지하고 있습니다.",
    "enS": "\"Rested boundaries produce better work than exhausted availability.\"",
    "koS": "\"지친 24시간 대기보다 잘 쉰 사람의 명료한 8시간이 훨씬 뛰어난 성과를 만든다.\"",
    "enL": [
      "Keep your scheduled notification quiet hours intact.",
      "Model healthy non-urgent async habits for teammates.",
      "Enjoy your evening completely off the clock."
    ],
    "koL": [
      "유지 중인 방해금지 시간표를 계속 지켜 주세요.",
      "급하지 않은 연락은 업무시간에 보내는 건강한 문화를 이어가세요.",
      "오늘 저녁은 온전히 나만의 시간으로 편안히 쉬세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_boss_text_shield_v1";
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
      window.gtag('event', "boss_text_shield_complete", { tool_slug: "toxic-workplace-boss-text-boundary-shield", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/toxic-workplace-boss-text-boundary-shield.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "toxic-workplace-boss-text-boundary-shield", filename: "dopabrain-toxic-workplace-boss-text-boundary-shield-card.png",
        badge: "WORKPLACE BOUNDARIES • LATE-NIGHT BOSS TEXT & SLACK SHIELD", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#6366f1", accent2: "#0ea5e9"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();