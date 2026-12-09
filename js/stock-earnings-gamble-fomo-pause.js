/* Stock Earnings & Options Gamble Impulse Pause — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_earnings_gamble_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "screenshot_envy",
      "en": "Gain-Porn Screenshot Envy — Seeing viral +500% option screenshots and feeling behind",
      "ko": "수익 인증샷 박탈감 — 커뮤니티 +500% 옵션 인증을 보고 나만 뒤처진 기분",
      "zh": "晒单暴富羡慕 — 刷到社区 +500% 收益截图后觉得自己落后了",
      "ja": "爆益スクショへの焦り — SNSの+500%スクショを見て取り残された気分になる",
      "es": "Envidia de capturas +500% — Ver capturas virales de opciones y sentirte quedado atrás",
      "pt": "Inveja de prints +500% — Ver capturas virais de ganhos rápidos e sentir-se atrasado",
      "de": "Screenshot-Neid — Virale +500%-Gewinn-Screenshots lösen Rückstandsgefühl aus",
      "fr": "Envie des captures de gains — Voir des +500 % viraux et se sentir en retard"
    },
    {
      "id": "countdown_urgency",
      "en": "Closing-Bell Urgency — Feeling frantic because the market closes in 15 minutes",
      "ko": "장 마감 카운트다운 압박 — 15분 뒤 마감이라는 시계 때문에 조급해짐",
      "zh": "收盘倒计时紧迫 — 离收盘只剩 15 分钟，急着非要下注不可",
      "ja": "引け間際の切迫感 — あと15分で閉まるという時計に急かされる",
      "es": "Urgencia del cierre — Sentir prisa frenética porque el mercado cierra en 15 minutos",
      "pt": "Urgência do fechamento — Sentir pressa porque o pregão fecha em 15 minutos",
      "de": "Schlussglocken-Hektik — Panik, weil die Börse in 15 Minuten schließt",
      "fr": "Urgence de la cloche — Frénésie parce que le marché ferme dans 15 minutes"
    },
    {
      "id": "boredom_thrill",
      "en": "Boredom & Thrill Seeking — Wanting overnight excitement more than a calm week",
      "ko": "지루함 탈출 스릴 — 평온한 하루보다 밤사이 급등락의 짜릿함을 원함",
      "zh": "无聊寻求刺激 — 渴望盘后剧烈波动的肾上腺素胜过安稳的一周",
      "ja": "退屈しのぎのスリル — 穏やかな毎日より一晩のギャンブル刺激を求めている",
      "es": "Aburrimiento y búsqueda de adrenalina — Querer emoción nocturna más que una semana tranquila",
      "pt": "Tédio e busca por adrenalina — Querer emoção noturna mais do que uma semana calma",
      "de": "Langeweile-Kick — Mehr Lust auf Übernacht-Nervenkitzel als auf eine ruhige Woche",
      "fr": "Recherche de frisson — Vouloir de l’adrénaline nocturne plus qu’une semaine sereine"
    },
    {
      "id": "unwritten_exit",
      "en": "No Pre-Written Limit — Entering purely on a gut hunch without a calm pre-set boundary",
      "ko": "원칙 없는 감 배팅 — 미리 정한 한도 없이 즉흥적 직감으로만 들어가려 함",
      "zh": "无预设边界 — 纯凭直觉冲动进场，没有任何事前写好的冷静底线",
      "ja": "ルールなき勘トレード — 事前の基準なく直感だけで飛び込もうとしている",
      "es": "Sin límite escrito previo — Entrar por pura corazonada sin haber definido frontera en calma",
      "pt": "Sem limite escrito antes — Entrar por puro palpite sem regra calma pré-definida",
      "de": "Kein vorab gesetztes Limit — Einstieg rein nach Bauchgefühl ohne ruhige Grenze",
      "fr": "Aucune limite préalable — Entrer au pur instinct sans règle écrite à froid"
    },
    {
      "id": "sleep_collateral",
      "en": "After-Hours Sleep Cost — Knowing this bet will keep you refreshing after-hours quotes all night",
      "ko": "장외 밤샘 예고 — 들어가면 밤새 애프터마켓 시세만 새로고침할 게 뻔함",
      "zh": "盘后失眠代价 — 明知下单后整晚都会盯着盘后报价睡不着",
      "ja": "時間外チェックの徹夜予感 — エントリーすれば今夜ずっと時間外価格を見続けると分かっている",
      "es": "Costo nocturno de sueño — Saber que esta apuesta te tendrá mirando el after-hours toda la noche",
      "pt": "Custo no sono à noite — Saber que essa aposta fará você checar cotações a noite toda",
      "de": "After-Hours-Schlafverlust — Wissen, dass man die ganze Nacht Kurse aktualisiert",
      "fr": "Coût sur le sommeil — Savoir que vous rafraîchirez les cours hors séance toute la nuit"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Lottery-Adrenaline Peak — Sit Out This Bell & Protect Tonight’s Peace",
      "enD": "Variable-ratio rewards (like earnings spikes and short-dated bets) trigger the exact same dopamine circuitry as slot machines. Missing one coin-flip event costs $0 and preserves 100% of your calm. (Educational self-reflection, not financial advice.)",
      "enS": "\"I do not need a closing-bell coin flip to make tonight exciting. Calm clarity beats casino adrenaline.\"",
      "enL": [
        "Close the brokerage tab until after the closing bell has rung.",
        "Mute screenshot-bragging subreddits and social feeds tonight.",
        "Pick one real offline reward (workout, movie, hot meal) to replace the thrill cue."
      ],
      "koT": "도박성 아드레날린 정점 — 이번 장 마감은 관망하고 오늘 밤 평온을 지키세요",
      "koD": "실적 급등락과 단기 베팅의 불확실한 보상은 슬롯머신과 동일한 도파민 회로를 자극합니다. 동전 던지기 이벤트를 한 번 건너뛰는 비용은 0원이며 평온은 100% 지켜집니다. (교육용 자기점검이며 투자 자문이 아닙니다.)",
      "koS": "\"오늘 밤의 재미를 위해 장 마감 동전 던지기를 할 필요는 없다. 차분한 명료함이 카지노 스릴을 이긴다.\"",
      "koL": [
        "장 마감 종이 울릴 때까지 주문 앱·브라우저 탭을 닫아 두세요.",
        "수익 인증샷이 올라오는 커뮤니티 피드를 오늘 밤 뮤트하세요.",
        "스릴 대신 운동·영화·따뜻한 식사 등 건강한 오프라인 보상을 선택하세요."
      ],
      "zhT": "彩票式肾上腺素高峰 — 跳过这次收盘，保住今晚的安稳",
      "zhD": "财报跳空和短期博弈的不确定奖励与老虎机激活同一套多巴胺回路。错过一次抛硬币事件成本为零，却能保住全部安宁。（教育性自检，非投资建议。）",
      "zhS": "“我不需要靠收盘前的抛硬币来制造今晚的刺激。清醒从容胜过赌场肾上腺素。”",
      "zhL": [
        "在收盘铃响完前先关闭交易软件与网页标签。",
        "今晚静音晒单炫耀类论坛和动态流。",
        "用运动、电影或热腾腾的晚餐替代刺激信号。"
      ],
      "jaT": "ギャンブル衝動のピーク — 今日の引けは見送り、今夜の平穏を守る",
      "jaD": "決算の急騰落という不確実な報酬はスロットと同じドーパミン回路を刺激します。コイントスを1回見送るコストはゼロで、心の平穏は100%守れます。（教育用チェックであり投資助言ではありません。）",
      "jaS": "「今夜の刺激のために引け前のコイントスをする必要はない。冷静さがカジノ興奮に勝つ。」",
      "jaL": [
        "取引終了の鐘が鳴るまで証券アプリを閉じる。",
        "爆益スクショが流れるSNSを今夜ミュートする。",
        "スリルの代わりに運動や映画など健全なオフライン報酬を選ぶ。"
      ],
      "esT": "Pico alto de adrenalina tipo lotería — Quédate fuera hoy y cuida tu noche",
      "esD": "Las recompensas de razón variable activan el mismo circuito dopaminérgico que una tragamonedas. Perderse un volado cuesta $0 y conserva intacta tu calma (autorreflexión educativa).",
      "esS": "\"No necesito un volado al cierre de la campana para hacer emocionante mi noche. La claridad serena supera la adrenalina de casino.\"",
      "esL": [
        "Cierra la pestaña del bróker hasta después del cierre de mercado.",
        "Silencia hoy comunidades y redes de presunción de capturas.",
        "Elige una recompensa real fuera de línea (ejercicio, película, cena caliente)."
      ],
      "ptT": "Pico alto de adrenalina estilo loteria — Fique fora deste pregão e proteja a noite",
      "ptD": "Recompensas imprevisíveis (resultados binários e apostas curtas) acionam o mesmo circuito de dopamina de caça-níqueis. Pular um cara ou coroa custa R$ 0 e preserva 100% da sua calma.",
      "ptS": "\"Não preciso de uma roleta no fechamento para tornar a noite emocionante. Clareza calma vence adrenalina de cassino.\"",
      "ptL": [
        "Feche a aba da corretora até depois do sino de fechamento.",
        "Silencie hoje comunidades de ostentação de prints.",
        "Escolha uma recompensa real offline (treino, filme, refeição quente)."
      ],
      "deT": "Hohe Lotterie-Adrenalin-Spitze — Diese Schlussglocke aussetzen & Ruhe schützen",
      "deD": "Zufallsbelohnungen wie Earnings-Sprünge aktivieren denselben Dopamin-Kreislauf wie Spielautomaten. Ein Münzwurf weniger kostet 0 € und erhält 100 % Ruhe. (Kein Finanzrat.)",
      "deS": "„Ich brauche keinen Schlussglocken-Münzwurf für Spannung heute Abend. Klarheit schlägt Casino-Adrenalin.“",
      "deL": [
        "Broker-Tab bis nach der Schlussglocke schließen.",
        "Screenshot-Feeds und Hype-Foren heute Abend stummschalten.",
        "Eine echte Offline-Belohnung (Sport, Film, gutes Essen) als Ersatz wählen."
      ],
      "frT": "Pic d’adrénaline loterie — Laissez passer cette cloche et protégez votre soirée",
      "frD": "Les gains aléatoires des résultats activent le même circuit dopaminergique que les machines à sous. Passer son tour coûte 0 € et préserve 100 % de sérénité. (Non un conseil financier.)",
      "frS": "« Je n’ai pas besoin d’un pile ou face à la clôture pour animer ma soirée. »",
      "frL": [
        "Fermez l’application de courtage jusqu’après la cloche de clôture.",
        "Coupez les fils de captures de gains ce soir.",
        "Choisissez une vraie récompense hors ligne (sport, film, bon repas)."
      ]
    },
    "mid": {
      "enT": "Elevated Thrill Pull — Run the 10-Minute Cool-Off Before Touching Any Screen",
      "enD": "Notice whether you are seeking a thoughtful process or simply curing afternoon boredom.",
      "enS": "\"Boredom is a signal to take a walk, not a signal to press an urgent button.\"",
      "enL": [
        "Start the 10-minute cool-off timer above and step away from the desk.",
        "Drink cold water and notice if the urgency drops by half.",
        "Review your calm, non-urgent routine for the evening."
      ],
      "koT": "스릴 충동 상승 — 어떤 화면도 누르기 전 10분 쿨다운을 먼저 돌리세요",
      "koD": "지금 필요한 것이 신중한 판단인지, 단순히 오후의 지루함 해소인지 구분해 보세요.",
      "koS": "\"지루함은 산책하라는 신호이지, 급하게 버튼을 누르라는 신호가 아니다.\"",
      "koL": [
        "위 10분 쿨다운 타이머를 켜고 자리에서 잠시 일어나세요.",
        "찬물 한 잔을 마시며 조급함이 절반으로 줄어드는지 관찰하세요.",
        "오늘 저녁의 평온한 일상 루틴을 먼저 확인하세요."
      ],
      "zhT": "刺激冲动偏高 — 碰任何界面前先走完 10 分钟冷静锁",
      "zhD": "先分清自己是在执行冷静流程，还是单纯想给无聊的下午找点刺激。",
      "zhS": "“无聊是去散步的信号，不是冲动按按钮的信号。”",
      "zhL": [
        "启动上方 10 分钟冷静倒计时并离开书桌。",
        "喝一杯冷水，观察紧迫感是否自然减半。",
        "重新确认今晚轻松安稳的日常安排。"
      ],
      "jaT": "スリル衝動やや高め — 画面に触れる前に10分クールダウンを実行",
      "jaD": "丁寧な判断をしたいのか、午後の退屈を紛らわせたいだけなのかを見極めましょう。",
      "jaS": "「退屈は散歩する合図であって、急いでボタンを押す合図ではない。」",
      "jaL": [
        "上の10分タイマーを開始しデスクから少し離れる。",
        "冷たい水を飲み、焦りが半分に減る感覚を観察する。",
        "今夜の落ち着いたルーティンを先に確認する。"
      ],
      "esT": "Atracción elevada por emoción — Haz la pausa de 10 minutos antes de tocar pantallas",
      "esD": "Observa si buscas un proceso reflexivo o simplemente curar el aburrimiento de la tarde.",
      "esS": "\"El aburrimiento es señal de salir a caminar, no de pulsar un botón urgente.\"",
      "esL": [
        "Inicia el temporizador de enfriamiento de 10 minutos y apártate del escritorio.",
        "Bebe agua fría y observa si la urgencia baja a la mitad.",
        "Repasa tu rutina nocturna serena sin prisa."
      ],
      "ptT": "Atração elevada por emoção — Faça os 10 minutos de esfriamento antes da tela",
      "ptD": "Observe se busca um processo pensado ou apenas curar tédio da tarde.",
      "ptS": "\"Tédio é sinal para dar uma volta, não para apertar um botão urgente.\"",
      "ptL": [
        "Inicie o timer de 10 minutos acima e saia de perto da mesa.",
        "Beba água fria e perceba a urgência cair pela metade.",
        "Retome sua rotina calma da noite sem correria."
      ],
      "deT": "Erhöhter Nervenkitzel — Erst 10-Minuten-Cooldown laufen lassen",
      "deD": "Prüfe kurz, ob du ruhig planst oder nur Nachmittags-Langeweile betäuben willst.",
      "deS": "„Langeweile ist ein Signal für einen Spaziergang, nicht für einen Eil-Klick.“",
      "deL": [
        "Den 10-Minuten-Cooldown oben starten und kurz aufstehen.",
        "Kaltes Wasser trinken und spüren, wie die Hektik halbiert wird.",
        "Deine ruhige Abendroutine vorziehen."
      ],
      "frT": "Attraction du frisson élevée — Lancez d’abord le verrou de 10 minutes",
      "frD": "Vérifiez si vous suivez un plan réfléchi ou si vous cherchez juste à tromper l’ennui.",
      "frS": "« L’ennui est un signal pour marcher, pas pour appuyer sur un bouton urgent. »",
      "frL": [
        "Lancez le minuteur de 10 minutes ci-dessus et éloignez-vous du bureau.",
        "Buvez un verre d’eau fraîche et observez la baisse d’urgence.",
        "Recadrez votre soirée autour d’une routine apaisante."
      ]
    },
    "high": {
      "enT": "Calm Process Mindset — Unaffected by Closing-Bell Noise",
      "enD": "You keep healthy separation between entertainment and personal boundaries.",
      "enS": "\"Peaceful sleep is worth far more than a loud headline.\"",
      "enL": [
        "Keep market alerts muted after dinner.",
        "Enjoy a screen-free wind-down tonight.",
        "Celebrate choosing clarity over noise."
      ],
      "koT": "차분한 원칙 마인드 — 장 마감 소음에 흔들리지 않는 상태",
      "koD": "오락적 스릴과 개인적 판단 경계를 건강하게 분리하고 있습니다.",
      "koS": "\"평온한 숙면이 시끄러운 헤드라인보다 훨씬 값지다.\"",
      "koL": [
        "저녁 식사 이후 시세 알림을 계속 꺼 두세요.",
        "오늘 밤 스크린 없는 편안한 휴식을 즐기세요.",
        "소음 대신 평온을 선택한 자신을 격려하세요."
      ],
      "zhT": "沉稳原则心态 — 不被收盘倒计时噪音带偏",
      "zhD": "你把娱乐刺激与理性边界分得很清楚。",
      "zhS": "“安稳的睡眠远比喧嚣的行情头条珍贵。”",
      "zhL": [
        "晚饭后保持行情推送静音。",
        "今晚享受无屏幕放松时光。",
        "为自己选择清醒而非噪音点赞。"
      ],
      "jaT": "落ち着いたプロセス思考 — 引け間際ノイズに動じない状態",
      "jaD": "娯楽のスリルと冷静な判断基準をしっかり分けられています。",
      "jaS": "「穏やかな睡眠はどんな派手なヘッドラインより価値がある。」",
      "jaL": [
        "夕食後は相場通知をオフのまま保つ。",
        "今夜は画面から離れてゆっくり休む。",
        "ノイズより冷静さを選んだ自分を労う。"
      ],
      "esT": "Mentalidad de proceso en calma — Sin dejarte arrastrar por el cierre",
      "esD": "Mantienes separación sana entre entretenimiento y tus propios límites.",
      "esS": "\"Dormir en paz vale muchísimo más que un titular ruidoso.\"",
      "esL": [
        "Mantén silenciadas alertas de mercado tras cenar.",
        "Disfruta un cierre nocturno sin pantallas.",
        "Celebra elegir claridad por encima del ruido."
      ],
      "ptT": "Mentalidade calma de processo — Sem abalo pelo barulho do fechamento",
      "ptD": "Você mantém separação saudável entre entretenimento e limites pessoais.",
      "ptS": "\"Sono tranquilo vale muito mais do que qualquer manchete barulhenta.\"",
      "ptL": [
        "Mantenha alertas de mercado silenciados após o jantar.",
        "Aproveite uma desaceleração sem telas hoje.",
        "Comemore escolher lucidez acima do barulho."
      ],
      "deT": "Ruhiges Prozess-Mindset — Unbeeindruckt von Börsenhektik",
      "deD": "Du trennst Unterhaltungs-Kicks sauber von ruhigen persönlichen Grenzen.",
      "deS": "„Ruhiger Schlaf ist wertvoller als jede laute Schlagzeile.“",
      "deL": [
        "Marktalarme nach dem Abendessen stumm lassen.",
        "Heute Abend bildschirmfrei abschalten.",
        "Die ruhige Klarheit bewusst wertschätzen."
      ],
      "frT": "Esprit calme et méthodique — Imperméable au bruit de clôture",
      "frD": "Vous séparez sainement le divertissement de vos décisions réfléchies.",
      "frS": "« Un sommeil paisible vaut bien plus qu’un titre bruyant. »",
      "frL": [
        "Gardez les alertes de marché coupées après le dîner.",
        "Profitez d’une soirée sans écran.",
        "Appréciez votre choix de la sérénité."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Stock Earnings & Options Gamble Impulse Pause | DopaBrain",
    "metaDesc": "Tempted to place a last-minute earnings lottery bet or short-dated options gamble before market close? Separate entertainment adrenaline from calm decision-making locally.",
    "kicker": "BEHAVIORAL PSYCHOLOGY • EARNINGS LOTTERY & DOPAMINE RUSH PAUSE",
    "heroTitle": "Stock Earnings & Options Gamble Impulse Pause",
    "heroLead": "Tempted to place a last-minute earnings lottery bet or short-dated options gamble before market close? Separate entertainment adrenaline from calm decision-making locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT GAMBLING-DOPAMINE TRIGGERS BEFORE MARKET CLOSE (1 = CALM, 5 = RUSHED)",
    "step1Title": "How much of this trade urge is pure lottery adrenaline or boredom relief?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Pause & Audit My Impulse",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are market thrills replacing daily dopamine?",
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
    "title": "실적발표·옵션 도박 충동 멈춤기 | DopaBrain",
    "metaDesc": "장 마감 직전 실적 베팅·단기 옵션 스릴에 휩쓸리기 전, 도파민 도박 심리와 10분 쿨다운을 점검합니다.",
    "kicker": "행동심리 · 실적발표 도박·단기 옵션 FOMO 10분 멈춤기",
    "heroTitle": "실적발표·옵션 도박 충동 멈춤기",
    "heroLead": "장 마감 직전 실적 베팅·단기 옵션 스릴에 휩쓸리기 전, 도파민 도박 심리와 10분 쿨다운을 점검합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 장 마감 전 도박성 충동 신호 점검 (1 = 차분, 5 = 조급)",
    "step1Title": "지금 주문 버튼 충동 중 얼마나 많은 비중이 스릴·지루함 탈출 욕구인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "실적 도박 충동 10분 멈춤 점검",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "실적·옵션 도파민이 일상 긴장을 높이고 있나요?",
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
    "title": "财报赌博与期权冲动暂停器 | DopaBrain",
    "metaDesc": "在收盘前押注财报彩票或末日期权前，识别刺激成瘾信号并启动冷静缓冲。",
    "heroTitle": "财报赌博与期权冲动暂停器",
    "heroLead": "在收盘前押注财报彩票或末日期权前，识别刺激成瘾信号并启动冷静缓冲。",
    "step1Title": "财报赌博与期权冲动暂停器",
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
    "title": "決算ギャンブル・オプション衝動ポーズ | DopaBrain",
    "metaDesc": "引け直前の決算ギャンブルや短期オプション衝動を、ドーパミン心理の観点からクールダウンします。",
    "heroTitle": "決算ギャンブル・オプション衝動ポーズ",
    "heroLead": "引け直前の決算ギャンブルや短期オプション衝動を、ドーパミン心理の観点からクールダウンします。",
    "step1Title": "決算ギャンブル・オプション衝動ポーズ",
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
    "title": "Pausa de Impulso en Apuestas de Resultados | DopaBrain",
    "metaDesc": "Separa la adrenalina de lotería de tus decisiones tranquilas antes del cierre del mercado.",
    "heroTitle": "Pausa de Impulso en Apuestas de Resultados",
    "heroLead": "Separa la adrenalina de lotería de tus decisiones tranquilas antes del cierre del mercado.",
    "step1Title": "Pausa de Impulso en Apuestas de Resultados",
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
    "title": "Pausa de Impulso em Apostas de Balanço | DopaBrain",
    "metaDesc": "Separe a adrenalina de loteria das decisões calmas antes do fechamento do mercado.",
    "heroTitle": "Pausa de Impulso em Apostas de Balanço",
    "heroLead": "Separe a adrenalina de loteria das decisões calmas antes do fechamento do mercado.",
    "step1Title": "Pausa de Impulso em Apostas de Balanço",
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
    "title": "Earnings- & Options-Zock-Impulspause | DopaBrain",
    "metaDesc": "Trenne Lotterie-Adrenalin von klarem Denken vor dem Börsenschluss.",
    "heroTitle": "Earnings- & Options-Zock-Impulspause",
    "heroLead": "Trenne Lotterie-Adrenalin von klarem Denken vor dem Börsenschluss.",
    "step1Title": "Earnings- & Options-Zock-Impulspause",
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
    "title": "Pause Impulsion Paris de Résultats & Options | DopaBrain",
    "metaDesc": "Séparez l’adrénaline de loterie de votre lucidité avant la clôture du marché.",
    "heroTitle": "Pause Impulsion Paris de Résultats & Options",
    "heroLead": "Séparez l’adrénaline de loterie de votre lucidité avant la clôture du marché.",
    "step1Title": "Pause Impulsion Paris de Résultats & Options",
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
    "title": "Пауза импульса ставок на отчётность | DopaBrain",
    "metaDesc": "Отделите азартный адреналин от трезвого выбора до закрытия рынка.",
    "heroTitle": "Пауза импульса ставок на отчётность",
    "heroLead": "Отделите азартный адреналин от трезвого выбора до закрытия рынка.",
    "step1Title": "Пауза импульса ставок на отчётность",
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
    "title": "अर्निंग्स व ऑप्शंस गैंबल इम्पल्स पॉज़ | DopaBrain",
    "metaDesc": "बाज़ार बंद होने से पहले लॉटरी एड्रेनालिन और शांत निर्णय को अलग करें।",
    "heroTitle": "अर्निंग्स व ऑप्शंस गैंबल इम्पल्स पॉज़",
    "heroLead": "बाज़ार बंद होने से पहले लॉटरी एड्रेनालिन और शांत निर्णय को अलग करें।",
    "step1Title": "अर्निंग्स व ऑप्शंस गैंबल इम्पल्स पॉज़",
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
    "title": "Jeda Impuls Taruhan Laporan Laba Saham | DopaBrain",
    "metaDesc": "Bedakan adrenalin lotre dari keputusan tenang sebelum pasar tutup.",
    "heroTitle": "Jeda Impuls Taruhan Laporan Laba Saham",
    "heroLead": "Bedakan adrenalin lotre dari keputusan tenang sebelum pasar tutup.",
    "step1Title": "Jeda Impuls Taruhan Laporan Laba Saham",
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
    "title": "Bilanço ve Opsiyon Kumarı Dürtü Molası | DopaBrain",
    "metaDesc": "Piyasa kapanmadan piyango adrenalinini sakin kararlıktan ayırın.",
    "heroTitle": "Bilanço ve Opsiyon Kumarı Dürtü Molası",
    "heroLead": "Piyasa kapanmadan piyango adrenalinini sakin kararlıktan ayırın.",
    "step1Title": "Bilanço ve Opsiyon Kumarı Dürtü Molası",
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
      window.gtag('event', "earnings_gamble_pause_complete", { tool_slug: "stock-earnings-gamble-fomo-pause", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/stock-earnings-gamble-fomo-pause.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "stock-earnings-gamble-fomo-pause", filename: "dopabrain-stock-earnings-gamble-fomo-pause-card.png",
        badge: "BEHAVIORAL PSYCHOLOGY • EARNINGS LOTTERY & DOPAMINE RUSH PAUSE", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#6366f1", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();