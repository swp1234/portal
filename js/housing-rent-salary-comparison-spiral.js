/* Housing, Rent & Wealth-Gap Comparison Anxiety Reset — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_housing_spiral_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "listing_doomscroll",
      "en": "Real-Estate Doom-Browsing — Checking home prices or rent maps late at night with a heavy chest",
      "ko": "부동산 호가 둠스크롤 — 밤늦게 아파트 실거래가·월세 시세만 보며 가슴이 답답해짐",
      "zh": "深夜刷房价内耗 — 明知买不起或暂不换房，半夜仍刷房价房租越刷越闷",
      "ja": "深夜の不動産アプリ巡回 — 買う予定もないのに物件価格を見続けて胸が重くなる",
      "es": "Navegación ansiosa de portales — Mirar precios de casas o alquileres de noche con presión en el pecho",
      "pt": "Scroll ansioso de imóveis — Olhar preços de casas ou aluguéis de madrugada com aperto no peito",
      "de": "Immobilien-Doomscrolling — Spätabends Miet- und Kaufpreise wälzen mit Druck auf der Brust",
      "fr": "Doomscroll immobilier — Parcourir annonces et loyers tard le soir le cœur lourd"
    },
    {
      "id": "hidden_headstarts",
      "en": "Invisible Head-Starts — Comparing your solo path to peers who had family help or different timing",
      "ko": "보이지 않는 출발선 무시 — 부모 지원·시기가 다른 타인의 결과와 내 현재를 단순 비교함",
      "zh": "忽略隐形起跑线 — 拿白手起家的自己去和有家庭托举或周期红利的人硬比",
      "ja": "見えないスタート差の無視 — 家族支援や時期が違う他人の結果と自分を単純比較する",
      "es": "Ventajas ocultas — Comparar tu camino en solitario con quienes tuvieron apoyo familiar u otro momento",
      "pt": "Vantagens ocultas — Comparar sua caminhada solo com quem teve apoio familiar ou outro timing",
      "de": "Unsichtbare Startvorteile — Deinen eigenen Weg mit fremdem Erbe oder Timing vergleichen",
      "fr": "Départs inégaux oubliés — Comparer votre parcours solo à des aides familiales invisibles"
    },
    {
      "id": "timeline_shame",
      "en": "\"Behind Schedule\" Shame — Feeling your whole life is failing because of one macro cost curve",
      "ko": "인생 지각 자책 — 거시경제 주거비 곡선 때문에 내 인생 전체가 실패한 것처럼 느껴짐",
      "zh": "“人生落后”羞耻感 — 因为宏观房价曲线就否定自己这些年的所有努力",
      "ja": "「遅れている」自責 — マクロの住宅費高騰のせいで自分の人生全体が失敗に思える",
      "es": "Vergüenza de ir \"atrasado\" — Sentir que toda tu vida falla por una curva macro de costos",
      "pt": "Vergonha de estar \"atrasado\" — Sentir que a vida inteira falhou por causa de uma curva macro de custos",
      "de": "„Zu spät dran“-Scham — Wegen einer Makro-Preiskurve das ganze Leben kleinreden",
      "fr": "Honte d’être « en retard » — Juger toute votre vie à l’aune d’une courbe macroéconomique"
    },
    {
      "id": "panic_risk_urge",
      "en": "Desperation Risk Urge — Feeling pushed toward reckless shortcuts just to \"catch up fast\"",
      "ko": "조급한 한방 유혹 — 격차를 단번에 따라잡으려 무리한 영끌·고위험 베팅이 떠오름",
      "zh": "孤注一掷冲动 — 为了“快速追上差距”突然想冒险走高风险捷径",
      "ja": "一発逆転の焦り — 差を一気に縮めようと無謀なリスクを取りたくなる",
      "es": "Urgencia temeraria — Sentir empuje hacia apuestas arriesgadas solo por \"alcanzar rápido\"",
      "pt": "Impulso desesperado de risco — Sentir pressão para arriscar tudo só para \"alcançar rápido\"",
      "de": "Verzweiflungs-Risikodrang — Versuchung zu riskanten Abkürzungen zum „Aufholen“",
      "fr": "Pulsion de raccourci risqué — Tentation de coups risqués pour « rattraper vite »"
    },
    {
      "id": "present_joy_loss",
      "en": "Erased Present Peace — Losing appreciation for today’s roof, health, and calm relationships",
      "ko": "현재 평온 상실 — 오늘 누리는 건강·보금자리·소중한 관계의 온기가 전혀 안 느껴짐",
      "zh": "当下幸福感归零 — 眼里只剩数字落差，感受不到此刻健康与生活的温度",
      "ja": "今の平穏の喪失 — 今日の健康や住まい・身近な人との温かさが見えなくなる",
      "es": "Pérdida de calma presente — Dejar de valorar tu techo actual, tu salud y tus vínculos tranquilos",
      "pt": "Perda da paz atual — Parar de valorizar o teto, a saúde e as relações calmas que já existem hoje",
      "de": "Verlorene Gegenwart — Heutige Gesundheit, Zuhause und Ruhe völlig ausblenden",
      "fr": "Présent effacé — Ne plus ressentir la valeur de votre santé et de vos liens actuels"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Heavy Macro-Comparison Spiral — Close Price Apps & Separate Effort From Macro Markets",
      "enD": "Housing and wage curves are structural macro waves—not personal report cards. Comparing in the dark breeds desperation risk, while calm steady agency builds real resilience.",
      "enS": "\"My worth and future are not measured by a real-estate app at midnight. I focus strictly on the next calm step inside my control.\"",
      "enL": [
        "Close real-estate portals and anonymous salary forums for the next 72 hours.",
        "Write down 1 concrete skill, savings habit, or rest step you actually control this week.",
        "Never make major financial or risk decisions while feeling \"behind.\""
      ],
      "koT": "깊은 자산 비교 소용돌이 — 시세 앱을 닫고 내 노력과 거시 시장을 분리하세요",
      "koD": "주거비와 금리 곡선은 개인의 성적표가 아니라 거시경제 구조의 파도입니다. 밤중 비교는 무리한 조급함만 키울 뿐, 차분한 내 속도와 체력이 진짜 자산을 지킵니다.",
      "koS": "\"내 가치와 미래는 자정의 부동산 시세 앱이 결정하지 않는다. 나는 내가 통제할 수 있는 다음 한 걸음에만 집중한다.\"",
      "koL": [
        "앞으로 72시간 동안 부동산 시세 앱과 익명 연봉·자산 게시판을 닫아 두세요.",
        "이번 주 내가 직접 통제할 수 있는 역량·저축·휴식 행동 1가지만 적으세요.",
        "\"뒤처졌다\"는 조급함이 올라올 때는 절대 큰 재무·투자 결정을 내리지 마세요."
      ],
      "zhT": "重度资产比较漩涡 — 关掉房价行情，把个人价值与宏观周期拆开",
      "zhD": "房价与收入曲线是宏观结构波动，绝不是你的个人成绩单。深夜焦虑只会诱发盲目冒险，稳住身心和核心技能才是最强护城河。",
      "zhS": "“我的价值与未来不由半夜的房价软件定义。我只专注掌控范围内的下一个踏实动作。”",
      "zhL": [
        "未来 72 小时关闭房产行情软件与匿名薪资攀比社区。",
        "写下本周你真正能掌控的 1 个技能提升、储蓄或睡眠习惯。",
        "绝不在“觉得落后”的焦虑情绪里做任何高风险决定。"
      ],
      "jaT": "強い資産比較スパイラル — 価格アプリを閉じ自分の努力とマクロ市場を切り離す",
      "jaD": "住宅価格や相場は個人の成績表ではなくマクロ構造の波です。夜の比較は焦りリスクを生むだけ。自分のペースとスキルが確かな土台になります。",
      "jaS": "「私の価値と未来は深夜の不動産アプリが決めるものではない。自分で動かせる次の一歩に集中する。」",
      "jaL": [
        "72時間、不動産アプリと匿名資産掲示板を閉じる。",
        "今週自分でコントロールできるスキル・貯蓄・休息の1歩だけ書く。",
        "「遅れている」と感じる焦りの中では大きなリスク判断をしない。"
      ],
      "esT": "Espiral pesada de macro-comparación — Cierra portales y separa tu esfuerzo del mercado macro",
      "esD": "Las curvas de vivienda y salarios son olas macro estructurales, no boletines de nota personal. Comparar a oscuras alimenta riesgos desesperados; avanzar con calma construye solidez real.",
      "esS": "\"Mi valor y mi futuro no se miden en una app inmobiliaria a medianoche. Me centro solo en el siguiente paso sereno bajo mi control.\"",
      "esL": [
        "Cierra portales inmobiliarios y foros anónimos de sueldos durante las próximas 72 horas.",
        "Anota 1 habilidad concreta, hábito de ahorro o descanso que sí controlas esta semana.",
        "Jamás tomes decisiones grandes de riesgo sintiéndote \"atrasado\"."
      ],
      "ptT": "Espiral pesada de macrocomparação — Feche portais e separe seu esforço do mercado macro",
      "ptD": "Curvas de imóveis e salários são ondas estruturais macro, não boletins de valor pessoal. Comparar no escuro gera risco desesperado; constância calma constrói solidez real.",
      "ptS": "\"Meu valor e futuro não são medidos em um app de imóveis à meia-noite. Foco estritamente no próximo passo calmo sob meu controle.\"",
      "ptL": [
        "Feche portais imobiliários e fóruns anônimos de salário pelas próximas 72 horas.",
        "Anote 1 habilidade, hábito de poupança ou descanso real que você controla esta semana.",
        "Nunca tome decisões financeiras ou de risco grandes sentindo-se \"atrasado\"."
      ],
      "deT": "Starke Vergleichs-Spirale — Preis-Apps schließen & Eigenwert vom Markt trennen",
      "deD": "Wohnungs- und Zinskurven sind Makro-Wellen, kein persönliches Zeugnis. Nächtliches Vergleichen schürt riskante Hektik; ruhige Schritte bauen echte Stärke.",
      "deS": "„Mein Wert wird nicht um Mitternacht von einer Immobilien-App bestimmt. Ich fokussiere mich auf den nächsten ruhigen Schritt in meiner Hand.“",
      "deL": [
        "Immobilien-Portale und anonyme Gehaltsforen für 72 Stunden schließen.",
        "Einen konkreten Schritt (Skill, Sparrate, Schlaf) notieren, den du diese Woche steuerst.",
        "Nie aus dem Gefühl des „Hinterherhinkens“ riskante Entscheidungen treffen."
      ],
      "frT": "Spirale de comparaison forte — Fermez les applis immobilières et séparez valeur et marché",
      "frD": "Les courbes immobilières sont des vagues macroéconomiques, pas un bulletin de notes personnel. Revenez à vos leviers concrets et sereins.",
      "frS": "« Ma valeur ne se mesure pas sur une appli immobilière à minuit. Je me concentre sur le prochain pas calme en mon pouvoir. »",
      "frL": [
        "Fermez les portails immobiliers et forums de salaires pendant 72 heures.",
        "Notez une action concrète sous votre contrôle cette semaine (compétence, épargne, repos).",
        "Ne prenez jamais de décision risquée sous le sentiment d’être « en retard »."
      ]
    },
    "mid": {
      "enT": "Moderate Comparison Strain — Zoom Back Into Your Own 90-Day Horizon",
      "enD": "Measuring progress against yourself 12 months ago restores clarity immediately.",
      "enS": "\"My timeline is unique—steady direction beats anxious speed.\"",
      "enL": [
        "Mute 3 status-bragging or market-doom accounts today.",
        "Name 2 real stability wins you built over the past year.",
        "Schedule one joyful low-cost evening this week."
      ],
      "koT": "중간 비교 피로 — 남의 타임라인 대신 내 90일 시야로 돌아오세요",
      "koD": "타인의 10년 차 결과 대신 1년 전의 나와 비교하면 내 성장의 궤적이 선명하게 보입니다.",
      "koS": "\"나만의 시간표는 고유하며, 꾸준한 방향이 조급한 속도를 이긴다.\"",
      "koL": [
        "과시·공포를 부추기는 계정 3개를 오늘 뮤트하세요.",
        "지난 1년간 내가 직접 일궈 낸 안정과 성장 2가지를 적어 보세요.",
        "이번 주 적은 비용으로도 충분히 행복한 저녁 1번을 예약하세요."
      ],
      "zhT": "中度落差疲惫 — 把视线收回自己的 90 天成长周期",
      "zhD": "拿现在的自己对比 12 个月前的自己，清晰感会立刻回来。",
      "zhS": "“每个人都有自己的时区，稳健方向胜过焦虑赶路。”",
      "zhL": [
        "今天静音 3 个贩卖阶层焦虑的账号。",
        "写下过去一年你靠自己稳住的 2 项真实进步。",
        "本周安排一个低成本却非常愉悦的傍晚。"
      ],
      "jaT": "中程度の比較疲れ — 他人の年表ではなく自分の90日視点へ戻す",
      "jaD": "他人の結果ではなく1年前の自分と比べるだけで視界が晴れます。",
      "jaS": "「自分のタイムラインは唯一無二。焦る速さより確かな方向が勝つ。」",
      "jaL": [
        "不安や自慢を煽るアカウントを3つミュートする。",
        "この1年で自分が築いた確かな前進を2つ書き出す。",
        "今週低コストで心満たされる夜を1回つくる。"
      ],
      "esT": "Tensión moderada — Vuelve a enfocar tu propio horizonte de 90 días",
      "esD": "Medir tu avance frente a ti hace 12 meses devuelve claridad al instante.",
      "esS": "\"Mi cronograma es único; una dirección firme vence a la prisa ansiosa.\"",
      "esL": [
        "Silencia hoy 3 cuentas que presumen estatus o anuncian catástrofes.",
        "Nombra 2 logros reales de estabilidad que construiste este año.",
        "Programa una tarde alegre de bajo costo esta semana."
      ],
      "ptT": "Tensão moderada de comparação — Retome seu próprio horizonte de 90 dias",
      "ptD": "Medir progresso contra você mesmo de 12 meses atrás restaura clareza na hora.",
      "ptS": "\"Minha linha do tempo é única — direção firme vence pressa ansiosa.\"",
      "ptL": [
        "Silencie hoje 3 contas de ostentação ou catastrofismo econômico.",
        "Cite 2 conquistas reais de estabilidade que você construiu no último ano.",
        "Agende uma noite gostosa e econômica nesta semana."
      ],
      "deT": "Mittlere Vergleichslast — Zurück auf deinen eigenen 90-Tage-Horizont",
      "deD": "Dich mit dir selbst vor 12 Monaten zu vergleichen bringt sofort Klarheit zurück.",
      "deS": "„Mein Zeitplan ist einzigartig – ruhige Richtung schlägt hektisches Tempo.“",
      "deL": [
        "3 Status- oder Krisen-Accounts heute stummschalten.",
        "2 echte Fortschritte deines letzten Jahres notieren.",
        "Einen schönen, entspannten Abend diese Woche einplanen."
      ],
      "frT": "Tension de comparaison modérée — Revenez à votre horizon de 90 jours",
      "frD": "Vous comparer à vous-même il y a 12 mois redonne aussitôt de la clarté.",
      "frS": "« Mon rythme est unique : une direction constante bat la vitesse anxieuse. »",
      "frL": [
        "Coupez 3 comptes ostentatoires ou catastrophistes aujourd’hui.",
        "Notez 2 vrais progrès bâtis au cours de l’année écoulée.",
        "Planifiez une soirée simple et joyeuse cette semaine."
      ]
    },
    "high": {
      "enT": "Grounded Self-Paced Perspective — Resilient Against Status Noise",
      "enD": "You run your own race with calm focus on health, craft, and sustainable progress.",
      "enS": "\"Enoughness and steady growth beat endless comparison every day.\"",
      "enL": [
        "Keep anonymous comparison boards out of your routine.",
        "Protect sleep and real-life friendships.",
        "Review your own personal goals once a quarter."
      ],
      "koT": "단단한 자기 페이스 — 자산·지위 소음에 흔들리지 않는 상태",
      "koD": "건강·실력·지속 가능한 성장에 집중하며 나만의 페이스를 멋지게 지키고 있습니다.",
      "koS": "\"충분함을 아는 평온과 꾸준한 성장이 끝없는 비교를 매일 이긴다.\"",
      "koL": [
        "익명 비교 게시판을 일상에서 계속 멀리하세요.",
        "숙면과 현실의 따뜻한 인간관계를 지켜 나가세요.",
        "분기마다 오직 나만의 기준으로 목표를 점검하세요."
      ],
      "zhT": "稳健自有节奏 — 不被阶层噪音动摇",
      "zhD": "你稳稳跑在自己的赛道上，专注健康、本领与长期复利。",
      "zhS": "“知足的安稳与持续成长，每一天都胜过无休止的比较。”",
      "zhL": [
        "继续远离匿名攀比论坛。",
        "守护好睡眠与真实人际温度。",
        "每季度只按自己的坐标系复盘一次。"
      ],
      "jaT": "揺るがないマイペース視点 — ステータス雑音に強い状態",
      "jaD": "健康・実力・持続可能な前進に軸足を置き、自分らしいペースを守れています。",
      "jaS": "「足るを知る平穏と着実な成長が、終わらない比較に毎日勝つ。」",
      "jaL": [
        "匿名比較掲示板から距離を保ち続ける。",
        "睡眠とリアルな人間関係を大切にする。",
        "四半期に一度だけ自分の基準で振り返る。"
      ],
      "esT": "Perspectiva firme a tu propio ritmo — Resistente al ruido de estatus",
      "esD": "Corres tu propia carrera cuidando salud, oficio y progreso sostenible.",
      "esS": "\"Suficiencia y crecimiento constante vencen cada día a la comparación infinita.\"",
      "esL": [
        "Mantén foros anónimos de comparación fuera de tu rutina.",
        "Protege sueño y amistades reales.",
        "Revisa tus propias metas personales una vez por trimestre."
      ],
      "ptT": "Perspectiva firme no próprio ritmo — Resiliente ao barulho de status",
      "ptD": "Você corre a sua própria prova com foco sereno em saúde, ofício e avanço sustentável.",
      "ptS": "\"Suficiência e crescimento firme vencem comparação infinita todo dia.\"",
      "ptL": [
        "Deixe fóruns anônimos de comparação fora da rotina.",
        "Proteja sono e amizades reais.",
        "Revise suas metas pessoais uma vez por trimestre."
      ],
      "deT": "Geerdetes eigenes Tempo — Stabil gegen Status-Lärm",
      "deD": "Du läufst dein eigenes Rennen mit ruhigem Fokus auf Gesundheit und Substanz.",
      "deS": "„Genug und stetiges Wachstum schlagen ewigen Vergleich jeden Tag.“",
      "deL": [
        "Anonyme Vergleichsforen weiter meiden.",
        "Schlaf und echte Freundschaften schützen.",
        "Eigene Ziele einmal pro Quartal ruhig prüfen."
      ],
      "frT": "Perspective sereine à votre rythme — Solide face au bruit statutaire",
      "frD": "Vous avancez sur votre propre voie avec sérénité et constance.",
      "frS": "« La sérénité et la constance l’emportent chaque jour sur la comparaison. »",
      "frL": [
        "Restez loin des forums anonymes de comparaison.",
        "Protégez votre sommeil et vos vrais liens.",
        "Faites le point sur vos propres objectifs chaque trimestre."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Housing, Rent & Wealth-Gap Comparison Anxiety Reset | DopaBrain",
    "metaDesc": "Doom-browsing real-estate listings, rent calculators, or peer net-worth threads at midnight? Cool macro-economic comparison overwhelm and reclaim calm agency locally.",
    "kicker": "BEHAVIORAL PSYCHOLOGY • HOUSING & WEALTH-GAP COMPARISON RESET",
    "heroTitle": "Housing, Rent & Wealth-Gap Comparison Anxiety Reset",
    "heroLead": "Doom-browsing real-estate listings, rent calculators, or peer net-worth threads at midnight? Cool macro-economic comparison overwhelm and reclaim calm agency locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WEALTH-GAP COMPARISON LOAD (1 = GROUNDED, 5 = SPIRALING)",
    "step1Title": "How heavily are real-estate feeds and peer wealth timelines weighing on your peace tonight?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Calm Comparison & Reclaim Next Step",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Feeling behind on housing, rent & peer milestones?",
    "stickySub": "Free Future Self Archetype Test",
    "stickyBtn": "Future Self →",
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
    "title": "부동산·월세·자산 격차 비교 불안 리셋 | DopaBrain",
    "metaDesc": "집값 앱과 또래 연봉·자산 글을 보며 느끼는 상대적 박탈감을 진정시키고 내가 통제 가능한 다음 1걸음에 집중합니다.",
    "kicker": "행동심리 · 집값·월세·자산 격차 비교 불안 & 조급함 3분 리셋",
    "heroTitle": "부동산·월세·자산 격차 비교 불안 리셋",
    "heroLead": "집값 앱과 또래 연봉·자산 글을 보며 느끼는 상대적 박탈감을 진정시키고 내가 통제 가능한 다음 1걸음에 집중합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 자산·주거 비교 불안 강도 점검 (1 = 안정, 5 = 소용돌이)",
    "step1Title": "부동산 시세 앱과 또래 자산 타임라인이 오늘 밤 마음의 평온을 얼마나 짓누르고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "비교 불안 가라앉히고 내 속도 찾기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "집값·월세·또래 자산 격차 비교로 마음이 무거운가요?",
    "stickySub": "무료 미래의 나 원형 테스트",
    "stickyBtn": "미래의 나 →",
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
    "title": "房价租金与财富落差焦虑重置器 | DopaBrain",
    "metaDesc": "半夜刷房价、房租和同龄人净资产帖子越看越窒息？平复宏观比较焦虑，聚焦可掌控的一步。",
    "heroTitle": "房价租金与财富落差焦虑重置器",
    "heroLead": "半夜刷房价、房租和同龄人净资产帖子越看越窒息？平复宏观比较焦虑，聚焦可掌控的一步。",
    "step1Title": "房价租金与财富落差焦虑重置器",
    "skip": "跳到工具",
    "back": "← 心理健康实验室",
    "langLabel": "语言：",
    "chip1": "5 项冲动信号",
    "chip2": "冷静缓冲锁",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 评估当下冲动强度（1 = 平静，5 = 强烈）",
    "step1Sub": "所有评分与笔记仅保存在本地浏览器，绝不上传至任何服务器。",
    "inputLabel": "选填：我给自己的 1 句冷静底线（100% 本地私密）：",
    "ctaBtn": "生成我的冷静行动方案",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的行为心理冷静方案",
    "noteTitle": "我的个人冷静备忘",
    "meterLabel": "理性稳定指数",
    "scriptTitle": "立即稳住情绪的 1 句自救台词",
    "stepsTitle": "现在就能执行的 3 个稳妥步骤",
    "storyBtn": "保存 1080×1920 摘要卡 (PNG)",
    "copyBtn": "复制台词",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "教育与自我反思说明：",
    "discText": "本交互式工具仅供行为心理科普与自我觉察参考，不构成投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "台词已复制！",
    "shared": "工具链接已复制！",
    "savedCard": "1080×1920 PNG 摘要卡已保存！"
  },
  "ja": {
    "title": "住宅費・家賃・資産格差比較リセット | DopaBrain",
    "metaDesc": "深夜に不動産アプリや同世代資産投稿を見て焦る心を鎮め、自分のペースと次の1歩へ戻します。",
    "heroTitle": "住宅費・家賃・資産格差比較リセット",
    "heroLead": "深夜に不動産アプリや同世代資産投稿を見て焦る心を鎮め、自分のペースと次の1歩へ戻します。",
    "step1Title": "住宅費・家賃・資産格差比較リセット",
    "skip": "ツールへ移動",
    "back": "← メンタルウェルネスラボ",
    "langLabel": "言語:",
    "chip1": "5つの衝動サイン",
    "chip2": "クールダウン設計",
    "chip3": "100%ローカル完結",
    "step1Badge": "STEP 1 • 今の衝動レベルを確認（1 = 穏やか、5 = 強い）",
    "step1Sub": "すべての回答とメモはお使いのブラウザ内のみに保存され、外部送信されません。",
    "inputLabel": "任意：自分用の冷静メモ1行（100%ローカル保存）：",
    "ctaBtn": "冷静リセットプランを作成",
    "resetBtn": "リセット",
    "resultBadge": "STEP 2 • 行動心理に基づく冷静プロトコル",
    "noteTitle": "自分のクールダウンメモ",
    "meterLabel": "理性バランス指数",
    "scriptTitle": "衝動を止める一言スクリプト",
    "stepsTitle": "今すぐ実行できる3つのステップ",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "スクリプトをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "教育・自己省察に関するご案内:",
    "discText": "本ツールは行動心理学に基づく教育用セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "スクリプトをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！"
  },
  "es": {
    "title": "Reset de Ansiedad por Vivienda y Brecha Salarial | DopaBrain",
    "metaDesc": "Calma la comparación económica nocturna y enfócate en tu propio ritmo controlable.",
    "heroTitle": "Reset de Ansiedad por Vivienda y Brecha Salarial",
    "heroLead": "Calma la comparación económica nocturna y enfócate en tu propio ritmo controlable.",
    "step1Title": "Reset de Ansiedad por Vivienda y Brecha Salarial",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "chip1": "5 señales de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100 % local",
    "step1Badge": "PASO 1 • EVALÚA LA INTENSIDAD DEL IMPULSO (1 = CALMA, 5 = ALTO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local.",
    "inputLabel": "Opcional: Tu regla personal de calma (100 % local):",
    "ctaBtn": "Crear mi plan de calma",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA",
    "noteTitle": "Mi nota personal",
    "meterLabel": "Índice de claridad",
    "scriptTitle": "Frase clave de pausa",
    "stepsTitle": "3 pasos inmediatos",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Referencias psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Herramienta educativa de autorreflexión conductual; no es asesoría financiera ni diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG guardada!"
  },
  "pt": {
    "title": "Reset de Ansiedade por Moradia e Comparação Salarial | DopaBrain",
    "metaDesc": "Acalme a sensação de atraso financeiro e recupere foco no que você controla.",
    "heroTitle": "Reset de Ansiedade por Moradia e Comparação Salarial",
    "heroLead": "Acalme a sensação de atraso financeiro e recupere foco no que você controla.",
    "step1Title": "Reset de Ansiedade por Moradia e Comparação Salarial",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "chip1": "5 sinais de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100% local",
    "step1Badge": "ETAPA 1 • AVALIE A INTENSIDADE DO IMPULSO (1 = CALMO, 5 = FORTE)",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador local.",
    "inputLabel": "Opcional: Sua regra pessoal de calma (100% local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resetBtn": "Redefinir",
    "resultBadge": "ETAPA 2 • SEU PROTOCOLO DE CALMA",
    "noteTitle": "Minha nota pessoal",
    "meterLabel": "Índice de clareza",
    "scriptTitle": "Frase de pausa",
    "stepsTitle": "3 passos imediatos",
    "storyBtn": "Salvar cartão 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG salvo!"
  },
  "de": {
    "title": "Wohnungs-, Miet- & Vermögensvergleich-Reset | DopaBrain",
    "metaDesc": "Beruhige nächtlichen Immobilien- und Gehaltsvergleich und finde zurück zu deinem Tempo.",
    "heroTitle": "Wohnungs-, Miet- & Vermögensvergleich-Reset",
    "heroLead": "Beruhige nächtlichen Immobilien- und Gehaltsvergleich und finde zurück zu deinem Tempo.",
    "step1Title": "Wohnungs-, Miet- & Vermögensvergleich-Reset",
    "skip": "Zum Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Sprache:",
    "chip1": "5 Impuls-Signale",
    "chip2": "Abkühl-Puffer",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULSSTÄRKE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Eingaben bleiben zu 100 % lokal in deinem Browser – keine Daten werden gesendet.",
    "inputLabel": "Optional: Mein persönlicher Ruhe-Merksatz (100 % lokal):",
    "ctaBtn": "Meinen Ruhe-Plan erstellen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER PLAN",
    "noteTitle": "Mein persönlicher Merksatz",
    "meterLabel": "Gelassenheits-Index",
    "scriptTitle": "Dein 1-Satz-Anker für diesen Moment",
    "stepsTitle": "3 sofort umsetzbare Schritte",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Redaktioneller Hinweis:",
    "discText": "Dieses interaktive Tool dient der verhaltenspsychologischen Selbstreflexion und ist keine Finanzberatung, klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Text kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Reset Anxiété Logement, Loyer & Écart de Revenus | DopaBrain",
    "metaDesc": "Apaisez la comparaison économique nocturne et reprenez la main sur votre propre rythme.",
    "heroTitle": "Reset Anxiété Logement, Loyer & Écart de Revenus",
    "heroLead": "Apaisez la comparaison économique nocturne et reprenez la main sur votre propre rythme.",
    "step1Title": "Reset Anxiété Logement, Loyer & Écart de Revenus",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "chip1": "5 signaux d’impulsion",
    "chip2": "Verrou de pause",
    "chip3": "100 % local & privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INTENSITÉ IMPULSIVE (1 = CALME, 5 = FORT)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur, sans aucun envoi serveur.",
    "inputLabel": "Facultatif : Ma phrase personnelle de recul (100 % local) :",
    "ctaBtn": "Générer mon protocole calme",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL",
    "noteTitle": "Ma note personnelle de recul",
    "meterLabel": "Indice de sérénité",
    "scriptTitle": "Phrase d’ancrage à garder en tête",
    "stepsTitle": "3 actions concrètes immédiates",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éducative d’autoréflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, et non un conseil financier, un diagnostic clinique ou un soin médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Phrase copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Сброс тревоги о жилье и сравнении доходов | DopaBrain",
    "metaDesc": "Успокойте ночное сравнение зарплат и цен на жильё и верните опору.",
    "heroTitle": "Сброс тревоги о жилье и сравнении доходов",
    "heroLead": "Успокойте ночное сравнение зарплат и цен на жильё и верните опору.",
    "step1Title": "Сброс тревоги о жилье и сравнении доходов",
    "skip": "К инструменту",
    "back": "← Лаборатория благополучия",
    "langLabel": "Язык:",
    "chip1": "5 сигналов импульса",
    "chip2": "Пауза охлаждения",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ СИЛУ ИМПУЛЬСА (1 = СПОКОЙНО, 5 = ОСТРО)",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: Ваше правило паузы (100% локально):",
    "ctaBtn": "Получить план спокойствия",
    "resetBtn": "Сбросить",
    "resultBadge": "ШАГ 2 • ВАШ ПРОТОКОЛ ПАУЗЫ",
    "noteTitle": "Моя заметка",
    "meterLabel": "Индекс ясности",
    "scriptTitle": "Фраза-якорь",
    "stepsTitle": "3 немедленных шага",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Психологические источники",
    "discTitle": "Образовательное примечание:",
    "discText": "Инструмент самонаблюдения; не является финансовой рекомендацией или медицинским диагнозом.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Скопировано!",
    "shared": "Ссылка скопирована!",
    "savedCard": "Карточка PNG сохранена!"
  },
  "hi": {
    "title": "हाउसिंग व सैलरी तुलना चिंता रीसेट | DopaBrain",
    "metaDesc": "आर्थिक तुलना का तनाव शांत करें और अपने नियंत्रण वाले कदम पर लौटें।",
    "heroTitle": "हाउसिंग व सैलरी तुलना चिंता रीसेट",
    "heroLead": "आर्थिक तुलना का तनाव शांत करें और अपने नियंत्रण वाले कदम पर लौटें।",
    "step1Title": "हाउसिंग व सैलरी तुलना चिंता रीसेट",
    "skip": "टूल पर जाएं",
    "back": "← वेलनेस लैब",
    "langLabel": "भाषा:",
    "chip1": "5 आवेग संकेत",
    "chip2": "शांत विराम लॉक",
    "chip3": "100% लोकल व निजी",
    "step1Badge": "चरण 1 • अभी के आवेग की तीव्रता जांचें (1 = शांत, 5 = तेज)",
    "step1Sub": "आपके सभी उत्तर 100% आपके ब्राउज़र में निजी रहते हैं।",
    "inputLabel": "वैकल्पिक: मेरा शांत नियम नोट (100% लोकल):",
    "ctaBtn": "मेरा शांत प्लान बनाएं",
    "resetBtn": "रीसेट",
    "resultBadge": "चरण 2 • आपका शांत व्यवहार प्लान",
    "noteTitle": "मेरा निजी नोट",
    "meterLabel": "स्पष्टता सूचकांक",
    "scriptTitle": "शांत रहने का मुख्य वाक्य",
    "stepsTitle": "तुरंत करने योग्य 3 कदम",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "वाक्य कॉपी करें",
    "shareBtn": "शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "शैक्षिक सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन टूल है; वित्तीय सलाह या चिकित्सकीय निदान नहीं है।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "कॉपी हो गया!",
    "shared": "लिंक कॉपी हुआ!",
    "savedCard": "PNG कार्ड सहेजा गया!"
  },
  "id": {
    "title": "Reset Cemas Harga Rumah & Perbandingan Gaji | DopaBrain",
    "metaDesc": "Redakan tekanan membandingkan aset dan fokus pada langkah nyata yang bisa dikontrol.",
    "heroTitle": "Reset Cemas Harga Rumah & Perbandingan Gaji",
    "heroLead": "Redakan tekanan membandingkan aset dan fokus pada langkah nyata yang bisa dikontrol.",
    "step1Title": "Reset Cemas Harga Rumah & Perbandingan Gaji",
    "skip": "Ke alat",
    "back": "← Lab Kesehatan Mental",
    "langLabel": "Bahasa:",
    "chip1": "5 sinyal impuls",
    "chip2": "Jeda pendinginan",
    "chip3": "100% lokal & privat",
    "step1Badge": "LANGKAH 1 • CEK INTENSITAS IMPULS (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda.",
    "inputLabel": "Opsional: Catatan batas tenang pribadi (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resetBtn": "Reset",
    "resultBadge": "LANGKAH 2 • PROTOKOL TENANG ANDA",
    "noteTitle": "Catatan Pribadi Saya",
    "meterLabel": "Indeks Kejernihan",
    "scriptTitle": "Kalimat Penahan Impuls",
    "stepsTitle": "3 Langkah Segera",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Kalimat",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Referensi Psikologi",
    "discTitle": "Catatan Edukasi:",
    "discText": "Alat refleksi psikologi perilaku edukatif; bukan saran keuangan atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Disalin!",
    "shared": "Tautan disalin!",
    "savedCard": "Kartu PNG tersimpan!"
  },
  "tr": {
    "title": "Konut, Kira ve Gelir Kıyaslama Kaygısı Sıfırlama | DopaBrain",
    "metaDesc": "Gece emlak ve maaş kıyaslama bunaltısını yatıştırıp kendi hızınıza dönün.",
    "heroTitle": "Konut, Kira ve Gelir Kıyaslama Kaygısı Sıfırlama",
    "heroLead": "Gece emlak ve maaş kıyaslama bunaltısını yatıştırıp kendi hızınıza dönün.",
    "step1Title": "Konut, Kira ve Gelir Kıyaslama Kaygısı Sıfırlama",
    "skip": "Araca geç",
    "back": "← Zihin Sağlığı Labı",
    "langLabel": "Dil:",
    "chip1": "5 dürtü işareti",
    "chip2": "Sakinleşme kilidi",
    "chip3": "%100 yerel & gizli",
    "step1Badge": "ADIM 1 • ANLIK DÜRTÜ ŞİDDETİNİ ÖLÇ (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır, sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Kişisel sakinlik notum (%100 yerel):",
    "ctaBtn": "Sakinlik Planımı Oluştur",
    "resetBtn": "Sıfırla",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLİK PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Notum",
    "meterLabel": "Sakinlik İndeksi",
    "scriptTitle": "Dürtüyü Durduran Cümle",
    "stepsTitle": "Hemen Uygulanacak 3 Adım",
    "storyBtn": "1080×1920 Kartı Kaydet (PNG)",
    "copyBtn": "Cümleyi Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Referanslar",
    "discTitle": "Eğitici Uyarı:",
    "discText": "Bu araç davranışsal psikoloji öz-farkındalık aracıdır; finansal tavsiye veya klinik teşhis değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Kopyalandı!",
    "shared": "Bağlantı kopyalandı!",
    "savedCard": "PNG kart kaydedildi!"
  }
};
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "housing_comparison_reset_complete", { tool_slug: "housing-rent-salary-comparison-spiral", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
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
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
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
      var shareUrl = "https://dopabrain.com/portal/tools/housing-rent-salary-comparison-spiral.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "housing-rent-salary-comparison-spiral", filename: "dopabrain-housing-rent-salary-comparison-spiral-card.png",
        badge: "BEHAVIORAL PSYCHOLOGY • HOUSING & WEALTH-GAP COMPARISON RESET", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#0ea5e9", accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();