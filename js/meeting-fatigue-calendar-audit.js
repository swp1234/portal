/* Meeting Fatigue & Maker-Time Survival Calendar Audit */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Meeting Fatigue & Maker-Time Survival Calendar Audit | DopaBrain",
    "metaDesc": "Calculate annual meeting hours, attention-switching overhead, and true deep-work Maker Time % locally—plus copy a polite async script.",
    "kicker": "MAKER SCHEDULE AUDIT • CALENDAR CAPACITY",
    "heroTitle": "Meeting Fatigue & Maker-Time Survival Calendar Audit",
    "heroLead": "Five 30-minute meetings scattered through a day do not cost 2.5 hours—they shatter every surrounding block. Audit weekly calls & defend uninterrupted maker time locally.",
    "step1Title": "How much uninterrupted thinking space actually survives your week?",
    "numALabel": "Meetings Per Week (Count)",
    "numBLabel": "Avg Meeting Length (Minutes)",
    "ctaBtn": "Audit Weekly Meeting Tax",
    "kpi1Label": "Annual Call Hours",
    "kpi2Label": "Switch Tax / Week",
    "kpi3Label": "Maker Survival %",
    "meterLabel": "Calendar Fragmentation Load",
    "storyBtn": "Save 1080×1920 Calendar Card (PNG)",
    "copyBtn": "Copy Async Script",
    "shareBtn": "Challenge a Teammate",
    "copied": "Async script copied!",
    "shared": "Audit link copied!",
    "savedCard": "Calendar Card saved!"
  },
  "ko": {
    "title": "회의 피로도 & 순수 메이커 타임 생존율 캘린더 진단 | DopaBrain",
    "heroTitle": "회의 피로도 & 내 진짜 실무(Maker Time) 생존율 계산기",
    "numALabel": "주간 평균 회의 개수",
    "numBLabel": "회의 1회 평균 길이 (분)",
    "ctaBtn": "연간 회의 시간·실무 생존율 계산",
    "kpi1Label": "연간 회의 총시간",
    "kpi2Label": "전환 손실 시간/주",
    "kpi3Label": "메이커 타임 생존율",
    "meterLabel": "캘린더 파편화 부하도",
    "storyBtn": "1080×1920 캘린더 카드 (PNG)",
    "copyBtn": "비동기 전환 멘트 복사",
    "shareBtn": "동료와 공유",
    "back": "← 멘탈 웰니스 랩"
  },
  "de": {
    "title": "Meeting-Fatigue & Maker-Time Kalender-Audit | DopaBrain",
    "heroTitle": "Wie viel echte Denkzeit überlebt deine Meetings?",
    "numALabel": "Meetings pro Woche",
    "numBLabel": "Durchschnittsdauer (Min.)",
    "ctaBtn": "Kalender-Steuer berechnen",
    "kpi1Label": "Meeting-Std./Jahr",
    "kpi2Label": "Wechsel-Verlust/Woche",
    "kpi3Label": "Maker-Zeit %",
    "meterLabel": "Kalender-Zersplitterung",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Audit Fatigue des Réunions & Temps Maker | DopaBrain",
    "heroTitle": "Combien d’Heures Survit Votre Vrai Travail Face aux Réunions ?",
    "numALabel": "Réunions par semaine",
    "numBLabel": "Durée moyenne (min)",
    "ctaBtn": "Calculer Coût Réunions",
    "kpi1Label": "Heures / an",
    "kpi2Label": "Coût de bascule",
    "kpi3Label": "Temps Maker %",
    "meterLabel": "Fragmentation Agenda",
    "storyBtn": "Enregistrer la carte PNG"
  },
  "ja": {
    "title": "会議疲れ・メーカータイム生存率カレンダー診断 | DopaBrain",
    "heroTitle": "定例会議疲れ＆集中作業時間（Maker Time）診断機",
    "numALabel": "週間会議回数",
    "numBLabel": "平均時間（分）",
    "ctaBtn": "年間会議時間を算出",
    "kpi1Label": "年間会議時間",
    "kpi2Label": "切替ロス/週",
    "kpi3Label": "集中時間残存率",
    "meterLabel": "カレンダー分断負荷"
  },
  "zh": {
    "title": "会议疲劳与深度创作时间存活率日历审计 | DopaBrain",
    "heroTitle": "每周会议税 & 专注创作时间（Maker Time）审计器",
    "numALabel": "每周会议次数",
    "numBLabel": "平均单次时长（分钟）",
    "ctaBtn": "计算年度会议损耗",
    "kpi1Label": "年均开会工时",
    "kpi2Label": "每周切换损耗",
    "kpi3Label": "Maker 时间存活率",
    "meterLabel": "日程碎片化负载"
  },
  "es": {
    "title": "Auditoría de Fatiga por Reuniones y Tiempo Profundo | DopaBrain",
    "heroTitle": "Calculadora de Carga de Reuniones y Tiempo Creador",
    "numALabel": "Reuniones / semana",
    "numBLabel": "Duración media (min)",
    "ctaBtn": "Calcular Carga Semanal",
    "kpi1Label": "Horas anuales",
    "kpi2Label": "Fricción semanal",
    "kpi3Label": "Tiempo Maker %",
    "meterLabel": "Fragmentación"
  },
  "pt": {
    "title": "Auditoria de Fadiga de Reuniões e Tempo Criador | DopaBrain",
    "heroTitle": "Quanto Tempo Produtivo Sobrevive às Reuniões?",
    "numALabel": "Reuniões / semana",
    "numBLabel": "Duração média (min)",
    "ctaBtn": "Calcular Imposto de Agenda",
    "kpi1Label": "Horas / ano",
    "kpi2Label": "Troca de contexto",
    "kpi3Label": "Tempo Maker %",
    "meterLabel": "Fragmentação"
  }
};
  var AXES = [
  {
    "id": "gaps",
    "en": "Scattered 30-60 min calendar gaps too short for real work (1-5)",
    "ko": "회의 사이에 30~60분씩 어중간하게 찢어져 있는 빈틈 (1-5)",
    "ja": "会議の間の細切れ時間が多い",
    "zh": "会议穿插导致整块时间被切成碎片",
    "es": "Huecos cortos entre llamadas",
    "pt": "Intervalos curtos inúteis",
    "de": "Zerstückelte 30-Min-Lücken zwischen Calls",
    "fr": "Trous de 30 min inexploitables entre appels"
  },
  {
    "id": "cam",
    "en": "On-camera performative exhaustion or passive \"FYI\" calls (1-5)",
    "ko": "발언할 일도 없는 단순 공유 회의·카메라 피로 (1-5)",
    "ja": "聞くだけの会議やカメラ疲れ",
    "zh": "只听不发言的旁听会与镜头疲劳",
    "es": "Fatiga de cámara / llamadas FYI",
    "pt": "Cansaço de câmera / calls sem pauta",
    "de": "Kamera-Müdigkeit / reine Info-Calls",
    "fr": "Fatigue caméra / appels purement FYI"
  },
  {
    "id": "agenda",
    "en": "Meetings starting without pre-read docs or crisp decision owner (1-5)",
    "ko": "사전 문서·안건 없이 일단 모여서 이야기부터 하는 회의 (1-5)",
    "ja": "アジェンダ・事前資料なしの会議",
    "zh": "没有议程与预读文档的无头绪会议",
    "es": "Reuniones sin agenda previa",
    "pt": "Reuniões sem pauta definida",
    "de": "Meetings ohne Agenda oder Protokoll",
    "fr": "Réunions sans ordre du jour écrit"
  }
];
  var TIERS = {
  "low": {
    "enT": "Healthy Maker Calendar — Guard Your Blocks",
    "enD": "Majority of your week remains intact. Cluster remaining meetings onto 2 afternoon windows.",
    "enS": "\"Blocking Tuesday/Thursday afternoons for calls; async updates rest of week.\"",
    "enL": [
      "Group calls back-to-back in afternoon slots.",
      "End meetings cleanly 5 minutes early (25/50m).",
      "Protect mornings for flagship cognitive craft."
    ],
    "koT": "양호한 메이커 캘린더 — 오전 집중 블록 사수",
    "koD": "일정 파편화가 낮습니다. 남아 있는 회의만 오후 특정 요일로 몰아두면 완벽합니다.",
    "koS": "“오전은 딥워크 블록, 화/목 오후에만 미팅 집중 배치.”",
    "koL": [
      "회의는 오후 2~5시 한 블록에 연속 배치",
      "50분/25분 미팅 규칙으로 휴식 확보",
      "단순 진행 공유는 텍스트 요약 대체"
    ],
    "deT": "Starker Maker-Kalender",
    "deD": "Viel geschützte Fokuszeit erhalten.",
    "deS": "„Calls auf Di/Do-Nachmittag bündeln, Vormittag blocken.“",
    "deL": [
      "Meetings auf 25/50 Min. kürzen."
    ],
    "frT": "Bon Équilibre Agenda",
    "frD": "Vos plages de création restent préservées.",
    "frS": "« Regrouper les appels l’après-midi et protéger les matins. »",
    "frL": [
      "Passer aux créneaux 25/50 min."
    ],
    "jaT": "健全なカレンダーバランス",
    "jaD": "深い集中時間が保たれています。",
    "jaS": "「午後に会議を集約し午前を死守。」",
    "jaL": [
      "25分・50分ルールを徹底。"
    ],
    "zhT": "健康创作日程",
    "zhD": "大部分整块专注时间得以保留。",
    "zhS": "“会议集中到下午，上午设为免打扰创作期。”",
    "zhL": [
      "推广 25/50 分钟短会制。"
    ],
    "esT": "Calendario Saludable",
    "esD": "Buen margen de foco profundo.",
    "esS": "\"Agrupa llamadas por la tarde.\"",
    "esL": [
      "Bloquea mañanas sin llamadas."
    ],
    "ptT": "Agenda Saudável",
    "ptD": "Bom tempo protegido.",
    "ptS": "\"Concentre reuniões à tarde.\"",
    "ptL": [
      "Padronize chamadas de 25 min."
    ]
  },
  "mid": {
    "enT": "Fragmented Hybrid Drain — Defragment 2 Calls",
    "enD": "Individual meetings look innocent, yet switch residue eats 25%+ of your energy.",
    "enS": "\"To keep Q1 delivery fast, I’ll post async bullets in Slack by 10 AM and join only if blockers need live talk.\"",
    "enL": [
      "Batch 2 isolated morning calls into one afternoon block.",
      "Convert status updates into 3-bullet written pre-reads.",
      "Decline meetings missing clear agenda calmly."
    ],
    "koT": "중간 파편화 — 흩어진 회의 2개만 합쳐도 하루가 살아납니다",
    "koD": "회의 수보다 시간대 배치가 실무 몰입을 깨고 있습니다. 오전 회의 2개만 비동기로 전환하세요.",
    "koS": "“이번 스프린트 속도 유지를 위해 진행 현황은 오전 10시에 스레드 3줄로 먼저 올리고, 의사결정 안건 있을 때만 실시간 참여하겠습니다.”",
    "koL": [
      "오전에 낀 단발성 회의 2개를 오후로 이동 요청",
      "진행 보고성 회의는 3줄 텍스트 요약 제안",
      "캘린더에 주 2회 “Focus Hold” 공개 등록"
    ],
    "deT": "Mittlere Kalender-Fragmentierung",
    "deD": "Kontextwechsel fressen heimlich Fokuszeit.",
    "deS": "„Für schnellere Umsetzung sende ich das Status-Update vorab schriftlich im Kanal.“",
    "deL": [
      "Vormittagstermine in Nachmittagsblock legen."
    ],
    "frT": "Agenda Fragmenté",
    "frD": "Les appels isolés cassent vos matinées.",
    "frS": "« Je poste mes 3 points d’avancement à 10h et reste dispo si besoin réel d’arbitrage. »",
    "frL": [
      "Convertissez 1 point statut en écrit asynchrone."
    ],
    "jaT": "中程度の会議分断ロス",
    "jaD": "細切れ会議が集中力を削っています。",
    "jaS": "「進捗共有は朝10時にチャット3行で先出しし、論点がある場合のみ参加します。」",
    "jaL": [
      "午前中の定例を午後または非同期へ移行。"
    ],
    "zhT": "中度日程碎片化",
    "zhD": "零散短会正在悄悄吞噬核心产出。",
    "zhS": "“为保证交付节奏，状态汇报改为上午10点群内三条同步，有阻塞项再开短会。”",
    "zhL": [
      "将上午孤立短会合并到下午。"
    ],
    "esT": "Agenda Fragmentada",
    "esD": "Agrupa llamadas sueltas.",
    "esS": "\"Paso actualización asíncrona a las 10 AM.\"",
    "esL": [
      "Convierte 2 status a texto."
    ],
    "ptT": "Agenda Fragmentada",
    "ptD": "Reuniões picadas drenam foco.",
    "ptS": "\"Envio status assíncrono às 10h.\"",
    "ptL": [
      "Agrupe chamadas soltas à tarde."
    ]
  },
  "high": {
    "enT": "Severe Meeting Overload — Nightly Maker Work Trap",
    "enD": "Your daytime calendar is owned by other people’s urgency, pushing real craft into late nights.",
    "enS": "\"My calendar is over 65% meetings this week; could we handle [Meeting] via a 3-bullet doc so core deliverables ship on time?\"",
    "enL": [
      "Propose 1 \"No-Meeting Morning\" trial window this week.",
      "Move 2 low-decision syncs to biweekly or async Loom/text.",
      "Audit workload boundaries using our Burnout 14d Roadmap."
    ],
    "koT": "심각한 회의 과부하 — “낮엔 회의, 밤엔 야근” 위험 구간",
    "koD": "하루 60% 이상이 타인의 회의 일정에 잠식되어 진짜 내 업무를 퇴근 후에 하게 되는 구조입니다.",
    "koS": "“이번 주 캘린더의 65% 이상이 회의라 핵심 과업 마감이 빠듯합니다. [회의명]은 3줄 비동기 문서로 갈음해도 괜찮을까요?”",
    "koL": [
      "팀 내 “노미팅 오전(주 2회)” 시범 운영 제안",
      "결정 권한 없는 단순 참석 회의 2개 격주·문서 전환",
      "번아웃 14일 회복 로드맵으로 업무 경계 즉시 재조정"
    ],
    "deT": "Rot — Chronische Meeting-Überlast",
    "deD": "Der Tag gehört Calls, echte Arbeit wandert in den Feierabend.",
    "deS": "„Mein Kalender liegt bei >65% Calls; können wir diesen Status rein schriftlich klären?“",
    "deL": [
      "Einen „Fokus-Vormittag ohne Meetings“ diese Woche blocken."
    ],
    "frT": "Surcharge Critique — Travail Repoussé le Soir",
    "frD": "Les réunions saturent la journée et créent des heures supplémentaires.",
    "frS": "« Mon agenda dépasse 65% d’appels ; réglons ce point en asynchrone pour livrer à temps. »",
    "frL": [
      "Instaurez 2 matinées sans réunion cette semaine."
    ],
    "jaT": "重度の会議過多 — 夜残業トラップ",
    "jaD": "日中の会議過多で実務が夜に押し出されています。",
    "jaS": "「今週は会議比率が高いため、定例1件を非同期ドキュメント共有に切り替え提案します。」",
    "jaL": [
      "ノーミーティング午前枠を今週2日確保。"
    ],
    "zhT": "重度会议过载 — 谨防深夜补班",
    "zhD": "白天被他人日程占满，被迫加班做核心工作。",
    "zhS": "“本周会议占比超 65%，建议将本次同步改为 3 条文档确认以按期交付。”",
    "zhL": [
      "申请每周两个“无会专注上午”。"
    ],
    "esT": "Sobrecarga Severa",
    "esD": "Protege mañanas ya.",
    "esS": "\"Pasemos esta reunión a documento escrito hoy.\"",
    "esL": [
      "Bloquea 2 mañanas sin calls."
    ],
    "ptT": "Sobrecarga Crítica",
    "ptD": "Excesso de calls empurra entrega para a noite.",
    "ptS": "\"Vamos resolver esta pauta em 3 linhas por texto?\"",
    "ptL": [
      "Negocie 2 manhãs sem reunião."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_meeting_audit_v1";
  var state = { lang: 'en', a: 14, b: 35, vals: {}, note: '' };
  AXES.forEach(function (ax) { state.vals[ax.id] = 3; });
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
    
      var weeklyCallH = (state.a * state.b) / 60;
      var switchH = state.a * 0.28;
      var annualH = Math.round(weeklyCallH * 48);
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var effectiveUsed = Math.min(40, weeklyCallH + switchH * (sum / 9));
      var makerPct = Math.max(5, Math.min(95, Math.round(((40 - effectiveUsed) / 40) * 100)));
      var drainPct = 100 - makerPct;
      var band = drainPct < 40 ? 'low' : drainPct < 70 ? 'mid' : 'high';
      return { k1: annualH + ' h/yr', k2: '+' + switchH.toFixed(1) + ' h', k3: makerPct + '%', pct: drainPct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), inp = document.getElementById('noteInput');
    if (ea) state.a = Math.max(0.1, Number(ea.value) || 14);
    if (eb) state.b = Math.max(0.1, Number(eb.value) || 35);
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('kpi1Out').textContent = res.k1;
    document.getElementById('kpi2Out').textContent = res.k2;
    document.getElementById('kpi3Out').textContent = res.k3;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "meeting_audit_complete", { tool_slug: "meeting-fatigue-calendar-audit", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); if (Number(p.a) > 0) state.a = Number(p.a); if (Number(p.b) > 0) state.b = Number(p.b); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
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
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), ni = document.getElementById('noteInput');
    if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.a = 14; state.b = 35; state.note = ''; if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/meeting-fatigue-calendar-audit.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "meeting-fatigue-calendar-audit", filename: "dopabrain-meeting-fatigue-calendar-audit-card.png",
          footerUrl: "dopabrain.com/portal/tools/meeting-fatigue-calendar-audit.html",
          emoji: "📅", badge: "MAKER SCHEDULE AUDIT • CALENDAR CAPACITY",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('kpi1Label') + ': ' + res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Calendar Drain Risk", pct: res.pct, valueText: res.pct + '%', color: "#38bdf8" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#38bdf8", accent2: "#6366f1"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
