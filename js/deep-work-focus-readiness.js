/* Deep Work & Distraction Friction Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Deep Work & Distraction Friction Audit | DopaBrain",
    "metaDesc": "Sitting down to work yet somehow losing 40 minutes to small distractions? Score 5 pre-flight readiness levers locally and launch a clean 25- or 50-minute deep work block.",
    "kicker": "PRE-FLIGHT CHECK • ZERO-FRICTION FOCUS",
    "heroTitle": "Deep Work & Distraction Friction Audit",
    "heroLead": "Sitting down to work yet somehow losing 40 minutes to small distractions? Score 5 pre-flight readiness levers locally and launch a clean 25- or 50-minute deep work block.",
    "chip1": "5 Pre-Flight Levers",
    "chip2": "25m / 50m Block",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK DISTRACTION FRICTION (1 = CLEAR, 5 = HIGH FRICTION)",
    "step1Title": "Which friction points are blocking deep work right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Exact deliverable I will finish before checking my phone (100% local):",
    "ctaBtn": "Launch Deep Work Blueprint",
    "resultBadge": "STEP 2 • YOUR DEEP WORK LAUNCH CHECKLIST",
    "noteTitle": "My Concrete Deliverable Target",
    "meterLabel": "Deep Work Readiness Score",
    "scriptTitle": "Pre-Session Commitment Line",
    "stepsTitle": "3 Pre-Flight Tweaks Before Starting the Timer",
    "stickyTitle": "Ready to run your focus block right now?",
    "stickySub": "Open the free Pomodoro Focus Timer with built-in breaks",
    "stickyBtn": "Open Timer →",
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
    "title": "딥워크 몰입 준비도·방해 마찰 감사 | DopaBrain",
    "metaDesc": "책상에 앉았는데도 40분째 딴짓에 빠지고 있나요? 5가지 딥워크 사전 조건을 점검하고 깔끔한 25분/50분 몰입 블록을 시작하세요.",
    "kicker": "딥워크 사전 점검 · 몰입 준비도 랩",
    "heroTitle": "딥워크 몰입 준비도·방해 마찰 감사",
    "heroLead": "책상에 앉았는데도 40분째 딴짓에 빠지고 있나요? 5가지 딥워크 사전 조건을 점검하고 깔끔한 25분/50분 몰입 블록을 시작하세요.",
    "chip1": "5가지 몰입 조건",
    "chip2": "25분/50분 블록",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 몰입 방해 마찰 점검 (1 = 쾌적함, 5 = 방해 큼)",
    "step1Title": "지금 딥워크 진입을 막고 있는 마찰 요소는 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 스마트폰 보기 전까지 끝낼 구체적 결과물 1가지 (100% 로컬):",
    "ctaBtn": "딥워크 실행 블루프린트 만들기",
    "resultBadge": "2단계 • 맞춤 딥워크 시작 체크리스트",
    "noteTitle": "이번 블록의 구체적 완료 목표",
    "meterLabel": "딥워크 준비도 지수",
    "scriptTitle": "몰입 시작 선언 문장",
    "stepsTitle": "타이머 누르기 전 3가지 환경 세팅",
    "stickyTitle": "지금 바로 집중 타이머를 켜고 시작해 볼까요?",
    "stickySub": "무료 뽀모도로 집중 타이머로 25분 블록 바로 실행",
    "stickyBtn": "타이머 열기 →",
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
    "title": "深度工作准备度与分心摩擦审计 | DopaBrain",
    "heroTitle": "深度工作准备度与分心摩擦审计",
    "heroLead": "明明坐到电脑前，却被杂事悄悄耗走 40 分钟？在本地评估 5 大专注前检查项，立刻启动干净利落的 25 或 50 分钟深度工作。",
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
    "metaDesc": "坐到桌前却不知不觉被各种小打岔耗掉 40 分钟？本地评估 5 大起飞条件，快速启动干净的 25 分钟或 50 分钟深度工作块。",
    "kicker": "起飞前检查 • 零摩擦专注",
    "chip1": "5 项起飞检查",
    "chip2": "25 / 50 分钟块",
    "step1Badge": "第 1 步 • 审计分心摩擦（1 = 通畅，5 = 阻力极大）",
    "step1Title": "眼下主要是哪几件事挡住了你进入深度工作？",
    "step1Sub": "回答 100% 保留在本地浏览器中，没有任何个人数据外泄风险。",
    "inputLabel": "选填：在看手机前我一定要完成的可交付小成果（100% 本地）：",
    "ctaBtn": "启动深度工作蓝图",
    "resultBadge": "第 2 步 • 你的深度工作起飞检查单",
    "noteTitle": "本次具体的可交付目标",
    "meterLabel": "深度工作准备度得分",
    "scriptTitle": "进入深度工作前的承诺宣言",
    "stepsTitle": "按下计时器前先做的 3 个微调",
    "stickyTitle": "现在就准备开启计时进入专注块吗？",
    "stickySub": "打开免费番茄钟专注计时器（含定时休息）",
    "stickyBtn": "打开计时器 →"
  },
  "ja": {
    "title": "ディープワーク集中準備度＆阻害摩擦チェック | DopaBrain",
    "heroTitle": "ディープワーク準備度・阻害摩擦チェック",
    "heroLead": "作業を始めたはずなのに小さな寄り道で40分過ぎてしまいますか？5つの事前レバーを診断し、クリアな25分/50分ブロックへ入りましょう。",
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
    "metaDesc": "机に向かったのに小さな誘惑で40分消えていませんか？5つの事前離陸条件をローカルで点検し、澄んだ25分または50分のディープワークを開始します。",
    "kicker": "離陸前点検 • ゼロ摩擦フォーカス",
    "chip1": "5つの離陸要素",
    "chip2": "25分 / 50分ブロック",
    "step1Badge": "STEP 1 • 集中を阻む摩擦をチェック（1 = クリア、5 = 強い摩擦）",
    "step1Title": "今、ディープワークへの入りを邪魔している要因は何ですか？",
    "step1Sub": "回答はブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：スマホを見る前に必ず仕上げる具体的な成果物1つ（100% ローカル）：",
    "ctaBtn": "ディープワーク設計図を作成",
    "resultBadge": "STEP 2 • ディープワーク開始チェックリスト",
    "noteTitle": "このブロックの具体的な完了目標",
    "meterLabel": "ディープワーク準備スコア",
    "scriptTitle": "セッション前のコミットメント宣言",
    "stepsTitle": "タイマーを押す前の 3 つの環境チューニング",
    "stickyTitle": "今すぐ集中タイマーを使って始めますか？",
    "stickySub": "休憩リマインダー付きの無料ポモドーロタイマーへ",
    "stickyBtn": "タイマーを開く →"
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
    "title": "Auditoría de Fricción para Trabajo Profundo | DopaBrain",
    "heroTitle": "Auditoría de Preparación y Fricción para Trabajo Profundo",
    "heroLead": "¿Te sientas a producir pero se te escapan 40 minutos en micro-distracciones? Puntúa 5 factores previos en local y arranca un bloque limpio de 25 o 50 minutos.",
    "metaDesc": "¿Te sientas a trabajar y pierdes 40 minutos en pequeñas distracciones? Evalúa 5 palancas previas en local y lanza un bloque limpio de 25 o 50 minutos.",
    "kicker": "LISTA PREVIA • ENFOQUE SIN FRICCIÓN",
    "chip1": "5 Palancas Previas",
    "chip2": "Bloque 25m / 50m",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE LA FRICCIÓN DE DISTRACCIÓN (1 = DESPEJADO, 5 = ALTA FRICCIÓN)",
    "step1Title": "¿Qué puntos de fricción están bloqueando tu trabajo profundo ahora?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de tu equipo.",
    "inputLabel": "Opcional: El entregable exacto que terminaré antes de mirar el teléfono (100 % local):",
    "ctaBtn": "Lanzar Plan de Trabajo Profundo",
    "resultBadge": "PASO 2 • TU LISTA DE DESPEGUE PARA TRABAJO PROFUNDO",
    "noteTitle": "Mi Entregable Concreto del Bloque",
    "meterLabel": "Preparación para Trabajo Profundo",
    "scriptTitle": "Compromiso Breve Antes de Empezar",
    "stepsTitle": "3 Ajustes Previos Antes de Pulsar el Temporizador",
    "stickyTitle": "¿Listo para correr tu bloque de enfoque ahora mismo?",
    "stickySub": "Abre gratis el Temporizador de Desconexión y Enfoque con descansos",
    "stickyBtn": "Abrir Timer →"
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
    "title": "Auditoria de Preparação para Trabalho Profundo | DopaBrain",
    "heroTitle": "Auditoria de Atrito e Prontidão para Trabalho Profundo",
    "heroLead": "Senta para produzir mas escorrega 40 minutos em pequenas distrações? Avalie 5 fatores localmente e comece um bloco limpo de 25 ou 50 minutos.",
    "metaDesc": "Senta para trabalhar e perde 40 minutos em pequenas distrações? Avalie 5 travas prévias localmente e inicie um bloco limpo de 25 ou 50 minutos.",
    "kicker": "CHECKLIST PRÉ-VOO • FOCO SEM ATRITO",
    "chip1": "5 Alavancas Prévias",
    "chip2": "Bloco 25m / 50m",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • MEÇA O ATRITO DE DISTRAÇÃO (1 = LIMPO, 5 = ALTO ATRITO)",
    "step1Title": "Quais atritos estão travando seu trabalho profundo agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada é enviado a servidores.",
    "inputLabel": "Opcional: A entrega exata que vou concluir antes de checar o celular (100 % local):",
    "ctaBtn": "Gerar Plano de Trabalho Profundo",
    "resultBadge": "PASSO 2 • SEU CHECKLIST DE DECOLAGEM DE FOCO",
    "noteTitle": "Minha Entrega Concreta do Bloco",
    "meterLabel": "Prontidão para Foco Profundo",
    "scriptTitle": "Frase de Compromisso Pré-Sessão",
    "stepsTitle": "3 Ajustes Rápidos Antes de Ligar o Timer",
    "stickyTitle": "Pronto para iniciar seu bloco focado agora?",
    "stickySub": "Abra grátis o Timer de Desconexão com pausas integradas",
    "stickyBtn": "Abrir Timer →"
  },
  "de": {
    "title": "Deep-Work-Bereitschafts- & Ablenkungs-Audit | DopaBrain",
    "heroTitle": "Deep-Work-Bereitschaft & Ablenkungs-Audit",
    "heroLead": "Du setzt dich an die Arbeit und verlierst doch 40 Minuten an Kleinkram? Bewerte 5 Starthebel lokal und starte einen glasklaren 25- oder 50-Minuten-Deep-Work-Block.",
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
    "metaDesc": "Am Schreibtisch gesessen und trotzdem 40 Minuten an kleine Ablenkungen verloren? Bewerte 5 Startfaktoren lokal und starte einen klaren 25- oder 50-Min-Block.",
    "kicker": "PRE-FLIGHT-CHECK • ZERO-FRICTION FOKUS",
    "chip1": "5 Start-Faktoren",
    "chip2": "25m / 50m Block",
    "step1Badge": "SCHRITT 1 • ABLENKUNGSREIBUNG PRÜFEN (1 = KLAR, 5 = HOCH)",
    "step1Title": "Welche Reibungspunkte blockieren deinen Deep Work genau jetzt?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal und privat in deinem Browser.",
    "inputLabel": "Optional: Konkretes Ergebnis vor dem nächsten Handy-Check (100 % lokal):",
    "ctaBtn": "Deep-Work-Blaupause starten",
    "resultBadge": "SCHRITT 2 • DEINE DEEP-WORK-STARTCHECKLISTE",
    "noteTitle": "Mein konkretes Lieferergebnis",
    "meterLabel": "Deep-Work-Bereitschaftswert",
    "scriptTitle": "Selbstverpflichtung vor dem Timerstart",
    "stepsTitle": "3 Handgriffe vor dem Drücken auf Start",
    "stickyTitle": "Bereit, deinen Fokusblock jetzt sofort zu starten?",
    "stickySub": "Öffne den kostenlosen Pomodoro-Timer mit eingebauten Pausen",
    "stickyBtn": "Timer öffnen →"
  },
  "fr": {
    "title": "Audit Deep Work & Friction Attentionnelle | DopaBrain",
    "heroTitle": "Audit Deep Work & Friction Attentionnelle",
    "heroLead": "Assis(e) pour avancer mais 40 minutes envolées en micro-interruptions ? Évaluez 5 leviers de préparation en local pour lancer un bloc propre de 25 ou 50 min.",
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
    "metaDesc": "Installé(e) pour travailler mais 40 minutes parties en micro-distractions ? Évaluez 5 leviers en local et lancez un bloc Deep Work net de 25 ou 50 minutes.",
    "kicker": "CHECK-LIST DÉCOLLAGE • FOCUS SANS FRICTION",
    "chip1": "5 leviers vérifiés",
    "chip2": "Bloc 25m / 50m",
    "step1Badge": "ÉTAPE 1 • MESURER LES FRICTIONS DE DÉPART (1 = FLUIDE, 5 = BLOQUANT)",
    "step1Title": "Qu’est-ce qui freine votre entrée en travail profond maintenant ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Livrable concret à boucler avant de regarder mon téléphone (100 % local) :",
    "ctaBtn": "Lancer mon plan Deep Work",
    "resultBadge": "ÉTAPE 2 • VOTRE CHECK-LIST DE DÉCOLLAGE DEEP WORK",
    "noteTitle": "Mon livrable concret ciblé",
    "meterLabel": "Score de préparation Deep Work",
    "scriptTitle": "Engagement court avant de lancer le minuteur",
    "stepsTitle": "3 réglages rapides avant d’appuyer sur Démarrer",
    "stickyTitle": "Prêt(e) à lancer votre bloc de concentration tout de suite ?",
    "stickySub": "Ouvrir le minuteur Pomodoro gratuit avec pauses intégrées",
    "stickyBtn": "Ouvrir minuteur →"
  },
  "ru": {
    "title": "Аудит готовности к глубокой работе | DopaBrain",
    "heroTitle": "Аудит готовности к глубокой работе",
    "heroLead": "Проверьте 5 источников трения и запустите чистый 25- или 50-минутный блок Deep Work.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डीप वर्क व डिस्ट्रैक्शन फ्रिक्शन ऑडिट | DopaBrain",
    "heroTitle": "डीप वर्क व डिस्ट्रैक्शन फ्रिक्शन ऑडिट",
    "heroLead": "5 प्री-फ़्लाइट फ़ोकस लीवर जांचें और 25 या 50 मिनट का डीप वर्क ब्लॉक शुरू करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Audit Kesiapan Deep Work & Distraksi | DopaBrain",
    "heroTitle": "Audit Kesiapan Deep Work & Distraksi",
    "heroLead": "Nilai 5 faktor persiapan fokus dan mulai blok kerja mendalam 25 atau 50 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Deep Work ve Dikkat Sürtünmesi Denetimi | DopaBrain",
    "heroTitle": "Deep Work ve Dikkat Sürtünmesi Denetimi",
    "heroLead": "5 odak hazırlık eksenini ölçün ve temiz bir 25 veya 50 dakikalık blok başlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "vague_goal",
    "en": "Vague Task Scope — Sitting down to \"work on project\" with no tiny visible finish line",
    "ko": "모호한 목표 — 눈에 보이는 작은 완료 기준 없이 막연히 \"프로젝트 하기\"",
    "zh": "目标过于宽泛 — 只想“做一下项目”，没有具体可见的完成线",
    "ja": "ゴールが曖昧 — 目に見える小さな完了ラインなしで漠然と始める",
    "de": "Vages Ziel — Sich an „das Projekt“ setzen ohne sichtbare kleine Ziellinie",
    "fr": "Objectif flou — S’asseoir pour « avancer sur le projet » sans livrable précis",
    "es": "Meta difusa — Sentarte a «avanzar el proyecto» sin una línea de llegada visible",
    "pt": "Meta vaga — Sentar para «adiantar o projeto» sem linha de chegada visível"
  },
  {
    "id": "phone_proximity",
    "en": "Phone Within Reach — Smartphone visible on desk creating passive temptation",
    "ko": "손 닿는 스마트폰 — 책상 위 폰이 시야에 들어와 무의식적 유혹 유발",
    "zh": "手机近在咫尺 — 屏幕就在桌面视线内，诱惑一直在线",
    "ja": "スマホが視界内 — 机の上にスマホが見えていて無意識に手が伸びる",
    "de": "Handy in Reichweite — Smartphone sichtbar auf dem Tisch als stille Versuchung",
    "fr": "Téléphone à portée de main — Smartphone visible sur le bureau qui tente en continu",
    "es": "Móvil al alcance — Tener el teléfono visible sobre la mesa tentando cada minuto",
    "pt": "Celular por perto — Deixar o aparelho à vista na mesa criando tentação passiva"
  },
  {
    "id": "energy_dip",
    "en": "Biological Dip — Starting heavy work hungry, dehydrated, or post-meal sluggish",
    "ko": "신체 에너지 저하 — 배고픔·수분 부족·식곤증 상태에서 무리하게 시작",
    "zh": "生理低谷 — 饿着肚子、缺水或饭后犯困时强行做重脑力活",
    "ja": "身体的エネルギー低下 — 空腹・水分不足・食後の眠気で重い作業に入る",
    "de": "Biologisches Tief — Hungrig, durstig oder nach dem Essen an schwere Aufgaben gehen",
    "fr": "Creux biologique — Attaquer un gros travail en ayant faim, soif ou sommeil",
    "es": "Bajón biológico — Empezar tareas exigentes con hambre, sed o pesadez tras comer",
    "pt": "Queda biológica — Iniciar tarefa pesada com fome, desidratado ou sonolento pós-refeição"
  },
  {
    "id": "perfection_freeze",
    "en": "First-Draft Perfectionism — Feeling pressured to produce polished output immediately",
    "ko": "초안 완벽주의 — 처음부터 완벽한 결과물을 내야 한다는 부담감",
    "zh": "初稿完美主义 — 总要求第一遍就写得无懈可击导致下不了笔",
    "ja": "初稿の完璧主義 — 最初から完成度の高いアウトプットを出そうとして止まる",
    "de": "Ersten-Entwurf-Perfektionismus — Druck, sofort perfekte Qualität liefern zu müssen",
    "fr": "Perfectionnisme du 1er jet — Pression de produire tout de suite quelque chose de parfait",
    "es": "Perfeccionismo de primer borrador — Exigirte un resultado pulido desde el minuto uno",
    "pt": "Perfeccionismo no rascunho — Exigir resultado perfeito logo na primeira tentativa"
  },
  {
    "id": "interruption_risk",
    "en": "Unprotected Time — Open calendar/chat inviting mid-block interruptions",
    "ko": "열린 방해 경로 — 채팅·알림·주변 요청에 언제든 끊길 수 있는 상태",
    "zh": "时段未设保护 — 日历和群聊完全敞开，随时可能被打断",
    "ja": "無防備な時間帯 — チャットや呼びかけでいつでも中断され得る状態",
    "de": "Ungeschützte Zeit — Offener Kalender oder Chat lädt Unterbrechungen ein",
    "fr": "Créneau non protégé — Messagerie et agenda ouverts à toute interruption",
    "es": "Tiempo sin blindar — Chat y calendario abiertos invitando interrupciones constantes",
    "pt": "Tempo desprotegido — Chat e agenda abertos convidando interrupções no meio do bloco"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Distraction Friction — Shrink to a 10-Minute Ugly-Draft Start",
      "D": "When friction is high, willpower loses to environment. Shrink the scope to 10 messy minutes and physically move your phone out of sight first.",
      "S": "\"I only need 10 imperfect minutes to break inertia. Once I start, momentum does the heavy lifting.\"",
      "L": [
        "Move your phone to another room or inside a zipped bag for the next 15 minutes.",
        "Write one ugly bullet list or rough paragraph—forbid editing until the timer rings.",
        "Set a 10-minute starter timer; stop guilt-free or extend by 15 minutes if flow kicks in."
      ]
    },
    "ko": {
      "T": "방해 마찰 높음 — 10분 \"대충 초안\"으로 진입 장벽을 확 낮추세요",
      "D": "마찰이 클 때는 의지력보다 환경 설계가 우선입니다. 먼저 폰을 시야 밖으로 치우고 10분짜리 거친 초안으로 시작해 보세요.",
      "S": "\"관성을 깨는 데는 완벽하지 않은 10분이면 충분해. 일단 시작하면 흐름이 나를 이끌어 줄 거야.\"",
      "L": [
        "스마트폰을 다른 방이나 가방 속에 넣고 15분간 시야에서 치우세요.",
        "수정은 금지하고 거친 메모나 초안 한 문단만 빠르게 써 내려가세요.",
        "10분 타이머만 켜고 시작하세요—끝난 뒤 흐름이 붙으면 15분만 연장합니다."
      ]
    },
    "zh": {
      "T": "分心阻力大 — 缩小成 10 分钟“允许粗糙”的破冰起跑",
      "D": "环境阻力大时，单纯靠意志力往往敌不过手机和琐事。先只做 10 分钟乱糟糟的草稿，并先把手机移出视线。",
      "S": "“我只需要不完美的 10 分钟来打破惯性。一旦动起来，惯性就会推着我走。”",
      "L": [
        "接下来 15 分钟把手机放去另一个房间或拉上拉链的包里。",
        "先敲一列粗糙要点或草稿段落——计时结束前禁止边写边改。",
        "只开 10 分钟起步计时；到了如果顺了再延 15 分钟，想停也毫无愧疚。"
      ]
    },
    "ja": {
      "T": "摩擦が高い状態 — 10分の「荒削り下書きスタート」へ縮小しよう",
      "D": "摩擦が強いときは意志力より環境設計が勝ちます。まずはスマホを視界から外し、10分だけ雑でOKな下書きで勢いをつけましょう。",
      "S": "「慣性を壊すのに必要なのは完璧じゃない10分だけ。動き出せばリズムが運んでくれる。」",
      "L": [
        "次の15分間、スマホを別室かチャック付きのバッグの中へしまう。",
        "構成メモや荒い段落を1つ書く—タイマーが鳴るまで推敲・修正を禁止する。",
        "10分スタータータイマーを押し、波に乗れたら15分だけ延長する。"
      ]
    },
    "de": {
      "T": "Hohe Ablenkungsreibung — Schrumpfe auf einen 10-Min-Rohentwurf",
      "D": "Bei hoher Reibung verliert Willenskraft gegen die Umgebung. Reduziere auf 10 unperfekte Minuten und schaffe das Handy außer Sichtweite.",
      "S": "„Ich brauche nur 10 unperfekte Minuten, um die Trägheit zu brechen. Danach trägt mich der Schwung.“",
      "L": [
        "Lege dein Handy für 15 Minuten in ein anderes Zimmer oder eine geschlossene Tasche.",
        "Schreibe eine grobe Stichpunktliste oder einen Rohentwurf – Editierverbot bis der Timer klingelt.",
        "Starte einen 10-Minuten-Timer; danach ohne Schuld stoppen oder bei Flow 15 Minuten verlängern."
      ]
    },
    "fr": {
      "T": "Forte friction — Réduisez à un départ « brouillon libre » de 10 minutes",
      "D": "Quand la friction est élevée, l’environnement bat la volonté. Ramenez l’enjeu à 10 minutes imparfaites et éloignez votre téléphone.",
      "S": "« Je n’ai besoin que de 10 minutes imparfaites pour casser l’inertie. Ensuite l’élan prend le relais. »",
      "L": [
        "Mettez votre téléphone dans une autre pièce ou un sac fermé pour 15 minutes.",
        "Rédigez une liste brute ou un premier jet sans rien corriger avant la sonnerie.",
        "Lancez un minuteur de 10 min : arrêtez sans culpabiliser ou prolongez de 15 min si ça coule."
      ]
    },
    "es": {
      "T": "Fricción alta — Reduce el arranque a 10 minutos de borrador imperfecto",
      "D": "Cuando la fricción es alta, el entorno vence a la fuerza de voluntad. Baja la barra a 10 minutos sin editar y aparta el móvil de tu vista primero.",
      "S": "«Solo necesito 10 minutos imperfectos para romper la inercia; luego el impulso hace el resto.»",
      "L": [
        "Lleva el teléfono a otra habitación o dentro de una mochila cerrada durante los próximos 15 min.",
        "Escribe una lista fea o un párrafo en bruto — prohíbete editar hasta que suene la alarma.",
        "Pon un temporizador de arranque de 10 minutos; decide al sonar si paras tranquilo o sigues 15 más."
      ]
    },
    "pt": {
      "T": "Atrito alto — Encolha o início para 10 minutos de rascunho feio",
      "D": "Quando o atrito está alto, o ambiente vence a força de vontade. Reduza a meta para 10 minutos imperfeitos e tire o celular do campo de visão primeiro.",
      "S": "«Só preciso de 10 minutos imperfeitos para quebrar a inércia; depois o embalo me carrega.»",
      "L": [
        "Coloque o celular em outro cômodo ou dentro da bolsa fechada pelos próximos 15 minutos.",
        "Escreva tópicos crus ou um primeiro parágrafo sem polir — proibido editar antes do alarme.",
        "Use um timer inicial de 10 minutos; ao tocar, pare sem culpa ou estenda por mais 15 se fluir."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Solid Setup — Lock One 25-Minute Single-Deliverable Sprint",
      "D": "You are one small boundary away from smooth deep work. Define your exact 25-minute output and silence pings before starting.",
      "S": "\"25 clean minutes on one deliverable, then a real 5-minute break away from screens.\"",
      "L": [
        "State the exact visible output you want in 25 minutes.",
        "Enable Do Not Disturb and close messaging tabs until the bell rings.",
        "Stand up and stretch during your 5-minute break instead of scrolling feeds."
      ]
    },
    "ko": {
      "T": "양호한 준비 상태 — 25분 단일 목표 스프린트를 실행하세요",
      "D": "작은 경계 하나만 세우면 곧바로 몰입할 수 있습니다. 25분 뒤 끝낼 결과물 하나를 정하고 알림을 잠시 끄세요.",
      "S": "\"25분 동안 딱 한 가지 결과물에만 집중하고, 끝나면 화면 없는 5분 휴식을 갖자.\"",
      "L": [
        "25분 뒤에 눈에 보일 구체적 결과물 하나를 확정하세요.",
        "방해 금지 모드를 켜고 타이머가 울릴 때까지 메신저 탭을 닫아두세요.",
        "5분 휴식 때는 피드 스크롤 대신 일어나 가볍게 스트레칭하세요."
      ]
    },
    "zh": {
      "T": "状态稳妥 — 锁定一个 25 分钟单成果冲刺",
      "D": "你距离顺畅深度工作只差一个明确小边界。先定下 25 分钟后要交出的成品，并静音提醒。",
      "S": "“专心做 25 分钟这一个成果，结束后离开屏幕真真正正休息 5 分钟。”",
      "L": [
        "用一句话写明 25 分钟后你想看到的可见输出。",
        "开启勿扰模式，在铃响前关掉所有聊天标签。",
        "5 分钟休息时站起来活动伸展，别刷信息流。"
      ]
    },
    "ja": {
      "T": "良好な土台 — 25分の単一アウトプット・スプリントを実行しよう",
      "D": "あと小さな境界を1つ引くだけでスムーズに没入できます。25分後の成果物を1つ決め、通知を静かにして始めましょう。",
      "S": "「1つの成果物に25分集中し、終わったら画面を離れて5分ちゃんと休む。」",
      "L": [
        "25分後に目に見える具体的な完了ラインを1文で決める。",
        "おやすみモードをONにし、チャットのタブはベルが鳴るまで閉じる。",
        "5分休憩はSNS閲覧ではなく立って軽くストレッチをする。"
      ]
    },
    "de": {
      "T": "Solides Setup — Einen 25-Minuten-Sprint auf ein Ergebnis festnageln",
      "D": "Dir fehlt nur eine kleine Grenze zu flüssigem Deep Work. Definiere deinen klaren 25-Min-Output und schalte Pings stumm.",
      "S": "„25 saubere Minuten für ein Ergebnis – danach 5 Minuten echte Pause weg vom Bildschirm.“",
      "L": [
        "Benenne exakt das sichtbare Ergebnis für die nächsten 25 Minuten.",
        "Aktiviere „Nicht stören“ und schließe Chat-Tabs bis zum Signal.",
        "Stehe in der 5-Minuten-Pause kurz auf, statt Feeds zu scrollen."
      ]
    },
    "fr": {
      "T": "Bonne base — Verrouillez un sprint de 25 min sur un seul livrable",
      "D": "Une simple limite suffit pour entrer dans le flux. Précisez votre livrable exact des 25 minutes et coupez les alertes.",
      "S": "« 25 minutes nettes sur un seul livrable, puis 5 vraies minutes de pause loin de l’écran. »",
      "L": [
        "Formulez exactement le résultat visible voulu d’ici 25 minutes.",
        "Activez Ne pas déranger et fermez les onglets de messagerie.",
        "Levez-vous et étirez-vous pendant les 5 minutes de pause au lieu de scroller."
      ]
    },
    "es": {
      "T": "Base sólida — Fija un sprint de 25 minutos con un único entregable",
      "D": "Estás a un límite pequeño de entrar en ritmo fluido. Define tu entregable exacto de 25 minutos y silencia avisos antes de iniciar.",
      "S": "«25 minutos limpios en un solo entregable y después 5 minutos reales lejos de pantallas.»",
      "L": [
        "Escribe exactamente qué resultado visible quieres tener al minuto 25.",
        "Activa No Molestar y cierra pestañas de mensajería hasta que suene la campana.",
        "Levántate a estirar en tus 5 minutos de pausa en lugar de abrir redes."
      ]
    },
    "pt": {
      "T": "Base sólida — Trave um sprint de 25 minutos para uma única entrega",
      "D": "Você está a um pequeno limite do fluxo constante. Defina a entrega exata dos 25 minutos e silencie alertas antes de começar.",
      "S": "«25 minutos limpos em uma única entrega e depois 5 minutos reais longe das telas.»",
      "L": [
        "Defina qual resultado visível exato quer ver pronto em 25 minutos.",
        "Ative o Não Perturbe e feche abas de mensagens até o timer tocar.",
        "Levante e alongue na pausa de 5 minutos em vez de rolar o feed."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Peak Deep Work Readiness — Run a 45–50 Minute Flow Block",
      "D": "Your goal, energy, and environment are aligned. Protect a 45–50 minute uninterrupted window for your highest-impact creation.",
      "S": "\"Everything is set—I am protecting the next 50 minutes for calm, high-craft work.\"",
      "L": [
        "Begin immediately on the hardest 20% of your deliverable.",
        "Keep a scratchpad beside you to jot down stray ideas without leaving the work.",
        "Reward completion with a 10-minute walk, sunlight, or hydration break."
      ]
    },
    "ko": {
      "T": "최적의 딥워크 준비 완료 — 45~50분 깊은 몰입 블록을 추천합니다",
      "D": "목표·에너지·환경이 모두 정렬되었습니다. 방해 없는 45~50분 블록으로 가장 임팩트 큰 작업을 완성하세요.",
      "S": "\"준비는 끝났어—다음 50분은 온전히 깊고 완성도 높은 작업에 집중한다.\"",
      "L": [
        "과제에서 가장 까다로운 핵심 20% 부분부터 바로 착수하세요.",
        "떠오르는 다른 아이디어는 옆 메모지에만 적고 작업 창을 벗어나지 마세요.",
        "완료 후에는 10분 산책·햇볕·수분 보충으로 뇌를 충분히 회복하세요."
      ]
    },
    "zh": {
      "T": "深度工作满分就绪 — 开启 45～50 分钟心流大块",
      "D": "你的目标、精力与环境均已就位。立刻把这段 45～50 分钟的无打扰时间用来打磨最具影响力的创作。",
      "S": "“万事俱备——我要把接下来 50 分钟全部留给沉静而高水准的深耕。”",
      "L": [
        "直接从交付件最核心、最吃力的 20% 动工。",
        "手边放一张草稿纸随手记下冒出的好点子，手头工作不中断。",
        "结束后用 10 分钟散步、晒太阳或补水来巩固奖励感。"
      ]
    },
    "ja": {
      "T": "ディープワーク万全 — 45〜50分の深いフローブロックを実行しよう",
      "D": "目標・エネルギー・環境がすべて整っています。最も価値の高い創造的アウトプットに邪魔されない45〜50分を捧げましょう。",
      "S": "「準備は整った—次の50分を静かで質の高い集中仕事に充てよう。」",
      "L": [
        "成果物の中で最も骨の折れる核心20%からすぐ取りかかる。",
        "浮かんだ別アイデアは横のメモ紙に書き留め、作業画面から離れない。",
        "完了後は10分の散歩・日光・水分補給でしっかり報酬休息を取る。"
      ]
    },
    "de": {
      "T": "Optimale Deep-Work-Bereitschaft — 45–50 Minuten Flow-Block starten",
      "D": "Ziel, Energie und Umfeld passen zusammen. Schütze jetzt ein ungestörtes 45–50-Minuten-Fenster für deine wirkungsvollste Arbeit.",
      "S": "„Alles steht bereit – die nächsten 50 Minuten gehören ruhiger, hochwertiger Vertiefung.“",
      "L": [
        "Beginne direkt mit den anspruchsvollsten 20 % deines Ergebnisses.",
        "Parke abschweifende Ideen auf einem Zettel neben dir, ohne den Fokus zu verlassen.",
        "Belohne den Abschluss mit 10 Minuten Spaziergang, Licht oder Wasser."
      ]
    },
    "fr": {
      "T": "Préparation optimale — Lancez un bloc Deep Work de 45 à 50 min",
      "D": "Objectif, énergie et environnement sont alignés. Protégez un créneau continu de 45 à 50 minutes pour votre travail le plus décisif.",
      "S": "« Tout est prêt — je protège les 50 prochaines minutes pour un travail calme et exigeant. »",
      "L": [
        "Attaquez d’emblée les 20 % les plus exigeants de votre livrable.",
        "Notez les idées parasites sur un papier à côté sans quitter votre tâche.",
        "Récompensez la fin du bloc par 10 min de marche, lumière ou hydratation."
      ]
    },
    "es": {
      "T": "Preparación óptima — Corre un bloque profundo de 45–50 minutos",
      "D": "Tu meta, energía y entorno están alineados. Protege una franja continua de 45–50 minutos para tu trabajo de mayor impacto.",
      "S": "«Todo está listo; protejo los próximos 50 minutos para trabajar con calma y precisión.»",
      "L": [
        "Empieza de inmediato por el 20 % más exigente de tu entregable.",
        "Ten una hoja al lado para anotar ideas sueltas sin salir del enfoque.",
        "Premia el cierre con 10 minutos de caminata, luz natural o agua."
      ]
    },
    "pt": {
      "T": "Prontidão máxima — Rode um bloco profundo de 45–50 minutos",
      "D": "Objetivo, energia e ambiente estão alinhados. Proteja 45–50 minutos ininterruptos para sua entrega de maior valor.",
      "S": "«Tudo pronto — protejo os próximos 50 minutos para produzir com calma e qualidade.»",
      "L": [
        "Comece de imediato pelos 20 % mais difíceis e importantes da entrega.",
        "Mantenha um rascunho ao lado para anotar ideias passageiras sem sair do foco.",
        "Recompense a conclusão com 10 minutos de caminhada, luz natural ou água."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_deep_work_v1";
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
      window.gtag('event', "deep_work_readiness_complete", {
        tool_slug: "deep-work-focus-readiness",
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
      var shareUrl = "https://dopabrain.com/portal/tools/deep-work-focus-readiness.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "deep-work-focus-readiness",
        filename: "dopabrain-deep-work-focus-readiness-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
        accent2: "#0ea5e9"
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
