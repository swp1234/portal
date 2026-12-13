/* Second-Screen Habit & Split-Attention Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "title": "Second-Screen Habit & Split-Attention Breaker | DopaBrain",
    "metaDesc": "Audit media multitasking (phone while watching TV or eating) locally and follow a single-screen evening protocol.",
    "kicker": "MEDIA MONOTASKING • SINGLE-SCREEN RESET",
    "heroTitle": "Second-Screen Habit & Split-Attention Breaker",
    "heroLead": "Never finish a 40-minute episode or meal without glancing at your phone? Measure dual-screen drift and rebuild calm monotasking locally.",
    "chip1": "5 Dual-Screen Loops",
    "chip2": "Single-Screen Protocol",
    "step1Badge": "STEP 1 • AUDIT DUAL-SCREEN HABITS (1 = SINGLE-FOCUS, 5 = ALWAYS 2 SCREENS)",
    "step1Title": "How often do two screens compete for your brain at once?",
    "inputLabel": "Optional: 1 single-screen evening ritual I will try tonight (100% local):",
    "ctaBtn": "Build My Single-Screen Protocol",
    "resultBadge": "STEP 2 • YOUR MONOTASKING & EVENING REST PLAN",
    "noteTitle": "Tonight’s Single-Screen Anchor",
    "meterLabel": "Single-Thread Presence Index",
    "scriptTitle": "Across-the-Room Rule (One Story, One Meal, One Screen)",
    "stepsTitle": "3 Moves to Enjoy Rest Without Split-Attention Exhaustion",
    "stickyTitle": "Need a clean timer to practice phone-free evening blocks?",
    "stickySub": "Try the free Digital Detox Timer (100% private)",
    "stickyBtn": "Detox Timer →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "title": "투스크린 습관·동시 시청 분열 주의력 리셋 | DopaBrain",
    "metaDesc": "영상 시청·식사·휴식 중 스마트폰을 동시에 보는 멀티미디어 이중 화면 습관을 점검하고 단일 화면 휴식 루틴을 설계합니다.",
    "kicker": "미디어 단일 몰입 · 투스크린 브레이커",
    "heroTitle": "투스크린 습관·동시 시청 분열 주의력 리셋",
    "heroLead": "40분짜리 드라마나 밥 한 끼도 스마트폰 없이는 왠지 심심하신가요? 이중 화면 분열 신호를 점검하고 뇌가 진짜 쉬는 단일 화면 루틴을 만드세요.",
    "chip1": "5가지 투스크린 루프",
    "chip2": "단일 화면 휴식",
    "step1Badge": "1단계 • 이중 화면 습관 점검 (1 = 한 번에 하나, 5 = 항상 두 화면)",
    "step1Title": "지금 내 시선과 뇌가 두 화면 사이에서 얼마나 쪼개지고 있나요?",
    "inputLabel": "선택: 오늘 밤 폰을 멀리 두고 하나만 즐길 루틴 1가지 (100% 로컬):",
    "ctaBtn": "내 단일 화면 휴식 플랜 보기",
    "resultBadge": "2단계 • 단일 화면 몰입 & 뇌 회복 프로토콜",
    "noteTitle": "오늘 밤 내 단일 화면 앵커",
    "meterLabel": "단일 몰입 현존 지수",
    "scriptTitle": "방 건너편 충전 규칙 (한 번에 한 이야기, 한 끼 식사, 한 화면)",
    "stepsTitle": "이중 시청 피로를 끝내고 진짜 휴식을 되찾는 3단계",
    "stickyTitle": "스마트폰 없는 휴식 타이머를 바로 켜보고 싶나요?",
    "stickySub": "무료 디지털 디톡스 타이머 바로가기",
    "stickyBtn": "디톡스 타이머 →"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "skip": "跳至工具正文",
    "back": "← 225 心理健康实验室",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类自我反思工作区，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制实用话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "双屏分心习惯与注意力分裂重置 | DopaBrain",
    "metaDesc": "自查边看视频边刷手机、边吃饭边看屏的习惯，生成本地单屏幕沉浸休息方案。",
    "kicker": "单任务恢复 • 告别双屏消耗",
    "heroTitle": "双屏分心习惯与注意力分裂重置",
    "heroLead": "连 40 分钟剧集或一顿饭都忍不住同步刷手机？评估 5 项双屏信号，恢复真正的松弛休息。",
    "chip1": "5 项双屏信号",
    "chip2": "单屏夜晚协议",
    "step1Badge": "第 1 步 • 评估双屏习惯（1 = 单一专注，5 = 永远双屏）",
    "step1Title": "两块屏幕有多常同时争夺你的注意力？",
    "inputLabel": "可选：今晚尝试的 1 个单屏幕晚间习惯（100% 本地）：",
    "ctaBtn": "生成我的单屏放松方案",
    "resultBadge": "第 2 步 • 你的单屏专注休息方案",
    "noteTitle": "今晚的单屏锚点",
    "meterLabel": "单一沉浸专注指数",
    "scriptTitle": "房间另一端充电规则（每次只看一个屏幕）",
    "stepsTitle": "摆脱伪休息疲惫的 3 个动作",
    "stickyTitle": "需要一个无手机专注与休息倒计时吗？",
    "stickySub": "打开免费数字排毒计时器",
    "stickyBtn": "排毒计时器 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "skip": "ツール本文へスキップ",
    "back": "← 225ウェルネスラボ",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的のセルフチェックであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "title": "ながら二重画面・注意分散リセット | DopaBrain",
    "metaDesc": "動画視聴や食事中にスマホを同時に触る「二重画面」の癖を点検し、脳が本当に休まるシングル画面プランを作ります。",
    "kicker": "シングルタスク休息 • 二重画面ブレーカー",
    "heroTitle": "ながら二重画面・注意分散リセット",
    "heroLead": "40分のドラマや食事中もついスマホを開いていませんか？5つの二重画面ループを測り、夜の脳をしっかり休ませます。",
    "chip1": "5つの二重画面癖",
    "chip2": "1画面プロトコル",
    "step1Badge": "STEP 1 • 二重画面の習慣を点検（1 = 1画面集中、5 = 常に2画面）",
    "step1Title": "今どれくらい2つの画面を同時に追いかけていますか？",
    "inputLabel": "任意：今夜スマホを離して1つだけ楽しむ時間（100%ローカル）：",
    "ctaBtn": "1画面リラックス計画を作成",
    "resultBadge": "STEP 2 • シングルタスク休息プロトコル",
    "noteTitle": "今夜の1画面ルール",
    "meterLabel": "単一集中プレゼンス指数",
    "scriptTitle": "部屋の反対側で充電ルール（1つの物語・1回の食事・1画面）",
    "stepsTitle": "ながら疲れを終えて深い休息を取り戻す3ステップ",
    "stickyTitle": "スマホを手放すタイマーを今すぐ試しますか？",
    "stickySub": "無料のデジタルデトックスタイマーへ",
    "stickyBtn": "デトックスタイマー →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador — no se envía ningún dato personal.",
    "skip": "Ir a la herramienta",
    "back": "← Los 225 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no un diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "title": "Rompehábitos de Doble Pantalla y Atención Dividida | DopaBrain",
    "metaDesc": "Evalúa el uso simultáneo de móvil y TV/comidas en tu navegador y aplica un protocolo nocturno de una sola pantalla.",
    "kicker": "MONOTAREA • RESET DE DOBLE PANTALLA",
    "heroTitle": "Rompehábitos de Doble Pantalla y Atención Dividida",
    "heroLead": "¿No terminas ni un episodio ni una comida sin mirar el móvil? Mide 5 bucles de doble pantalla y recupera el descanso real.",
    "chip1": "5 bucles de pantalla",
    "chip2": "Protocolo 1 pantalla",
    "step1Badge": "PASO 1 • MIDE TU DOBLE PANTALLA (1 = UN FOCO, 5 = SIEMPRE DOS)",
    "step1Title": "¿Con qué frecuencia compiten dos pantallas por tu atención?",
    "inputLabel": "Opcional: 1 momento de hoy que viviré con una sola pantalla (100% local):",
    "ctaBtn": "Crear mi plan de una sola pantalla",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE PRESENCIA EN UNA PANTALLA",
    "noteTitle": "Mi ritual de hoy sin doble pantalla",
    "meterLabel": "Índice de presencia plena",
    "scriptTitle": "Regla del cargador al otro lado de la sala (una pantalla a la vez)",
    "stepsTitle": "3 pasos para descansar sin fatiga de multitarea",
    "stickyTitle": "¿Quieres un temporizador limpio para soltar el móvil?",
    "stickySub": "Prueba gratis el Temporizador Detox Digital",
    "stickyBtn": "Timer Detox →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador local — nenhum dado pessoal é enviado.",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 225 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "title": "Quebra-Hábito de Segunda Tela e Atenção Dividida | DopaBrain",
    "metaDesc": "Audite o hábito de rolar o celular vendo TV ou comendo no navegador e crie um protocolo noturno de tela única.",
    "kicker": "MONOTAREFA • RESET DE SEGUNDA TELA",
    "heroTitle": "Quebra-Hábito de Segunda Tela e Atenção Dividida",
    "heroLead": "Não consegue ver um episódio nem almoçar sem checar o celular? Meça 5 sinais de tela dupla e recupere o descanso real.",
    "chip1": "5 loops de tela dupla",
    "chip2": "Protocolo tela única",
    "step1Badge": "PASSO 1 • AUDITE SUA SEGUNDA TELA (1 = FOCO ÚNICO, 5 = SEMPRE DUAS)",
    "step1Title": "Com que frequência duas telas disputam sua mente ao mesmo tempo?",
    "inputLabel": "Opcional: 1 momento de hoje em que ficarei com uma tela só (100% local):",
    "ctaBtn": "Montar meu plano de tela única",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE PRESENÇA EM TELA ÚNICA",
    "noteTitle": "Minha pausa em tela única hoje",
    "meterLabel": "Índice de presença única",
    "scriptTitle": "Regra do carregador do outro lado da sala (uma tela por vez)",
    "stepsTitle": "3 passos para descansar sem exaustão de duas telas",
    "stickyTitle": "Quer um timer simples para blocos longe do celular?",
    "stickySub": "Abra grátis o Timer de Detox Digital",
    "stickyBtn": "Timer Detox →"
  },
  "de": {
    "chip3": "100 % Lokal & Privat",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "skip": "Zum Tool springen",
    "back": "← Alle 225 Wellness-Labs",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt keine medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Second-Screen-Gewohnheit & Fokus-Reset | DopaBrain",
    "metaDesc": "Prüfe paralleles Handy-Scrollen beim Fernsehen oder Essen lokal und etabliere einen ruhigen Ein-Bildschirm-Abend.",
    "kicker": "MONOTASKING • SECOND-SCREEN-RESET",
    "heroTitle": "Second-Screen-Gewohnheit & Fokus-Reset",
    "heroLead": "Kaum eine Folge oder Mahlzeit ohne Handy-Blick? Miss 5 Dual-Screen-Muster und erlebe echte Erholung.",
    "chip1": "5 Dual-Screen-Loops",
    "chip2": "1-Screen-Protokoll",
    "step1Badge": "SCHRITT 1 • DUAL-SCREENING PRÜFEN (1 = EIN FOKUS, 5 = IMMER ZWEI)",
    "step1Title": "Wie oft konkurrieren zwei Bildschirme gleichzeitig um deinen Kopf?",
    "inputLabel": "Optional: 1 Moment heute Abend mit nur einem Bildschirm (100 % lokal):",
    "ctaBtn": "Meinen Ein-Bildschirm-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN ABENDPROTOKOLL OHNE ZWEITBILDSCHIRM",
    "noteTitle": "Mein Ein-Bildschirm-Anker heute",
    "meterLabel": "Präsenz- & Monotasking-Index",
    "scriptTitle": "Ladekabel-am-anderen-Ende-Regel (Ein Film, ein Essen, ein Screen)",
    "stepsTitle": "3 Schritte gegen Erschöpfung durch parallele Medien",
    "stickyTitle": "Möchtest du einen klaren Timer für handyfreie Auszeiten?",
    "stickySub": "Kostenlosen Digital-Detox-Timer öffnen",
    "stickyBtn": "Detox-Timer →"
  },
  "fr": {
    "chip3": "100 % Local & Privé",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "skip": "Aller à l’outil",
    "back": "← Les 225 Labos Bien-Être",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion, et non un diagnostic clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "title": "Coupe-Circuit Double Écran & Attention Divisée | DopaBrain",
    "metaDesc": "Évaluez l’usage du téléphone devant la télé ou à table localement et instaurez une vraie soirée mono-écran.",
    "kicker": "MONO-TÂCHE • RESET DOUBLE ÉCRAN",
    "heroTitle": "Coupe-Circuit Double Écran & Attention Divisée",
    "heroLead": "Impossible de finir un film ou un repas sans regarder votre téléphone ? Mesurez 5 réflexes double écran et retrouvez du vrai repos.",
    "chip1": "5 boucles double écran",
    "chip2": "Protocole 1 écran",
    "step1Badge": "ÉTAPE 1 • MESUREZ LE DOUBLE ÉCRAN (1 = MONO-ÉCRAN, 5 = TOUJOURS 2)",
    "step1Title": "À quelle fréquence deux écrans se disputent-ils votre attention ?",
    "inputLabel": "Optionnel : 1 moment ce soir avec un seul écran (100 % local) :",
    "ctaBtn": "Créer mon protocole mono-écran",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE REPOS MONO-ÉCRAN",
    "noteTitle": "Mon rituel mono-écran de ce soir",
    "meterLabel": "Indice de présence mono-écran",
    "scriptTitle": "Règle du chargeur à l’autre bout de la pièce",
    "stepsTitle": "3 gestes pour savourer vos soirées sans fatigue d’écran",
    "stickyTitle": "Besoin d’un minuteur pour vos pauses sans téléphone ?",
    "stickySub": "Ouvrir le Minuteur Détox Numérique gratuit",
    "stickyBtn": "Minuteur Détox →"
  },
  "ru": {
    "chip3": "100% локально",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "skip": "Перейти к инструменту",
    "back": "← Все 225 практик",
    "langLabel": "Язык:",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "title": "Отказ от второго экрана и расфокусировки | DopaBrain",
    "heroTitle": "Отказ от второго экрана и расфокусировки",
    "heroLead": "Отучитесь листать телефон за фильмом или едой и верните мозгу настоящий отдых.",
    "metaDesc": "Отучитесь листать телефон за фильмом или едой и верните мозгу настоящий отдых."
  },
  "hi": {
    "chip3": "100% लोकल प्राइवेट",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं जाता।",
    "skip": "टूल पर जाएँ",
    "back": "← सभी 225 वेलनेस लैब",
    "langLabel": "भाषा:",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन उपकरण है—चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "title": "सेकंड-स्क्रीन आदत और विभाजित ध्यान रीसेट | DopaBrain",
    "heroTitle": "सेकंड-स्क्रीन आदत और विभाजित ध्यान रीसेट",
    "heroLead": "टीवी या भोजन के साथ फोन स्क्रॉल करने की आदत तोड़ें और वास्तविक मानसिक आराम पाएं।",
    "metaDesc": "टीवी या भोजन के साथ फोन स्क्रॉल करने की आदत तोड़ें और वास्तविक मानसिक आराम पाएं।"
  },
  "id": {
    "chip3": "100% Privat Lokal",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "skip": "Lompat ke alat",
    "back": "← Semua 225 Wellness Lab",
    "langLabel": "Bahasa:",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri edukatif—bukan diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "title": "Pemutus Kebiasaan Dua Layar & Fokus Terbelah | DopaBrain",
    "heroTitle": "Pemutus Kebiasaan Dua Layar & Fokus Terbelah",
    "heroLead": "Hentikan kebiasaan scroll HP sambil nonton TV atau makan dan pulihkan istirahat malam.",
    "metaDesc": "Hentikan kebiasaan scroll HP sambil nonton TV atau makan dan pulihkan istirahat malam."
  },
  "tr": {
    "chip3": "%100 Yerel Gizli",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "skip": "Araca geç",
    "back": "← Tüm 225 Wellness Lab",
    "langLabel": "Dil:",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici öz-yansıtma amaçlıdır; tıbbi tanı yerine geçmez.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "title": "İkinci Ekran Alışkanlığı ve Bölünmüş Dikkat Sıfırlama | DopaBrain",
    "heroTitle": "İkinci Ekran Alışkanlığı ve Bölünmüş Dikkat Sıfırlama",
    "heroLead": "Dizi izlerken veya yemek yerken telefona bakma refleksini kırıp gerçek dinlenmeye dönün.",
    "metaDesc": "Dizi izlerken veya yemek yerken telefona bakma refleksini kırıp gerçek dinlenmeye dönün."
  }
};

  var AXES = [
  {
    "id": "tv_scroll",
    "en": "Series + Scroll — Checking social feeds within 5 minutes of starting a movie or show",
    "ko": "영상 + 폰 동시 사용 — 영화나 유튜브를 튼 지 5분 만에 스마트폰을 함께 집어 듦",
    "zh": "追剧必刷手机 — 开剧不到 5 分钟就下意识拿起手机",
    "ja": "ドラマ＋スマホ — 映画や動画を見始めて5分以内にスマホを触り始める",
    "de": "Serie + Scrollen — Nach 5 Minuten Film reflexhaft das Handy entsperren",
    "fr": "Série + Scroll — Prendre le téléphone dans les 5 minutes d’un film",
    "es": "Serie + scroll — Mirar el móvil a los 5 minutos de empezar una película",
    "pt": "Série + scroll — Pegar o celular 5 minutos depois de dar play no filme"
  },
  {
    "id": "meal_phone",
    "en": "Mealtime Screen Lock — Feeling uneasy eating alone unless a video or feed is playing",
    "ko": "식사 중 화면 의존 — 밥 먹을 때 영상이나 쇼츠가 없으면 왠지 허전하고 조급함",
    "zh": "电子榨菜依赖 — 一个人吃饭如果不配视频或刷屏就觉得少点什么",
    "ja": "食事中の画面依存 — 一人で食べる時は動画やSNSがないと落ち着かない",
    "de": "Essens-Bildschirm — Allein essen fühlt sich ohne Video seltsam leer an",
    "fr": "Écran à table — Malaise à manger seul sans vidéo ni fil d’actualité",
    "es": "Comida con pantalla — Sentir inquietud al comer solo si no hay video de fondo",
    "pt": "Refeição com tela — Achar estranho comer sem nenhum vídeo ou feed aberto"
  },
  {
    "id": "plot_miss",
    "en": "Rewind Fatigue — Rewinding scenes because your eyes were on the second screen",
    "ko": "되감기 피로 — 폰 보다가 대사·장면을 놓쳐서 15초 뒤로 돌린 적이 잦음",
    "zh": "反复回拉进度条 — 因为看手机漏掉剧情而频繁倒回重看",
    "ja": "巻き戻し癖 — スマホを見ていてセリフを聞き逃し、何度も巻き戻す",
    "de": "Zurückspul-Reflex — Szenen verpassen, weil die Augen am Handy klebten",
    "fr": "Rembobinage — Revenir en arrière car les yeux étaient sur le téléphone",
    "es": "Rebobinar escenas — Retroceder el video por haberte distraído con el móvil",
    "pt": "Voltar a cena — Retroceder o episódio porque estava olhando a outra tela"
  },
  {
    "id": "ad_break",
    "en": "Micro-Pause Grab — Reaching for the phone during 10-second intros or loading screens",
    "ko": "10초 공백 반사 — 오프닝·로딩 10초만 비어도 반사적으로 다른 앱을 켬",
    "zh": "十秒空隙反射 — 片头或加载才停 10 秒就立刻切进另一个屏幕",
    "ja": "10秒の隙間反射 — CMや読み込み10秒だけで別の画面を開いてしまう",
    "de": "10-Sekunden-Griff — Schon im Vorspann oder Ladebildschirm zum Handy greifen",
    "fr": "Réflexe générique — Saisir le téléphone dès 10 secondes de chargement",
    "es": "Reflejo en pausas — Agarrar el móvil ante cualquier intro o carga de 10s",
    "pt": "Pegada na pausa — Puxar o celular em qualquer abertura ou tela de carga"
  },
  {
    "id": "wired_evening",
    "en": "Wired After \"Rest\" — Ending a 2-hour TV night feeling more overstimulated than rested",
    "ko": "휴식 후 피로감 — 2시간 영상을 보며 쉬었는데 오히려 머리가 멍하고 피곤함",
    "zh": "越“休息”越累 — 看完两小时屏幕反而觉得大脑嗡嗡作响更疲惫",
    "ja": "休んだのにぐったり — 2時間動画を見た後、休まるどころか頭が疲れている",
    "de": "Erschöpft nach „Pause“ — Nach zwei Stunden Doppel-Screen müder als vorher",
    "fr": "Fatigué après « pause » — Finir la soirée plus saturé que reposé",
    "es": "Cansado tras \"descansar\" — Terminar la noche más saturado que relajado",
    "pt": "Cansado após \"descanso\" — Terminar a noite mais agitado do que relaxado"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Dual-Screen Split — Install the Across-the-Room Charger Rule",
    "enD": "Constant context switching between two stories exhausts your brain during leisure hours. Separating screens physically restores genuine rest tonight.",
    "enS": "\"During shows or meals, my phone charges 3 meters away—one screen, full enjoyment.\"",
    "enL": [
      "Move your evening phone charger to another table or hallway.",
      "Eat 1 meal today with zero screens and taste every bite slowly.",
      "Put subtitles off or watch 1 full 25-min episode without touching your phone."
    ],
    "koT": "이중 화면 분열 고부하 — 오늘 밤 \"3미터 밖 충전 규칙\"을 적용하세요",
    "koD": "여가 시간에도 두 화면을 오가면 뇌는 일할 때만큼 에너지를 소모합니다. 물리적 거리 3미터만 두어도 진짜 휴식이 돌아옵니다.",
    "koS": "\"영상 볼 때와 밥 먹을 때는 폰을 3미터 밖에 둔다. 한 번에 한 화면만 온전히 즐긴다.\"",
    "koL": [
      "저녁 스마트폰 충전기를 소파·침대에서 3m 이상 떨어진 곳으로 옮기세요.",
      "오늘 한 끼는 화면 없이 음식의 맛과 속도에만 집중해 보세요.",
      "짧은 영상·드라마 1편(25분)을 폰을 만지지 않고 끝까지 감상하세요."
    ],
    "zhT": "高双屏分心负荷 — 今晚启用“三米外充电规则”",
    "zhD": "休闲时在两块屏幕间高频切换会让大脑继续耗电。把手机放到 3 米外，真正松弛会立刻回来。",
    "zhS": "“看剧或吃饭时手机放在三米外充电，一块屏幕，全心享受。”",
    "zhL": [
      "把晚间充电器移到客厅或走廊的另一头。",
      "今天专心吃一顿完全没有屏幕的饭。",
      "完整看完一集 25 分钟节目期间绝不触碰手机。"
    ],
    "jaT": "二重画面の過負荷 — 今夜「3メートル離して充電ルール」を始めよう",
    "jaD": "休憩中も2画面を行き来すると脳は仕事中と同じように消耗します。物理的に離すだけで本当の休息が戻ります。",
    "jaS": "「映画や食事の間はスマホを3m離して充電する。1画面だけをしっかり味わう。」",
    "jaL": [
      "夜の充電場所をソファやベッドから3m以上離れた場所へ移す。",
      "今日1食だけ画面を完全に消して食事を味わう。",
      "25分の番組を1本だけスマホに触らず最後まで観てみる。"
    ],
    "esT": "Alta división de pantalla — Activa la regla del cargador a 3 metros",
    "esD": "Alternar dos historias agota tu corteza prefrontal incluso descansando. Separar el móvil devuelve placer real esta noche.",
    "esS": "\"Durante series o comidas mi móvil carga a 3 metros: una pantalla, disfrute completo.\"",
    "esL": [
      "Coloca el cargador nocturno en otra mesa o habitación.",
      "Haz 1 comida hoy sin pantallas saboreando con calma.",
      "Mira 1 episodio completo de 25 min sin tocar el teléfono."
    ],
    "ptT": "Alta divisão de telas — Adote a regra do carregador a 3 metros",
    "ptD": "Alternar dois estímulos cansa o cérebro até no lazer. Afastar o celular fisicamente devolve prazer e descanso já hoje.",
    "ptS": "\"Durante séries ou refeições meu celular carrega a 3 metros — uma tela só, prazer inteiro.\"",
    "ptL": [
      "Mude o carregador da noite para outro cômodo ou mesa distante.",
      "Faça 1 refeição hoje sem nenhuma tela por perto.",
      "Assista a 1 episódio de 25 min inteiro sem encostar no celular."
    ],
    "deT": "Starker Dual-Screen-Split — Ladekabel-3-Meter-Regel aktivieren",
    "deD": "Ständiges Wechseln zwischen zwei Medien erschöpft selbst am Feierabend. Räumliche Trennung bringt echte Entspannung zurück.",
    "deS": "„Bei Filmen oder Mahlzeiten lädt mein Handy 3 Meter entfernt – ein Bildschirm, voller Genuss.“",
    "deL": [
      "Stelle das Ladekabel heute Abend mindestens 3 Meter vom Sofa weg.",
      "Iss heute 1 Mahlzeit komplett ohne Bildschirm.",
      "Schau 1 Folge (25 Min) am Stück, ohne das Handy anzufassen."
    ],
    "frT": "Forte division d’attention — Activez la règle du chargeur à 3 mètres",
    "frD": "Passer sans cesse d’un écran à l’autre épuise le cerveau même au repos. Éloigner le téléphone rend la soirée vraiment reposante.",
    "frS": "« Pendant un film ou un repas, le téléphone charge à 3 mètres : un seul écran, vrai plaisir. »",
    "frL": [
      "Déplacez votre chargeur du soir à plus de 3 mètres du canapé.",
      "Prenez 1 repas aujourd’hui sans aucun écran.",
      "Regardez 1 épisode complet de 25 min sans toucher au téléphone."
    ]
  },
  "mid": {
    "enT": "Moderate Habit Drift — Lock One Daily Screen-Free Anchor",
    "enD": "You enjoy single focus sometimes, yet habits slip during ads or dull moments. Protect one daily meal + first 20 min of shows.",
    "enS": "\"No phone on the dining table; one screen earns my full attention.\"",
    "enL": [
      "Turn phone face-down across the table during meals.",
      "Use Do Not Disturb during evening films.",
      "Keep a stress ball or tea cup in hand if fidgeting starts."
    ],
    "koT": "중간 수준 분산 — 하루 1끼 & 첫 20분 폰 프리 앵커를 세우세요",
    "koD": "단일 집중도 가능하지만 심심한 순간에 손이 가곤 합니다. 식탁 위 폰 금지와 초반 20분 집중만 지켜도 크게 달라집니다.",
    "koS": "\"식탁 위엔 스마트폰을 올리지 않는다. 지금 켜둔 한 화면에만 머문다.\"",
    "koL": [
      "식사 중엔 폰을 가방이나 다른 탁자에 내려놓으세요.",
      "저녁 영화를 켤 때 방해금지 모드를 함께 켜세요.",
      "손이 심심하면 차 한 잔이나 손 지압볼을 쥐세요."
    ],
    "zhT": "轻度习惯漂移 — 守住每天一餐无手机锚点",
    "zhD": "你具备单任务能力，只是在平淡间隙容易拿手机。守住餐桌无手机和前 20 分钟即可。",
    "zhS": "“餐桌上不放手机，只专注眼前这一块屏幕。”",
    "zhL": [
      "吃饭时把手机扣放或放到远处桌面。",
      "晚上看电影前打开勿扰模式。",
      "手闲不住时拿一杯热茶替代拿手机。"
    ],
    "jaT": "中程度の分散 — 1日1食＆開始20分のスマホオフを固定しよう",
    "jaD": "1画面で楽しめますが退屈な隙間で手が出がちです。食卓ノースマホと番組最初の20分だけ守りましょう。",
    "jaS": "「食卓にスマホを置かない。今つけている1画面だけを味わう。」",
    "jaL": [
      "食事中はスマホをカバンや別の棚に置く。",
      "夜の映画再生と同時におやすみモードを入れる。",
      "手持ち無沙汰な時は温かいお茶を手に持つ。"
    ],
    "esT": "Desvío moderado — Protege una comida diaria sin móvil",
    "esD": "Disfrutas un solo foco a veces, pero los silencios disparan el reflejo. Deja el móvil fuera de la mesa.",
    "esS": "\"Cero teléfono sobre la mesa; una pantalla merece atención completa.\"",
    "esL": [
      "Deja el móvil boca abajo o en otro mueble al comer.",
      "Activa No Molestar antes de iniciar una película.",
      "Sostén una taza de té si notas inquietud en las manos."
    ],
    "ptT": "Desvio moderado — Garanta uma refeição diária sem celular",
    "ptD": "Você foca bem às vezes, mas pequenas pausas puxam o celular. Tire o aparelho da mesa e ative o modo foco.",
    "ptS": "\"Zero celular em cima da mesa; uma tela recebe minha atenção inteira.\"",
    "ptL": [
      "Deixe o celular longe da mesa durante as refeições.",
      "Ative Não Perturbe ao dar play em séries ou filmes.",
      "Segure uma xícara de chá se sentir agitação nas mãos."
    ],
    "deT": "Moderater Drift — Schütze 1 tägliche bildschirmfreie Mahlzeit",
    "deD": "Ein-Bildschirm-Fokus gelingt oft, nur Pausen triggern den Griff. Halte den Esstisch handyfrei.",
    "deS": "„Kein Handy auf dem Esstisch – ein Bildschirm bekommt meine volle Ruhe.“",
    "deL": [
      "Lege das Handy beim Essen außer Griffweite.",
      "Schalte abends beim Film „Nicht stören“ ein.",
      "Halte eine Tasse Tee bereit, wenn die Hände unruhig werden."
    ],
    "frT": "Dérive modérée — Sanctuarisez 1 repas par jour sans téléphone",
    "frD": "Vous savez vous concentrer, mais les temps morts déclenchent le réflexe. Gardez le téléphone loin de la table.",
    "frS": "« Zéro téléphone à table ; un seul écran mérite toute mon attention. »",
    "frL": [
      "Posez le téléphone hors de portée pendant les repas.",
      "Activez Ne pas déranger au début du film.",
      "Gardez une tasse de tisane en main pour occuper le geste."
    ]
  },
  "high": {
    "enT": "Intentional Monotasker — Deep Presence & True Evening Rest",
    "enD": "You consume media mindfully and let your brain truly rest between activities. Guard your phone-free meals and cinema focus.",
    "enS": "\"Presence makes ordinary evenings feel twice as restorative.\"",
    "enL": [
      "Protect your phone-free dining habit as a core daily boundary.",
      "Enjoy 1 uninterrupted film or long read weekly.",
      "Invite a friend or partner into screen-free dinner nights."
    ],
    "koT": "건강한 단일 몰입형 — 깊은 현존과 진짜 휴식을 누리고 있습니다",
    "koD": "미디어를 의식적으로 즐기며 뇌가 온전히 쉬도록 배려하고 계십니다. 식탁과 저녁의 단일 몰입 습관을 계속 지키세요.",
    "koS": "\"온전한 현존이 평범한 저녁의 회복력을 두 배로 키운다.\"",
    "koL": [
      "스마트폰 없는 식사 시간을 핵심 일상 경계로 계속 지키세요.",
      "매주 끊김 없는 영화 1편 또는 긴 독서를 즐기세요.",
      "가족·친구와도 화면 없는 저녁 식사를 종종 함께해 보세요."
    ],
    "zhT": "专注单任务高手 — 拥有深度的松弛与夜间恢复力",
    "zhD": "你习惯沉浸式享受当下，让大脑在休闲时真正休息。继续守护无手机餐桌习惯。",
    "zhS": "“全心在场让普通的夜晚拥有双倍恢复力。”",
    "zhL": [
      "继续守护无手机用餐的核心边界。",
      "每周享受一部不被打断的电影或长篇阅读。",
      "偶爾与亲友来一场无屏幕晚餐约定。"
    ],
    "jaT": "シングルタスク達人 — 深い没入と質の高い夜の休息",
    "jaD": "メディアを丁寧に味わい、脳をしっかり休ませられています。食卓ノースマホの習慣を大切に守りましょう。",
    "jaS": "「ひとつのことに向き合う時間が、夜の回復力を2倍にする。」",
    "jaL": [
      "スマホなしの食事時間を大切な日常ルールとして維持する。",
      "週1本、中断なしの映画や長編読書を楽しむ。",
      "家族や友人とも画面なしの食事時間を作ってみる。"
    ],
    "esT": "Monotarea consciente — Presencia plena y descanso real",
    "esD": "Disfrutas un estímulo a la vez y permites que tu mente descanse de verdad. Cuida tus comidas libres de pantallas.",
    "esS": "\"Estar presente hace que una noche común recargue el doble.\"",
    "esL": [
      "Mantén las comidas sin teléfono como regla base.",
      "Disfruta 1 película o lectura larga sin interrupciones cada semana.",
      "Propón cenas sin pantallas cuando compartas con otros."
    ],
    "ptT": "Monotarefa consciente — Presença inteira e descanso real",
    "ptD": "Você aproveita um estímulo por vez e deixa a mente descansar de verdade. Preserve suas refeições sem telas.",
    "ptS": "\"Estar presente faz uma noite comum recuperar o dobro.\"",
    "ptL": [
      "Mantenha refeições sem celular como limite fixo.",
      "Curta 1 filme ou leitura longa sem pausas por semana.",
      "Convide quem mora com você para jantares livres de telas."
    ],
    "deT": "Bewusster Monotasker — Tiefe Präsenz & echte Erholung",
    "deD": "Du genießt Medien bewusst und gönnst deinem Gehirn abends echte Pause. Schütze deine handyfreien Mahlzeiten.",
    "deS": "„Präsenz verdoppelt die Erholung jedes ganz normalen Abends.“",
    "deL": [
      "Behalte handyfreie Mahlzeiten als festen Schutzanker bei.",
      "Genieße wöchentlich 1 ungestörten Film oder langes Lesen.",
      "Lade Partner oder Freunde zu bildschirmfreien Abenden ein."
    ],
    "frT": "Mono-tâche maîtrisé — Présence calme et vrai repos du soir",
    "frD": "Vous savourez un moment à la fois et offrez un vrai répit à votre esprit. Préservez vos repas sans écran.",
    "frS": "« La pleine présence rend chaque soirée ordinaire deux fois plus réparatrice. »",
    "frL": [
      "Protégez vos repas sans téléphone comme une règle d’or.",
      "Savourez 1 film ou une longue lecture sans coupure par semaine.",
      "Proposez un dîner sans écran à vos proches de temps en temps."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_second_screen_v1";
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
      window.gtag('event', "second_screen_reset_complete", {
        tool_slug: "second-screen-multitasking-dopamine-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/second-screen-multitasking-dopamine-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "second-screen-multitasking-dopamine-reset",
        filename: "dopabrain-second-screen-multitasking-dopamine-reset-card.png",
        badge: "MEDIA MONOTASKING • SINGLE-SCREEN RESET",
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
