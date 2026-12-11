/* Study & Reading Note-Overload Active Recall Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Study & Reading Note-Overload Active Recall Reset | DopaBrain",
    "metaDesc": "Highlighting 80% of every textbook page yet drawing a blank on exam day? Audit 5 passive-study illusions locally and switch to a fast 3-Question Active Recall loop.",
    "kicker": "LEARNING CLARITY • STUDY NOTE-OVERLOAD & ACTIVE RECALL RESET",
    "heroTitle": "Study & Reading Note-Overload Active Recall Reset",
    "heroLead": "Highlighting 80% of every textbook page yet drawing a blank on exam day? Audit 5 passive-study illusions locally and switch to a fast 3-Question Active Recall loop.",
    "chip1": "5 Passive Illusions",
    "chip2": "3-Question Recall Loop",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PASSIVE-STUDY TRAPS (1 = ACTIVE, 5 = PASSIVE RE-READING)",
    "step1Title": "What makes hours of studying vanish before test day?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE concept I will close my book and explain in 3 plain sentences today (100% local):",
    "ctaBtn": "Build My Active Recall Study Loop",
    "resultBadge": "STEP 2 • YOUR HIGH-RETENTION ACTIVE RECALL PROTOCOL",
    "noteTitle": "My Closed-Book Teach-Back Topic",
    "meterLabel": "Retention Efficiency",
    "scriptTitle": "Feynman 3-Question Closed-Book Prompt",
    "stepsTitle": "3 Evidence-Based Study Shifts (Dunlosky et al.) That Double Recall",
    "stickyTitle": "Run a 20-min study + 5-min closed-book recall block right now.",
    "stickySub": "Launch Free Study Pomodoro Timer",
    "stickyBtn": "Start Study Sprint →",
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
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "필기·하이라이트 과부하 탈출 & 3질문 능동 회상(Active Recall) 리셋 | DopaBrain",
    "metaDesc": "교재 80%에 형광펜을 칠하고 필기만 쌓았는데 정작 시험·면접에서 기억이 안 나시나요? 5가지 수동 학습 착각을 점검하고 3질문 능동 회상 루프로 학습 효율을 2배 높이세요.",
    "kicker": "학습 효율 · 필기 과부하 탈출 & 3질문 능동 회상(Active Recall) 리셋",
    "heroTitle": "필기·하이라이트 과부하 탈출 & 3질문 능동 회상(Active Recall) 리셋",
    "heroLead": "교재 80%에 형광펜을 칠하고 필기만 쌓았는데 정작 시험·면접에서 기억이 안 나시나요? 5가지 수동 학습 착각을 점검하고 3질문 능동 회상 루프로 학습 효율을 2배 높이세요.",
    "chip1": "5가지 수동 착각",
    "chip2": "3질문 능동 회상",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 수동 학습·필기 과부하 습관 점검 (1 = 능동 회상, 5 = 단순 재독)",
    "step1Title": "몇 시간을 공부해도 머리에 잘 남지 않게 만드는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 책을 덮고 나만의 쉬운 말 3문장으로 설명해 볼 핵심 개념 1가지 (100% 로컬):",
    "ctaBtn": "내 능동 회상 학습 루프 보기",
    "resultBadge": "2단계 • 기억 유지율을 높이는 능동 회상 프로토콜",
    "noteTitle": "책 덮고 3문장 설명할 개념",
    "meterLabel": "기억 정착 효율도",
    "scriptTitle": "파인만 3질문 백지 복습 프레임",
    "stepsTitle": "학습 심리학이 검증한 기억력 2배 3단계 전환",
    "stickyTitle": "20분 학습 + 5분 책 덮고 백지 복습 블록을 바로 시작해 볼까요?",
    "stickySub": "무료 학습 뽀모도로 타이머 열기",
    "stickyBtn": "학습 스프린트 →",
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
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "学习笔记囤积与假性掌握主动回忆重置 | DopaBrain",
    "heroTitle": "学习笔记囤积与假性掌握主动回忆重置",
    "heroLead": "工整抄写与重复通读常制造“我懂了”的幻觉。在本地评估5大学习低效习惯，立即切换成20分钟输入+5分钟闭卷提取的科学复习表。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "荧光笔画满整页、笔记抄得很工整却考前全忘光？本地诊断5大假性学习陷阱，用20/5闭卷费曼回忆法与1-3-7间隔重塑真掌握。",
    "kicker": "高效学习 • 告别低效抄写转向主动提取",
    "chip1": "5大假性学习源",
    "chip2": "20/5 主动回忆",
    "step1Badge": "第 1 步 • 评估目前学习的被动输入比例（1 = 主动提取，5 = 纯抄读）",
    "step1Title": "是什么让你的笔记本越写越厚，合上书脑子却是一片空白？",
    "step1Sub": "回答仅存在当前浏览器本地，助力制定科学复习节拍。",
    "inputLabel": "选填：我待会要挑战合上书讲清的那1个概念（100%本地）：",
    "ctaBtn": "生成我的主动回忆重置计划",
    "resultBadge": "第 2 步 • 你的闭卷提取与间隔复习方案",
    "noteTitle": "本次挑战的核心概念",
    "meterLabel": "记忆提取巩固效率",
    "scriptTitle": "合上书本前的3个费曼自测问题",
    "stepsTitle": "用20/5主动提取打破“看得懂却想不起”的3个转变",
    "stickyTitle": "准备开启25分钟（20学习+5闭卷默写）计时吗？",
    "stickySub": "打开免费番茄专注计时器节奏化学习",
    "stickyBtn": "25分钟学习 →"
  },
  "ja": {
    "title": "ノート詰め込み卒業＆アクティブリコール学習リセット | DopaBrain",
    "heroTitle": "ノート過多リセット＆アクティブリコール設計",
    "heroLead": "何度も読み返す作業は「理解した錯覚」を生みます。5つの受動学習クセをローカルで診断し、20分インプット＋5分本閉じ想起＋間隔復習へ切り替えます。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "マーカーだらけの綺麗なノートを作ったのに思い出せない？5つの「分かったつもり学習」をローカル点検し、20/5白紙想起＋1-3-7日反復に切り替えます。",
    "kicker": "学習科学 • インプット過多から想起学習へ",
    "chip1": "5つの学習罠",
    "chip2": "20/5 想起法",
    "step1Badge": "STEP 1 • 受動的な詰め込み度を評価（1 = 想起中心、5 = 書き写し中心）",
    "step1Title": "ノートは増えるのに本番で思い出せない原因は何ですか？",
    "step1Sub": "回答と学習テーマはブラウザ内にのみ保存され、外部に送信されません。",
    "inputLabel": "任意：このあと本を閉じて自分の言葉で説明してみる1テーマ（100% ローカル）：",
    "ctaBtn": "想起学習プランを作成する",
    "resultBadge": "STEP 2 • 20/5クローズドブック記憶定着プロトコル",
    "noteTitle": "本閉じアウトプットの対象",
    "meterLabel": "能動的記憶定着スコア",
    "scriptTitle": "本を閉じたあとに自分に投げる3つの問い",
    "stepsTitle": "「見れば分かる」を「自力で引き出せる」に変える3ステップ",
    "stickyTitle": "25分タイマー（20分理解＋5分白紙テスト）で学習を始めますか？",
    "stickySub": "無料のポモドーロ集中タイマーを開く",
    "stickyBtn": "25分学習 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Reinicio de Estudio y Recuerdo Activo Sin Subrayar Todo | DopaBrain",
    "heroTitle": "Reinicio de Sobrecarga de Apuntes y Recuerdo Activo al Estudiar",
    "heroLead": "¿Llenas páginas de rotulador fosforescente pero olvidas todo el día del examen? Audita 5 ilusiones pasivas en local y aplica el método 20/5 de Recuerdo Activo.",
    "metaDesc": "¿Subrayas el 80 % del libro y luego quedas en blanco en el examen? Audita 5 ilusiones de estudio pasivo en local y usa el bucle rápido de 3 Preguntas de Recuerdo Activo.",
    "kicker": "CLARIDAD DE APRENDIZAJE • RECUERDO ACTIVO",
    "chip1": "5 Ilusiones Pasivas",
    "chip2": "Bucle 3 Preguntas",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS TRAMPAS DE ESTUDIO PASIVO (1 = ACTIVO, 5 = SOLO RELEER)",
    "step1Title": "¿Qué hace que horas de estudio se evaporen antes del examen?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: El ÚNICO concepto que explicaré hoy a libro cerrado en 3 frases simples (100 % local):",
    "ctaBtn": "Crear mi Bucle de Estudio por Recuerdo Activo",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RECUERDO ACTIVO DE ALTA RETENCIÓN",
    "noteTitle": "Mi Concepto para Explicar a Libro Cerrado",
    "meterLabel": "Eficiencia de Retención",
    "scriptTitle": "Guía Feynman de 3 Preguntas a Libro Cerrado",
    "stepsTitle": "3 Cambios Con Base Científica (Dunlosky et al.) Que Duplican el Recuerdo",
    "stickyTitle": "Haz ya un bloque de 20 min de estudio + 5 min a libro cerrado.",
    "stickySub": "Abrir Temporizador Pomodoro de Estudio",
    "stickyBtn": "Bloque Estudio →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Reset de Sobrecarga de Resumos e Recordação Ativa | DopaBrain",
    "heroTitle": "Reset de Excesso de Anotações e Recordação Ativa nos Estudos",
    "heroLead": "Gasta horas pintando apostilas e copiando slides, mas trava na hora da prova? Identifique 5 ilusões passivas localmente e aplique o ciclo 20/5 de Recordação Ativa.",
    "metaDesc": "Marca-texto em 80 % da página e ainda dá branco no dia da prova? Audite 5 ilusões do estudo passivo localmente e aplique o ciclo de Recordação Ativa.",
    "kicker": "CLAREZA NO ESTUDO • RECORDAÇÃO ATIVA",
    "chip1": "5 Ilusões Passivas",
    "chip2": "Ciclo 3 Perguntas",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS HÁBITOS PASSIVOS DE ESTUDO (1 = ATIVO, 5 = SÓ RELER)",
    "step1Title": "O que faz horas de estudo evaporarem antes da prova?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: O ÚNICO conceito que vou explicar hoje de livro fechado em 3 frases simples (100 % local):",
    "ctaBtn": "Montar Ciclo de Recordação Ativa",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ALTA RETENÇÃO POR RECORDAÇÃO ATIVA",
    "noteTitle": "Meu Tópico para Explicar Sem Olhar",
    "meterLabel": "Eficiência de Retenção",
    "scriptTitle": "Roteiro Feynman de 3 Perguntas Sem Consultar",
    "stepsTitle": "3 Viradas Científicas (Dunlosky et al.) Que Dobram a Retenção",
    "stickyTitle": "Rode agora um bloco de 20 min de estudo + 5 min de livro fechado.",
    "stickySub": "Abrir Timer Pomodoro Gratuito para Estudos",
    "stickyBtn": "Sprint Estudo →"
  },
  "de": {
    "title": "Notizen-Flut stoppen: Active-Recall-Lernreset | DopaBrain",
    "heroTitle": "Notizen-Overload & Active-Recall-Lernreset",
    "heroLead": "Wiederlesen erzeugt nur die Illusion von Wissen. Analysiere 5 passive Lerngewohnheiten lokal und steige auf 20 Min. Input + 5 Min. Abruf ohne Buch um.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Alles bunt markiert und sauber abgeschrieben, aber in der Prüfung wieder vergessen? Prüfe 5 Schein-Lernfallen lokal für 20/5 Active Recall & 1-3-7-Wiederholung.",
    "kicker": "LERNSCIENCE • ACTIVE RECALL STATT ABSCHREIBEN",
    "chip1": "5 Lern-Illusionen",
    "chip2": "20/5 Active Recall",
    "step1Badge": "SCHRITT 1 • PASSIVES LERNEN PRÜFEN (1 = AKTIV, 5 = PASSIV)",
    "step1Title": "Warum füllen sich deine Notizen, während das Wissen kaum hängen bleibt?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Das EINE Konzept, das ich gleich ohne Buch erkläre (100 % lokal):",
    "ctaBtn": "Meinen Active-Recall-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 20/5-ABRUF- UND INTERVALL-PROTOKOLL",
    "noteTitle": "Mein nächstes Abruf-Konzept",
    "meterLabel": "Abruf- & Behaltensstärke",
    "scriptTitle": "3 Leitfragen nach dem Zuklappen des Buchs",
    "stepsTitle": "3 Schritte vom Wiederlesen zum echten Erinnern",
    "stickyTitle": "25-Minuten-Block (20 Min. Input + 5 Min. freier Abruf) starten?",
    "stickySub": "Kostenlosen Pomodoro-Timer öffnen",
    "stickyBtn": "25m Lernblock →"
  },
  "fr": {
    "title": "Sortir de la Surcharge de Notes : Reset Rappel Actif | DopaBrain",
    "heroTitle": "Surcharge de Notes & Reset Rappel Actif",
    "heroLead": "Relire donne l’illusion de maîtriser. Auditez 5 habitudes passives en local pour passer au cycle 20 min d’étude + 5 min à livre fermé et espacement 1-3-7 jours.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Fiches impeccables et surlignages à gogo, mais trou noir le jour J ? Auditez 5 illusions d’apprentissage en local pour adopter le rappel actif 20/5.",
    "kicker": "SCIENCE D’APPRENTISSAGE • RAPPEL ACTIF",
    "chip1": "5 pièges d’étude",
    "chip2": "Cycle 20/5 actif",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA PASSIVITÉ (1 = RAPPEL ACTIF, 5 = RECOPIE)",
    "step1Title": "Qu’est-ce qui remplit vos cahiers sans ancrer durablement la mémoire ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Le concept que je vais réexpliquer livre fermé juste après (100 % local) :",
    "ctaBtn": "Créer mon protocole de rappel actif",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ANCRAGE 20/5 LIVRE FERMÉ",
    "noteTitle": "Concept ciblé pour le rappel",
    "meterLabel": "Solidité de mémorisation",
    "scriptTitle": "3 questions de Feynman à livre fermé",
    "stepsTitle": "3 bascules pour transformer la lecture en maîtrise durable",
    "stickyTitle": "Lancer un bloc de 25 min (20 min lecture + 5 min restitution) ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Bloc 25m →"
  },
  "ru": {
    "title": "Сброс перегрузки конспектами и активное припоминание | DopaBrain",
    "heroTitle": "Сброс перегрузки конспектами и активное припоминание",
    "heroLead": "Замените пассивное перечитывание циклом 20/5 с закрытой книгой и интервалами 1-3-7.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "स्टडी नोट ओवरलोड और एक्टिव रिकॉल रीसेट | DopaBrain",
    "heroTitle": "स्टडी नोट ओवरलोड और एक्टिव रिकॉल रीसेट",
    "heroLead": "निष्क्रिय हाइलाइटिंग छोड़कर 20/5 क्लोज्ड-बुक रिकॉल और 1-3-7 स्पेसिंग अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Kebanyakan Catatan & Active Recall 20/5 | DopaBrain",
    "heroTitle": "Reset Kebanyakan Catatan & Active Recall 20/5",
    "heroLead": "Ganti kebiasaan stabilo pasif dengan siklus 20 menit belajar + 5 menit ingat tanpa melihat buku.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Ders Notu Yükü ve Aktif Hatırlama (Active Recall) Sıfırlama | DopaBrain",
    "heroTitle": "Ders Notu Yükü ve Aktif Hatırlama (Active Recall) Sıfırlama",
    "heroLead": "Pasif tekrar yerine 20/5 kapalı kitap hatırlama ve 1-3-7 aralıklı tekrara geçin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "neon_highlighting",
    "en": "Rainbow Highlighting — Painting entire paragraphs yellow while on mental autopilot",
    "ko": "형광펜 도배 — 내용 이해보다 습관적으로 문단 전체에 밑줄만 긋고 지나감",
    "zh": "看书用荧光笔一路划到底，整页都是重点等于没重点",
    "ja": "蛍光ペンでページ全体を塗りつぶして満足してしまう",
    "de": "Halbe Seiten bunt markieren — alles wirkt wichtig, nichts sticht heraus",
    "fr": "Surligner des pages entières sans hiérarchiser l’essentiel",
    "es": "Subrayado arcoíris — Pintar párrafos enteros en amarillo en piloto automático",
    "pt": "Marca-texto arco-íris — Pintar parágrafos inteiros no piloto automático"
  },
  {
    "id": "verbatim_copying",
    "en": "Pretty Verbatim Copying — Spending hours transcribing slides word-for-word instead of testing memory",
    "ko": "예쁜 베끼기 필기 — 머리로 떠올리기보다 슬라이드를 예쁘게 옮겨 적는 데 시간을 다 씀",
    "zh": "把原文一字不改抄成精致漂亮笔记，大脑却没动过脑筋",
    "ja": "教科書を綺麗に丸写しするだけで頭を使っていない",
    "de": "Schönes wörtliches Abschreiben ohne eigenes Durchdenken",
    "fr": "Recopier mot à mot au propre sans reformuler ni tester sa compréhension",
    "es": "Copiado literal bonito — Pasar horas transcribiendo diapositivas sin ponerte a prueba",
    "pt": "Cópia fiel bonita — Passar horas transcrevendo slides sem testar a memória"
  },
  {
    "id": "familiarity_illusion",
    "en": "Re-Reading Familiarity Illusion — Confusing \"this looks familiar\" with \"I can retrieve this cold\"",
    "ko": "익숙함의 착각 — 눈으로 다시 읽으며 \"아는 것 같다\"고 착각하고 시험에서 막힘",
    "zh": "反反复复重读同一章，越看越眼熟就误以为已经彻底记住",
    "ja": "同じ箇所を何度も読み返して「見覚え」を「理解」と錯覚する",
    "de": "Vertrautheits-Illusion durch wiederholtes Lesen („Kenn ich schon“)",
    "fr": "Illusion de maîtrise par relecture répétée (« je reconnais donc je sais »)",
    "es": "Ilusión de familiaridad al releer — Confundir «esto me suena» con «lo sé explicar en frío»",
    "pt": "Ilusão da releitura — Confundir «isso parece familiar» com «consigo explicar sem colar»"
  },
  {
    "id": "marathon_cramming",
    "en": "Single-Night Cramming — Studying 6 hours once instead of 3 short spaced sessions across a week",
    "ko": "벼락치기 몰아 공부 — 3일에 나누어 복습하지 않고 하루에 6시간 몰아 봐서 금방 휘발됨",
    "zh": "临近截止前连熬几个小时死记硬背，过两天几乎全部清零",
    "ja": "一夜漬けの丸暗記に頼り、数日後にはほとんど抜け落ちる",
    "de": "Stundenlanges Pauken am Stück statt verteilter Intervalle",
    "fr": "Bachotage marathon de dernière minute aussitôt oublié",
    "es": "Maratón de una sola noche — Estudiar 6 h seguidas en vez de 3 sesiones cortas espaciadas",
    "pt": "Maratona de véspera — Estudar 6h de uma vez em vez de 3 sessões curtas espaçadas"
  },
  {
    "id": "zero_blank_sheet",
    "en": "Never Closing the Book — Avoiding the slight discomfort of testing yourself from a blank page",
    "ko": "백지 테스트 회피 — 기억이 안 나는 약간의 불편함을 피해 늘 교재를 펼친 채로만 봄",
    "zh": "合上书拿白纸自测太有挫败感，所以从不尝试闭卷复述",
    "ja": "思い出せないストレスを避けて、白紙に書き出すテストをしない",
    "de": "Kein geschlossenes Blatt: Selbsttest wird wegen Mühe vermieden",
    "fr": "Éviter la feuille blanche à livre fermé par peur du trou de mémoire",
    "es": "No cerrar nunca el libro — Evitar la incomodidad leve de responder en hoja en blanco",
    "pt": "Nunca fechar o livro — Evitar o desconforto leve de se testar numa folha em branco"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Passive Illusion — Swap Re-Reading for the 20/5 Closed-Book Recall Loop & 1-3-7 Spacing",
      "D": "Dunlosky’s landmark meta-analysis of 10 study methods ranked highlighting and re-reading among the LOWEST utility techniques, while Practice Testing (Active Recall) and Distributed Practice (Spaced Repetition) ranked HIGHEST across every age and subject.",
      "S": "\"Close the book now: 1) What is the core idea in 1 plain sentence? 2) Why does it matter or work? 3) Give 1 concrete example—then peek ONLY to fill gaps.\"",
      "L": [
        "After every 20 minutes of reading/lecture, close all notes for 5 minutes and scribble everything you recall onto a scrap sheet.",
        "Convert slide headings into Questions in your margin instead of copying bullet answers verbatim.",
        "Review your hardest 3 questions on Day 1, Day 3, and Day 7 (takes 5 minutes each and locks long-term memory)."
      ]
    },
    "ko": {
      "T": "수동 학습 높음 — 단순 재독을 멈추고 \"20분 학습 + 5분 책 덮고 3질문 복습\"과 1-3-7 간격 복습으로 전환하세요",
      "D": "던로스키(Dunlosky)의 대규모 학습법 메타분석에서 형광펜·재독은 최하위 효율로, 스스로 인출하는 \"능동 회상(Practice Testing)\"과 \"간격 복습(Spaced Practice)\"이 최상위 효율로 입증되었습니다.",
      "S": "\"지금 책을 덮고 답해 보세요: 1) 핵심 개념을 초등학생도 알게 1줄로? 2) 왜/어떻게 작동하나? 3) 구체적 예시 1가지는? 막힌 부분만 펼쳐서 보완합니다.\"",
      "L": [
        "20분 읽기·강의마다 5분간 책을 덮고 기억나는 핵심을 연습장에 거칠게 쏟아내는 백지 복습을 붙이세요.",
        "노트에 답을 베끼지 말고 목차를 \"질문 형태\"로 적어 두고 나중에 스스로 답해 보세요.",
        "가장 헷갈린 질문 3개만 1일차·3일차·7일차에 5분씩 간격 복습하면 장기 기억에 단단히 박힙니다."
      ]
    },
    "zh": {
      "T": "立即从“好看的抄写”转为20/5主动提取",
      "D": "Dunlosky经典学习元分析表明：重复阅读与划重点收益极低，提取练习（Practice Testing）才是最高效杠杆。",
      "S": "“合上书用大白话写下三个问题：它讲了什么、为什么重要、如何用个小例子证明。”",
      "L": [
        "用20/5循环替代长篇抄写：读20分钟后合上书，拿白纸硬回忆默写5分钟",
        "只针对“刚才想不起来或讲卡壳的地方”再翻书核对补全",
        "按第1天、第3天、第7天做3次简短闭卷自测锁定长期记忆"
      ]
    },
    "ja": {
      "T": "綺麗なノート作りから20/5想起学習へ即シフト",
      "D": "Dunloskyらのメタ分析でも、マーカーと再読の効果は低く、テスト効果（想起練習）が最も高い記憶定着を生むと証明されています。",
      "S": "「本を閉じ、核心は何で・なぜ重要で・具体例は何かを自分の言葉で5分書き出す。」",
      "L": [
        "20分読んで本を閉じ、5分間白紙に要点を思い出し書きする",
        "書けなかった箇所・詰まった部分だけ教科書に戻って赤入れする",
        "翌日（1日後）・3日後・7日後に短時間テストで定着を固定する"
      ]
    },
    "de": {
      "T": "Sofortiger Wechsel von Abschreiben auf 20/5 Active Recall",
      "D": "Dunloskys Meta-Analyse zeigt: Markieren und Wiederlesen sind schwach — aktives Abrufen (Practice Testing) ist Spitzenreiter.",
      "S": "„Buch zu: Was ist die Kernaussage, warum gilt sie und welches eigene Beispiel passt?“",
      "L": [
        "20 Min. fokussiert lesen, dann 5 Min. bei geschlossenem Buch auf leerem Blatt abrufen",
        "Nur gezielt die Lücken nachschlagen, die beim Abruf gehakt haben",
        "Wiederholung an Tag 1, Tag 3 und Tag 7 fest einplanen"
      ]
    },
    "fr": {
      "T": "Basculer sans attendre vers le cycle 20/5 à livre fermé",
      "D": "La méta-analyse de Dunlosky le confirme : surligner et relire rapportent peu, alors que le test de rappel actif ancre durablement.",
      "S": "« Je ferme le livre : quelle est l’idée clé, pourquoi fonctionne-t-elle et quel exemple l’illustre ? »",
      "L": [
        "Lire 20 min puis fermer le support 5 min pour restituer sur feuille blanche",
        "Ne rouvrir le cours que pour vérifier les trous exacts de mémoire",
        "Planifier trois brefs rappels espacés à J+1, J+3 et J+7"
      ]
    },
    "es": {
      "T": "Alta ilusión pasiva — Cambia relectura por ciclo 20/5 a libro cerrado y repaso 1-3-7",
      "D": "El metaanálisis clásico de Dunlosky ubicó subrayar y releer entre las técnicas de MENOR utilidad, mientras autoevaluarse (Recuerdo Activo) y espaciar repasos lograron la MAYOR eficacia en toda materia.",
      "S": "«Cierro el libro: 1) ¿Cuál es la idea central en 1 frase simple? 2) ¿Cómo o por qué funciona? 3) Un ejemplo concreto — y abro SOLO para cubrir huecos.»",
      "L": [
        "Tras cada 20 min de lectura o clase, cierra apuntes 5 minutos y escribe todo lo que recuerdes en hoja sucia.",
        "Convierte títulos en Preguntas en el margen en lugar de copiar respuestas literales.",
        "Repasa tus 3 preguntas más difíciles el Día 1, Día 3 y Día 7 (toma 5 minutos y fija memoria duradera)."
      ]
    },
    "pt": {
      "T": "Ilusão passiva alta — Troque releitura por ciclo 20/5 de livro fechado e revisão 1-3-7",
      "D": "A meta-análise clássica de Dunlosky colocou grifar e reler entre as técnicas MENOS eficazes, enquanto Prática de Recuperação (Recordação Ativa) e Prática Espaçada lideraram em todas as matérias.",
      "S": "«Feche o material: 1) Qual a ideia central em 1 frase simples? 2) Por que funciona? 3) Dê 1 exemplo prático — e só abra depois para preencher lacunas.»",
      "L": [
        "A cada 20 min de leitura ou aula, feche tudo por 5 minutos e rabisque no papel o que lembrar de cabeça.",
        "Transforme títulos de slides em Perguntas na margem em vez de copiar parágrafos.",
        "Revise suas 3 perguntas mais difíceis no Dia 1, Dia 3 e Dia 7 (5 min bastam para fixar longo prazo)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mixed Habits — Add 5 Minutes of Closed-Book Recall at the End of Every Session",
      "D": "That single 5-minute retrieval struggle builds stronger neural pathways than 30 minutes of re-reading.",
      "S": "\"Effortful retrieval today equals effortless recall on test day.\"",
      "L": [
        "Limit highlighting to max 1 phrase per page.",
        "Quiz yourself before re-reading a chapter.",
        "Explain one tough concept aloud while walking."
      ]
    },
    "ko": {
      "T": "혼합 학습 단계 — 매 공부 끝 5분만 책 덮고 요약 테스트를 추가하세요",
      "D": "끝무렵 5분의 능동 인출이 30분 다시 읽기보다 훨씬 강한 기억 회로를 만듭니다.",
      "S": "\"오늘 살짝 끙끙대며 떠올린 기억이 시험 날 자동으로 튀어나온다.\"",
      "L": [
        "형광펜은 한 페이지당 핵심 1구절로 제한해 보세요.",
        "챕터를 다시 읽기 전에 기억나는 것부터 먼저 테스트하세요.",
        "어려운 개념 1개를 걸으며 혼잣말로 설명해 보세요."
      ]
    },
    "zh": {
      "T": "优化为“问题导向”笔记 + 简短收尾测试",
      "D": "你的理解吸收能力不错，只要把每节末尾的5分钟闭卷小考加上去，记忆保留率会翻倍。",
      "S": "“把笔记页左侧留成提问栏，合上右半边遮住答案自己考自己。”",
      "L": [
        "每次学习结束前留5分钟不看资料默写“今天最关键的3条结论”",
        "笔记不再抄定义句，直接写成“一问一答”的卡片或康奈尔栏",
        "尽量自己举一个真实生活例子解释刚学完的新概念"
      ]
    },
    "ja": {
      "T": "「問いベース」ノート＋終了前5分テストを追加する段階",
      "D": "理解力は十分です。最後に「見ずに答える5分間」を足すだけで定着率が一気に上がります。",
      "S": "「ノートの左に質問・右に答えを書き、右側を隠して毎回自分にクイズを出す。」",
      "L": [
        "勉強の最後5分は教材を閉じて要点3つを自力で書き出す",
        "定義の丸写しをやめ、最初から「Q&A形式」でメモを残す",
        "自分の仕事や生活に当てはめた具体例を1つ添える"
      ]
    },
    "de": {
      "T": "Auf Fragen-Notizen & 5-Min-Abschlussabruf umstellen",
      "D": "Dein Verständnis ist gut — ein kurzer Abruf ohne Unterlagen am Ende verdoppelt die Behaltensquote.",
      "S": "„Statt Fakten abzuschreiben, formuliere ich Frage-Antwort-Karten für mich selbst.“",
      "L": [
        "Die letzten 5 Minuten jeder Lernrunde frei aus dem Kopf zusammenfassen",
        "Notizen von Beginn an als Fragen statt abgeschriebene Sätze formulieren",
        "Jedes neue Konzept sofort an einem eigenen Alltagsbeispiel testen"
      ]
    },
    "fr": {
      "T": "Passer aux notes sous forme de questions + test final de 5 min",
      "D": "Votre compréhension est solide : ajouter 5 min de restitution sans support démultiplie la rétention.",
      "S": "« Au lieu de recopier des phrases, je note des questions pour m’auto-interroger. »",
      "L": [
        "Terminer chaque séance par 5 min de synthèse sans regarder le cours",
        "Rédiger directement les fiches en format Question / Réponse",
        "Trouver un exemple concret personnel pour chaque nouvelle notion"
      ]
    },
    "es": {
      "T": "Hábitos mixtos — Suma 5 minutos a libro cerrado al terminar cada sesión",
      "D": "Ese esfuerzo breve de recuperación crea conexiones mucho más fuertes que 30 minutos releyendo.",
      "S": "«Recuperar con esfuerzo hoy es recordar sin estrés en el examen.»",
      "L": [
        "Limita el subrayado a máximo 1 frase clave por página.",
        "Evalúate antes de volver a leer un capítulo.",
        "Explica en voz alta un tema difícil mientras caminas."
      ]
    },
    "pt": {
      "T": "Hábitos mistos — Adicione 5 minutos sem consulta ao fim de cada bloco",
      "D": "Esse esforço curto de resgate cria caminhos neurais mais fortes do que 30 minutos relendo.",
      "S": "«Esforço para lembrar hoje garante lembrança leve na prova.»",
      "L": [
        "Limite o marca-texto a no máximo 1 frase por página.",
        "Teste-se antes de reler um capítulo.",
        "Explique em voz alta um conceito difícil enquanto caminha."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Active-Recall Pro — High-Retention, Low-Stress Studying",
      "D": "Your retrieval and spacing habits maximize learning without marathon cramming.",
      "S": "\"Test to learn—not just to measure.\"",
      "L": [
        "Keep spacing tough cards at 1-3-7-14 days.",
        "Mix related problem types (interleaving).",
        "Protect sleep after intense study sessions."
      ]
    },
    "ko": {
      "T": "능동 회상 프로 — 적은 시간으로 오래 기억하는 최고 효율 학습법입니다",
      "D": "인출 연습과 간격 복습이 잘 자리 잡아 적은 시간에도 높은 성취를 내고 있습니다.",
      "S": "\"시험은 평가 수단이 아니라 최고의 기억 훈련 도구다.\"",
      "L": [
        "어려운 질문은 1-3-7-14일 간격 복습을 유지하세요.",
        "비슷한 유형을 섞어 푸는 교차 학습도 더해 보세요.",
        "공부한 날 밤 숙면으로 기억 고정을 마무리하세요."
      ]
    },
    "zh": {
      "T": "高效主动学习者——用间隔提取构建长期复利",
      "D": "你已掌握用“轻微回忆吃力感”检验真理解的核心秘密，极少落入假性勤奋陷阱。",
      "S": "“回忆时越需要稍微用力想出来的知识，在大脑里扎得越深。”",
      "L": [
        "坚持1–3–7–14天间隔自测节律复习重要知识",
        "尝试教给外行朋友或在备忘录里写出通俗短总结来压实盲区",
        "把难题与错题单独放进周末“重点提取池”快速巩固"
      ]
    },
    "ja": {
      "T": "熟練した能動的学習者——間隔反復で知識を資産化",
      "D": "「少し苦労して思い出す感覚」こそが記憶を鍛えると体得できており、質の高い学習習慣があります。",
      "S": "「スラスラ読める感覚ではなく、自力で引き出せた手応えだけを信じる。」",
      "L": [
        "1・3・7・14日の間隔リコールで重要知識を長期記憶へ移す",
        "専門外の人に3文で説明できるか試して理解の穴をなくす",
        "苦手問題だけを週末の重点リコールリストに集めて補強する"
      ]
    },
    "de": {
      "T": "Souveräner Active-Recall-Lerner — Langzeit-Zinseszins nutzen",
      "D": "Du weißt, dass gerade die leichte Anstrengung beim Erinnern das Gedächtnis stärkt, und vermeidest Schein-Fleiß.",
      "S": "„Nicht wie glatt es sich liest zählt, sondern was ich frei abrufen und erklären kann.“",
      "L": [
        "Bewährten 1-3-7-14-Tage-Rhythmus für Schlüsselthemen beibehalten",
        "Konzepte in 3 einfachen Sätzen für Laien erklären (Feynman-Test)",
        "Knifflige Lücken gezielt am Wochenende kurz nachprüfen"
      ]
    },
    "fr": {
      "T": "Apprenant actif chevronné — capitalisez sur l’espacement",
      "D": "Vous savez que l’effort de récupération en mémoire est le vrai moteur d’apprentissage et évitez le bachotage stérile.",
      "S": "« Ce n’est pas la fluidité de relecture qui compte, mais ma capacité à restituer sans aide. »",
      "L": [
        "Conserver le rythme de rappels à J+1, J+3, J+7 et J+14",
        "Tester la règle de Feynman en expliquant chaque sujet en 3 phrases simples",
        "Regrouper les points délicats pour un mini-quiz ciblé le week-end"
      ]
    },
    "es": {
      "T": "Experto en recuerdo activo — Alta retención y menos estrés",
      "D": "Tus hábitos de práctica espaciada y evocación maximizan aprendizaje sin trasnochar.",
      "S": "«Autoevaluarse es para aprender, no solo para medir.»",
      "L": [
        "Sigue espaciando tarjetas difíciles en intervalos 1-3-7-14.",
        "Mezcla tipos de problemas relacionados (intercalado).",
        "Protege el sueño tras sesiones intensas de estudio."
      ]
    },
    "pt": {
      "T": "Domínio de recordação ativa — Alta retenção com menos desgaste",
      "D": "Seus hábitos de espaçamento e auto-teste maximizam aprendizado sem virar noites.",
      "S": "«Testar é uma forma de aprender — não apenas de medir.»",
      "L": [
        "Continue espaçando tópicos difíceis em 1-3-7-14 dias.",
        "Misture tipos de exercícios parecidos na prática.",
        "Proteja boas noites de sono após sessões pesadas de estudo."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_study_recall_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "study_recall_reset_complete", {
        tool_slug: "deep-study-note-overload-reset",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/deep-study-note-overload-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "deep-study-note-overload-reset",
        filename: "dopabrain-deep-study-note-overload-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
        accent2: "#6366f1"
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
