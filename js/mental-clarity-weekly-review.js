/* Sunday 10-Minute Mental Clarity & Cognitive Load Review
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sunday 10-Minute Mental Clarity & Cognitive Load Review | DopaBrain",
    "metaDesc": "Starting every Monday feeling behind before 9 AM? Run a crisp 10-minute weekly mental declutter across 5 open-loop drains so your upcoming week feels light, focused, and intentional.",
    "kicker": "COGNITIVE HYGIENE • 10-MINUTE WEEKLY MENTAL CLARITY REVIEW",
    "heroTitle": "Sunday 10-Minute Mental Clarity & Cognitive Load Review",
    "heroLead": "Starting every Monday feeling behind before 9 AM? Run a crisp 10-minute weekly mental declutter across 5 open-loop drains so your upcoming week feels light, focused, and intentional.",
    "chip1": "5 Open-Loop Drains",
    "chip2": "10-Min Review",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR CARRYOVER MENTAL CLUTTER (1 = CLEAR, 5 = CROWDED)",
    "step1Title": "What invisible clutter is weighing down next week already?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The Top 3 outcomes that would make next week a genuine win (100% local):",
    "ctaBtn": "Generate My 10-Minute Weekly Clarity Plan",
    "resultBadge": "STEP 2 • YOUR 10-MINUTE SUNDAY CLARITY PROTOCOL",
    "noteTitle": "My Top 3 Wins for Next Week",
    "meterLabel": "Weekly Cognitive Clarity",
    "scriptTitle": "Monday-Morning Calm Anchor",
    "stepsTitle": "3 Fast Weekly Review Moves That Eliminate Monday Scramble",
    "stickyTitle": "Want to check whether weekly overload is drifting toward burnout?",
    "stickySub": "Take the free 2-min Burnout Test next",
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
    "title": "일요일 10분 주간 두뇌 정리 & 인지 과부하 리뷰 | DopaBrain",
    "metaDesc": "월요일 아침 9시도 되기 전에 이미 뒤처진 기분이 드나요? 5가지 미결 인지 누수를 10분 만에 비공개로 점검하고 가볍고 선명한 한 주를 여세요.",
    "kicker": "인지 위생 · 일요일 10분 주간 두뇌 정리 & 과부하 리뷰",
    "heroTitle": "일요일 10분 주간 두뇌 정리 & 인지 과부하 리뷰",
    "heroLead": "월요일 아침 9시도 되기 전에 이미 뒤처진 기분이 드나요? 5가지 미결 인지 누수를 10분 만에 비공개로 점검하고 가볍고 선명한 한 주를 여세요.",
    "chip1": "5대 미결 누수 점검",
    "chip2": "10분 주간 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지난주에서 넘어온 머릿속 미결 과부하 점검 (1 = 깔끔, 5 = 복잡함)",
    "step1Title": "다음 주가 시작되기도 전에 마음을 무겁게 누르고 있는 보이지 않는 짐은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 주 딱 이것만 끝내도 성공이라 느낄 핵심 3가지 (100% 로컬):",
    "ctaBtn": "내 10분 주간 두뇌 정리 플랜 보기",
    "resultBadge": "2단계 • 일요일 10분 주간 명료도 프로토콜",
    "noteTitle": "다음 주 핵심 3대 목표",
    "meterLabel": "주간 인지 명료도",
    "scriptTitle": "월요일 아침 평온 앵커 문구",
    "stepsTitle": "월요일 혼란을 없애는 3단계 주간 리뷰",
    "stickyTitle": "반복되는 주간 과부하가 번아웃으로 이어지고 있는지 점검해 볼까요?",
    "stickySub": "무료 2분 번아웃 테스트로 회복 필요도 확인",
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
    "title": "周日10分钟脑内清空与周度认知减负复盘 | DopaBrain",
    "heroTitle": "周日10分钟脑内清空与认知减负复盘",
    "heroLead": "周末总觉得心里隐隐悬着几十件下周琐事放不下？本地排查5大认知挂起消耗，用干净的10分钟周日复盘锁定核心3件大事。",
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
    "metaDesc": "还没到周一早上9点就已经觉得落后一整拍？用10分钟排查5大未闭环大脑漏耗，轻松清空挂念开启轻盈笃定的一周。",
    "kicker": "认知卫生 • 周日10分钟每周思路清空复盘",
    "chip1": "5大悬念漏耗",
    "chip2": "10分钟复盘",
    "step1Badge": "第 1 步 • 评估从上周遗留到脑内的杂物负荷（1 = 清明，5 = 拥堵）",
    "step1Title": "哪些看不见的未完成杂事已经在提前压垮你的下周？",
    "step1Sub": "清单与本周重点100%存储在本地浏览器，绝不外流。",
    "inputLabel": "选填：下周只要做成就能算大胜的那前3件关键成果（100%本地）：",
    "ctaBtn": "生成我的10分钟周度清空计划",
    "resultBadge": "第 2 步 • 你的周日10分钟思路重置协议",
    "noteTitle": "下周锁定必胜的3大关键成果",
    "meterLabel": "下周认知清爽度",
    "scriptTitle": "周一早晨不慌乱的心锚定音句",
    "stepsTitle": "只需10分钟消灭周一早起救火混乱的3个动作",
    "stickyTitle": "每周反复超载是否在悄悄推近长期倦怠感？",
    "stickySub": "体验免费2分钟职业倦怠速测",
    "stickyBtn": "倦怠自测 →"
  },
  "ja": {
    "title": "日曜10分メンタルクリア＆週次認知負荷レビュー | DopaBrain",
    "heroTitle": "日曜10分メンタルクリア＆週間負荷レビュー",
    "heroLead": "頭の中に浮かぶ細かい雑事のせいで日曜夜から重くなっていませんか？5つの認知消耗ポイントをローカル点検し、来週の核となる「3つの勝利」を10分で確定。",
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
    "metaDesc": "月曜朝9時になる前からすでに遅れている気分になりませんか？5つの未完了ループを10分でローカル整理し、軽く整った1週間をスタートします。",
    "kicker": "認知の整頓 • 日曜10分・週間メンタルレビュー",
    "chip1": "5つの消耗要因",
    "chip2": "10分週次リセット",
    "step1Badge": "STEP 1 • 先週からの持ち越し負荷を評価（1 = クリア、5 = 過密）",
    "step1Title": "来週が始まる前から気持ちを重くしている見えない荷物は何ですか？",
    "step1Sub": "回答や来週の目標メモはブラウザ内にのみ保存され、外部送信されません。",
    "inputLabel": "任意：来週これだけ達成できたら大成功と言えるトップ3の成果（100% ローカル）：",
    "ctaBtn": "10分週間クリアプランを作成する",
    "resultBadge": "STEP 2 • 日曜10分の明晰スタートプロトコル",
    "noteTitle": "来週に絞ったトップ3成果",
    "meterLabel": "週間の認知クリア度",
    "scriptTitle": "月曜朝に慌てないための合言葉",
    "stepsTitle": "月曜のバタバタを消す10分週次レビューの3ステップ",
    "stickyTitle": "毎週の過負荷状態がバーンアウトに近づいていないか確認しますか？",
    "stickySub": "無料の2分バーンアウト診断へ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Revisión Semanal Dominical de 10 Minutos para Claridad Mental | DopaBrain",
    "metaDesc": "¿Empiezas cada lunes sintiendo atraso antes de las 9 AM? Haz una limpieza semanal de 10 minutos sobre 5 bucles abiertos para arrancar la semana ligero y claro.",
    "kicker": "HIGIENE COGNITIVA • REVISIÓN SEMANAL DE 10 MINUTOS",
    "heroTitle": "Revisión Semanal de 10 Minutos para Claridad Mental",
    "heroLead": "¿Arrancas cada lunes ya cansado antes de las 9:00 AM? Haz un vaciado mental semanal de 10 minutos sobre 5 frentes abiertas para planear ligero.",
    "chip1": "5 Frentes abiertas",
    "chip2": "Revisión 10 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • AUDITA TU CARGA MENTAL ACUMULADA (1 = DESPEJADO, 5 = LLENO)",
    "step1Title": "¿Qué desorden invisible ya está pesando sobre tu próxima semana?",
    "step1Sub": "Tus respuestas son 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Los 3 logros concretos que convertirían la próxima semana en un éxito:",
    "ctaBtn": "Generar mi plan semanal de 10 minutos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DOMINICAL DE 10 MINUTOS",
    "noteTitle": "Mis 3 logros clave de la próxima semana",
    "meterLabel": "Claridad cognitiva semanal",
    "scriptTitle": "Ancla serena para la mañana del lunes",
    "stepsTitle": "3 pasos semanales que eliminan el caos del lunes",
    "stickyTitle": "¿Quieres revisar si la saturación semanal se acerca al desgaste o burnout?",
    "stickySub": "Haz gratis el Test de Burnout en 2 minutos",
    "stickyBtn": "Test de Burnout →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Revisão Dominical de 10 Minutos para Clareza Mental | DopaBrain",
    "metaDesc": "Começando toda segunda-feira atrasado antes mesmo das 9h? Faça uma faxina mental de 10 minutos em 5 frentes abertas para iniciar a semana leve.",
    "kicker": "HIGIENE COGNITIVA • REVISÃO SEMANAL DE 10 MINUTOS",
    "heroTitle": "Revisão Semanal de 10 Minutos para Clareza Mental",
    "heroLead": "Começando toda segunda já cansado antes das 9h da manhã? Rode uma limpeza mental semanal de 10 minutos sobre 5 pontas soltas localmente.",
    "chip1": "5 Pontas soltas",
    "chip2": "Revisão de 10 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AUDITE SUA BAGUNÇA MENTAL ACUMULADA (1 = LIMPO, 5 = CHEIO)",
    "step1Title": "Qual acúmulo invisível já está pesando sobre sua próxima semana?",
    "step1Sub": "Tudo fica 100% privado no navegador local.",
    "inputLabel": "Opcional: As 3 entregas que fariam da próxima semana uma vitória real (100% local):",
    "ctaBtn": "Montar meu plano semanal de 10 minutos",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DOMINICAL DE CLAREZA",
    "noteTitle": "Minhas 3 vitórias da próxima semana",
    "meterLabel": "Clareza cognitiva semanal",
    "scriptTitle": "Âncora calma para a manhã de segunda-feira",
    "stepsTitle": "3 movimentos semanais que cortam o caos de segunda-feira",
    "stickyTitle": "Quer checar se o acúmulo semanal está virando burnout?",
    "stickySub": "Faça o Teste de Burnout gratuito em 2 min",
    "stickyBtn": "Teste de Burnout →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Sonntags-10-Min-Mental-Clarity & Wochenrückblick | DopaBrain",
    "heroTitle": "Sonntags-10-Min-Mental-Clarity-Wochencheck",
    "heroLead": "Halboffene Aufgaben spuken schon Sonntagabend im Kopf herum? Prüfe 5 typische Belastungstreiber lokal und plane mit klaren 10 Minuten leicht in die neue Woche.",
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
    "metaDesc": "Schon Montag vor 9 Uhr das Gefühl, hoffnungslos hinterherzuhängen? Entlade 5 offene Denkschleifen lokal in 10 Min. für eine leichte, fokussierte Woche.",
    "kicker": "KOGNITIVE HYGIENE • 10-MIN-WOCHEN-RESET",
    "chip1": "5 offene Schleifen",
    "chip2": "10-Min-Review",
    "step1Badge": "SCHRITT 1 • ÜBERTRAGS-BALLAST PRÜFEN (1 = KLAR, 5 = VOLL)",
    "step1Title": "Welcher unsichtbare Ballast drückt jetzt schon auf die nächste Woche?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine Top-3-Ergebnisse, die nächste Woche zu einem echten Gewinn machen (100 % lokal):",
    "ctaBtn": "Meinen 10-Min-Wochen-Klarheitsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN SONNTAGS-10-MIN-PROTOKOLL",
    "noteTitle": "Meine Top-3-Ziele für nächste Woche",
    "meterLabel": "Wöchentliche geistige Klarheit",
    "scriptTitle": "Ruhiger Anker-Satz für Montagmorgen",
    "stepsTitle": "3 schnelle Review-Schritte gegen Montags-Hektik",
    "stickyTitle": "Rutscht die wöchentliche Überlastung langsam Richtung Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Revue Clarté Mentale du Dimanche en 10 Min | DopaBrain",
    "heroTitle": "Revue Clarté Mentale & Charge Cognitive en 10 Min",
    "heroLead": "Vos tâches en suspens tournent en fond dès le dimanche soir ? Auditez 5 fuites mentales en local pour boucler votre revue en 10 min et ne garder que 3 vrais caps.",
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
    "metaDesc": "Déjà la sensation d’être en retard le lundi avant 9h ? Videz 5 boucles ouvertes en 10 minutes en local pour démarrer une semaine légère et ciblée.",
    "kicker": "HYGIÈNE COGNITIVE • REVUE HEBDO 10 MIN",
    "chip1": "5 boucles ouvertes",
    "chip2": "Revue 10 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA CHARGE REPORTÉE (1 = LÉGER, 5 = ENCOMBRÉ)",
    "step1Title": "Quel encombrement invisible pèse déjà sur votre semaine prochaine ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Les 3 résultats clés qui feraient de la semaine un vrai succès (100 % local) :",
    "ctaBtn": "Générer mon plan clarté 10 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CLARTÉ DU DIMANCHE",
    "noteTitle": "Mes 3 victoires cibles de la semaine",
    "meterLabel": "Clarté mentale hebdomadaire",
    "scriptTitle": "Phrase d’ancrage calme pour lundi matin",
    "stepsTitle": "3 gestes rapides pour supprimer la panique du lundi",
    "stickyTitle": "Cette surcharge hebdomadaire vous rapproche-t-elle du burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Воскресный 10-минутный обзор ясности ума | DopaBrain",
    "heroTitle": "Воскресный 10-минутный обзор ясности ума",
    "heroLead": "Разгрузите незавершённые дела и выберите 3 главные цели на неделю.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रविवार 10-मिनट साप्ताहिक मानसिक स्पष्टता समीक्षा | DopaBrain",
    "heroTitle": "रविवार 10-मिनट साप्ताहिक मानसिक स्पष्टता समीक्षा",
    "heroLead": "अधूरे विचारों का बोझ हटाएं और अगले सप्ताह के शीर्ष 3 लक्ष्य तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Review Kejernihan Mental Mingguan 10 Menit | DopaBrain",
    "heroTitle": "Review Kejernihan Mental Mingguan 10 Menit",
    "heroLead": "Kosongkan beban pikiran hari Minggu dan kunci 3 target utama pekan depan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Pazar 10 Dakikalık Zihinsel Netlik Haftalık Gözden Geçirme | DopaBrain",
    "heroTitle": "Pazar 10 Dakikalık Zihinsel Netlik Haftalık Gözden Geçirme",
    "heroLead": "Açık zihinsel döngüleri boşaltın ve haftanın 3 ana hedefini belirleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "uncaptured_tasks",
    "en": "Mental-List Carryover — Holding 15+ errands in my head instead of one trusted list",
    "ko": "머릿속 투두 과부하 — 15개 이상 잡일을 메모 없이 기억에만 담아둠",
    "zh": "大脑兼职记事本——把15件以上待办全硬记在脑子里，没落进一张可信赖清单",
    "ja": "頭の中のToDo抱え込み——15個以上の雑用をメモせず記憶だけで保持している",
    "de": "Kopf-To-do-Stau: 15+ Erledigungen im Gedächtnis statt auf einer verlässlichen Liste",
    "fr": "Surcharge mentale : garder 15+ tâches en tête faute d’une liste unique fiable",
    "es": "Lista en la cabeza — Sostener 15+ recados mentales en vez de volcarlos en un solo sitio",
    "pt": "Lista na cabeça — Segurar 15+ pendências na memória em vez de um lugar confiável"
  },
  {
    "id": "overbooked_calendar",
    "en": "Zero-Margin Calendar — Back-to-back meetings leaving no time for real work or rest",
    "ko": "여백 없는 달력 — 연달아 잡힌 일정 탓에 정작 중요한 일·휴식 시간이 없음",
    "zh": "零呼吸日历——会议接龙排到爆满，真正做大事和喘口气的时间全被挤没了",
    "ja": "余白のない予定表——会議の連続で実務や休息の枠が押し潰されている",
    "de": "Übervoller Kalender ohne Lücken für tiefe Arbeit oder echte Pause",
    "fr": "Agenda saturé de réunions ne laissant aucun créneau pour travailler ou souffler",
    "es": "Calendario sin margen — Citas pegadas sin espacio ni para trabajar ni para respirar",
    "pt": "Agenda sem margem — Reuniões coladas sem espaço para executar nem descansar"
  },
  {
    "id": "unanswered_inbox_guilt",
    "en": "Lingering Unread Threads — 10+ half-read emails/texts generating quiet guilt",
    "ko": "미답장 부채감 — 읽고 넘긴 메일·메시지들이 계속 마음에 걸림",
    "zh": "未回复愧疚债——十多条已读未回的消息一直像小刺一样扎在心头",
    "ja": "未返信の罪悪感——読んだまま返せていない10件以上の連絡がずっと心に引っかかる",
    "de": "Ungelesene/offene Nachrichten-Schuld: 10+ halbe Threads nagen im Hintergrund",
    "fr": "Dette de réponses : 10+ messages lus et laissés en suspens génèrent une gêne",
    "es": "Culpa por hilos sin leer — 10+ mensajes a medias generando ruido silencioso",
    "pt": "Culpa de mensagens pendentes — 10+ conversas pela metade gerando peso"
  },
  {
    "id": "missing_top3_focus",
    "en": "Everything-Is-Urgent Blur — Starting Monday reacting to whoever pings loudest",
    "ko": "우선순위 실종 — 핵심 목표 없이 월요일 아침 급한 요청에만 휘둘림",
    "zh": "万物皆紧急——没有锚定每周前3优先事项，周一谁催得凶就先给谁灭火",
    "ja": "優先順位の迷子——トップ3が決まっておらず月曜朝は声の大きい依頼に流される",
    "de": "Alles-ist-dringend-Nebel: Montagmorgen direkt auf den lautesten Ping reagieren",
    "fr": "Tout est urgent : démarrer lundi sans Top 3 en réagissant au premier message",
    "es": "Todo parece urgente — Empezar el lunes apagando fuegos del que grita más fuerte",
    "pt": "Tudo parece urgente — Começar segunda reagindo a quem chama mais alto"
  },
  {
    "id": "skipped_recovery_slot",
    "en": "Unscheduled Recharge — Hoping for rest \"if time permits\" instead of blocking it first",
    "ko": "휴식 미배정 — 시간 나면 쉬려다 매주 방전 상태로 주말을 맞음",
    "zh": "从未把休息写进日程——总想着“忙完这阵再休息”，结果每周耗干电",
    "ja": "回復枠の未予約——「余裕ができたら休もう」と思い続け毎週ガス欠になる",
    "de": "Ungeplante Erholung: „Pause falls Zeit bleibt“ statt feste Schutzblöcke",
    "fr": "Repos jamais bloqué : espérer souffler « si possible » et finir vidé chaque semaine",
    "es": "Descanso sin agendar — Esperar descansar \"si sobra tiempo\" en vez de bloquearlo antes",
    "pt": "Recarga sem horário — Torcer para descansar \"se sobrar tempo\" em vez de marcar antes"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Carryover Load — Run a 10-Minute Brain Dump & Cut 3 Low-Value Commitments",
      "D": "Cognitive load theory and GTD research show your brain is built for having ideas, not holding 30 unorganized reminders. A 10-minute Sunday review—capturing open loops, picking 3 real wins, and protecting 2 recovery blocks—drops Monday stress sharply.",
      "S": "\"Empty my head onto one page, pick 3 real wins, and decline or defer the noisy rest.\"",
      "L": [
        "Minutes 0–4: Dump every loose errand, email, and worry onto one single list.",
        "Minutes 4–7: Highlight ONLY 3 true weekly wins and block calendar time for them first.",
        "Minutes 7–10: Cancel, delegate, or defer 2 low-impact commitments and protect 2 rest windows."
      ]
    },
    "ko": {
      "T": "미결 과부하 높음 — 10분 브레인 덤프 후 저효율 약속 3개를 과감히 비우세요",
      "D": "인지부하 이론에 따르면 인간의 뇌는 아이디어를 내는 곳이지 30개 잡일을 저장하는 창고가 아닙니다. 일요일 10분간 미결 사항을 쏟아내고 핵심 3개와 휴식 2칸만 먼저 심어도 월요일이 완전히 달라집니다.",
      "S": "\"머릿속 잡일을 한 페이지에 비우고, 진짜 중요한 3가지만 남긴 뒤 나머지는 과감히 미룬다.\"",
      "L": [
        "0~4분: 머릿속에 떠다니는 잡일·메일·걱정을 한 페이지에 빠짐없이 쏟아내세요.",
        "4~7분: 이번 주 진짜 중요한 핵심 3가지만 형광펜으로 골라 달력에 먼저 배정하세요.",
        "7~10분: 덜 중요한 일 2개는 미루거나 거절하고, 나를 위한 휴식 시간 2칸을 미리 잠그세요."
      ]
    },
    "zh": {
      "T": "积压负荷偏重——用10分钟“大脑清空”并砍掉3件低回报杂事",
      "D": "认知负荷理论与GTD研究一再表明：大脑擅长产生主意，极不擅长同时拎着30件没落地的小事。每周花10分钟清空收尾并定死前3件成果，周一紧绷会立刻骤降。",
      "S": "“把脑子倒空在一张纸上，只挑3件真战果，其余杂音先礼貌延后或划掉。”",
      "L": [
        "0–4分钟：不挑拣顺序，把所有挂念、邮件和杂务倒进同一张白纸或备忘录",
        "4–7分钟：只圈出3件真正重要的大事，率先在日历上给它们画好保护区块",
        "7–10分钟：砍掉、委派或推迟2件低回报事务，并提前在日历锁死2块纯休息时段"
      ]
    },
    "ja": {
      "T": "持ち越し負荷が大きい状態——10分脳内ダンプ＆低価値タスク3件カット",
      "D": "認知負荷理論でも、脳は「アイデアを出す場所」であり「30個の未処理リストを抱え続ける場所」ではないと示されています。",
      "S": "「頭の中を1枚の紙に全部出し切り、本当の成果3つだけ残して残りは潔く手放す。」",
      "L": [
        "0〜4分：思いつく雑務・未返信・不安を1つのリストへ一気に書き出す",
        "4〜7分：来週の「本当に大事な3つ」だけを強調し、先に予定表へ時間枠を取る",
        "7〜10分：影響の小さい予定を2件断る/後ろ倒しにし、回復枠を2つ先に予約する"
      ]
    },
    "de": {
      "T": "Hohe Übertragslast — 10-Min-Brain-Dump & 3 Ballastpunkte streichen",
      "D": "Cognitive Load Theory und GTD betonen: Dein Gehirn ist zum Denken da, nicht zum Halten von 30 losen Erinnerungen. 10 Minuten Entladen am Sonntag senken Montagsstress massiv.",
      "S": "„Kopf komplett auf ein Blatt leeren, genau 3 echte Erfolge wählen und den Rest vertagen.“",
      "L": [
        "Min 0–4: Jede offene Erledigung, Mail und Sorge ungefiltert auf eine einzige Liste leeren",
        "Min 4–7: NUR 3 echte Wochenziele markieren und sofort Kalenderzeit dafür blocken",
        "Min 7–10: 2 unwichtige Zusagen streichen oder verschieben & 2 Ruhefenster fest buchen"
      ]
    },
    "fr": {
      "T": "Forte charge reportée — Vide-cerveau 10 min & suppression de 3 charges faibles",
      "D": "La charge cognitive et la méthode GTD le montrent : votre cerveau est fait pour réfléchir, pas pour retenir 30 rappels épars. 10 minutes le dimanche libèrent toute la semaine.",
      "S": "« Tout vider sur une seule page, choisir 3 vraies priorités et reporter ou décliner le bruit. »",
      "L": [
        "Min 0–4 : Décharger chaque tâche, mail ou tracas sur une seule et même liste",
        "Min 4–7 : Surligner UNIQUEMENT 3 victoires de la semaine et les bloquer à l’agenda",
        "Min 7–10 : Annuler, déléguer ou reporter 2 engagements mineurs et verrouiller 2 temps de repos"
      ]
    },
    "es": {
      "T": "Carga acumulada alta — Vaciado de 10 min y recorte de 3 compromisos menores",
      "D": "La teoría de carga cognitiva recuerda que el cerebro sirve para tener ideas, no para guardar 30 recordatorios sueltos. Diez minutos el domingo vaciando pendientes y eligiendo 3 logros bajan muchísimo el estrés del lunes.",
      "S": "\"Vacío mi mente en una página, elijo 3 logros reales y aplazo o rechazo el resto ruidoso.\"",
      "L": [
        "Minutos 0–4: Anota cada trámite, correo y preocupación suelta en una sola hoja.",
        "Minutos 4–7: Marca SOLO 3 victorias semanales reales y bloquéales espacio en agenda primero.",
        "Minutos 7–10: Cancela, delega o pospón 2 cosas de bajo valor y reserva 2 pausas de descanso."
      ]
    },
    "pt": {
      "T": "Acúmulo alto — Despejo mental de 10 min e corte de 3 compromissos menores",
      "D": "Teoria de carga cognitiva e GTD lembram que seu cérebro foi feito para criar ideias, não guardar 30 recados soltos. Dez minutos no domingo escolhendo 3 vitórias derrubam o estresse da segunda.",
      "S": "\"Esvazio a cabeça numa folha, escolho 3 vitórias reais e corto ou adio o resto barulhento.\"",
      "L": [
        "Minutos 0–4: Despeje toda tarefa solta, e-mail e pendência numa única lista.",
        "Minutos 4–7: Escolha APENAS 3 vitórias reais da semana e reserve bloco na agenda antes de tudo.",
        "Minutos 7–10: Cancele, delegue ou adie 2 itens de baixo impacto e marque 2 blocos de descanso."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Weekly Noise — Lock Your Top 3 Wins & One Recovery Anchor",
      "D": "Your system mostly works; spending 5 minutes Sunday evening choosing Monday’s first block prevents reactive mornings.",
      "S": "\"Know Monday’s first 60-minute win before Sunday night ends.\"",
      "L": [
        "Write Monday’s #1 focus block on a sticky note.",
        "Reply to or archive 3 lingering messages in 3 minutes flat.",
        "Schedule one pleasant mid-week recharge activity."
      ]
    },
    "ko": {
      "T": "중간 주간 잡음 — 핵심 3대 목표와 휴식 1칸만 미리 잠그면 깔끔합니다",
      "D": "기본 정리력은 좋은 편입니다. 일요일 저녁 5분만 투자해 월요일 첫 1시간 과제를 못 박아 두세요.",
      "S": "\"일요일 밤 전에 월요일 첫 60분 핵심 목표를 확정해 둔다.\"",
      "L": [
        "월요일 아침 첫 집중 과제 1개를 포스트잇에 적어 두세요.",
        "마음에 걸리던 미답장 3건만 3분 안에 깔끔히 정리하세요.",
        "수요일 저녁쯤 기분 좋은 미니 리충전 일정을 하나 넣어 두세요."
      ]
    },
    "zh": {
      "T": "周内噪音适中——周日晚提前定死前3件大事与1个回血锚点",
      "D": "你的个人系统已基本转起来了；周日多花5分钟锁好周一上午第1小时，就能告别周一早起手忙脚乱。",
      "S": "“在周日夜晚入睡前，先明确知道周一早上第一个60分钟要攻下什么。”",
      "L": [
        "把周一上午第1顺位专注块抄在一张便利贴放在键盘上",
        "用整整3分钟快速处理或归档3条拖了几天的小消息",
        "在周中（比如周三傍晚）刻意排定一个令你心情愉快的轻量回血活动"
      ]
    },
    "ja": {
      "T": "ほどほどのノイズ——トップ3と回復アンカーを日曜夜に固定する段階",
      "D": "仕組みは機能しています。日曜夜に月曜朝の最初の1時間を決めておくだけで朝からのバタバタが消えます。",
      "S": "「日曜の夜のうちに、月曜最初の60分で何を終わらせるかを決めておく。」",
      "L": [
        "月曜朝の最優先1ブロックを付箋に書いてPC横に貼っておく",
        "気になっている連絡3件を3分タイマーで一気に返信または整理する",
        "週半ばに気持ちが整う小さなリフレッシュ予定を1つ入れておく"
      ]
    },
    "de": {
      "T": "Moderates Wochenrauschen — Top 3 & 1 Erholungsanker vorab setzen",
      "D": "Dein System läuft größtenteils rund; 5 Min. Sonntagsplanung für Montags ersten Block verhindern reaktive Starts.",
      "S": "„Schon Sonntagabend wissen, was der erste 60-Min-Gewinn am Montagmorgen ist.“",
      "L": [
        "Montags allerersten Fokusblock auf einen Klebezettel notieren",
        "3 liegengebliebene Nachrichten in 3 Minuten glatt abarbeiten oder archivieren",
        "Mitte der Woche ein bewusst angenehmes Ausgleichs-Zeitfenster einplanen"
      ]
    },
    "fr": {
      "T": "Bruit hebdo modéré — Verrouillez vos 3 caps & 1 ancrage de repos",
      "D": "Votre système tourne bien ; prendre 5 min dimanche soir pour fixer le premier bloc du lundi évite tout démarrage réactif.",
      "S": "« Savoir dès dimanche soir quelle sera ma première victoire de 60 min lundi matin. »",
      "L": [
        "Noter le bloc n°1 du lundi sur un post-it posé sur le bureau",
        "Répondre ou archiver 3 messages en attente en 3 minutes chrono",
        "Planifier dès maintenant une activité plaisante de récupération en milieu de semaine"
      ]
    },
    "es": {
      "T": "Ruido moderado — Fija tus 3 logros y un bloque protegido de descanso",
      "D": "Tu sistema ya sostiene lo clave; elegir el domingo el primer bloque del lunes quita mañanas reactivas.",
      "S": "\"Dejo definido el primer bloque de 60 minutos del lunes antes de terminar el domingo.\"",
      "L": [
        "Anota en un post-it el bloque nº 1 de la mañana del lunes.",
        "Responde o archiva 3 mensajes pendientes en 3 minutos.",
        "Agenda una actividad placentera de recarga a mitad de semana."
      ]
    },
    "pt": {
      "T": "Ruído moderado — Trave suas 3 vitórias e uma âncora de descanso",
      "D": "Seu sistema funciona bem; definir no domingo o primeiro bloco da segunda evita manhãs reativas.",
      "S": "\"Deixo definido o primeiro bloco de 60 min de segunda antes de o domingo terminar.\"",
      "L": [
        "Escreva o bloco nº 1 de segunda num lembrete simples.",
        "Responda ou arquive 3 pendências curtas em 3 minutos.",
        "Marque um programa leve de recarga no meio da semana."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Crisp Weekly Clarity — Intentional & Sustainable Rhythm",
      "D": "You begin the week light, clear, and well-bounded. Keep savoring the calm this 10-minute habit creates.",
      "S": "\"Clarity first, calm execution all week.\"",
      "L": [
        "Celebrate 2 genuine wins from the past week before planning the next.",
        "Keep protecting white space between meetings.",
        "Stay generous with sleep and offline time."
      ]
    },
    "ko": {
      "T": "선명한 주간 명료도 — 주도적이고 지속 가능한 리듬입니다",
      "D": "가볍고 선명하게 한 주를 여는 훌륭한 인지 위생 습관을 갖추고 계십니다.",
      "S": "\"명료한 우선순위, 평온한 한 주 실행.\"",
      "L": [
        "새 주를 계획하기 전에 지난주의 잘한 일 2가지를 먼저 칭찬해 주세요.",
        "일정 사이의 숨 쉴 여백을 계속 지켜 나가세요.",
        "충분한 수면과 오프라인 휴식을 최우선 자산으로 아끼세요."
      ]
    },
    "zh": {
      "T": "澄澈周度节奏——清醒、有序且可持续的高效节拍",
      "D": "你总能轻装开启新的一周，有明确的主线也有健康的边界，好好享受这份10分钟仪式感带来的松弛。",
      "S": "“先理顺清晰度，整周才能从容高效地落地执行。”",
      "L": [
        "规划下一周之前，先给自己庆祝上周真正完成的2件小成就",
        "继续坚定守住会议之间的空白缓冲带",
        "对睡眠与离线休整保持慷慨与敬畏"
      ]
    },
    "ja": {
      "T": "澄み渡った週間リズム——主体的で持続可能なペース",
      "D": "軽い心と明確な境界線で1週間を始められています。10分の習慣がもたらす静けさを味わいましょう。",
      "S": "「まず明晰さを整えてから、1週間を穏やかに実行していく。」",
      "L": [
        "次週の計画前に、先週やり遂げた2つの成果をしっかり認めて祝う",
        "会議と会議の間の余白スペースをこれからも守り続ける",
        "睡眠とオフライン時間を引き続き最優先に大切にする"
      ]
    },
    "de": {
      "T": "Klare Wochen-Struktur — ruhiger, nachhaltiger Rhythmus",
      "D": "Du startest leicht, fokussiert und mit gesunden Grenzen in die Woche — genieße diese Klarheit.",
      "S": "„Erst Klarheit schaffen, dann die ganze Woche ruhig umsetzen.“",
      "L": [
        "Vor dem Planen zuerst 2 echte Erfolge der letzten Woche würdigen",
        "Freiraum zwischen Meetings weiterhin konsequent schützen",
        "Schlaf und Offline-Zeit großzügig absichern"
      ]
    },
    "fr": {
      "T": "Belle clarté hebdomadaire — rythme posé et durable",
      "D": "Vous démarrez la semaine l’esprit léger, avec des limites saines et des priorités nettes.",
      "S": "« D’abord la clarté, ensuite une exécution sereine toute la semaine. »",
      "L": [
        "Célébrer 2 vraies avancées de la semaine passée avant de planifier la suivante",
        "Continuer à préserver des plages libres entre vos réunions",
        "Rester généreux sur votre sommeil et vos temps déconnectés"
      ]
    },
    "es": {
      "T": "Claridad semanal nítida — Ritmo intencional y sostenible",
      "D": "Arrancas la semana ligero, enfocado y con buenos límites. Sigue cuidando esta práctica de 10 minutos.",
      "S": "\"Claridad primero, ejecución tranquila toda la semana.\"",
      "L": [
        "Reconoce 2 logros reales de la semana pasada antes de planear la nueva.",
        "Mantén espacios en blanco entre reuniones.",
        "Sigue cuidando sueño y tiempo desconectado."
      ]
    },
    "pt": {
      "T": "Clareza semanal afiada — Ritmo leve e intencional",
      "D": "Você começa a semana com espaço livre e foco claro.",
      "S": "\"Clareza primeiro, execução calma a semana toda.\"",
      "L": [
        "Comemore 2 avanços reais da semana passada antes de planejar a próxima.",
        "Mantenha respiros em branco entre reuniões.",
        "Siga generoso com sono e horas desconectadas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_mental_clarity_weekly_review_v1";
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
      window.gtag('event', "mental_clarity_weekly_review_complete", {
        tool_slug: "mental-clarity-weekly-review",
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
      var shareUrl = "https://dopabrain.com/portal/tools/mental-clarity-weekly-review.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "mental-clarity-weekly-review",
        filename: "dopabrain-mental-clarity-weekly-review-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#10b981"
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
