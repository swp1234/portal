/* 90-Second Nervous System Reset Timer & Arousal Planner */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "90-Second Nervous System Reset Timer & Arousal Planner | DopaBrain",
    "metaDesc": "Down-regulate sympathetic stress spikes in 90 seconds using a live physiological sigh pacer and browser-local vagal regulation plan.",
    "kicker": "SOMATIC REGULATION • 90-SECOND PHYSIOLOGICAL SIGH",
    "heroTitle": "90-Second Nervous System Reset Timer & Arousal Planner",
    "heroLead": "When heart rate or jaw tension spikes, cognitive reframing fails until physiology settles first. Start the 90-second double-inhale pacer or rate your activation below.",
    "step1Title": "How activated is your nervous system in this moment?",
    "ctaBtn": "Generate My Regulation Protocol",
    "meterLabel": "Sympathetic Activation Load",
    "storyBtn": "Save 1080×1920 Calm Card (PNG)",
    "copyBtn": "Copy Protocol",
    "shareBtn": "Challenge a Friend",
    "copied": "Protocol copied!",
    "shared": "Reset link copied!",
    "savedCard": "Calm Card saved!"
  },
  "ko": {
    "title": "90초 자율신경 리셋 타이머 & 생리적 한숨 플래너 | DopaBrain",
    "heroTitle": "90초 자율신경 리셋 타이머 — 두 번 들이마시고 길게 내쉬기",
    "ctaBtn": "내 신경계 진정 프로토콜 보기",
    "meterLabel": "교감신경 각성 부하도",
    "storyBtn": "1080×1920 진정 카드 저장 (PNG)",
    "copyBtn": "가이드 복사",
    "shareBtn": "친구와 공유",
    "back": "← 멘탈 웰니스 랩"
  },
  "ja": {
    "title": "90秒 自律神経リセットタイマー｜生理的ため息ペース配分 | DopaBrain",
    "heroTitle": "90秒 自律神経リセットタイマー（生理的ため息）",
    "ctaBtn": "リセット手順を生成",
    "meterLabel": "交感神経負荷スコア",
    "storyBtn": "1080×1920 カード保存"
  },
  "zh": {
    "title": "90 秒神经系统生理叹息重置计时器 | DopaBrain",
    "heroTitle": "90 秒自律神经平静计时器 — 双吸长呼快速降噪",
    "ctaBtn": "生成即时调节方案",
    "meterLabel": "交感神经负荷",
    "storyBtn": "保存 1080×1920 平静卡"
  },
  "es": {
    "title": "Temporizador de Calma Nerviosa (90 Segundos) | DopaBrain",
    "heroTitle": "Reset del Sistema Nervioso en 90s",
    "ctaBtn": "Generar Plan Somático",
    "meterLabel": "Carga de Activación",
    "storyBtn": "Guardar Tarjeta PNG"
  },
  "pt": {
    "title": "Temporizador de Reset do Sistema Nervoso (90s) | DopaBrain",
    "heroTitle": "Reset Somático em 90 Segundos",
    "ctaBtn": "Gerar Protocolo de Calma",
    "meterLabel": "Carga Simpática",
    "storyBtn": "Salvar Card PNG"
  },
  "de": {
    "title": "90-Sekunden-Nervensystem-Reset & Atem-Timer | DopaBrain",
    "heroTitle": "90-Sekunden Vagus-Reset-Timer",
    "ctaBtn": "Regulationsplan erstellen",
    "meterLabel": "Stress-Aktivierungsgrad",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Minuteur Reset Système Nerveux 90s (Soupir Physiologique) | DopaBrain",
    "heroTitle": "Minuteur Reset Nerveux 90 Secondes",
    "ctaBtn": "Créer mon Protocole Calme",
    "meterLabel": "Charge Sympathique",
    "storyBtn": "Enregistrer la carte PNG"
  }
};
  var AXES = [
  {
    "id": "hr",
    "en": "Chest tightness, fast pulse, or shallow breathing (1-5)",
    "ko": "가슴 답답함, 빠른 심박, 얕은 호흡 (1-5)",
    "ja": "胸の圧迫感・浅い呼吸",
    "zh": "胸口发紧或呼吸变浅",
    "es": "Pulso rápido / respiración superficial",
    "pt": "Pulso rápido / respiração curta",
    "de": "Enge in der Brust / flacher Atem",
    "fr": "Pression thoracique / souffle court"
  },
  {
    "id": "jaw",
    "en": "Clenched jaw, raised shoulders, or restless legs (1-5)",
    "ko": "턱 힘주어짐, 어깨 솟음, 몸 긴장 (1-5)",
    "ja": "顎の食いしばり・肩の力み",
    "zh": "咬紧牙关或耸肩僵硬",
    "es": "Mandíbula apretada / hombros tensos",
    "pt": "Mandíbula rígida / ombros altos",
    "de": "Angespannter Kiefer / Schultern",
    "fr": "Mâchoire serrée / épaules hautes"
  },
  {
    "id": "sense",
    "en": "Sensory irritation from screens, noise, or bright lights (1-5)",
    "ko": "화면·소음·빛에 대한 감각 예민도 (1-5)",
    "ja": "光・音・画面への過敏",
    "zh": "对光线或声音异常烦躁",
    "es": "Irritación por luz o ruido",
    "pt": "Irritação com luz ou barulho",
    "de": "Reizüberflutung durch Licht/Lärm",
    "fr": "Surcharge lumineuse ou sonore"
  },
  {
    "id": "urgency",
    "en": "Sense that every email or task must be fixed THIS second (1-5)",
    "ko": "지금 당장 다 처리해야 할 것 같은 조급감 (1-5)",
    "ja": "今すぐ解決しなければという焦り",
    "zh": "觉得必须立刻回应所有的紧迫感",
    "es": "Urgencia mental exagerada",
    "pt": "Sensação de urgência extrema",
    "de": "Übertriebener Zeitdruck",
    "fr": "Sentiment d’urgence immédiate"
  },
  {
    "id": "fatigue",
    "en": "Tired-but-wired exhaustion beneath the agitation (1-5)",
    "ko": "피곤한데도 각성이 꺼지지 않는 지침 (1-5)",
    "ja": "疲れているのに神経が冴えている感覚",
    "zh": "精疲力竭却停不下来的亢奋",
    "es": "Agotamiento nervioso",
    "pt": "Exaustão com alerta alto",
    "de": "Erschöpft aber überdreht",
    "fr": "Épuisé mais hyper-éveillé"
  }
];
  var TIERS = {
  "low": {
    "enT": "Green Zone — Ventral Vagal Steadiness",
    "enD": "Baseline tone looks grounded. Two slow physiological sighs lock in clarity before deep work.",
    "enS": "\"Two slow double-inhales now, shoulders dropped 1 cm.\"",
    "enL": [
      "Do 2 rounds of the 90s timer before checking email.",
      "Savor warm drink without second-screen scrolling.",
      "Keep evening wind-down light 15% dimmer."
    ],
    "koT": "안정 존 — 부드러운 부교감 균형 상태",
    "koD": "신경계가 비교적 차분합니다. 2회 깊은 한숨으로 안정감을 굳히세요.",
    "koS": "“어깨 힘 1cm 빼고, 두 번 들이마신 뒤 길게 후 내쉬기.”",
    "koL": [
      "타이머 30초만 돌리며 눈·어깨 긴장 풀기",
      "화면 끄고 물 한 잔 천천히 마시기",
      "중요한 결정 전 10초 숨 고르기"
    ],
    "jaT": "安定ゾーン",
    "jaD": "ベースラインは落ち着いています。",
    "jaS": "「肩を1cm落として長い吐息。」",
    "jaL": [
      "2回の生理的ため息でリフレッシュ。"
    ],
    "zhT": "稳定区间 — 副交感神经平稳",
    "zhD": "当前节奏平稳，用两次生理叹息保持清明即可。",
    "zhS": "“肩膀下沉1厘米，做两次长呼气。”",
    "zhL": [
      "完成两轮双吸长呼。"
    ],
    "esT": "Zona Verde Tranquila",
    "esD": "Sistema regulado. Dos suspiros bastan.",
    "esS": "\"Hombros abajo y exhalación larga.\"",
    "esL": [
      "2 rondas de respiración suave."
    ],
    "ptT": "Zona Verde Estável",
    "ptD": "Sistema calmo; apenas sustente pausas.",
    "ptS": "\"Ombros baixos e expiração longa.\"",
    "ptL": [
      "Faça 2 respirações lentas."
    ],
    "deT": "Grüne Zone — Ruhiger Tonus",
    "deD": "Gute Basisruhe. Zwei bewusste Seufzer sichern Klarheit.",
    "deS": "„Schultern senken, doppelt einatmen, lang ausatmen.“",
    "deL": [
      "2 Runden im Timer vor Mails.",
      "Warmes Getränk ohne Zweitbildschirm."
    ],
    "frT": "Zone Verte — Tonus Calme",
    "frD": "État régulé. Deux soupirs suffisent.",
    "frS": "« Épaules basses, double inspiration, longue expiration. »",
    "frL": [
      "2 cycles de 90s avant d’ouvrir les messages."
    ]
  },
  "mid": {
    "enT": "Yellow Sympathetic Drift — Reset Before Replying",
    "enD": "Adrenaline is narrowing your perspective. Pause messages for 90 seconds so you do not overreact.",
    "enS": "\"Wait 90 seconds before responding; let lungs expand and pulse drop.\"",
    "enL": [
      "Run the 90s Sigh Timer right now—do NOT skip the slow exhale.",
      "Drop hands away from keyboard and press heels into floor.",
      "Defer non-urgent replies for 20 minutes cleanly."
    ],
    "koT": "황색 경고 — 교감신경 긴장 상승 중",
    "koD": "아드레날린이 올라 시야가 좁아지고 있습니다. 메신저 답장을 잠깐 멈추고 90초 호흡부터 실행하세요.",
    "koS": "“답장 누르기 전 딱 90초만 생리적 한숨 타이머 끝내고 생각하기.”",
    "koL": [
      "위 90초 타이머를 바로 켜서 길게 내쉬기 5회 완료",
      "손을 키보드에서 떼고 발바닥 바닥 감각 느끼기",
      "급하지 않은 연락 20분만 뒤로 미루기"
    ],
    "jaT": "黄色ゾーン — 交感神経上昇",
    "jaD": "返信前にまず90秒タイマーで呼吸を整えましょう。",
    "jaS": "「返信前に90秒、長い呼気。」",
    "jaL": [
      "90秒タイマーを1回完走する。",
      "キーボードから手を離す。"
    ],
    "zhT": "黄色警戒 — 交感神经升温中",
    "zhD": "先暂停回复消息 90 秒，用生理叹息把心率拉回安全线。",
    "zhS": "“先完成上方90秒双吸长呼，再看屏幕回复。”",
    "zhL": [
      "立刻运行一次 90 秒呼吸环。",
      "双脚踩稳地面放松下颌。"
    ],
    "esT": "Deriva Amarilla — Pausa de 90s",
    "esD": "Completa el temporizador antes de contestar.",
    "esS": "\"Espera 90s con exhalación larga.\"",
    "esL": [
      "Completa 1 ciclo completo de 90s."
    ],
    "ptT": "Alerta Amarelo — Pausa 90s",
    "ptD": "Respire antes de responder mensagens.",
    "ptS": "\"Espere 90s antes de responder.\"",
    "ptL": [
      "Complete o timer de 90s agora."
    ],
    "deT": "Gelbe Aktivierung — Erst 90s atmen",
    "deD": "Adrenalin verengt den Blick. Pausiere Antworten kurz für den 90s-Timer.",
    "deS": "„90 Sekunden atmen, erst dann tippen.“",
    "deL": [
      "90-Sekunden-Timer oben direkt starten.",
      "Schultern sinken lassen und Füße spüren."
    ],
    "frT": "Dérive Sympathique — Pause 90s",
    "frD": "Ne répondez pas à chaud : terminez d’abord le cycle respiratoire.",
    "frS": "« 90 secondes de soupirs avant toute réponse. »",
    "frL": [
      "Lancez le minuteur 90s ci-dessus.",
      "Relâchez les mains du clavier."
    ]
  },
  "high": {
    "enT": "Red Acute Spike — Body First, Zero Decisions Now",
    "enD": "High sympathetic surge impairs prefrontal nuance. Treat the next 5 minutes as pure somatic recovery.",
    "enS": "\"Zero life or work decisions right now. 90s sigh + cold water on wrists.\"",
    "enL": [
      "Step 1: Complete 90-second timer above while standing up.",
      "Step 2: Splash cool water on wrists or hold cold glass for 30s.",
      "Step 3: Mute notifications cleanly until chest tightness eases."
    ],
    "koT": "적색 과각성 — 지금은 어떤 결정도 보류하세요",
    "koD": "신경계가 강하게 방어 모드입니다. 판단·사과·분노 답장은 100% 금지하고 5분 신체 진정에만 집중하세요.",
    "koS": "“지금은 아무 결정도 하지 않기. 90초 호흡 + 손목 찬물 씻기부터.”",
    "koL": [
      "1단계: 자리에서 일어나 위 90초 타이머 1회 완주",
      "2단계: 차가운 물로 손목·얼굴 적셔 미주신경 자극",
      "3단계: 가슴 조임이 가라앉을 때까지 15분 알림 끄기"
    ],
    "jaT": "赤ゾーン — 今は判断を保留",
    "jaD": "身体鎮静を最優先に。",
    "jaS": "「決断ゼロ。90秒呼吸＋冷たい水。」",
    "jaL": [
      "タイマー完走後に手首を冷水で冷やす。"
    ],
    "zhT": "红色高压峰值 — 禁止此刻做决定",
    "zhD": "先身体降温，5 分钟内拒绝回复或争论。",
    "zhS": "“此刻不做任何决定：90秒长呼 + 冷水冲手腕。”",
    "zhL": [
      "站起身完成 90 秒呼吸环并喝冷水。"
    ],
    "esT": "Pico Agudo — Cero Decisiones",
    "esD": "Prioriza bajar el pulso 5 minutos.",
    "esS": "\"Cero decisiones ahora: 90s + agua fría.\"",
    "esL": [
      "Agua fresca en muñecas tras el timer."
    ],
    "ptT": "Pico Alto — Zero Decisões Agora",
    "ptD": "Regule o corpo primeiro.",
    "ptS": "\"Água fria nos pulsos + 90s de calma.\"",
    "ptL": [
      "Feche telas por 5 minutos após o timer."
    ],
    "deT": "Roter Akut-Peak — Keine Entscheidungen jetzt",
    "deD": "Hochstress blockiert Klarheit. Erst Körper runterfahren.",
    "deS": "„Keine Entscheidungen jetzt: 90s Atem + kaltes Wasser.“",
    "deL": [
      "90s-Timer im Stehen + kaltes Wasser über Handgelenke.",
      "Benachrichtigungen für 15 Min. stumm."
    ],
    "frT": "Pic Aigu — Zéro Décision Maintenant",
    "frD": "Calmez le corps 5 minutes avant toute parole.",
    "frS": "« Zéro décision à chaud : 90s + eau fraîche. »",
    "frL": [
      "Complétez le cycle 90s debout puis passez de l’eau fraîche sur les poignets."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_ns_reset_v1";
  var state = { lang: 'en', vals: {}, note: '', bucket: 'tomorrow' };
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
    var pct = Math.round((sum / 25) * 100);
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
    if (state.note) { no.textContent = (state.bucket ? '[' + state.bucket.toUpperCase() + '] ' : '') + state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "nervous_system_reset_complete", { tool_slug: "nervous-system-reset-timer-planner", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note, bucket: state.bucket })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; if (typeof p.bucket === 'string') state.bucket = p.bucket; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function initExtra() {
    var pTimer=null,sec=90;var ring=document.getElementById('pacerRing'),phase=document.getElementById('pacerPhase'),btn=document.getElementById('pacerStartBtn');if(btn){btn.addEventListener('click',function(){if(pTimer){clearInterval(pTimer);pTimer=null;sec=90;ring.textContent='90s';ring.style.transform='scale(1)';btn.textContent='Start 90s Sigh Timer';return;}btn.textContent='Stop Timer';pTimer=setInterval(function(){sec--;if(sec<=0){clearInterval(pTimer);pTimer=null;sec=90;ring.textContent='Done';ring.style.transform='scale(1)';phase.textContent='Notice dropped shoulders & slower exhale.';btn.textContent='Restart 90s Timer';return;}var mod=sec%10;if(mod>=7){phase.textContent='Inhale 1... Inhale 2 (Top up lungs)';ring.style.transform='scale(1.12)';}else{phase.textContent='Slow Exhale ('+mod+'s)... drop shoulders';ring.style.transform='scale(0.94)';}ring.textContent=sec+'s';},1000);});}
  }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/nervous-system-reset-timer-planner.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "nervous-system-reset-timer-planner", filename: "dopabrain-nervous-system-reset-timer-planner-card.png",
          footerUrl: "dopabrain.com/portal/tools/nervous-system-reset-timer-planner.html",
          emoji: "🫁", badge: "SOMATIC REGULATION • 90-SECOND PHYSIOLOGICAL SIGH",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Autonomic Load", pct: res.pct, valueText: res.pct + '%', color: "#14b8a6" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#14b8a6", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    initExtra();
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
