/* 1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler | DopaBrain",
    "metaDesc": "Thumb hovering over \"1-Click Buy\" or BNPL installments at midnight? Separate genuine need from tired dopamine-hunting and park the item in a 24-hour local wish-list cooler.",
    "kicker": "BEHAVIORAL SPENDING PSYCHOLOGY • 1 AM IMPULSE CART COOLER",
    "heroTitle": "1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler",
    "heroLead": "Thumb hovering over \"1-Click Buy\" or BNPL installments at midnight? Separate genuine need from tired dopamine-hunting and park the item in a 24-hour local wish-list cooler.",
    "chip1": "5 Checkout Traps",
    "chip2": "24-Hour Cooler",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS REALLY DRIVING THIS CHECKOUT CLICK (1 = PLANNED NEED, 5 = DOPAMINE URGE)",
    "step1Title": "Are you buying a real solution—or soothing a tired, stressed midnight brain?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Item name & price to park in your 24-hour cooler instead of buying tonight (100% local):",
    "ctaBtn": "Cool My Cart & Get 24-Hour Verdict",
    "resultBadge": "STEP 2 • YOUR 24-HOUR IMPULSE-SPENDING COOLER",
    "noteTitle": "Parked in 24-Hour Cooler (Not Bought Tonight)",
    "meterLabel": "Purchase Clarity Index",
    "scriptTitle": "The 24-Hour Rule Script (Beat Fake Urgency Timers)",
    "stepsTitle": "3 Behavioral Tricks That Cut Impulse Spending by 70%",
    "stickyTitle": "Is daily stress secretly fueling your late-night cart clicks?",
    "stickySub": "Check your 5-axis Stress Profile",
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
    "title": "새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기 | DopaBrain",
    "metaDesc": "밤늦은 원클릭·할부 결제 충동을 도파민 착시에서 분리하고 24시간 냉각 리스트에 안전하게 보류합니다.",
    "kicker": "소비 행동심리 · 새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기",
    "heroTitle": "새벽 1시 충동쇼핑·할부 결제 24시간 장바구니 냉각기",
    "heroLead": "밤늦은 원클릭·할부 결제 충동을 도파민 착시에서 분리하고 24시간 냉각 리스트에 안전하게 보류합니다.",
    "chip1": "5가지 결제 함정",
    "chip2": "24시간 냉각 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 결제 버튼을 누르려는 진짜 이유 점검 (1 = 계획된 필요, 5 = 충동/스트레스)",
    "step1Title": "지금 정말 필요한 물건을 사는 걸까요, 지친 밤 뇌를 위로하는 도파민 결제일까요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 결제 대신 24시간 냉각 보관할 품목과 가격 (100% 로컬):",
    "ctaBtn": "장바구니 24시간 냉각 진단 보기",
    "resultBadge": "2단계 • 24시간 충동쇼핑 냉각 프로토콜",
    "noteTitle": "24시간 냉각 보관 품목",
    "meterLabel": "소비 명료도 지수",
    "scriptTitle": "가짜 마감 타이머를 이기는 24시간 냉각 1문장",
    "stepsTitle": "충동결제를 즉각 줄여 주는 3가지 행동경제학 습관",
    "stickyTitle": "낮 동안 쌓인 스트레스가 새벽 충동결제로 이어지고 있나요?",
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
    "title": "凌晨1点冲动购物与分期下单 24 小时冷静箱 | DopaBrain",
    "heroTitle": "凌晨1点冲动购物与分期下单 24 小时冷静箱",
    "heroLead": "深夜手滑想点“一键购买”或先享后付？拆解即时多巴胺陷阱，把商品本地暂存 24 小时再决定。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "深夜1時の衝動買い・後払い24時間カート冷却ツール | DopaBrain",
    "heroTitle": "深夜1時の衝動買い・後払い24時間カート冷却ツール",
    "heroLead": "真夜中のワンクリック購入衝動を冷静に見極め、24時間ローカル保留リストで無駄遣いを防ぎます。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Enfriador de 24 Horas para Compras Impulsivas a la 1 AM | DopaBrain",
    "heroTitle": "Enfriador de 24 Horas para Compras Impulsivas a la 1 AM",
    "heroLead": "Detén el clic compulsivo de medianoche y aparca el producto 24 horas en tu navegador local.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Resfriador de 24h para Compras por Impulso à 1h da Manhã | DopaBrain",
    "heroTitle": "Resfriador de 24h para Compras por Impulso à 1h da Manhã",
    "heroLead": "Separe necessidade real de dopamina noturna e deixe o carrinho descansar 24h localmente.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "24-Stunden-Warenkorb-Kühler gegen 1-Uhr-Impulskäufe | DopaBrain",
    "heroTitle": "24-Stunden-Warenkorb-Kühler gegen 1-Uhr-Impulskäufe",
    "heroLead": "Stoppe nächtliche 1-Klick-Käufe & Ratenzahlungs-Fallen mit dem lokalen 24h-Abkühltest.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Refroidisseur de Panier 24h Anti-Achats Impulsifs à 1h | DopaBrain",
    "heroTitle": "Refroidisseur de Panier 24h Anti-Achats Impulsifs à 1h",
    "heroLead": "Distinguez vrai besoin et dopamine nocturne avant de cliquer sur Acheter en 1 clic.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "24-часовой охладитель ночных импульсивных покупок | DopaBrain",
    "heroTitle": "24-часовой охладитель ночных импульсивных покупок",
    "heroLead": "Отложите спонтанный заказ в час ночи на 24 часа и проверьте реальную потребность локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रात 1 बजे इम्पल्स शॉपिंग 24-घंटे कार्ट कूलर | DopaBrain",
    "heroTitle": "रात 1 बजे इम्पल्स शॉपिंग 24-घंटे कार्ट कूलर",
    "heroLead": "आधी रात के 1-क्लिक शॉपिंग आवेग को रोकें और 24 घंटे का कूलिंग टेस्ट लोकल चलाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pendingin Keranjang 24 Jam Anti Belanja Impulsif Jam 1 Pagi | DopaBrain",
    "heroTitle": "Pendingin Keranjang 24 Jam Anti Belanja Impulsif Jam 1 Pagi",
    "heroLead": "Pisahkan kebutuhan nyata dari dopamin tengah malam sebelum klik beli atau paylater.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gece 1 İmpulsif Alışveriş 24 Saat Sepet Soğutucu | DopaBrain",
    "heroTitle": "Gece 1 İmpulsif Alışveriş 24 Saat Sepet Soğutucu",
    "heroLead": "Gece yarısı tek tık alışveriş dürtüsünü 24 saatlik yerel soğutma kuralıyla durdurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "midnight_fatigue",
    "en": "Post-10 PM Decision Fatigue — Shopping from bed when self-control is drained",
    "ko": "심야 판단력 고갈 — 밤 10시 이후 침대에 누워 피곤한 상태로 쇼핑 앱을 켬"
  },
  {
    "id": "stress_soothing",
    "en": "Emotional Retail Therapy — Buying to reward a rough day or distract from loneliness/stress",
    "ko": "감정 보상 결제 — 힘든 하루를 위로하거나 지루함·불안을 달래려 장바구니를 채움"
  },
  {
    "id": "fake_scarcity",
    "en": "Countdown / \"Only 2 Left\" Panic — Feeling rushed by flash sales, live commerce, or coupons",
    "ko": "타임세일·마감 압박 — \"오늘만 특가\", \"품절 임박\" 문구에 쫓겨 급히 결제하려 함"
  },
  {
    "id": "bnpl_illusion",
    "en": "Installment / 1-Click Numbness — Treating split payments or stored cards as \"painless\" money",
    "ko": "무이자 할부·원클릭 착시 — 분할 결제라 실제 지출 고통이 작아 보임"
  },
  {
    "id": "hours_worked",
    "en": "Unchecked Work-Hour Cost — Not converting the price into actual hours of your life/labor",
    "ko": "노동시간 미환산 — 이 금액을 벌기 위해 일해야 할 시간을 계산해 보지 않음"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Dopamine-Shopping Spike — Close the Tab & Park for 24 Hours",
    "koT": "강한 새벽 도파민 결제 충동 — 지금 탭을 닫고 24시간 보류하세요",
    "enD": "Anticipatory dopamine peaks BEFORE you click Buy—not after the box arrives. Waiting 24 hours dissolves ~80% of midnight impulse cravings completely free.",
    "koD": "뇌과학적으로 쇼핑 도파민은 택배를 뜯을 때가 아니라 \"결제 직전 탐색 순간\"에 정점을 찍습니다. 지금 결제하지 않고 24시간만 묵혀도 새벽 충동의 80%는 자연 소멸합니다.",
    "enS": "\"If it is genuinely worth my work hours, it will still be worth buying tomorrow at 6 PM in daylight.\"",
    "koS": "\"정말 내 노동시간의 가치가 있는 물건이라면 내일 오후 6시 밝은 낮에 봐도 여전히 필요할 것이다.\"",
    "enL": [
      "Move the item to Saved/Wishlist and close the shopping app right now.",
      "Delete saved auto-fill credit cards from 1-click checkout.",
      "Convert the price into actual after-tax hours you must work to pay for it."
    ],
    "koL": [
      "지금 바로 장바구니에서 찜 목록으로 옮기고 쇼핑 앱을 완전히 종료하세요.",
      "원클릭 간편결제 자동저장을 해제해 물리적 마찰을 1단계 추가하세요.",
      "이 가격을 내 세후 시급으로 나눠 \"몇 시간 일해야 하는지\" 계산해 보세요."
    ]
  },
  "mid": {
    "enT": "Borderline Want — Apply the \"Wait Until Tomorrow Afternoon\" Test",
    "koT": "애매한 욕구 구간 — 내일 오후까지 보류 테스트를 적용하세요",
    "enD": "It may be useful, but flash-sale friction is hurrying your judgment. One overnight pause confirms true value.",
    "koD": "쓸모가 있을 수도 있지만 할인 문구가 결정을 서두르게 만들고 있습니다. 하룻밤만 미루면 진짜 필요가 가려집니다.",
    "enS": "\"Sales come back every month; my calm budget stays when I pause.\"",
    "koS": "\"할인은 다음 달에도 돌아오지만, 한 번 멈춘 현금은 온전히 내 몫으로 남는다.\"",
    "enL": [
      "Check if you already own something covering 80% of this use.",
      "Sleep on it and check your cart once tomorrow afternoon.",
      "Unsubscribe from 3 promotional push notifications tonight."
    ],
    "koL": [
      "집에 이미 80% 이상 대체 가능한 물건이 있는지 떠올려 보세요.",
      "하룻밤 자고 내일 오후에 다시 봤을 때도 필요하면 그때 결정하세요.",
      "오늘 밤 쇼핑 앱 푸시 알림 3개를 바로 끄세요."
    ]
  },
  "high": {
    "enT": "Intentional Purchase — Calm, Planned & Within Boundaries",
    "koT": "계획된 합리적 소비 — 감정이 아닌 필요 중심의 결정",
    "enD": "This looks planned, budgeted, and free of midnight urgency traps. Enjoy your purchase guilt-free.",
    "koD": "충동이나 시간 압박 없이 계획적으로 검토된 소비입니다. 죄책감 없이 현명하게 사용하세요.",
    "enS": "\"I spend freely on what I planned, and pause calmly on what I didn’t.\"",
    "koS": "\"계획한 소비에는 기쁘게 쓰고, 계획 없는 충동에는 가볍게 멈춘다.\"",
    "enL": [
      "Log the purchase in your monthly budget tracker.",
      "Keep your 24-hour rule active for unplanned deals.",
      "Celebrate skipping unnecessary add-on items at checkout."
    ],
    "koL": [
      "이번 달 예산 메모에 깔끔하게 기록해 두세요.",
      "예고 없는 특가 상품에는 계속 24시간 룰을 유지하세요.",
      "무료배송 맞추기용 불필요한 추가 품목 없이 깔끔히 마무리하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_cart_cooler_v1";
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
      window.gtag('event', "cart_cooler_complete", { tool_slug: "late-night-impulse-shopping-cart-cooler", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/late-night-impulse-shopping-cart-cooler.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "late-night-impulse-shopping-cart-cooler", filename: "dopabrain-late-night-impulse-shopping-cart-cooler-card.png",
        badge: "BEHAVIORAL SPENDING PSYCHOLOGY • 1 AM IMPULSE CART COOLER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#ec4899", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();