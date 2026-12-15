/* Weekly Energy Drain vs. Recharge Battery Audit */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Weekly Energy Drain vs. Recharge Battery Audit | DopaBrain",
    "metaDesc": "Compare weekly draining hours vs restorative hours locally—pinpoint your top battery leak and save a 1080×1920 Energy Map PNG.",
    "kicker": "ENERGY PORTFOLIO AUDIT • DRAIN VS RECHARGE",
    "heroTitle": "Weekly Energy Drain vs. Recharge Battery Audit",
    "heroLead": "Burnout is rarely fixed by a random spa day when every weekday quietly leaks battery. Quantify drain hours vs recovery inputs cleanly in 60 seconds locally.",
    "f1Label": "Draining Calls / Chores / Stress Hours (wk)",
    "f2Label": "True Screen-Free / Restorative Hours (wk)",
    "f3Label": "Late-Night Doomscroll / Passive Drain (wk)",
    "f4Label": "Deep Sleep & Outdoors Nourishment Hrs (wk)",
    "ctaBtn": "Audit Weekly Energy Battery",
    "kpi1Label": "Net Battery Balance",
    "kpi2Label": "Weekly Drain Hours",
    "kpi3Label": "Restorative Hours",
    "meterLabel": "Weekly Energy Sustainability %",
    "storyBtn": "Save 1080×1920 Battery Card (PNG)",
    "copyBtn": "Copy Guardrail",
    "shareBtn": "Challenge a Friend",
    "copied": "Energy guardrail copied!",
    "shared": "Audit link copied!",
    "savedCard": "Battery Card saved!"
  },
  "ko": {
    "title": "주간 에너지 방전 vs 충전 배터리 감사 계산기 | DopaBrain",
    "heroTitle": "내 에너지 배터리 주간 수지타산 — 방전 시간 vs 진짜 충전 시간",
    "f1Label": "지치는 업무·회의·가사 시간 (주간)",
    "f2Label": "폰 끄고 온전히 쉬는 회복 시간 (주간)",
    "f3Label": "습관적 야간 쇼츠·스크롤 소모 (주간)",
    "f4Label": "깊은 수면·햇빛 산책 등 체력 충전 (주간)",
    "ctaBtn": "내 주간 에너지 잔량 계산하기",
    "kpi1Label": "에너지 순잔고",
    "kpi2Label": "주간 소모 시간",
    "kpi3Label": "주간 충전 시간",
    "meterLabel": "주간 에너지 지속가능성 %",
    "storyBtn": "1080×1920 배터리 카드 (PNG)",
    "copyBtn": "가드레일 복사",
    "shareBtn": "친구와 공유",
    "back": "← 멘탈 웰니스 랩"
  },
  "ja": {
    "title": "週間エネルギー消費 vs 充電バッテリー診断 | DopaBrain",
    "heroTitle": "週間の消耗時間 vs 本物の回復時間バランス診断",
    "ctaBtn": "バッテリー残量を計算",
    "storyBtn": "1080×1920 カード保存"
  },
  "zh": {
    "title": "每周精力消耗 vs 真正回血电量审计 | DopaBrain",
    "heroTitle": "每周精力电池账单 — 耗电时间 vs 深度充能时间",
    "ctaBtn": "审计本周电量平衡",
    "storyBtn": "保存 1080×1920 电量卡"
  },
  "de": {
    "title": "Wöchentlicher Energie-Leck & Akku-Audit | DopaBrain",
    "heroTitle": "Wochen-Energie-Rechner: Was zieht Akku vs. was lädt auf?",
    "ctaBtn": "Wochen-Akku berechnen",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Audit Batterie Énergie Hebdomadaire (Fuites vs Recharge) | DopaBrain",
    "heroTitle": "Votre Semaine Recharge-t-elle Réellement Votre Batterie ?",
    "ctaBtn": "Auditer Ma Batterie",
    "storyBtn": "Enregistrer la carte PNG"
  },
  "es": {
    "title": "Auditoría Semanal de Batería y Energía | DopaBrain",
    "heroTitle": "Balance Semanal: Horas de Desgaste vs. Recarga Real",
    "ctaBtn": "Calcular Batería Semanal",
    "storyBtn": "Guardar Tarjeta PNG"
  },
  "pt": {
    "title": "Auditoria Semanal de Bateria Pessoal | DopaBrain",
    "heroTitle": "Balanço Semanal: Horas de Desgaste vs. Recarga Real",
    "ctaBtn": "Auditar Minha Bateria",
    "storyBtn": "Salvar Card PNG"
  }
};
  var AXES = [
  {
    "id": "calm",
    "en": "Mental quiet after finishing work vs lingering mental tabs (1-5)",
    "ko": "퇴근 후 머릿속 업무 생각 스위치를 끄는 정도 (1-5)",
    "ja": "仕事後の切り替えやすさ",
    "zh": "下班后能否顺畅抽离工作思考",
    "es": "Desconexión mental post-trabajo",
    "pt": "Desconexão pós-trabalho",
    "de": "Mentales Abschalten nach Feierabend",
    "fr": "Déconnexion mentale après le travail"
  },
  {
    "id": "play",
    "en": "Guilt-free hobbies or joy with zero productivity goal (1-5)",
    "ko": "성과·자기계발 목적이 전혀 없는 순수한 취미/놀이 비율 (1-5)",
    "ja": "目的のない純粋な遊び・趣味の充実度",
    "zh": "不带KPI目标的纯玩乐时间",
    "es": "Ocio genuino sin culpa",
    "pt": "Lazer genuíno sem culpa",
    "de": "Zweckfreie Freude & Hobbys",
    "fr": "Loisirs purs sans culpabilité"
  },
  {
    "id": "sayingno",
    "en": "Saying \"not this week\" to low-value requests smoothly (1-5)",
    "ko": "덜 중요한 부탁이나 모임에 부드럽게 거절하는 빈도 (1-5)",
    "ja": "優先度の低い依頼を断れる度合い",
    "zh": "婉拒低价值消耗请求的果断度",
    "es": "Capacidad de poner límites",
    "pt": "Capacidade de dizer não",
    "de": "Klar Nein sagen zu Energie-Fressern",
    "fr": "Savoir dire non sans culpabiliser"
  }
];
  var TIERS = {
  "high": {
    "enT": "Green Surplus — Resilient Weekly Battery",
    "enD": "Restoration exceeds or cleanly balances stressors. Maintain non-negotiable off-screen recovery blocks.",
    "enS": "\"Protect Sunday evening and morning walk like non-negotiable client appointments.\"",
    "enL": [
      "Keep evening screens out 45m before bed.",
      "Defend low-priority declines calmly.",
      "Channel surplus clarity into creative flagship goals."
    ],
    "koT": "그린 흑자 배터리 — 회복력이 탄탄한 주간",
    "koD": "소모 대비 진짜 충전 비율이 건강합니다. 현재의 오프라인 회복 루틴을 그대로 유지하세요.",
    "koS": "“일요일 저녁과 평일 산책 블록을 가장 중요한 VIP 약속처럼 사수하기.”",
    "koL": [
      "잠들기 45분 전 스마트폰 침대 밖 거치 유지",
      "덜 급한 약속 거절 습관 꾸준히 유지",
      "남는 여유 에너지를 내가 정말 원하는 목표 1개에 집중"
    ],
    "deT": "Grün — Gesunder Energie-Überschuss",
    "deD": "Erholung trägt deine Wochenlast zuverlässig.",
    "deS": "„Regenerations-Blöcke wie VIP-Termine schützen.“",
    "deL": [
      "Weiterhin abends 45 Min. bildschirmfrei bleiben."
    ],
    "frT": "Vert — Batterie Énergétique Excédentaire",
    "frD": "Votre récupération compense solidement vos efforts.",
    "frS": "« Protéger les plages sans écran comme des rendez-vous sacrés. »",
    "frL": [
      "Conservez vos vraies pauses hors-écran du soir."
    ],
    "jaT": "黒字バッテリー（健全バランス）",
    "jaD": "回復時間が消費をしっかり補えています。",
    "jaS": "「オフラインの回復枠をVIP予定として死守。」",
    "jaL": [
      "今の休息リズムを維持する。"
    ],
    "zhT": "绿灯正电量盈余",
    "zhD": "充能节奏足以平衡本周消耗。",
    "zhS": "“把离线修复时段当成不可取消的重要日程。”",
    "zhL": [
      "睡前保持45分钟无屏缓冲。"
    ],
    "esT": "Superávit Saludable",
    "esD": "Buen balance de recuperación.",
    "esS": "\"Protege tus bloques sin pantalla.\"",
    "esL": [
      "Mantén tus límites semanales."
    ],
    "ptT": "Superávit Saudável",
    "ptD": "Recarga cobre bem o desgaste.",
    "ptS": "\"Proteja horários offline na agenda.\"",
    "ptL": [
      "Preserve pausas reais de fim de semana."
    ]
  },
  "mid": {
    "enT": "Yellow Break-Even — Swap Passive Scroll For Real Rest",
    "enD": "You spend lots of \"rest\" hours on feeds that actually keep draining prefrontal focus.",
    "enS": "\"Cut just 30m of late-night feed drain tonight -> net gain doubles immediately.\"",
    "enL": [
      "Trade 30 min passive feed for music, stretch, or hot shower.",
      "Bundle 1 batch chore night instead of daily decision drip.",
      "Build 1 personal Starter inside Dopamine Menu Builder."
    ],
    "koT": "황색 손익분기 — 가짜 휴식(쇼츠)을 진짜 휴식으로 30분만 바꾸세요",
    "koD": "쉬는 시간은 있는 것 같은데 스마트폰 피드로 오히려 머리가 더 피곤해지고 있습니다.",
    "koS": "“야간 쇼츠·릴스 30분만 진짜 오프라인 쉼으로 바꾸면 배터리 흑자 전환!”",
    "koL": [
      "오늘 밤 스크롤 30분을 따뜻한 샤워·음악 15분으로 대체",
      "자잘한 집안일·장보기를 한 번에 몰아 처리해 피로 줄이기",
      "도파민 메뉴판 빌더로 무비용 기분전환 고르기"
    ],
    "deT": "Gelb — Nullsummen-Woche (Echtes Ausruhen fehlt)",
    "deD": "Passives Scrollen wirkt wie Pause, leert aber heimlich den Akku.",
    "deS": "„30 Min. Handy-Scrollen durch echte Offline-Ruhe ersetzen.“",
    "deL": [
      "Heute 30 Min. Social-Feed gegen Spaziergang oder Dusche tauschen."
    ],
    "frT": "Orange — Équilibre Fragile (Faux Repos)",
    "frD": "Les écrans du soir donnent l’illusion du repos mais vident encore la batterie.",
    "frS": "« Remplacer 30 min de scroll nocturne par du vrai repos hors écran. »",
    "frL": [
      "Piochez une activité douce dans le Menu Dopamine."
    ],
    "jaT": "損益分岐ゾーン — 偽の休息に注意",
    "jaD": "スマホ視聴を本当の休息に30分置き換えるだけで大きく改善します。",
    "jaS": "「夜のスクロール30分をオフライン休息へ置換。」",
    "jaL": [
      "ドーパミンメニューで代替案を作る。"
    ],
    "zhT": "黄灯紧平衡 — 警惕“假休息真耗电”",
    "zhD": "表面在躺着刷手机，实则大脑还在高频消耗。",
    "zhS": "“今晚少刷30分钟手机，立刻转正净电量。”",
    "zhL": [
      "用热水澡或纯音乐代替睡前信息流。"
    ],
    "esT": "Equilibrio Frágil",
    "esD": "Cambia scroll por descanso real.",
    "esS": "\"Reemplaza 30 min de feed hoy.\"",
    "esL": [
      "Menos pantalla tras la cena."
    ],
    "ptT": "Empate Frágil",
    "ptD": "Troque scroll por descanso real.",
    "ptS": "\"Substitua 30 min de tela à noite.\"",
    "ptL": [
      "Use o Menu de Dopamina hoje."
    ]
  },
  "low": {
    "enT": "Red Battery Deficit — Immediate Drain Cut Needed",
    "enD": "Cumulative weekly drains far outpace recovery. Trying harder right now deepens fatigue; trim 2 obligations immediately.",
    "enS": "\"Battery deficit active: cancel or postpone 2 optional commitments this week guilt-free.\"",
    "enL": [
      "Cancel 1 non-urgent social/chore drain before Friday.",
      "Drop late-night feed drain using a phone-across-the-room rule.",
      "Start Workplace Burnout 14d Roadmap for structured recovery."
    ],
    "koT": "적색 만성 적자 배터리 — 즉시 소모 2개 감축 필요",
    "koD": "충전량보다 방전 속도가 훨씬 빠릅니다. 더 열심히 노력할수록 소진이 심해지니 이번 주 일정 2개를 덜어내세요.",
    "koS": "“배터리 적자 경보: 이번 주 급하지 않은 모임·과업 2개만 죄책감 없이 다음 주로 미루기.”",
    "koL": [
      "이번 주 내로 안 급한 외부 약속·부탁 1~2개 정중히 연기하기",
      "잠들기 전 폰을 손 닿지 않는 충전기에 꽂아두기",
      "직장 번아웃 14일 회복 로드맵으로 경계 재설계"
    ],
    "deT": "Rot — Chronisches Akku-Defizit",
    "deD": "Ohne echte Streichliste wächst Erschöpfung jede Woche weiter.",
    "deS": "„Diese Woche schuldlos 2 optionale Termine streichen.“",
    "deL": [
      "Handy abends außerhalb des Betts laden & Burnout-Plan öffnen."
    ],
    "frT": "Rouge — Déficit Énergétique Net",
    "frD": "Coupez 2 obligations facultatives cette semaine pour stopper l’érosion.",
    "frS": "« Déficit actif : reporter 2 engagements non vitaux cette semaine sans culpabilité. »",
    "frL": [
      "Posez le téléphone hors de portée la nuit et ouvrez le Plan Burn-out 14j."
    ],
    "jaT": "赤字バッテリー — 負荷削減が急務",
    "jaD": "今週中に不要な予定を1〜2件減らして回復枠を作りましょう。",
    "jaS": "「今週の不要な予定を2つ来週へ先送りする。」",
    "jaL": [
      "バーンアウト14日計画も確認。"
    ],
    "zhT": "红灯严重透支 — 必须立刻减负",
    "zhD": "消耗远超回血，本周需果断砍掉两件低价值消耗。",
    "zhS": "“电量透支：本周至少推掉两件非必要消耗事。”",
    "zhL": [
      "开启14天倦怠恢复路线图重新定界。"
    ],
    "esT": "Déficit Crítico",
    "esD": "Cancela 2 compromisos no urgentes.",
    "esS": "\"Pospón 2 tareas opcionales esta semana.\"",
    "esL": [
      "Abre el plan Burnout 14 días."
    ],
    "ptT": "Déficit Energético Crítico",
    "ptD": "Corte 2 drains opcionais esta semana.",
    "ptS": "\"Cancele ou adie 2 compromissos opcionais.\"",
    "ptL": [
      "Abra o Plano Burnout 14d agora."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_weekly_battery_v1";
  var state = { lang: 'en', f1: 34, f2: 8, f3: 10, f4: 12, vals: {}, note: '' };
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
    
      var drain = Math.max(1, (state.f1 || 0) + (state.f3 || 0));
      var charge = Math.max(0, (state.f2 || 0) + (state.f4 || 0));
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var rawRatio = charge / (drain + charge);
      var pct = Math.min(98, Math.max(8, Math.round(rawRatio * 110 + ((sum - 3) / 12) * 18)));
      var bal = pct >= 55 ? '+' + (pct - 50) + '%' : '-' + (50 - pct) + '%';
      var band = pct >= 62 ? 'high' : pct >= 38 ? 'mid' : 'low';
      return { k1: bal, k2: drain + ' h', k3: charge + ' h', pct: pct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    ['f1', 'f2', 'f3', 'f4'].forEach(function (k) { var el = document.getElementById(k); if (el) state[k] = Number(el.value); });
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "weekly_battery_complete", { tool_slug: "weekly-energy-audit-battery-planner", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); ['f1','f2','f3','f4'].forEach(function(k){ if (p[k] !== undefined) state[k] = Number(p[k]); }); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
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
    ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); });
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.f1 = 34; state.f2 = 8; state.f3 = 10; state.f4 = 12; state.note = ''; ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); }); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/weekly-energy-audit-battery-planner.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "weekly-energy-audit-battery-planner", filename: "dopabrain-weekly-energy-audit-battery-planner-card.png",
          footerUrl: "dopabrain.com/portal/tools/weekly-energy-audit-battery-planner.html",
          emoji: "🔋", badge: "ENERGY PORTFOLIO AUDIT • DRAIN VS RECHARGE",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Weekly Recovery Ratio", pct: res.pct, valueText: res.pct + '%', color: "#10b981" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#10b981", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
