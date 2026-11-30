/* Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker | DopaBrain",
    "metaDesc": "Said \"just one more video\" 45 minutes ago and now your thumb won’t stop? Break the variable-reward dopamine trance in 90 seconds with a physical exit cue locally.",
    "kicker": "DIGITAL DOPAMINE RESET • 2 AM SHORT-FORM TRANCE BREAKER",
    "heroTitle": "Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker",
    "heroLead": "Said \"just one more video\" 45 minutes ago and now your thumb won’t stop? Break the variable-reward dopamine trance in 90 seconds with a physical exit cue locally.",
    "chip1": "5 Scroll Hooks",
    "chip2": "90s Physical Exit",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHAT LOCKED YOUR THUMB INTO AUTO-SCROLL (1 = LOW, 5 = TRANCE)",
    "step1Title": "Why is stopping this short-form feed feeling weirdly impossible right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact 10-second physical action I will do right after closing this screen (100% local):",
    "ctaBtn": "Break My Scroll Trance Now",
    "resultBadge": "STEP 2 • YOUR 90-SECOND VARIABLE-REWARD PATTERN INTERRUPT",
    "noteTitle": "My 10-Second Exit Move",
    "meterLabel": "Scroll-Exit Control Index",
    "scriptTitle": "Anti-Algorithm Reality Cue (The Next Clip Won’t Satisfy Either)",
    "stepsTitle": "3 Physical Pattern Interrupts That Beat Infinite Feeds Fast",
    "stickyTitle": "Discover what hooks your brain’s reward & novelty loops",
    "stickySub": "Take the free Dopamine Type Test",
    "stickyBtn": "Dopamine Type →",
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
    "title": "새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기 | DopaBrain",
    "metaDesc": "\"딱 하나만 더\" 하다 1시간을 날리는 숏폼 무한 스크롤 최면을 90초 물리적 인터럽트로 끊어 냅니다.",
    "kicker": "디지털 도파민 리셋 · 새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기",
    "heroTitle": "새벽 2시 릴스·쇼츠·틱톡 숏폼 트랜스 90초 탈출기",
    "heroLead": "\"딱 하나만 더\" 하다 1시간을 날리는 숏폼 무한 스크롤 최면을 90초 물리적 인터럽트로 끊어 냅니다.",
    "chip1": "5가지 숏폼 훅",
    "chip2": "90초 물리적 탈출",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 엄지손가락을 숏폼에 묶어 둔 훅 점검 (1 = 낮음, 5 = 완전 몰입)",
    "step1Title": "지금 \"딱 하나만 더\" 하면서 숏폼을 끄지 못하는 진짜 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이 화면을 닫고 10초 안에 실행할 물리적 행동 1가지 (100% 로컬):",
    "ctaBtn": "90초 숏폼 트랜스 탈출 플랜 보기",
    "resultBadge": "2단계 • 90초 숏폼 도파민 루프 물리적 차단 프로토콜",
    "noteTitle": "10초 물리적 탈출 동작",
    "meterLabel": "스크롤 주도권 지수",
    "scriptTitle": "알고리즘 최면을 깨는 1문장 현실 자각",
    "stepsTitle": "무한 스크롤을 90초 만에 끊는 3단계 물리적 인터럽트",
    "stickyTitle": "내 뇌가 왜 유독 숏폼·새 자극에 약한지 도파민 성향을 확인해 볼까요?",
    "stickySub": "무료 도파민 유형 테스트 바로가기",
    "stickyBtn": "도파민 유형 →",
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
    "title": "凌晨2点短视频刷屏催眠90秒逃脱器 | DopaBrain",
    "heroTitle": "凌晨2点短视频刷屏催眠90秒逃脱器",
    "heroLead": "说了“最后一个视频”却停不下来？用90秒物理中断法打破变比率多巴胺循环。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "深夜2時のショート動画無限スクロール90秒脱出機 | DopaBrain",
    "heroTitle": "深夜2時のショート動画無限スクロール90秒脱出機",
    "heroLead": "「あと1本だけ」が止まらない夜に、物理的パターン遮断で90秒でスマホを置くプロトコル。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Rompe-Trance de Reels/TikTok a las 2 AM (90s) | DopaBrain",
    "heroTitle": "Rompe-Trance de Reels/TikTok a las 2 AM (90s)",
    "heroLead": "¿Dijiste \"solo un video más\" hace 45 minutos? Corta el bucle de dopamina en 90 segundos.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Quebra-Transe de Reels/TikTok às 2h da Manhã (90s) | DopaBrain",
    "heroTitle": "Quebra-Transe de Reels/TikTok às 2h da Manhã (90s)",
    "heroLead": "Disse \"só mais um vídeo\" há 45 minutos? Interrompa o loop de dopamina em 90 segundos.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "2-Uhr-Kurzvideo-Scroll-Trance-Stopper (90s) | DopaBrain",
    "heroTitle": "2-Uhr-Kurzvideo-Scroll-Trance-Stopper (90s)",
    "heroLead": "„Nur noch ein Reel“ vor 45 Minuten? Durchbrich die Dopamin-Schleife lokal in 90 Sekunden.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Coupe-Transe Reels/TikTok 2h du Matin (90s) | DopaBrain",
    "heroTitle": "Coupe-Transe Reels/TikTok 2h du Matin (90s)",
    "heroLead": "« Encore une dernière vidéo » il y a 45 minutes ? Brisez la transe dopaminergique en 90 secondes.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Выход из транса Reels/TikTok в 2 часа ночи за 90с | DopaBrain",
    "heroTitle": "Выход из транса Reels/TikTok в 2 часа ночи за 90с",
    "heroLead": "«Ещё одно видео» длится уже 45 минут? Прервите дофаминовую петлю физическим сбросом.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रात 2 बजे रील्स/शॉर्ट्स स्क्रॉल-ट्रांस 90-सेकंड ब्रेकर | DopaBrain",
    "heroTitle": "रात 2 बजे रील्स/शॉर्ट्स स्क्रॉल-ट्रांस 90-सेकंड ब्रेकर",
    "heroLead": "\"बस एक और वीडियो\" लूप को 90 सेकंड के फिजिकल इंटरप्ट से लोकल तोड़ें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemutus Trans Scroll Reels/TikTok Jam 2 Pagi (90d) | DopaBrain",
    "heroTitle": "Pemutus Trans Scroll Reels/TikTok Jam 2 Pagi (90d)",
    "heroLead": "Bilang \"satu video lagi\" sejak 45 menit lalu? Putus jebakan dopamin dalam 90 detik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gece 2 Reels/TikTok Kaydırma Transı 90sn Kırıcı | DopaBrain",
    "heroTitle": "Gece 2 Reels/TikTok Kaydırma Transı 90sn Kırıcı",
    "heroLead": "45 dakika önce \"son bir video\" dediniz mi? 90 saniyelik fiziksel kesintiyle ekranı kapatın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "slot_machine_next",
    "en": "Slot-Machine Anticipation — Swiping past 6 mediocre clips chasing 1 great dopamine hit",
    "ko": "슬롯머신 기대감 — 별로인 영상 6개를 넘기며 \"다음엔 대박 재밌는 거\"를 계속 찾음"
  },
  {
    "id": "revenge_me_time",
    "en": "Revenge Bedtime Freedom — Refusing to sleep because daytime felt controlled by obligations",
    "ko": "보복성 자유 시간 — 낮에 내 시간이 없었던 억울함에 잠을 미루며 폰을 놓지 못함"
  },
  {
    "id": "zombie_numbness",
    "en": "Zombie Dissociation — Not even enjoying the clips anymore, just numbing exhaustion",
    "ko": "좀비 멍때리기 — 솔직히 재미도 없는데 끄고 자는 전환 자체가 귀찮아서 계속 넘김"
  },
  {
    "id": "cliffhanger_hook",
    "en": "3-Second Hook Trap — Getting pulled into Part 2 drama, rankings, or shocking endings",
    "ko": "3초 훅·2편 낚시 — 자극적인 도입부나 결말 궁금증에 계속 붙잡힘"
  },
  {
    "id": "hand_proximity",
    "en": "Pillow-Edge Reach — Phone sitting 10 cm from your face in pitch darkness",
    "ko": "침대 위 초근접 — 어두운 방에서 스마트폰이 얼굴 10cm 앞에 놓여 있음"
  }
];
  var TIERS = {
  "low": {
    "enT": "Deep Scroll Trance — Use a 5-4-3-2-1 Physical Stand-Up & Flip Phone Face-Down Now",
    "koT": "깊은 숏폼 트랜스 — 의지로 끄려 하지 말고 5초 카운트 후 몸부터 일으키세요",
    "enD": "Infinite feeds exploit variable-ratio reinforcement so your brain never receives a \"stopping cue\" (unlike the end of a book chapter). Only a physical pattern interrupt—putting the screen face-down and standing up—breaks the trance.",
    "koD": "무한 숏폼은 책의 한 챕터처럼 \"끝 신호\"가 없도록 설계되어 뇌가 스스로 멈추지 못합니다. 생각을 바꾸려 하지 말고 5-4-3-2-1을 세며 화면을 뒤집고 물리적으로 자리에서 일어나는 것이 유일한 해법입니다.",
    "enS": "\"The next 15-second clip will not give me the satisfaction the last 40 clips didn’t. Phone face-down on 3... 2... 1.\"",
    "koS": "\"방금 본 40개 영상이 채워 주지 못한 만족감을 다음 15초 영상이 줄 리 없다. 셋, 둘, 하나에 화면을 뒤집는다.\"",
    "enL": [
      "Count 5-4-3-2-1 out loud, lock your phone, and place it face-down out of arm’s reach.",
      "Switch on Grayscale / Sleep Focus right now so colors lose their slot-machine pull.",
      "Take 3 deep exhales in the dark and let your eyes rest—tomorrow morning’s energy starts now."
    ],
    "koL": [
      "속으로 5-4-3-2-1을 세고 잠금 버튼을 누른 뒤 팔이 닿지 않는 곳에 뒤집어 두세요.",
      "지금 바로 흑백 모드(수면 집중 모드)를 켜서 화면의 시각적 유혹을 없애세요.",
      "불을 끄고 길게 3번 내쉬며 눈을 감으세요—내일 아침 컨디션이 지금 결정됩니다."
    ]
  },
  "mid": {
    "enT": "Mild Drift — Add a Hard Stopping Cue & Move Charger Across the Room",
    "koT": "가벼운 숏폼 끌림 — 충전기를 침대 밖으로 옮겨 종료 신호를 만드세요",
    "enD": "You caught the loop early. One tiny friction change tonight saves 45 minutes of sleep.",
    "koD": "루프를 일찍 알아차렸습니다. 오늘 밤 충전 위치 하나만 바꿔도 45분의 숙면을 지킵니다.",
    "enS": "\"I choose deep rest over endless borrowed novelty tonight.\"",
    "koS": "\"오늘 밤은 끝없는 남의 자극 대신 내 깊은 휴식을 선택한다.\"",
    "enL": [
      "Set an automatic 15-min app timer for short-form apps.",
      "Swap the last 10 minutes before sleep for audio-only or paper.",
      "Plug your phone charger outside arm’s reach tonight."
    ],
    "koL": [
      "숏폼 앱에 15분 자동 시간 제한을 걸어 두세요.",
      "취침 전 마지막 10분은 화면 없는 오디오나 종이책으로 바꾸세요.",
      "오늘 밤 충전기를 침대에서 2걸음 떨어진 곳에 꽂으세요."
    ]
  },
  "high": {
    "enT": "High Digital Sovereignty — You Control the Screen",
    "koT": "높은 디지털 주권 — 알고리즘 위에서 시간을 통제하고 있습니다",
    "enD": "You notice algorithmic hooks early and exit cleanly without losing your evening.",
    "koD": "알고리즘 훅을 빠르게 알아차리고 원할 때 깔끔하게 빠져나오고 있습니다.",
    "enS": "\"My attention is too valuable to rent out for free at 2 AM.\"",
    "koS": "\"내 주의력은 새벽 2시에 공짜로 내어 주기엔 너무 귀한 자산이다.\"",
    "enL": [
      "Keep your phone-free bedroom boundary.",
      "Enjoy intentional long-form stories instead of random feeds.",
      "Celebrate waking up rested."
    ],
    "koL": [
      "침실 밖 충전 경계를 꾸준히 유지하세요.",
      "무작위 피드 대신 내가 고른 긴 호흡의 콘텐츠를 즐기세요.",
      "개운하게 깨어나는 아침을 스스로 칭찬하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_shortform_2am_v1";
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
      window.gtag('event', "shortform_2am_complete", { tool_slug: "shortform-2am-scroll-trance-breaker", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/shortform-2am-scroll-trance-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "shortform-2am-scroll-trance-breaker", filename: "dopabrain-shortform-2am-scroll-trance-breaker-card.png",
        badge: "DIGITAL DOPAMINE RESET • 2 AM SHORT-FORM TRANCE BREAKER", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#0ea5e9", accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();