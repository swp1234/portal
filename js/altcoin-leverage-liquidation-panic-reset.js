/* Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset | DopaBrain",
    "metaDesc": "Heart pounding after a sudden flash-crash or liquidation wick? Cool acute sympathetic shock, stop revenge-deposit impulses, and reset your nervous system in 90 seconds locally.",
    "kicker": "BEHAVIORAL FINANCE PSYCHOLOGY • LIQUIDATION & MARGIN-SHOCK GROUNDING",
    "heroTitle": "Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset",
    "heroLead": "Heart pounding after a sudden flash-crash or liquidation wick? Cool acute sympathetic shock, stop revenge-deposit impulses, and reset your nervous system in 90 seconds locally.",
    "chip1": "5 Shock Signals",
    "chip2": "Zero-Deposit Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ACUTE MARKET-SHOCK SIGNALS BEFORE DEPOSITING OR RE-ENTERING (1 = STEADY, 5 = PANIC)",
    "step1Title": "How strongly is post-loss adrenaline pushing you to deposit more or double leverage?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My mandatory cooling-off promise after any painful loss (educational self-note, 100% local):",
    "ctaBtn": "Activate My Post-Shock Grounding Shield",
    "resultBadge": "STEP 2 • YOUR POST-SHOCK BEHAVIORAL GROUNDING PROTOCOL",
    "noteTitle": "My Cooling-Off Promise",
    "meterLabel": "Nervous-System Composure",
    "scriptTitle": "24-Hour Capital-Preservation Script (Zero Revenge Deposits)",
    "stepsTitle": "3 Immediate Moves to Stop a Bad Hour From Becoming a Bad Year",
    "stickyTitle": "Are margin swings overloading your nervous system?",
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
    "title": "레버리지·청산 패닉 쇼크 & 복구 입금 충동 90초 진정기 | DopaBrain",
    "metaDesc": "급락·강제청산 직후의 패닉 쇼크와 추가 입금 충동을 90초 행동심리 프로토콜로 안전하게 진정시킵니다.",
    "kicker": "행동재무 심리 · 레버리지·강제청산 패닉 쇼크 & 복구 입금 충동 90초 진정기",
    "heroTitle": "레버리지·청산 패닉 쇼크 & 복구 입금 충동 90초 진정기",
    "heroLead": "급락·강제청산 직후의 패닉 쇼크와 추가 입금 충동을 90초 행동심리 프로토콜로 안전하게 진정시킵니다.",
    "chip1": "5가지 패닉 신호",
    "chip2": "추가 입금 차단 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 추가 입금·재진입 버튼 전 급성 쇼크 신호 점검 (1 = 안정, 5 = 패닉)",
    "step1Title": "지금 급락·청산 직후의 아드레날린이 추가 입금이나 고배율 복구를 얼마나 밀어붙이고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 큰 손실 직후 내가 스스로 지킬 냉각 원칙 1줄 (교육용 메모, 100% 로컬):",
    "ctaBtn": "청산 패닉 진정 & 24시간 방패 켜기",
    "resultBadge": "2단계 • 행동재무학 기반 패닉 진정 & 추가 손실 차단 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "신경계 안정 지수",
    "scriptTitle": "복구 입금 충동을 끊는 24시간 보호 1문장",
    "stepsTitle": "한 시간의 손실이 1년의 후회로 번지지 않게 막는 3단계",
    "stickyTitle": "선물·레버리지 급등락이 일상 스트레스까지 흔들고 있나요?",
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
    "title": "合约爆仓恐慌与追损充值冲动 90 秒冷静器 | DopaBrain",
    "heroTitle": "合约爆仓恐慌与追损充值冲动 90 秒冷静器",
    "heroLead": "刚经历暴跌或强平心跳加速？基于行为金融心理学阻断冲动补仓，90 秒恢复神经冷静（非投资建议）。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "レバレッジ・ロスカットパニック＆追加入金衝動90秒リセット | DopaBrain",
    "heroTitle": "レバレッジ・ロスカットパニック＆追加入金衝動90秒リセット",
    "heroLead": "急落や強制決済直後の動揺と取り返し入金衝動を、行動心理学プロトコルで落ち着かせます（投資助言ではありません）。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Calma 90s tras Pánico de Apalancamiento y Liquidación | DopaBrain",
    "heroTitle": "Calma 90s tras Pánico de Apalancamiento y Liquidación",
    "heroLead": "Detén el impulso de depositar más tras una caída fuerte con psicología conductual local (no es consejo financiero).",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Reset de 90s para Pânico de Alavancagem e Liquidação | DopaBrain",
    "heroTitle": "Reset de 90s para Pânico de Alavancagem e Liquidação",
    "heroLead": "Interrompa o impulso de depositar por vingança após perdas com psicologia comportamental local (não é aconselhamento financeiro).",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "90s-Reset bei Hebel-Panik & Liquidations-Schock | DopaBrain",
    "heroTitle": "90s-Reset bei Hebel-Panik & Liquidations-Schock",
    "heroLead": "Stoppe Rache-Einzahlungen nach starken Kursverlusten mit Verhaltenspsychologie – 100 % lokal, keine Finanzberatung.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Reset 90s Choc de Liquidation & Effet de Levier | DopaBrain",
    "heroTitle": "Reset 90s Choc de Liquidation & Effet de Levier",
    "heroLead": "Bloquez l’envie de redéposer sous le choc après une chute grâce à la psychologie comportementale (aucun conseil financier).",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Сброс паники после ликвидации и плеча за 90 сек | DopaBrain",
    "heroTitle": "Сброс паники после ликвидации и плеча за 90 сек",
    "heroLead": "Остановите импульс срочно пополнить счёт после убытка с помощью локального протокола поведенческой психологии.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लीवरेज व लिक्विडेशन पैनिक 90-सेकंड काल्म रीसेट | DopaBrain",
    "heroTitle": "लीवरेज व लिक्विडेशन पैनिक 90-सेकंड काल्म रीसेट",
    "heroLead": "नुकसान के बाद तुरंत और पैसे डालने के आवेग को रोकें और 90 सेकंड में मन शांत करें (वित्तीय सलाह नहीं)।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset 90 Detik Panik Leverage & Likuidasi | DopaBrain",
    "heroTitle": "Reset 90 Detik Panik Leverage & Likuidasi",
    "heroLead": "Hentikan impuls deposit balas dendam setelah rugi besar lewat psikologi perilaku lokal (bukan saran finansial).",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kaldıraç & Likidasyon Paniği 90 Sn Sakinleştirici | DopaBrain",
    "heroTitle": "Kaldıraç & Likidasyon Paniği 90 Sn Sakinleştirici",
    "heroLead": "Sert düşüş sonrası intikam yatırımı dürtüsünü davranış psikolojisiyle durdurun (yatırım tavsiyesi değildir).",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "revenge_deposit",
    "en": "Revenge-Deposit Urge — Feeling compelled to transfer fresh cash right now to win it back",
    "ko": "복구 입금 충동 — 지금 바로 계좌에서 돈을 더 넣어 오늘 안에 만회하고 싶음"
  },
  {
    "id": "somatic_shock",
    "en": "Physical Adrenaline Spike — Tight chest, shallow breathing, or shaky hands staring at red PnL",
    "ko": "신체 쇼크 반응 — 빨간 손익창을 보며 가슴이 답답하고 숨이 얕아지며 손이 떨림"
  },
  {
    "id": "leverage_escalation",
    "en": "Leverage Escalation — Thinking higher leverage is the only shortcut back to break-even",
    "ko": "배율 상승 유혹 — 원금 회복을 위해 배율을 더 높여야 할 것 같은 위험한 조급함"
  },
  {
    "id": "shame_isolation",
    "en": "Secrecy & Shame Spiral — Hiding the screen and spiraling alone instead of stepping outside",
    "ko": "고립·자책 루프 — 아무에게도 말하지 못하고 어두운 방에서 혼자 화면만 노려봄"
  },
  {
    "id": "sleep_destruction",
    "en": "Overnight Watch — Sacrificing sleep to stare at 24/7 funding rates and liquidation levels",
    "ko": "밤샘 차트 감시 — 잠을 포기하고 새벽 내내 펀딩비와 청산가만 계산함"
  }
];
  var TIERS = {
  "low": {
    "enT": "Acute Sympathetic Shock — Close the Exchange for 24 Hours & Protect Cash",
    "koT": "급성 교감신경 쇼크 — 지금 즉시 거래소를 24시간 닫고 현금부터 지키세요",
    "enD": "Loss-aversion neuroscience shows acute financial shock impairs prefrontal risk calculation for hours. The highest-EV move right now is zero transfers and physical nervous-system downshift.",
    "koD": "신경경제학 연구상 급격한 손실 쇼크 직후 몇 시간 동안은 전전두엽의 위험 계산 능력이 마비됩니다. 지금 가장 가치 있는 결정은 추가 입금 0원, 화면 종료, 신체 진정입니다.",
    "enS": "\"Today’s loss is already sunk. I refuse to let an adrenaline-hijacked hour steal next month’s peace or savings.\"",
    "koS": "\"이미 지나간 손실은 오늘로 멈춘다. 아드레날린에 휩쓸린 1시간에게 다음 달의 평온과 생활비까지 내주지 않는다.\"",
    "enL": [
      "Lock bank-to-exchange transfers for 24 hours immediately.",
      "Leave the screen, splash cold water on your face, and walk 10 minutes without your phone.",
      "Eat real food and get 7+ hours of sleep before reviewing anything in daylight."
    ],
    "koL": [
      "지금 당장 거래소 입금 앱을 24시간 닫고 이체 충동을 차단하세요.",
      "화면에서 벗어나 찬물로 세수하고 스마트폰 없이 10분간 걸으세요.",
      "따뜻한 식사와 7시간 숙면 후 내일 밝은 낮에 차분히 돌아보세요."
    ]
  },
  "mid": {
    "enT": "Elevated Volatility Stress — Step Back From 1-Min Ticks & Lower Stimulation",
    "koT": "변동성 스트레스 과다 — 실시간 호가창에서 물러나 자극을 낮추세요",
    "enD": "You still have control, but rapid PnL swings are draining cognitive bandwidth and inviting impulsive sizing.",
    "koD": "아직 통제력은 남아 있지만 실시간 손익 숫자에 주의력이 과도하게 소모되고 있습니다.",
    "enS": "\"No single candle defines my year. Calm clarity beats frantic screen time.\"",
    "koS": "\"단 하나의 캔들이 내 1년을 결정하지 않는다. 차분한 판단이 밤샘 화면 감시를 이긴다.\"",
    "enL": [
      "Mute liquidation-alert bots and Telegram hype groups tonight.",
      "Take 5 slow physiological sighs before touching any app.",
      "Remember: this is an educational behavioral tool, not financial advice."
    ],
    "koL": [
      "오늘 밤 시세 급등락 알림과 자극적 리딩·커뮤니티 방을 뮤트하세요.",
      "앱을 다시 열기 전 생리적 한숨 호흡을 5회 진행하세요.",
      "참고: 본 도구는 행동심리 자기성찰 도구이며 투자 자문이 아닙니다."
    ]
  },
  "high": {
    "enT": "Grounded Composure — Protecting Mind & Boundaries",
    "koT": "안정적 평정심 — 감정과 자산을 건강한 경계 안에서 지키고 있습니다",
    "enD": "You are keeping healthy distance from market drama and protecting your sleep and daily routine.",
    "koD": "시장 소음과 거리를 두고 수면과 일상 루틴을 건강하게 지켜내고 있습니다.",
    "enS": "\"My peace of mind is my most valuable asset.\"",
    "koS": "\"나의 평온한 일상과 판단력이 가장 소중한 자산이다.\"",
    "enL": [
      "Keep strict offline hours after 10 PM.",
      "Spend 20 minutes on a non-screen physical activity today.",
      "Review decisions only when calm and well-rested."
    ],
    "koL": [
      "밤 10시 이후 차트 오프라인 원칙을 계속 유지하세요.",
      "오늘 20분간 화면 없는 산책이나 가벼운 운동으로 환기하세요.",
      "충분히 쉰 맑은 상태에서만 중요한 계획을 점검하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_leverage_panic_v1";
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
      window.gtag('event', "leverage_panic_reset_complete", { tool_slug: "altcoin-leverage-liquidation-panic-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/altcoin-leverage-liquidation-panic-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "altcoin-leverage-liquidation-panic-reset", filename: "dopabrain-altcoin-leverage-liquidation-panic-reset-card.png",
        badge: "BEHAVIORAL FINANCE PSYCHOLOGY • LIQUIDATION & MARGIN-SHOCK GROUNDING", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#f59e0b", accent2: "#ef4444"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();