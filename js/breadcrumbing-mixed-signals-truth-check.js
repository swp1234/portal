/* Breadcrumbing & Intermittent-Reward Reality Check — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_breadcrumbing_check_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "vague_plans",
      "en": "Zero Concrete Plans — Saying \"we should hang out soon\" for weeks without locking a day or time",
      "ko": "구체적 약속 전무 — 몇 주째 \"조만간 보자\" 말만 하고 날짜·시간은 잡지 않음",
      "zh": "从不落定邀约 — 嘴上总说“改天约”，却几周都不定具体时间地点",
      "ja": "具体的な予定ゼロ — 何週間も「近いうちに会おう」と言うだけで日時を決めない",
      "es": "Cero planes concretos — Decir \"a ver cuándo nos vemos pronto\" por semanas sin fijar día ni hora",
      "pt": "Zero planos concretos — Dizer \"vamos marcar logo\" por semanas sem fechar dia nem hora",
      "de": "Keine konkreten Pläne — Wochenlang „wir müssen uns mal treffen“ ohne Datum oder Uhrzeit",
      "fr": "Aucun plan concret — Répéter « on devrait se voir vite » sans jamais fixer de date"
    },
    {
      "id": "disappear_reappear",
      "en": "Pull-Away Timing — Popping back up with a cute meme or like right when you start moving on",
      "ko": "포기 타이밍 재등장 — 마음 정리하려 할 때쯤 딱 맞춰 좋아요·안부로 다시 나타남",
      "zh": "精准卡点复现 — 每次你刚准备放下时，对方就发个表情包或点赞刷存在感",
      "ja": "諦めかけた頃の再登場 — 忘れかけたタイミングで急にいいねや軽い連絡が来る",
      "es": "Aparición oportuna al alejarte — Reaparecer con un meme o like justo cuando empezabas a seguir adelante",
      "pt": "Timing de sumir e voltar — Reaparecer com um meme ou curtida justo quando você está superando",
      "de": "Timing beim Loslassen — Genau wenn du abschließt, kommt plötzlich ein Meme oder Like",
      "fr": "Timing parfait — Réapparaître avec un like ou un mème pile quand vous tournez la page"
    },
    {
      "id": "effort_asymmetry",
      "en": "One-Sided Effort — You initiate thoughtful check-ins while receiving low-effort late-night replies",
      "ko": "노력 비대칭 — 나는 진심으로 챙기는데 상대는 밤늦게 짧은 단답만 던짐",
      "zh": "付出极度失衡 — 你认真回应规划，对方只在深夜丢来敷衍短句",
      "ja": "努力の非対称 — こちらは丁寧に連絡するのに相手は深夜の短い一言だけ",
      "es": "Esfuerzo unilateral — Tú propones interés cuidado mientras recibes respuestas mínimas de madrugada",
      "pt": "Esforço unilateral — Você puxa conversas cuidadosas enquanto recebe migalhas tarde da noite",
      "de": "Einseitiger Einsatz — Du gibst echte Aufmerksamkeit, zurück kommen nur späte Kurzantworten",
      "fr": "Effort asymétrique — Vous investissez sincèrement pour des réponses tardives minimales"
    },
    {
      "id": "hope_spike_crash",
      "en": "Crumb High & Silence Crash — One tiny text boosts your mood for hours, followed by 4 days of anxiety",
      "ko": "미끼 도파민과 침묵 추락 — 짧은 톡 하나에 들떴다가 며칠간의 침묵에 크게 지침",
      "zh": "甜头亢奋与冷落坠落 — 一条敷衍消息开心半天，随后在几天沉默里反复内耗",
      "ja": "一瞬の高揚と沈黙の落差 — 短い返信で舞い上がり、その後の数日の沈黙で消耗する",
      "es": "Subidón por migaja y bajón — Un mensaje breve te ilusiona horas, seguido de 4 días de ansiedad",
      "pt": "Pico com migalha e tombo — Uma mensagem curta anima por horas, seguida de 4 dias de ansiedade",
      "de": "Krümel-Hoch & Stille-Absturz — Eine kurze Nachricht macht euphorisch, dann folgen Tage Unruhe",
      "fr": "Pic sur une miette & chute — Un court message vous porte puis quatre jours de silence vous vident"
    },
    {
      "id": "making_excuses",
      "en": "Over-Explaining Excuses — Inventing busy-week stories for them instead of trusting consistent actions",
      "ko": "대신 변명해 주기 — 일관된 행동 대신 \"요즘 바빠서 그럴 거야\"라며 혼자 합리화함",
      "zh": "替对方找借口 — 忽略一贯行为，不断脑补“TA 只是最近太忙”来安慰自己",
      "ja": "相手の言い訳を代弁 — 行動の一貫性ではなく「忙しいだけ」と自分で正当化してしまう",
      "es": "Sobrejustificar excusas — Inventar semanas imposibles por ellos en vez de mirar hechos constantes",
      "pt": "Inventar desculpas por eles — Criar justificativas de \"semana corrida\" em vez de confiar nas ações",
      "de": "Ausreden erfinden — Dauernd „viel Stress“ annehmen statt konsequente Taten zu bewerten",
      "fr": "Trouver des excuses — Justifier son manque d’efforts au lieu de regarder la constance réelle"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Breadcrumbing Loop — Stop Rewarding Low-Effort Crumbs & Match Actual Energy",
      "enD": "Psychologists call this intermittent reinforcement: unpredictable tiny rewards create a stronger craving hook than consistent warmth, even when real investment is missing.",
      "enS": "\"I enjoy talking with you, and I’m only putting energy into connections with real plans and consistent follow-through. Let me know if you want to set a real date—otherwise take care.\"",
      "enL": [
        "Do not reply instantly to vague late-night \"wyd\" or emoji-only pings.",
        "Evaluate the last 30 days strictly by confirmed dates/actions, not potential.",
        "Reinvest your freed emotional energy into friends and hobbies that show up consistently."
      ],
      "koT": "뚜렷한 어장관리·희망고문 패턴 — 저노력 미끼에 반응하지 말고 행동 일관성만 보세요",
      "koD": "심리학에서 이를 간헐적 강화(Intermittent Reinforcement)라 부릅니다. 불규칙하게 떨어지는 작은 보상은 일관된 다정함보다 뇌를 더 강하게 묶어 두지만, 실제 관계의 진전은 만들지 못합니다.",
      "koS": "\"대화하는 건 즐거웠지만, 저는 실제로 시간과 약속을 함께 만드는 관계에만 마음을 쓰려고 해요. 구체적으로 만날 의향이 있을 때 편하게 말씀해 주세요.\"",
      "koL": [
        "약속 없는 심야 \"뭐해?\"나 이모티콘 단답에는 즉각 답장하지 마세요.",
        "가능성이 아니라 최근 30일간 성사된 실제 만남과 행동으로만 판단하세요.",
        "아낀 감정 에너지를 나를 일관되게 대하는 친구와 일상에 돌려주세요."
      ],
      "zhT": "明显面包屑吊胃口循环 — 停止奖励敷衍甜头，只看实际行动",
      "zhD": "心理学称之为“间歇性强化”：不可预测的小甜头比稳定真诚更容易让人上瘾，却永远无法变成踏实的双向奔赴。",
      "zhS": "“和你聊天挺轻松的，但我只把精力留给有实际安排和稳定回应的关系。如果你真想约具体时间再告诉我，不然就祝好。”",
      "zhL": [
        "对深夜模糊问候或纯表情包不再秒回。",
        "严格按过去 30 天的实际见面与兑现记录评估，而非脑补潜力。",
        "把省下的情绪能量回流给真诚稳定的朋友和生活。"
      ],
      "jaT": "明確なブレッドクラミング傾向 — 気まぐれな餌に反応せず行動の一貫性を見る",
      "jaD": "心理学では「間欠強化」と呼ばれます。予測不能な小さな報酬は安定した優しさ以上に脳を強く縛りますが、誠実な関係には育ちません。",
      "jaS": "「やり取りは楽しかったけれど、私は実際に会う予定や一貫した行動がある関係に時間を使いたいと思っています。具体的に会える時にまた連絡してね。」",
      "jaL": [
        "曖昧な深夜メッセージや絵文字だけの連絡に即レスしない。",
        "可能性ではなく直近30日間の「実際の行動と約束」だけで判断する。",
        "空いたエネルギーを誠実に向き合ってくれる友人や趣味へ戻す。"
      ],
      "esT": "Bucle fuerte de breadcrumbing — Deja de premiar migajas y empata con la energía real",
      "esD": "La psicología llama a esto refuerzo intermitente: recompensas mínimas impredecibles crean más enganche que la calidez constante, aun sin inversión real.",
      "esS": "\"Me cae bien hablar contigo, y solo pongo energía en vínculos con planes reales y constancia. Avísame si quieres concretar una cita real; si no, cuídate mucho.\"",
      "esL": [
        "No respondas al instante a mensajes vagos nocturnos ni emojis sueltos.",
        "Evalúa los últimos 30 días estrictamente por citas y hechos confirmados, no potencial.",
        "Reinvierte la energía liberada en amistades y planes que sí cumplen."
      ],
      "ptT": "Loop forte de breadcrumbing — Pare de premiar migalhas e espelhe a energia real",
      "ptD": "Psicólogos chamam isso de reforço intermitente: pequenas recompensas imprevisíveis viciam mais do que afeto estável, mesmo sem investimento real.",
      "ptS": "\"Gosto de conversar com você, mas só coloco energia onde existem planos reais e constância. Me avise se quiser marcar algo de verdade — senão, fica bem.\"",
      "ptL": [
        "Não responda na hora a \"oi sumido(a)\" vago de madrugada ou só emoji.",
        "Avalie os últimos 30 dias estritamente por encontros e ações reais, não potencial.",
        "Reinvista a energia livre em amigos e hobbies que realmente aparecem."
      ],
      "deT": "Klares Breadcrumbing-Muster — Keine Energie mehr für Krümel ohne echte Taten",
      "deD": "Psychologisch heißt das intermittierende Verstärkung: Unvorhersehbare kleine Signale fesseln stärker als verlässliche Wärme, ersetzen aber nie echtes Interesse.",
      "deS": "„Ich mag unsere Gespräche, investiere meine Energie aber nur in Verbindungen mit echten Treffen und Verlässlichkeit. Melde dich gern für einen konkreten Termin – sonst alles Gute.“",
      "deL": [
        "Auf vage späte „Was machst du?“-Nachrichten nicht mehr sofort springen.",
        "Die letzten 30 Tage rein nach echten Treffen statt nach Potenzial bewerten.",
        "Deine Energie Menschen widmen, die verlässlich auftauchen."
      ],
      "frT": "Schéma net de breadcrumbing — Cessez de nourrir les miettes sans actes",
      "frD": "En psychologie, le renforcement intermittent accroche le cerveau plus fort qu’une chaleur stable, sans jamais offrir de véritable engagement.",
      "frS": "« J’apprécie nos échanges, mais j’investis mon énergie uniquement dans des liens avec de vrais projets et de la constance. Dis-moi si tu veux fixer un vrai moment, sinon prends soin de toi. »",
      "frL": [
        "Ne répondez plus instantanément aux messages vagues tardifs.",
        "Évaluez les 30 derniers jours sur les actes concrets, pas sur le potentiel.",
        "Réinvestissez votre énergie dans des proches constants et fiables."
      ]
    },
    "mid": {
      "enT": "Mixed Consistency — Test Clarity With One Direct, Calm Invitation",
      "enD": "One concrete proposal (\"Coffee Thursday at 7?\") reveals more in 24 hours than 3 weeks of decoding texts.",
      "enS": "\"I’d love to actually catch up—are you free Thursday evening or Saturday afternoon?\"",
      "enL": [
        "Offer one clear day/time—no double-texting if it stays vague.",
        "Notice whether they counter-propose a real day if busy.",
        "Keep your own calendar full and grounded either way."
      ],
      "koT": "일관성 애매함 — 추측을 멈추고 명확한 제안 1번으로 진의를 확인하세요",
      "koD": "3주간 카톡 말투를 해석하는 것보다 \"목요일 저녁 7시에 커피 어때요?\"라는 구체적 제안 한 번이 24시간 안에 답을 줍니다.",
      "koS": "\"말로만 미루지 말고 진짜 한 번 봐요—목요일 저녁이나 토요일 오후 중 편한 시간 있나요?\"",
      "koL": [
        "명확한 날짜·시간을 1번 제안하고 애매하면 추가 추궁은 멈추세요.",
        "바쁘더라도 다른 구체적 날짜를 역제안하는지 관찰하세요.",
        "어떤 답이 오든 내 이번 주 일정은 즐겁게 채워 두세요."
      ],
      "zhT": "一致性模糊 — 停止猜测，用一次大方具体的邀约验证诚意",
      "zhD": "比起花三周逐字解读聊天记录，一次具体邀约（“周四晚 7 点喝杯咖啡吗？”）24 小时就能给出清晰答案。",
      "zhS": "“不如真的见一面吧——周四晚上或周六下午你哪天方便？”",
      "zhL": [
        "给出一次明确时间，如果对方继续含糊就不再追问。",
        "观察对方若忙碌是否会主动改约具体日期。",
        "无论结果如何，把自己的本周行程安排充实。"
      ],
      "jaT": "一貫性が曖昧 — 推測をやめ、明確な提案1回で本気度を確認する",
      "jaD": "3週間メッセージを深読みするより「木曜19時にお茶どう？」の具体的提案1回が24時間で答えをくれます。",
      "jaS": "「ぜひ実際に会って話しましょう。木曜の夜か土曜の午後、どちらが空いてますか？」",
      "jaL": [
        "明確な日時を1回提案し、曖昧なら追いメッセージはしない。",
        "忙しい場合に別日を具体的に逆提案してくるかを見る。",
        "返事に関わらず自分の今週の予定を心地よく満たしておく。"
      ],
      "esT": "Consistencia mixta — Pon a prueba la claridad con 1 invitación directa y serena",
      "esD": "Una propuesta concreta (\"¿Un café el jueves a las 19:00?\") revela más en 24 horas que 3 semanas descifrando chats.",
      "esS": "\"Me encantaría ponernos al día en persona; ¿tienes libre el jueves por la tarde o el sábado?\"",
      "esL": [
        "Ofrece un día y hora claros; cero doble mensaje si sigue vago.",
        "Observa si contrapropone un día concreto si está ocupado.",
        "Mantén tu propia agenda llena y tranquila pase lo que pase."
      ],
      "ptT": "Constância mista — Teste a clareza com um convite direto e calmo",
      "ptD": "Uma proposta concreta (\"Café quinta às 19h?\") revela mais em 24 horas do que 3 semanas decifrando mensagens.",
      "ptS": "\"Adoraria colocar o papo em dia ao vivo — você está livre quinta à noite ou sábado à tarde?\"",
      "ptL": [
        "Ofereça um dia/horário claro — nada de cobrar se ficar vago.",
        "Observe se a pessoa sugere outra data concreta caso esteja ocupada.",
        "Mantenha sua própria agenda cheia e leve de qualquer forma."
      ],
      "deT": "Gemischte Verlässlichkeit — Klarheit mit einer direkten Einladung testen",
      "deD": "Ein konkreter Vorschlag („Donnerstag 19 Uhr Kaffee?“) bringt in 24 Stunden mehr Klarheit als drei Wochen Rätselraten.",
      "deS": "„Ich würde mich freuen, dich wirklich zu sehen – passt Donnerstagabend oder Samstagnachmittag?“",
      "deL": [
        "Einen klaren Termin nennen – bei Ausweichen nicht nachhaken.",
        "Achten, ob bei Zeitmangel ein konkreter Gegenvorschlag kommt.",
        "Den eigenen Kalender unabhängig davon schön füllen."
      ],
      "frT": "Constance mitigée — Clarifiez avec une seule invitation directe et calme",
      "frD": "Une proposition concrète (« Café jeudi à 19h ? ») éclaire plus en 24h que trois semaines d’interprétation.",
      "frS": "« J’aimerais qu’on se voie vraiment : es-tu libre jeudi soir ou samedi après-midi ? »",
      "frL": [
        "Proposez un créneau clair, sans relancer si la réponse reste floue.",
        "Observez s’il y a une contre-proposition concrète en cas d’indisponibilité.",
        "Gardez votre propre semaine riche et équilibrée."
      ]
    },
    "high": {
      "enT": "Healthy Mutual Effort — Grounded Clarity Present",
      "enD": "Words and follow-through match—you do not have to guess where you stand.",
      "enS": "\"Consistent kindness feels calm, never like a guessing game.\"",
      "enL": [
        "Appreciate clear communication openly.",
        "Keep honoring your own pace and boundaries.",
        "Stay grounded in mutual warmth."
      ],
      "koT": "건강한 상호 노력 — 일관된 존중과 명확성이 있는 관계",
      "koD": "말과 행동이 일치해 혼자 속을 태우며 추측할 필요가 없는 건강한 흐름입니다.",
      "koS": "\"진심 어린 다정함은 언제나 평온하며 추리 게임처럼 느껴지지 않는다.\"",
      "koL": [
        "서로의 명확한 소통에 편안히 고마움을 표현하세요.",
        "내 속도와 경계선을 계속 건강하게 지키세요.",
        "안정적인 온기를 그대로 즐기세요."
      ],
      "zhT": "健康的双向奔赴 — 诚意与一致性清晰可见",
      "zhD": "言行一致，你不需要靠反复猜测来确认自己的位置。",
      "zhS": "“稳定的善意带来的是安心，而不是猜谜游戏。”",
      "zhL": [
        "坦诚欣赏彼此清晰直接的沟通。",
        "继续温柔守护自己的节奏与边界。",
        "安心享受这份稳定踏实的连接。"
      ],
      "jaT": "健やかな相互努力 — 一貫した誠実さと明確さがある状態",
      "jaD": "言葉と行動が一致しており、相手の気持ちを推測し続ける必要がありません。",
      "jaS": "「誠実な優しさはいつも穏やかで、駆け引きゲームにはならない。」",
      "jaL": [
        "誠実なコミュニケーションへの感謝を素直に伝える。",
        "自分のペースと境界線を引き続き大切にする。",
        "穏やかなつながりをそのまま味わう。"
      ],
      "esT": "Esfuerzo mutuo sano — Claridad presente con los pies en la tierra",
      "esD": "Palabras y hechos coinciden; no necesitas adivinar dónde estás parado.",
      "esS": "\"La amabilidad constante se siente tranquila, nunca como un acertijo.\"",
      "esL": [
        "Valora abiertamente la comunicación clara.",
        "Sigue cuidando tu propio ritmo y límites.",
        "Permanece anclado en la calidez recíproca."
      ],
      "ptT": "Esforço mútuo saudável — Clareza presente com pé no chão",
      "ptD": "Palavras e atitudes combinam — você não precisa adivinhar onde pisa.",
      "ptS": "\"Carinho consistente é tranquilo, nunca um jogo de adivinhação.\"",
      "ptL": [
        "Valorize abertamente a comunicação clara.",
        "Continue respeitando seu ritmo e limites.",
        "Permaneça firme no afeto recíproco."
      ],
      "deT": "Gesunde Gegenseitigkeit — Verlässliche Klarheit vorhanden",
      "deD": "Worte und Taten passen zusammen – du musst nicht rätseln, woran du bist.",
      "deS": "„Verlässliche Zuneigung fühlt sich ruhig an, nie wie ein Ratespiel.“",
      "deL": [
        "Klare Kommunikation offen wertschätzen.",
        "Eigenes Tempo und Grenzen weiter wahren.",
        "Die verlässliche Wärme genießen."
      ],
      "frT": "Effort mutuel sain — Clarté et constance présentes",
      "frD": "Paroles et actes s’accordent : vous n’avez pas à deviner votre place.",
      "frS": "« Une affection constante apaise, elle ne ressemble jamais à une devinette. »",
      "frL": [
        "Valorisez ouvertement cette communication claire.",
        "Continuez à honorer votre rythme et vos limites.",
        "Profitez sereinement de cette chaleur mutuelle."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Breadcrumbing & Intermittent-Reward Reality Check | DopaBrain",
    "metaDesc": "Getting random \"hey stranger\" texts or story likes with zero real plans? Decode intermittent reinforcement hooks and build a clear self-respect boundary locally.",
    "kicker": "RELATIONSHIP PSYCHOLOGY • BREADCRUMBING & INTERMITTENT REWARD CHECK",
    "heroTitle": "Breadcrumbing & Intermittent-Reward Reality Check",
    "heroLead": "Getting random \"hey stranger\" texts or story likes with zero real plans? Decode intermittent reinforcement hooks and build a clear self-respect boundary locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK CONSISTENCY VS. CRUMBS (1 = CLEAR EFFORT, 5 = BREADCRUMBING)",
    "step1Title": "Are you receiving consistent follow-through, or just tiny unpredictable crumbs to keep you hooked?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Decode Pattern & Get Clear Script",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Why do intermittent crumbs hook your attachment system?",
    "stickySub": "Free 2-min Attachment Style Test",
    "stickyBtn": "Attachment Test →",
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
    "title": "어장관리·희망고문 패턴 팩트체크 | DopaBrain",
    "metaDesc": "약속 없이 가끔 오는 안부·스토리 좋아요의 간헐적 강화 심리를 해독하고 품위 있는 경계 문장을 만듭니다.",
    "kicker": "관계 심리 · 어장관리·밀당 희망고문 패턴 팩트체크 & 경계선 빌더",
    "heroTitle": "어장관리·희망고문 패턴 팩트체크",
    "heroLead": "약속 없이 가끔 오는 안부·스토리 좋아요의 간헐적 강화 심리를 해독하고 품위 있는 경계 문장을 만듭니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 진심 행동 vs 어장관리 신호 점검 (1 = 일관됨, 5 = 희망고문)",
    "step1Title": "실제 약속과 일관된 행동이 있나요, 아니면 연락 끊길 만할 때만 던지는 작은 미끼뿐인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "희망고문 패턴 분석 & 단호한 멘트 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "띄엄띄엄 오는 연락에 유독 마음이 흔들리나요?",
    "stickySub": "무료 2분 애착유형 테스트",
    "stickyBtn": "애착유형 테스트 →",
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
    "title": "暧昧吊胃口与间歇性奖励现实核查 | DopaBrain",
    "metaDesc": "识别只给甜头不给承诺的“面包屑”套路，摆脱间歇强化消耗并生成体面边界话术。",
    "heroTitle": "暧昧吊胃口与间歇性奖励现实核查",
    "heroLead": "识别只给甜头不给承诺的“面包屑”套路，摆脱间歇强化消耗并生成体面边界话术。",
    "step1Title": "暧昧吊胃口与间歇性奖励现实核查",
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
    "title": "キープ・思わせぶり（ブレッドクラミング）現実チェック | DopaBrain",
    "metaDesc": "約束のない気まぐれ連絡による間欠強化を見抜き、自分を守る境界フレーズを作成します。",
    "heroTitle": "キープ・思わせぶり（ブレッドクラミング）現実チェック",
    "heroLead": "約束のない気まぐれ連絡による間欠強化を見抜き、自分を守る境界フレーズを作成します。",
    "step1Title": "キープ・思わせぶり（ブレッドクラミング）現実チェック",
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
    "title": "Chequeo de Breadcrumbing y Señales Mixtas | DopaBrain",
    "metaDesc": "Identifica el refuerzo intermitente sin compromiso real y define límites con dignidad.",
    "heroTitle": "Chequeo de Breadcrumbing y Señales Mixtas",
    "heroLead": "Identifica el refuerzo intermitente sin compromiso real y define límites con dignidad.",
    "step1Title": "Chequeo de Breadcrumbing y Señales Mixtas",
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
    "title": "Checagem de Breadcrumbing e Migalhas Afetivas | DopaBrain",
    "metaDesc": "Decodifique o reforço intermitente e crie limites claros de autorrespeito.",
    "heroTitle": "Checagem de Breadcrumbing e Migalhas Afetivas",
    "heroLead": "Decodifique o reforço intermitente e crie limites claros de autorrespeito.",
    "step1Title": "Checagem de Breadcrumbing e Migalhas Afetivas",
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
    "title": "Breadcrumbing- & Mixed-Signals-Realitätscheck | DopaBrain",
    "metaDesc": "Erkenne intermittierende Verstärkung ohne echte Taten und formuliere klare Grenzen.",
    "heroTitle": "Breadcrumbing- & Mixed-Signals-Realitätscheck",
    "heroLead": "Erkenne intermittierende Verstärkung ohne echte Taten und formuliere klare Grenzen.",
    "step1Title": "Breadcrumbing- & Mixed-Signals-Realitätscheck",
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
    "title": "Bilan Breadcrumbing & Signaux Contradictoires | DopaBrain",
    "metaDesc": "Décodez le renforcement intermittent sans actes concrets et posez des limites claires.",
    "heroTitle": "Bilan Breadcrumbing & Signaux Contradictoires",
    "heroLead": "Décodez le renforcement intermittent sans actes concrets et posez des limites claires.",
    "step1Title": "Bilan Breadcrumbing & Signaux Contradictoires",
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
    "title": "Проверка «хлебных крошек» в отношениях | DopaBrain",
    "metaDesc": "Распознайте ловушку переменного внимания без реальных шагов и задайте границы.",
    "heroTitle": "Проверка «хлебных крошек» в отношениях",
    "heroLead": "Распознайте ловушку переменного внимания без реальных шагов и задайте границы.",
    "step1Title": "Проверка «хлебных крошек» в отношениях",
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
    "title": "ब्रेडक्रंबिंग व मिक्स्ड सिग्नल्स रियलिटी चेक | DopaBrain",
    "metaDesc": "रुक-रुक कर मिलने वाले ध्यान के जाल को समझें और स्पष्ट सीमा तय करें।",
    "heroTitle": "ब्रेडक्रंबिंग व मिक्स्ड सिग्नल्स रियलिटी चेक",
    "heroLead": "रुक-रुक कर मिलने वाले ध्यान के जाल को समझें और स्पष्ट सीमा तय करें।",
    "step1Title": "ब्रेडक्रंबिंग व मिक्स्ड सिग्नल्स रियलिटी चेक",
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
    "title": "Cek Realitas Breadcrumbing & Sinyal Campuran | DopaBrain",
    "metaDesc": "Kenali pola perhatian sepotong-sepotong tanpa komitmen nyata dan susun batas tegas.",
    "heroTitle": "Cek Realitas Breadcrumbing & Sinyal Campuran",
    "heroLead": "Kenali pola perhatian sepotong-sepotong tanpa komitmen nyata dan susun batas tegas.",
    "step1Title": "Cek Realitas Breadcrumbing & Sinyal Campuran",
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
    "title": "Breadcrumbing ve Karışık Sinyal Gerçeklik Kontrolü | DopaBrain",
    "metaDesc": "Aralıklı ilgi tuzağını fark edin ve kendinize saygılı net bir sınır oluşturun.",
    "heroTitle": "Breadcrumbing ve Karışık Sinyal Gerçeklik Kontrolü",
    "heroLead": "Aralıklı ilgi tuzağını fark edin ve kendinize saygılı net bir sınır oluşturun.",
    "step1Title": "Breadcrumbing ve Karışık Sinyal Gerçeklik Kontrolü",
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
      window.gtag('event', "breadcrumbing_truth_complete", { tool_slug: "breadcrumbing-mixed-signals-truth-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/breadcrumbing-mixed-signals-truth-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "breadcrumbing-mixed-signals-truth-check", filename: "dopabrain-breadcrumbing-mixed-signals-truth-check-card.png",
        badge: "RELATIONSHIP PSYCHOLOGY • BREADCRUMBING & INTERMITTENT REWARD CHECK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ec4899", accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();