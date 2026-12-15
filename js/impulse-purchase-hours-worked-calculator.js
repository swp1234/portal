/* Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator | DopaBrain",
    "metaDesc": "Convert any price tag into real life-hours worked and 5-year compounding opportunity cost (7% illustrative) before tapping Buy Now.",
    "kicker": "BEHAVIORAL MONEY CALM • LIFE-HOURS TRANSLATOR",
    "heroTitle": "Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator",
    "heroLead": "Online checkouts hide pain-of-paying behind 1-click buttons. Translate a tempting price tag into real work hours plus 72-hour cooling-off odds locally.",
    "step1Title": "What does this item truly cost in life hours?",
    "numALabel": "Item Price ($ / € / unit)",
    "numBLabel": "Net Take-Home Hourly Wage",
    "ctaBtn": "Calculate Life-Hours & Cooling Verdict",
    "kpi1Label": "Real Hours Worked",
    "kpi2Label": "Workdays Traded (8h)",
    "kpi3Label": "5-Yr @7% Illustration",
    "meterLabel": "Emotional Impulse Trigger Score",
    "storyBtn": "Save 1080×1920 Pause Card (PNG)",
    "copyBtn": "Copy Cooling Rule",
    "shareBtn": "Challenge a Friend",
    "copied": "Copied cooling rule!",
    "shared": "Tool link copied!",
    "savedCard": "Pause Card saved!"
  },
  "ko": {
    "title": "충동구매 노동시간 환산 & 72시간 쿨링 계산기 | DopaBrain",
    "heroTitle": "충동구매 진짜 가격 — 내 노동시간·5년 복리 기회비용 계산기",
    "numALabel": "구매하려는 물건 가격 (만원 또는 단위)",
    "numBLabel": "세후 실수령 시급 (동일 단위)",
    "ctaBtn": "내 노동시간과 72시간 보류 판정 보기",
    "kpi1Label": "일해야 하는 시간",
    "kpi2Label": "8시간 근무일 기준",
    "kpi3Label": "5년 연7% 단순 예시",
    "meterLabel": "감정적 충동 결제 위험도",
    "storyBtn": "1080×1920 절제 카드 저장 (PNG)",
    "copyBtn": "보류 원칙 복사",
    "shareBtn": "친구와 공유",
    "back": "← 멘탈 웰니스 랩"
  },
  "de": {
    "title": "Impulskauf-Arbeitsstunden-Rechner & 72h-Regel | DopaBrain",
    "heroTitle": "Wie viele Lebens-Arbeitsstunden kostet dieser Kauf?",
    "numALabel": "Kaufpreis (€)",
    "numBLabel": "Netto-Stundenlohn (€)",
    "ctaBtn": "Lebenszeit & 72h-Test berechnen",
    "kpi1Label": "Arbeitsstunden",
    "kpi2Label": "Arbeitstage (8h)",
    "kpi3Label": "5-Jahre @7% Beispiel",
    "meterLabel": "Impuls-Trigger-Score",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Calculateur Achat Impulsif en Heures de Travail (Règle 72h) | DopaBrain",
    "heroTitle": "Combien d’Heures de Travail Coûte Cet Achat ?",
    "numALabel": "Prix de l’article (€)",
    "numBLabel": "Salaire horaire net (€)",
    "ctaBtn": "Calculer Heures & Règle des 72h",
    "kpi1Label": "Heures de vie",
    "kpi2Label": "Journées (8h)",
    "kpi3Label": "Exemple 5 ans @7%",
    "meterLabel": "Score d’Impulsion",
    "storyBtn": "Enregistrer la carte PNG"
  },
  "ja": {
    "title": "衝動買い 労働時間換算＆72時間冷却計算機 | DopaBrain",
    "heroTitle": "その買い物、何時間働いた分？労働時間・衝動クールダウン計算",
    "numALabel": "商品価格",
    "numBLabel": "手取り時給",
    "ctaBtn": "労働時間と72時間判定を計算",
    "kpi1Label": "必要な労働時間",
    "kpi2Label": "8時間労働換算",
    "kpi3Label": "5年7%例示",
    "meterLabel": "感情買いリスク度"
  },
  "zh": {
    "title": "冲动消费工时换算与 72 小时冷静期计算器 | DopaBrain",
    "heroTitle": "冲动买单前先算算：这件东西值你多少工作小时？",
    "numALabel": "商品价格",
    "numBLabel": "税后时薪",
    "ctaBtn": "计算工时与冷静期建议",
    "kpi1Label": "需要工作工时",
    "kpi2Label": "折合工作日",
    "kpi3Label": "5年7%示例",
    "meterLabel": "情绪消费指数"
  },
  "es": {
    "title": "Calculadora de Compras Impulsivas en Horas Trabajadas | DopaBrain",
    "heroTitle": "¿Cuántas Horas de Trabajo Cuesta Esta Compra?",
    "numALabel": "Precio",
    "numBLabel": "Salario neto por hora",
    "ctaBtn": "Calcular Horas Reales",
    "kpi1Label": "Horas trabajadas",
    "kpi2Label": "Días (8h)",
    "kpi3Label": "Ejemplo 5 años 7%",
    "meterLabel": "Nivel de Impulso"
  },
  "pt": {
    "title": "Calculadora de Compra por Impulso em Horas Trabalhadas | DopaBrain",
    "heroTitle": "Quantas Horas de Trabalho Custa Esta Compra?",
    "numALabel": "Preço",
    "numBLabel": "Ganho líquido por hora",
    "ctaBtn": "Calcular Horas de Vida",
    "kpi1Label": "Horas trabalhadas",
    "kpi2Label": "Dias (8h)",
    "kpi3Label": "Exemplo 5 anos 7%",
    "meterLabel": "Risco de Impulso"
  }
};
  var AXES = [
  {
    "id": "fomo",
    "en": "Countdown timers, \"Only 2 left!\", or influencer scarcity push (1-5)",
    "ko": "마감 임박 카운트다운, 한정판, 인플루언서 공구 압박감 (1-5)",
    "ja": "「残りわずか」やセール終了の焦り",
    "zh": "限时秒杀或“仅剩最后两件”的紧迫感",
    "es": "Urgencia por oferta limitada",
    "pt": "Pressão de oferta limitada",
    "de": "Countdown-Druck / „Nur noch 2 Stück“",
    "fr": "Pression de compte à rebours ou rareté"
  },
  {
    "id": "mood",
    "en": "Buying after stressful day to \"deserve a quick dopamine lift\" (1-5)",
    "ko": "스트레스·열받는 일 겪고 “나한테 주는 보상” 심리가 강함 (1-5)",
    "ja": "ストレス解消の自分へのご褒美買い",
    "zh": "累了一天想买点东西补偿自己",
    "es": "Compra emocional tras un mal día",
    "pt": "Compra emocional para aliviar estresse",
    "de": "Frustkauf nach anstrengendem Tag",
    "fr": "Achat réconfort après journée stressante"
  },
  {
    "id": "keep",
    "en": "Hidden extra costs: storage clutter, upkeep, subscriptions, regret (1-5)",
    "ko": "사놓고 자리만 차지하거나 유지비·관리 귀찮음이 예상됨 (1-5)",
    "ja": "保管場所や維持費・手間の負担感",
    "zh": "后续收纳占地方或维护成本隐忧",
    "es": "Costes ocultos / desorden en casa",
    "pt": "Custos ocultos e bagunça extra",
    "de": "Folgekosten, Platzbedarf & Aufräumen",
    "fr": "Coûts cachés ou encombrement futur"
  }
];
  var TIERS = {
  "low": {
    "enT": "Green Utility Buy — Low Regret Likelihood",
    "enD": "Emotional pressure is low relative to work-hours traded. Check one last time tomorrow only if expensive.",
    "enS": "\"Wait 24h for high-ticket items; proceed calmly if pre-budgeted.\"",
    "enL": [
      "Verify it fits your existing home space cleanly.",
      "Skip express upsells & extended warranties.",
      "Track total monthly fun budget cleanly."
    ],
    "koT": "그린 판정 — 후회 가능성 낮음 (실용 소비)",
    "koD": "감정적 충동보다 필요성이 앞선 상태입니다. 예산 범위 내라면 차분히 결정하세요.",
    "koS": "“고액이라면 24시간만 한 번 더 확인 후 예산 내에서 깔끔하게 결제.”",
    "koL": [
      "집 안에 보관할 자리가 확실한지 체크",
      "추가 옵션·유료 연장보증 건너뛰기",
      "이번 달 여가 예산 내 지출 확인"
    ],
    "deT": "Grün — Sachlicher Kauf",
    "deD": "Wenig Impulsdruck im Verhältnis zu den Arbeitsstunden.",
    "deS": "„Bei höheren Beträgen 24h prüfen, dann ruhig entscheiden.“",
    "deL": [
      "Passt es in dein vorhandenes Monatsbudget?"
    ],
    "frT": "Feu Vert — Achat Utile",
    "frD": "Faible biais émotionnel face aux heures travaillées.",
    "frS": "« Attendre 24h si montant élevé, puis décider sereinement. »",
    "frL": [
      "Vérifiez l’espace et le budget mensuel."
    ],
    "jaT": "低リスク判定",
    "jaD": "感情買い度は低めです。",
    "jaS": "「予算内なら落ち着いて判断。」",
    "jaL": [
      "保管場所を確認してから購入。"
    ],
    "zhT": "绿灯理性消费",
    "zhD": "情绪冲动较低，符合预算可稳妥安排。",
    "zhS": "“预算内理性下单，跳过冗余加价包。”",
    "zhL": [
      "确认家中收纳空间。"
    ],
    "esT": "Compra Racional",
    "esD": "Bajo impulso emocional.",
    "esS": "\"Verifica tu presupuesto mensual.\"",
    "esL": [
      "Sin extras innecesarios."
    ],
    "ptT": "Compra Racional",
    "ptD": "Baixa pressão emocional.",
    "ptS": "\"Confirme espaço e orçamento.\"",
    "ptL": [
      "Evite garantias estendidas."
    ]
  },
  "mid": {
    "enT": "Yellow Caution — Sleep On It for 48 Hours",
    "enD": "Part of the pull is stress-relief or sale framing rather than lasting need. Put it in a notes list instead of the cart.",
    "enS": "\"Move to 48-hour wishlist note; close checkout tab right now.\"",
    "enL": [
      "Screenshot or paste name into Notes and exit the store app.",
      "Compare hours worked against something meaningful (flight, rest day).",
      "Wait 48 hours—70% of flash urgency fades completely."
    ],
    "koT": "황색 주의 — 장바구니 비우고 48시간 숙려하기",
    "koD": "필요 반 + 스트레스·할인 자극 반 상태입니다. 지금 결제창을 닫고 메모장에 적어두기만 하세요.",
    "koS": "“결제창 즉시 닫고 메모장 위시리스트로 이동 — 48시간 뒤에도 꼭 사고 싶을 때만 열기.”",
    "koL": [
      "장바구니 대신 메모장에 품명·금액만 적어두고 앱 끄기",
      "방금 나온 노동시간만큼 주말 휴식·여행 가치와 비교하기",
      "48시간 지나면 세일 조급증 70% 이상 자연 소멸"
    ],
    "deT": "Gelb — 48 Stunden abwarten",
    "deD": "Rabatt-Reiz oder Stress-Ausgleich treibt den Klick. Tab schließen und parken.",
    "deS": "„Tab zu, Wunsch auf 48h-Liste setzen.“",
    "deL": [
      "48h später nüchtern prüfen, ob du lieber die freien Stunden behältst."
    ],
    "frT": "Attention — Pause de 48 Heures",
    "frD": "L’envie mélange stress et marketing d’urgence. Fermez l’onglet.",
    "frS": "« Noter l’article et fermer le panier pendant 48h. »",
    "frL": [
      "Comparez les heures travaillées au vrai plaisir attendu."
    ],
    "jaT": "注意 — 48時間寝かせる",
    "jaD": "セール感やストレスの影響が混ざっています。",
    "jaS": "「決済タブを閉じて48時間メモに保管。」",
    "jaL": [
      "2日後にまだ欲しければ再検討。"
    ],
    "zhT": "黄灯观望 — 先晾 48 小时",
    "zhD": "买单冲动里掺了营销倒计时与压力代偿。",
    "zhS": "“关掉结账页，移入 48 小时冷静清单。”",
    "zhL": [
      "把对应工时换算成休息时间再对比。"
    ],
    "esT": "Pausa de 48 Horas",
    "esD": "Cierra el carrito ahora.",
    "esS": "\"Guárdalo 48h fuera de la tienda.\"",
    "esL": [
      "Espera dos días completos."
    ],
    "ptT": "Pausa de 48 Horas",
    "ptD": "Feche o checkout agora.",
    "ptS": "\"Espere 48h antes de decidir.\"",
    "ptL": [
      "Compare com suas horas reais."
    ]
  },
  "high": {
    "enT": "Red 72-Hour Cooling Lock Triggered",
    "enD": "High scarcity/stress impulse + steep life-hour trade-off. Protecting these work-hours buys freedom instead.",
    "enS": "\"Strict 72-hour lock ON. Delete saved card from browser and walk away.\"",
    "enL": [
      "Close tab immediately + unsubscribe from the promo sender.",
      "Notice that buying rarely solves tiredness or a bad workday.",
      "Reward yourself free tonight via our Healthy Dopamine Menu."
    ],
    "koT": "적색 72시간 강제 쿨링 락(Cooling Lock) 발동",
    "koD": "스트레스·마감 조급증 + 높은 노동시간 지출이 겹쳤습니다. 지금 결제는 거의 확실히 며칠 뒤 후회로 돌아옵니다.",
    "koS": "“72시간 무조건 결제 정지! 브라우저 저장 카드 지우고 3일 뒤에 다시 계산기 돌리기.”",
    "koL": [
      "지금 즉시 쇼핑앱·브라우저 탭 닫고 광고 알림 끄기",
      "오늘 힘들었던 기분은 물건이 아니라 휴식으로 달래기",
      "무료 도파민 메뉴판 빌더로 돈 안 드는 기분전환 고르기"
    ],
    "deT": "Rot — 72-Stunden-Kaufsperre aktiv",
    "deD": "Hoher Stress- oder Knappheits-Trigger frisst wertvolle Lebenszeit.",
    "deS": "„72h-Sperre aktivieren: Tab zu, Promo-Mail abbestellen.“",
    "deL": [
      "Kein Frustkauf heute — zuerst 90s Reset oder Dopamin-Menü nutzen."
    ],
    "frT": "Alerte Rouge — Verrou 72 Heures",
    "frD": "Forte impulsion émotionnelle face à un coût élevé en heures de vie.",
    "frS": "« Verrou 72h activé : fermez tout panier et supprimez la carte enregistrée. »",
    "frL": [
      "Remplacez l’achat réflexe par une entrée saine du Menu Dopamine."
    ],
    "jaT": "赤信号 — 72時間ロック推奨",
    "jaD": "ストレス衝動と高い労働時間コストが重なっています。",
    "jaS": "「72時間購入禁止。カートを閉じて今夜は休む。」",
    "jaL": [
      "無料ドーパミンメニューで気分転換。"
    ],
    "zhT": "红灯警示 — 开启 72 小时锁单",
    "zhD": "高压情绪加上高昂工时成本，现在下单极易后悔。",
    "zhS": "“强制锁单 72 小时，立刻退出促销页面。”",
    "zhL": [
      "去免费多巴胺菜单找零成本替代。"
    ],
    "esT": "Bloqueo 72 Horas",
    "esD": "Impulso muy alto.",
    "esS": "\"Cierra la tienda 72 horas completas.\"",
    "esL": [
      "Usa menú de dopamina gratis hoy."
    ],
    "ptT": "Trava de 72 Horas",
    "ptD": "Impulso muito alto.",
    "ptS": "\"Trave por 72 horas antes de gastar.\"",
    "ptL": [
      "Busque recompensa sem gasto."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_impulse_hours_v1";
  var state = { lang: 'en', a: 180, b: 25, vals: {}, note: '' };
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
    
      var hours = state.a / state.b;
      var days = hours / 8;
      var fv5 = Math.round(state.a * Math.pow(1.07, 5));
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var urge = Math.min(100, Math.round(((sum - 3) / 12) * 100));
      var pct = Math.max(12, Math.min(100, Math.round(urge * 0.65 + Math.min(35, hours * 2))));
      var band = pct < 42 ? 'low' : pct < 72 ? 'mid' : 'high';
      return { k1: hours.toFixed(1) + ' h', k2: days.toFixed(1) + ' d', k3: String(fv5), pct: pct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), inp = document.getElementById('noteInput');
    if (ea) state.a = Math.max(0.1, Number(ea.value) || 180);
    if (eb) state.b = Math.max(0.1, Number(eb.value) || 25);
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "impulse_hours_calc_complete", { tool_slug: "impulse-purchase-hours-worked-calculator", result_band: res.band, locale: state.lang });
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
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.a = 180; state.b = 25; state.note = ''; if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/impulse-purchase-hours-worked-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "impulse-purchase-hours-worked-calculator", filename: "dopabrain-impulse-purchase-hours-worked-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/impulse-purchase-hours-worked-calculator.html",
          emoji: "⏳", badge: "BEHAVIORAL MONEY CALM • LIFE-HOURS TRANSLATOR",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('kpi1Label') + ': ' + res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Impulse Urge Risk", pct: res.pct, valueText: res.pct + '%', color: "#f59e0b" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#f59e0b", accent2: "#ef4444"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
