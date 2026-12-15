/* Sleep Debt & Circadian Recovery Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Sleep Card (PNG)",
    "copyBtn": "Copy Rule",
    "shareBtn": "Challenge a Friend",
    "copied": "Recovery rule copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Sleep Card saved!",
    "title": "Sleep Debt & Circadian Recovery Calculator | DopaBrain",
    "metaDesc": "Check weekly sleep deficit, weekend social jetlag, and caffeine timing locally—then get a gentle 4-night circadian repayment plan.",
    "kicker": "CIRCADIAN SCIENCE • SLEEP DEBT RECOVERY",
    "heroTitle": "Sleep Debt & Circadian Recovery Calculator",
    "heroLead": "Sleeping 12 hours on Sunday can worsen Monday grogginess. Rate 5 weekly sleep signals locally to compute a smooth 4-night recovery curve.",
    "step1Title": "How heavy did these 5 sleep-debt triggers feel this week?",
    "ctaBtn": "Calculate My Sleep Recovery Curve",
    "meterLabel": "Circadian Rest Reserve",
    "scriptTitle": "4-Night Repayment Rule (No Sunday Crash)",
    "stepsTitle": "3 Evidence-Based Circadian Reset Steps",
    "stickyTitle": "Sleep debt often mirrors elevated daytime cortisol.",
    "stickySub": "Check your baseline load in the free Stress Check",
    "stickyBtn": "Stress Check →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 수면 회복 카드 (PNG)",
    "copyBtn": "규칙 복사",
    "shareBtn": "친구와 공유",
    "copied": "수면 회복 규칙을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "수면 회복 카드를 저장했습니다!",
    "title": "수면 부채·생체리듬 회복 계산기 | DopaBrain",
    "metaDesc": "주중 부족한 잠을 주말 몰아자기로 풀다 월요병이 심해지나요? 5가지 수면 신호를 점검하고 4일 분할 회복 플랜을 받으세요.",
    "kicker": "일주기 생체리듬 • 수면 부채 계산기",
    "heroTitle": "수면 부채·생체리듬 4일 회복 계산기",
    "heroLead": "일요일 늦잠 몰아자기는 오히려 월요일 피로를 키웁니다. 5가지 수면 피로 신호를 점검해 부작용 없는 회복 곡선을 계산하세요.",
    "step1Title": "이번 주 나의 5가지 수면 부채 신호는 얼마나 강했나요?",
    "ctaBtn": "내 수면 부채 회복 곡선 계산하기",
    "meterLabel": "일주기 수면 여유 잔량",
    "scriptTitle": "월요병 없는 4일 분할 수면 상환 규칙",
    "stepsTitle": "생체시계를 바로잡는 3가지 실천",
    "stickyTitle": "수면 부채는 낮 시간 코르티솔 피로와 직결됩니다.",
    "stickySub": "3분 무료 스트레스 테스트로 긴장도 함께 보기",
    "stickyBtn": "스트레스 테스트 →"
  },
  "ja": {
    "title": "睡眠負債・概日リズム回復計算機 | DopaBrain",
    "heroTitle": "睡眠負債・4日間リカバリー計算機",
    "ctaBtn": "睡眠負債の回復カーブを計算する",
    "meterLabel": "サーカディアン休息余力",
    "storyBtn": "1080×1920 カード保存 (PNG)"
  },
  "zh": {
    "title": "睡眠负债与昼夜节律修复计算器 | DopaBrain",
    "heroTitle": "睡眠负债计算器（4晚温和还清方案）",
    "ctaBtn": "测算我的 4 晚睡眠修复计划",
    "meterLabel": "昼夜节律恢复储备",
    "storyBtn": "保存 1080×1920 睡眠卡 (PNG)"
  },
  "es": {
    "title": "Calculadora de Deuda de Sueño | DopaBrain",
    "heroTitle": "Calculadora de Deuda de Sueño (4 Noches)",
    "ctaBtn": "Calcular Plan de Recuperación",
    "meterLabel": "Reserva de Descanso Circadiano",
    "storyBtn": "Guardar Tarjeta 1080×1920"
  },
  "pt": {
    "title": "Calculadora de Dívida de Sono | DopaBrain",
    "heroTitle": "Calculadora de Recuperação do Sono (4 Noites)",
    "ctaBtn": "Calcular Plano de Recuperação",
    "meterLabel": "Reserva Circadiana de Sono",
    "storyBtn": "Salvar Card 1080×1920"
  },
  "de": {
    "title": "Schlafschuld- & Biorhythmus-Rechner | DopaBrain",
    "heroTitle": "Schlafschuld-Erholungs-Rechner (4 Nächte)",
    "ctaBtn": "4-Nächte-Erholungsplan berechnen",
    "meterLabel": "Zirkadiane Erholungs-Reserve",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Calculateur de Dette de Sommeil (4 Nuits) | DopaBrain",
    "heroTitle": "Calculateur de Dette de Sommeil & Récupération",
    "ctaBtn": "Calculer mon Plan 4 Nuits",
    "meterLabel": "Réserve de Récupération Circadienne",
    "storyBtn": "Enregistrer la carte 1080×1920"
  }
};
  var AXES = [
  {
    "id": "short",
    "en": "Sleeping < 7 hours on work or school nights",
    "ko": "평일 7시간 미만 수면이 이어진 날이 많음",
    "ja": "平日に7時間未満の睡眠が続いた",
    "zh": "工作日睡眠不足 7 小时的夜晚偏多",
    "es": "Dormir menos de 7 horas entre semana",
    "pt": "Dormir menos de 7h nos dias úteis",
    "de": "Unter 7 Stunden Schlaf unter der Woche",
    "fr": "Moins de 7h de sommeil en semaine"
  },
  {
    "id": "jetlag",
    "en": "Weekend wake-up shifting 90+ minutes later than weekdays",
    "ko": "주말 기상 시간이 평일보다 90분 이상 늦어짐",
    "ja": "休日の起床が平日より90分以上遅れる",
    "zh": "周末起床比工作日推迟 90 分钟以上",
    "es": "Despertar 90+ min más tarde en fin de semana",
    "pt": "Acordar 90+ min mais tarde no fim de semana",
    "de": "Am Wochenende 90+ Min. später aufwachen",
    "fr": "Réveil le week-end décalé de 90+ min"
  },
  {
    "id": "screen",
    "en": "Bright screen scrolling within 45 minutes of bedtime",
    "ko": "잠들기 45분 전까지 밝은 스마트폰 화면 시청",
    "ja": "就寝45分前まで強い画面光を見ている",
    "zh": "睡前 45 分钟仍在看高亮手机屏幕",
    "es": "Pantallas brillantes dentro de 45 min antes de dormir",
    "pt": "Telas brilhantes nos 45 min antes de deitar",
    "de": "Heller Bildschirm 45 Min. vor dem Schlafen",
    "fr": "Écrans lumineux dans les 45 min avant le coucher"
  },
  {
    "id": "caff",
    "en": "Caffeine or heavy late meals within 8 hours of sleep",
    "ko": "취침 8시간 이내 카페인 또는 늦은 야식 섭취",
    "ja": "就寝8時間以内のカフェインや遅い食事",
    "zh": "睡前 8 小时内摄入咖啡因或较晚进食",
    "es": "Cafeína o cenas tardías a menos de 8h de dormir",
    "pt": "Cafeína ou refeição pesada perto da hora de dormir",
    "de": "Koffein oder spätes Essen <8 Std. vor Schlaf",
    "fr": "Caféine ou repas tardif à moins de 8h du lit"
  },
  {
    "id": "slump",
    "en": "Strong 2 PM brain fog or hitting snooze 2+ times",
    "ko": "오후 2시 강한 졸음이나 알람 스누즈 2회 이상 반복",
    "ja": "午後2時の強い眠気・スヌーズ2回以上",
    "zh": "下午两点严重困倦或连按两次以上贪睡闹钟",
    "es": "Bajón fuerte a las 14h o posponer alarma 2+ veces",
    "pt": "Sono forte às 14h ou apertar soneca 2+ vezes",
    "de": "Starkes Nachmittagstief oder 2× Schlummer-Taste",
    "fr": "Coup de barre à 14h ou réveil repoussé 2+ fois"
  }
];
  var TIERS = {
  "high": {
    "enT": "Synced Circadian Reserve (Low Sleep Debt)",
    "enD": "Your weekday/weekend clock aligns cleanly! Guard your wake-up anchor within +/- 45 minutes.",
    "enS": "\"Fixed wake-up within 45 minutes + morning sunlight keeps energy effortless.\"",
    "enL": [
      "Step outside into daylight for 10 minutes within 1 hour of waking.",
      "Hold your caffeine cutoff ~9 hours before bedtime.",
      "Share with a friend comparing sleep rhythms (#friend)."
    ],
    "koT": "안정적인 생체시계 (수면 부채 낮음)",
    "koD": "평일과 주말 리듬이 매우 잘 맞습니다! 기상 시각 오차를 45분 이내로만 유지하세요.",
    "koS": "“기상 시각 오차 45분 이내 + 기상 1시간 내 햇빛 10분이 하루 에너지를 지킨다.”",
    "koL": [
      "일어난 뒤 1시간 안에 창밖 햇빛을 10분 이상 쬐세요.",
      "카페인 마지노선을 취침 9시간 전으로 지키세요.",
      "친구에게 공유해 수면 리듬을 비교해 보세요."
    ],
    "jaT": "安定した生体リズム（負債小）",
    "jaD": "平日と休日の時計が整っています。起床誤差±45分以内をキープ。",
    "jaS": "「起床差45分以内＋朝の光10分。」",
    "jaL": [
      "起床後1時間以内に日光10分。",
      "カフェインは就寝9時間前まで。",
      "友達と共有。"
    ],
    "zhT": "节律稳态（睡眠负债极低）",
    "zhD": "作息非常同步！保持起床差在45分钟内即可。",
    "zhS": "“固定起床时间窗+早晨10分钟自然光。”",
    "zhL": [
      "醒后1小时内晒10分钟日光。",
      "睡前9小时停止咖啡因。",
      "发给好友对比。"
    ],
    "esT": "Ritmo Sincronizado",
    "esD": "Tu reloj biológico está firme; mantén margen de 45 min.",
    "esS": "\"Despertar estable + luz matinal de 10 minutos.\"",
    "esL": [
      "Luz natural 10m.",
      "Sin cafeína tarde.",
      "Comparte el test."
    ],
    "ptT": "Ritmo Alinhado",
    "ptD": "Seu relógio está firme; mantenha variação menor que 45 min.",
    "ptS": "\"Horário regular + 10 min de sol pela manhã.\"",
    "ptL": [
      "Luz natural 10m.",
      "Corte café cedo.",
      "Compartilhe."
    ],
    "deT": "Stabiler Rhythmus",
    "deD": "Wochentags- und Wochenenduhr laufen synchron.",
    "deS": "„Aufwachzeit im 45-Min-Fenster + Tageslicht.“",
    "deL": [
      "10 Min. Tageslicht morgens.",
      "Koffein früh stoppen.",
      "Mit Freunden teilen."
    ],
    "frT": "Rythme Synchronisé",
    "frD": "Votre horloge interne est stable à +/- 45 min.",
    "frS": "« Réveil régulier + 10 min de lumière matinale. »",
    "frL": [
      "Lumière du jour 10 min.",
      "Stop caféine tôt.",
      "Partager à un ami."
    ]
  },
  "mid": {
    "enT": "Moderate Debt (~4–6 Hours Deficit + Social Jetlag)",
    "enD": "Moderate weekday shortage is building weekend grogginess. Add +35 minutes earlier lights-out for 4 consecutive nights instead of sleeping past noon Sunday.",
    "enS": "\"Lights dim 35 minutes earlier for 4 nights instead of a 3-hour Sunday sleep-in.\"",
    "enL": [
      "Move wind-down 35 minutes earlier tonight through Thursday.",
      "Keep Sunday wake time <= 60 minutes later than workdays.",
      "Avoid bright vertical feeds in bed using a hallway charger."
    ],
    "koT": "중간 수준 수면 부채 (주 4~6시간 부족 + 사회적 시차)",
    "koD": "주중에 모자란 잠이 누적되어 피로가 남습니다. 일요일 늦잠 대신 앞으로 4일간 취침 시각을 35분만 앞당겨 보세요.",
    "koS": "“일요일 3시간 몰아자기 대신, 오늘부터 4일 밤 연속 35분 일찍 불을 끈다.”",
    "koL": [
      "오늘부터 연속 4일간 잠자리 준비를 35분 앞당기세요.",
      "주말 기상도 평일 대비 최대 1시간 이내로 고정하세요.",
      "휴대폰 충전기는 거실에 두고 침대 위 스크린을 차단하세요."
    ],
    "jaT": "中程度の睡眠負債（4〜6時間不足）",
    "jaD": "平日の不足が溜まっています。週末の寝溜めより「今夜から4日間35分早寝」が効果的。",
    "jaS": "「日曜の朝寝坊ではなく4日連続35分早めの消灯。」",
    "jaL": [
      "4日間35分早寝する。",
      "休日起床は+60分以内。",
      "枕元にスマホを置かない。"
    ],
    "zhT": "中度睡眠赤字（约欠 4–6 小时）",
    "zhD": "与其周末大补觉打乱生物钟，不如连续 4 晚提前 35 分钟熄灯。",
    "zhS": "“连续 4 晚提前 35 分钟入睡，拒绝周日睡到中午崩盘。”",
    "zhL": [
      "连着4晚提早35分钟休息。",
      "周末起床别晚过平时60分钟。",
      "手机放客厅充电。"
    ],
    "esT": "Déficit Moderado (4–6h)",
    "esD": "Adelanta 35 min el descanso por 4 noches seguidas.",
    "esS": "\"35 minutos antes por 4 noches en lugar de trasnochar y dormir de más.\"",
    "esL": [
      "Dormir 35m antes.",
      "No pasar +60m el finde.",
      "Móvil fuera de la cama."
    ],
    "ptT": "Déficit Moderado (4–6h)",
    "ptD": "Antecipe o sono em 35 min por 4 noites seguidas.",
    "ptS": "\"35 min mais cedo por 4 noites evita o cansaço de segunda.\"",
    "ptL": [
      "Deitar 35m mais cedo.",
      "Máximo +60m no domingo.",
      "Sem tela na cama."
    ],
    "deT": "Mittlere Schlafschuld (4–6 Std.)",
    "deD": "Geh 4 Nächte in Folge 35 Minuten früher schlafen.",
    "deS": "„4 Abende 35 Min. früher ins Bett statt Sonntags-Koma.“",
    "deL": [
      "35 Min. früher abdunkeln.",
      "Wochenende max. +60 Min.",
      "Handy aus dem Schlafzimmer."
    ],
    "frT": "Dette Modérée (4–6h)",
    "frD": "Couchez-vous 35 min plus tôt pendant 4 nuits de suite.",
    "frS": "« 35 minutes plus tôt sur 4 nuits plutôt qu’une grasse matinée de 3h. »",
    "frL": [
      "35 min plus tôt dès ce soir.",
      "Max +60 min le week-end.",
      "Zéro écran au lit."
    ]
  },
  "low": {
    "enT": "High Sleep Debt (7+ Hours Deficit — Cortisol Alert)",
    "enD": "Chronic short nights and late screens are taxing attention and mood regulation. Prioritize a gentle 60-minute wind-down window starting tonight.",
    "enS": "\"Treat tonight’s sleep window like an unmovable flight—screens off 45 minutes prior.\"",
    "enL": [
      "Move lights-out 45–60 minutes earlier for the next 4 consecutive nights.",
      "Cut caffeine completely after 1:00 PM during recovery.",
      "Pair evening recovery with our Deep Work Calculator so you stop overloading tired mornings."
    ],
    "koT": "고위험 수면 부채 (주 7시간 이상 누적 — 코르티솔 경보)",
    "koD": "만성적인 수면 부족과 취침 전 화면 노출이 감정 조절력과 집중력을 크게 깎고 있습니다. 오늘 밤부터 45분 일찍 화면 끄기를 최우선으로 두세요.",
    "koS": "“오늘 밤 취침 시간은 절대 바꿀 수 없는 비행기 출발 시간처럼 지킨다.”",
    "koL": [
      "향후 4일 밤 연속 취침 시각을 45~60분 앞당겨 분할 상환하세요.",
      "회복 기간 동안 오후 1시 이후 카페인을 전면 중단하세요.",
      "내일 오전 과부하를 줄이도록 아래 딥워크 계산기도 함께 확인해 보세요."
    ],
    "jaT": "高レベルの睡眠負債（7時間以上不足）",
    "jaD": "慢性的な寝不足が感情と集中力を削っています。今夜から45分早い消灯を最優先に。",
    "jaS": "「今夜の就寝時刻は乗り遅れ厳禁のフライトと同じ最優先予定。」",
    "jaL": [
      "4日連続45〜60分早寝。",
      "13時以降のカフェイン停止。",
      "明日の負荷を調整。"
    ],
    "zhT": "重度睡眠透支（周赤字 ≥ 7 小时）",
    "zhD": "长期熬夜加晚间蓝光已明显拖垮情绪与专注。从今晚起把熄灯当成头等大事。",
    "zhS": "“把今晚的关灯时间当作赶飞机一样绝对不改签。”",
    "zhL": [
      "连续4晚提前45–60分钟睡。",
      "下午1点后暂停所有咖啡因。",
      "下调明日低精力时段任务量。"
    ],
    "esT": "Deuda Alta (7+ Horas)",
    "esD": "Prioriza apagar pantallas 45 min antes durante 4 noches.",
    "esS": "\"Mi hora de dormir es innegociable esta semana.\"",
    "esL": [
      "Dormir 45-60m antes.",
      "Cero cafeína tras 13h.",
      "Bajar carga matinal."
    ],
    "ptT": "Dívida Alta (7+ Horas)",
    "ptD": "Desligue telas 45 min antes e antecipe o sono por 4 noites.",
    "ptS": "\"Meu horário de dormir é prioridade absoluta esta semana.\"",
    "ptL": [
      "Dormir 45-60m antes.",
      "Zero cafeína após 13h.",
      "Reduzir carga de manhã."
    ],
    "deT": "Hohe Schlafschuld (7+ Std.)",
    "deD": "Chronisches Defizit drückt Stimmung & Fokus. Heute 45–60 Min. früher ins Bett.",
    "deS": "„Meine Schlafenszeit ist diese Woche unantastbar.“",
    "deL": [
      "4 Nächte 45–60 Min. früher.",
      "Kein Koffein nach 13 Uhr.",
      "Morgenpensum entlasten."
    ],
    "frT": "Forte Dette de Sommeil (7h+)",
    "frD": "Priorité absolue : éteindre les écrans 45 min avant et dormir plus tôt 4 nuits.",
    "frS": "« Mon heure de coucher est non négociable cette semaine. »",
    "frL": [
      "45–60 min plus tôt sur 4 nuits.",
      "Zéro caféine après 13h.",
      "Alléger la matinée."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_sleep_debt_recovery_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
  function detectLang() { var p = new URLSearchParams(window.location.search).get('lang'); if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase(); var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en'; }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList'); if (!wrap) return; wrap.textContent = ''; var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]); inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "sleep_debt_calc_complete", { tool_slug: "sleep-debt-recovery-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/sleep-debt-recovery-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "sleep-debt-recovery-calculator", filename: "dopabrain-sleep-debt-recovery-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/sleep-debt-recovery-calculator.html",
          emoji: "🌙", badge: "CIRCADIAN SCIENCE • SLEEP DEBT RECOVERY",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Sleep Buffer", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1", accent2: "#22d3ee"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
