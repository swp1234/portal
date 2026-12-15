/* Social Comparison & Imposter Detox Audit */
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
    "storyBtn": "Save 1080×1920 Clarity Card (PNG)",
    "copyBtn": "Copy Reframe",
    "shareBtn": "Share Tool",
    "copied": "Reality reframe copied!",
    "shared": "Tool link copied!",
    "savedCard": "Clarity Card PNG saved!",
    "title": "Social Comparison & Imposter Detox Audit | DopaBrain",
    "metaDesc": "Feeling strangely behind after seeing highlight reels or AI hype threads? Audit 5 comparison traps locally and unlock a 60-second reality reframe.",
    "kicker": "SELF-TRUST PSYCHOLOGY • COMPARISON DETOX",
    "heroTitle": "Social Comparison & Imposter Detox Audit",
    "heroLead": "Highlight reels compare someone else’s edited 10-second victory against your full behind-the-scenes. Check 5 comparison leaks locally to reclaim calm perspective.",
    "step1Title": "Where did unfair comparison quietly chip away at your mood?",
    "ctaBtn": "Run My Comparison & Imposter Detox",
    "meterLabel": "Grounded Self-Trust Index",
    "scriptTitle": "60-Second Anti-Comparison Reality Reframe (Copy & Keep)",
    "stepsTitle": "3 Moves To Mute Algorithm Envy Today",
    "stickyTitle": "Replace timeline envy with your own 10-year direction.",
    "stickySub": "Explore the free Future Self Continuity Test (3 min)",
    "stickyBtn": "Future Self →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 자존감 리프레임 카드 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "도구 공유",
    "copied": "현실 리프레임 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "리프레임 카드를 저장했습니다!",
    "title": "SNS 비교 피로·가면증후군 디톡스 점검기 | DopaBrain",
    "metaDesc": "인스타·링크드인 남들의 성공만 보다 나만 뒤처진 것 같나요? 5가지 비교 함정을 점검하고 60초 현실 리프레임 문장을 받으세요.",
    "kicker": "자기신뢰 심리학 • 비교 피로 디톡스",
    "heroTitle": "SNS 비교 피로·가면증후군 디톡스 점검기",
    "heroLead": "알고리즘은 타인의 편집된 10초 하이라이트만 내 비하인드와 나란히 보여줍니다. 5가지 비교 트리거를 점검해 중심을 되찾으세요.",
    "step1Title": "최근 내 기분과 자존감을 슬쩍 갉아먹은 비교 함정 5가지는?",
    "ctaBtn": "내 비교 피로·자기신뢰 지수 확인하기",
    "meterLabel": "흔들리지 않는 자기신뢰 지수",
    "scriptTitle": "비교 불안을 끄는 60초 현실 리프레임 (복사·저장)",
    "stepsTitle": "오늘 알고리즘 상대적 박탈감을 끊는 3가지 행동",
    "stickyTitle": "남의 속도 대신 나만의 10년 궤적에 집중해 볼까요?",
    "stickySub": "무료 미래의 나 테스트 해보기 (3분)",
    "stickyBtn": "미래의 나 →"
  },
  "ja": {
    "title": "SNS比較疲れ・インポスター症候群デトックス | DopaBrain",
    "heroTitle": "比較疲れ・自己信頼リセット診断",
    "ctaBtn": "比較デトックスを実行する",
    "meterLabel": "自己信頼グラウンディング指数",
    "storyBtn": "1080×1920 カード保存 (PNG)"
  },
  "zh": {
    "title": "社交攀比耗电与冒充者综合征排毒 | DopaBrain",
    "heroTitle": "社交比较焦虑与自信修复自测",
    "ctaBtn": "运行我的比较排毒审计",
    "meterLabel": "内在自我信任指数",
    "storyBtn": "保存 1080×1920 卡片 (PNG)"
  },
  "es": {
    "title": "Detox de Comparación Social e Impostor | DopaBrain",
    "heroTitle": "Auditoría Detox de Comparación Social",
    "ctaBtn": "Analizar mi Autoconfianza",
    "meterLabel": "Índice de Autoconfianza",
    "storyBtn": "Guardar Tarjeta 1080×1920"
  },
  "pt": {
    "title": "Detox de Comparação Social e Impostor | DopaBrain",
    "heroTitle": "Auditoria Detox de Comparação & Síndrome do Impostor",
    "ctaBtn": "Fazer Meu Detox Agora",
    "meterLabel": "Índice de Autoconfiança",
    "storyBtn": "Salvar Card 1080×1920"
  },
  "de": {
    "title": "Social-Comparison- & Impostor-Detox | DopaBrain",
    "heroTitle": "Vergleichs- & Impostor-Detox-Check",
    "ctaBtn": "Meinen Detox-Check starten",
    "meterLabel": "Geerdetes Selbstvertrauen",
    "storyBtn": "1080×1920 Karte speichern"
  },
  "fr": {
    "title": "Détox Comparaison Sociale & Syndrome Imposteur | DopaBrain",
    "heroTitle": "Audit Détox Comparaison & Imposteur",
    "ctaBtn": "Lancer mon Audit Détox",
    "meterLabel": "Indice de Confiance Ancrée",
    "storyBtn": "Enregistrer la carte 1080×1920"
  }
};
  var AXES = [
  {
    "id": "income",
    "en": "Comparing lifestyle, wealth, or travel feeds against your own pace",
    "ko": "타인의 소비·자산·여행 하이라이트와 내 속도를 비교함",
    "ja": "他人の生活・資産・旅行投稿と自分のペースを比較した",
    "zh": "把别人的精致消费/旅行展示与自己日常反复对比",
    "es": "Comparar estilo de vida o finanzas con feeds",
    "pt": "Comparar padrão de vida ou finanças com redes",
    "de": "Vergleich von Lebensstil/Einkommen mit Social-Feeds",
    "fr": "Comparer niveau de vie ou voyages aux réseaux"
  },
  {
    "id": "career",
    "en": "Feeling behind seeing promotions, AI hype, or side-hustle flexes",
    "ko": "링크드인 승진·AI 성과·N잡 수익 인증에 나만 뒤처진 기분",
    "ja": "SNSの昇進・副業・AI成果報告に焦りを感じる",
    "zh": "刷到升职、AI暴富或副业晒单瞬间觉得自己落后",
    "es": "Sentirse atrás viendo logros laborales o hype en redes",
    "pt": "Sentir-se atrás ao ver promoções e conquistas online",
    "de": "Gefühl zurückzuliegen bei Karriere- & KI-Posts",
    "fr": "Se sentir en retard face aux annonces pros et IA"
  },
  {
    "id": "fraud",
    "en": "Dismissing real wins as \"lucky timing\" rather than your effort",
    "ko": "내가 잘해낸 성과도 실력이 아니라 ‘운이 좋았을 뿐’이라 깎아내림",
    "ja": "自分の成果を「ただ運が良かっただけ」と過小評価した",
    "zh": "习惯把自己的真实成绩归因为“纯属运气好”",
    "es": "Restar mérito propio atribuyendo logros solo a suerte",
    "pt": "Achar que suas conquistas foram apenas sorte",
    "de": "Eigene Erfolge als „reines Glück“ abtun",
    "fr": "Réduire ses propres succès à un « coup de chance »"
  },
  {
    "id": "looks",
    "en": "Body/appearance dissatisfaction after filtered short-form clips",
    "ko": "보정된 릴스·쇼츠를 본 직후 외모·체형에 대한 씁쓸한 불만",
    "ja": "加工済みショート動画の後に容姿への落ち込みが来る",
    "zh": "看完滤镜短视频后突然对身材或外貌产生低落感",
    "es": "Incomodidad física tras ver clips con filtros",
    "pt": "Desconforto com aparência após vídeos com filtro",
    "de": "Unzufriedenheit mit sich nach gefilterten Clips",
    "fr": "Insatisfaction corporelle après des vidéos filtrées"
  },
  {
    "id": "silent",
    "en": "Hiding unfinished drafts out of fear they aren’t \"perfect yet\"",
    "ko": "아직 완벽하지 않다는 생각에 시도 자체를 계속 미룸",
    "ja": "「まだ完璧じゃない」と挑戦や公開を先延ばしにする",
    "zh": "担心不够完美而把作品或尝试一直藏在草稿里",
    "es": "Ocultar proyectos por miedo a que no sean perfectos",
    "pt": "Esconder ideias por achar que não estão perfeitas",
    "de": "Entwürfe zurückhalten aus Angst vor Imperfektion",
    "fr": "Cacher ses projets de peur qu’ils soient imparfaits"
  }
];
  var TIERS = {
  "high": {
    "enT": "Grounded Self-Trust (Low Comparison Noise)",
    "enD": "You hold clear reality-testing against curated feeds! Keep focusing cleanly on personal craft and healthy offline friendships.",
    "enS": "\"Their highlight clip leaves out 99% of their drafts—my pace compounds quietly every week.\"",
    "enL": [
      "Log 1 quiet win today without sharing it online.",
      "Keep mute filters active on boast-heavy accounts.",
      "Compare notes with a trusted offline friend (#friend)."
    ],
    "koT": "단단한 자기신뢰 유지 (비교 소음 낮음)",
    "koD": "타인의 편집된 SNS 피드에 크게 휘둘리지 않는 건강한 중심을 갖고 있습니다!",
    "koS": "“남들의 하이라이트 10초엔 99%의 시행착오가 빠져 있다. 나는 내 속도로 조용히 쌓는다.”",
    "koL": [
      "오늘 SNS에 올리지 않을 조용한 나만의 성취 1가지를 메모하세요.",
      "피로감을 주는 과시형 계정 뮤트 상태를 그대로 유지하세요.",
      "건강한 에너지를 주는 메뉴판 도구로 쉼표를 챙기세요."
    ],
    "jaT": "安定した自己信頼（比較ノイズ低）",
    "jaD": "SNSの誇張に振り回されにくい健全な視点です。",
    "jaS": "「ハイライトの裏には見えない試行錯誤がある。自分のペースで積み上げる。」",
    "jaL": [
      "SNSに載せない小さな達成を1つメモ。",
      "ミュート継続。",
      "現実の仲間と過ごす。"
    ],
    "zhT": "稳健自我信任（少受比较干扰）",
    "zhD": "你对算法制造的滤镜有很强的清醒免疫力！",
    "zhS": "“别人的10秒高光剪辑掉了99%的废稿，我按自己的节奏沉淀。”",
    "zhL": [
      "记录1件不打算发朋友圈的小赢。",
      "保持屏蔽炫耀类账号。",
      "用多巴胺菜单换掉刷屏。"
    ],
    "esT": "Autoconfianza Firme",
    "esD": "Tu filtro mental frente a redes sigue sano.",
    "esS": "\"Su clip editado omite sus borradores; yo avanzo a mi ritmo.\"",
    "esL": [
      "Anota 1 logro privado hoy.",
      "Mantén cuentas silenciadas.",
      "Elige hábitos offline."
    ],
    "ptT": "Autoconfiança Firme",
    "ptD": "Você separa bem vitrine digital da vida real.",
    "ptS": "\"O destaque deles esconde 99% dos bastidores.\"",
    "ptL": [
      "Anote 1 vitória silenciosa hoje.",
      "Mantenha contas no mudo.",
      "Use o Menu de Dopamina."
    ],
    "deT": "Geerdetes Selbstvertrauen",
    "deD": "Du trennst saubere Realität klar von Social-Media-Filtern.",
    "deS": "„Ihr Highlight-Clip zeigt nicht die 99 % Entwürfe dahinter.“",
    "deL": [
      "1 leisen Sieg privat notieren.",
      "Mute-Filter behalten.",
      "Offline-Freude wählen."
    ],
    "frT": "Confiance Solide",
    "frD": "Vous gardez un excellent recul face aux vitrines numériques.",
    "frS": "« Leur extrait cache 99 % des brouillons ; j’avance à mon rythme. »",
    "frL": [
      "Noter 1 victoire privée.",
      "Garder les comptes en sourdine.",
      "Ouvrir le Menu Dopamine."
    ]
  },
  "mid": {
    "enT": "Algorithm Comparison Hangover (Reframe Needed)",
    "enD": "Highlighted peers and filtered clips are quietly tilting self-talk downward. Mute 3 comparison triggers and switch to your Dopamine Menu.",
    "enS": "\"I am comparing my messy Chapter 4 to someone else’s edited Chapter 20—step back now.\"",
    "enL": [
      "Mute (without drama) 3 accounts that reliably trigger inadequacy.",
      "Write down 3 concrete skills you possessed neither 12 months ago nor by luck.",
      "Open Dopamine Menu Builder below to spend the next 15 minutes offline."
    ],
    "koT": "알고리즘 비교 숙취 (시선 전환 필요)",
    "koD": "타인의 화려한 결과물만 반복 시청하며 내 속도를 과소평가하고 있습니다. 비교를 부르는 계정 3곳을 조용히 뮤트하세요.",
    "koS": "“지금 나는 남의 편집된 20장 결과물을 내 치열한 4장 과정과 불공평하게 비교 중이다.”",
    "koL": [
      "볼 때마다 기운 빠지는 계정 3곳을 조용히 ‘뮤트(알림 끄기)’ 하세요.",
      "1년 전보다 내가 분명히 더 잘 다루게 된 현실 기술 3가지를 적어보세요.",
      "아래 도파민 메뉴판에서 폰 없이 기분 전환할 15분 활동을 고르세요."
    ],
    "jaT": "比較アルゴリズム疲れ（視点の切り替え時）",
    "jaD": "他人の成功ハイライトを見すぎて自信を削っています。3アカウントを静かにミュートに。",
    "jaS": "「他人の編集済み20章と、自分の未完成4章を比べるのを今やめる。」",
    "jaL": [
      "疲れるアカウントを3つミュート。",
      "1年前よりできることを3つ書く。",
      "ドーパミンメニューで画面オフ。"
    ],
    "zhT": "算法比较宿醉（需要抽离重塑认知）",
    "zhD": "正在用别人的精致高光对比自己忙碌的日常？先把最让你焦虑的3个账号静音。",
    "zhS": "“我正拿着自己粗糙的第4章，不公平地去撞别人精修过的第20章。”",
    "zhL": [
      "默默静音3个总让你自我怀疑的账号。",
      "写下今年比去年实在进步的3项小能力。",
      "立刻用多巴胺菜单换掉刷屏。"
    ],
    "esT": "Resaca de Comparación",
    "esD": "Silencia 3 cuentas que detonan insuficiencia hoy.",
    "esS": "\"Comparo mi borrador con la vitrina ajena—doy un paso atrás.\"",
    "esL": [
      "Silencia 3 cuentas.",
      "Lista 3 avances reales tuyos.",
      "Usa el Menú de Dopamina."
    ],
    "ptT": "Ressaca de Comparação",
    "ptD": "Silencie 3 perfis que minam sua paz hoje.",
    "ptS": "\"Comparo meu capítulo 4 real com o capítulo 20 editado dos outros.\"",
    "ptL": [
      "Silencie 3 perfis gatilho.",
      "Liste 3 evoluções suas.",
      "Abra o Menu de Dopamina."
    ],
    "deT": "Vergleichs-Kater",
    "deD": "Schalte heute 3 Konten stumm, die Druck auslösen.",
    "deS": "„Ich vergleiche mein unfertiges Kapitel 4 mit fremden Highlights.“",
    "deL": [
      "3 Accounts stummschalten.",
      "3 echte Fortschritte notieren.",
      "Dopamin-Menü öffnen."
    ],
    "frT": "Gueule de Bois des Réseaux",
    "frD": "Mettez en sourdine 3 comptes anxiogènes dès aujourd’hui.",
    "frS": "« Je compare mon chapitre 4 en cours à la vitrine retouchée d’un autre. »",
    "frL": [
      "Couper 3 comptes déclencheurs.",
      "Noter 3 progrès réels.",
      "Lancer le Menu Dopamine."
    ]
  },
  "low": {
    "enT": "Acute Self-Doubt & Feed Envy Loop",
    "enD": "Comparison scrolling and perfectionist procrastination are feeding heavy exhaustion. Step off comparison feeds for 48 hours and anchor in your Proof Vault.",
    "enS": "\"Close the comparison tab for 48 hours; finish 1 imperfect 15-minute draft instead.\"",
    "enL": [
      "Take a crisp 48-hour break from LinkedIn/Instagram/short-form feeds.",
      "Write 5 messy lines on any parked draft without letting perfection veto it.",
      "Explore Imposter Proof Vault below to rebuild honest factual self-evidence."
    ],
    "koT": "심한 자기의심·비교 소진 루프",
    "koD": "비교 피드 시청과 완벽주의 미루기가 맞물려 에너지를 크게 깎고 있습니다. 앞으로 48시간만 비교 피드를 닫고 불완전한 초안 5줄을 적어보세요.",
    "koS": "“앞으로 48시간 동안 비교 피드를 닫고, 완벽하지 않은 내 초안 5줄부터 쓴다.”",
    "koL": [
      "딱 48시간만 인스타·링크드인·쇼츠 피드 접속을 쉬어 보세요.",
      "미뤄둔 작업의 5줄짜리 거친 초안만 오늘 15분 내로 써보세요.",
      "아래 가면증후군 증거 보관소에서 내 실제 성취 기록을 확인하세요."
    ],
    "jaT": "強い自己疑念＆SNS比較ループ",
    "jaD": "比較視聴と完璧主義の先延ばしが重なっています。48時間SNSを離れ雑な5行の下書きを。",
    "jaS": "「48時間比較フィードを閉じ、不完全な下書きを5行書く。」",
    "jaL": [
      "48時間だけSNSから離れる。",
      "完璧を求めず5行だけ書く。",
      "成果証拠ボルトを使う。"
    ],
    "zhT": "重度自我怀疑与刷屏焦虑循环",
    "zhD": "攀比内容加上完美主义拖延正严重耗光心力。停刷比较类平台48小时，只动笔写下5行粗糙草稿。",
    "zhS": "“未来48小时合上攀比信息流，先写完5行不完美的草稿。”",
    "zhL": [
      "停刷社媒/职场晒图48小时。",
      "先写出5行不追求完美的起步。",
      "打开下方冒充者证据库重塑自信。"
    ],
    "esT": "Bucle Intenso de Autoduda",
    "esD": "Toma 48h fuera de feeds comparativos y crea 5 líneas.",
    "esS": "\"48 horas sin redes comparativas; hoy escribo 5 líneas reales.\"",
    "esL": [
      "Pausa 48h de redes.",
      "Crea un borrador imperfecto.",
      "Usa Bóveda de Logros."
    ],
    "ptT": "Ciclo Intenso de Autodúvida",
    "ptD": "Faça 48h de pausa em redes comparativas e faça 1 rascunho.",
    "ptS": "\"48h fora de vitrines; hoje faço 5 linhas reais do meu jeito.\"",
    "ptL": [
      "Pausa 48h de feeds.",
      "Rascunho imperfeito de 15m.",
      "Abrir Cofre de Provas."
    ],
    "deT": "Akute Selbstzweifel-Schleife",
    "deD": "Mach 48 Std. Feed-Pause und schreibe 5 unperfekte Zeilen.",
    "deS": "„48 Stunden ohne Vergleichs-Feeds – heute nur 5 echte Zeilen.“",
    "deL": [
      "48 Std. Feed-Detox.",
      "Unperfekten Entwurf starten.",
      "Proof Vault öffnen."
    ],
    "frT": "Boucle Intense de Doute",
    "frD": "Faites 48h de pause des fils anxiogènes et créez 5 lignes.",
    "frS": "« 48h hors des fils comparatifs ; j’écris 5 vraies lignes imparfaites. »",
    "frL": [
      "Pause 48h des réseaux.",
      "Brouillon imparfait 15 min.",
      "Ouvrir Coffre de Preuves."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_comparison_detox_v1";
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "comparison_detox_complete", { tool_slug: "imposter-comparison-detox-calculator", result_band: res.band, locale: state.lang });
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
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/imposter-comparison-detox-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "imposter-comparison-detox-calculator", filename: "dopabrain-imposter-comparison-detox-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/imposter-comparison-detox-calculator.html",
          emoji: "🪞", badge: "SELF-TRUST PSYCHOLOGY • COMPARISON DETOX",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Self-Trust", pct: res.pct, valueText: res.pct + '%', color: "#8b5cf6" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#8b5cf6", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
