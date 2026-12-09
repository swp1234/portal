/* Ex "Hey Stranger" Hoovering & Nostalgia Reality Check — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_ex_hoovering_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "zero_accountability",
      "en": "Zero Accountability — Texting \"miss you\" while skipping any real apology for why it ended",
      "ko": "책임 언급 전무 — 이별의 핵심 원인에 대한 진정한 사과 없이 \"보고 싶어\"만 보냄",
      "zh": "零担责避重就轻 — 只说“想你了”，对当初为何分开绝口不提也不道歉",
      "ja": "責任言及ゼロ — 別れた核心原因への誠実な謝罪なしに「会いたい」だけ送る",
      "es": "Cero responsabilidad — Escribir \"te extraño\" saltándose cualquier disculpa real por cómo terminó",
      "pt": "Zero responsabilização — Mandar \"saudades\" pulando qualquer desculpa real pelo motivo do fim",
      "de": "Null Verantwortung — „Vermisse dich“ schreiben ohne jedes Wort zum Trennungsgrund",
      "fr": "Zéro responsabilité — Écrire « tu me manques » sans jamais reconnaître les causes passées"
    },
    {
      "id": "healing_timing",
      "en": "Uncanny Healing Timing — Showing up right when you posted a happy photo or finally felt calm",
      "ko": "기막힌 타이밍 — 내가 막 평온해지거나 즐거운 근황을 올린 직후 귀신같이 연락 옴",
      "zh": "精准卡点复现 — 偏偏在你刚走出阴影或发了开心动态后突然出现",
      "ja": "絶妙な回復タイミング — 自分がようやく前を向いた瞬間に限って連絡が来る",
      "es": "Momento sospechoso al sanar — Reaparecer justo cuando subiste una foto feliz o por fin sentías paz",
      "pt": "Timing curioso da cura — Aparecer justo quando você postou foto feliz ou enfim estava em paz",
      "de": "Verdächtiges Timing — Genau dann melden, wenn es dir endlich wieder gut geht",
      "fr": "Timing troublant — Réapparaître pile au moment où vous allez enfin mieux"
    },
    {
      "id": "euphoric_recall",
      "en": "Euphoric Recall Bias — Your brain instantly remembering the 10% highs and forgetting the 90% stress",
      "ko": "추억 미화 착시 — 90%의 눈물·불안은 까맣게 잊고 좋았던 10% 기억만 자동 재생됨",
      "zh": "玫瑰滤镜美化 — 大脑瞬间只回放 10% 的甜蜜，自动屏蔽 90% 的委屈消耗",
      "ja": "美化バイアス — 9割の苦しみを忘れ、良かった1割の思い出だけがフラッシュバックする",
      "es": "Sesgo de recuerdo eufórico — Tu cerebro recuerda al instante el 10% bueno olvidando el 90% de estrés",
      "pt": "Viés da lembrança eufórica — Seu cérebro lembra na hora os 10% bons e esquece os 90% de desgaste",
      "de": "Rosarote Erinnerung — Sofort die 10 % Hochs erinnern und die 90 % Stress vergessen",
      "fr": "Mémoire idéalisée — Ne revoir que les 10 % lumineux en oubliant les 90 % de tension"
    },
    {
      "id": "ego_validation_check",
      "en": "Access / Ego Check — Feeling like they are mainly testing whether they still have emotional access to you",
      "ko": "반응 떠보기 의심 — 진심 재회보다 아직 내가 반응하는지 확인하는 느낌",
      "zh": "试探掌控感 — 隐约觉得对方只是无聊时确认“你是不是还在原地等我”",
      "ja": "アクセス確認の気配 — 本気のやり直しより「まだ自分に反応するか」試している感じ",
      "es": "Prueba de acceso y ego — Sentir que solo comprueba si aún tiene entrada emocional contigo",
      "pt": "Teste de acesso / ego — Sentir que está só checando se ainda tem acesso emocional a você",
      "de": "Zugangs-Test — Gefühl, es geht primär darum zu testen, ob die Tür noch offen steht",
      "fr": "Test d’accès — Sensation qu’il/elle vérifie surtout si votre porte reste ouverte"
    },
    {
      "id": "body_tension_alert",
      "en": "Gut Tightness Alert — Notice that despite the dopamine jolt, your chest or stomach tightened up",
      "ko": "몸의 긴장 경보 — 반가운 도파민과 동시에 가슴·위가 묵직하게 굳어지는 느낌",
      "zh": "躯体警报发紧 — 心跳加速的同时，胃部或胸口其实本能地收紧不安",
      "ja": "身体の緊張アラート — ドキッとする反面、胸や胃が重く引き締まる感覚がある",
      "es": "Alerta física en el pecho — Notar que pese al chispazo de dopamina, se te encogió el estómago o pecho",
      "pt": "Alerta de aperto no corpo — Perceber que apesar do choque de dopamina, o peito ou estômago travou",
      "de": "Bauch-Alarm — Trotz Dopamin-Kick ziehen sich Brust oder Magen spürbar zusammen",
      "fr": "Alerte corporelle — Malgré le choc dopaminergique, votre ventre se serre"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Hoovering Signal — Pause 48 Hours & Re-Read Your Real Breakup List",
      "enD": "Euphoric recall makes an unhealthy past look golden for 20 minutes. Genuine change never arrives as a vague midnight text—it shows sustained accountability and respect for your boundaries.",
      "enS": "\"No reply is also a complete, dignified reply. If I choose to respond at all: ‘Hope you are well. I am focused on moving forward and prefer to keep no contact—take care.’\"",
      "enL": [
        "Do NOT reply for at least 48 hours while the initial dopamine surge settles.",
        "Write down 3 real factual reasons the relationship ended so memory stays balanced.",
        "Call a grounded friend who knew the truth of that chapter before touching the keyboard."
      ],
      "koT": "강한 후버링(감정 낚시) 신호 — 48시간 답장을 보류하고 이별의 진짜 이유를 다시 읽으세요",
      "koD": "추억 미화 편향은 힘들었던 과거도 20분 동안 황금빛으로 포장합니다. 진짜 변화는 막연한 심야 \"잘 지내?\"가 아니라 지속적인 책임과 경계 존중으로 증명됩니다.",
      "koS": "\"답장하지 않는 것도 완벽하고 품위 있는 답이다. 꼭 한 줄만 보낸다면: ‘잘 지내길 바라. 나는 내 앞날에 집중하고 싶어서 연락은 여기까지 하려고 해. 건강히 잘 지내.’\"",
      "koL": [
        "초기 도파민 파동이 가라앉도록 최소 48시간 동안 답장하지 마세요.",
        "기억이 미화되지 않도록 관계가 끝났던 실제 객관적 이유 3가지를 적어 보세요.",
        "키보드에 손대기 전, 당시 상황을 객관적으로 아는 믿을 만한 친구와 통화하세요."
      ],
      "zhT": "明显回吸试探信号 — 暂停回复 48 小时，重读当初分开的真实原因清单",
      "zhD": "记忆美化会让曾经痛苦的关系在 20 分钟内闪闪发光。真正的成长从不靠一句模糊问候，而靠长期的责任与行动证明。",
      "zhS": "“不回复本身就是完整而体面的答复。若一定要回一句：‘祝你一切都好。我现在专注向前看，希望保持不联系，保重。’”",
      "zhL": [
        "在最初的多巴胺冲动平复前，至少 48 小时不要回复。",
        "写下当初分开的 3 个客观事实原因，防止大脑选择性美颜。",
        "动手指前先联系一位了解当时实情的清醒挚友聊 5 分钟。"
      ],
      "jaT": "強いフーバリング兆候 — 48時間返信を保留し別れの現実リストを読み返す",
      "jaD": "美化バイアスはつらかった過去も20分だけ輝かせます。本気の変化は深夜の一言ではなく、継続的な誠実さと境界の尊重で示されます。",
      "jaS": "「返信しないことも立派で誠実な答え。どうしても一言返すなら：『元気でいてね。私は前を向いて進みたいので連絡は控えます。お元気で。』」",
      "jaL": [
        "初期の衝動が下がるまで最低48時間は返信しない。",
        "記憶が美化されないよう別れた客観的理由を3つ紙に書く。",
        "返信前に当時の現実を知る信頼できる友人と話す。"
      ],
      "esT": "Señal clara de hoovering — Pausa 48 horas y relee tu lista real de la ruptura",
      "esD": "El recuerdo eufórico vuelve dorado un pasado dañino por 20 minutos. El cambio genuino nunca llega como un mensaje vago nocturno: exige responsabilidad sostenida y respeto a tus límites.",
      "esS": "\"No responder también es una respuesta completa y digna. Si elijo contestar: ‘Espero que estés bien. Estoy enfocado en avanzar y prefiero mantener contacto cero; cuídate.’\"",
      "esL": [
        "NO respondas al menos durante 48 horas mientras baja la descarga inicial de dopamina.",
        "Anota 3 hechos reales por los que terminó para mantener equilibrada tu memoria.",
        "Llama antes de escribir a una amistad centrada que conoció la verdad de esa etapa."
      ],
      "ptT": "Sinal forte de hoovering — Pause 48 horas e releia sua lista real do término",
      "ptD": "A memória eufórica faz um passado desgastante parecer dourado por 20 minutos. Mudança genuína nunca chega em mensagem vaga de madrugada — exige responsabilidade contínua e respeito aos limites.",
      "ptS": "\"Não responder também é resposta inteira e digna. Se eu optar por responder: ‘Espero que esteja bem. Estou focado em seguir em frente e prefiro manter contato zero — se cuida.’\"",
      "ptL": [
        "NÃO responda por pelo menos 48 horas até a onda inicial de dopamina baixar.",
        "Anote 3 fatos reais de por que acabou para manter a memória equilibrada.",
        "Ligue antes de digitar para uma amizade firme que viveu a verdade daquela fase."
      ],
      "deT": "Starkes Hoovering-Signal — 48 Stunden nicht antworten & deine echte Trennungsliste lesen",
      "deD": "Rosarote Erinnerung verklärt selbst schmerzhafte Phasen für 20 Minuten. Echte Veränderung zeigt sich durch Verantwortung und Taten – nie durch eine vage Nachricht.",
      "deS": "„Keine Antwort ist ebenfalls eine vollständige, würdevolle Antwort. Falls doch: ‚Ich wünsche dir alles Gute. Ich blicke nach vorn und möchte den Kontakt ruhen lassen.‘“",
      "deL": [
        "Mindestens 48 Stunden nicht antworten, bis die erste Welle abklingt.",
        "3 objektive Gründe notieren, warum die Beziehung endete.",
        "Vor jeder Antwort mit einer geerdeten Vertrauensperson sprechen."
      ],
      "frT": "Signal fort de hoovering — Attendez 48h et relisez vos vraies raisons de rupture",
      "frD": "La nostalgie embellit le passé pendant 20 minutes. Un vrai changement se prouve par la constance et le respect de vos limites, jamais par un message vague.",
      "frS": "« Ne pas répondre est aussi une réponse complète et digne. Sinon : “J’espère que tu vas bien. Je continue d’avancer et préfère garder le silence, prends soin de toi.” »",
      "frL": [
        "Ne répondez pas pendant au moins 48 heures le temps que le pic retombe.",
        "Notez 3 raisons factuelles de la fin de cette relation.",
        "Appelez un proche lucide qui connaît la réalité de ce chapitre avant d’écrire."
      ]
    },
    "mid": {
      "enT": "Unclear Intent — Stay Slow, Brief & Judge Strictly by Sustained Actions",
      "enD": "Never rush back into old intimacy after one nice message. Calm pacing reveals true intent fast.",
      "enS": "\"Thanks for reaching out—I’m keeping things simple and taking space right now.\"",
      "enL": [
        "Wait at least 12–24 hours before deciding whether to reply.",
        "Keep any response brief, neutral, and non-flirtatious.",
        "Protect your peace and weekly routine first."
      ],
      "koT": "의도 불명확 — 속도를 늦추고 간결히 대응하며 지속적 행동만 보세요",
      "koD": "다정한 메시지 한 통에 예전 친밀감으로 바로 돌아가지 마세요. 천천히 두면 진짜 의도가 금방 드러납니다.",
      "koS": "\"연락 고마워—요즘은 내 일상에 집중하면서 차분하게 지내고 있어.\"",
      "koL": [
        "답장 여부를 결정하기 전 최소 12~24시간 여유를 두세요.",
        "답하더라도 간결하고 중립적인 톤을 유지하세요.",
        "내 평온과 이번 주 루틴을 최우선에 두세요."
      ],
      "zhT": "意图尚不明朗 — 放慢节奏、简短回应，只看长期行动",
      "zhD": "别因一条温和消息立刻回到从前。放慢节奏，对方的真实诚意很快就会水落石出。",
      "zhS": "“谢谢问候——我最近专注过好自己的生活，暂时保持简单距离。”",
      "zhL": [
        "决定是否回复前先间隔 12–24 小时。",
        "若回复也保持简短、中性、不暧昧。",
        "把自己的平静与本周节奏放在首位。"
      ],
      "jaT": "意図が曖昧 — ゆっくり簡潔に対応し継続的な行動だけで判断",
      "jaD": "優しい一通ですぐ元に戻らないこと。ゆっくり構えれば本気度が自然に見えます。",
      "jaS": "「連絡ありがとう。今は自分の日常に集中して穏やかに過ごしているよ。」",
      "jaL": [
        "返信するかどうか12〜24時間置いてから決める。",
        "返す場合も短く中立的なトーンを保つ。",
        "自分の平穏と今週の生活リズムを最優先にする。"
      ],
      "esT": "Intención confusa — Ve despacio, breve y juzga solo por acciones sostenidas",
      "esD": "Nunca corras de vuelta a vieja intimidad tras un mensaje amable. Un ritmo sereno revela la intención real rápido.",
      "esS": "\"Gracias por escribir; estoy manteniendo todo sencillo y tomando espacio ahora.\"",
      "esL": [
        "Espera mínimo 12–24 horas antes de decidir si respondes.",
        "Mantén cualquier respuesta breve, neutra y sin coqueteo.",
        "Cuida primero tu paz y rutina semanal."
      ],
      "ptT": "Intenção pouco clara — Vá devagar, seja breve e julgue só por ações constantes",
      "ptD": "Nunca corra de volta à intimidade antiga após uma mensagem simpática. Ritmo calmo revela intenção real rápido.",
      "ptS": "\"Obrigado pelo contato — estou mantendo as coisas simples e preservando meu espaço agora.\"",
      "ptL": [
        "Espere pelo menos 12–24 horas antes de decidir se responde.",
        "Mantenha qualquer resposta curta, neutra e sem flerte.",
        "Proteja sua paz e rotina semanal em primeiro lugar."
      ],
      "deT": "Unklare Absicht — Langsam, knapp & rein nach Taten urteilen",
      "deD": "Nach einer netten Nachricht nie sofort alte Nähe öffnen – ruhiges Tempo zeigt wahre Absichten.",
      "deS": "„Danke für die Nachricht – ich halte es gerade ruhig und fokussiere mich auf meinen Weg.“",
      "deL": [
        "12–24 Stunden warten vor der Entscheidung zu antworten.",
        "Falls Antwort, dann kurz, neutral und ohne Flirt.",
        "Deinen Frieden und Alltag an erste Stelle setzen."
      ],
      "frT": "Intention floue — Restez lent, bref et jugez uniquement aux actes durables",
      "frD": "Ne rouvrez jamais l’intimité sur un seul beau message : la lenteur révèle les vraies intentions.",
      "frS": "« Merci pour ton message — je reste centré(e) sur mon quotidien en ce moment. »",
      "frL": [
        "Attendez 12 à 24 heures avant de décider de répondre.",
        "Restez bref, neutre et sans ambiguïté si vous répondez.",
        "Protégez votre calme et votre semaine avant tout."
      ]
    },
    "high": {
      "enT": "Clear Self-Protection — Grounded Beyond Old Loops",
      "enD": "You see the full picture calmly without being swept off your feet by sudden nostalgia.",
      "enS": "\"My peace was hard-won, and I protect it with quiet clarity.\"",
      "enL": [
        "Honor whichever boundary keeps your nervous system steady.",
        "Keep investing in healthy, consistent people.",
        "Celebrate how far your self-respect has grown."
      ],
      "koT": "단단한 자기 보호 — 과거 패턴 너머로 성장한 상태",
      "koD": "갑작스러운 그리움에 휩쓸리지 않고 전체 그림을 차분히 바라보고 있습니다.",
      "koS": "\"어렵게 되찾은 나의 평온을 고요하고 단단한 명료함으로 지킨다.\"",
      "koL": [
        "내 신경계가 가장 편안한 경계선을 그대로 선택하세요.",
        "일관되고 건강한 사람들에게 계속 에너지를 쓰세요.",
        "몰라보게 단단해진 내 자존감을 스스로 격려하세요."
      ],
      "zhT": "清晰自我保护 — 已稳稳走出旧循环",
      "zhD": "你能平静看清全貌，不再轻易被突如其来的怀旧带偏。",
      "zhS": "“这份来之不易的平静，我会用清醒温柔地守护好。”",
      "zhL": [
        "坚守让神经系统最踏实的边界选择。",
        "继续把时间留给稳定真诚的新旧挚友。",
        "为成长后更加稳重自爱的自己鼓掌。"
      ],
      "jaT": "確かな自己保護 — 過去のループを超えた落ち着いた視点",
      "jaD": "急な懐かしさに流されず全体を冷静に見渡せています。",
      "jaS": "「苦労して取り戻した平穏を、静かな明晰さで守り抜く。」",
      "jaL": [
        "自分の神経が一番落ち着く境界を選び続ける。",
        "誠実で一貫した人々へ時間を使い続ける。",
        "大きく育った自分の自己尊重を誇りに思う。"
      ],
      "esT": "Autoprotección clara — Centrado más allá de viejos bucles",
      "esD": "Ves la película completa con calma sin dejarte arrastrar por nostalgia súbita.",
      "esS": "\"Mi paz costó mucho ganarla y la cuido con claridad serena.\"",
      "esL": [
        "Honra cualquier límite que mantenga estable tu sistema nervioso.",
        "Sigue invirtiendo en personas sanas y constantes.",
        "Celebra cuánto creció tu autorrespeto."
      ],
      "ptT": "Autoproteção clara — Firme além de velhos ciclos",
      "ptD": "Você enxerga o quadro completo com calma sem se deixar levar por nostalgia súbita.",
      "ptS": "\"Minha paz foi conquistada com esforço, e eu a protejo com clareza calma.\"",
      "ptL": [
        "Respeite qualquer limite que mantenha seu sistema nervoso estável.",
        "Continue investindo em pessoas saudáveis e consistentes.",
        "Celebre o quanto seu autorrespeito cresceu."
      ],
      "deT": "Klare Selbstfürsorge — Über alte Muster hinausgewachsen",
      "deD": "Du siehst das Gesamtbild ruhig, ohne von plötzlicher Nostalgie überrollt zu werden.",
      "deS": "„Mein Frieden war hart erarbeitet – ich schütze ihn mit ruhiger Klarheit.“",
      "deL": [
        "Die Grenze wählen, die dein Nervensystem ruhig hält.",
        "Weiter in verlässliche, gesunde Menschen investieren.",
        "Dein gewachsenes Selbstvertrauen würdigen."
      ],
      "frT": "Protection sereine — Solidement ancré au-delà des vieux schémas",
      "frD": "Vous voyez l’ensemble avec lucidité sans céder à la nostalgie soudaine.",
      "frS": "« Ma paix a été durement gagnée, je la protège avec une lucidité tranquille. »",
      "frL": [
        "Choisissez la limite qui garde votre système nerveux apaisé.",
        "Continuez à investir dans des relations fiables et saines.",
        "Célébrez tout le chemin parcouru en respect de vous-même."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Ex \"Hey Stranger\" Hoovering & Nostalgia Reality Check | DopaBrain",
    "metaDesc": "Just received a sudden \"I miss you\" or \"thinking of you\" text from an unhealthy ex? Separate rosy nostalgia from real behavioral change before replying locally.",
    "kicker": "RELATIONSHIP BOUNDARY PSYCHOLOGY • EX HOOVERING REALITY CHECK",
    "heroTitle": "Ex \"Hey Stranger\" Hoovering & Nostalgia Reality Check",
    "heroLead": "Just received a sudden \"I miss you\" or \"thinking of you\" text from an unhealthy ex? Separate rosy nostalgia from real behavioral change before replying locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK REAL ACCOUNTABILITY VS. NOSTALGIA HOOKS (1 = GENUINE, 5 = HOOVERING)",
    "step1Title": "Did they bring concrete accountability and sustained change—or just lonely midnight nostalgia?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Audit Text & Get Safe Boundary Reply",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Did an ex suddenly pop back up right as you healed?",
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
    "title": "전애인 ‘잘 지내?’ 후버링 현실 점검기 | DopaBrain",
    "metaDesc": "마음이 겨우 정리될 때쯤 오는 전애인의 연락이 진짜 변화인지 감정 낚시(후버링)인지 냉정히 감별합니다.",
    "kicker": "관계 경계 심리 · 전애인 ‘잘 지내?’ 회귀(후버링) & 미화 착시 팩트체크",
    "heroTitle": "전애인 ‘잘 지내?’ 후버링 현실 점검기",
    "heroLead": "마음이 겨우 정리될 때쯤 오는 전애인의 연락이 진짜 변화인지 감정 낚시(후버링)인지 냉정히 감별합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 진정성 있는 변화 vs 후버링 미끼 점검 (1 = 진정성, 5 = 후버링)",
    "step1Title": "구체적인 책임과 변화의 증거가 있나요, 아니면 외로운 밤의 달콤한 미끼 한 줄뿐인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "전애인 연락 팩트체크 & 대응 문장 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "겨우 잊어 갈 때쯤 전애인에게서 ‘잘 지내?’ 연락이 왔나요?",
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
    "title": "前任突然“还好吗”回吸（Hoovering）现实核查 | DopaBrain",
    "metaDesc": "刚走出来就收到前任深夜问候？冷静区分真实改变与空虚试探，回消息前先看清事实。",
    "heroTitle": "前任突然“还好吗”回吸（Hoovering）现实核查",
    "heroLead": "刚走出来就收到前任深夜问候？冷静区分真实改变与空虚试探，回消息前先看清事实。",
    "step1Title": "前任突然“还好吗”回吸（Hoovering）现实核查",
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
    "title": "元恋人の「元気？」引き戻し（フーバリング）現実チェック | DopaBrain",
    "metaDesc": "立ち直りかけた頃に届く連絡が本気の誠実さか寂しさの試し行動かを冷静に見極めます。",
    "heroTitle": "元恋人の「元気？」引き戻し（フーバリング）現実チェック",
    "heroLead": "立ち直りかけた頃に届く連絡が本気の誠実さか寂しさの試し行動かを冷静に見極めます。",
    "step1Title": "元恋人の「元気？」引き戻し（フーバリング）現実チェック",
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
    "title": "Chequeo de Realidad ante el Regreso (Hoovering) de un Ex | DopaBrain",
    "metaDesc": "Separa la nostalgia idealizada de cambios reales antes de responder a ese mensaje repentino.",
    "heroTitle": "Chequeo de Realidad ante el Regreso (Hoovering) de un Ex",
    "heroLead": "Separa la nostalgia idealizada de cambios reales antes de responder a ese mensaje repentino.",
    "step1Title": "Chequeo de Realidad ante el Regreso (Hoovering) de un Ex",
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
    "title": "Checagem de Realidade contra Hoovering de Ex | DopaBrain",
    "metaDesc": "Separe nostalgia idealizada de mudança concreta antes de responder a um \"oi, sumido\".",
    "heroTitle": "Checagem de Realidade contra Hoovering de Ex",
    "heroLead": "Separe nostalgia idealizada de mudança concreta antes de responder a um \"oi, sumido\".",
    "step1Title": "Checagem de Realidade contra Hoovering de Ex",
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
    "title": "Ex-Hoovering- & Nostalgie-Realitätscheck | DopaBrain",
    "metaDesc": "Trenne rosarote Nostalgie von echter Veränderung, bevor du auf „Wie geht’s?“ antwortest.",
    "heroTitle": "Ex-Hoovering- & Nostalgie-Realitätscheck",
    "heroLead": "Trenne rosarote Nostalgie von echter Veränderung, bevor du auf „Wie geht’s?“ antwortest.",
    "step1Title": "Ex-Hoovering- & Nostalgie-Realitätscheck",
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
    "title": "Bilan Réalité Hoovering d’un Ex & Nostalgie | DopaBrain",
    "metaDesc": "Distinguez la nostalgie idéalisée d’un vrai changement concret avant de répondre.",
    "heroTitle": "Bilan Réalité Hoovering d’un Ex & Nostalgie",
    "heroLead": "Distinguez la nostalgie idéalisée d’un vrai changement concret avant de répondre.",
    "step1Title": "Bilan Réalité Hoovering d’un Ex & Nostalgie",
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
    "title": "Проверка реальности «хуверинга» от бывшего | DopaBrain",
    "metaDesc": "Отделите ностальгию от реальных перемен до ответа на внезапное «Привет, как ты?».",
    "heroTitle": "Проверка реальности «хуверинга» от бывшего",
    "heroLead": "Отделите ностальгию от реальных перемен до ответа на внезапное «Привет, как ты?».",
    "step1Title": "Проверка реальности «хуверинга» от бывшего",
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
    "title": "एक्स हूवरिंग व नॉस्टैल्जिया रियलिटी चेक | DopaBrain",
    "metaDesc": "अचानक आए एक्स के मैसेज का जवाब देने से पहले असली बदलाव और भावनात्मक जाल पहचानें।",
    "heroTitle": "एक्स हूवरिंग व नॉस्टैल्जिया रियलिटी चेक",
    "heroLead": "अचानक आए एक्स के मैसेज का जवाब देने से पहले असली बदलाव और भावनात्मक जाल पहचानें।",
    "step1Title": "एक्स हूवरिंग व नॉस्टैल्जिया रियलिटी चेक",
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
    "title": "Cek Realitas Hoovering Mantan & Nostalgia | DopaBrain",
    "metaDesc": "Bedakan nostalgia sesaat dari perubahan nyata sebelum membalas pesan mendadak mantan.",
    "heroTitle": "Cek Realitas Hoovering Mantan & Nostalgia",
    "heroLead": "Bedakan nostalgia sesaat dari perubahan nyata sebelum membalas pesan mendadak mantan.",
    "step1Title": "Cek Realitas Hoovering Mantan & Nostalgia",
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
    "title": "Eski Sevgili Hoovering ve Nostalji Gerçeklik Kontrolü | DopaBrain",
    "metaDesc": "Aniden gelen \"Nasılsın?\" mesajına dönmeden önce gerçek değişimi nostaljiden ayırın.",
    "heroTitle": "Eski Sevgili Hoovering ve Nostalji Gerçeklik Kontrolü",
    "heroLead": "Aniden gelen \"Nasılsın?\" mesajına dönmeden önce gerçek değişimi nostaljiden ayırın.",
    "step1Title": "Eski Sevgili Hoovering ve Nostalji Gerçeklik Kontrolü",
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
      window.gtag('event', "ex_hoovering_check_complete", { tool_slug: "toxic-ex-hoovering-comeback-reality-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/toxic-ex-hoovering-comeback-reality-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "toxic-ex-hoovering-comeback-reality-check", filename: "dopabrain-toxic-ex-hoovering-comeback-reality-check-card.png",
        badge: "RELATIONSHIP BOUNDARY PSYCHOLOGY • EX HOOVERING REALITY CHECK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ec4899", accent2: "#ef4444"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();