/* 3-Minute Post-Meeting Clarity & Action Distiller
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "3-Minute Post-Meeting Clarity & Action Distiller | DopaBrain",
    "metaDesc": "Walking out of 4 meetings with messy notes and zero clue who owns what? Audit 5 meeting-fog leaks locally and lock a crisp 3-line Decision / Owner / Next-Step recap.",
    "kicker": "WORK CLARITY • 3-MINUTE POST-MEETING ACTION DISTILLER",
    "heroTitle": "3-Minute Post-Meeting Clarity & Action Distiller",
    "heroLead": "Walking out of 4 meetings with messy notes and zero clue who owns what? Audit 5 meeting-fog leaks locally and lock a crisp 3-line Decision / Owner / Next-Step recap.",
    "chip1": "5 Fog Leaks",
    "chip2": "3-Line Recap",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR POST-MEETING CLARITY LEAKS (1 = CRISP, 5 = FOGGY)",
    "step1Title": "What turns meetings into lingering cognitive clutter?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE concrete action + deadline I actually own from my last meeting (100% local):",
    "ctaBtn": "Build My 3-Minute Meeting Clarity Recap",
    "resultBadge": "STEP 2 • YOUR ZERO-FOG MEETING ACTION PROTOCOL",
    "noteTitle": "My Confirmed Owner Action",
    "meterLabel": "Meeting Action Clarity",
    "scriptTitle": "3-Line Alignment Follow-Up Template",
    "stepsTitle": "3 Habits That Cut Re-Meetings & Mental Carryover in Half",
    "stickyTitle": "Ready to knock out your top post-meeting action in 25 focused minutes?",
    "stickySub": "Launch the free Pomodoro Focus Timer",
    "stickyBtn": "Start Focus →",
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
    "title": "회의 직후 3분 핵심 결정·액션 정리 & 뇌 비우기 툴 | DopaBrain",
    "metaDesc": "회의 4개를 연달아 마치고 나니 메모만 어지럽고 누가 뭘 맡았는지 헷갈리나요? 5가지 회의 안개 원인을 점검하고 결정·담당·다음 행동 3줄로 뇌를 비우세요.",
    "kicker": "업무 명료화 · 회의 직후 3분 핵심 액션·결정 요약 정리기",
    "heroTitle": "회의 직후 3분 핵심 결정·액션 정리 & 뇌 비우기 툴",
    "heroLead": "회의 4개를 연달아 마치고 나니 메모만 어지럽고 누가 뭘 맡았는지 헷갈리나요? 5가지 회의 안개 원인을 점검하고 결정·담당·다음 행동 3줄로 뇌를 비우세요.",
    "chip1": "5가지 회의 안개",
    "chip2": "3줄 핵심 요약",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 회의 후 실행력 누수 습관 점검 (1 = 선명, 5 = 흐릿함)",
    "step1Title": "회의가 끝난 뒤에도 머릿속을 무겁게 만드는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 방금 회의에서 내가 실제로 맡은 행동 1가지 + 기한 (100% 로컬):",
    "ctaBtn": "내 3분 회의 핵심 액션 정리 보기",
    "resultBadge": "2단계 • 회의 안개를 지우는 3분 요약 프로토콜",
    "noteTitle": "내가 맡은 확정 액션 1줄",
    "meterLabel": "회의 실행 명료도",
    "scriptTitle": "회의 직후 공유하는 3줄 정렬 템플릿",
    "stepsTitle": "중복 회의와 머릿속 잔상을 절반으로 줄이는 3습관",
    "stickyTitle": "정리한 핵심 액션 1건을 25분 집중 타이머로 바로 끝내 볼까요?",
    "stickySub": "무료 25분 뽀모도로 타이머 시작",
    "stickyBtn": "집중 시작 →",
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
    "title": "会后3分钟决策与待办提炼清脑工具 | DopaBrain",
    "heroTitle": "会后3分钟决策与待办提炼清脑工具",
    "heroLead": "连轴转开完几场会，笔记本写满废话却没人搞得清下一步谁干？本地排查5大会议迷雾，用“结论/负责人/时间”3行纪要瞬间释放大脑RAM。",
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
    "metaDesc": "连开4个会记了一堆混乱笔记却不知道到底谁负责什么？本地排查5大会议信息迷雾，3分钟拎清“结论 / 负责人 / 截止时间”清空大脑内存。",
    "kicker": "高效协同 • 会后3分钟结论与行动提炼器",
    "chip1": "5大会议迷雾",
    "chip2": "3行极简纪要",
    "step1Badge": "第 1 步 • 评估会后执行力遗漏点（1 = 清晰，5 = 迷糊一片）",
    "step1Title": "是什么让开完的会一直在脑子里嗡嗡作响却落不了地？",
    "step1Sub": "会议行动笔记100%留在当前浏览器，商业与工作内容零外传。",
    "inputLabel": "选填：刚散的场里真正归我负责的这1件事 + 明确死线（100%本地）：",
    "ctaBtn": "提炼我的3分钟会后对齐纪要",
    "resultBadge": "第 2 步 • 你的零迷雾会后行动提炼方案",
    "noteTitle": "我已认领的确定行动",
    "meterLabel": "会议行动清晰度",
    "scriptTitle": "会后3分钟群发确认 3 行标准对齐模板",
    "stepsTitle": "让重复对齐会和会后心累减半的3个习惯",
    "stickyTitle": "准备用25分钟一口气干完刚提炼出的那1件首要行动？",
    "stickySub": "打开免费番茄专注计时器立刻推进",
    "stickyBtn": "开始专注 →"
  },
  "ja": {
    "title": "会議後3分・決定事項＆アクション抽出クリアツール | DopaBrain",
    "heroTitle": "会議後3分・決定事項＆アクション抽出ツール",
    "heroLead": "連続会議のあと「結局だれがいつまでに？」が残ると脳がずっと疲れます。5つの会議ロス要因をローカル点検し、3行の合意メモで頭を即クリアに。",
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
    "metaDesc": "会議を4本ハシゴしてメモだけ散らかり誰が何をやるか曖昧になっていませんか？5つの会議ボヤケ要因を点検し、決定・担当・期限の3行へ即圧縮します。",
    "kicker": "仕事の明晰化 • 会議直後3分アクション抽出",
    "chip1": "5つの会議霧",
    "chip2": "3行合意まとめ",
    "step1Badge": "STEP 1 • 会議後の曖昧さ・抜け漏れを評価（1 = 明確、5 = モヤモヤ）",
    "step1Title": "会議が終わったあとも頭を重くし続けている習慣は何ですか？",
    "step1Sub": "入力内容や担当メモはブラウザ内だけに保存され、外部に送信されません。",
    "inputLabel": "任意：直前の会議で実際に自分が担当するアクション1つ＋期限（100% ローカル）：",
    "ctaBtn": "3分・会議アクション整理を作成する",
    "resultBadge": "STEP 2 • 霧を晴らす3分間アクション確定プロトコル",
    "noteTitle": "確定した自分の担当アクション",
    "meterLabel": "会議後の実行明晰度",
    "scriptTitle": "会議直後にそのまま送れる3行確認テンプレート",
    "stepsTitle": "やり直し会議と脳の持ち越し疲労を半減させる3習慣",
    "stickyTitle": "抽出した最優先アクション1件を25分集中タイマーで片づけますか？",
    "stickySub": "無料の25分ポモドーロタイマーを開く",
    "stickyBtn": "25分集中 →"
  },
  "es": {
    "title": "Resumen de Claridad y Acciones en 3 Minutos Posreunión | DopaBrain",
    "metaDesc": "¿Sales de 4 reuniones con apuntes desordenados sin saber quién hace qué? Audita 5 fugas de claridad y redacta un cierre en 3 líneas: Decisión / Responsable / Fecha.",
    "kicker": "CLARIDAD LABORAL • DESTILADOR DE ACCIONES POSREUNIÓN",
    "heroTitle": "Destilador de Claridad y Acciones en 3 Minutos Posreunión",
    "heroLead": "¿Acabas el día con notas caóticas de 4 llamadas sin dueño ni plazo claro? Detecta 5 fugas de niebla y fija un cierre de 3 líneas al terminar.",
    "chip1": "5 Fugas de claridad",
    "chip2": "Cierre en 3 líneas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • REVISA TUS FUGAS TRAS REUNIONES (1 = NÍTIDO, 5 = CONFUSO)",
    "step1Title": "¿Qué convierte las llamadas en ruido pendiente en tu cabeza?",
    "step1Sub": "Tus respuestas permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: La ÚNICA acción + fecha que realmente es mía tras mi última reunión:",
    "ctaBtn": "Generar mi plantilla de cierre en 3 minutos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE REUNIONES SIN NIEBLA",
    "noteTitle": "Mi acción confirmada como responsable",
    "meterLabel": "Claridad de acuerdos de reunión",
    "scriptTitle": "Plantilla de seguimiento alineado en 3 líneas",
    "stepsTitle": "3 hábitos que reducen a la mitad repreguntas y carga mental",
    "stickyTitle": "¿Listo para despachar tu acción clave en 25 minutos enfocados?",
    "stickySub": "Abre gratis el Temporizador Pomodoro",
    "stickyBtn": "Iniciar foco →",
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
    "title": "Destilador de Clareza e Ações em 3 Min Pós-Reunião | DopaBrain",
    "metaDesc": "Saindo de 4 reuniões com anotações confusas sem saber quem entrega o quê? Audite 5 vazamentos e feche um resumo de 3 linhas: Decisão / Dono / Prazo.",
    "kicker": "CLAREZA NO TRABALHO • DESTILADOR DE AÇÕES PÓS-REUNIÃO",
    "heroTitle": "Destilador de Clareza e Ações em 3 Minutos Pós-Reunião",
    "heroLead": "Fechando 4 reuniões com bloco de notas gigante e zero dono claro por tarefa? Mapeie 5 fugas de clareza e envie um resumo de 3 linhas.",
    "chip1": "5 Fugas de clareza",
    "chip2": "Resumo de 3 linhas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS VAZAMENTOS PÓS-CALL (1 = NÍTIDO, 5 = NEBULOSO)",
    "step1Title": "O que transforma reuniões em entulho mental acumulado depois?",
    "step1Sub": "Suas respostas permanecem 100% privadas no navegador local.",
    "inputLabel": "Opcional: A ÚNICA entrega + prazo sob minha responsabilidade da última call:",
    "ctaBtn": "Gerar meu resumo de clareza em 3 minutos",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE AÇÕES SEM NÉVOA",
    "noteTitle": "Minha entrega confirmada como dono",
    "meterLabel": "Clareza de ações pós-reunião",
    "scriptTitle": "Modelo de alinhamento em 3 linhas",
    "stepsTitle": "3 hábitos que cortam retrabalho e reuniões repetidas pela metade",
    "stickyTitle": "Pronto para resolver sua principal ação em 25 minutos focados?",
    "stickySub": "Abra o Timer Pomodoro gratuito",
    "stickyBtn": "Iniciar foco →",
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
    "title": "3-Minuten Nach-dem-Meeting Klärungs- & Action-Extraktor | DopaBrain",
    "heroTitle": "3-Minuten Meeting-Nachlese & Action-Extraktor",
    "heroLead": "Statt endlosem Mitschreiben voller Fragezeichen: Analysiere 5 Meeting-Nebel-Fallen lokal und schließe jeden Call mit 3 sauberen Zeilen (Entschieden / Wer / Bis wann).",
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
    "metaDesc": "Nach 4 Meetings chaotische Notizen und keinen Plan, wer was übernimmt? Prüfe 5 Meeting-Nebel-Fallen lokal für ein glasklares 3-Zeilen-Recap.",
    "kicker": "ARBEITSKLARHEIT • 3-MIN-MEETING-EXTRAKTOR",
    "chip1": "5 Nebel-Lecks",
    "chip2": "3-Zeilen-Recap",
    "step1Badge": "SCHRITT 1 • MEETING-KLARHEITS-LECKS PRÜFEN (1 = KLAR, 5 = NEBLIG)",
    "step1Title": "Was macht deine Meetings zu zähem geistigem Ballast?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die EINE Aufgabe + Frist, die ich wirklich selbst übernehme (100 % lokal):",
    "ctaBtn": "Mein 3-Minuten-Meeting-Recap bauen",
    "resultBadge": "SCHRITT 2 • DEIN KLARES MEETING-ABSCHLUSS-PROTOKOLL",
    "noteTitle": "Meine bestätigte eigene Aufgabe",
    "meterLabel": "Meeting-Umsetzungsklarheit",
    "scriptTitle": "3-Zeilen-Abstimmungsnachricht nach dem Call",
    "stepsTitle": "3 Gewohnheiten, die Rückfragen & Folgemeetings halbieren",
    "stickyTitle": "Direkt die wichtigste Aufgabe aus dem Meeting in 25 Min. wegarbeiten?",
    "stickySub": "Kostenlosen Pomodoro-Fokus-Timer starten",
    "stickyBtn": "Fokus starten →"
  },
  "fr": {
    "title": "Synthèse Après-Réunion & Plan d’Action en 3 Min | DopaBrain",
    "heroTitle": "Extracteur d’Actions Après-Réunion en 3 Min",
    "heroLead": "Des notes pleines mais des responsabilités floues ? Repérez 5 causes de brouillard en local et sortez de chaque appel avec 3 lignes nettes qui libèrent votre esprit.",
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
    "metaDesc": "Sortir de 4 réunions avec des notes brouillonnes sans savoir qui fait quoi ? Auditez 5 fuites de clarté en local pour verrouiller un récap Décision / Responsable / Date.",
    "kicker": "EFFICACITÉ PRO • SYNTHÈSE RÉUNION 3 MIN",
    "chip1": "5 sources de flou",
    "chip2": "Récap en 3 lignes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES PERTES APRÈS RÉUNION (1 = NET, 5 = FLOU)",
    "step1Title": "Qu’est-ce qui transforme vos réunions en charge mentale résiduelle ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : L’action précise + échéance dont je suis vraiment responsable (100 % local) :",
    "ctaBtn": "Générer ma synthèse en 3 minutes",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE ZÉRO BROUILLARD",
    "noteTitle": "Mon action confirmée avec échéance",
    "meterLabel": "Clarté d’exécution post-réunion",
    "scriptTitle": "Modèle de suivi en 3 lignes après appel",
    "stepsTitle": "3 réflexes qui divisent par deux les réunions de recalage",
    "stickyTitle": "Boucler votre action prioritaire issue de l’appel en 25 min chrono ?",
    "stickySub": "Lancer notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Lancer 25m →"
  },
  "ru": {
    "title": "3-минутный дистиллятор решений и задач после встреч | DopaBrain",
    "heroTitle": "3-минутный дистиллятор решений и задач после встреч",
    "heroLead": "Снимите туман после созвонов с помощью 3 строк: Решение, Ответственный и Срок.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "3-मिनट पोस्ट-मीटिंग एक्शन और निर्णय डिस्टिलर | DopaBrain",
    "heroTitle": "3-मिनट पोस्ट-मीटिंग एक्शन और निर्णय डिस्टिलर",
    "heroLead": "मीटिंग की उलझन दूर करें और निर्णय, ज़िम्मेदारी व तारीख की 3-लाइन समरी बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Penyaring Keputusan & Aksi Rapat 3 Menit | DopaBrain",
    "heroTitle": "Penyaring Keputusan & Aksi Rapat 3 Menit",
    "heroLead": "Hilangkan kabut otak usai rapat dengan ringkasan 3 baris Keputusan, PIC, dan Tenggat.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "3 Dakikalık Toplantı Karar ve Eylem Özeti Aracı | DopaBrain",
    "heroTitle": "3 Dakikalık Toplantı Karar ve Eylem Özeti Aracı",
    "heroLead": "Toplantı sonrası bulanıklığı Karar, Sorumlu ve Tarih şeklinde 3 satırda netleştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "back_to_back_zero_gap",
    "en": "Zero 3-Min Post-Call Buffer — Jumping straight into the next Zoom before writing 2 bullets",
    "ko": "연속 회의 0분 간격 — 2줄 정리도 못 하고 바로 다음 화상회의로 넘어감",
    "zh": "连轴无缝接力——还没写下2行纪要，一秒没歇直接点进下一个视频会",
    "ja": "連続会議の隙間ゼロ——2行まとめる間もなく次の通話へ飛び込んでいる",
    "de": "Null Pause nach Calls: sofort ins nächste Zoom springen vor 2 Zeilen Recap",
    "fr": "Enchaînement sans 3 min de sas : sauter dans l’appel suivant avant de noter 2 points",
    "es": "Sin buffer de 3 minutos — Saltar directo a la siguiente llamada sin escribir 2 puntos",
    "pt": "Zero pausa pós-call de 3 min — Entrar na próxima chamada antes de anotar 2 tópicos"
  },
  {
    "id": "verbatim_transcript_mess",
    "en": "Wall-of-Text Notes — Typing everything spoken without highlighting final decisions",
    "ko": "받아쓰기 메모 — 대화 내용을 다 적느라 정작 최종 결정 사항이 안 보임",
    "zh": "流水账速记混乱——把大家聊的废话全打下来，反而看不清最终拍板了什么",
    "ja": "文字起こしメモ——会話全部を書き取るせいで最終決定が埋もれる",
    "de": "Textwand-Protokoll: alles mittippen, ohne finale Beschlüsse hervorzuheben",
    "fr": "Notes fleuves mot à mot noyant les vraies décisions prises",
    "es": "Muros de transcripción — Escribir todo lo hablado sin resaltar decisiones finales",
    "pt": "Muro de transcrição — Digitar tudo o que foi dito sem destacar decisões"
  },
  {
    "id": "orphan_action_items",
    "en": "\"We Should...\" Orphan Tasks — Leaving calls with vague wishes instead of 1 named owner + date",
    "ko": "주인 없는 \"우리 해보자\" — 담당자와 날짜 없는 막연한 다짐으로 끝남",
    "zh": "“改天大家推动一下”无主任务——散会只有虚无愿望，没有1个人名和截止日期",
    "ja": "「みんなで進めよう」の持ち主不在——担当名と期日のない曖昧な誓いで終わる",
    "de": "Waisen-Aufgaben („Wir sollten mal…“) ohne benannte Person und Datum",
    "fr": "Tâches orphelines (« il faudrait qu’on… ») sans responsable nommé ni date",
    "es": "Tareas huérfanas — Salir con \"habría que...\" en lugar de 1 nombre y 1 fecha",
    "pt": "Tarefas órfãs (\"devíamos...\") — Sair com vontades vagas sem 1 dono e data"
  },
  {
    "id": "unwritten_memory",
    "en": "Trusting Tired Memory — Assuming \"I’ll remember that Friday task\" after 5 calls",
    "ko": "피곤한 기억력 과신 — 회의 5개 돌면서 \"금요일 할 일 기억하겠지\" 하고 안 적음",
    "zh": "高估疲惫脑容量——连续5个会后还自信觉得“周五那事儿我肯定记得”，从不记进清单",
    "ja": "疲れた記憶への過信——5本会議のあと「金曜の件は覚えているはず」とメモしない",
    "de": "Müdem Gedächtnis trauen: nach 5 Calls nicht notieren, was bis Freitag ansteht",
    "fr": "Faire confiance à sa mémoire fatiguée après 5 appels sans rien noter",
    "es": "Confiar en memoria cansada — Creer \"me acuerdo el viernes\" tras 5 llamadas seguidas",
    "pt": "Confiar na memória cansada — Achar \"vou lembrar na sexta\" após 5 calls"
  },
  {
    "id": "silent_confusion",
    "en": "Polite Nodding — Staying quiet when scope or priority feels fuzzy at minute 58",
    "ko": "모호한 끄덕임 — 종료 2분 전 범위가 애매한데 그냥 고개만 끄덕이고 나옴",
    "zh": "礼貌性陪笑点头——第58分钟其实完全没听清范围或优先级，却不好意思问直接散会",
    "ja": "曖昧な愛想うなずき——終了2分前に優先度や範囲が曖昧なまま黙って会議を出る",
    "de": "Höfliches Nicken bei Minute 58, obwohl Ziel und Priorität unklar geblieben sind",
    "fr": "Hocher poliment la tête à la 58e minute malgré un flou total sur la priorité",
    "es": "Asentir por cortesía — Callar al minuto 58 cuando el alcance o prioridad queda borroso",
    "pt": "Concordar por educação — Ficar quieto no minuto 58 com escopo ainda confuso"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Meeting Fog — End Calls 3 Min Early & Post a 3-Line Decision / Owner / Date Note",
      "D": "Cognitive load research shows uncaptured verbal commitments consume active working memory all afternoon. Spending 180 seconds writing Decision + Owner + Due Date immediately clears mental RAM.",
      "S": "\"Quick 3-line recap so we stay aligned: 1) Decided: [X] · 2) Next step: [Owner -> Task by Date] · 3) Open parking lot: [Y]. Let me know if I missed anything!\"",
      "L": [
        "Reserve the last 3 minutes of every meeting to ask: \"Just to confirm—who owns what by when?\"",
        "Capture only Decisions & Actions (skip verbatim quotes) onto ONE single running inbox.",
        "Take 60 seconds away from screens between calls to flush attention residue."
      ]
    },
    "ko": {
      "T": "회의 안개 높음 — 종료 3분 전 \"결정·담당·기한\" 3줄을 소리 내어 확인하고 메모하세요",
      "D": "인지 부하 연구에 따르면 기록되지 않은 구두 약속은 오후 내내 작업 기억을 점유합니다. 회의 직후 3분만 투자해 결정·담당·기한 3줄을 남기면 뇌 메모리가 즉시 비워집니다.",
      "S": "\"회의 핵심 3줄 정리드립니다: 1) 확정 결정: [X] · 2) 다음 액션: [담당자/기한] · 3) 보류 안건: [Y]. 수정할 부분 있으면 편히 말씀 주세요!\"",
      "L": [
        "모든 회의 종료 3분 전에 \"정리하면 누가 언제까지 무엇을 맡는 걸로 할까요?\"를 확인하세요.",
        "받아쓰기 대신 최종 결정과 담당 액션만 딱 1곳의 메인 메모장에 모으세요.",
        "회의 사이 60초만 화면에서 눈을 떼고 숨을 고르며 주의 잔류를 털어내세요."
      ]
    },
    "zh": {
      "T": "高会议迷雾——提前3分钟收尾，当场敲定“结论 / 负责人 / 日期”3行字",
      "D": "认知负荷研究表明，未落纸的口头承诺整个下午都在后台偷占你的工作记忆。花180秒写出“定了什么、谁来干、几号交”，能瞬间释放大脑内存。",
      "S": "“快速对齐3行免得后面跑偏：1) 已定：[X] · 2) 下一步：[负责人 -> 事项 / 几号前] · 3) 暂搁待议：[Y]。如有遗漏欢迎补充！”",
      "L": [
        "每次开会最后3分钟固定由你发问：“散会前核对一句——这事谁牵头、几号对齐？”",
        "彻底放弃逐字记录，只往同一个收容本里抓“决策 + 负责人待办”",
        "每两场会议之间强制离屏走动60秒，冲刷掉上一场残余注意力"
      ]
    },
    "ja": {
      "T": "会議霧が濃い状態——3分前に切り上げ「決定・担当・期日」の3行を出す",
      "D": "認知負荷研究では、書き留めていない口頭の約束は午後のワーキングメモリをずっと占有し続けると分かっています。180秒で脳のRAMを空けられます。",
      "S": "「認識を揃えるための3行まとめです：1) 決定：[X] · 2) 次の手：[担当 → 内容 / 期日] · 3) 保留事項：[Y]。抜けがあれば教えてください！」",
      "L": [
        "会議の残り3分で必ず「念のため誰がいつまで進めるか確認させてください」と聞く",
        "議事メモは逐語録をやめ「決定事項と担当タスク」だけを1つの受信箱へ抜く",
        "会議と会議の間に60秒画面から目を離して前の会議の残像をリセットする"
      ]
    },
    "de": {
      "T": "Dichter Meeting-Nebel — 3 Min. früher schließen & 3-Zeilen-Recap posten",
      "D": "Nicht aufgeschriebene mündliche Zusagen belasten dein Arbeitsgedächtnis den ganzen Nachmittag. 180 Sekunden für Beschluss + Verantwortlichen + Datum leeren den Kopf.",
      "S": "„Kurzes 3-Zeilen-Recap zur Abstimmung: 1) Beschlossen: [X] · 2) Nächster Schritt: [Person -> Aufgabe bis Datum] · 3) Parkplatz: [Y]. Passt das so?“",
      "L": [
        "Die letzten 3 Minuten jedes Meetings reservieren: „Kurz geklärt — wer macht was bis wann?“",
        "Nur Entscheidungen & Aufgaben statt wörtlicher Protokolle an einem zentralen Ort erfassen",
        "Zwischen Calls 60 Sekunden vom Bildschirm wegschauen, um Attention Residue zu löschen"
      ]
    },
    "fr": {
      "T": "Fort brouillard post-réunion — Clôturez 3 min tôt avec 3 lignes nettes",
      "D": "Les engagements oraux non notés saturent la mémoire de travail tout l’après-midi. Prendre 180 secondes pour écrire Décision + Responsable + Échéance vide immédiatement votre RAM mentale.",
      "S": "« Récap express en 3 lignes : 1) Décidé : [X] · 2) Prochaine étape : [Prénom -> Tâche pour le Date] · 3) En attente : [Y]. Dites-moi si j’ai manqué quelque chose ! »",
      "L": [
        "Garder les 3 dernières minutes pour demander : « Pour confirmer : qui fait quoi pour quand ? »",
        "Ne noter que Décisions et Actions (jamais de transcription complète) dans un seul carnet",
        "Quitter l’écran 60 secondes entre deux appels pour purger le résidu d’attention"
      ]
    },
    "es": {
      "T": "Niebla alta — Termina 3 minutos antes y envía 3 líneas Decisión / Dueño / Fecha",
      "D": "La carga cognitiva muestra que compromisos verbales sin anotar consumen RAM mental toda la tarde. Dedicar 180 segundos a fijar Decisión + Responsable + Fecha vacía la mente enseguida.",
      "S": "\"Resumen rápido en 3 líneas para seguir alineados: 1) Decidido: [X] · 2) Próximo paso: [Responsable -> Tarea antes de Fecha] · 3) Pendientes abiertos: [Y]. ¡Me avisan si falta algo!\"",
      "L": [
        "Reserva los últimos 3 minutos de cada reunión para confirmar: \"¿Quién lleva qué y para cuándo?\".",
        "Registra solo Decisiones y Acciones (salta citas textuales) en UNA bandeja única.",
        "Aléjate 60 segundos de la pantalla entre llamadas para limpiar residuo mental."
      ]
    },
    "pt": {
      "T": "Névoa alta pós-call — Encerre 3 min antes e mande 3 linhas Decisão / Dono / Prazo",
      "D": "Estudos de carga cognitiva mostram que combinados falados sem registro consomem memória de trabalho a tarde inteira. Gastar 180s anotando Decisão + Responsável + Data libera sua mente na hora.",
      "S": "\"Resumo rápido em 3 linhas para alinharmos: 1) Decidido: [X] · 2) Próximo passo: [Dono -> Entrega até Data] · 3) Estacionado: [Y]. Avisem se faltou algo!\"",
      "L": [
        "Guarde os 3 minutos finais de toda reunião para perguntar: \"Só confirmando — quem entrega o quê e até quando?\".",
        "Anote apenas Decisões e Ações (pule falas literais) num único lugar de entrada.",
        "Afaste os olhos da tela por 60s entre chamadas para limpar resíduo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Clear — Add a Named Owner + Date to Every Action Line",
      "D": "Your note-taking is strong; tagging explicit dates eliminates 90% of follow-up chasing.",
      "S": "\"No owner + no date = not an action item yet.\"",
      "L": [
        "Default calendar invites to 25 or 50 minutes for built-in wrap-up.",
        "Star your own action items in bold immediately.",
        "Archive raw notes once tasks enter your planner."
      ]
    },
    "ko": {
      "T": "대체로 선명 — 액션 옆에 담당자 이름과 날짜만 꼭 붙여 주세요",
      "D": "정리 습관이 좋습니다. 액션 옆에 기한만 명시하면 재확인 메시지가 90% 줄어듭니다.",
      "S": "\"담당자와 날짜가 없으면 아직 액션 아이템이 아니다.\"",
      "L": [
        "회의 기본 길이를 25분/50분으로 잡아 5분 정리 여백을 확보하세요.",
        "내가 맡은 항목은 회의 중에 굵게 표시해 두세요.",
        "할 일 앱으로 옮긴 원본 메모는 깔끔히 보관 처리하세요."
      ]
    },
    "zh": {
      "T": "整体清晰——每条行动后面补上具体人名和日期即绝大部分防返工",
      "D": "你的笔记习惯不错；给每项行动明确打上名字与截止日期，就能消灭90%的事后互相扯皮。",
      "S": "“没写负责人又没写日期，就不算一条真正的待办事项。”",
      "L": [
        "把默认日历会议时长设为25分钟或50分钟，自带会后收口缓冲",
        "散会立刻把自己认领的那几条加粗标星",
        "一旦待办录进日程工具，立即把原始杂乱纪要归档眼不见为净"
      ]
    },
    "ja": {
      "T": "概ね明確——全アクションに「担当者＋日付」を足せば追っかけが9割減る",
      "D": "メモ力は十分あります。タスク行ごとに明確な日付タグを付けるだけで確認連絡が激減します。",
      "S": "「担当名と日付が書かれていないものは、まだアクションアイテムではない。」",
      "L": [
        "会議の初期設定を25分または50分にして振り返り余白を組み込む",
        "自分担当の行だけを会議直後に太字やスターで強調する",
        "タスク表へ移し終えた生メモはすぐアーカイブして視界から消す"
      ]
    },
    "de": {
      "T": "Größtenteils klar — Jeder Zeile einen Namen + Datum anhängen",
      "D": "Deine Notizen sind stark; klare Zieldaten verhindern 90 % des späteren Nachhakens.",
      "S": "„Ohne Verantwortlichen und Datum ist es noch kein echtes To-do.“",
      "L": [
        "Kalendereinstellungen standardmäßig auf 25 oder 50 Min. mit Puffer stellen",
        "Eigene Aufgaben sofort fett markieren oder hervorheben",
        "Rohnotizen archivieren, sobald die Aufgaben im Planer stehen"
      ]
    },
    "fr": {
      "T": "Clarté globalement bonne — Ajoutez un nom + une date à chaque action",
      "D": "Votre prise de notes tient la route ; dater chaque ligne supprime 90 % des relances inutiles.",
      "S": "« Sans responsable ni date, ce n’est pas encore une vraie action. »",
      "L": [
        "Régler vos invitations par défaut sur 25 ou 50 minutes pour garder un sas de synthèse",
        "Mettre tout de suite vos propres actions en gras ou étoilées",
        "Archiver le brouillon brut dès que les tâches sont transférées dans votre liste"
      ]
    },
    "es": {
      "T": "Casi claro — Añade responsable con nombre y fecha a cada acción",
      "D": "Tus notas son buenas; sumar fecha explícita evita el 90% de mensajes de seguimiento.",
      "S": "\"Sin dueño + sin fecha = todavía no es una acción ejecutable.\"",
      "L": [
        "Agenda llamadas de 25 o 50 minutos con cierre incluido.",
        "Resalta tus acciones propias en negrita al instante.",
        "Archiva notas brutas en cuanto pases las tareas a tu lista."
      ]
    },
    "pt": {
      "T": "Quase nítido — Acrescente dono nomeado + data em toda linha de ação",
      "D": "Suas notas já funcionam; colocar data evita quase toda cobrança posterior.",
      "S": "\"Sem dono + sem prazo = ainda não virou ação de verdade.\"",
      "L": [
        "Use blocos padrão de 25 ou 50 min para embutir fechamento.",
        "Destaque suas entregas em negrito na hora.",
        "Arquive notas brutas assim que mover ações para sua lista."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Crisp Executive Clarity — Zero Meeting Carryover",
      "D": "Your structured wrap-ups save hours of confusion for both you and your team.",
      "S": "\"Three crisp lines after a call save three extra meetings next week.\"",
      "L": [
        "Keep modeling concise 3-line recaps.",
        "Protect deep-work blocks between call windows.",
        "Decline meetings that lack a clear decision goal."
      ]
    },
    "ko": {
      "T": "명쾌한 실행력 — 회의 잔상 없이 깔끔하게 업무를 연결 중입니다",
      "D": "명료한 마무리 습관이 나와 팀 모두의 불필요한 재논의를 크게 줄여 주고 있습니다.",
      "S": "\"회의 뒤 3줄 정리가 다음 주 불필요한 회의 3개를 없애 준다.\"",
      "L": [
        "간결한 3줄 요약 공유 문화를 계속 이끌어 주세요.",
        "회의 묶음 사이에 깊은 집중 블록을 지키세요.",
        "목적이 불명확한 회의는 정중히 비동기로 전환해 보세요."
      ]
    },
    "zh": {
      "T": "干练高管级会后清晰度——零会议后遗症",
      "D": "你精炼清楚的会后总结不仅救了自己，也帮整个团队省下成小时的反复确认成本。",
      "S": "“会后三行清清楚楚，下周少开三次冤枉会。”",
      "L": [
        "继续保持并示范精炼的3行纪要风格",
        "严密护住会议窗口之间的完整深度工作时段",
        "对没有清晰决策目标的空泛会议礼貌建议改成文字异步"
      ]
    },
    "ja": {
      "T": "高い実務クリア度——会議の持ち越しゼロ",
      "D": "あなたの端的な整理力がチーム全体の認識ズレと無駄な再確認を何時間分も救っています。",
      "S": "「会議後の明確な3行が、来週の無駄な会議3本を減らす。」",
      "L": [
        "簡潔な3行サマリーの型を引き続き周りに示し続ける",
        "通話枠の合間にある深い集中ブロックを守り抜く",
        "明確な決定ゴールのない会議は非同期確認への切り替えを提案する"
      ]
    },
    "de": {
      "T": "Glasklare Meeting-Disziplin — null Übertrags-Chaos",
      "D": "Deine strukturierten Zusammenfassungen sparen dir und dem Team jede Woche Stunden voller Rückfragen.",
      "S": "„Drei präzise Zeilen nach dem Call sparen nächste Woche drei Zusatzmeetings.“",
      "L": [
        "Das knappe 3-Zeilen-Format als Standard weiter vorleben",
        "Deep-Work-Blöcke zwischen Meeting-Fenstern eisern schützen",
        "Meetings ohne klares Entscheidungsziel konsequent ablehnen oder asynchron klären"
      ]
    },
    "fr": {
      "T": "Clarté exemplaire — zéro charge résiduelle après réunion",
      "D": "Vos comptes-rendus structurés font gagner des heures de confusion évitée à toute l’équipe.",
      "S": "« Trois lignes nettes après un appel évitent trois réunions de plus la semaine suivante. »",
      "L": [
        "Continuer à montrer l’exemple avec ce format bref en 3 lignes",
        "Protéger vos blocs de travail profond entre les plages d’appels",
        "Décliner ou passer en asynchrone les réunions sans objectif décisionnel clair"
      ]
    },
    "es": {
      "T": "Claridad ejecutiva limpia — Cero arrastre mental entre llamadas",
      "D": "Tus cierres estructurados ahorran horas de confusión a ti y al equipo.",
      "S": "\"Tres líneas precisas tras una llamada ahorran tres reuniones extra la próxima semana.\"",
      "L": [
        "Sigue modelando resúmenes breves en 3 líneas.",
        "Protege bloques de foco entre ventanas de llamadas.",
        "Declina citas sin objetivo de decisión claro."
      ]
    },
    "pt": {
      "T": "Clareza executiva afiada — Zero entulho de reuniões",
      "D": "Seus fechamentos poupam horas de retrabalho seu e do time.",
      "S": "\"Três linhas claras após uma call poupam três reuniões extras semana que vem.\"",
      "L": [
        "Continue dando o exemplo de resumos enxutos em 3 linhas.",
        "Proteja blocos de foco entre janelas de chamadas.",
        "Recuse convites sem pauta ou decisão clara."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_meeting_action_distiller_v1";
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
      window.gtag('event', "meeting_action_distiller_complete", {
        tool_slug: "meeting-note-action-distiller",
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
      var shareUrl = "https://dopabrain.com/portal/tools/meeting-note-action-distiller.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "meeting-note-action-distiller",
        filename: "dopabrain-meeting-note-action-distiller-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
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
