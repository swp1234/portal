/* "What-the-Hell Effect" All-or-Nothing Habit Slip Rescue — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_wth_habit_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "ruined_day_thought",
      "en": "\"Today Is Ruined\" Framing — Treating one 5% slip as if 100% of the day is destroyed",
      "ko": "“오늘은 이미 망했다” 사고 — 5% 이탈 1번을 하루 100% 실패로 간주함",
      "zh": "“今天全毁了”思维 — 把一次 5% 的小偏离当成整天 100% 彻底失败",
      "ja": "「今日は台無し」思考 — 5%のズレ1回で1日100%失敗したと決めつける",
      "es": "Pensar \"hoy ya se arruinó\" — Tratar un desvío del 5% como si el 100% del día estuviera perdido",
      "pt": "Pensamento \"hoje já era\" — Tratar um deslize de 5% como se 100% do dia tivesse acabado",
      "de": "„Heute ist ruiniert“-Denken — Einen 5-%-Ausrutscher als 100-%-Fehlschlag werten",
      "fr": "Pensée « journée fichue » — Traiter un écart de 5 % comme un échec à 100 %"
    },
    {
      "id": "monday_restart_trap",
      "en": "\"I’ll Restart Fresh Monday\" — Using a future clean-slate date to justify bingeing right now",
      "ko": "“월요일부터 다시 시작” 함정 — 미래의 새 출발을 핑계로 지금 더 무너지려 함",
      "zh": "“下周一重新开始”陷阱 — 拿未来的完美起点当借口，纵容此刻彻底放飞",
      "ja": "「月曜からやり直す」罠 — 未来の再スタートを言い訳に今さらに崩れようとする",
      "es": "\"Empiezo limpio el lunes\" — Usar una fecha futura perfecta para justificar excederte ahora",
      "pt": "\"Segunda eu recomeço\" — Usar uma data futura perfeita para justificar exagero hoje",
      "de": "„Montag starte ich neu“-Falle — Ein Zukunftsdatum als Freifahrtschein für heute nutzen",
      "fr": "Piège « je reprends lundi » — Utiliser lundi prochain comme excuse pour tout lâcher aujourd’hui"
    },
    {
      "id": "streak_grief",
      "en": "Broken-Streak Grief — Losing an app streak number makes continuing feel pointless",
      "ko": "스트릭 깨짐 좌절 — 앱 연속 기록 숫자가 0이 되자 계속할 의미가 사라진 기분",
      "zh": "连续打卡清零挫败 — 看到记录归零就觉得之前努力全白费不想继续",
      "ja": "連続記録途切れの喪失感 — ストリークが0に戻った瞬間に続ける意欲が消える",
      "es": "Duelo por racha rota — Perder el número de racha en una app hace que seguir parezca inútil",
      "pt": "Luto pela sequência perdida — Perder o contador no app faz parecer inútil continuar",
      "de": "Streak-Trauer — Eine gerissene App-Serie lässt Weitermachen sinnlos erscheinen",
      "fr": "Deuil de la série — Perdre un compteur de jours donne envie de tout abandonner"
    },
    {
      "id": "guilt_rebound",
      "en": "Guilt-Driven Rebound — Self-criticism creating stress that triggers even more impulse comfort",
      "ko": "자책 반동 루프 — 스스로를 혼내다 생긴 스트레스로 또다시 충동 위로를 찾음",
      "zh": "自责反弹循环 — 严厉苛责自己制造新压力，反而又想靠放纵缓解",
      "ja": "自己嫌悪リバウンド — 自分を責めるストレスで余計に衝動行動を繰り返す",
      "es": "Rebote por culpa — La autocrítica genera estrés que dispara aún más búsqueda de alivio rápido",
      "pt": "Rebote pela culpa — Autocrítica gera estresse que dispara ainda mais busca de conforto imediato",
      "de": "Schuld-Rebound — Selbstkritik erzeugt Stress, der den nächsten Ausrutscher auslöst",
      "fr": "Rebond par culpabilité — L’auto-critique crée un stress qui déclenche un nouvel écart"
    },
    {
      "id": "zero_plan_b",
      "en": "Missing 2-Minute Plan B — Having only a 100% version of your habit with no easy fallback",
      "ko": "2분짜리 플랜 B 부재 — 100% 완벽 버전만 있고 피곤할 때 쓸 초미니 버전이 없음",
      "zh": "缺少 2 分钟 B 计划 — 习惯只有满分版，没有疲惫时的极简保底版",
      "ja": "2分プランB不在 — 100点版しかなく疲れた日用の超ミニ版を用意していない",
      "es": "Sin Plan B de 2 minutos — Tener solo versión al 100% del hábito sin un mínimo fácil de respaldo",
      "pt": "Sem Plano B de 2 minutos — Ter apenas a versão 100% do hábito sem piso mínimo fácil",
      "de": "Kein 2-Minuten-Plan-B — Nur eine 100-%-Version der Gewohnheit ohne Minimal-Fallback",
      "fr": "Absence de plan B 2 min — Seulement une version 100 %, sans mini-option les jours durs"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Active \"What-the-Hell Effect\" — Refuse the Domino Collapse & Win the Very Next Choice",
      "enD": "Psychologists Polivy & Herman named this the \"What-the-Hell Effect\": one small slip never ruins your progress—only the perfectionist reaction afterward does. Missing once is noise; returning on the very next choice is mastery.",
      "enS": "\"Dropping one plate does not mean smashing the whole kitchen. My streak isn’t perfection—it is returning calmly on the very next choice.\"",
      "enL": [
        "Drop self-criticism right now—treat the slip as neutral data, zero guilt.",
        "Do a laughably tiny 2-minute \"floor\" version today (1 glass of water, 5-minute walk, 2 minutes of focus).",
        "Aim for 80% monthly consistency (24/30 days) instead of fragile 100% streaks."
      ],
      "koT": "‘에라 모르겠다 효과’ 작동 중 — 포기 도미노를 끊고 바로 다음 1개 선택만 이기세요",
      "koD": "심리학자 폴리비와 허먼이 명명한 \"에라 모르겠다 효과(What-the-Hell Effect)\"입니다. 작은 이탈 1번은 결코 성장을 망치지 않습니다—그 뒤의 완벽주의 포기만이 성장을 멈춥니다.",
      "koS": "\"접시 하나를 떨어뜨렸다고 주방의 모든 그릇을 다 깰 필요는 없다. 나의 진짜 실력은 무결점이 아니라 바로 다음 선택에서 차분히 돌아오는 것이다.\"",
      "koL": [
        "지금 즉시 자책을 멈추고 방금 이탈을 죄책감 없는 중립 데이터로 처리하세요.",
        "오늘 안에 웃길 만큼 작은 2분 바닥 버전(물 한 잔, 5분 걷기, 2분 정리)을 바로 실행하세요.",
        "깨지기 쉬운 100% 스트릭 대신 한 달 80%(30일 중 24일) 일관성을 목표로 삼으세요."
      ],
      "zhT": "“破罐破摔效应”正在发作 — 拦住多米诺骨牌，立刻赢下下一个微小选择",
      "zhD": "心理学家称之为“破罐破摔效应”：一次小偏离从未毁掉你的进步，真正造成损失的是随后的完美主义放弃。下一次立刻回到轨道才是真正高手。",
      "zhS": "“摔碎一只盘子绝不需要把整间厨房都砸了。真正的自律不是零失误，而是在下一个选择立刻平稳回轨。”",
      "zhL": [
        "立刻停止自责，把刚才的小偏离当成中性数据翻篇。",
        "今天立刻完成一个轻松到发笑的 2 分钟底线版（喝杯水、走 5 分钟、整理 2 分钟）。",
        "把目标从脆弱的 100% 连续打卡换成月度 80%（30 天做到 24 天）。"
      ],
      "jaT": "「どうにでもなれ効果」発動中 — ドミノ崩れを止め、次の1選択だけ勝つ",
      "jaD": "心理学で「どうにでもなれ効果」と呼ばれます。1回の小さなズレは進歩を壊しません——壊すのはその後の完璧主義な全放棄だけです。",
      "jaS": "「お皿を1枚割ったからといってキッチン全部を壊す必要はない。本当の実力は完璧ではなく次の1選択で戻ることだ。」",
      "jaL": [
        "今すぐ自己批判を止め、ズレを中立データとして流す。",
        "今日中に笑えるほど小さい2分版（水1杯・5分散歩・2分着手）を実行する。",
        "脆い100%連続記録ではなく月間80%（30日中24日）を目標にする。"
      ],
      "esT": "Efecto \"ya qué importa\" activo — Frena el dominó y gana la siguiente elección",
      "esD": "Polivy y Herman nombraron el efecto \"¿qué más da?\": un desliz pequeño jamás arruina tu avance; solo la reacción perfeccionista lo hace. Fallar una vez es ruido; volver en la siguiente elección es maestría.",
      "esS": "\"Que se caiga un plato no significa romper toda la cocina. Mi constancia no es perfección: es volver tranquilo en la siguiente elección.\"",
      "esL": [
        "Suelta la autocrítica ahora mismo; trata el desliz como dato neutro con cero culpa.",
        "Haz hoy una versión mínima casi ridícula de 2 minutos (1 vaso de agua, 5 min de paseo, 2 min de enfoque).",
        "Apunta a 80% mensual (24/30 días) en vez de rachas frágiles del 100%."
      ],
      "ptT": "Efeito \"já que estraguei tudo\" ativo — Pare o dominó e vença a próxima escolha",
      "ptD": "Polivy & Herman chamaram de \"efeito já que\": um deslize pequeno nunca apaga o progresso — só a reação perfeccionista faz isso. Falhar 1 vez é ruído; voltar na próxima escolha é maestria.",
      "ptS": "\"Derrubar um prato não significa quebrar a cozinha inteira. Minha consistência não é perfeição — é voltar calmo na próxima escolha.\"",
      "ptL": [
        "Largue a autocrítica agora; trate o deslize como dado neutro, zero culpa.",
        "Faça hoje uma versão mínima de 2 minutos (1 copo d’água, 5 min de caminhada, 2 min de foco).",
        "Mire 80% de consistência no mês (24/30 dias) em vez de sequências frágeis de 100%."
      ],
      "deT": "Aktiver „Jetzt-ist-eh-egal“-Effekt — Domino stoppen & die nächste Wahl gewinnen",
      "deD": "Psychologen nennen das den „What-the-Hell-Effekt“: Ein kleiner Ausrutscher ruiniert nichts – nur das anschließende Aufgeben tut es.",
      "deS": "„Ein zerbrochener Teller bedeutet nicht, die ganze Küche zu zerschlagen. Meine Stärke ist die ruhige Rückkehr bei der nächsten Wahl.“",
      "deL": [
        "Selbstkritik sofort beenden – den Ausrutscher als neutrales Datum verbuchen.",
        "Heute noch eine winzige 2-Minuten-Minimalversion umsetzen (Glas Wasser, 5 Min. gehen).",
        "Auf 80 % Monatskonstanz (24/30 Tage) statt fragile 100-%-Serien setzen."
      ],
      "frT": "Effet « Tant pis » actif — Stoppez les dominos et gagnez le tout prochain choix",
      "frD": "Les psychologues appellent cela l’effet « Tant pis » : un petit écart ne détruit jamais vos progrès, seul l’abandon perfectionniste qui suit le fait.",
      "frS": "« Casser une assiette ne veut pas dire détruire toute la cuisine. Ma vraie force est de revenir calmement au tout prochain choix. »",
      "frL": [
        "Stoppez l’auto-critique maintenant : voyez l’écart comme une donnée neutre.",
        "Faites aujourd’hui une version plancher minuscule de 2 minutes (verre d’eau, 5 min de marche).",
        "Visez 80 % de régularité mensuelle (24/30 jours) plutôt qu’une série fragile à 100 %."
      ]
    },
    "mid": {
      "enT": "Wobbly Day — Activate Your 2-Minute Minimum Floor Version",
      "enD": "On low-energy days, doing the 2-minute version keeps the identity alive effortlessly.",
      "enS": "\"Something tiny beats all-or-nothing every single week.\"",
      "enL": [
        "Pick your easiest 2-minute fallback right now.",
        "Celebrate showing up flexibly instead of waiting for Monday.",
        "Protect tonight’s sleep so tomorrow feels lighter."
      ],
      "koT": "흔들리는 하루 — 오늘의 2분 최소 바닥 버전을 가동하세요",
      "koD": "컨디션이 낮은 날에도 2분짜리 최소 버전만 해내면 습관 정체성이 끊기지 않고 이어집니다.",
      "koS": "\"아주 작은 실행이 올오어나씽 완벽주의를 매주 이긴다.\"",
      "koL": [
        "지금 당장 가장 쉬운 2분 대체 행동 1개를 실행하세요.",
        "월요일을 기다리지 않고 유연하게 이어간 자신을 격려하세요.",
        "내일이 가벼워지도록 오늘 밤 수면을 챙기세요."
      ],
      "zhT": "摇摆日 — 启用你的 2 分钟保底最小版本",
      "zhD": "精力偏低的日子，只要做到 2 分钟底线版就能轻松保住习惯惯性。",
      "zhS": "“微小行动每周都完胜全有或全无的完美主义。”",
      "zhL": [
        "现在就完成最轻松的 2 分钟保底动作。",
        "不必等到下周一，为灵活回轨的自己点赞。",
        "保护今晚睡眠让明天更轻盈。"
      ],
      "jaT": "揺らぎの日 — 2分間の最低ライン版を発動しよう",
      "jaD": "低調な日でも2分の最小版をこなせば習慣アイデンティティは途切れません。",
      "jaS": "「小さな1歩は毎週オールオアナッシング完璧主義に勝つ。」",
      "jaL": [
        "一番簡単な2分代替アクションを今すぐ実行する。",
        "月曜を待たず柔軟に続けた自分を褒める。",
        "明日が楽になるよう今夜の睡眠を守る。"
      ],
      "esT": "Día tambaleante — Activa tu versión piso mínimo de 2 minutos",
      "esD": "En días de poca energía, cumplir la versión de 2 minutos mantiene viva tu identidad sin esfuerzo.",
      "esS": "\"Algo pequeño vence cada semana al todo o nada.\"",
      "esL": [
        "Elige ahora mismo tu respaldo más fácil de 2 minutos.",
        "Celebra aparecer con flexibilidad en vez de esperar al lunes.",
        "Cuida el sueño de esta noche para que mañana sea más ligero."
      ],
      "ptT": "Dia oscilante — Ative seu piso mínimo de 2 minutos",
      "ptD": "Em dias de baixa energia, fazer a versão de 2 minutos mantém sua identidade viva sem esforço.",
      "ptS": "\"Algo pequeno vence o tudo-ou-nada toda semana.\"",
      "ptL": [
        "Escolha agora seu plano B mais fácil de 2 minutos.",
        "Comemore aparecer com flexibilidade em vez de esperar segunda-feira.",
        "Proteja seu sono de hoje para amanhã ficar mais leve."
      ],
      "deT": "Wackeliger Tag — Deine 2-Minuten-Minimalversion aktivieren",
      "deD": "An schwachen Tagen hält die 2-Minuten-Version deine Gewohnheit mühelos lebendig.",
      "deS": "„Etwas Winziges schlägt Alles-oder-nichts jede Woche.“",
      "deL": [
        "Jetzt sofort deinen leichtesten 2-Minuten-Schritt tun.",
        "Flexibles Dranbleiben feiern statt auf Montag zu warten.",
        "Heutigen Schlaf schützen für leichtere Energie morgen."
      ],
      "frT": "Journée instable — Activez votre version plancher de 2 minutes",
      "frD": "Les jours bas, la version 2 minutes garde votre élan vivant sans effort.",
      "frS": "« Un petit geste bat le tout-ou-rien chaque semaine. »",
      "frL": [
        "Faites tout de suite votre geste plancher le plus facile de 2 min.",
        "Félicitez-vous de rester flexible sans attendre lundi.",
        "Protégez votre sommeil ce soir pour un demain plus léger."
      ]
    },
    "high": {
      "enT": "Flexible Resilience — Sustainable 80% Mastery Active",
      "enD": "You bounce back from imperfect days without drama—the true hallmark of lifelong habits.",
      "enS": "\"Consistency is built by gentle returns, never by rigid perfection.\"",
      "enL": [
        "Keep your 2-minute fallback written down for busy weeks.",
        "Celebrate total monthly reps, not unbroken streaks.",
        "Share this gentle rule with someone stuck in Monday-restart loops."
      ],
      "koT": "유연한 회복탄력성 — 지속 가능한 80% 습관 마스터리",
      "koD": "완벽하지 않은 날에도 죄책감 없이 담담히 복귀하는 평생 습관의 진짜 비결을 실천 중입니다.",
      "koS": "\"꾸준함은 경직된 완벽이 아니라 부드러운 복귀들이 모여 완성된다.\"",
      "koL": [
        "바쁜 주간을 위해 2분 바닥 버전을 계속 유지하세요.",
        "무결점 스트릭보다 월간 누적 횟수를 축하하세요.",
        "월요일부터 다시 시작 루프에 지친 주변인과도 이 원칙을 나눠 보세요."
      ],
      "zhT": "弹性韧性在线 — 可持续 80% 习惯掌控力",
      "zhD": "你能不带内耗地从不完美日子里平稳回轨，这正是终身好习惯的秘诀。",
      "zhS": "“真正的坚持由无数次温柔回轨铸就，从不靠紧绷满分。”",
      "zhL": [
        "为忙碌周保留你的 2 分钟保底选项。",
        "庆祝月度总完成次数而非零中断记录。",
        "继续享受轻松可持续的节奏。"
      ],
      "jaT": "柔軟なレジリエンス — 持続可能な80%習慣マスタリー",
      "jaD": "不完全な日からも気負わず戻れる——一生続く習慣の本当の実力です。",
      "jaS": "「継続は硬直した完璧ではなく、優しい軌道修正の積み重ねでつくられる。」",
      "jaL": [
        "忙しい週用の2分プランBを持ち続ける。",
        "連続日数より月間合計回数を祝う。",
        "穏やかで持続可能なペースを楽しみ続ける。"
      ],
      "esT": "Resiliencia flexible — Maestría sostenible del 80% activa",
      "esD": "Te recuperas de días imperfectos sin drama: la verdadera marca de hábitos de por vida.",
      "esS": "\"La constancia se construye con regresos amables, nunca con perfección rígida.\"",
      "esL": [
        "Ten anotado tu respaldo de 2 minutos para semanas ocupadas.",
        "Celebra repeticiones mensuales totales, no rachas intactas.",
        "Comparte esta regla amable con quien vive atrapado reiniciando cada lunes."
      ],
      "ptT": "Resiliência flexível — Maestria sustentável dos 80% ativa",
      "ptD": "Você se recupera de dias imperfeitos sem drama — a marca real de hábitos para a vida toda.",
      "ptS": "\"Consistência se constrói com retornos gentis, nunca com perfeição rígida.\"",
      "ptL": [
        "Deixe anotado seu piso de 2 minutos para semanas corridas.",
        "Comemore repetições totais do mês, não sequências invictas.",
        "Compartilhe essa regra leve com alguém preso ao ciclo da segunda-feira."
      ],
      "deT": "Flexible Resilienz — Nachhaltige 80-%-Konstanz aktiv",
      "deD": "Du kehrst nach unperfekten Tagen ohne Drama zurück – das Geheimnis echter Gewohnheiten.",
      "deS": "„Konstanz entsteht durch sanfte Rückkehr, nie durch starre Perfektion.“",
      "deL": [
        "Deine 2-Minuten-Option für volle Wochen bereithalten.",
        "Gesamte Monatstage feiern statt ununterbrochene Streaks.",
        "Diesen entspannten Ansatz langfristig beibehalten."
      ],
      "frT": "Résilience flexible — Maîtrise durable des 80 % active",
      "frD": "Vous revenez calmement après les jours imparfaits : c’est la vraie clé des habitudes durables.",
      "frS": "« La constance se bâtit par des retours doux, jamais par la perfection rigide. »",
      "frL": [
        "Gardez votre option 2 minutes pour les semaines chargées.",
        "Célébrez le total mensuel plutôt que la série sans faute.",
        "Continuez à cultiver cette régularité apaisée."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "\"What-the-Hell Effect\" All-or-Nothing Habit Slip Rescue | DopaBrain",
    "metaDesc": "Had one off-plan snack, missed one workout, or broke a streak and now tempted to throw away the whole week? Stop perfectionist collapse and bounce back in 60 seconds locally.",
    "kicker": "HABIT PSYCHOLOGY • \"WHAT-THE-HELL EFFECT\" SLIP RESCUE",
    "heroTitle": "\"What-the-Hell Effect\" All-or-Nothing Habit Slip Rescue",
    "heroLead": "Had one off-plan snack, missed one workout, or broke a streak and now tempted to throw away the whole week? Stop perfectionist collapse and bounce back in 60 seconds locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ALL-OR-NOTHING SLIP TRAPS (1 = FLEXIBLE, 5 = COLLAPSING)",
    "step1Title": "How strongly is one tiny slip trying to convince you to write off the rest of today or this week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Stop Collapse & Rescue Today’s Rhythm",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Does one tiny slip turn into \"I’ll restart Monday\"?",
    "stickySub": "Free 2-min Burnout Test",
    "stickyBtn": "Burnout Test →",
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
    "title": "‘오늘 망했으니 내일부터’ 습관 포기 방지기 | DopaBrain",
    "metaDesc": "간식 1번·운동 1회 결석으로 일주일 전체를 포기하는 “에라 모르겠다 효과”를 60초 만에 끊고 다음 선택으로 복귀합니다.",
    "kicker": "습관 심리학 · ‘오늘 망했으니 내일부터’ 올오어나씽 포기 방지 & 즉시 복귀기",
    "heroTitle": "‘오늘 망했으니 내일부터’ 습관 포기 방지기",
    "heroLead": "간식 1번·운동 1회 결석으로 일주일 전체를 포기하는 “에라 모르겠다 효과”를 60초 만에 끊고 다음 선택으로 복귀합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 완벽주의 포기(‘오늘 망했다’) 함정 점검 (1 = 유연, 5 = 포기 직전)",
    "step1Title": "작은 이탈 1번이 지금 \"어차피 오늘 망했으니 다 놔버리자\"고 얼마나 유혹하고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "포기 도미노 멈추고 지금 바로 복귀하기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "‘오늘 이미 망했으니 내일부터!’ 올오어나씽 포기 습관이 반복되나요?",
    "stickySub": "무료 2분 번아웃 테스트",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "“破罐破摔效应”全有或全无习惯止损器 | DopaBrain",
    "metaDesc": "破戒一口或漏练一次就想干脆放弃整周？60秒拆解完美主义崩塌，用下一个微小选择立刻回轨。",
    "heroTitle": "“破罐破摔效应”全有或全无习惯止损器",
    "heroLead": "破戒一口或漏练一次就想干脆放弃整周？60秒拆解完美主义崩塌，用下一个微小选择立刻回轨。",
    "step1Title": "“破罐破摔效应”全有或全无习惯止损器",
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
    "title": "「どうにでもなれ効果」オールオアナッシング習慣レスキュー | DopaBrain",
    "metaDesc": "1回の失敗で「今日はもうダメ、月曜からやり直そう」と全放棄する罠を60秒で止め即リカバリーします。",
    "heroTitle": "「どうにでもなれ効果」オールオアナッシング習慣レスキュー",
    "heroLead": "1回の失敗で「今日はもうダメ、月曜からやり直そう」と全放棄する罠を60秒で止め即リカバリーします。",
    "step1Title": "「どうにでもなれ効果」オールオアナッシング習慣レスキュー",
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
    "title": "Rescate del Efecto \"Al Diablo Todo\" en Hábitos | DopaBrain",
    "metaDesc": "Frena el colapso perfeccionista tras un pequeño tropiezo y retoma tu ritmo hoy mismo.",
    "heroTitle": "Rescate del Efecto \"Al Diablo Todo\" en Hábitos",
    "heroLead": "Frena el colapso perfeccionista tras un pequeño tropiezo y retoma tu ritmo hoy mismo.",
    "step1Title": "Rescate del Efecto \"Al Diablo Todo\" en Hábitos",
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
    "title": "Resgate do Efeito \"Já Que Estraguei Tudo\" nos Hábitos | DopaBrain",
    "metaDesc": "Pare o colapso perfeccionista após um deslize e volte ao trilho na próxima escolha.",
    "heroTitle": "Resgate do Efeito \"Já Que Estraguei Tudo\" nos Hábitos",
    "heroLead": "Pare o colapso perfeccionista após um deslize e volte ao trilho na próxima escolha.",
    "step1Title": "Resgate do Efeito \"Já Que Estraguei Tudo\" nos Hábitos",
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
    "title": "„Jetzt-ist-eh-egal“-Effekt Gewohnheits-Retter | DopaBrain",
    "metaDesc": "Stoppe den Perfektionismus-Abbruch nach einem kleinen Ausrutscher in 60 Sekunden.",
    "heroTitle": "„Jetzt-ist-eh-egal“-Effekt Gewohnheits-Retter",
    "heroLead": "Stoppe den Perfektionismus-Abbruch nach einem kleinen Ausrutscher in 60 Sekunden.",
    "step1Title": "„Jetzt-ist-eh-egal“-Effekt Gewohnheits-Retter",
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
    "title": "Sauvetage Effet « Tant Pis » & Habitudes Tout-ou-Rien | DopaBrain",
    "metaDesc": "Brisez l’effondrement perfectionniste après un écart mineur et reprenez dès le prochain choix.",
    "heroTitle": "Sauvetage Effet « Tant Pis » & Habitudes Tout-ou-Rien",
    "heroLead": "Brisez l’effondrement perfectionniste après un écart mineur et reprenez dès le prochain choix.",
    "step1Title": "Sauvetage Effet « Tant Pis » & Habitudes Tout-ou-Rien",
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
    "title": "Спасение привычек от эффекта «сгорел сарай — гори и хата» | DopaBrain",
    "metaDesc": "Остановите перфекционистский срыв после одной ошибки за 60 секунд локально.",
    "heroTitle": "Спасение привычек от эффекта «сгорел сарай — гори и хата»",
    "heroLead": "Остановите перфекционистский срыв после одной ошибки за 60 секунд локально.",
    "step1Title": "Спасение привычек от эффекта «сгорел сарай — гори и хата»",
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
    "title": "ऑल-ऑर-नथिंग हैबिट स्लिप रेस्क्यू | DopaBrain",
    "metaDesc": "एक छोटी चूक के बाद पूरा सप्ताह छोड़ने की आदत 60 सेकंड में तोड़ें।",
    "heroTitle": "ऑल-ऑर-नथिंग हैबिट स्लिप रेस्क्यू",
    "heroLead": "एक छोटी चूक के बाद पूरा सप्ताह छोड़ने की आदत 60 सेकंड में तोड़ें।",
    "step1Title": "ऑल-ऑर-नथिंग हैबिट स्लिप रेस्क्यू",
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
    "title": "Penyelamat Kebiasaan Efek \"Sekalian Rusak\" | DopaBrain",
    "metaDesc": "Hentikan jebakan perfeksionis pasca satu selip kecil dan kembali ke ritme hari ini.",
    "heroTitle": "Penyelamat Kebiasaan Efek \"Sekalian Rusak\"",
    "heroLead": "Hentikan jebakan perfeksionis pasca satu selip kecil dan kembali ke ritme hari ini.",
    "step1Title": "Penyelamat Kebiasaan Efek \"Sekalian Rusak\"",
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
    "title": "\"Nasıl Olsa Bozuldu\" Ya Hep Ya Hiç Alışkanlık Kurtarıcı | DopaBrain",
    "metaDesc": "Küçük bir aksaklığın tüm haftayı bozmasını 60 saniyede durdurun.",
    "heroTitle": "\"Nasıl Olsa Bozuldu\" Ya Hep Ya Hiç Alışkanlık Kurtarıcı",
    "heroLead": "Küçük bir aksaklığın tüm haftayı bozmasını 60 saniyede durdurun.",
    "step1Title": "\"Nasıl Olsa Bozuldu\" Ya Hep Ya Hiç Alışkanlık Kurtarıcı",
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
      window.gtag('event', "what_the_hell_habit_complete", { tool_slug: "perfectionist-all-or-nothing-diet-habit-reset", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/perfectionist-all-or-nothing-diet-habit-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "perfectionist-all-or-nothing-diet-habit-reset", filename: "dopabrain-perfectionist-all-or-nothing-diet-habit-reset-card.png",
        badge: "HABIT PSYCHOLOGY • \"WHAT-THE-HELL EFFECT\" SLIP RESCUE", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#10b981", accent2: "#06b6d4"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();