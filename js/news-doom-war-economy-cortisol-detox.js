/* Breaking Crisis-News & Doom-Headline Cortisol Detox — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_doom_news_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "breaking_pings",
      "en": "Breaking-Alert Cortisol — Red banners and push alerts firing your fight-or-flight reflex hourly",
      "ko": "속보 푸시 코르티솔 — 매시간 울리는 빨간 속보 알림이 교감신경을 자극함",
      "zh": "突发推送皮质醇 — 每小时弹出的红色快讯不断拉响惊恐警报",
      "ja": "速報通知コルチゾール — 1時間おきの赤い速報バナーが交感神経を刺激し続ける",
      "es": "Cortisol de última hora — Banners rojos y alertas push disparando alerta de lucha/huida cada hora",
      "pt": "Cortisol de plantão urgente — Tarjas vermelhas e alertas disparando luta ou fuga toda hora",
      "de": "Eilmeldungs-Cortisol — Rote Banner und Pings triggern stündlich Alarm",
      "fr": "Cortisol des alertes — Bandeaux rouges et pushs qui déclenchent l’alarme chaque heure"
    },
    {
      "id": "same_story_loop",
      "en": "Zero-New-Facts Refreshing — Reading 8 hot takes on the exact same bad story with zero new facts",
      "ko": "동일 기사 8회 반복 — 새로운 사실은 없는데 같은 악재의 자극적 해석만 8개째 읽음",
      "zh": "零增量重复刷 — 同一条坏消息刷了 8 篇情绪评论却没有任何新事实",
      "ja": "新事実なき反復閲覧 — 同じ悪いニュースの過激な解説ばかり8本読み続ける",
      "es": "Refrescar sin hechos nuevos — Leer 8 opiniones encendidas sobre la misma mala noticia sin datos nuevos",
      "pt": "Reler sem fatos novos — Ler 8 opiniões acaloradas da mesma notícia ruim sem nenhum dado novo",
      "de": "Null-Neuigkeits-Schleife — 8 hitzige Kommentare zur selben schlechten Nachricht lesen",
      "fr": "Boucle sans faits nouveaux — Lire 8 réactions chaudes sur la même mauvaise nouvelle"
    },
    {
      "id": "helpless_weight",
      "en": "Global Helplessness Weight — Carrying macro crises you cannot fix while neglecting your own day",
      "ko": "거시적 무력감 — 내가 바꿀 수 없는 세계 위기를 떠안느라 정작 내 오늘 일상이 무너짐",
      "zh": "宏观无力感 — 背负自己无力改变的全球危机，却顾不上眼前的正常生活",
      "ja": "世界的無力感 — 自分が動かせない危機を背負い込み自分の今日が疎かになる",
      "es": "Peso global de impotencia — Cargar crisis mundiales que no puedes resolver descuidando tu propio día",
      "pt": "Peso global de impotência — Carregar crises mundiais sem controle enquanto descuida do próprio dia",
      "de": "Globale Ohnmacht — Krisen schultern, die du nicht lösen kannst, während dein Tag leidet",
      "fr": "Impuissance globale — Porter des crises hors de portée en négligeant votre propre journée"
    },
    {
      "id": "bedtime_doom",
      "en": "Bedtime Doom Headlines — Reading crisis clips in bed right before trying to sleep",
      "ko": "취침 직전 위기 뉴스 — 잠들기 직전 침대에서 재난·폭락·갈등 기사를 읽음",
      "zh": "睡前刷灾难头条 — 关灯躺床前还在刷冲突、暴跌与危机短视频",
      "ja": "就寝前の破滅ニュース — 眠る直前のベッドで危機や暴落の動画を観る",
      "es": "Titulares catastróficos en la cama — Ver clips de crisis justo antes de intentar dormir",
      "pt": "Manchetes sombrias na cama — Ver vídeos de crise logo antes de tentar dormir",
      "de": "Bett-Doomscrolling — Krisen-Clips direkt vorm Einschlafen im Bett lesen",
      "fr": "Titres anxiogènes au lit — Lire des crises juste avant d’essayer de dormir"
    },
    {
      "id": "outrage_click",
      "en": "Outrage Headline Bait — Clicking extreme worst-case thumbnails engineered for clicks, not clarity",
      "ko": "분노·공포 낚시 클릭 — 차분한 사실 대신 \"완전 붕괴·충격\" 같은 극단적 썸네일을 클릭함",
      "zh": "极端标题党钩子 — 忍不住点开“彻底崩盘”“史上最惨”等专为点击率制造的封面",
      "ja": "極端サムネの罠 — 冷静な事実より「完全崩壊・衝撃」など恐怖系サムネを踏んでしまう",
      "es": "Anzuelo de indignación — Hacer clic en miniaturas extremas diseñadas para clics, no claridad",
      "pt": "Isca de indignação — Clicar em capas extremas feitas para cliques, não para clareza",
      "de": "Empörungs-Köder — Extreme „Total-Crash“-Thumbnails klicken statt nüchterner Analysen",
      "fr": "Appât à outrage — Cliquer des miniatures catastrophistes conçues pour le clic"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "News-Induced Threat Overload — Mute Breaking Pings & Switch to 1 Calm Daily Digest",
      "enD": "Research (McNaughton-Cassill; Buchanan et al.) shows just 3–5 minutes of doom-laden video news measurably spikes anxiety and gloom without making you better prepared. Reading one calm print/text summary once a day keeps you informed at 10% of the cortisol cost.",
      "enS": "\"Staying informed requires 10 calm minutes of text at midday—not 3 hours of breaking-alert adrenaline.\"",
      "enL": [
        "Turn OFF all breaking-news push alerts on your phone right now.",
        "Pick one fixed 10-minute midday text-only news window (never before 9 AM or after 8 PM).",
        "Step outside for 5 minutes and remind your eyes that your immediate street is calm right now."
      ],
      "koT": "뉴스 유발 위협 과부하 — 속보 알림을 끄고 하루 1회 텍스트 요약으로 전환하세요",
      "koD": "미디어 심리 연구에 따르면 자극적 위기 영상 뉴스를 단 3~5분만 시청해도 대비 능력은 늘지 않은 채 불안과 우울감이 유의미하게 상승합니다. 하루 1회 차분한 텍스트 요약으로 90%의 스트레스를 덜어내세요.",
      "koS": "\"세상을 아는 데는 3시간의 속보 아드레날린이 아니라, 낮 시간 10분의 차분한 텍스트 요약이면 충분하다.\"",
      "koL": [
        "지금 당장 스마트폰의 모든 뉴스 속보 푸시 알림을 끄세요.",
        "오전 9시 이전·저녁 8시 이후를 피해 낮 10분 텍스트 뉴스 창구 1개만 정하세요.",
        "5분간 창밖이나 거리를 걸으며 지금 내 주변 일상이 평온함을 눈에 직접 보여 주세요."
      ],
      "zhT": "新闻过载皮质醇偏高 — 关闭突发推送，改为每日 1 次平静文字简报",
      "zhD": "心理学研究表明，仅刷 3–5 分钟灾难渲染新闻就会显著拉升焦虑，却不会提高你的应对能力。每天白天看一次克制文字简报，既知情又省下 90% 皮质醇消耗。",
      "zhS": "“保持知情只需要午间 10 分钟平静文字阅读，而不是三小时的突发警报肾上腺素。”",
      "zhL": [
        "立即关闭手机上所有新闻快讯推送通知。",
        "避开早 9 点前与晚 8 点后，只保留午间 10 分钟纯文字阅读窗。",
        "出门走 5 分钟，让眼睛亲眼确认此刻身边环境安稳平静。"
      ],
      "jaT": "ニュース過負荷アラーム — 速報通知を止め1日1回のテキスト要約へ切替",
      "jaD": "研究では危機ニュースを3〜5分観るだけで備えは増えないのに不安が急増することが示されています。昼に1回、落ち着いた文章要約を読むだけで十分です。",
      "jaS": "「世の中を知るのに3時間の速報刺激はいらない。昼の10分の落ち着いた記事で十分だ。」",
      "jaL": [
        "スマホの速報ニュース通知を今すぐ全オフにする。",
        "朝9時前と夜20時以降を避け、昼10分のテキスト要約枠だけにする。",
        "5分外を歩き、今自分の周りの世界が穏やかだと目で確認する。"
      ],
      "esT": "Sobrecarga por noticias alarmistas — Silencia alertas y pasa a 1 resumen tranquilo diario",
      "esD": "Estudios (McNaughton-Cassill; Buchanan) prueban que solo 3–5 minutos de video informativo catastrófico elevan ansiedad sin prepararte mejor. Un resumen breve escrito al día cuesta 10% de cortisol.",
      "esS": "\"Estar informado requiere 10 minutos tranquilos de texto al mediodía, no 3 horas de adrenalina por alertas urgentes.\"",
      "esL": [
        "Desactiva AHORA todas las notificaciones push de noticias de última hora en tu móvil.",
        "Elige una sola ventana fija de 10 minutos al mediodía solo en texto (nunca antes de las 9 AM ni tras las 20:00).",
        "Sal 5 minutos afuera y recuerda a tus ojos que tu calle inmediata está en calma ahora."
      ],
      "ptT": "Sobrecarga por noticiário de crise — Silencie alertas e adote 1 resumo calmo por dia",
      "ptD": "Pesquisas (McNaughton-Cassill; Buchanan) mostram que 3–5 minutos de vídeo catastrófico elevam ansiedade sem informar melhor. Ler 1 resumo calmo em texto por dia custa só 10% do cortisol.",
      "ptS": "\"Manter-se informado pede 10 minutos calmos de leitura ao meio-dia — não 3 horas de adrenalina com alertas de última hora.\"",
      "ptL": [
        "Desative AGORA todos os pushs de notícias urgentes no seu celular.",
        "Escolha uma única janela de 10 minutos ao meio-dia só em texto (nunca antes das 9h nem após 20h).",
        "Dê uma volta de 5 minutos lá fora e mostre aos olhos que sua rua imediata está tranquila agora."
      ],
      "deT": "News-Alarm-Überlastung — Eilmeldungen stummen & auf 1 ruhigen Digest wechseln",
      "deD": "Studien zeigen: Schon 3–5 Minuten Krisen-News steigern Angst messbar ohne besseren Nutzen. Ein ruhiger Text-Überblick tagsüber informiert bei 90 % weniger Stress.",
      "deS": "„Informiert bleiben braucht 10 ruhige Leseminuten mittags – keine 3 Stunden Eilmeldungs-Adrenalin.“",
      "deL": [
        "Alle Eilmeldungs-Pushes auf dem Handy sofort abschalten.",
        "Ein festes 10-Minuten-Textfenster mittags wählen (nie vor 9 Uhr oder nach 20 Uhr).",
        "5 Minuten nach draußen gehen und spüren, dass dein direktes Umfeld ruhig ist."
      ],
      "frT": "Surcharge anxieuse d’actualités — Coupez les alertes et passez à 1 résumé calme/jour",
      "frD": "Les études montrent que 3 à 5 minutes de flux anxiogène augmentent nettement l’angoisse sans mieux vous préparer. Un résumé écrit par jour suffit.",
      "frS": "« Rester informé demande 10 minutes calmes à midi, pas 3 heures d’adrénaline en continu. »",
      "frL": [
        "Désactivez immédiatement toutes les alertes push d’actualités.",
        "Fixez un créneau texte de 10 min à midi (jamais avant 9h ni après 20h).",
        "Sortez 5 minutes constater que votre environnement immédiat est paisible."
      ]
    },
    "mid": {
      "enT": "Moderate News Drag — Swap Hot-Take Video Feeds for Calm Weekly Reading",
      "enD": "Switching from algorithmic video clips to slower written journalism drops emotional noise instantly.",
      "enS": "\"I choose slow clarity over fast panic.\"",
      "enL": [
        "Mute doom-clickbait accounts on social media.",
        "Keep news completely out of the bedroom.",
        "Channel concern into 1 small concrete local kindness."
      ],
      "koT": "중간 뉴스 피로 — 자극적 영상 속보 대신 차분한 주간 글 읽기로 바꾸세요",
      "koD": "알고리즘 영상 뉴스에서 차분한 텍스트 기사로 매체만 바꿔도 감정 피로가 확 줄어듭니다.",
      "koS": "\"빠른 공포보다 느린 명료함을 선택한다.\"",
      "koL": [
        "극단적 공포 썸네일 계정을 뮤트하세요.",
        "침실에서는 어떤 뉴스도 열지 마세요.",
        "막연한 걱정 대신 내 주변의 작은 선행·행동 1가지로 에너지를 쓰세요."
      ],
      "zhT": "中度新闻倦怠 — 用深度慢阅读替代情绪短视频快讯",
      "zhD": "从算法情绪短视频换成冷静图文报道，情绪噪音立刻减半。",
      "zhS": "“我选择慢节奏的清醒，而非快节奏的恐慌。”",
      "zhL": [
        "静音惯用惊悚标题的营销号。",
        "绝不把新闻带进卧室。",
        "把无力担忧转化成身边 1 件微小具体的善意行动。"
      ],
      "jaT": "中程度のニュース疲れ — 過激動画より落ち着いた読み物へ切り替え",
      "jaD": "アルゴリズム動画から落ち着いたテキスト記事へ変えるだけで疲れが激減します。",
      "jaS": "「速いパニックより、ゆっくりした明晰さを選ぶ。」",
      "jaL": [
        "恐怖サムネ系アカウントをミュートする。",
        "寝室にニュースを持ち込まない。",
        "漠然とした不安を身近な小さな親切1つへ変える。"
      ],
      "esT": "Arrastre moderado — Cambia videos de tertulia acalorada por lectura semanal serena",
      "esD": "Pasar de clips algorítmicos de video a prensa escrita pausada reduce el ruido emocional al instante.",
      "esS": "\"Elijo claridad lenta antes que pánico rápido.\"",
      "esL": [
        "Silencia cuentas de titulares sensacionalistas en redes.",
        "Deja las noticias totalmente fuera del dormitorio.",
        "Canaliza tu preocupación en 1 pequeño gesto amable local."
      ],
      "ptT": "Arrasto moderado — Troque vídeos exaltados por leitura calma periódica",
      "ptD": "Migrar de cortes algorítmicos em vídeo para texto reflexivo derruba o ruído emocional na hora.",
      "ptS": "\"Escolho clareza lenta em vez de pânico rápido.\"",
      "ptL": [
        "Silencie contas caça-cliques de desastre nas redes.",
        "Deixe notícias totalmente fora do quarto.",
        "Canalize a preocupação em 1 pequeno gesto local concreto."
      ],
      "deT": "Mittlere News-Belastung — Von Hype-Clips auf ruhige Wochenlektüre wechseln",
      "deD": "Der Wechsel von lauten Clips zu ruhigen Texten senkt emotionalen Lärm sofort.",
      "deS": "„Ich wähle ruhige Klarheit statt schneller Panik.“",
      "deL": [
        "Clickbait-Panik-Accounts stummschalten.",
        "Nachrichten komplett aus dem Schlafzimmer halten.",
        "Sorge in eine kleine konkrete Handlung vor Ort lenken."
      ],
      "frT": "Fatigue modérée des infos — Remplacez les vidéos chaudes par une lecture calme",
      "frD": "Passer des clips algorithmiques à des articles écrits calme vite le bruit mental.",
      "frS": "« Je choisis la clarté lente plutôt que la panique rapide. »",
      "frL": [
        "Coupez les comptes putaclic catastrophistes.",
        "Gardez les actualités hors de la chambre.",
        "Transformez l’inquiétude en un geste concret autour de vous."
      ]
    },
    "high": {
      "enT": "Healthy Informed Balance — Calm Awareness Without Panic",
      "enD": "You stay aware of the world while protecting your nervous system for the people right in front of you.",
      "enS": "\"Calm citizens think clearer and help better than panicked ones.\"",
      "enL": [
        "Keep news alerts turned off permanently.",
        "Protect phone-free mornings and evenings.",
        "Enjoy grounded focus on what you can build today."
      ],
      "koT": "건강한 정보 균형 — 공포 없이 차분히 세상을 읽는 상태",
      "koD": "세상의 흐름을 알면서도 눈앞의 삶과 신경계의 평온을 건강하게 지키고 있습니다.",
      "koS": "\"공포에 휩쓸린 사람보다 평온한 사람이 더 선명하게 생각하고 세상을 돕는다.\"",
      "koL": [
        "뉴스 속보 푸시 해제를 계속 유지하세요.",
        "아침·저녁 뉴스 없는 평온한 시간을 지켜 나가세요.",
        "오늘 내가 직접 만들 수 있는 가치에 집중하세요."
      ],
      "zhT": "理性知情平衡 — 了解世界而不被焦虑绑架",
      "zhD": "你既关注世界也守护好了自己的神经系统与眼前生活。",
      "zhS": "“平静清醒的人，远比惊慌失措的人更有力量把世界变好。”",
      "zhL": [
        "保持新闻突发推送永久关闭。",
        "守护早晚不受新闻打扰的清净时光。",
        "专注打磨今天你能亲手创造的美好。"
      ],
      "jaT": "健やかな情報バランス — 落ち着いて世の中を見渡せています",
      "jaD": "世の中を知りつつ目の前の暮らしと心の平穏をしっかり守れています。",
      "jaS": "「パニックの人より落ち着いた人の方が、的確に考え周囲を助けられる。」",
      "jaL": [
        "速報通知オフを維持し続ける。",
        "朝晩のニュースフリー時間を守る。",
        "今日自分が築けることに集中する。"
      ],
      "esT": "Equilibrio informado y sano — Conciencia serena sin pánico",
      "esD": "Sigues al tanto del mundo cuidando tu sistema nervioso para las personas frente a ti.",
      "esS": "\"Ciudadanos serenos piensan más claro y ayudan mejor que los asustados.\"",
      "esL": [
        "Mantén apagadas para siempre las alertas de noticias urgentes.",
        "Protege mañanas y noches sin teléfono.",
        "Disfruta enfoque en lo que sí puedes construir hoy."
      ],
      "ptT": "Equilíbrio informado saudável — Consciência calma sem pânico",
      "ptD": "Você acompanha o mundo protegendo seu sistema nervoso para quem está perto de você.",
      "ptS": "\"Pessoas calmas pensam mais claro e ajudam melhor do que pessoas em pânico.\"",
      "ptL": [
        "Mantenha alertas de plantão desligados para sempre.",
        "Proteja manhãs e noites longe das telas.",
        "Foque no que você pode construir hoje."
      ],
      "deT": "Gesunde News-Balance — Informiert ohne Panik",
      "deD": "Du bleibst informiert und schützt zugleich deine Kraft für dein echtes Leben.",
      "deS": "„Ruhige Menschen denken klarer und helfen wirksamer als panische.“",
      "deL": [
        "News-Alerts dauerhaft ausgeschaltet lassen.",
        "Morgen und Abend nachrichtenfrei schützen.",
        "Fokus auf das richten, was du heute gestaltest."
      ],
      "frT": "Équilibre d’information sain — Lucide sans angoisse",
      "frD": "Vous restez informé tout en préservant votre énergie pour vos proches.",
      "frS": "« Un esprit calme pense plus juste et aide mieux qu’un esprit paniqué. »",
      "frL": [
        "Gardez les alertes infos coupées.",
        "Préservez vos matins et soirées sans actualités.",
        "Concentrez-vous sur ce que vous construisez aujourd’hui."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Breaking Crisis-News & Doom-Headline Cortisol Detox | DopaBrain",
    "metaDesc": "Refreshing breaking crisis headlines, recession warnings, and outrage threads 20 times a day? Separate staying informed from chronic helplessness cortisol locally.",
    "kicker": "MEDIA & STRESS PSYCHOLOGY • CRISIS-NEWS CORTISOL DETOX",
    "heroTitle": "Breaking Crisis-News & Doom-Headline Cortisol Detox",
    "heroLead": "Refreshing breaking crisis headlines, recession warnings, and outrage threads 20 times a day? Separate staying informed from chronic helplessness cortisol locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK DOOM-HEADLINE EXPOSURE (1 = INFORMED, 5 = OVERLOADED)",
    "step1Title": "How much of today’s news reading actually gave you useful action vs. pure nervous-system dread?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Detox Headline Cortisol & Set News Window",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are breaking crisis alerts keeping you in fight-or-flight?",
    "stickySub": "Free 2-min 5-axis Stress Check",
    "stickyBtn": "Stress Check →",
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
    "title": "자극적 뉴스·위기 둠스크롤 해독기 | DopaBrain",
    "metaDesc": "실시간 속보와 경제·국제 위기 헤드라인에 휩쓸리는 부정성 편향을 진단하고 하루 1회 차분한 뉴스 루틴을 설계합니다.",
    "kicker": "미디어·스트레스 심리 · 자극적 속보·경제 위기 둠스크롤 코르티솔 해독기",
    "heroTitle": "자극적 뉴스·위기 둠스크롤 해독기",
    "heroLead": "실시간 속보와 경제·국제 위기 헤드라인에 휩쓸리는 부정성 편향을 진단하고 하루 1회 차분한 뉴스 루틴을 설계합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 속보·위기 뉴스 과부하 점검 (1 = 적정, 5 = 과부하)",
    "step1Title": "오늘 본 뉴스 중 실제 행동에 도움이 된 정보와 막연한 공포·분노의 비율은 어느 쪽이 큰가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "뉴스 코르티솔 해독 & 뉴스 창구 설정",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "자극적 속보·경제 위기 뉴스 둠스크롤로 하루 종일 불안한가요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "危机新闻与负面头条皮质醇排毒器 | DopaBrain",
    "metaDesc": "一天刷二十次突发危机与衰退警报越看越无力？区分理性知情与焦虑刷屏，重建清净阅读窗。",
    "heroTitle": "危机新闻与负面头条皮质醇排毒器",
    "heroLead": "一天刷二十次突发危机与衰退警报越看越无力？区分理性知情与焦虑刷屏，重建清净阅读窗。",
    "step1Title": "危机新闻与负面头条皮质醇排毒器",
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
    "title": "危機ニュース・破滅ヘッドライン解毒ラボ | DopaBrain",
    "metaDesc": "速報や不況ニュースの無限チェックによるコルチゾール疲れを整え、1日1回の落ち着いた情報習慣へ切り替えます。",
    "heroTitle": "危機ニュース・破滅ヘッドライン解毒ラボ",
    "heroLead": "速報や不況ニュースの無限チェックによるコルチゾール疲れを整え、1日1回の落ち着いた情報習慣へ切り替えます。",
    "step1Title": "危機ニュース・破滅ヘッドライン解毒ラボ",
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
    "title": "Detox de Cortisol por Noticias de Crisis y Doomscrolling | DopaBrain",
    "metaDesc": "Distingue estar informado de la sobrecarga ansiosa y fija una ventana sana de noticias.",
    "heroTitle": "Detox de Cortisol por Noticias de Crisis y Doomscrolling",
    "heroLead": "Distingue estar informado de la sobrecarga ansiosa y fija una ventana sana de noticias.",
    "step1Title": "Detox de Cortisol por Noticias de Crisis y Doomscrolling",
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
    "title": "Detox de Cortisol por Notícias de Crise e Manchetes | DopaBrain",
    "metaDesc": "Separe informar-se de entrar em pânico contínuo com uma rotina calma de leitura.",
    "heroTitle": "Detox de Cortisol por Notícias de Crise e Manchetes",
    "heroLead": "Separe informar-se de entrar em pânico contínuo com uma rotina calma de leitura.",
    "step1Title": "Detox de Cortisol por Notícias de Crise e Manchetes",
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
    "title": "Krisen-News- & Doom-Headlines-Cortisol-Detox | DopaBrain",
    "metaDesc": "Trenne informiert sein von Dauer-Alarmismus und richte ein ruhiges News-Fenster ein.",
    "heroTitle": "Krisen-News- & Doom-Headlines-Cortisol-Detox",
    "heroLead": "Trenne informiert sein von Dauer-Alarmismus und richte ein ruhiges News-Fenster ein.",
    "step1Title": "Krisen-News- & Doom-Headlines-Cortisol-Detox",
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
    "title": "Détox Cortisol Actualités de Crise & Doomscrolling | DopaBrain",
    "metaDesc": "Distinguez rester informé de la surcharge anxieuse et fixez un créneau calme.",
    "heroTitle": "Détox Cortisol Actualités de Crise & Doomscrolling",
    "heroLead": "Distinguez rester informé de la surcharge anxieuse et fixez un créneau calme.",
    "step1Title": "Détox Cortisol Actualités de Crise & Doomscrolling",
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
    "title": "Детокс кортизола от тревожных новостей и думскроллинга | DopaBrain",
    "metaDesc": "Отделите информированность от бессильной тревоги и задайте спокойное окно чтения.",
    "heroTitle": "Детокс кортизола от тревожных новостей и думскроллинга",
    "heroLead": "Отделите информированность от бессильной тревоги и задайте спокойное окно чтения.",
    "step1Title": "Детокс кортизола от тревожных новостей и думскроллинга",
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
    "title": "क्राइसिस-न्यूज़ व डूम-हेडलाइन कॉर्टिसोल डिटॉक्स | DopaBrain",
    "metaDesc": "जानकारी रखने और घबराहट वाले न्यूज़ लूप में अंतर कर शांत नियम बनाएं।",
    "heroTitle": "क्राइसिस-न्यूज़ व डूम-हेडलाइन कॉर्टिसोल डिटॉक्स",
    "heroLead": "जानकारी रखने और घबराहट वाले न्यूज़ लूप में अंतर कर शांत नियम बनाएं।",
    "step1Title": "क्राइसिस-न्यूज़ व डूम-हेडलाइन कॉर्टिसोल डिटॉक्स",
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
    "title": "Detoks Kortisol Berita Krisis & Doomscrolling | DopaBrain",
    "metaDesc": "Pisahkan tetap terinformasi dari kepanikan berita dan atur jam baca yang tenang.",
    "heroTitle": "Detoks Kortisol Berita Krisis & Doomscrolling",
    "heroLead": "Pisahkan tetap terinformasi dari kepanikan berita dan atur jam baca yang tenang.",
    "step1Title": "Detoks Kortisol Berita Krisis & Doomscrolling",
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
    "title": "Kriz Haberleri ve Doomscrolling Kortizol Detoksu | DopaBrain",
    "metaDesc": "Bilgilenmek ile kaygı döngüsünü ayırın ve günde 1 sakin haber penceresi belirleyin.",
    "heroTitle": "Kriz Haberleri ve Doomscrolling Kortizol Detoksu",
    "heroLead": "Bilgilenmek ile kaygı döngüsünü ayırın ve günde 1 sakin haber penceresi belirleyin.",
    "step1Title": "Kriz Haberleri ve Doomscrolling Kortizol Detoksu",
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
      window.gtag('event', "doom_news_detox_complete", { tool_slug: "news-doom-war-economy-cortisol-detox", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/news-doom-war-economy-cortisol-detox.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "news-doom-war-economy-cortisol-detox", filename: "dopabrain-news-doom-war-economy-cortisol-detox-card.png",
        badge: "MEDIA & STRESS PSYCHOLOGY • CRISIS-NEWS CORTISOL DETOX", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#6366f1", accent2: "#0ea5e9"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();