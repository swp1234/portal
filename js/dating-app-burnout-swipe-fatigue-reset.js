/* Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset | DopaBrain",
    "metaDesc": "Numb from endless swiping, dry \"hey\" chats, and algorithm rejection loops? Diagnose choice-overload burnout and build a joyful 7-day dating-app reset locally.",
    "kicker": "MODERN DATING WELLBEING • SWIPE FATIGUE & APP BURNOUT RESET",
    "heroTitle": "Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset",
    "heroLead": "Numb from endless swiping, dry \"hey\" chats, and algorithm rejection loops? Diagnose choice-overload burnout and build a joyful 7-day dating-app reset locally.",
    "chip1": "5 Burnout Loops",
    "chip2": "7-Day App Pause",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DATING-APP FATIGUE SIGNALS (1 = FRESH, 5 = BURNED OUT)",
    "step1Title": "Has looking for connection turned into an exhausting, cynical second job?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One offline real-world place or hobby I genuinely enjoy showing up to (100% local):",
    "ctaBtn": "Audit My Swipe Fatigue & Get 7-Day Reset",
    "resultBadge": "STEP 2 • YOUR DATING-APP RECOVERY & ENERGY RESET",
    "noteTitle": "My Real-World Joy Anchor",
    "meterLabel": "Dating Energy & Warmth",
    "scriptTitle": "App-Pause Mantra (Quality Over Algorithmic Volume)",
    "stepsTitle": "3 Research-Backed Moves to Cure Swipe Fatigue",
    "stickyTitle": "Know what secure connection actually feels like for your type",
    "stickySub": "Free Attachment Style Test",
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
    "title": "소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋 | DopaBrain",
    "metaDesc": "끝없는 스와이프와 스몰톡 피로·냉소주의를 진단하고 건강한 7일 앱 휴식·저자극 규칙을 설계합니다.",
    "kicker": "현대 연애 심리 · 소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋",
    "heroTitle": "소개팅 앱 번아웃·스와이프 피로 & 거절감 7일 리셋",
    "heroLead": "끝없는 스와이프와 스몰톡 피로·냉소주의를 진단하고 건강한 7일 앱 휴식·저자극 규칙을 설계합니다.",
    "chip1": "5가지 앱 번아웃",
    "chip2": "7일 휴식 설계",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 소개팅 앱 피로도와 번아웃 신호 점검 (1 = 여유, 5 = 완전 소진)",
    "step1Title": "인연을 찾는 시간이 설렘 대신 냉소적이고 지치는 야근처럼 느껴지고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앱 대신 오프라인에서 즐겁게 에너지를 채울 취미·공간 1곳 (100% 로컬):",
    "ctaBtn": "앱 번아웃 진단 & 7일 리셋 보기",
    "resultBadge": "2단계 • 소개팅 앱 피로 회복 & 에너지 리셋 플랜",
    "noteTitle": "나의 오프라인 에너지 공간",
    "meterLabel": "연애 에너지·여유 지수",
    "scriptTitle": "알고리즘 피로에서 벗어나는 1문장 기준",
    "stepsTitle": "스와이프 피로와 냉소를 씻어내는 3단계 전략",
    "stickyTitle": "지치는 스와이프 대신 내 애착유형에 맞는 건강한 연애 패턴을 알아볼까요?",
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
    "title": "交友软件倦怠、划屏疲劳与拒绝感 7 天重置 | DopaBrain",
    "heroTitle": "交友软件倦怠、划屏疲劳与拒绝感 7 天重置",
    "heroLead": "无休止划屏和尬聊让你麻木疲惫？本地评估选择过载倦怠并制定 7 天恢复计划。",
    "back": "← Wellness Lab"
  },
  "ja": {
    "title": "マッチングアプリ疲れ・スワイプ疲労7日間リセット診断 | DopaBrain",
    "heroTitle": "マッチングアプリ疲れ・スワイプ疲労7日間リセット診断",
    "heroLead": "終わらないスワイプと定型文メッセージの消耗を整理し、7日間の休息と健全ルールを設計します。",
    "back": "← Wellness Lab"
  },
  "es": {
    "title": "Reset de Agotamiento por Apps de Citas y Fatiga de Swipe | DopaBrain",
    "heroTitle": "Reset de Agotamiento por Apps de Citas y Fatiga de Swipe",
    "heroLead": "Diagnostica la sobrecarga de opciones y crea una pausa saludable de 7 días localmente.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Reset de Burnout de Apps de Namoro e Fadiga de Swipe | DopaBrain",
    "heroTitle": "Reset de Burnout de Apps de Namoro e Fadiga de Swipe",
    "heroLead": "Recupere a leveza após excesso de matches rasos com um plano local de 7 dias.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Dating-App-Burnout & Swipe-Müdigkeit 7-Tage-Reset | DopaBrain",
    "heroTitle": "Dating-App-Burnout & Swipe-Müdigkeit 7-Tage-Reset",
    "heroLead": "Erkenne Auswahl-Überforderung und starte eine entspannte 7-Tage-App-Pause im Browser.",
    "back": "← Wellness Lab"
  },
  "fr": {
    "title": "Reset Burn-out des Apps de Rencontre & Fatigue du Swipe | DopaBrain",
    "heroTitle": "Reset Burn-out des Apps de Rencontre & Fatigue du Swipe",
    "heroLead": "Identifiez la surcharge de choix et planifiez une pause apaisante de 7 jours en local.",
    "back": "← Wellness Lab"
  },
  "ru": {
    "title": "Сброс выгорания от дейтинг-приложений за 7 дней | DopaBrain",
    "heroTitle": "Сброс выгорания от дейтинг-приложений за 7 дней",
    "heroLead": "Оцените усталость от свайпов и соберите спокойный план перезагрузки локально.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डेटिंग ऐप बर्नआउट और स्वाइप थकान 7-दिन रीसेट | DopaBrain",
    "heroTitle": "डेटिंग ऐप बर्नआउट और स्वाइप थकान 7-दिन रीसेट",
    "heroLead": "लगातार स्वाइपिंग और चैट थकान से बाहर निकलने का 7-दिन का लोकल प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Burnout Aplikasi Kencan & Lelah Swipe 7 Hari | DopaBrain",
    "heroTitle": "Reset Burnout Aplikasi Kencan & Lelah Swipe 7 Hari",
    "heroLead": "Atasi kelelahan swipe dan obrolan hambar dengan rencana jeda 7 hari secara lokal.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Flört Uygulaması Tükenmişliği & Swipe Yorgunluğu 7 Günlük Reset | DopaBrain",
    "heroTitle": "Flört Uygulaması Tükenmişliği & Swipe Yorgunluğu 7 Günlük Reset",
    "heroLead": "Seçenek yorgunluğunu analiz edin ve 7 günlük sağlıklı mola planı oluşturun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "choice_overload",
    "en": "Paradox of Choice Numbness — Treating real humans like interchangeable shopping profiles",
    "ko": "선택 과부하 마비 — 수백 명의 프로필을 넘기며 사람을 쇼핑몰 상품처럼 느끼게 됨"
  },
  {
    "id": "validation_swipe",
    "en": "Boredom / Ego Swiping — Opening apps at night just for a match dopamine ping, not a real date",
    "ko": "심심풀이·자존감 스와이프 — 실제 만남보다 매칭 알림 도파민을 확인하려고 밤에 앱을 켬"
  },
  {
    "id": "smalltalk_dread",
    "en": "Small-Talk Exhaustion — Dreading repeating the same \"How was your weekend?\" script 12 times",
    "ko": "스몰톡 탈진 — 매번 똑같은 자기소개와 \"주말 잘 보내셨어요?\"를 반복하는 게 너무 지겨움"
  },
  {
    "id": "cynicism_creep",
    "en": "Rising Cynicism — Assuming every new match will flake or disappoint before meeting",
    "ko": "냉소주의 상승 — 만나기도 전에 \"어차피 또 흐지부지되겠지\"라고 미리 방어벽을 침"
  },
  {
    "id": "algorithm_worth",
    "en": "Algorithm Self-Esteem — Letting match counts dictate how attractive or worthy you feel",
    "ko": "알고리즘 자존감 — 매칭 수와 좋아요 개수로 나의 매력을 무의식중에 평가함"
  }
];
  var TIERS = {
  "low": {
    "enT": "Full Dating-App Burnout — Snooze All Profiles for 7 Full Days",
    "koT": "완전한 소개팅 앱 번아웃 — 지금 7일간 프로필을 숨기고 완전히 쉬세요",
    "enD": "Barry Schwartz’s Paradox of Choice research shows endless options slash satisfaction and raise cynicism. A 7-day snooze resets your warmth so you don’t miss a great person while exhausted.",
    "koD": "배리 슈워츠의 선택의 역설 연구처럼 끝없는 선택지는 만족도를 낮추고 냉소만 키웁니다. 지친 상태에선 좋은 사람을 만나도 알아보지 못합니다. 7일 완전 휴식으로 감각부터 되살리세요.",
    "enS": "\"Taking 7 days off the apps is not giving up on love—it is protecting my warmth for someone real.\"",
    "koS": "\"7일간 앱을 쉬는 건 연애 포기가 아니라, 진짜 좋은 사람을 알아볼 수 있는 내 따뜻함을 회복하는 시간이다.\"",
    "enL": [
      "Turn on Pause/Snooze mode on every dating app for 7 days starting tonight.",
      "Spend zero minutes swiping in bed—reclaim 30 minutes of sleep.",
      "Show up to 1 real-life social hobby or friend hangout this week with zero romantic pressure."
    ],
    "koL": [
      "오늘 밤 모든 소개팅 앱을 7일간 휴면(숨김) 모드로 전환하세요.",
      "침대에서 스와이프하던 30분을 온전히 숙면과 휴식으로 돌려주세요.",
      "이번 주 연애 목적 없이 순수하게 즐거운 오프라인 취미나 친구 모임에 1번 나가세요."
    ]
  },
  "mid": {
    "enT": "Rising Swipe Fatigue — Switch to the \"2 Active Chats Max\" Rule",
    "koT": "스와이프 피로 누적 — \"동시 대화 최대 2명\" 저자극 원칙으로 바꾸세요",
    "enD": "Juggling 8 lukewarm chats burns out your curiosity. Capping active conversations makes dating feel human again.",
    "koD": "미지근한 대화 8개를 동시에 굴리면 호기심이 고갈됩니다. 동시 대화를 2명으로 제한하면 대화가 다시 사람답고 즐거워집니다.",
    "enS": "\"Two real conversations beat twenty half-hearted matches.\"",
    "koS": "\"스무 명의 미지근한 매칭보다 두 사람과의 진솔한 대화가 훨씬 값지다.\"",
    "enL": [
      "Limit swiping to one 10-minute window on Sunday/Wednesday only.",
      "Cap active chats at 2 people at a time.",
      "Suggest a casual 45-minute coffee within 5 days to avoid endless pen-pal fatigue."
    ],
    "koL": [
      "앱 접속을 주 2회(수·일) 10분으로만 제한하세요.",
      "동시에 이어가는 대화는 최대 2명으로 상한을 두세요.",
      "끝없는 카톡 피로를 막기 위해 대화 5일 이내에 가벼운 45분 커피 만남을 제안해 보세요."
    ]
  },
  "high": {
    "enT": "Healthy, Grounded Pacing — Curious Without Being Drained",
    "koT": "건강하고 여유로운 페이스 — 지치지 않는 호기심 유지",
    "enD": "You treat apps as one small side door while keeping a rich, fulfilling life outside your phone.",
    "koD": "앱을 내 삶의 전부가 아닌 작은 창구 하나로만 두면서 오프라인 삶을 풍성하게 지키고 있습니다.",
    "enS": "\"My life is already full; I am simply open to someone who adds warmth.\"",
    "koS": "\"내 일상은 이미 충분히 즐겁고, 여기에 따뜻함을 더해 줄 사람을 편하게 기다린다.\"",
    "enL": [
      "Keep notifications off so you check only on your own terms.",
      "Protect your non-dating weekends and hobbies.",
      "Trust early green flags like consistency and ease."
    ],
    "koL": [
      "알림을 꺼 두고 내가 여유로울 때만 확인하는 습관을 유지하세요.",
      "주말의 절반은 온전히 나만의 취미와 휴식으로 남겨 두세요.",
      "편안함과 일관성 같은 초반 그린 플래그를 신뢰하세요."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_swipe_fatigue_v1";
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
      window.gtag('event', "swipe_fatigue_reset_complete", { tool_slug: "dating-app-burnout-swipe-fatigue-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/dating-app-burnout-swipe-fatigue-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var isKo = state.lang === 'ko';
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dating-app-burnout-swipe-fatigue-reset", filename: "dopabrain-dating-app-burnout-swipe-fatigue-reset-card.png",
        badge: "MODERN DATING WELLBEING • SWIPE FATIGUE & APP BURNOUT RESET", headline: isKo ? res.tier.koT : res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: isKo ? res.tier.koS : res.tier.enS, accent: "#f43f5e", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();