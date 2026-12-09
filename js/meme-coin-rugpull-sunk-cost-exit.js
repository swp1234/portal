/* Meme Coin & Bag-Holding Sunk-Cost Bias Reality Check — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_memecoin_sunkcost_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "breakeven_fixation",
      "en": "Break-Even Fixation — Caring more about recovering the exact entry price than protecting remaining cash",
      "ko": "본전가 집착 — 남은 현금 보호보다 최초 매수가 회복에만 시선이 고정됨",
      "zh": "回本价执念 — 眼里只有“回到买入价”，完全忽略剩余现金的安全性",
      "ja": "元本価格への固執 — 残る現金を守ることより買値に戻すことばかり考えている",
      "es": "Fijación en empatar — Importarte más recuperar el precio exacto de entrada que proteger tu efectivo restante",
      "pt": "Fixação no zero a zero — Se importar mais em recuperar o preço exato de entrada do que proteger o saldo restante",
      "de": "Break-even-Fixierung — Der Einstiegspreis zählt mehr als der Schutz des restlichen Kapitals",
      "fr": "Fixation sur le point mort — Obsession de revoir le prix d’achat au lieu de protéger le reste"
    },
    {
      "id": "emotional_averaging",
      "en": "Emotional Averaging Down — Wanting to deposit fresh savings purely to lower the average entry number",
      "ko": "감정적 물타기 — 새 근거 없이 평단가 숫자만 낮추려 생활비·저축을 넣으려 함",
      "zh": "情绪化摊平 — 没有新逻辑，只为拉低成本数字就想投入新存款",
      "ja": "感情的なナンピン — 新たな根拠なしに平均単価を下げるため追加資金を入れたくなる",
      "es": "Promediar a la baja emocional — Querer meter ahorros nuevos solo para ver un precio promedio más bajo",
      "pt": "Preço médio emocional — Querer depositar poupança nova só para baixar o preço médio na tela",
      "de": "Emotionales Nachkaufen — Frisches Geld einschießen nur für einen schöneren Durchschnittskurs",
      "fr": "Moyennage émotionnel — Injecter de l’épargne fraîche juste pour baisser le prix moyen"
    },
    {
      "id": "echo_chamber_hopium",
      "en": "Community Echo Chamber — Reading only bullish Telegram/X threads that mock anyone who steps out",
      "ko": "커뮤니티 확증편향 — 찬티 글만 읽으며 손절을 조롱하는 분위기에 휩쓸림",
      "zh": "社区回音室 — 只刷看多群组与喊单帖，自动屏蔽一切风险提醒",
      "ja": "コミュニティ確証バイアス — 強気な投稿だけを読み、撤退を笑う空気に流される",
      "es": "Cámara de eco comunitaria — Leer solo grupos de Telegram/X alcistas que se burlan de quien sale",
      "pt": "Câmara de eco da comunidade — Ler só grupos otimistas de Telegram/X que zombam de quem sai",
      "de": "Echo-Kammer-Hopium — Nur bullische Gruppen lesen, die jede Vorsicht verspotten",
      "fr": "Chambre d’écho — Ne lire que les fils euphoriques qui raillent la prudence"
    },
    {
      "id": "identity_fusion",
      "en": "Ego & Identity Fusion — Feeling that closing a losing position means admitting you were foolish",
      "ko": "자존심 동일시 — 손실을 인정하면 내가 바보였다고 시인하는 기분이 듦",
      "zh": "自尊绑定 — 觉得认亏离场等于承认自己愚蠢，宁愿硬扛也不愿面对",
      "ja": "プライドとの一体化 — 損切りすることが自分の失敗を認める敗北のように感じる",
      "es": "Fusión de ego e identidad — Sentir que cerrar una posición perdedora es admitir que fuiste ingenuo",
      "pt": "Fusão de ego e identidade — Sentir que encerrar uma perda significa admitir que foi bobo",
      "de": "Ego-Verschmelzung — Einen Verlust zu realisieren fühlt sich wie persönliches Scheitern an",
      "fr": "Fusion avec l’ego — Accepter une perte semble revenir à avouer un échec personnel"
    },
    {
      "id": "daily_bandwidth_drain",
      "en": "Mental Bandwidth Tax — Checking the dead chart 20+ times a day and losing focus on work or life",
      "ko": "일상 주의력 잠식 — 하루 20번 넘게 하락 차트를 보며 일과 휴식을 모두 망침",
      "zh": "日常精力透支 — 每天刷下跌图表二十多次，工作与休息全面失焦",
      "ja": "日常の集中力消耗 — 1日20回以上下落チャートを見て仕事も休息も手につかない",
      "es": "Impuesto mental diario — Mirar el gráfico muerto más de 20 veces al día perdiendo foco laboral o vital",
      "pt": "Dreno mental diário — Checar o gráfico parado mais de 20x por dia perdendo foco no trabalho e vida",
      "de": "Mentale Dauersteuer — 20× täglich den roten Chart prüfen und Fokus im Alltag verlieren",
      "fr": "Taxe mentale quotidienne — Vérifier le graphique 20 fois par jour et perdre tout focus"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Deep Sunk-Cost Trap — Freeze Fresh Cash & Apply the \"Clean-Slate Question\"",
      "enD": "Behavioral economics shows the market has zero memory of your entry price. Ask: \"If I had this remaining cash today with zero history, would I still buy this?\" (Educational self-check, not financial advice.)",
      "enS": "\"Past money is already gone; my only job today is protecting my future peace and never letting ego pour fresh cash into an old mistake.\"",
      "enL": [
        "Put a strict 48-hour freeze on any additional deposit or averaging-down transfer.",
        "Mute hype Telegram/Discord/X channels for 72 hours so your judgment clears.",
        "Write down your honest answer to the Clean-Slate Question on paper offline."
      ],
      "koT": "강한 매몰비용 함정 — 추가 입금을 즉시 멈추고 \"백지 질문\"을 적용하세요",
      "koD": "행동경제학에서 시장은 내 매수가를 전혀 기억하지 못합니다. \"오늘 이 남은 현금을 새로 들고 있다면, 이 종목을 다시 살 것인가?\"라고 물어보세요. (교육용 자기점검이며 투자 자문이 아닙니다.)",
      "koS": "\"이미 지나간 손실은 과거의 비용이다. 오늘 내 역할은 자존심 때문에 새 현금까지 과거에 쏟아붓지 않는 것이다.\"",
      "koL": [
        "추가 입금 및 물타기 이체에 즉시 48시간 냉각 잠금을 걸어 두세요.",
        "판단력을 흐리는 종목 텔레그램·SNS 커뮤니티 알림을 72시간 끄세요.",
        "종이에 \"백지 상태라면 다시 살 것인가?\"에 대한 솔직한 답을 적어 보세요."
      ],
      "zhT": "深度沉没成本陷阱 — 立即冻结新资金，使用“白纸测试”",
      "zhD": "行为经济学指出市场完全不记得你的买入成本。问自己：“如果今天手握这笔剩余现金且毫无持仓历史，我还会买它吗？”（教育性心理自检，非投资建议。）",
      "zhS": "“已经失去的钱属于过去；今天我唯一的职责是保护未来，绝不让面子把新现金倒进旧坑。”",
      "zhL": [
        "立即对任何新增充值或摊平操作执行 48 小时冻结。",
        "静音喊单群组与社交动态 72 小时，让判断力恢复清明。",
        "离线在纸上写下对“白纸测试”的诚实回答。"
      ],
      "jaT": "深いサンクコストの罠 — 追加資金を即停止し「白紙の問い」を適用",
      "jaD": "行動経済学では市場はあなたの買値を記憶しません。「今日この残高を現金で持っていたら、改めて買うか？」と自問しましょう。（教育用チェックであり投資助言ではありません。）",
      "jaS": "「失ったお金は過去のもの。今日の役目はプライドで新しい現金を古い失敗に注ぎ込まないことだ。」",
      "jaL": [
        "追加資金の入金・ナンピンに48時間の完全停止ルールを設ける。",
        "煽り系SNS・チャットグループを72時間ミュートして視界をクリアにする。",
        "「ゼロから今これを買うか？」への正直な答えを紙に書く。"
      ],
      "esT": "Trampa profunda de costo hundido — Congela efectivo nuevo y haz la \"Pregunta de Pizarra Limpia\"",
      "esD": "La economía conductual muestra que el mercado no recuerda tu precio de entrada. Pregúntate: \"Si tuviera hoy este efectivo sin historial, ¿volvería a comprarlo?\" (Solo autochequeo educativo).",
      "esS": "\"El dinero pasado ya se fue; mi único deber hoy es proteger mi paz futura y no dejar que el ego vierta efectivo sano en un error viejo.\"",
      "esL": [
        "Aplica un congelamiento estricto de 48 horas a cualquier depósito o promediado adicional.",
        "Silencia canales eufóricos de Telegram/Discord/X durante 72 horas para despejar tu juicio.",
        "Escribe en papel sin pantallas tu respuesta honesta a la Pregunta de Pizarra Limpia."
      ],
      "ptT": "Armadilha funda de custo afundado — Congele dinheiro novo e faça a \"Pergunta da Folha Limpa\"",
      "ptD": "A economia comportamental mostra que o mercado não tem memória do seu preço médio. Pergunte: \"Se eu tivesse esse saldo hoje do zero, compraria isso de novo?\" (Autorreflexão educativa, não recomendação).",
      "ptS": "\"Dinheiro passado já foi; meu único trabalho hoje é proteger minha paz futura e nunca deixar o ego jogar dinheiro bom em erro antigo.\"",
      "ptL": [
        "Aplique trava rígida de 48 horas em qualquer depósito novo ou preço médio.",
        "Silencie canais barulhentos de Telegram/Discord/X por 72 horas para limpar a mente.",
        "Escreva no papel offline sua resposta honesta à Pergunta da Folha Limpa."
      ],
      "deT": "Tiefe Sunk-Cost-Falle — Frisches Geld einfrieren & die „Weißes-Blatt“-Frage stellen",
      "deD": "Der Markt kennt deinen Einstiegskurs nicht. Frage dich: „Würde ich mit diesem Restbetrag heute völlig neu einsteigen?“ (Bildungstool, keine Finanzberatung.)",
      "deS": "„Vergangenes Geld ist weg; heute schütze ich meine Zukunft und kippe kein frisches Geld in alten Stolz.“",
      "deL": [
        "48-Stunden-Sperre für jede weitere Einzahlung oder Nachkauf-Order setzen.",
        "Hype-Gruppen für 72 Stunden stummschalten, um klaren Kopf zu bekommen.",
        "Die ehrliche Antwort auf die Weißes-Blatt-Frage offline notieren."
      ],
      "frT": "Piège profond des coûts irrécupérables — Gelez tout nouvel apport et posez la question page blanche",
      "frD": "Le marché ignore votre prix d’entrée. Demandez-vous : « Si j’avais cette somme en liquide aujourd’hui, l’achèterais-je de zéro ? » (Outil éducatif, non un conseil financier.)",
      "frS": "« L’argent perdu appartient au passé ; aujourd’hui je protège mon avenir sans injecter de liquide par ego. »",
      "frL": [
        "Appliquez un gel de 48 heures sur tout nouvel apport ou moyennage.",
        "Coupez les groupes euphoriques pendant 72 heures pour retrouver du recul.",
        "Notez hors ligne votre réponse honnête à la question de la page blanche."
      ]
    },
    "mid": {
      "enT": "Moderate Break-Even Pull — Lower Screen Exposure & Separate Ego From Outcomes",
      "enD": "You still have rational footing, but checking price ticks keeps the sunk-cost loop warm.",
      "enS": "\"A decision’s quality is separate from my worth as a person.\"",
      "enL": [
        "Limit price checks to once a day on desktop only.",
        "Remove the ticker widget from your phone lock screen.",
        "Redirect saved mental energy into one concrete skill or rest block tonight."
      ],
      "koT": "중간 본전 집착 — 차트 노출을 줄이고 자존심과 결과를 분리하세요",
      "koD": "이성적 판단은 살아 있지만 잦은 시세 확인이 본전 집착 회로를 계속 자극하고 있습니다.",
      "koS": "\"한 번의 선택 결과와 내 사람으로서의 가치는 완전히 별개다.\"",
      "koL": [
        "시세 확인을 하루 1회, 데스크톱 환경으로만 제한하세요.",
        "스마트폰 잠금화면과 홈 화면에서 시세 위젯을 치우세요.",
        "아낀 에너지를 오늘 밤 휴식이나 본업 루틴 1개에 쓰세요."
      ],
      "zhT": "中度回本执念 — 减少看盘频率，把自尊与结果拆开",
      "zhD": "理性基础仍在，但频繁刷行情会不断激活沉没成本回路。",
      "zhS": "“一次决策的结果与我个人的价值完全无关。”",
      "zhL": [
        "把看盘限制为每天仅在电脑端查看 1 次。",
        "立刻移除手机锁屏和主屏幕上的行情小组件。",
        "把省下的精力投入今晚 1 项真实成长或休息中。"
      ],
      "jaT": "中程度の元本執着 — 画面チェックを減らし自尊心と結果を切り離す",
      "jaD": "冷静さは保っていますが、頻繁な価格確認が執着ループを温め続けています。",
      "jaS": "「一つの判断の結果と、私自身の価値はまったく別物だ。」",
      "jaL": [
        "価格確認を1日1回・PCのみに制限する。",
        "スマホのロック画面から価格ウィジェットを外す。",
        "浮いた集中力を今夜の休息やスキル時間へ回す。"
      ],
      "esT": "Atracción moderada por empatar — Baja exposición y separa ego de resultados",
      "esD": "Aún conservas base racional, pero vigilar ticks mantiene vivo el bucle del costo hundido.",
      "esS": "\"La calidad de una decisión no define mi valor como persona.\"",
      "esL": [
        "Limita revisar precios a una vez al día solo en computadora.",
        "Quita el widget de cotizaciones de la pantalla de bloqueo.",
        "Redirige hoy la energía mental liberada a una habilidad concreta o descanso."
      ],
      "ptT": "Puxão moderado do empate — Reduza tela e separe ego dos resultados",
      "ptD": "Você ainda tem base racional, mas checar oscilações mantém o loop do custo afundado aceso.",
      "ptS": "\"A qualidade de uma decisão é separada do meu valor como pessoa.\"",
      "ptL": [
        "Limite checar preços a uma vez ao dia apenas no computador.",
        "Remova o widget de cotação da tela de bloqueio do celular.",
        "Redirecione a energia mental poupada para uma habilidade ou bloco de descanso hoje."
      ],
      "deT": "Mittlerer Break-even-Zug — Bildschirmzeit senken & Ego vom Ergebnis trennen",
      "deD": "Dein rationaler Boden hält noch, aber ständiges Kursprüfen hält den Sunk-Cost-Loop aktiv.",
      "deS": "„Das Ergebnis einer Entscheidung hat nichts mit meinem Selbstwert zu tun.“",
      "deL": [
        "Kurs-Checks auf einmal täglich am Desktop begrenzen.",
        "Kurs-Widgets vom Handy-Sperrbildschirm entfernen.",
        "Freigewordene Energie heute Abend in Erholung oder Fokus stecken."
      ],
      "frT": "Attraction modérée du point mort — Réduisez l’écran et séparez ego et résultat",
      "frD": "Votre recul reste présent, mais vérifier les ticks entretient la boucle émotionnelle.",
      "frS": "« Le résultat d’une décision est totalement indépendant de ma valeur personnelle. »",
      "frL": [
        "Limitez la consultation des cours à une fois par jour sur ordinateur.",
        "Retirez les widgets de prix de l’écran d’accueil mobile.",
        "Réinvestissez cette énergie dans un vrai moment de repos ce soir."
      ]
    },
    "high": {
      "enT": "Clear Rational Distance — Immune to Sunk-Cost Pressure",
      "enD": "You evaluate forward reality rather than past pride—protecting both sleep and judgment.",
      "enS": "\"Calm boundaries beat hopeful illusions every single cycle.\"",
      "enL": [
        "Keep your written risk-boundary note handy for volatile weeks.",
        "Stay unplugged from hype chatrooms.",
        "Notice how much lighter your mind feels without ticker noise."
      ],
      "koT": "명확한 이성적 거리 — 매몰비용 압박에서 자유로운 상태",
      "koD": "과거 자존심이 아닌 앞으로의 현실 기준으로 판단하며 수면과 평온을 잘 지키고 있습니다.",
      "koS": "\"차분한 경계 원칙이 희망고문보다 언제나 강하다.\"",
      "koL": [
        "변동성이 큰 주간을 위해 나만의 경계 메모를 보관해 두세요.",
        "자극적인 종목 채팅방과의 거리를 유지하세요.",
        "시세 소음 없이 가벼워진 머릿속 여유를 느껴 보세요."
      ],
      "zhT": "理性距离清晰 — 不受沉没成本情绪裹挟",
      "zhD": "你按未来现实而非过去面子做判断，兼顾了睡眠与清醒。",
      "zhS": "“清醒的边界永远胜过一厢情愿的幻想。”",
      "zhL": [
        "保留你的书面冷静原则以应对高波动周。",
        "继续远离煽动情绪的喊单聊天室。",
        "享受远离行情噪音后的轻盈专注。"
      ],
      "jaT": "クリアな理性的距離 — サンクコスト圧力に流されない状態",
      "jaD": "過去の意地ではなくこれからの現実で判断し、睡眠と冷静さを守れています。",
      "jaS": "「冷静な境界ルールはどんな希望的観測にも勝る。」",
      "jaL": [
        "値動きの激しい週に備え自分の原則メモを残しておく。",
        "煽りチャットから距離を保ち続ける。",
        "価格ノイズのない軽やかな頭を味わう。"
      ],
      "esT": "Distancia racional clara — Inmune a la presión del costo hundido",
      "esD": "Evalúas la realidad futura y no el orgullo pasado, cuidando descanso y criterio.",
      "esS": "\"Los límites serenos vencen a las ilusiones en cada ciclo.\"",
      "esL": [
        "Ten a mano tu nota escrita de límites en semanas volátiles.",
        "Mantente desconectado de chats de euforia.",
        "Nota lo ligera que se siente tu mente sin ruido de velas."
      ],
      "ptT": "Distância racional clara — Imune à pressão do custo afundado",
      "ptD": "Você avalia a realidade à frente em vez do orgulho passado, protegendo sono e clareza.",
      "ptS": "\"Limites calmos vencem ilusões esperançosas em todo ciclo.\"",
      "ptL": [
        "Mantenha por perto sua nota de limite pessoal para semanas voláteis.",
        "Fique longe de chats de euforia.",
        "Perceba o quanto sua mente fica mais leve sem ruído de gráficos."
      ],
      "deT": "Klare rationale Distanz — Immun gegen Sunk-Cost-Druck",
      "deD": "Du bewertest die Zukunft statt alten Stolz und schützt Schlaf wie Urteilskraft.",
      "deS": "„Klare Grenzen schlagen hoffnungsvolle Illusionen in jedem Zyklus.“",
      "deL": [
        "Deine schriftlichen Grenzen für volatile Wochen bereithalten.",
        "Weiter Abstand zu Hype-Chats halten.",
        "Die mentale Ruhe ohne Kursrauschen bewusst genießen."
      ],
      "frT": "Distance rationnelle claire — Protégé contre les coûts irrécupérables",
      "frD": "Vous évaluez le présent plutôt que l’orgueil passé, protégeant sommeil et lucidité.",
      "frS": "« Des limites calmes valent toujours mieux que l’illusion. »",
      "frL": [
        "Gardez vos limites écrites sous la main lors des semaines volatiles.",
        "Restez à l’écart des salons euphoriques.",
        "Savourez la légèreté mentale loin du bruit des cours."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Meme Coin & Bag-Holding Sunk-Cost Bias Reality Check | DopaBrain",
    "metaDesc": "Staring at a -70% altcoin or meme-coin bag wondering whether to double down just to break even? Separate sunk-cost illusion from rational boundaries locally.",
    "kicker": "BEHAVIORAL FINANCE PSYCHOLOGY • SUNK-COST & BREAK-EVEN TRAP CHECK",
    "heroTitle": "Meme Coin & Bag-Holding Sunk-Cost Bias Reality Check",
    "heroLead": "Staring at a -70% altcoin or meme-coin bag wondering whether to double down just to break even? Separate sunk-cost illusion from rational boundaries locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT SUNK-COST & BREAK-EVEN TRAPS (1 = CALM, 5 = TRAPPED)",
    "step1Title": "How strongly is the break-even illusion pulling you to throw fresh cash at a sinking bag?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Run Sunk-Cost Reality Check",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are crypto swings hijacking your sleep & nervous system?",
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
    "title": "밈코인·물타기 매몰비용 현실 점검 | DopaBrain",
    "metaDesc": "-70% 하락한 종목을 본전 심리로 계속 물타기하기 전, 매몰비용 편향과 감정적 배팅 신호를 점검합니다.",
    "kicker": "행동재무 심리 · 밈코인 물타기·매몰비용·본전 심리 현실 점검기",
    "heroTitle": "밈코인·물타기 매몰비용 현실 점검",
    "heroLead": "-70% 하락한 종목을 본전 심리로 계속 물타기하기 전, 매몰비용 편향과 감정적 배팅 신호를 점검합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 물타기·본전 집착 심리 점검 (1 = 냉정, 5 = 집착)",
    "step1Title": "지금 본전 회복 착시가 새 현금을 더 태우게 만들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "매몰비용·물타기 심리 진단하기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "코인 급등락이 수면과 일상 스트레스까지 흔들고 있나요?",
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
    "title": "迷因币补仓与沉没成本偏误自检 | DopaBrain",
    "metaDesc": "在“回本就走”的执念驱使下继续加仓前，识别沉没成本错觉与情绪化摊平冲动。",
    "heroTitle": "迷因币补仓与沉没成本偏误自检",
    "heroLead": "在“回本就走”的执念驱使下继续加仓前，识别沉没成本错觉与情绪化摊平冲动。",
    "step1Title": "迷因币补仓与沉没成本偏误自检",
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
    "title": "ミームコイン塩漬け・サンクコスト現実チェック | DopaBrain",
    "metaDesc": "元本回復への執着でナンピン買いを続ける前に、サンクコストバイアスを冷静に点検します。",
    "heroTitle": "ミームコイン塩漬け・サンクコスト現実チェック",
    "heroLead": "元本回復への執着でナンピン買いを続ける前に、サンクコストバイアスを冷静に点検します。",
    "step1Title": "ミームコイン塩漬け・サンクコスト現実チェック",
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
    "title": "Chequeo de Sesgo de Costo Hundido en Cripto | DopaBrain",
    "metaDesc": "Separa la ilusión de recuperar lo perdido de tus límites racionales antes de promediar a la baja.",
    "heroTitle": "Chequeo de Sesgo de Costo Hundido en Cripto",
    "heroLead": "Separa la ilusión de recuperar lo perdido de tus límites racionales antes de promediar a la baja.",
    "step1Title": "Chequeo de Sesgo de Costo Hundido en Cripto",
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
    "title": "Checagem de Viés de Custo Afundado em Cripto | DopaBrain",
    "metaDesc": "Separe a ilusão do empate dos seus limites racionais antes de aportar mais por impulso.",
    "heroTitle": "Checagem de Viés de Custo Afundado em Cripto",
    "heroLead": "Separe a ilusão do empate dos seus limites racionais antes de aportar mais por impulso.",
    "step1Title": "Checagem de Viés de Custo Afundado em Cripto",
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
    "title": "Meme-Coin- & Sunk-Cost-Realitätscheck | DopaBrain",
    "metaDesc": "Trenne die Break-even-Illusion von klaren Grenzen, bevor du emotional nachkaufst.",
    "heroTitle": "Meme-Coin- & Sunk-Cost-Realitätscheck",
    "heroLead": "Trenne die Break-even-Illusion von klaren Grenzen, bevor du emotional nachkaufst.",
    "step1Title": "Meme-Coin- & Sunk-Cost-Realitätscheck",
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
    "title": "Bilan Biais des Coûts Irrécupérables Crypto | DopaBrain",
    "metaDesc": "Distinguez l’illusion du point mort de vos limites rationnelles avant de moyenner à la baisse.",
    "heroTitle": "Bilan Biais des Coûts Irrécupérables Crypto",
    "heroLead": "Distinguez l’illusion du point mort de vos limites rationnelles avant de moyenner à la baisse.",
    "step1Title": "Bilan Biais des Coûts Irrécupérables Crypto",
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
    "title": "Проверка ловушки невозвратных затрат в крипте | DopaBrain",
    "metaDesc": "Отделите иллюзию «выйти в ноль» от трезвых границ до импульсивного усреднения.",
    "heroTitle": "Проверка ловушки невозвратных затрат в крипте",
    "heroLead": "Отделите иллюзию «выйти в ноль» от трезвых границ до импульсивного усреднения.",
    "step1Title": "Проверка ловушки невозвратных затрат в крипте",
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
    "title": "मीम कॉइन संक-कॉस्ट बायस रियलिटी चेक | DopaBrain",
    "metaDesc": "भावनात्मक एवरेजिंग से पहले ब्रेक-ईवन भ्रम और स्पष्ट सीमाओं में अंतर करें।",
    "heroTitle": "मीम कॉइन संक-कॉस्ट बायस रियलिटी चेक",
    "heroLead": "भावनात्मक एवरेजिंग से पहले ब्रेक-ईवन भ्रम और स्पष्ट सीमाओं में अंतर करें।",
    "step1Title": "मीम कॉइन संक-कॉस्ट बायस रियलिटी चेक",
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
    "title": "Cek Bias Sunk-Cost Koin Meme | DopaBrain",
    "metaDesc": "Pisahkan ilusi balik modal dari batas rasional sebelum menambah dana secara emosional.",
    "heroTitle": "Cek Bias Sunk-Cost Koin Meme",
    "heroLead": "Pisahkan ilusi balik modal dari batas rasional sebelum menambah dana secara emosional.",
    "step1Title": "Cek Bias Sunk-Cost Koin Meme",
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
    "title": "Meme Coin Batık Maliyet Yanılgısı Kontrolü | DopaBrain",
    "metaDesc": "Duygusal ortalama düşürmeden önce başa baş yanılsamasını net sınırlardan ayırın.",
    "heroTitle": "Meme Coin Batık Maliyet Yanılgısı Kontrolü",
    "heroLead": "Duygusal ortalama düşürmeden önce başa baş yanılsamasını net sınırlardan ayırın.",
    "step1Title": "Meme Coin Batık Maliyet Yanılgısı Kontrolü",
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
      window.gtag('event', "memecoin_sunkcost_complete", { tool_slug: "meme-coin-rugpull-sunk-cost-exit", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/meme-coin-rugpull-sunk-cost-exit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "meme-coin-rugpull-sunk-cost-exit", filename: "dopabrain-meme-coin-rugpull-sunk-cost-exit-card.png",
        badge: "BEHAVIORAL FINANCE PSYCHOLOGY • SUNK-COST & BREAK-EVEN TRAP CHECK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ef4444", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();