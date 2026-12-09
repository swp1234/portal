/* Partner Phone-Check & Jealousy Impulse Pause — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_phone_check_pause_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "certainty_craving",
      "en": "100% Certainty Craving — Thinking \"if I just take one quick look, my anxiety will finally stop\"",
      "ko": "100% 확신 갈망 — \"딱 한 번만 보면 불안이 끝날 거야\"라는 강박적 확신 욕구",
      "zh": "绝对确定感渴求 — 以为“只要偷看一眼，我的焦虑就会彻底消失”",
      "ja": "100%の安心渇望 — 「一瞬だけ見れば不安が消えるはず」という思い込み",
      "es": "Urgencia de certeza al 100% — Pensar \"si echo un vistazo rápido, mi ansiedad por fin parará\"",
      "pt": "Fome de 100% de certeza — Pensar \"se eu der só uma olhada, minha ansiedade enfim vai parar\"",
      "de": "100%-Gewissheitsdrang — Glauben, „ein kurzer Blick beendet meine Angst für immer“",
      "fr": "Quête de certitude absolue — Croire qu’« un seul coup d’œil calmerait tout »"
    },
    {
      "id": "story_catastrophizing",
      "en": "Mind-Reading Spiral — Turning a delayed reply or phone-face-down into a full worst-case story",
      "ko": "독심술 파국화 — 답장 지연이나 폰 뒤집어 놓기 하나로 최악의 시나리오를 완성함",
      "zh": "脑补最坏剧本 — 仅凭回复变慢或手机朝下就迅速推演出整套背叛剧情",
      "ja": "最悪シナリオの脳内補完 — 返信の遅れやスマホの置き方だけで最悪の物語を作る",
      "es": "Espiral de lectura mental — Convertir un mensaje tardío o el móvil boca abajo en el peor guion",
      "pt": "Espiral de leitura mental — Transformar demora ou celular virado para baixo no pior roteiro",
      "de": "Katastrophen-Kopfkino — Aus einer späten Antwort sofort das schlimmste Drehbuch bauen",
      "fr": "Scénario catastrophe — Transformer un message tardif en trahison imaginaire"
    },
    {
      "id": "past_wound_echo",
      "en": "Old Relationship Echo — Current stress activating betrayal wounds from a completely past relationship",
      "ko": "과거 상처 재현 — 예전 연애의 배신 기억이 현재 관계에 그대로 겹쳐 보임",
      "zh": "旧伤投射回响 — 上一段关系的背叛创伤在今天的关系里突然拉响警报",
      "ja": "過去の傷の投影 — 以前の恋愛の裏切り記憶が今の相手に重なって反応している",
      "es": "Eco de herida pasada — El estrés actual activando traiciones de una relación totalmente distinta",
      "pt": "Eco de ferida antiga — Estresse atual reativando traições de outro relacionamento do passado",
      "de": "Echo alter Verletzungen — Frühere Vertrauensbrüche triggern Alarm im heutigen Moment",
      "fr": "Écho d’une ancienne blessure — Des trahisons passées réveillent l’alarme aujourd’hui"
    },
    {
      "id": "reassurance_tolerance",
      "en": "Short-Lived Relief — Remembering that previous checking only calmed you for an hour before anxiety returned",
      "ko": "짧은 안도 내성 — 예전에 확인해도 1시간만 안심되고 곧 더 큰 불안이 돌아왔음",
      "zh": "短暂安抚耐受 — 回想上次偷看其实只换来一小时安心，随后焦虑反扑更强",
      "ja": "一時的な安心の反動 — 以前チェックしても1時間しか安心できず不安が倍増した",
      "es": "Alivio fugaz — Recordar que espiar antes solo te calmó una hora antes de que volviera la duda",
      "pt": "Alívio curto — Lembrar que espiar antes só acalmou por uma hora antes da dúvida voltar",
      "de": "Kurze Erleichterung — Früheres Prüfen beruhigte nur kurz, danach kam die Unruhe stärker zurück",
      "fr": "Soulagement éphémère — Les vérifications passées n’ont apaisé qu’une heure avant pire"
    },
    {
      "id": "trust_regret_cost",
      "en": "Trust-Erosion Cost — Knowing secret snooping hurts both your own integrity and relationship safety",
      "ko": "신뢰 훼손 비용 — 몰래 확인하면 내 자존감과 관계의 안전감이 함께 무너짐을 앎",
      "zh": "信任磨损代价 — 清楚秘密偷看会同时伤害自己的尊严与关系的安全感",
      "ja": "信頼毀損のコスト — 秘密のチェックは自分の尊厳も関係の安心感も傷つけると知っている",
      "es": "Costo en confianza — Saber que husmear a escondidas daña tu integridad y la seguridad del vínculo",
      "pt": "Custo na confiança — Saber que bisbilhotar escondido fere sua integridade e a segurança do casal",
      "de": "Vertrauens-Kosten — Wissen, dass heimliches Schnüffeln Integrität und Sicherheit beschädigt",
      "fr": "Coût sur la confiance — Savoir que fouiller blesse autant votre intégrité que le lien"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Acute Reassurance-Checking Spike — Hands Off the Phone & Name the Need Directly",
      "enD": "Reassurance-checking works like scratching an itch: secret snooping never cures attachment anxiety and erodes trust. Naming vulnerability calmly builds real closeness.",
      "enS": "\"I noticed my own anxiety flaring up tonight and I don’t want to act on it secretly. Could we connect for 10 minutes—I’d love a bit of reassurance and closeness.\"",
      "enL": [
        "Start the 5-minute cool-off lock above and walk into another room.",
        "Separate objective facts from the story your anxious brain filled in.",
        "If you have a genuine concrete concern, bring it up calmly face-to-face instead of snooping."
      ],
      "koT": "강한 의심·확인 충동 — 휴대폰에서 손을 떼고 불안을 솔직하게 말로 표현하세요",
      "koD": "몰래 확인하는 습관은 가려운 곳을 긁는 것과 같아, 일시적 안도 뒤 더 큰 불안과 신뢰 균열을 남깁니다. 내 불안을 비난 없이 솔직히 말할 때 진짜 안전감이 자랍니다.",
      "koS": "\"오늘 밤 내 안의 불안이 살짝 올라오는데 혼자 끙끙 앓거나 오해하고 싶지 않아. 잠깐 10분만 편하게 이야기하면서 마음 좀 나누어도 될까?\"",
      "koL": [
        "위 5분 쿨다운 잠금을 시작하고 다른 방으로 이동해 숨을 고르세요.",
        "실제 객관적 사실과 내 불안이 덧붙인 추측을 종이에 분리해 적어 보세요.",
        "실제 짚고 넘어가야 할 우려가 있다면 몰래보기가 아니라 차분한 대면 대화로 꺼내세요."
      ],
      "zhT": "强烈查机不安高峰 — 双手离开手机，直接坦诚表达你的安全感需求",
      "zhD": "秘密查手机就像挠痒，只能换来片刻缓解却不断放大焦虑并破坏信任。温和坦诚地说出脆弱，才是建立真实安全感的正道。",
      "zhS": "“今晚我感觉自己的不安全感有点冒头，我不想胡思乱想或偷偷猜疑。方便一起聊 10 分钟吗？我想听听你的声音获得一点安心。”",
      "zhL": [
        "启动上方 5 分钟冷静锁并走到另一个房间深呼吸。",
        "把客观事实与大脑脑补的情节分开写下来。",
        "若有真实具体的担忧，用平静坦诚的对话代替偷偷查看。"
      ],
      "jaT": "強い確認衝動ピーク — スマホから手を離し、不安を言葉でまっすぐ伝える",
      "jaD": "秘密のチェックは痒みを掻くのと同じで、一瞬の安心の後に不安と不信を広げます。責めずに弱さを言葉にすることで本当の安心が育ちます。",
      "jaS": "「今夜ちょっと自分の不安が強くなってしまって、勝手に疑いたくないんだ。10分だけ落ち着いて話して安心を共有できるかな？」",
      "jaL": [
        "上の5分ロックを開始し別室へ移動して深呼吸する。",
        "客観的事実と不安が作った推測を分けて書き出す。",
        "本当に確認すべき懸念があるなら覗き見ではなく冷静な対話を選ぶ。"
      ],
      "esT": "Pico agudo de comprobación ansiosa — Manos lejos del teléfono y expresa tu necesidad directo",
      "esD": "Revisar a escondidas funciona como rascarse una picazón: nunca cura la ansiedad de apego y erosiona la confianza. Nombrar tu vulnerabilidad con calma crea cercanía real.",
      "esS": "\"Noté que hoy subió mi propia ansiedad y no quiero actuar desde ahí a escondidas. ¿Podemos conversar 10 minutos? Necesito un poco de cercanía y tranquilidad.\"",
      "esL": [
        "Inicia arriba el bloqueo de 5 minutos y sal a otra habitación.",
        "Separa hechos observables de la historia que completó tu mente ansiosa.",
        "Si tienes una duda concreta real, háblala cara a cara con serenidad en vez de espiar."
      ],
      "ptT": "Pico agudo de checagem ansiosa — Tire as mãos do celular e nomeie a necessidade",
      "ptD": "Checar escondido funciona como coçar uma coceira: nunca cura ansiedade de apego e corrói confiança. Nomear sua vulnerabilidade com calma constrói proximidade real.",
      "ptS": "\"Percebi minha própria ansiedade subindo hoje e não quero agir escondido por causa dela. A gente pode ficar juntos 10 minutinhos? Queria um pouco de colo e conexão.\"",
      "ptL": [
        "Inicie a trava de esfriamento de 5 minutos acima e vá para outro cômodo.",
        "Separe fatos objetivos da história que sua mente ansiosa preencheu.",
        "Se houver preocupação real concreta, converse com calma cara a cara em vez de bisbilhotar."
      ],
      "deT": "Akuter Kontroll-Impuls — Hände weg vom Handy & Bedürfnis offen ansprechen",
      "deD": "Heimliches Prüfen wirkt wie Kratzen bei Juckreiz: Es heilt nie die Angst, zerstört aber Vertrauen. Offenes Benennen eigener Unsicherheit schafft echte Nähe.",
      "deS": "„Meine eigene Unsicherheit meldet sich heute Abend und ich möchte nicht heimlich grübeln. Hast du 10 Minuten zum Reden – etwas Nähe würde mir gut tun.“",
      "deL": [
        "5-Minuten-Cooldown oben starten und kurz den Raum wechseln.",
        "Objektive Fakten klar von eigenen Angst-Geschichten trennen.",
        "Bei echten konkreten Sorgen ruhig und direkt das Gespräch suchen."
      ],
      "frT": "Pic aigu de vérification — Mains loin du téléphone et exprimez votre besoin directement",
      "frD": "Fouiller en secret entretient l’anxiété tout en abîmant la confiance. Exprimer sa vulnérabilité sans accuser construit une vraie sécurité.",
      "frS": "« Mon anxiété remonte un peu ce soir et je ne veux pas agir en cachette. On peut prendre 10 minutes pour se reconnecter ? Un peu de réassurance m’aiderait beaucoup. »",
      "frL": [
        "Lancez le verrou de 5 minutes ci-dessus et changez de pièce.",
        "Distinguez les faits objectifs du scénario imaginé par l’anxiété.",
        "S’il existe un souci concret, parlez-en calmement face à face."
      ]
    },
    "mid": {
      "enT": "Passing Jealousy Ripple — Ground Your Body Before Interpreting Silence",
      "enD": "A brief grounding pause stops a tiny uncertainty from spiraling into an argument.",
      "enS": "\"Uncertainty is uncomfortable, not automatically a danger signal.\"",
      "enL": [
        "Take 6 slow exhales to lower acute cortisol.",
        "Ask yourself what calm evidence of care you already saw this week.",
        "Choose one warm connecting gesture instead of testing."
      ],
      "koT": "가벼운 질투 파동 — 해석하기 전에 먼저 호흡으로 몸을 진정하세요",
      "koD": "짧은 그라운딩 멈춤만으로 작은 불확실성이 큰 다툼으로 번지는 걸 막을 수 있습니다.",
      "koS": "\"불확실함은 조금 불편할 뿐, 곧바로 위험 신호는 아니다.\"",
      "koL": [
        "긴 날숨 6회로 급성 긴장을 낮추세요.",
        "이번 주 이미 받았던 따뜻한 배려의 증거 2가지를 떠올려 보세요.",
        "시험하는 말 대신 따뜻한 연결 제스처 1가지를 선택하세요."
      ],
      "zhT": "轻度嫉妒涟漪 — 先安抚身体，再看待沉默与延迟",
      "zhD": "一次短暂的身体着陆暂停，就能拦住小疑虑滚雪球变成争吵。",
      "zhS": "“不确定感只是有点不舒服，并不自动等于危险信号。”",
      "zhL": [
        "做 6 次缓慢呼气降低皮质醇。",
        "回想本周已经感受到的 2 个真实关爱证据。",
        "用一次温暖互动代替试探。"
      ],
      "jaT": "軽い嫉妬のさざ波 — 解釈する前にまず呼吸で身体を落ち着ける",
      "jaD": "短いグラウンディング休憩で、小さな違和感が大きな喧嘩へ膨らむのを防げます。",
      "jaS": "「不確かさは少し心地悪いだけで、危険の証拠ではない。」",
      "jaL": [
        "ゆっくり6回息を吐いて緊張を下げる。",
        "今週すでに受け取った優しさの証拠を2つ思い出す。",
        "試す言動の代わりに温かい一言を選ぶ。"
      ],
      "esT": "Onda leve de celos — Ancla el cuerpo antes de interpretar el silencio",
      "esD": "Una pausa breve evita que una duda pequeña escale en discusión.",
      "esS": "\"La incertidumbre incomoda, pero no equivale automáticamente a peligro.\"",
      "esL": [
        "Haz 6 exhalaciones lentas para bajar el cortisol agudo.",
        "Pregúntate qué pruebas tranquilas de cuidado ya viste esta semana.",
        "Elige un gesto cálido de conexión en vez de poner a prueba."
      ],
      "ptT": "Ondinha de ciúme — Aterre o corpo antes de interpretar silêncio",
      "ptD": "Uma pausa rápida impede que uma pequena incerteza vire discussão.",
      "ptS": "\"Incerteza é desconfortável, não automaticamente um sinal de perigo.\"",
      "ptL": [
        "Faça 6 expirações lentas para baixar o cortisol agudo.",
        "Lembre que evidências calmas de cuidado você já viu nesta semana.",
        "Escolha um gesto carinhoso de conexão em vez de testar."
      ],
      "deT": "Leichte Eifersuchtswelle — Erst Körper beruhigen, dann deuten",
      "deD": "Eine kurze Grounding-Pause verhindert, dass kleine Unsicherheit eskaliert.",
      "deS": "„Unsicherheit ist unangenehm, aber nicht automatisch eine Gefahr.“",
      "deL": [
        "6 langsame Ausatmungen zum Cortisol-Abbau.",
        "Zwei konkrete Zeichen von Fürsorge aus dieser Woche erinnern.",
        "Eine warme Geste statt eines Tests wählen."
      ],
      "frT": "Onde de jalousie modérée — Apaisez le corps avant d’interpréter",
      "frD": "Une brève pause d’ancrage empêche un petit doute de dégénérer.",
      "frS": "« L’incertitude est inconfortable, pas automatiquement un danger. »",
      "frL": [
        "Faites 6 expirations lentes pour abaisser la tension.",
        "Rappelez-vous 2 preuves concrètes d’attention cette semaine.",
        "Choisissez un geste chaleureux plutôt qu’un test."
      ]
    },
    "high": {
      "enT": "Secure Trust Anchor — Respecting Both Privacy & Openness",
      "enD": "You handle relationship vulnerability with honesty rather than covert checking.",
      "enS": "\"Real trust grows in open conversation, never in secret surveillance.\"",
      "enL": [
        "Keep weekly low-pressure check-ins alive.",
        "Honor both privacy and transparent kindness.",
        "Notice how secure your body feels when choosing trust."
      ],
      "koT": "단단한 신뢰 앵커 — 프라이버시와 솔직한 소통의 균형",
      "koD": "관계의 불안을 비밀 확인이 아니라 솔직하고 존중 어린 대화로 다루고 있습니다.",
      "koS": "\"진짜 신뢰는 몰래 감시하는 곳이 아니라 열린 대화 속에서 자란다.\"",
      "koL": [
        "부담 없는 주간 마음 체크인 대화를 이어가세요.",
        "서로의 프라이버시와 다정한 투명함을 지켜 주세요.",
        "신뢰를 선택할 때 몸이 느끼는 편안함을 기억하세요."
      ],
      "zhT": "稳固信任锚点 — 兼顾尊重隐私与坦诚交流",
      "zhD": "你用坦诚和尊重而非暗中试探来呵护关系中的安全感。",
      "zhS": "“真正的信任长在坦诚对话里，从不长在暗中监视里。”",
      "zhL": [
        "保持每周一次轻松无压力的彼此核对。",
        "共同守护隐私边界与温柔透明。",
        "体会选择信任时内心的踏实与舒展。"
      ],
      "jaT": "安定した信頼アンカー — プライバシーとオープンさの調和",
      "jaD": "関係の不安を隠れた確認ではなく、誠実で敬意ある対話で扱えています。",
      "jaS": "「本当の信頼は監視ではなく、開かれた対話の中で育つ。」",
      "jaL": [
        "週1回の気軽な気持ちシェアを続ける。",
        "プライバシーと誠実な思いやりを両立する。",
        "信頼を選んだ時の心の軽さを味わう。"
      ],
      "esT": "Ancla de confianza segura — Respetando privacidad y apertura",
      "esD": "Manejas la vulnerabilidad relacional con franqueza y no con vigilancia encubierta.",
      "esS": "\"La confianza real crece hablando abierto, nunca vigilando en secreto.\"",
      "esL": [
        "Mantén vivas charlas semanales tranquilas sin presión.",
        "Honra tanto la privacidad como la amabilidad transparente.",
        "Nota lo seguro que se siente tu cuerpo al elegir confianza."
      ],
      "ptT": "Âncora de confiança segura — Respeitando privacidade e abertura",
      "ptD": "Você lida com vulnerabilidade no relacionamento com franqueza, não com vigilância oculta.",
      "ptS": "\"Confiança real cresce na conversa aberta, nunca na vigilância secreta.\"",
      "ptL": [
        "Mantenha conversas semanais leves em dia.",
        "Honre tanto privacidade quanto transparência gentil.",
        "Perceba a segurança no corpo ao escolher confiar."
      ],
      "deT": "Sicherer Vertrauensanker — Balance aus Privatsphäre & Offenheit",
      "deD": "Du gehst mit Unsicherheit ehrlich statt heimlich um.",
      "deS": "„Echtes Vertrauen wächst im offenen Gespräch, nie durch Kontrolle.“",
      "deL": [
        "Entspannte wöchentliche Check-ins pflegen.",
        "Privatsphäre und liebevolle Offenheit wahren.",
        "Die innere Ruhe bewussten Vertrauens genießen."
      ],
      "frT": "Ancrage de confiance solide — Équilibre entre intimité et ouverture",
      "frD": "Vous gérez la vulnérabilité par la sincérité plutôt que la surveillance.",
      "frS": "« La vraie confiance grandit dans le dialogue, jamais dans la surveillance. »",
      "frL": [
        "Entretenez un point hebdomadaire détendu.",
        "Honorez à la fois intimité et bienveillance transparente.",
        "Appréciez la sérénité d’une confiance choisie."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Partner Phone-Check & Jealousy Impulse Pause | DopaBrain",
    "metaDesc": "Feeling a sudden spike to snoop on your partner’s phone, messages, or location? Cool acute attachment alarm and choose honest direct communication over secret checking locally.",
    "kicker": "ATTACHMENT PSYCHOLOGY • JEALOUSY & PHONE-CHECK IMPULSE PAUSE",
    "heroTitle": "Partner Phone-Check & Jealousy Impulse Pause",
    "heroLead": "Feeling a sudden spike to snoop on your partner’s phone, messages, or location? Cool acute attachment alarm and choose honest direct communication over secret checking locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK ATTACHMENT ALARM VS. OBJECTIVE FACTS (1 = CALM, 5 = ALARMED)",
    "step1Title": "How strongly is anxious certainty-seeking pushing you to snoop right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Pause Snooping & Get Honest Script",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Why does reassurance-checking make relationship anxiety louder?",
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
    "title": "연인 폰 몰래보기·의심 충동 브레이커 | DopaBrain",
    "metaDesc": "불안감 때문에 연인의 휴대폰·메시지를 확인하려는 충동을 5분 멈추고, 신뢰를 지키는 솔직한 표현 문장으로 전환합니다.",
    "kicker": "애착 심리 · 연인 폰 몰래보기·의심 충동 5분 브레이커 & 솔직 대화 스크립트",
    "heroTitle": "연인 폰 몰래보기·의심 충동 브레이커",
    "heroLead": "불안감 때문에 연인의 휴대폰·메시지를 확인하려는 충동을 5분 멈추고, 신뢰를 지키는 솔직한 표현 문장으로 전환합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 불안 경보 vs 객관적 사실 점검 (1 = 안정, 5 = 경보)",
    "step1Title": "지금 당장 확인해서 안심하고 싶은 불안 경보가 얼마나 강하게 울리고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "몰래보기 멈춤 & 건강한 대화문 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "연인 폰 확인·의심 충동이 오히려 불안을 키우나요?",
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
    "title": "查伴侣手机冲动与嫉妒暂停器 | DopaBrain",
    "metaDesc": "在不安驱使下想偷看伴侣手机或定位前冷静 5 分钟，区分依恋警报与事实并生成坦诚沟通话术。",
    "heroTitle": "查伴侣手机冲动与嫉妒暂停器",
    "heroLead": "在不安驱使下想偷看伴侣手机或定位前冷静 5 分钟，区分依恋警报与事实并生成坦诚沟通话术。",
    "step1Title": "查伴侣手机冲动与嫉妒暂停器",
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
    "title": "恋人のスマホチェック・嫉妬衝動ポーズ | DopaBrain",
    "metaDesc": "不安からパートナーの携帯を覗きたくなる衝動を5分止め、信頼を守る素直な伝え方へ切り替えます。",
    "heroTitle": "恋人のスマホチェック・嫉妬衝動ポーズ",
    "heroLead": "不安からパートナーの携帯を覗きたくなる衝動を5分止め、信頼を守る素直な伝え方へ切り替えます。",
    "step1Title": "恋人のスマホチェック・嫉妬衝動ポーズ",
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
    "title": "Pausa de Impulso de Revisar el Teléfono de tu Pareja | DopaBrain",
    "metaDesc": "Calma la alarma ansiosa antes de espiar y elige una conversación honesta y respetuosa.",
    "heroTitle": "Pausa de Impulso de Revisar el Teléfono de tu Pareja",
    "heroLead": "Calma la alarma ansiosa antes de espiar y elige una conversación honesta y respetuosa.",
    "step1Title": "Pausa de Impulso de Revisar el Teléfono de tu Pareja",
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
    "title": "Pausa de Impulso para Não Mexer no Celular do Parceiro | DopaBrain",
    "metaDesc": "Acalme o alarme de ciúme antes de espionar e escolha diálogo honesto.",
    "heroTitle": "Pausa de Impulso para Não Mexer no Celular do Parceiro",
    "heroLead": "Acalme o alarme de ciúme antes de espionar e escolha diálogo honesto.",
    "step1Title": "Pausa de Impulso para Não Mexer no Celular do Parceiro",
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
    "title": "Partner-Handy-Check- & Eifersuchts-Pause | DopaBrain",
    "metaDesc": "Beruhige den Bindungsalarm vor dem Schnüffeln und wähle offene, ruhige Kommunikation.",
    "heroTitle": "Partner-Handy-Check- & Eifersuchts-Pause",
    "heroLead": "Beruhige den Bindungsalarm vor dem Schnüffeln und wähle offene, ruhige Kommunikation.",
    "step1Title": "Partner-Handy-Check- & Eifersuchts-Pause",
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
    "title": "Pause Impulsion Fouille de Téléphone & Jalousie | DopaBrain",
    "metaDesc": "Calmez l’alarme anxieuse avant de fouiller et préférez une parole directe et sereine.",
    "heroTitle": "Pause Impulsion Fouille de Téléphone & Jalousie",
    "heroLead": "Calmez l’alarme anxieuse avant de fouiller et préférez une parole directe et sereine.",
    "step1Title": "Pause Impulsion Fouille de Téléphone & Jalousie",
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
    "title": "Пауза порыва проверить телефон партнёра | DopaBrain",
    "metaDesc": "Успокойте тревогу ревности до скрытой проверки и выберите честный разговор.",
    "heroTitle": "Пауза порыва проверить телефон партнёра",
    "heroLead": "Успокойте тревогу ревности до скрытой проверки и выберите честный разговор.",
    "step1Title": "Пауза порыва проверить телефон партнёра",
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
    "title": "पार्टनर फ़ोन-चेक व जलन इम्पल्स पॉज़ | DopaBrain",
    "metaDesc": "चुपके से फ़ोन देखने से पहले चिंता शांत करें और ईमानदार संवाद चुनें।",
    "heroTitle": "पार्टनर फ़ोन-चेक व जलन इम्पल्स पॉज़",
    "heroLead": "चुपके से फ़ोन देखने से पहले चिंता शांत करें और ईमानदार संवाद चुनें।",
    "step1Title": "पार्टनर फ़ोन-चेक व जलन इम्पल्स पॉज़",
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
    "title": "Jeda Impuls Cek HP Pasangan & Cemburu | DopaBrain",
    "metaDesc": "Tenangkan alarm kecemasan sebelum mengintip dan pilih komunikasi jujur.",
    "heroTitle": "Jeda Impuls Cek HP Pasangan & Cemburu",
    "heroLead": "Tenangkan alarm kecemasan sebelum mengintip dan pilih komunikasi jujur.",
    "step1Title": "Jeda Impuls Cek HP Pasangan & Cemburu",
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
    "title": "Partner Telefonu Bakma ve Kıskançlık Molası | DopaBrain",
    "metaDesc": "Gizlice bakmadan önce kaygı alarmını yatıştırın ve açık iletişimi seçin.",
    "heroTitle": "Partner Telefonu Bakma ve Kıskançlık Molası",
    "heroLead": "Gizlice bakmadan önce kaygı alarmını yatıştırın ve açık iletişimi seçin.",
    "step1Title": "Partner Telefonu Bakma ve Kıskançlık Molası",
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
      window.gtag('event', "partner_phone_pause_complete", { tool_slug: "jealousy-partner-phone-check-pause", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/jealousy-partner-phone-check-pause.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "jealousy-partner-phone-check-pause", filename: "dopabrain-jealousy-partner-phone-check-pause-card.png",
        badge: "ATTACHMENT PSYCHOLOGY • JEALOUSY & PHONE-CHECK IMPULSE PAUSE", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f43f5e", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();