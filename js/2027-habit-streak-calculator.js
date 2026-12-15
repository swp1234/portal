/* 2027 Habit Streak Resilience Calculator — 2-Minute Rule */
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
    "storyBtn": "Save 1080×1920 Habit Card (PNG)",
    "copyBtn": "Copy Anchor",
    "shareBtn": "Challenge a Friend",
    "copied": "Habit anchor copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Habit Card saved!",
    "title": "2027 Habit Streak Resilience Calculator — 2-Minute Rule | DopaBrain",
    "metaDesc": "Test if your 2027 habit plan survives Quitter’s Day and busy workweeks. Get a 2-Minute Minimum Floor & 1080×1920 Card.",
    "kicker": "BEHAVIORAL HABITS • 2027 STREAK RESILIENCE",
    "heroTitle": "2027 Habit Streak Resilience Calculator — 2-Minute Rule",
    "heroLead": "Will your January 2027 habit still be standing in March? Rate 5 friction factors locally and unlock a bad-day 2-minute floor.",
    "step1Title": "How realistic is your habit setup on tired weekdays?",
    "ctaBtn": "Calculate My 90-Day Habit Survival Rate",
    "meterLabel": "2027 90-Day Habit Survival Odds",
    "scriptTitle": "Bad-Day 2-Minute Anchor (Prevents Quitting Twice)",
    "stepsTitle": "3 Friction Tweaks To Beat February Drop-Off",
    "stickyTitle": "See how tiny 2-minute habits compound across 10 years?",
    "stickySub": "Explore the free Future Self Continuity Test",
    "stickyBtn": "Future Self →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 습관 카드 저장 (PNG)",
    "copyBtn": "기준 복사",
    "shareBtn": "친구와 챌린지",
    "copied": "습관 문장을 복사했습니다!",
    "shared": "챌린지 링크를 복사했습니다!",
    "savedCard": "2027 습관 카드를 저장했습니다!",
    "title": "2027 습관 유지력·작심삼일 생존 계산기 (2분 룰) | DopaBrain",
    "metaDesc": "내가 세운 2027 새해 습관이 3월에도 살아남을지 5가지 마찰 요인으로 계산하고 2분 최소 루틴 카드를 받으세요.",
    "kicker": "행동 심리학 • 2027 습관 생존율 계산기",
    "heroTitle": "2027 습관 유지력·작심삼일 생존 계산기",
    "heroLead": "의지력이 아닌 환경 마찰로 90일 생존율을 점검하고, 지친 날에도 끊기지 않는 ‘2분 최소 버전’을 만들어 보세요.",
    "step1Title": "가장 피곤한 평일 저녁에도 이 습관은 얼마나 현실적인가요?",
    "ctaBtn": "내 90일 습관 생존율 계산하기",
    "meterLabel": "2027년 90일 습관 생존 확률",
    "scriptTitle": "포기 방지 2분 최소 루틴 규칙",
    "stepsTitle": "2월 중도 포기 막는 3가지 마찰 줄이기",
    "stickyTitle": "작은 2분 습관이 10년 뒤 나를 어떻게 바꿀까요?",
    "stickySub": "무료 미래의 나 테스트 (3분)",
    "stickyBtn": "미래의 나 →"
  },
  "ja": {
    "title": "2027年 習慣継続レジリエンス計算機（2分ルール）| DopaBrain",
    "heroTitle": "2027年 習慣継続・三日坊主防止計算機",
    "ctaBtn": "90日継続確率を計算する",
    "meterLabel": "2027 90日習慣サバイバル率",
    "storyBtn": "1080×1920 カード保存 (PNG)"
  },
  "zh": {
    "title": "2027 习惯韧性与两分钟规则计算器 | DopaBrain",
    "heroTitle": "2027 习惯韧性测试（告别二月放弃）",
    "ctaBtn": "计算我的 90 天习惯存活率",
    "meterLabel": "2027 90天习惯留存概率",
    "storyBtn": "保存 1080×1920 习惯卡 (PNG)"
  },
  "es": {
    "title": "Calculadora de Hábitos 2027 (Regla 2 Minutos) | DopaBrain",
    "heroTitle": "Calculadora de Supervivencia de Hábitos 2027",
    "ctaBtn": "Calcular Probabilidad a 90 Días",
    "meterLabel": "Probabilidad de Éxito 90 Días",
    "storyBtn": "Guardar Tarjeta 1080×1920"
  },
  "pt": {
    "title": "Calculadora de Consistência de Hábitos 2027 | DopaBrain",
    "heroTitle": "Calculadora de Sobrevivência de Hábitos 2027",
    "ctaBtn": "Calcular Chance de 90 Dias",
    "meterLabel": "Índice de Consistência 2027",
    "storyBtn": "Salvar Card 1080×1920"
  },
  "de": {
    "title": "2027 Gewohnheits-Rechner (2-Minuten-Regel) | DopaBrain",
    "heroTitle": "2027 Gewohnheits-Resilienz-Rechner",
    "ctaBtn": "90-Tage-Überlebenschance berechnen",
    "meterLabel": "2027 90-Tage-Erfolgsquote",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Calculateur de Tenue d’Habitudes 2027 | DopaBrain",
    "heroTitle": "Calculateur d’Endurance d’Habitudes 2027",
    "ctaBtn": "Calculer mes Chances à 90 Jours",
    "meterLabel": "Probabilité de Tenue à 90 Jours",
    "storyBtn": "Enregistrer la carte 1080×1920"
  }
};
  var AXES = [
  {
    "id": "floor",
    "en": "Can you shrink today’s rep to <= 2 minutes on exhausting days?",
    "ko": "피곤한 날엔 딱 2분 미만 최소 버전으로 줄일 수 있나요?",
    "ja": "疲れた日は2分未満の最小版に縮小できますか？",
    "zh": "状态差时能把它缩成 2 分钟保底版吗？",
    "es": "¿Puedes reducirlo a 2 minutos en días agotadores?",
    "pt": "Consegue reduzir para 2 minutos nos dias cansados?",
    "de": "Lässt es sich an müden Tagen auf 2 Minuten schrumpfen?",
    "fr": "Pouvez-vous réduire à 2 minutes les jours de fatigue ?"
  },
  {
    "id": "cue",
    "en": "Linked directly to an existing anchor (coffee, brushing teeth, work shutdown)",
    "ko": "기존 고정 행동(모닝커피·양치·퇴근 직후) 바로 뒤에 붙였나요?",
    "ja": "既存の習慣（コーヒー・歯磨き等）の直後に紐づけていますか？",
    "zh": "是否已紧贴一个现有固定触发器（如喝水/刷牙后）？",
    "es": "¿Va ligado justo después de un ancla diaria fija?",
    "pt": "Está ligado logo após um hábito fixo já existente?",
    "de": "Direkt an einen bestehenden Anker gekoppelt?",
    "fr": "Lié juste après un rituel déjà ancré ?"
  },
  {
    "id": "prep",
    "en": "Tools pre-staged the night before (shoes out, book open, water ready)",
    "ko": "도구·장비(운동화, 책, 물)가 전날 밤 이미 꺼내져 있나요?",
    "ja": "道具は前夜からすぐ手に取れる位置に置いてありますか？",
    "zh": "所需物品是否已在前晚放在顺手零阻碍的位置？",
    "es": "¿Tienes todo preparado desde la noche anterior?",
    "pt": "O ambiente fica pronto na noite anterior?",
    "de": "Liegen die Utensilien schon abends griffbereit?",
    "fr": "Tout est-il prêt dès la veille au soir ?"
  },
  {
    "id": "miss",
    "en": "Zero perfectionism: willing to resume cleanly after missing 1 day",
    "ko": "하루 빠져도 자책 없이 다음 날 바로 복귀할 마음 준비",
    "ja": "1日休んでも自己嫌悪せず翌日すぐ戻れる柔軟さ",
    "zh": "断签1天也不内耗、次日无痛重启的心态",
    "es": "Capacidad de retomar sin culpa tras fallar 1 día",
    "pt": "Disposição para retomar no dia seguinte sem culpa",
    "de": "Bereitschaft, nach 1 Pause ohne Schuld weiterzumachen",
    "fr": "Capacité à reprendre sans culpabilité après 1 oubli"
  },
  {
    "id": "env",
    "en": "Distracting notifications or scrolling cues removed from your trigger zone",
    "ko": "습관 시작 시간대 주변에서 폰·알림 방해 요소를 치웠나요?",
    "ja": "開始時間帯のスマホ・通知の誘惑を遠ざけていますか？",
    "zh": "行动窗口期是否已屏蔽手机弹出通知的干扰？",
    "es": "¿Eliminaste distracciones y alertas del entorno?",
    "pt": "Eliminou distrações de tela do horário do hábito?",
    "de": "Störende Handy-Benachrichtigungen aus der Zone entfernt?",
    "fr": "Notifications gênantes éloignées de la zone d’action ?"
  }
];
  var TIERS = {
  "low": {
    "enT": "High February Drop-Off Risk (Too Much Willpower Required)",
    "enD": "Your habit setup depends heavily on high-mood motivation—which collapses in busy weeks. Shrink the entry barrier to 2 minutes tonight.",
    "enS": "\"On hard days I shrink the scope—not the commitment. Two minutes still counts 100%.\"",
    "enL": [
      "Shrink Day 1–14 to an embarrassingly easy 2-minute floor.",
      "Place the physical cue visibly where you walk past it at the exact anchor time.",
      "Use Never-Miss-Twice: missing once is rest, missing twice is a system tweak."
    ],
    "koT": "작심삼일 주의보 (의지력 의존도 과다)",
    "koD": "현재 설계는 컨디션이 좋은 날에만 버틸 수 있습니다. 바쁜 평일 저녁을 위해 진입 장벽을 ‘2분 최소 버전’으로 낮추세요.",
    "koS": "“힘든 날엔 크기를 줄일 뿐 끈을 놓지 않는다. 딱 2분만 해도 오늘 성공은 100%다.”",
    "koL": [
      "첫 2주는 우스울 만큼 쉬운 ‘2분 최소 버전’으로 목표를 확 낮추세요.",
      "퇴근 후 바로 눈에 띄는 자리에 운동복·책 등 물리적 신호를 두세요.",
      "하루 빠지더라도 이틀 연속 빠지지 않는 ‘Never-Miss-Twice’ 규칙만 지키세요."
    ],
    "jaT": "三日坊主リスク高め（意志力頼み設計）",
    "jaD": "疲労した平日に耐えられる最小2分ラインをまず作りましょう。",
    "jaS": "「疲れた日は量を減らし、習慣の火だけは2分守る。」",
    "jaL": [
      "最初の2週間は2分ルールに縮小。",
      "前夜に道具を見える位置へ置く。",
      "2日連続では休まない設計にする。"
    ],
    "zhT": "二月断签高风险（过度依赖意志力）",
    "zhD": "当前设定对高精力依赖太重，先把保底动作缩到2分钟以内。",
    "zhS": "“疲惫日缩小动作体积，不中断身份连续性。做2分钟也算100%完成。”",
    "zhL": [
      "前两周先锁定2分钟无痛保底动作。",
      "前晚就把物品摆在动线上。",
      "牢记“绝不连续两天断签”。"
    ],
    "esT": "Riesgo Alto en Febrero",
    "esD": "Reduce hoy mismo el mínimo a 2 minutos reales.",
    "esS": "\"Dos minutos en un día malo mantienen vivo el hábito.\"",
    "esL": [
      "Fija mínimo de 2 min.",
      "Prepara el entorno de noche.",
      "No falles dos días seguidos."
    ],
    "ptT": "Alto Risco de Desistir",
    "ptD": "Baixe a régua para 2 minutos nos dias corridos.",
    "ptS": "\"Dois minutos no dia ruim valem 100% para a constância.\"",
    "ptL": [
      "Reduza o piso para 2 min.",
      "Deixe tudo visível à noite.",
      "Nunca falhe dois dias seguidos."
    ],
    "deT": "Hohes Abbruch-Risiko",
    "deD": "Senke die Hürde heute auf echte 2 Minuten.",
    "deS": "„Zwei Minuten am müden Tag halten das System stabil.“",
    "deL": [
      "2-Minuten-Minimum festlegen.",
      "Utensilien abends bereitlegen.",
      "Nie zweimal in Folge aussetzen."
    ],
    "frT": "Risque Élevé en Février",
    "frD": "Réduisez le seuil dès ce soir à 2 minutes.",
    "frS": "« Deux minutes un jour difficile protègent la série. »",
    "frL": [
      "Fixer un seuil à 2 min.",
      "Préparer la veille.",
      "Ne jamais rater 2 jours de suite."
    ]
  },
  "mid": {
    "enT": "Steady Contender (One Friction Tweak From Unbreakable)",
    "enD": "Solid base! Removing one tiny setup step on tired evenings locks this habit cleanly past Quitter’s Day.",
    "enS": "\"Prepped the night before, anchored to coffee, and never missing twice.\"",
    "enL": [
      "Tighten pre-staging tonight so starting takes under 15 seconds.",
      "Track wins cleanly without punishing occasional rest days.",
      "Invite a #friend accountability check-in partner."
    ],
    "koT": "순항 가능 구간 (마찰 1개만 더 줄이면 완성)",
    "koD": "좋은 기반을 갖췄습니다! 시작 전 준비 시간을 15초 이내로 줄이면 3개월 이상 무난히 이어집니다.",
    "koS": "“전날 밤 세팅 완료, 모닝 루틴에 찰싹 붙이기, 그리고 이틀 연속 휴식 금지.”",
    "koL": [
      "습관 시작까지 걸리는 준비 시간을 15초 이내로 단축하세요.",
      "달력에 완벽한 연속 숫자 대신 주 4~5회 넉넉한 리듬을 체크하세요.",
      "친구 챌린지 링크로 가벼운 인증 파트너를 만들어 보세요."
    ],
    "jaT": "安定圏（あと1つ摩擦を減らせば定着）",
    "jaD": "良い設計です。前夜セッティングで着手15秒以内を目指しましょう。",
    "jaS": "「前夜準備×既存ルーチン接続で迷わず着火。」",
    "jaL": [
      "着手15秒以内の環境整備。",
      "週4-5回ペースで十分合格とする。",
      "友達と結果シェアで継続。"
    ],
    "zhT": "稳步进阶区（再砍 1 处摩擦即可稳态）",
    "zhD": "设计很不错，只要再减少晚间启动阻力就能轻松撑过90天。",
    "zhS": "“前晚预设好，15秒无痛启动，绝不连续两天跳过。”",
    "zhL": [
      "把启动准备压到15秒以内。",
      "允许每周1-2天弹性休息。",
      "发给好友互相打卡鼓励。"
    ],
    "esT": "Buen Ritmo",
    "esD": "Ajusta un paso previo para hacerlo automático.",
    "esS": "\"Listo desde la noche anterior en 15 segundos.\"",
    "esL": [
      "Prepara en 15s.",
      "Flexibilidad sin culpa.",
      "Comparte con un amigo."
    ],
    "ptT": "Bom Ritmo",
    "ptD": "Simplifique 1 passo prévio para automatizar.",
    "ptS": "\"Ambiente pronto à noite em 15 segundos.\"",
    "ptL": [
      "Inicie em menos de 15s.",
      "Celebre consistência semanal.",
      "Compartilhe com amigo."
    ],
    "deT": "Stabile Basis",
    "deD": "Senke noch 1 Einstiegs-Hürde für Volltreffer-Quote.",
    "deS": "„Abends vorbereitet, in 15 Sekunden startklar.“",
    "deL": [
      "Start unter 15s halten.",
      "Wochenrhythmus zählen.",
      "Freund als Buddy einladen."
    ],
    "frT": "Bonne Base",
    "frD": "Simplifiez une dernière friction ce soir.",
    "frS": "« Préparé la veille, lancé en 15 secondes. »",
    "frL": [
      "Démarrage sous 15s.",
      "Rythme hebdo souple.",
      "Partager à un ami."
    ]
  },
  "high": {
    "enT": "Anti-Fragile 2027 Habit Architecture",
    "enD": "Friction-light cues, smart anchors, and clean bad-day resilience—your habit compounds steadily all year without willpower burnout.",
    "enS": "\"Tiny daily reps, zero drama—my 2027 systems run cleanly on autopilot.\"",
    "enL": [
      "Hold steady for 21 days before gently increasing scope by 10%.",
      "Save your Habit Card PNG and challenge a friend to match it.",
      "Pair your open focus window with the Screen-Time Calculator below."
    ],
    "koT": "단단한 자동화 습관 설계 (2027 장기 지속형)",
    "koD": "낮은 마찰, 확실한 앵커, 유연한 회복력까지 모두 갖춘 최상위 습관 구조입니다. 의지력 소모 없이 1년 내내 굴러갑니다.",
    "koS": "“극적인 결심 대신 조용한 매일의 2분. 나의 2027 습관은 자동으로 굴러간다.”",
    "koL": [
      "욕심내지 말고 최소 21일간 현재 강도를 그대로 유지하세요.",
      "습관 카드를 저장해 친구와 함께 가볍게 90일 완주에 도전하세요.",
      "아래 스크린타임 계산기로 하루에 돌려받은 시간까지 확인해 보세요."
    ],
    "jaT": "盤石な2027習慣システム（自走レベル）",
    "jaD": "意志力ゼロで続く理想的な環境設計です。最初の3週間は増やさず維持しましょう。",
    "jaS": "「劇的な根性ではなく静かな毎日の積み上げ。」",
    "jaL": [
      "まずは21日間現状ペース維持。",
      "カードを保存し友人と共有。",
      "浮いた時間を次の楽しみに使う。"
    ],
    "zhT": "反脆弱 2027 习惯飞轮（自动运转）",
    "zhD": "几乎不费意志力的完美设计，先稳稳跑完前21天再考虑加量。",
    "zhS": "“不靠硬撑与激情，只靠轻巧稳定每日自动运转。”",
    "zhL": [
      "前21天稳住别轻易加码。",
      "保存习惯卡片对比好友。",
      "用下面工具算算攒回来的专注时间。"
    ],
    "esT": "Sistema Antifrágil 2027",
    "esD": "Tu diseño rueda en piloto automático sin quemarte.",
    "esS": "\"Repeticiones pequeñas, cero drama todo 2027.\"",
    "esL": [
      "Mantén 21 días sin subir peso.",
      "Guarda tu tarjeta.",
      "Mide tu tiempo recuperado."
    ],
    "ptT": "Sistema Antifrágil 2027",
    "ptD": "Leveza e gatilhos claros prontos para o ano inteiro.",
    "ptS": "\"Pequenos passos diários, zero exaustão.\"",
    "ptL": [
      "Sustente 21 dias antes de ampliar.",
      "Salve seu card.",
      "Recupere horas longe das telas."
    ],
    "deT": "Antifragiles 2027-System",
    "deD": "Läuft ruhig ohne Willenskraft-Verschleiß das ganze Jahr.",
    "deS": "„Kleine Schritte, kein Drama – mein System trägt mich.“",
    "deL": [
      "21 Tage ruhig stabilisieren.",
      "Karte speichern & teilen.",
      "Bildschirmzeit-Gewinn messen."
    ],
    "frT": "Système Antifragile 2027",
    "frD": "Zéro friction inutile : votre routine tiendra toute l’année.",
    "frS": "« Petits gestes calmes, zéro drame en 2027. »",
    "frL": [
      "Stabiliser 21 jours.",
      "Télécharger la carte.",
      "Mesurer le temps récupéré."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_2027_habit_streak_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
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
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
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
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit && typeof window.gtag === 'function') {
      window.gtag('event', "habit_streak_2027_complete", { tool_slug: "2027-habit-streak-calculator", result_band: res.band, locale: state.lang });
    }
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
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
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/2027-habit-streak-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "2027-habit-streak-calculator", filename: "dopabrain-2027-habit-streak-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/2027-habit-streak-calculator.html",
          emoji: "🌱", badge: "BEHAVIORAL HABITS • 2027 STREAK RESILIENCE",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Survival Rate", pct: res.pct, valueText: res.pct + '%', color: "#10b981" }],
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
