/* People-Pleasing & Fawn Response Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
    "en": {
      "title": "People-Pleasing & Fawn Response Decoder (24h Pause) | DopaBrain",
      "metaDesc": "Free 12-language People-Pleasing & Fawn Response Decoder. Rate 5 fawn-reflex habits locally and build a calm 24-hour \"Pause Before Yes\" script to stop silent resentment.",
      "keywords": "people pleasing decoder, fawn response test, how to stop people pleasing, pause before saying yes script, over apologizing habit, dopabrain",
      "kicker": "FAWN RESPONSE & 24-HOUR PAUSE",
      "heroTitle": "People-Pleasing & Fawn Response Decoder",
      "heroLead": "Saying \"sure, no problem!\" on autopilot while secretly feeling exhausted or resentful? Rate 5 fawn-response habits privately to install a calm 24-hour \"Pause Before Yes\" rule.",
      "chip1": "5 Fawn Reflexes",
      "chip2": "24h Pause Rule",
      "chip3": "100% Private (Local)",
      "step1Badge": "STEP 1 • CHECK YOUR FAWN REFLEXES (1 = RARE, 5 = AUTOMATIC)",
      "step1Title": "How automatically do these people-pleasing patterns take over?",
      "step1Sub": "Honest ratings stay strictly on your device—nothing is uploaded.",
      "inputLabel": "Optional: 1 upcoming request where I will pause before answering (100% local):",
      "inputPlaceholder": "Example: Saying \"Let me check my week and reply tomorrow\" before taking on an extra favor",
      "ctaBtn": "Decode Fawn Pattern & Build Script",
      "resultBadge": "STEP 2 • YOUR 24-HOUR PAUSE-BEFORE-YES PLAN",
      "noteTitle": "My Protected Pause-Before-Yes Commitment",
      "meterLabel": "Self-Alignment vs. Autopilot Yes",
      "scriptTitle": "Guilt-Free \"Pause Before Yes\" Script",
      "stepsTitle": "3 Small Reps to Rewire the Fawn Reflex",
      "stickyTitle": "Need exact refusal wording for work, family, or dating?",
      "stickySub": "Generate calm boundary scripts across 4 real-life contexts",
      "stickyBtn": "Boundary Builder →",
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
      "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
      "privacy": "Privacy Policy",
      "terms": "Terms",
      "copied": "Plan script copied!",
      "shared": "Tool link copied!",
      "savedCard": "1080×1920 PNG Summary Card saved!"
    },
    "ko": {
      "title": "눈치보기·과잉순응(Fawn) 디코더 & 24시간 보류 플랜 | DopaBrain",
      "metaDesc": "거절하면 미움받을까 봐 자동 반사로 \"괜찮아요!\"라고 답하고 속으로 지치나요? 5가지 과잉순응(Fawn) 습관을 비공개로 점검하고 24시간 보류 대화문을 받아보세요.",
      "kicker": "과잉순응(FAWN) 해독 · 24시간 보류 규칙",
      "heroTitle": "눈치보기·과잉순응(Fawn) 디코더",
      "heroLead": "상대 기분이 상할까 봐 자동 반사로 승낙한 뒤 뒤늦게 서운함과 피로가 몰려오나요? 5가지 눈치보기 반사 신경을 로컬에서 점검해 부드러운 24시간 보류 습관을 세팅하세요.",
      "chip1": "5가지 순응 반사",
      "chip2": "24시간 보류 규칙",
      "chip3": "100% 로컬 비공개",
      "step1Badge": "1단계 • 과잉순응 패턴 점검 (1 = 드묾, 5 = 자동 반사)",
      "step1Title": "아래 눈치보기·과잉배려 신호가 얼마나 자동으로 작동하나요?",
      "step1Sub": "모든 응답은 내 브라우저 안에서만 계산되며 외부로 전송되지 않습니다.",
      "inputLabel": "선택: 즉답하지 않고 하루 보류해 볼 부탁 1가지 (100% 로컬):",
      "ctaBtn": "과잉순응 패턴 해독 & 보류 문장 생성",
      "resultBadge": "2단계 • 나의 24시간 보류 플랜",
      "noteTitle": "즉답을 멈추고 보류할 나의 경계 약속",
      "meterLabel": "자기 일치도 (자동 승낙 대비)",
      "scriptTitle": "죄책감 없이 시간을 버는 24시간 보류 문장",
      "stepsTitle": "과잉순응 반사를 천천히 바꾸는 3가지 연습",
      "stickyTitle": "직장·가족·연인별 거절 문장이 바로 필요하신가요?",
      "stickySub": "4가지 상황별 정중한 경계선 스크립트를 생성해 보세요",
      "stickyBtn": "경계선 빌더 →",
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
      "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
      "privacy": "개인정보처리방침",
      "terms": "이용약관",
      "copied": "맞춤 문장을 복사했습니다!",
      "shared": "도구 링크를 복사했습니다!",
      "savedCard": "1080×1920 요약 카드를 저장했습니다!"
    },
    "zh": {
      "title": "讨好型与迎合反应解码器 | DopaBrain",
      "heroTitle": "讨好型与迎合反应解码器",
      "ctaBtn": "解码模式并生成话术",
      "back": "← Wellness Lab"
    },
    "ja": {
      "title": "いい人癖・迎合(Fawn)デコーダー | DopaBrain",
      "heroTitle": "いい人癖・迎合デコーダー",
      "ctaBtn": "パターンを解読する",
      "back": "← Wellness Lab"
    },
    "es": {
      "title": "Decodificador de complacencia y respuesta Fawn (Pausa 24h) | DopaBrain",
      "metaDesc": "Decodificador gratuito en 12 idiomas de complacencia extrema y respuesta fawn. Evalúa 5 reflejos de \"sí\" automático de forma local y crea un guion sereno de pausa de 24 horas.",
      "keywords": "test complacencia, respuesta fawn, dejar de complacer, pausa antes de decir si, exceso de disculpas, dopabrain",
      "kicker": "RESPUESTA FAWN Y PAUSA DE 24 HORAS",
      "heroTitle": "Decodificador de complacencia y respuesta Fawn",
      "heroLead": "¿Dices \"¡claro, sin problema!\" en piloto automático mientras por dentro sientes agotamiento o resentimiento? Evalúa 5 hábitos en privado para instalar una regla serena de pausa de 24 horas.",
      "chip1": "5 reflejos Fawn",
      "chip2": "Regla pausa 24h",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASO 1 • EVALÚA TUS REFLEJOS FAWN (1 = RARO, 5 = AUTOMÁTICO)",
      "step1Title": "¿Qué tan automático toman el control estos patrones de complacencia?",
      "step1Sub": "Tus respuestas permanecen 100% en tu dispositivo; nada se sube a servidores.",
      "inputLabel": "Opcional: 1 pedido próximo donde pausaré antes de responder (100% local):",
      "inputPlaceholder": "Ej.: Decir \"Déjame revisar mi semana y te respondo mañana\" antes de aceptar otro favor",
      "ctaBtn": "Decodificar patrón Fawn y crear guion",
      "resultBadge": "PASO 2 • TU PLAN DE PAUSA DE 24 HORAS ANTES DE DECIR SÍ",
      "noteTitle": "Mi compromiso protegido de pausa antes del sí",
      "meterLabel": "Alineación propia vs. Sí automático",
      "scriptTitle": "Guion sin culpa para \"Pausar antes de decir sí\"",
      "stepsTitle": "3 pequeños ensayos para reentrenar el reflejo Fawn",
      "stickyTitle": "¿Necesitas frases exactas para decir no en trabajo, familia o pareja?",
      "stickySub": "Genera guiones serenos de límites en 4 contextos reales",
      "stickyBtn": "Constructor de límites →",
      "skip": "Ir a la herramienta",
      "back": "← Laboratorio de Bienestar Mental",
      "langLabel": "Idioma:",
      "resetBtn": "Reiniciar",
      "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
      "copyBtn": "Copiar guion",
      "shareBtn": "Compartir herramienta",
      "faqTitle": "Preguntas frecuentes",
      "refTitle": "Marcos psicológicos y referencias",
      "discTitle": "Aviso editorial de autorreflexión:",
      "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
      "privacy": "Política de privacidad",
      "terms": "Términos",
      "copied": "¡Guion del plan copiado!",
      "shared": "¡Enlace copiado!",
      "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
    },
    "pt": {
      "title": "Decodificador de agradar demais e resposta Fawn (Pausa 24h) | DopaBrain",
      "metaDesc": "Decodificador gratuito em 12 idiomas para excesso de complacência e resposta fawn. Avalie 5 reflexos localmente e monte um roteiro calmo de pausa de 24 horas antes de dizer sim.",
      "keywords": "agradar demais, resposta fawn, aprender a dizer não, pausa antes do sim, excesso de desculpas, dopabrain",
      "kicker": "RESPOSTA FAWN E PAUSA DE 24 HORAS",
      "heroTitle": "Decodificador de complacência e resposta Fawn",
      "heroLead": "Dizendo \"claro, sem problemas!\" no piloto automático enquanto por dentro sente exaustão ou ressentimento? Avalie 5 hábitos no navegador para instalar uma pausa calma de 24 horas.",
      "chip1": "5 reflexos Fawn",
      "chip2": "Regra pausa 24h",
      "chip3": "100% privado (Local)",
      "step1Badge": "PASSO 1 • AVALIE SEUS REFLEXOS FAWN (1 = RARO, 5 = AUTOMÁTICO)",
      "step1Title": "Com que rapidez esses padrões de agradar demais assumem o controle?",
      "step1Sub": "Suas notas ficam estritamente no dispositivo — nada é enviado.",
      "inputLabel": "Opcional: 1 pedido próximo em que vou pausar antes de responder (100% local):",
      "inputPlaceholder": "Ex.: Dizer \"Vou olhar minha semana e te respondo amanhã\" antes de aceitar mais um favor",
      "ctaBtn": "Decodificar padrão Fawn e criar roteiro",
      "resultBadge": "PASSO 2 • SEU PLANO DE PAUSA DE 24 HORAS ANTES DO SIM",
      "noteTitle": "Meu compromisso protegido de pausa antes do sim",
      "meterLabel": "Alinhamento próprio vs. Sim no automático",
      "scriptTitle": "Roteiro sem culpa para \"Pausar antes de dizer sim\"",
      "stepsTitle": "3 treinos práticos para reprogramar o reflexo Fawn",
      "stickyTitle": "Precisa de falas prontas de recusa no trabalho, família ou namoro?",
      "stickySub": "Gere roteiros calmos de limites em 4 contextos reais",
      "stickyBtn": "Construtor de limites →",
      "skip": "Ir para a ferramenta",
      "back": "← Laboratório de Bem-Estar Mental",
      "langLabel": "Idioma:",
      "resetBtn": "Reiniciar",
      "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
      "copyBtn": "Copiar roteiro",
      "shareBtn": "Compartilhar ferramenta",
      "faqTitle": "Perguntas frequentes",
      "refTitle": "Referências e modelos psicológicos",
      "discTitle": "Aviso editorial de autorreflexão:",
      "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico nem tratamento médico.",
      "privacy": "Privacidade",
      "terms": "Termos",
      "copied": "Roteiro do plano copiado!",
      "shared": "Link copiado!",
      "savedCard": "Cartão PNG 1080×1920 salvo!"
    },
    "de": {
      "title": "People-Pleasing- & Fawn-Decoder | DopaBrain",
      "heroTitle": "People-Pleasing-Decoder",
      "ctaBtn": "24h-Pause-Skript erstellen",
      "back": "← Wellness Lab"
    },
    "fr": {
      "title": "Décodeur People-Pleasing & Fawn | DopaBrain",
      "heroTitle": "Décodeur People-Pleasing",
      "ctaBtn": "Créer mon script de pause",
      "back": "← Wellness Lab"
    },
    "ru": {
      "title": "Декодер угодливости (Fawn) | DopaBrain",
      "heroTitle": "Декодер угодливости",
      "ctaBtn": "Создать скрипт паузы",
      "back": "← Wellness Lab"
    },
    "hi": {
      "title": "पीपल-प्लीज़िंग व फॉन डिकोडर | DopaBrain",
      "heroTitle": "पीपल-प्लीज़िंग डिकोडर",
      "ctaBtn": "24-घंटे पॉज़ स्क्रिप्ट बनाएं",
      "back": "← Wellness Lab"
    },
    "id": {
      "title": "Dekoder People-Pleasing & Fawn | DopaBrain",
      "heroTitle": "Dekoder People-Pleasing",
      "ctaBtn": "Buat Skrip Jeda 24 Jam",
      "back": "← Wellness Lab"
    },
    "tr": {
      "title": "İnsanları Memnun Etme (Fawn) Çözücü | DopaBrain",
      "heroTitle": "Fawn Tepkisi Çözücü",
      "ctaBtn": "24 Saatlik Mola Metni",
      "back": "← Wellness Lab"
    }
  };
  var AXES = [
    {
      "id": "auto_yes",
      "en": "Autopilot \"Yes\" Reflex — Agreeing to favors before checking your real energy or calendar",
      "ko": "자동 승낙 반사 — 내 일정과 체력을 확인하기도 전에 일단 \"네!\"부터 나옴",
      "zh": "自动答应反射 — 还没看日程和精力余额就脱口而出“好的没问题”",
      "ja": "自動イエス反射 — 自分の予定や余力を確認する前に反射で引き受ける",
      "es": "Reflejo de \"sí\" automático — Aceptar favores antes de revisar tu energía o agenda real",
      "pt": "Reflexo de \"sim\" automático — Aceitar favores antes de checar sua energia ou agenda real",
      "de": "Autopilot-„Ja“-Reflex — Zusagen, bevor du Kalender oder Energie geprüft hast",
      "fr": "Réflexe du « oui » automatique — Accepter avant même de vérifier votre énergie"
    },
    {
      "id": "mood_radar",
      "en": "Room Mood Scanning — Constantly tracking subtle sighs or tone shifts to keep everyone happy",
      "ko": "실시간 기분 레이더 — 상대의 작은 한숨이나 말투 변화에 촉각을 곤두세움",
      "zh": "全场情绪扫描 — 时刻紧盯别人微弱叹气或语气变化，生怕谁不开心",
      "ja": "場の空気レーダー — 周囲のため息や声色に過敏に反応し全員の機嫌を取る",
      "es": "Radar del ánimo ajeno — Vigilar suspiros o cambios de tono para mantener contentos a todos",
      "pt": "Radar de humor da sala — Monitorar suspiros ou tons sutis para manter todo mundo satisfeito",
      "de": "Raum-Stimmungs-Radar — Jedes Seufzen verfolgen, um alle bei Laune zu halten",
      "fr": "Radar d’ambiance — Guetter chaque soupir pour garder tout le monde content"
    },
    {
      "id": "over_apology",
      "en": "Over-Apologizing — Saying \"sorry\" for taking up space, asking questions, or having needs",
      "ko": "과잉 사과 습관 — 잘못한 일이 없는데도 부탁하거나 의견을 낼 때 \"죄송해요\"가 먼저 나옴",
      "zh": "过度道歉习惯 — 连正常提需求、提问或占据空间都要先说“不好意思”",
      "ja": "過剰な謝罪癖 — 質問や当然の要望を伝えるだけで「すみません」を繰り返す",
      "es": "Exceso de disculpas — Pedir \"perdón\" por ocupar espacio, hacer preguntas o tener necesidades",
      "pt": "Pedido de desculpas excessivo — Dizer \"desculpa\" por ocupar espaço, perguntar ou ter necessidades",
      "de": "Über-Entschuldigen — „Sorry“ sagen für Fragen, Raum oder normale Bedürfnisse",
      "fr": "Excuses excessives — Dire « désolé » pour poser une question ou avoir un besoin"
    },
    {
      "id": "conflict_dread",
      "en": "Disappointment Dread — Feeling physical panic if someone seems mildly inconvenienced by you",
      "ko": "실망 공포 — 누군가 나 때문에 조금이라도 불편해 보이면 가슴이 철렁 내려앉음",
      "zh": "害怕让人失望 — 别人只要露出一丝不便，你身体就瞬间恐慌紧绷",
      "ja": "落胆への恐怖 — 相手に少し不便をかけるだけで強い身体緊張が出る",
      "es": "Temor a decepcionar — Sentir pánico físico si alguien parece levemente contrariado contigo",
      "pt": "Medo de decepcionar — Sentir pânico físico se alguém parecer levemente contrariado com você",
      "de": "Enttäuschungs-Panik — Körperlicher Stress, sobald jemand leicht genervt wirkt",
      "fr": "Peur de décevoir — Panique physique dès que quelqu’un semble légèrement gêné"
    },
    {
      "id": "quiet_resent",
      "en": "Silent Resentment — Feeling unseen or drained after over-giving without ever voicing your limit",
      "ko": "조용한 서운함 — 말없이 다 맞춰주다 혼자 지치고 억울함이 쌓임",
      "zh": "无声积怨 — 从未表达底线却不断透支付出，事后委屈觉得没人看见你",
      "ja": "静かな不満の蓄積 — 限界を言えず尽くし続け、後で報われない気持ちになる",
      "es": "Resentimiento silencioso — Sentirte drenado o invisible tras dar de más sin expresar tu límite",
      "pt": "Ressentimento silencioso — Sentir-se esgotado ou invisível após ceder demais sem mostrar limites",
      "de": "Stiller Groll — Übergeben ohne Grenze und sich danach ausgelaugt und unsichtbar fühlen",
      "fr": "Ressentiment silencieux — Trop donner sans limite puis se sentir vidé et incompris"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Fawn Autopilot — Install the 24-Hour Pause Rule Today",
      "enD": "Your nervous system learned that keeping others pleased equals safety. You do not need to leap straight to harsh \"no\"s—simply stop saying \"yes\" on the spot for 24 hours.",
      "enS": "\"Thanks for asking me! I have a new habit of checking my bandwidth before committing—let me get back to you tomorrow afternoon.\"",
      "enL": [
        "Replace 1 \"Sorry to bother you\" with \"Thanks for your patience\" today.",
        "Delay every non-urgent favor reply by at least 2 hours before deciding.",
        "Let someone feel mild disappointment for 5 minutes without rushing to rescue them."
      ],
      "koT": "강한 과잉순응 자동모드 — 오늘부터 24시간 보류 규칙을 켜세요",
      "koD": "신경계가 \"상대를 기쁘게 해야 안전하다\"고 학습한 상태입니다. 단번에 단호하게 거절하려 애쓰지 말고, 먼저 \"즉답하지 않고 24시간 보류하기\" 하나만 시작하세요.",
      "koS": "\"물어봐 줘서 고마워요! 요즘 일정과 컨디션을 먼저 확인하고 답하는 습관을 들이고 있어서, 내일 오후에 확인 후 답장드릴게요.\"",
      "koL": [
        "오늘 \"죄송한데요\" 1번을 \"기다려 주셔서 감사합니다\"로 바꿔 말해 보세요.",
        "급하지 않은 부탁은 최소 2시간 뒤에 내 컨디션을 확인하고 답장하세요.",
        "상대가 잠깐 아쉬워하더라도 바로 해결해 주려 뛰어들지 말고 5분만 견뎌 보세요."
      ],
      "zhT": "高频讨好自动驾驶 — 今天起立刻启用“24 小时缓冲原则”",
      "zhD": "你的神经系统曾学到“让别人高兴＝安全”。不必一步跳到生硬拒绝——先做到 24 小时内绝不当场秒答应。",
      "zhS": "“谢谢你想到我！我现在养成了一个新习惯，答应前先核对一下精力日程——明天下午再给你答复好吗？”",
      "zhL": [
        "今天把 1 句“不好意思打扰了”换成“谢谢你的耐心”。",
        "对所有非紧急请求至少延迟 2 小时再回复决定。",
        "允许别人在 5 分钟里有一点点小失望，克制立刻冲上去补救的冲动。"
      ],
      "jaT": "強い迎合（フォーン）自動運転 — 今日から「24時間保留ルール」を導入",
      "jaD": "神経系が「相手を喜ばせる＝安全」と学習しています。急に強く断らなくて大丈夫——まず即答でイエスと言わないことから始めましょう。",
      "jaS": "「声をかけてくれてありがとう！最近は予定と余力を確認してからお返事するようにしているので、明日の午後までにお返事するね。」",
      "jaL": [
        "今日「ごめんね／すみません」を1回「待ってくれてありがとう」に言い換える。",
        "急ぎ以外の頼みごとは最低2時間置いてから返事する。",
        "相手の軽い落胆を5分間そのまま見守り、即座に埋め合わせしない練習をする。"
      ],
      "esT": "Piloto automático Fawn alto — Instala hoy la regla de pausa de 24 horas",
      "esD": "Tu sistema nervioso aprendió que complacer equivale a seguridad. No hace falta saltar a rechazos bruscos; basta con dejar de decir \"sí\" en el acto durante 24 horas.",
      "esS": "\"¡Gracias por contar conmigo! Ahora tengo el hábito de revisar mi capacidad antes de comprometerme; te confirmo mañana por la tarde.\"",
      "esL": [
        "Cambia hoy 1 \"Perdón por molestar\" por \"Gracias por tu paciencia\".",
        "Aplaza al menos 2 horas cada respuesta a favores no urgentes antes de decidir.",
        "Permite que alguien sienta una leve decepción 5 minutos sin correr a rescatarlo."
      ],
      "ptT": "Piloto automático Fawn alto — Instale hoje a regra da pausa de 24 horas",
      "ptD": "Seu sistema nervoso aprendeu que agradar equivale a segurança. Você não precisa pular para nãos duros; basta parar de dizer \"sim\" na hora por 24 horas.",
      "ptS": "\"Obrigado pelo convite! Criei o hábito de checar minha agenda e energia antes de confirmar — te respondo amanhã à tarde.\"",
      "ptL": [
        "Troque hoje 1 \"Desculpa incomodar\" por \"Obrigado pela paciência\".",
        "Adie toda resposta a favores não urgentes por pelo menos 2 horas antes de decidir.",
        "Deixe alguém sentir uma leve frustração por 5 minutos sem correr para consertar."
      ],
      "deT": "Starker Fawn-Autopilot — Ab heute die 24-Stunden-Pausenregel einbauen",
      "deD": "Dein Nervensystem verknüpft Harmonie mit Sicherheit. Du musst nicht schroff Nein sagen – hör einfach auf, sofort Ja zu sagen.",
      "deS": "„Danke fürs Fragen! Ich habe mir angewöhnt, erst meine Kapazität zu prüfen – ich melde mich morgen Nachmittag bei dir.“",
      "deL": [
        "Heute einmal „Sorry für die Störung“ durch „Danke für deine Geduld“ ersetzen.",
        "Jede nicht dringende Bitte mindestens 2 Stunden sacken lassen.",
        "Jemanden 5 Minuten leicht enttäuscht sein lassen, ohne sofort zu retten."
      ],
      "frT": "Pilote automatique de soumission élevé — Activez la règle des 24 heures",
      "frD": "Votre système nerveux associe plaire aux autres à la sécurité. Pas besoin d’un non brutal : cessez simplement de dire oui sur le champ.",
      "frS": "« Merci d’avoir pensé à moi ! J’ai pris l’habitude de vérifier ma disponibilité avant de m’engager, je te réponds demain après-midi. »",
      "frL": [
        "Remplacez aujourd’hui un « Désolé de déranger » par « Merci pour ta patience ».",
        "Différez d’au moins 2 heures toute réponse à un service non urgent.",
        "Laissez quelqu’un vivre une légère déception 5 minutes sans voler à son secours."
      ]
    },
    "mid": {
      "enT": "Situational Fawning — Tighten Your Boundary Around High-Drain People",
      "enD": "You already know how to speak up in safe spaces, yet specific high-pressure relationships still pull you back into over-giving. Practice one small honest preference this week.",
      "enS": "\"I would like to help, and I only have room for the smaller piece this week—would that still work for you?\"",
      "enL": [
        "Voice 1 small honest preference (food, timing, rest) before asking what everyone else wants.",
        "Notice stomach tightness as an early signal that you are about to say a fake yes.",
        "Keep your refusal under 2 sentences—over-explaining invites negotiation."
      ],
      "koT": "상황적 눈치보기 — 에너지 소모가 큰 관계부터 경계를 선명히 하세요",
      "koD": "편한 관계에서는 자기 표현을 하지만, 특정 압박 관계에서는 여전히 과잉배려로 돌아가는 경향이 있습니다. 이번 주 작은 선호 1가지를 솔직히 말해 보세요.",
      "koS": "\"돕고 싶지만 이번 주엔 전체는 어렵고 앞부분만 함께할 수 있어요—그렇게 맞춰도 괜찮을까요?\"",
      "koL": [
        "메뉴나 시간처럼 사소한 선택 1가지에서 내 취향을 먼저 말해 보세요.",
        "배가 뭉치거나 숨이 막히는 감각을 \"억지 승낙 직전 신호\"로 알아차리세요.",
        "거절할 때 변명을 길게 붙이지 말고 2문장 이내로 담백하게 마무리하세요."
      ],
      "zhT": "情境型讨好 — 针对高消耗关系收紧一道边界",
      "zhD": "在安全关系里你已经敢于表达，只是遇到特定高压人物仍会退回过度顺从。本周练习说出一个小偏好。",
      "zhS": "“我很想帮忙，不过这周我只能承担其中较小的一部分——这样对你来说可以吗？”",
      "zhL": [
        "在问大家意见前，先坦然说出 1 个你的真实小偏好（吃什么、几点见）。",
        "把胃部发紧当作即将说出“违心答应”的早期预警。",
        "拒绝理由控制在 2 句话以内——过度解释只会引来讨价还价。"
      ],
      "jaT": "場面限定の迎合傾向 — 消耗しやすい相手への境界線を1段強める",
      "jaD": "安心できる場では意見が言えますが、特定の人に対して無理しがちです。今週は小さな好みを1つ先に伝えてみましょう。",
      "jaS": "「力になりたいけれど今週は小さい部分だけなら対応できるよ。それでも大丈夫かな？」",
      "jaL": [
        "みんなに聞く前に、食事や時間など小さな希望を1つ先に口にする。",
        "胃のキュッとする感覚を「本心でないイエス」の早期警報とみなす。",
        "断る言葉は2文以内に留める（言い訳が増えるほど交渉を招く）。"
      ],
      "esT": "Complacencia situacional — Ajusta tu límite con personas muy demandantes",
      "esD": "Ya sabes expresarte en espacios seguros, pero ciertos vínculos exigentes aún te empujan a ceder de más. Practica esta semana una preferencia sincera pequeña.",
      "esS": "\"Me gustaría ayudar y esta semana solo tengo espacio para la parte pequeña; ¿aún te sirve así?\"",
      "esL": [
        "Expresa 1 preferencia pequeña y honesta (comida, horario, descanso) antes de preguntar qué quieren los demás.",
        "Observa la tensión en el estómago como señal temprana de un \"sí\" falso.",
        "Mantén tu negativa en menos de 2 frases; explicar de más invita a negociar."
      ],
      "ptT": "Complacência situacional — Reforce limites perto de pessoas muito exigentes",
      "ptD": "Você já se posiciona em ambientes seguros, mas relações de alta pressão ainda puxam para o ceder demais. Pratique uma preferência sincera pequena nesta semana.",
      "ptS": "\"Eu gostaria de ajudar, e nesta semana só tenho espaço para a parte menor — funcionaria assim para você?\"",
      "ptL": [
        "Expresse 1 preferência honesta (comida, horário, descanso) antes de perguntar o que todos querem.",
        "Perceba o aperto no estômago como sinal precoce de um sim falso.",
        "Mantenha a recusa em até 2 frases — justificar demais convida negociação."
      ],
      "deT": "Situatives People-Pleasing — Grenze bei Energieräubern schärfen",
      "deD": "In sicheren Räumen sprichst du klar, nur bestimmte Druck-Kontakte ziehen dich ins Übergeben. Übe diese Woche eine kleine ehrliche Präferenz.",
      "deS": "„Ich helfe gern, habe diese Woche aber nur Raum für den kleineren Teil – passt das trotzdem für dich?“",
      "deL": [
        "Eine kleine ehrliche Vorliebe (Essen, Uhrzeit) aussprechen, bevor du alle fragst.",
        "Bauch-Enge als Frühsignal für ein unechtes Ja bemerken.",
        "Deine Absage unter 2 Sätzen halten – Über-Erklären lädt zum Verhandeln ein."
      ],
      "frT": "Complaisance situationnelle — Resserrez votre limite face aux relations énergivores",
      "frD": "Vous savez vous exprimer en confiance, mais certains interlocuteurs vous tirent encore vers le sur-don.",
      "frS": "« J’aimerais aider, mais je n’ai de la place que pour la petite partie cette semaine : est-ce que ça te convient quand même ? »",
      "frL": [
        "Exprimez une petite préférence sincère (repas, horaire) avant de demander aux autres.",
        "Repérez la tension au ventre comme alerte d’un faux oui imminent.",
        "Gardez votre refus sous 2 phrases : trop justifier invite à négocier."
      ]
    },
    "high": {
      "enT": "Grounded Self-Advocacy — Kindness Without Self-Erasure",
      "enD": "Your generosity comes from genuine choice rather than fear of rejection. Keep protecting honest \"yes\"s so your warmth remains sustainable and resentment-free.",
      "enS": "\"I am happy to help when I genuinely have the space, and I will also let you know honestly when my plate is full.\"",
      "enL": [
        "Keep pausing briefly before big commitments even when excited.",
        "Celebrate moments where honesty deepened mutual respect.",
        "Re-check your energy balance during high-stress family or work seasons."
      ],
      "koT": "건강한 자기 존중 — 나를 지우지 않는 진짜 친절",
      "koD": "두려움 때문이 아니라 진심에서 우러난 선택으로 배려하고 있습니다. 진짜 \"예\"를 지키기 위해 정중한 \"아니오\"의 여백을 계속 유지하세요.",
      "koS": "\"여유가 될 때는 기꺼이 함께할게요—반대로 벅찰 때도 솔직하게 말씀드릴게요.\"",
      "koL": [
        "신나는 제안이라도 큰 약속 전엔 잠깐 일정을 확인하는 여유를 유지하세요.",
        "솔직한 경계가 오히려 관계를 더 편하게 만든 순간을 기억해 두세요.",
        "명절·마감 시즌처럼 압박이 커질 때 가볍게 과잉순응 신호를 점검하세요."
      ],
      "zhT": "稳健自我倡导 — 温柔善良而不自我抹除",
      "zhD": "你的慷慨来自真心选择而非害怕被拒。继续守护真诚的“好”，让温暖长久且无怨气。",
      "zhS": "“有余量时我很乐意帮忙，排满时我也会坦诚告诉你。”",
      "zhL": [
        "即使很兴奋，接下大承诺前也先停顿片刻核对精力。",
        "珍惜那些坦诚表达反而加深彼此尊重的时刻。",
        "在节假日或工作高压季重新盘点一次精力余额。"
      ],
      "jaT": "健やかな自己主張 — 自分を消さない本当の優しさ",
      "jaD": "拒絶への恐れではなく自由な選択から親切にできています。誠実なイエスを守り続けましょう。",
      "jaS": "「余裕がある時は喜んで手伝うし、手一杯の時は正直に伝えるね。」",
      "jaL": [
        "ワクワクする依頼でも大きな約束の前は一呼吸置いて確認する。",
        "正直さが互いの敬意を深めた瞬間をしっかり記憶する。",
        "繁忙期や帰省シーズンにエネルギー残量を再点検する。"
      ],
      "esT": "Autodefensa con los pies en la tierra — Amabilidad sin borrarte",
      "esD": "Tu generosidad nace de elección genuina y no del miedo al rechazo. Sigue protegiendo \"sí\" honestos para que tu calidez no acumule rencor.",
      "esS": "\"Con gusto ayudo cuando de verdad tengo margen, y también te avisaré con honestidad cuando tenga agenda llena.\"",
      "esL": [
        "Sigue pausando brevemente antes de grandes compromisos incluso con entusiasmo.",
        "Celebra momentos en que la honestidad profundizó el respeto mutuo.",
        "Revisa tu balance de energía en temporadas exigentes de familia o trabajo."
      ],
      "ptT": "Autodefesa firme — Gentileza sem autoanulação",
      "ptD": "Sua generosidade vem de escolha genuína e não do medo de rejeição. Continue protegendo \"sins\" honestos para manter afeto sustentável.",
      "ptS": "\"Fico feliz em ajudar quando realmente tenho espaço, e também aviso com honestidade quando minha agenda estiver cheia.\"",
      "ptL": [
        "Continue pausando brevemente antes de grandes compromissos mesmo empolgado.",
        "Celebre momentos em que a honestidade aumentou o respeito mútuo.",
        "Revise seu saldo de energia em períodos intensos de família ou trabalho."
      ],
      "deT": "Geerdete Selbstvertretung — Freundlichkeit ohne Selbstaufgabe",
      "deD": "Deine Großzügigkeit kommt aus freier Wahl statt Angst. So bleibt deine Wärme echt und grollfrei.",
      "deS": "„Ich helfe gern, wenn ich wirklich Raum habe – und sage ebenso ehrlich Bescheid, wenn ich voll bin.“",
      "deL": [
        "Auch bei spannenden Zusagen kurz pausieren.",
        "Momente feiern, in denen Ehrlichkeit Respekt gestärkt hat.",
        "In stressigen Familien- oder Jobphasen kurz nachjustieren."
      ],
      "frT": "Affirmation sereine — Bienveillance sans effacement de soi",
      "frD": "Votre générosité naît d’un choix libre plutôt que de la peur du rejet.",
      "frS": "« Je suis ravi(e) d’aider quand j’ai vraiment de l’espace, et je te dis aussi franchement quand mon agenda est plein. »",
      "frL": [
        "Continuez à faire une brève pause avant tout grand engagement.",
        "Célébrez les moments où votre franchise a renforcé le respect mutuel.",
        "Refaites un bilan lors des périodes familiales ou professionnelles chargées."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_fawn_decoder_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "fawn_decoder_complete", {
        tool_slug: "people-pleasing-fawn-decoder",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
  }

  function compute() {
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) {
      no.textContent = state.note;
      nb.hidden = false;
    } else {
      no.textContent = '';
      nb.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }

  function showToast(msg) {
    var toast = document.getElementById('statusToast');
    if (toast) toast.textContent = msg;
  }

  function init() {
    state.lang = detectLang();
    loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href);
        u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString());
        applyI18n();
      });
    }
    var ni = document.getElementById('noteInput');
    if (ni && state.note) ni.value = state.note;

    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; });
      state.note = '';
      if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/people-pleasing-fawn-decoder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "people-pleasing-fawn-decoder",
        filename: 'dopabrain-people-pleasing-fawn-decoder-card.png',
        badge: "FAWN RESPONSE & 24-HOUR PAUSE",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#ec4899",
        accent2: "#8b5cf6"
      });
      showToast(t('savedCard'));
    });

    window.i18n = {
      getLanguage: function () { return state.lang; },
      setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } },
      t: t
    };

    applyI18n();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
