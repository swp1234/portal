/* 2 AM Overthinking & Worry-Parking Brain Dump Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2 AM Overthinking & Worry-Parking Brain Dump Calculator | DopaBrain",
    "metaDesc": "Clear racing midnight thoughts cleanly by sorting loops into Tomorrow Action, Waiting, or Zero Control buckets locally.",
    "kicker": "CIRCADIAN RELIEF • 2 AM BRAIN DUMP",
    "heroTitle": "2 AM Overthinking & Worry-Parking Brain Dump Calculator",
    "heroLead": "Staring at the ceiling replaying conversations or tomorrow’s checklist keeps prefrontal memory loops open. Rate tonight’s noise and park 1 thought into a safe bucket.",
    "step1Title": "What is keeping your brain awake right now?",
    "ctaBtn": "Park Worry & Calculate Night Plan",
    "meterLabel": "Nocturnal Rumination Load",
    "storyBtn": "Save 1080×1920 Night Card (PNG)",
    "copyBtn": "Copy Night Mantra",
    "shareBtn": "Challenge a Friend",
    "copied": "Night mantra copied!",
    "shared": "Tool link copied!",
    "savedCard": "Night Relief Card saved!"
  },
  "ko": {
    "title": "새벽 2시 생각 과부하 & 걱정 보관소(Brain Dump) 계산기 | DopaBrain",
    "heroTitle": "새벽 2시 생각 꼬리물기 멈춤 & 걱정 주차장 계산기",
    "ctaBtn": "걱정 주차하고 수면 복귀 플랜 보기",
    "meterLabel": "야간 반추(생각 과열) 지수",
    "storyBtn": "1080×1920 밤 안심 카드 (PNG)",
    "copyBtn": "안심 문장 복사",
    "shareBtn": "친구와 공유",
    "back": "← 멘탈 웰니스 랩"
  },
  "ja": {
    "title": "深夜の考えすぎ整理＆ブレインダンプ計算機 | DopaBrain",
    "heroTitle": "深夜2時の考えすぎストップ・悩み一時預かりツール",
    "ctaBtn": "悩みを預けて就寝プランを作成",
    "meterLabel": "夜間反芻スコア",
    "storyBtn": "1080×1920 安心カード保存"
  },
  "zh": {
    "title": "凌晨两点胡思乱想清空与睡眠归位计算器 | DopaBrain",
    "heroTitle": "睡前反刍停机 & 烦恼临时寄存计算器",
    "ctaBtn": "寄存念头并生成入睡方案",
    "meterLabel": "夜间思维过载度",
    "storyBtn": "保存 1080×1920 助眠卡"
  },
  "es": {
    "title": "Calculadora para Parar de Pensar Demasiado de Noche | DopaBrain",
    "heroTitle": "Vaciado Mental Nocturno y Parking de Preocupaciones",
    "ctaBtn": "Estacionar Preocupación",
    "meterLabel": "Carga Nocturna",
    "storyBtn": "Guardar Tarjeta PNG"
  },
  "pt": {
    "title": "Calculadora para Desligar a Mente à Noite | DopaBrain",
    "heroTitle": "Descarrego Mental Noturno (Parking de Preocupações)",
    "ctaBtn": "Estacionar Preocupação",
    "meterLabel": "Carga de Ruminação",
    "storyBtn": "Salvar Card PNG"
  },
  "de": {
    "title": "Grübel-Stopp um 2 Uhr & Brain-Dump Rechner | DopaBrain",
    "heroTitle": "Nächtlicher Gedanken-Parkplatz & Grübel-Rechner",
    "ctaBtn": "Gedanken parken & Nachtplan zeigen",
    "meterLabel": "Nächtliche Grübel-Last",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Calculateur Anti-Ruminations Nocturnes (2h du Matin) | DopaBrain",
    "heroTitle": "Parking à Pensées Nocturnes (Stop Ruminations)",
    "ctaBtn": "Déposer cette Pensée",
    "meterLabel": "Charge Mentale Nocturne",
    "storyBtn": "Enregistrer la carte PNG"
  }
};
  var AXES = [
  {
    "id": "replay",
    "en": "Replaying awkward talks, past mistakes, or social cringe (1-5)",
    "ko": "낮에 한 말실수·어색했던 대화 무한 되감기 (1-5)",
    "ja": "過去の会話や失敗の再生ループ",
    "zh": "反复回放白天尴尬的对话",
    "es": "Repetición de conversaciones",
    "pt": "Replay de conversas",
    "de": "Gespräche im Kopf abspielen",
    "fr": "Rejouer des dialogues en boucle"
  },
  {
    "id": "todo",
    "en": "Mental rehearsal of tomorrow’s tasks for fear of forgetting (1-5)",
    "ko": "내일 할 일을 잊을까 봐 계속 머리로 외우는 중 (1-5)",
    "ja": "明日のタスクが頭から離れない",
    "zh": "怕忘记明天任务而在脑内预演",
    "es": "Repaso de pendientes de mañana",
    "pt": "Checar tarefas de amanhã",
    "de": "Morgige To-dos im Kopf wälzen",
    "fr": "Répéter la to-do de demain"
  },
  {
    "id": "whatif",
    "en": "Worst-case \"what if\" scenarios with zero overnight fix (1-5)",
    "ko": "지금 해결 못 하는 \"만약에\" 최악의 시나리오 (1-5)",
    "ja": "今すぐ解決できない「もしも」不安",
    "zh": "毫无意义的最坏假设",
    "es": "Escenarios catastróficos nocturnos",
    "pt": "Cenários \"e se\" à noite",
    "de": "Was-wäre-wenn-Katastrophen",
    "fr": "Scénarios catastrophe sans issue"
  },
  {
    "id": "clock",
    "en": "Checking the clock and stressing about lost sleep hours (1-5)",
    "ko": "시계를 자꾸 보며 남은 수면 시간 계산하기 (1-5)",
    "ja": "時計を見て睡眠残量を焦る",
    "zh": "看表计算还剩几小时可睡",
    "es": "Mirar el reloj con estrés",
    "pt": "Olhar o relógio ansioso",
    "de": "Ständig auf die Uhr schauen",
    "fr": "Regarder l’heure avec stress"
  },
  {
    "id": "glow",
    "en": "Phone bright-screen scrolling or heavy alertness (1-5)",
    "ko": "잠 안 온다고 어두운 방에서 스마트폰 켜두기 (1-5)",
    "ja": "眠れずスマホを見てしまう",
    "zh": "睡不着时忍不住看亮屏幕",
    "es": "Pantalla encendida en cama",
    "pt": "Tela do celular na cama",
    "de": "Handy-Bildschirm im Dunkeln",
    "fr": "Écran allumé tard au lit"
  }
];
  var TIERS = {
  "low": {
    "enT": "Light Drift — Easy 3-Minute Downshift",
    "enD": "Only minor mental residue remains. Turn clock face away and cue warm darkness.",
    "enS": "\"Parked cleanly. Nothing left needs midnight supervision.\"",
    "enL": [
      "Flip phone face-down until alarm.",
      "Let eyes rest softly without forcing sleep.",
      "Revisit parked item cleanly after 9 AM coffee."
    ],
    "koT": "가벼운 여운 — 3분 안에 수면 복귀 가능",
    "koD": "가벼운 생각만 남았습니다. 시계 보기를 멈추고 조명을 완전히 끄세요.",
    "koS": "“이미 메모했으니 새벽에 내가 더 감시할 일이 없다.”",
    "koL": [
      "스마트폰 화면을 뒤집어 두기",
      "억지로 자려 애쓰지 않고 눈만 부드럽게 감기",
      "적어둔 고민은 내일 오전 9시 이후에 열기"
    ],
    "jaT": "軽度の考えごと",
    "jaD": "あとは画面を伏せて目を閉じるだけです。",
    "jaS": "「今夜の監視は終了。」",
    "jaL": [
      "スマホを伏せて深呼吸する。"
    ],
    "zhT": "轻度杂念 — 轻松回落睡意",
    "zhD": "思绪已妥善寄存，把手机扣在桌面休息吧。",
    "zhS": "“今晚无需再值班，明早 9 点再处理。”",
    "zhL": [
      "将手机屏幕朝下放远。"
    ],
    "esT": "Carga Ligera",
    "esD": "Tu nota está segura hasta mañana.",
    "esS": "\"Todo aparcado hasta las 9 AM.\"",
    "esL": [
      "Gira el teléfono boca abajo."
    ],
    "ptT": "Carga Leve",
    "ptD": "Anotação salva até de manhã.",
    "ptS": "\"Nada exige atenção de madrugada.\"",
    "ptL": [
      "Vire o celular para baixo."
    ],
    "deT": "Leichtes Grübeln",
    "deD": "Der Gedanke ist sicher geparkt.",
    "deS": "„Alles bis morgen früh geparkt.“",
    "deL": [
      "Handy umdrehen, Uhrzeit ausblenden."
    ],
    "frT": "Légère Rumination",
    "frD": "Tout est posé jusqu’à 9h.",
    "frS": "« Plus rien à surveiller cette nuit. »",
    "frL": [
      "Posez le téléphone face cachée."
    ]
  },
  "mid": {
    "enT": "Moderate Midnight Loop — Park It & Dim Lights",
    "enD": "Your brain is acting like a sticky notification badge. Now that it sits in the bucket above, dismiss the mental tab.",
    "enS": "\"My 2 AM brain is an unreliable advisor; 9 AM me already has this note.\"",
    "enL": [
      "Trust the bucket you just chose—no re-solving in bed.",
      "Do 4 slow exhales via our 90s Nervous Reset tool if heart rate stays high.",
      "Shift focus to the heavy feeling of your blankets."
    ],
    "koT": "중간 반추 루프 — 뇌 알림 뱃지 닫기 시간",
    "koD": "뇌가 “잊어버릴까 봐” 계속 알림을 울리고 있습니다. 위 주차장에 보관했으니 머릿속 탭을 닫아주세요.",
    "koS": "“새벽 2시의 내 뇌는 나쁜 조언자다. 내일 아침 9시의 나에게 맡기고 잔다.”",
    "koL": [
      "방금 고른 보관함에 맡기고 이불 속 온도에 집중하기",
      "심장이 두근거리면 90초 자율신경 타이머 1회만 돌리기",
      "남은 수면 시간 계산을 즉시 멈추기"
    ],
    "jaT": "中程度の反芻ループ",
    "jaD": "メモに預けたので頭の中で再計算する必要はありません。",
    "jaS": "「深夜2時の脳は信用しない。9時の自分に任せる。」",
    "jaL": [
      "布団の重さに意識を移す。"
    ],
    "zhT": "中度夜间反刍 — 给大脑“已存档”信号",
    "zhD": "把念头交给了明天 9 点，卧室里不再开会。",
    "zhS": "“凌晨两点的大脑不是好参谋，交给明早九点的自己。”",
    "zhL": [
      "感受被子重量并做 4 次慢呼气。"
    ],
    "esT": "Bucle Moderado",
    "esD": "Confía en la nota que acabas de guardar.",
    "esS": "\"Mi cerebro de las 2 AM descansa ahora.\"",
    "esL": [
      "Atención a la respiración lenta."
    ],
    "ptT": "Loop Moderado",
    "ptD": "Deixe o note salvo resolver às 9h.",
    "ptS": "\"Cérebro das 2h não decide nada.\"",
    "ptL": [
      "Foque no peso do cobertor."
    ],
    "deT": "Mittlere Grübel-Schleife",
    "deD": "Im Browser geparkt heißt: Im Kopf geschlossen.",
    "deS": "„Mein 2-Uhr-Gehirn berät schlecht; um 9 Uhr übernehme ich.“",
    "deL": [
      "Gedanken-Tab mental schließen & warm ausatmen."
    ],
    "frT": "Boucle Modérée",
    "frD": "L’idée est notée : fermez l’onglet mental.",
    "frS": "« Mon cerveau de 2h du matin n’est pas bon conseiller. »",
    "frL": [
      "Concentrez-vous sur la chaleur de la couette."
    ]
  },
  "high": {
    "enT": "Heavy Racing Mind — 15-Min Stimulus Control Reset",
    "enD": "Fighting sleeplessness in bed conditions the pillow with frustration. Give yourself a calm 10-minute reset out of bed.",
    "enS": "\"Bed is for calm rest, not battle. Reset gently, return only when eyelids feel heavy.\"",
    "enL": [
      "Put phone away (no bright feed) and sit somewhere dim for 10 mins.",
      "Read 3 boring pages on paper or listen to calm rain white noise.",
      "Even quiet horizontal rest restores 60%+ physical energy—release clock panic."
    ],
    "koT": "고강도 각성 — 침대에서 억지로 버티지 않기 (자극 제어법)",
    "koD": "잠이 안 오는데 침대에 누워 시계만 보면 뇌가 침대를 “고민하는 곳”으로 기억합니다. 10분만 은은한 불빛 아래 쉬다 오세요.",
    "koS": "“잠이 안 와도 조용히 눈 감고 쉬는 것만으로 충분한 회복이 된다. 시계 확인 금지.”",
    "koL": [
      "불 켠 폰 대신 조용한 백색소음이나 종이책 3쪽만 훑기",
      "내일 오전 9시 알람만 믿고 남은 시간 세기 중단하기",
      "90초 생리적 한숨 3회 후 이불로 복귀"
    ],
    "jaT": "強い覚醒状態 — 15分刺激制御リセット",
    "jaD": "布団で時計を見続けず一度暗い部屋で落ち着きましょう。",
    "jaS": "「時計を見ない。横になって目を閉じるだけで十分休息。」",
    "jaL": [
      "明るい画面を閉じてホワイトノイズに切り替える。"
    ],
    "zhT": "高频思绪过载 — 失眠刺激控制重启",
    "zhD": "清醒超过20分钟且焦虑时，起身微弱光线下坐10分钟比干躺更易入睡。",
    "zhS": "“禁止看表算睡眠：闭眼静卧本身也在修复身体。”",
    "zhL": [
      "远离强光屏幕，听柔和雨声白噪音。"
    ],
    "esT": "Mente Acelerada",
    "esD": "Sal de la cama 10 minutos sin pantallas si sientes frustración.",
    "esS": "\"Sin mirar el reloj; descansar ya repara.\"",
    "esL": [
      "Silencio + luz tenue 10 minutos."
    ],
    "ptT": "Mente Muito Acelerada",
    "ptD": "Levante por 10 min sem telas se estiver tenso.",
    "ptS": "\"Sem checar horas; repouso já ajuda.\"",
    "ptL": [
      "Luz baixa e som branco suave."
    ],
    "deT": "Starkes Gedankenrasen — 15-Min-Reset",
    "deD": "Im Bett wach liegen verstärkt Stress. Kurz dimmen, ruhig sitzen, ohne Handy.",
    "deS": "„Keine Uhr checken; ruhiges Liegen regeneriert schon.“",
    "deL": [
      "10 Min. gedimmtes Licht ohne Bildschirm, erst bei Müdigkeit zurück."
    ],
    "frT": "Ruminations Intenses — Reset 15 Min",
    "frD": "Si la tension monte au lit, asseyez-vous 10 min à la lumière douce sans écran.",
    "frS": "« Interdiction de regarder l’heure ; le repos immobile recharge déjà. »",
    "frL": [
      "10 min au calme sans téléphone avant de vous recoucher."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_night_dump_v1";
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "night_brain_dump_complete", { tool_slug: "night-overthinking-brain-dump-calculator", result_band: res.band, locale: state.lang });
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
    document.querySelectorAll('#bucketPills .bucket-btn').forEach(function(b){if(b.dataset.bucket===state.bucket)b.classList.add('active');else b.classList.remove('active');b.addEventListener('click',function(){state.bucket=b.dataset.bucket;document.querySelectorAll('#bucketPills .bucket-btn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');saveLocal();});});
  }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/night-overthinking-brain-dump-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "night-overthinking-brain-dump-calculator", filename: "dopabrain-night-overthinking-brain-dump-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/night-overthinking-brain-dump-calculator.html",
          emoji: "🌌", badge: "CIRCADIAN RELIEF • 2 AM BRAIN DUMP",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Midnight Rumination", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1", accent2: "#8b5cf6"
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
