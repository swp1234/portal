/* AI Dependency & Cognitive Offloading Reset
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
    "title": "AI Dependency & Cognitive Offloading Reset | DopaBrain",
    "metaDesc": "Audit AI prompt fatigue and cognitive offloading locally, then build a 24-hour analog thinking sprint to sharpen original judgment.",
    "kicker": "2026–2027 COGNITIVE AGENCY • AI PROMPT FATIGUE RESET",
    "heroTitle": "AI Dependency & Cognitive Offloading Reset",
    "heroLead": "Opening an AI chat before finishing a single original thought? Measure cognitive offloading and build a 24-hour human thinking sprint locally.",
    "chip1": "5 Offloading Signals",
    "chip2": "24h Analog Sprint",
    "step1Badge": "STEP 1 • AUDIT AI COGNITIVE OFFLOADING (1 = INDEPENDENT, 5 = AUTO-PROMPTING)",
    "step1Title": "How often do you hand off first-pass thinking to AI right now?",
    "inputLabel": "Optional: One task I will draft offline for 10 min before prompting AI (100% local):",
    "ctaBtn": "Build My Human-Thinking Reset",
    "resultBadge": "STEP 2 • YOUR COGNITIVE AGENCY & ANALOG THINKING PLAN",
    "noteTitle": "My First-Draft Offline Anchor",
    "meterLabel": "Independent Thinking Agency",
    "scriptTitle": "10-Minute Human-First Rule (Use AI as Critic, Not Crutch)",
    "stepsTitle": "3 Moves to Rebuild Original Judgment & Memory Recall",
    "stickyTitle": "Want to anchor your long-term values beyond 2027 tools?",
    "stickySub": "Explore the free Future Self Continuity simulation",
    "stickyBtn": "Future Self →"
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
    "title": "AI 의존도·프롬프트 피로 & 인간 사고력 리셋 | DopaBrain",
    "metaDesc": "AI 과의존과 인지적 외주화(Cognitive Offloading) 신호를 점검하고 24시간 독자적 사고 회복 루틴을 만듭니다.",
    "kicker": "2026–2027 인지 주도권 · AI 프롬프트 피로 리셋",
    "heroTitle": "AI 의존도·프롬프트 피로 & 인간 사고력 리셋",
    "heroLead": "문장을 쓰거나 고민하기도 전에 습관적으로 AI 창부터 여시나요? 인지 외주화 신호 5가지를 점검하고 24시간 아날로그 사고 스프린트를 설계합니다.",
    "chip1": "5가지 인지 외주 신호",
    "chip2": "24시간 자력 사고",
    "step1Badge": "1단계 • AI 인지 외주화 점검 (1 = 주도적 사고, 5 = 자동 프롬프트 의존)",
    "step1Title": "지금 내 머리로 먼저 정리하기 전에 AI에게 바로 넘기는 빈도는?",
    "inputLabel": "선택: AI를 켜기 전 10분 먼저 손으로 초안을 잡을 작업 1가지 (100% 로컬):",
    "ctaBtn": "내 인간 사고력 리셋 플랜 보기",
    "resultBadge": "2단계 • 나의 인지 주도권 & 자력 사고 프로토콜",
    "noteTitle": "AI 전 10분 먼저 생각할 작업",
    "meterLabel": "독자적 사고 주도권 지수",
    "scriptTitle": "10분 인간 우선 규칙 (AI를 목발이 아닌 비평가로 쓰는 법)",
    "stepsTitle": "고유한 판단력과 기억 인출력을 되살리는 3단계 행동",
    "stickyTitle": "도구 너머 나만의 장기 방향과 가치관을 점검해 볼까요?",
    "stickySub": "무료 미래의 나 연속성 시뮬레이터 바로가기",
    "stickyBtn": "미래의 나 →"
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
    "title": "AI 依赖与提示词疲劳 · 独立思考重置 | DopaBrain",
    "metaDesc": "自查 AI 认知外包与提示词疲劳信号，在本地生成 24 小时独立思考恢复计划。",
    "kicker": "2026–2027 认知主权 • AI 依赖重置",
    "heroTitle": "AI 依赖与提示词疲劳 · 独立思考重置",
    "heroLead": "还没自己想完三句话就习惯打开 AI 框？测量 5 项认知外包信号，生成 24 小时人脑优先方案。",
    "chip1": "5 项外包信号",
    "chip2": "24 小时手写优先",
    "step1Badge": "第 1 步 • 评估 AI 认知外包程度（1 = 独立思考，5 = 高度依赖）",
    "step1Title": "你有多常把第一轮思考直接外包给 AI？",
    "inputLabel": "可选：打开 AI 前先手写 10 分钟草稿的一件事（100% 本地）：",
    "ctaBtn": "生成我的独立思考方案",
    "resultBadge": "第 2 步 • 你的认知主权恢复协议",
    "noteTitle": "我的手写优先锚点",
    "meterLabel": "独立思考掌控指数",
    "scriptTitle": "10 分钟人脑优先原则（让 AI 做审稿人而非拐杖）",
    "stepsTitle": "恢复原创判断与记忆提取的 3 个动作",
    "stickyTitle": "想进一步梳理 2027 年自己的长期价值方向吗？",
    "stickySub": "体验免费的“未来自我连续性”探索",
    "stickyBtn": "未来自我 →"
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
    "title": "AI依存・プロンプト疲れ＆思考力リセット | DopaBrain",
    "metaDesc": "AIへの思考丸投げ（認知的オフローディング）を自己点検し、24時間の自力思考リセット計画を作成します。",
    "kicker": "2026–2027 認知主権 • AIプロンプト疲れリセット",
    "heroTitle": "AI依存・プロンプト疲れ＆思考力リセット",
    "heroLead": "自分で1行考える前にすぐAIチャットを開いていませんか？認知の丸投げ度を測り、24時間の人間ファースト思考プランを作ります。",
    "chip1": "5つの丸投げサイン",
    "chip2": "24時間自力スプリント",
    "step1Badge": "STEP 1 • AI思考依存度を点検（1 = 自力中心、5 = 即AI任せ）",
    "step1Title": "最初の思考プロセスをどれくらいAIに委ねていますか？",
    "inputLabel": "任意：AIを開く前に10分だけ手書きで下書きすること（100%ローカル）：",
    "ctaBtn": "思考力リセットプランを作成",
    "resultBadge": "STEP 2 • あなたの認知主権・回復プロトコル",
    "noteTitle": "AI前に10分考えるマイ作業",
    "meterLabel": "自力思考ベースライン",
    "scriptTitle": "10分人間ファーストの原則（AIを杖ではなく壁打ち相手に）",
    "stepsTitle": "自分の判断力と記憶力を取り戻す3ステップ",
    "stickyTitle": "数年先の自分の価値観や優先軸も整理してみませんか？",
    "stickySub": "無料の「未来の自分」診断へ",
    "stickyBtn": "未来の自分 →"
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
    "title": "Reset de Dependencia de IA y Fatiga de Prompts | DopaBrain",
    "metaDesc": "Audita la descarga cognitiva excesiva hacia la IA de forma local y diseña un sprint analógico de 24 horas para recuperar tu criterio.",
    "kicker": "AGENCIA COGNITIVA • RESET DE FATIGA DE IA",
    "heroTitle": "Reset de Dependencia de IA y Fatiga de Prompts",
    "heroLead": "¿Abres un chat de IA antes de terminar una sola idea propia? Mide 5 señales de descarga cognitiva y activa un sprint humano de 24 horas.",
    "chip1": "5 señales clave",
    "chip2": "Sprint analógico 24h",
    "step1Badge": "PASO 1 • MIDE TU DESCARGA COGNITIVA EN IA (1 = CRITERIO PROPIO, 5 = PILOTO AUTOMÁTICO)",
    "step1Title": "¿Con qué frecuencia cedes el primer borrador mental a la IA?",
    "inputLabel": "Opcional: 1 tarea que bosquejaré 10 min en papel antes de abrir la IA (100% local):",
    "ctaBtn": "Crear mi reset de pensamiento propio",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE AGENCIA COGNITIVA",
    "noteTitle": "Mi ancla de primer borrador humano",
    "meterLabel": "Autonomía de pensamiento actual",
    "scriptTitle": "Regla de los 10 minutos humanos (IA como crítica, no muleta)",
    "stepsTitle": "3 pasos para reactivar criterio propio y memoria activa",
    "stickyTitle": "¿Quieres aclarar tus prioridades humanas a largo plazo?",
    "stickySub": "Explora el test gratuito de Tu Yo Futuro",
    "stickyBtn": "Yo Futuro →"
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
    "title": "Reset de Dependência de IA e Fadiga de Prompts | DopaBrain",
    "metaDesc": "Audite a terceirização cognitiva para IA no navegador e monte um sprint analógico de 24h para fortalecer seu pensamento autoral.",
    "kicker": "AUTONOMIA COGNITIVA • RESET DE FADIGA DE IA",
    "heroTitle": "Reset de Dependência de IA e Fadiga de Prompts",
    "heroLead": "Abrindo o chat de IA antes mesmo de concluir um pensamento próprio? Meça 5 sinais de terceirização mental e faça um sprint de 24h.",
    "chip1": "5 sinais mentais",
    "chip2": "Sprint analógico 24h",
    "step1Badge": "PASSO 1 • AUDITE SUA TERCEIRIZAÇÃO PARA IA (1 = AUTORAL, 5 = AUTOMÁTICO)",
    "step1Title": "Com que frequência você entrega o primeiro rascunho mental à IA?",
    "inputLabel": "Opcional: 1 tarefa que vou rascunhar 10 min no papel antes de abrir a IA (100% local):",
    "ctaBtn": "Montar meu reset de pensamento próprio",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE AUTONOMIA COGNITIVA",
    "noteTitle": "Meu rascunho humano de 10 minutos",
    "meterLabel": "Autonomia de raciocínio atual",
    "scriptTitle": "Regra dos 10 minutos humanos (IA como revisora, não muleta)",
    "stepsTitle": "3 passos para recuperar julgamento próprio e memória ativa",
    "stickyTitle": "Quer alinhar prioridades humanas de longo prazo?",
    "stickySub": "Faça o teste gratuito Eu do Futuro",
    "stickyBtn": "Eu do Futuro →"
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
    "title": "KI-Abhängigkeit & Prompt-Müdigkeit Reset | DopaBrain",
    "metaDesc": "Prüfe kognitives Offloading an KI-Chats lokal und baue einen 24h-Analog-Sprint für klares eigenes Urteilsvermögen.",
    "kicker": "KOGNITIVE SOUVERÄNITÄT • KI-DEPENDENCY-RESET",
    "heroTitle": "KI-Abhängigkeit & Prompt-Müdigkeit Reset",
    "heroLead": "Öffnest du einen KI-Chat, bevor ein eigener Gedanke fertig ist? Miss 5 Offloading-Signale und starte deinen 24h-Denk-Sprint.",
    "chip1": "5 Offloading-Signale",
    "chip2": "24h Analog-Sprint",
    "step1Badge": "SCHRITT 1 • KI-OFFLOADING PRÜFEN (1 = EIGENSTÄNDIG, 5 = AUTO-PROMPT)",
    "step1Title": "Wie oft gibst du das erste Nachdenken sofort an eine KI ab?",
    "inputLabel": "Optional: 1 Aufgabe, die ich 10 Min offline vor dem KI-Prompt skizziere (100 % lokal):",
    "ctaBtn": "Meinen Denk-Reset erstellen",
    "resultBadge": "SCHRITT 2 • DEIN PROTOKOLL FÜR EIGENES DENKEN",
    "noteTitle": "Mein Offline-Erstentwurf-Anker",
    "meterLabel": "Eigenständige Denk-Autonomie",
    "scriptTitle": "10-Minuten-Mensch-zuerst-Regel (KI als Kritiker, nicht Krücke)",
    "stepsTitle": "3 Schritte für starkes Urteilsvermögen & aktive Erinnerung",
    "stickyTitle": "Möchtest du deine langfristigen menschlichen Prioritäten klären?",
    "stickySub": "Kostenlosen Future-Self-Check öffnen",
    "stickyBtn": "Future Self →"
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
    "title": "Reset Dépendance IA & Fatigue de Prompts | DopaBrain",
    "metaDesc": "Mesurez votre délégation cognitive à l’IA localement et lancez un sprint analogique de 24h pour retrouver votre esprit critique.",
    "kicker": "AUTONOMIE COGNITIVE • RESET FATIGUE IA",
    "heroTitle": "Reset Dépendance IA & Fatigue de Prompts",
    "heroLead": "Vous ouvrez une IA avant même de formuler une première idée ? Mesurez 5 signaux de délégation cognitive et lancez un sprint de 24h.",
    "chip1": "5 signaux clés",
    "chip2": "Sprint analogique 24h",
    "step1Badge": "ÉTAPE 1 • MESUREZ LA DÉLÉGATION COGNITIVE (1 = AUTONOME, 5 = RÉFLEXE IA)",
    "step1Title": "À quelle fréquence confiez-vous le premier jet de réflexion à l’IA ?",
    "inputLabel": "Optionnel : 1 tâche que j’esquisse 10 min sur papier avant l’IA (100 % local) :",
    "ctaBtn": "Créer mon reset de pensée autonome",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE PENSÉE AUTONOME",
    "noteTitle": "Mon premier jet sans IA",
    "meterLabel": "Indice d’autonomie cognitive",
    "scriptTitle": "Règle des 10 minutes humaines (IA comme relectrice, pas béquille)",
    "stepsTitle": "3 actions pour réactiver jugement et mémoire active",
    "stickyTitle": "Envie de clarifier vos priorités humaines à long terme ?",
    "stickySub": "Découvrez le test gratuit Moi du Futur",
    "stickyBtn": "Moi du Futur →"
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
    "title": "Сброс ИИ-зависимости и усталости от промптов | DopaBrain",
    "heroTitle": "Сброс ИИ-зависимости и усталости от промптов",
    "heroLead": "Проверьте избыточное делегирование мышления ИИ и верните ясность ума за 24 часа.",
    "metaDesc": "Проверьте избыточное делегирование мышления ИИ и верните ясность ума за 24 часа."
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
    "title": "AI निर्भरता और प्रॉम्प्ट थकान रीसेट | DopaBrain",
    "heroTitle": "AI निर्भरता और प्रॉम्प्ट थकान रीसेट",
    "heroLead": "AI पर अत्यधिक निर्भरता जांचें और 24-घंटे के स्वतंत्र विचार स्प्रिंट से स्पष्टता वापस पाएं।",
    "metaDesc": "AI पर अत्यधिक निर्भरता जांचें और 24-घंटे के स्वतंत्र विचार स्प्रिंट से स्पष्टता वापस पाएं।"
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
    "title": "Reset Ketergantungan AI & Kelelahan Prompt | DopaBrain",
    "heroTitle": "Reset Ketergantungan AI & Kelelahan Prompt",
    "heroLead": "Audit ketergantungan AI berlebih dan pulihkan pemikiran mandiri dengan sprint analog 24 jam.",
    "metaDesc": "Audit ketergantungan AI berlebih dan pulihkan pemikiran mandiri dengan sprint analog 24 jam."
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
    "title": "YZ Bağımlılığı ve Prompt Yorgunluğu Sıfırlama | DopaBrain",
    "heroTitle": "YZ Bağımlılığı ve Prompt Yorgunluğu Sıfırlama",
    "heroLead": "Aşırı bilişsel devri ölçün ve 24 saatlik analog taslak sprintiyle özgün düşünceyi güçlendirin.",
    "metaDesc": "Aşırı bilişsel devri ölçün ve 24 saatlik analog taslak sprintiyle özgün düşünceyi güçlendirin."
  }
};

  var AXES = [
  {
    "id": "reflex_prompt",
    "en": "Blank-Page Reflex — Opening an AI chat before writing 3 rough bullet points yourself",
    "ko": "백지 반사 프롬프트 — 내 생각 3줄을 쓰기도 전에 AI 창부터 여는 습관",
    "zh": "空白页即问 AI — 还没自己写 3 条要点就先打开对话框",
    "ja": "白紙即プロンプト — 自分のメモ3行を書く前にAIを開いてしまう",
    "de": "Leeres-Blatt-Reflex — KI öffnen, bevor 3 eigene Stichpunkte stehen",
    "fr": "Réflexe page blanche — Ouvrir une IA avant d’écrire 3 idées propres",
    "es": "Reflejo ante página en blanco — Abrir la IA antes de anotar 3 ideas propias",
    "pt": "Reflexo da folha em branco — Abrir a IA antes de anotar 3 ideias próprias"
  },
  {
    "id": "prompt_fatigue",
    "en": "Prompt-Polishing Loop — Spending 20 minutes tweaking prompts for a 2-minute reply",
    "ko": "프롬프트 무한 수정 피로 — 2분이면 쓸 짧은 글도 프롬프트 다듬다 20분을 소비함",
    "zh": "提示词打磨疲劳 — 2 分钟能写完的回复却花 20 分钟反复改提示词",
    "ja": "プロンプト調整疲れ — 2分で書ける返信もプロンプト修正に20分かかる",
    "de": "Prompt-Feinschliff-Schleife — 20 Min prompten für eine 2-Minuten-Antwort",
    "fr": "Boucle de prompts — Passer 20 min à affiner un prompt pour un message court",
    "es": "Bucle de ajustar prompts — Pasar 20 min afinando un prompt para una respuesta breve",
    "pt": "Loop de ajustar prompts — Gastar 20 min refinando um prompt para resposta simples"
  },
  {
    "id": "recall_drop",
    "en": "Active Recall Erosion — Struggling to explain ideas aloud without checking chat history",
    "ko": "기억 인출 저하 — 채팅 기록을 다시 보지 않으면 방금 만든 내용도 말로 설명하기 어려움",
    "zh": "主动回忆下降 — 不翻聊天记录就很难口头复述刚做完的方案",
    "ja": "自力想起の低下 — チャット履歴を見返さないと要点を口頭で説明しにくい",
    "de": "Erinnerungsschwund — Ideen ohne Chat-Verlauf kaum frei erklären können",
    "fr": "Érosion du rappel — Difficulté à résumer à l’oral sans relire le fil IA",
    "es": "Erosión de memoria activa — Costar explicar ideas en voz alta sin mirar el chat",
    "pt": "Queda na memória ativa — Dificuldade de explicar ideias sem reler o histórico"
  },
  {
    "id": "voice_blur",
    "en": "Voice & Judgment Blur — Feeling unsure about your own tone until AI \"approves\" it",
    "ko": "고유 문체·판단력 흐림 — AI가 다듬어 주지 않으면 내 글·결정이 어색하게 느껴짐",
    "zh": "表达与判断模糊 — 未经 AI 润色或确认就不敢发出的不安全感",
    "ja": "自分の言葉への迷い — AIの添削を通さないと自分の文章や判断に自信が持てない",
    "de": "Stimmen-Unsicherheit — Eigene Texte wirken ohne KI-Check plötzlich unsicher",
    "fr": "Doute sur sa voix — Hésiter à envoyer un texte sans validation préalable de l’IA",
    "es": "Duda de criterio propio — Sentir inseguridad al enviar un texto sin revisión de IA",
    "pt": "Insegurança autoral — Duvidar do próprio tom até a IA revisar ou aprovar"
  },
  {
    "id": "offload_burnout",
    "en": "Synthetic Output Overload — Reading long AI walls of text leaves your brain oddly foggy",
    "ko": "생성 텍스트 과부하 — AI가 쏟아낸 긴 답을 읽고 나면 오히려 머리가 멍하고 피곤함",
    "zh": "合成信息过载 — 读完长篇 AI 输出后反而觉得脑雾和精神疲惫",
    "ja": "AI長文疲れ — AIが出力した長文を読み比べるだけで脳がぼんやり疲れる",
    "de": "Output-Überlastung — Lange KI-Textwände machen geistig müde statt klar",
    "fr": "Surcharge de texte IA — Lire de longs pavés générés laisse l’esprit embrumé",
    "es": "Saturación de respuestas largas — Leer muros de texto de IA te deja mentalmente espeso",
    "pt": "Excesso de texto gerado — Ler blocos longos de IA deixa a mente cansada"
  }
];

  var TIERS = {
  "low": {
    "enT": "High AI Offloading — Reclaim Your First-10-Minute Human Draft",
    "enD": "Delegating the very first spark weakens recall and sharpens prompt fatigue. Putting 10 offline minutes before every prompt restores clarity fast.",
    "enS": "\"I write 3 messy bullets from my own brain for 10 minutes before opening any AI window.\"",
    "enL": [
      "Draft your 3-bullet thesis on paper before touching an AI prompt.",
      "Write short everyday emails (<4 sentences) 100% manually today.",
      "Ask AI to challenge your draft instead of generating from zero."
    ],
    "koT": "AI 인지 외주화 고부하 — 첫 10분 내 생각 초안부터 되찾으세요",
    "koD": "첫 발상까지 매번 AI에 맡기면 기억 인출력과 프롬프트 피로가 동시에 커집니다. 프롬프트 전 10분 손메모가 가장 빠른 해독제입니다.",
    "koS": "\"나는 AI 창을 열기 전 10분 동안 내 머리로 거친 핵심 3줄을 먼저 적는다.\"",
    "koL": [
      "AI를 켜기 전 종이·메모장에 내 결론 3줄을 먼저 작성하세요.",
      "오늘 4줄 이하 짧은 메일·메시지는 100% 직접 작성해 보세요.",
      "백지 생성 대신 내 초안의 허점을 짚어달라고 요청하세요."
    ],
    "zhT": "高认知外包负荷 — 重启“AI 前 10 分钟手写初稿”规则",
    "zhD": "连第一轮思考都交给 AI 会削弱主动记忆并带来提示词疲劳。先手写 10 分钟能迅速恢复敏锐度。",
    "zhS": "“打开任何 AI 对话框前，我先用自己的大脑手写 3 条粗糙要点。”",
    "zhL": [
      "打开 AI 前先在纸上写下 3 条核心结论。",
      "今天 4 句话以内的日常邮件全部亲自撰写。",
      "让 AI 挑战你的草稿，而不是从零替你思考。"
    ],
    "jaT": "AI丸投げ高負荷 — まず「最初の10分は自力メモ」を取り戻そう",
    "jaD": "最初の発想までAIに委ねると想起力とプロンプト疲労が悪化します。AI前の10分下書きで思考の芯が戻ります。",
    "jaS": "「AIを開く前に、自分の頭で10分間だけ3つの要点をメモする。」",
    "jaL": [
      "AIを立ち上げる前に紙へ自分の結論を3行書く。",
      "4行以内の短い連絡は今日すべて自分の言葉で送る。",
      "ゼロ生成ではなく自分の下書きへの反論・改善点を尋ねる。"
    ],
    "esT": "Alta descarga cognitiva — Recupera los primeros 10 minutos sin IA",
    "esD": "Delegar la primera chispa debilita el recuerdo y aumenta la fatiga de prompts. Anotar 10 min en papel antes de consultar devuelve claridad.",
    "esS": "\"Antes de abrir la IA, escribo 3 ideas imperfectas desde mi propio criterio durante 10 minutos.\"",
    "esL": [
      "Anota 3 puntos propios en papel antes de escribir el primer prompt.",
      "Redacta hoy mensajes cortos (<4 líneas) 100% por tu cuenta.",
      "Pide a la IA que cuestione tu borrador en lugar de partir de cero."
    ],
    "ptT": "Alta terceirização cognitiva — Resgate os primeiros 10 min sem IA",
    "ptD": "Entregar a faísca inicial enfraquece a memória ativa e gera fadiga de prompts. Rascunhar 10 min offline devolve clareza.",
    "ptS": "\"Antes de abrir a IA, anoto 3 ideias imperfeitas da minha própria cabeça por 10 minutos.\"",
    "ptL": [
      "Escreva 3 tópicos no papel antes de digitar qualquer prompt.",
      "Envie mensagens curtas (<4 linhas) hoje 100% no seu estilo.",
      "Peça à IA para revisar seu rascunho em vez de criar do zero."
    ],
    "deT": "Hohes KI-Offloading — Hol dir die ersten 10 Minuten selbst zurück",
    "deD": "Wer selbst den ersten Funken delegiert, verliert Erinnerungsschärfe. 10 Minuten Offline-Skizze vor jedem Prompt stellen Klarheit wieder her.",
    "deS": "„Ich schreibe 10 Minuten lang 3 eigene Stichpunkte auf Papier, bevor ich ein KI-Fenster öffne.“",
    "deL": [
      "Skizziere 3 eigene Kernaussagen auf Papier vor dem ersten Prompt.",
      "Schreibe kurze Nachrichten (<4 Sätze) heute komplett selbst.",
      "Nutze KI als kritischen Gegenleser für deinen Entwurf statt als Startmotor."
    ],
    "frT": "Forte délégation cognitive — Reprenez vos 10 premières minutes humaines",
    "frD": "Déléguer la toute première étincelle fatigue le jugement. Poser 10 minutes hors ligne avant chaque prompt restaure vite la clarté.",
    "frS": "« J’écris 3 idées brutes de ma propre tête pendant 10 minutes avant d’ouvrir toute IA. »",
    "frL": [
      "Notez 3 points personnels sur papier avant votre premier prompt.",
      "Rédigez vos messages courts (<4 phrases) 100 % à la main aujourd’hui.",
      "Demandez à l’IA de critiquer votre brouillon plutôt que de partir de zéro."
    ]
  },
  "mid": {
    "enT": "Balanced Hybrid Zone — Tighten Your \"AI-as-Editor\" Boundary",
    "enD": "You still think independently, though prompt loops occasionally drain your attention. Keep human judgment in the driver’s seat.",
    "enS": "\"Human starts, AI pressure-tests, human decides and signs off.\"",
    "enL": [
      "Batch routine prompt work into one 20-minute afternoon window.",
      "Summarize one meeting or article purely from memory daily.",
      "Cap prompt iterations at 2 tries before finishing it yourself."
    ],
    "koT": "균형 잡힌 하이브리드 구간 — \"AI는 편집자\" 경계를 선명히 하세요",
    "koD": "독자적 사고력은 유지되고 있으나 간혹 프롬프트 수정 루프가 집중력을 깎습니다. 시작과 마무리는 인간이 쥐세요.",
    "koS": "\"인간이 시작하고, AI가 검증하며, 인간이 최종 문장을 결정한다.\"",
    "koL": [
      "단순 프롬프트 작업은 오후 20분 한 블록에 몰아 처리하세요.",
      "하루 1번은 회의·글 내용을 기억에만 의존해 3줄로 요약하세요.",
      "프롬프트 재요청은 최대 2회로 제한하고 직접 마무리하세요."
    ],
    "zhT": "混合平衡区 — 明确“AI 仅作编辑”的协作边界",
    "zhD": "你保持着良好的判断力，只是偶尔会陷入多轮调优消耗。把起稿和定稿权留在自己手里。",
    "zhS": "“人脑定方向，AI 做压力测试，人脑做最终拍板。”",
    "zhL": [
      "将日常杂项提示词集中到下午一个 20 分钟窗口处理。",
      "每天凭记忆口头或手写总结 1 篇文章或会议。",
      "提示词最多迭代 2 轮，超过即亲自收尾。"
    ],
    "jaT": "バランス型ハイブリッド — 「AIは編集者」の境界線を明確に",
    "jaD": "自力思考は保たれていますが、時々プロンプト調整で消耗しがちです。起案と最終判断は自分が握りましょう。",
    "jaS": "「人間が起案し、AIが検証し、人間が最終決定する。」",
    "jaL": [
      "定型プロンプト作業は午後の20分枠にまとめる。",
      "1日1回、メモを見ずに記事や会議を3行で要約する。",
      "プロンプトのやり直しは2回までにして自力で仕上げる。"
    ],
    "esT": "Zona híbrida equilibrada — Afina el límite de \"IA como editora\"",
    "esD": "Mantienes criterio propio, aunque algunos bucles de ajuste cansan tu foco. Conserva el arranque y el cierre en tus manos.",
    "esS": "\"Yo inicio, la IA cuestiona, yo decido y firmo el resultado.\"",
    "esL": [
      "Agrupa consultas rutinarias de IA en un bloque de 20 min por la tarde.",
      "Resume un artículo o reunión de memoria cada día.",
      "Limita los reintentos de prompt a 2 antes de cerrarlo tú mismo."
    ],
    "ptT": "Zona híbrida equilibrada — Reforce o limite \"IA como revisora\"",
    "ptD": "Seu raciocínio segue ativo, mas ciclos extras de prompt ainda drenam foco. Mantenha o início e a palavra final com você.",
    "ptS": "\"Eu começo, a IA testa argumentos, eu decido e finalizo.\"",
    "ptL": [
      "Agrupe tarefas rotineiras de IA em uma janela de 20 min à tarde.",
      "Resuma um texto ou reunião de memória todo dia.",
      "Limite ajustes de prompt a 2 tentativas antes de concluir sozinho."
    ],
    "deT": "Ausgewogene Hybrid-Zone — Schärfe die Grenze „KI als Lektor“",
    "deD": "Du denkst eigenständig, verlierst aber gelegentlich Fokus in Prompt-Schleifen. Start und Endentscheidung bleiben bei dir.",
    "deS": "„Der Mensch startet, die KI prüft auf Lücken, der Mensch entscheidet.“",
    "deL": [
      "Bündele Routine-Prompts in ein festes 20-Minuten-Fenster am Nachmittag.",
      "Fasse täglich einen Artikel oder ein Meeting frei aus dem Kopf zusammen.",
      "Begrenze Prompt-Schleifen auf maximal 2 Versuche."
    ],
    "frT": "Zone hybride équilibrée — Affinez la règle « IA en relectrice »",
    "frD": "Votre pensée autonome reste solide, même si quelques boucles de prompts fatiguent votre attention. Gardez la main au départ et à la fin.",
    "frS": "« L’humain lance, l’IA challenge, l’humain tranche et signe. »",
    "frL": [
      "Regroupez les prompts routiniers dans un créneau de 20 min l’après-midi.",
      "Résumez un article ou une réunion de mémoire chaque jour.",
      "Limitez-vous à 2 itérations de prompt avant de finaliser vous-même."
    ]
  },
  "high": {
    "enT": "Strong Cognitive Agency — Original Judgment Leads the Workflow",
    "enD": "You treat AI as leverage rather than a substitute for thinking. Protect deep offline reading and handwritten synthesis.",
    "enS": "\"Tools accelerate execution; unassisted thinking keeps my voice unmistakably mine.\"",
    "enL": [
      "Keep 1 weekly analog deep-thinking hour (notebook + pen only).",
      "Write key strategic memos offline before AI review.",
      "Share one unedited human insight with your team or audience weekly."
    ],
    "koT": "높은 인지 주도권 — 독자적 판단력이 도구를 이끌고 있습니다",
    "koD": "AI를 대체재가 아닌 지렛대로 건강하게 활용하고 있습니다. 오프라인 깊은 독서와 손메모 습관을 계속 지키세요.",
    "koS": "\"도구는 속도를 높여줄 뿐, 독자적 사고가 내 고유한 목소리를 지킨다.\"",
    "koL": [
      "주 1회 노트와 펜만 쓰는 1시간 아날로그 사색 시간을 지키세요.",
      "중요한 전략 문서는 오프라인 초안 완성 후 AI 검토만 받으세요.",
      "매주 AI 수정 없는 순수한 내 관점 1가지를 글이나 대화로 나누세요."
    ],
    "zhT": "强认知主权 — 原创判断主导你的工作流",
    "zhD": "你把 AI 当作杠杆而非思维替代品。继续保护深度纸质阅读与手写整合习惯。",
    "zhS": "“工具提升执行速度，独立思考守住我独一无二的声音。”",
    "zhL": [
      "每周保持 1 小时纯纸笔深度思考时间。",
      "关键决策文档先在离线状态完成初稿。",
      "每周输出一条未经 AI 改写的真实个人洞见。"
    ],
    "jaT": "高い認知主権 — 自分の判断軸がツールを導いています",
    "jaD": "AIを思考の代替ではなくレバレッジとして健全に使いこなせています。アナログ読書と手書き整理を守り続けましょう。",
    "jaS": "「ツールは実行を加速させ、自力思考が自分だけの声を守る。」",
    "jaL": [
      "週1回、ノートとペンだけの1時間アナログ思考枠を保つ。",
      "重要な方針メモはオフラインで仕上げてからAIにチェックさせる。",
      "週に1つ、AI未編集の自分の言葉をチームや発信に載せる。"
    ],
    "esT": "Fuerte agencia cognitiva — Tu criterio propio lidera el flujo",
    "esD": "Usas la IA como palanca y no como sustituto mental. Protege tus horas de lectura profunda y síntesis escrita a mano.",
    "esS": "\"Las herramientas aceleran la ejecución; pensar sin muletas mantiene intacta mi voz.\"",
    "esL": [
      "Mantén 1 hora semanal de pensamiento analógico solo con cuaderno y lápiz.",
      "Redacta memos clave sin conexión antes de pedir revisión.",
      "Comparte cada semana una reflexión tuya sin editar por IA."
    ],
    "ptT": "Forte autonomia cognitiva — Seu julgamento lidera o fluxo",
    "ptD": "Você usa a IA como alavanca sem abrir mão do próprio raciocínio. Proteja sua leitura profunda e síntese em papel.",
    "ptS": "\"Ferramentas aceleram a entrega; pensar sem muletas mantém minha voz autêntica.\"",
    "ptL": [
      "Preserve 1 hora semanal de reflexão analógica só com papel e caneta.",
      "Escreva memorandos estratégicos offline antes de pedir revisão.",
      "Publique ou compartilhe toda semana um insight 100% autoral."
    ],
    "deT": "Starke kognitive Souveränität — Eigenes Urteil führt den Workflow",
    "deD": "Du nutzt KI als Hebel statt als Denkersatz. Schütze weiterhin tiefes Offline-Lesen und handschriftliche Synthese.",
    "deS": "„Tools beschleunigen Umsetzung; freies Denken bewahrt meine eigene Stimme.“",
    "deL": [
      "Halte wöchentlich 1 Stunde reines Papier-und-Stift-Denken frei.",
      "Entwirf wichtige Memos offline vor der KI-Prüfung.",
      "Teile jede Woche eine unredigierte eigene Perspektive."
    ],
    "frT": "Forte autonomie cognitive — Votre jugement dirige l’outil",
    "frD": "Vous utilisez l’IA comme levier sans déléguer votre réflexion. Protégez la lecture longue et l’écriture manuscrite.",
    "frS": "« Les outils accélèrent l’exécution ; penser sans béquille préserve ma voix propre. »",
    "frL": [
      "Gardez 1 heure hebdomadaire de réflexion sur carnet papier uniquement.",
      "Rédigez vos notes clés hors ligne avant relecture.",
      "Partagez chaque semaine une idée 100 % écrite de votre main."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_ai_prompt_fatigue_v1";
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
      window.gtag('event', "ai_prompt_fatigue_complete", {
        tool_slug: "ai-prompt-fatigue-human-thinking-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/ai-prompt-fatigue-human-thinking-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "ai-prompt-fatigue-human-thinking-reset",
        filename: "dopabrain-ai-prompt-fatigue-human-thinking-reset-card.png",
        badge: "2026–2027 COGNITIVE AGENCY • AI PROMPT FATIGUE RESET",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#38bdf8"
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
