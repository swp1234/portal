/* Micromanager Stress & Proactive Status Buffer Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Micromanager Stress & Proactive Status Buffer Planner | DopaBrain",
    "metaDesc": "Constant Slack check-ins and hover-management draining your focus? Audit 5 autonomy leaks locally and generate a calm pre-emptive status rhythm that earns breathing room.",
    "kicker": "WORKPLACE CALM • MICROMANAGER AUTONOMY BUFFER PLANNER",
    "heroTitle": "Micromanager Stress & Proactive Status Buffer Planner",
    "heroLead": "Constant Slack check-ins and hover-management draining your focus? Audit 5 autonomy leaks locally and generate a calm pre-emptive status rhythm that earns breathing room.",
    "chip1": "5 Hover Triggers",
    "chip2": "Pre-Emptive 3-Line Update",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR MICROMANAGEMENT FRICTION POINTS (1 = CALM, 5 = SUFFOCATING)",
    "step1Title": "What drains your work autonomy most right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One project I want clean autonomy on this week (100% local):",
    "ctaBtn": "Build My Autonomy Buffer & Status Script",
    "resultBadge": "STEP 2 • YOUR CALM AUTONOMY BUFFER PROTOCOL",
    "noteTitle": "Protected Focus Deliverable",
    "meterLabel": "Work Autonomy Calm",
    "scriptTitle": "Pre-Emptive 3-Line Status Script (Beats Ping-Anxiety)",
    "stepsTitle": "3 Moves That Shift Hovering Into Earned Trust",
    "stickyTitle": "Is low workplace autonomy quietly accelerating burnout?",
    "stickySub": "Take the free 2-Min Burnout Check",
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
    "title": "마이크로매니징 스트레스 완충 & 선제 보고 3줄 플래너 | DopaBrain",
    "metaDesc": "사사건건 확인하는 상사의 잦은 체크인 때문에 집중력이 끊기나요? 5가지 자율성 누수 원인을 점검하고 숨통을 틔워 주는 선제 3줄 공유 리듬을 설계하세요.",
    "kicker": "직장 자율성 · 마이크로매니징 완충 & 선제 공유 3줄 플래너",
    "heroTitle": "마이크로매니징 스트레스 완충 & 선제 보고 3줄 플래너",
    "heroLead": "사사건건 확인하는 상사의 잦은 체크인 때문에 집중력이 끊기나요? 5가지 자율성 누수 원인을 점검하고 숨통을 틔워 주는 선제 3줄 공유 리듬을 설계하세요.",
    "chip1": "5가지 간섭 트리거",
    "chip2": "선제 3줄 공유",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 마이크로매니징 마찰 신호 점검 (1 = 여유, 5 = 숨막힘)",
    "step1Title": "현재 업무 자율성과 집중력을 가장 크게 흔드는 상황은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 불필요한 간섭 없이 깔끔히 진행하고 싶은 업무 1건 (100% 로컬):",
    "ctaBtn": "내 자율성 완충 & 선제 공유 스크립트 보기",
    "resultBadge": "2단계 • 숨통을 틔우는 선제 공유 프로토콜",
    "noteTitle": "자율성을 지킬 핵심 업무",
    "meterLabel": "업무 자율성 지수",
    "scriptTitle": "상사의 잦은 확인을 미리 잠재우는 선제 3줄 공유 문구",
    "stepsTitle": "과도한 간섭을 신뢰와 자율로 전환하는 3단계",
    "stickyTitle": "낮은 업무 자율성이 번아웃을 앞당기고 있는지 확인해 볼까요?",
    "stickySub": "무료 2분 번아웃 테스트 바로가기",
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
    "title": "微管理上司压力缓冲与先发制人3行汇报计划 | DopaBrain",
    "heroTitle": "微管理上司压力缓冲与先发制人3行汇报计划",
    "heroLead": "每隔一小时被问一次进度把思路全打碎？本地排查5大掌控权摩擦源，建立提前30分钟发出3行透明进展的节奏，把“盯梢”变成“信任放权”。",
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
    "metaDesc": "总是被上司时不时的“进度如何”弹窗打断深度工作？本地诊断5大自主权漏斗，用定时先发制的3行进度同步换取大片免打扰专注时间。",
    "kicker": "职场自主感 • 微管理缓冲与先发3行汇报器",
    "chip1": "5大盯梢触发点",
    "chip2": "先发3行同步",
    "step1Badge": "第 1 步 • 评估微管理摩擦消耗感（1 = 从容，5 = 窒息受控）",
    "step1Title": "眼下什么最严重地剥夺了你的工作自主感与专注力？",
    "step1Sub": "回答和汇报草稿100%留在本地浏览器，绝不外泄。",
    "inputLabel": "选填：我本周最希望干净自主推进的那1个项目（100%本地）：",
    "ctaBtn": "生成我的自主感缓冲与汇报脚本",
    "resultBadge": "第 2 步 • 你的职场呼吸感与先发同步协议",
    "noteTitle": "本周重点守护自主推进的项目",
    "meterLabel": "工作自主与从容度",
    "scriptTitle": "跑赢随机打断的“先发3行进展同步话术”",
    "stepsTitle": "把上级频繁查岗化为放心授权的3步操作",
    "stickyTitle": "长期缺乏工作自主权是不是正悄悄推高你的倦怠感？",
    "stickySub": "体验免费2分钟职业倦怠测试",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "マイクロマネジメント緩衛＆先回り3行ステータス共有プラン | DopaBrain",
    "heroTitle": "マイクロマネジメント緩衛＆先回り3行報告プラン",
    "heroLead": "1時間おきに進捗を聞かれて深い作業が壊れていませんか？5つの干渉トリガーをローカルで整理し、相手が聞く前に3行で安心させるリズムを整えます。",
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
    "metaDesc": "上司の「進捗どう？」チャットに集中を何度も切られていませんか？5つの自律性低下ポイントを点検し、確認が来る前に安心を与える3行共有リズムを作ります。",
    "kicker": "仕事の自律性 • 過剰チェック緩衛＆先回り3行共有",
    "chip1": "5つの干渉トリガー",
    "chip2": "先回り3行共有",
    "step1Badge": "STEP 1 • 自律性の摩擦サインを評価（1 = 穏やか、5 = 息苦しい）",
    "step1Title": "今あなたの自律性と集中力を一番削っている関わり方は何ですか？",
    "step1Sub": "入力内容や業務メモはブラウザ内にのみ保存され、外部へ送信されません。",
    "inputLabel": "任意：今週余計なチェックなしで落ち着いて進めたい案件1つ（100% ローカル）：",
    "ctaBtn": "自律性バッファ＆先回り台本を作る",
    "resultBadge": "STEP 2 • 静かな信頼を勝ち取る先回り共有プロトコル",
    "noteTitle": "自律性を守って進める案件",
    "meterLabel": "業務自律・安心スコア",
    "scriptTitle": "確認メッセージが来る前に先手を打つ3行スクリプト",
    "stepsTitle": "細かい口出しを「任せる信頼」へ変える3つの動き",
    "stickyTitle": "裁量の乏しさがバーンアウトを早めていないか確認してみませんか？",
    "stickySub": "無料の2分バーンアウトチェックを試す",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Planificador de Calma Ante Jefe Controlador y Buffer Proactivo | DopaBrain",
    "metaDesc": "¿Los constantes mensajes de \"¿alguna novedad?\" y la microgestión arruinan tu concentración? Audita 5 fugas de autonomía en local y crea un parte proactivo de 3 líneas.",
    "kicker": "CALMA LABORAL • BUFFER DE AUTONOMÍA ANTE MICROGESTIÓN",
    "heroTitle": "Planificador de Calma Ante Microgestión y Estado Proactivo",
    "heroLead": "¿Las interrupciones constantes de control cortan tu trabajo profundo? Evalúa 5 fugas de autonomía en local y arma un reporte preventivo de 3 líneas que gana espacio.",
    "chip1": "5 Disparadores de Control",
    "chip2": "Reporte Preventivo 3 Líneas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS FRICCIONES DE MICROGESTIÓN (1 = SERENO, 5 = ASFIXIANTE)",
    "step1Title": "¿Qué drena más tu autonomía laboral en este momento?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un proyecto donde quiero ganar autonomía clara esta semana (100% local):",
    "ctaBtn": "Crear Mi Buffer de Autonomía y Reporte",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA Y AUTONOMÍA LABORAL",
    "noteTitle": "Entregable de Foco Protegido",
    "meterLabel": "Calma de Autonomía Laboral",
    "scriptTitle": "Reporte Preventivo de 3 Líneas (Corta Mensajes de Control)",
    "stepsTitle": "3 Pasos que Transforman Supervisión Constante en Confianza",
    "stickyTitle": "¿La baja autonomía laboral está acelerando tu desgaste en silencio?",
    "stickySub": "Haz gratis el Check de Burnout en 2 Min",
    "stickyBtn": "Test de Burnout →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Planejador de Calma Contra Microgerenciamento e Status Proativo | DopaBrain",
    "metaDesc": "Cobranças constantes de \"alguma novidade?\" no chat destruindo seu foco? Audite 5 vazamentos de autonomia localmente e crie um resumo preventivo de 3 linhas.",
    "kicker": "CALMA NO TRABALHO • BUFFER DE AUTONOMIA",
    "heroTitle": "Planejador de Calma Contra Microgerenciamento e Status",
    "heroLead": "Checagens toda hora e cobrança em cima do ombro minam sua concentração? Mapeie 5 vazamentos de autonomia e gere um status preventivo de 3 linhas.",
    "chip1": "5 Gatilhos de Controle",
    "chip2": "Status Preventivo 3 Linhas",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE ATRITOS DE MICROGERENCIAMENTO (1 = CALMO, 5 = SUFOCANTE)",
    "step1Title": "O que mais drena sua autonomia no trabalho neste momento?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um projeto em que quero autonomia clara nesta semana (100% local):",
    "ctaBtn": "Criar Meu Buffer de Autonomia e Status",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CALMA E AUTONOMIA PROFISSIONAL",
    "noteTitle": "Entregável de Foco Protegido",
    "meterLabel": "Calma de Autonomia no Trabalho",
    "scriptTitle": "Status Preventivo de 3 Linhas (Vence a Ansiedade de Cobrança)",
    "stepsTitle": "3 Passos que Trocam Vigilância Constante por Confiança",
    "stickyTitle": "A baixa autonomia no trabalho está acelerando seu burnout em silêncio?",
    "stickySub": "Faça grátis o Check de Burnout em 2 Min",
    "stickyBtn": "Teste de Burnout →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Mikromanagement-Stress abfedern: Proaktiver 3-Zeilen-Status | DopaBrain",
    "heroTitle": "Mikromanagement-Stress & Proaktiver Status-Puffer",
    "heroLead": "Ständige Kontrolle stiehlt tiefe Arbeitszeit? Analysiere 5 Reibungspunkte lokal und verschaff dir mit einem festen 3-Zeilen-Vorab-Update spürbare Luft zum Arbeiten.",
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
    "metaDesc": "Dauernde „Kurzes Update?“-Pings zerhacken deinen Fokus? Prüfe 5 Autonomie-Lecks lokal und sende einen ruhigen 3-Zeilen-Status, bevor nachgefragt wird.",
    "kicker": "JOB-AUTONOMIE • MIKROMANAGEMENT-PUFFER",
    "chip1": "5 Kontroll-Trigger",
    "chip2": "Vorab-3-Zeiler",
    "step1Badge": "SCHRITT 1 • AUTONOMIE-REIBUNG PRÜFEN (1 = FREI, 5 = ERDRÜCKT)",
    "step1Title": "Was raubt dir aktuell am meisten Eigenständigkeit und Fokus?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein Projekt, bei dem ich diese Woche ruhige Autonomie brauche (100 % lokal):",
    "ctaBtn": "Meinen Autonomie-Puffer & Text bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES VORAB-STATUS-PROTOKOLL",
    "noteTitle": "Mein geschütztes Fokusprojekt",
    "meterLabel": "Autonomie-Gelassenheit",
    "scriptTitle": "Vorab-3-Zeilen-Update gegen plötzliche Pings",
    "stepsTitle": "3 Schritte vom Kontroll-Druck zu echtem Vertrauen",
    "stickyTitle": "Beschleunigt geringe Autonomie im Job still deinen Burnout?",
    "stickySub": "Kostenlosen 2-Min-Burnout-Check starten",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Gérer le Micromanagement : Tampon & Point Proactif en 3 Lignes | DopaBrain",
    "heroTitle": "Tampon Stress Micromanagement & Statut en 3 Lignes",
    "heroLead": "Être surveillé de trop près brise votre concentration ? Identifiez 5 déclencheurs en local et reprenez de l’air grâce à un point proactif régulier en 3 lignes.",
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
    "metaDesc": "Des pings Slack incessants « Où en es-tu ? » coupent votre concentration ? Auditez 5 fuites d’autonomie en local et devancez les demandes avec 3 lignes nettes.",
    "kicker": "AUTONOMIE PRO • TAMPON ANTI-MICROMANAGEMENT",
    "chip1": "5 déclencheurs",
    "chip2": "Point proactif 3 lignes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FRICTIONS D’AUTONOMIE (1 = SEREIN, 5 = ÉTOUFFANT)",
    "step1Title": "Qu’est-ce qui entame le plus votre marge de manœuvre en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Le projet sur lequel je veux travailler avec autonomie cette semaine (100 % local) :",
    "ctaBtn": "Créer mon tampon d’autonomie",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE TRANSPARENCE APAISÉE",
    "noteTitle": "Mon livrable protégé de la semaine",
    "meterLabel": "Sérénité & autonomie pro",
    "scriptTitle": "Script en 3 lignes qui devance les relances anxieuses",
    "stepsTitle": "3 leviers pour transformer la surveillance en confiance",
    "stickyTitle": "Le manque d’autonomie accélère-t-il silencieusement votre burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 2 min",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "План буфера автономии при микроменеджменте | DopaBrain",
    "heroTitle": "План буфера автономии при микроменеджменте",
    "heroLead": "Снизьте частые проверки с помощью короткого упреждающего отчёта из 3 строк.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "माइक्रोमैनेजर तनाव और कार्य स्वायत्तता बफर प्लानर | DopaBrain",
    "heroTitle": "माइक्रोमैनेजर तनाव और कार्य स्वायत्तता बफर प्लानर",
    "heroLead": "3-लाइन प्रोएक्टिव स्टेटस अपडेट से बार-बार के हस्तक्षेप को शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Buffer Stres Micromanager & Otonomi Kerja | DopaBrain",
    "heroTitle": "Perencana Buffer Stres Micromanager & Otonomi Kerja",
    "heroLead": "Redakan gangguan cek berkala dengan laporan proaktif 3 baris dan kriteria selesai jelas.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mikro Yönetim Stresi ve Özerklik Tampon Planlayıcı | DopaBrain",
    "heroTitle": "Mikro Yönetim Stresi ve Özerklik Tampon Planlayıcı",
    "heroLead": "Proaktif 3 satırlık durum güncellemesiyle sürekli kontrol baskısını azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "unscheduled_pings",
    "en": "Unpredictable \"Any update?\" Pings — Interrupted mid-deep-work every hour",
    "ko": "예고 없는 수시 확인 — 깊은 집중 도중 매시간 진행 상황을 물어봄",
    "zh": "随机突袭式问进度——正沉浸在深度思考里，每隔一小时就被消息打断问进展",
    "ja": "予告なしの随時確認——深い集中に入っている最中に毎時間「どうなってる？」と割って入られる",
    "de": "Unplanbare „Schon fertig?“-Pings mitten im Deep Work jede Stunde",
    "fr": "Pings imprévus « Des nouvelles ? » toutes les heures en plein travail profond",
    "es": "Mensajes Impredecibles \"¿Cómo va?\" — Interrumpido en pleno foco cada hora",
    "pt": "Pings Imprevisíveis de \"E aí?\" — Interrompido no meio do foco profundo toda hora"
  },
  {
    "id": "style_over_outcome",
    "en": "Format Nitpicking — Minor font/phrasing edits overshadowing real progress",
    "ko": "디테일 과다 간섭 — 본질보다 사소한 표현·서식 수정에 에너지가 소모됨",
    "zh": "纠结细枝末节的格式与措辞——反复在字体用词上打转，真正业务推进反而被淹没",
    "ja": "本質より細かい体裁指摘——フォントや言い回しの微修正ばかりに時間を奪われる",
    "de": "Stil- statt Ergebnis-Fokus: kleinteilige Format-Korrekturen überschatten echte Fortschritte",
    "fr": "Pinaillage sur la forme (polices, tournures) qui éclipse les vrais résultats",
    "es": "Obsesión por Formato — Pequeños cambios de fuente o redacción tapando avances reales",
    "pt": "Cisma com Detalhe de Formato — Ajustes menores de fonte ofuscando entregas reais"
  },
  {
    "id": "unclear_done_bar",
    "en": "Moving Goalposts — Ambiguous expectations causing endless rework loops",
    "ko": "모호한 완료 기준 — 기대치가 불분명해 반복 수정이 발생함",
    "zh": "验收标准像移动的靶子——初期没说清要什么，做完后反复推倒返工",
    "ja": "ゴールの後出し変更——完了基準が曖昧なまま走り何度も手直しループになる",
    "de": "Unklare Abnahme-Kriterien: ständiges Nacharbeiten wegen schwammiger Ziele",
    "fr": "Critères de validation flous qui provoquent des allers-retours sans fin",
    "es": "Metas Móviles — Expectativas ambiguas que causan retrabajo sin fin",
    "pt": "Metas que Andam — Expectativas vagas gerando retrabalho infinito"
  },
  {
    "id": "silent_resentment",
    "en": "Defensive Withdrawal — Sharing fewer updates out of annoyance, which triggers more hovering",
    "ko": "방어적 침묵 — 귀찮아서 공유를 줄였다가 오히려 확인이 더 잦아짐",
    "zh": "烦躁后故意少汇报引发恶性循环——觉得烦于是减少同步，结果上司更没安全感盯得更紧",
    "ja": "反発の沈黙ループ——煩わしくて共有を減らすと相手の不安が増してさらに監視が厳しくなる",
    "de": "Trotziger Rückzug: aus Genervtheit weniger melden — was prompt noch mehr Kontrolle auslöst",
    "fr": "Retrait défensif : moins informer par agacement, ce qui déclenche encore plus de contrôle",
    "es": "Retirada Defensiva — Compartir menos avances por fastidio y provocar aún más vigilancia",
    "pt": "Recuo Defensivo — Mandar menos notícias por irritação, o que atrai ainda mais controle"
  },
  {
    "id": "after_hours_carry",
    "en": "Evening Replaying — Rehearsing frustrated comebacks long after logging off",
    "ko": "퇴근 후 잔상 — 퇴근 뒤에도 억울한 장면을 머릿속으로 계속 되감음",
    "zh": "下班仍在脑内模拟吵架——关掉电脑了还在反复预演怎么回怼才解气",
    "ja": "退勤後の脳内リプレイ——仕事を終えても「言い返したかったセリフ」を何時間も再生する",
    "de": "Abendliches Grübeln: nach Feierabend noch gereizte Konter im Kopf proben",
    "fr": "Ruminations du soir : rejouer les échanges frustrants longtemps après la déconnexion",
    "es": "Repaso Nocturno — Ensayar respuestas frustradas mucho después de cerrar sesión",
    "pt": "Ruminação Noturna — Ensaiar respostas irritadas muito depois de fechar o expediente"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Autonomy Friction — Beat the Ping With a Scheduled 3-Line Update & Written Done-Criteria",
      "D": "Organizational psychology shows most micromanagement stems from the manager’s own visibility anxiety. Sending a predictable 3-line bullet update before they ask reduces surprise pings fast while documenting clear scope.",
      "S": "\"Quick update on [Project]: 1) Completed X today · 2) Next milestone Y by Thu 2 PM · 3) No blockers—I’ll send the next check-in Thu at 2 PM unless you need anything sooner!\"",
      "L": [
        "Send a 3-bullet update 30 minutes BEFORE your manager usually checks in.",
        "Ask once upfront: \"What does an A+ v1 look like so I nail it on the first pass?\"",
        "Keep written scope agreements in Slack/email and detach emotionally after 6 PM."
      ]
    },
    "ko": {
      "T": "간섭 피로 높음 — 상사가 묻기 전 정해진 시간에 3줄 선제 공유와 완료 기준 합의를 고정하세요",
      "D": "조직심리 연구에 따르면 마이크로매니징의 상당수는 상사의 불확실성 불안에서 비롯됩니다. 묻기 전에 정해진 시간에 3줄 요약과 완료 기준을 먼저 보내면 불시 호출이 눈에 띄게 줄어듭니다.",
      "S": "\"[업무] 짧은 공유드립니다: 1) 오늘 완료: X · 2) 다음 단계: 목요일 오후 2시까지 Y 초안 · 3) 특이 이슈 없음. 별도 요청 없으시면 목요일 2시에 다시 공유드리겠습니다!\"",
      "L": [
        "상사가 보통 확인하는 시간보다 30분 먼저 3줄 진행 요약을 선제 공유하세요.",
        "착수 전 딱 한 번 \"첫 초안에서 가장 중점적으로 보실 포인트 2가지는 무엇일까요?\"를 확인하세요.",
        "합의된 기준은 텍스트로 남기고 퇴근 후에는 감정적 되새김을 끊어 내세요."
      ]
    },
    "zh": {
      "T": "高自主权摩擦——用“定时先发3行摘要 + 事先对齐完成标准”提前化解查岗",
      "D": "组织心理学表明，多数微管理源于管理者自身的“进度可见性焦虑”。在对方张口前30分钟按固定节奏发一份3行简报，既大幅减少突袭打断又留下清晰书面边界。",
      "S": "“快速同步[项目]进展：1) 今日已完成X · 2) 下一节点Y将于周四14:00提交 · 3) 暂无卡点——若您不需要提前看，我将在周四14:00准时再同步一次！”",
      "L": [
        "赶在主管习惯性来问进展前30分钟主动发出3行状态更新",
        "领任务一开始就问一句：“做第一版(v1)时满足哪几个点就算很扎实、免得后面大改？”",
        "把范围共识留在群里或邮件书面记录中，晚上6点后情感彻底剥离不再回想"
      ]
    },
    "ja": {
      "T": "自律性の摩擦が高い状態——「定時の先回り3行報告＋完了基準の事前合意」へ",
      "D": "組織心理学では、マイクロマネジメントの多くは上司自身の「見えない不安」から起きるとされます。相手が聞く30分前に3行を送るだけで確認連絡が劇的に減ります。",
      "S": "「［案件］の簡潔な共有です：1) 本日Xを完了 · 2) 次の節目Yは木曜14時提出予定 · 3) 課題なし。お急ぎでなければ次は木曜14時にまた共有します！」",
      "L": [
        "上司がいつも確認してくる時刻の30分前に先回りで3行アップデートを送る",
        "着手時に「初版（v1）がA判定になる条件はどれですか？」と最初に1回確認する",
        "合意した範囲はチャットやメールに文章で残し、18時以降は感情を切り離す"
      ]
    },
    "de": {
      "T": "Starke Autonomie-Reibung — Mit festem 3-Zeilen-Vorab-Update & Zieldefinition kontern",
      "D": "Meist steckt hinter Mikromanagement die eigene Kontroll-Unsicherheit der Führungskraft. Ein planbares 3-Zeilen-Update VOR ihrer Frage nimmt sofort Druck raus.",
      "S": "„Kurzer Stand zu [Projekt]: 1) Heute X erledigt · 2) Nächster Meilenstein Y bis Do 14 Uhr · 3) Keine Blocker — nächstes Update kommt Do 14 Uhr, falls vorab nichts nötig ist!“",
      "L": [
        "3-Zeilen-Update 30 Min. VOR der typischen Check-in-Zeit deines Leads senden",
        "Einmal vorab fragen: „Wie sieht eine sehr gute v1 konkret aus, damit es auf Anhieb sitzt?“",
        "Absprachen schriftlich im Chat/Mail festhalten und ab 18 Uhr innerlich abschalten"
      ]
    },
    "fr": {
      "T": "Forte friction d’autonomie — Devancez la relance par 3 lignes planifiées & critères écrits",
      "D": "Le micromanagement naît souvent de l’anxiété de visibilité du manager. Envoyer 3 lignes prévisibles avant même qu’il ne demande réduit vite les interruptions tout en posant un cadre clair.",
      "S": "« Point rapide sur [Projet] : 1) X bouclé aujourd’hui · 2) Prochain jalon Y prévu jeudi 14h · 3) Aucun blocage — je refais un point jeudi 14h sauf besoin avant ! »",
      "L": [
        "Envoyer 3 lignes de statut 30 min AVANT l’heure habituelle de relance de votre manager",
        "Demander dès le départ : « À quoi ressemble une v1 réussie du premier coup selon toi ? »",
        "Laisser une trace écrite des accords et couper émotionnellement après 18h"
      ]
    },
    "es": {
      "T": "Fricción Alta de Autonomía — Adelántate al Mensaje con 3 Viñetas Programadas y Criterio Escrito",
      "D": "La psicología organizacional muestra que mucha microgestión nace de la ansiedad de visibilidad del propio jefe. Enviar un breve resumen de 3 puntos antes de que pregunte corta interrupciones rápido y documenta el alcance.",
      "S": "\"Breve avance de [Proyecto]: 1) Completado X hoy · 2) Próximo hito Y el jue 14:00 · 3) Sin bloqueos — te envío el siguiente corte el jueves a las 14:00 salvo que necesites algo antes.\"",
      "L": [
        "Envía una actualización de 3 viñetas 30 minutos ANTES de la hora en que suele preguntar.",
        "Pregunta una sola vez al inicio: \"¿Qué tendría la versión v1 excelente para clavarla a la primera?\"",
        "Deja acuerdos de alcance por escrito en chat o correo y desconecta emocionalmente tras las 18:00."
      ]
    },
    "pt": {
      "T": "Atrito Alto de Autonomia — Antecipe a Cobrança com 3 Tópicos Agendados e Critério Escrito",
      "D": "A psicologia organizacional mostra que muito microgerenciamento nasce da própria ansiedade de visibilidade da liderança. Enviar 3 tópicos previsíveis antes da pergunta corta interrupções rápido e registra o escopo.",
      "S": "\"Status rápido do [Projeto]: 1) Concluído X hoje · 2) Próximo marco Y até qui 14h · 3) Sem bloqueios — mando nova atualização quinta às 14h, salvo se precisar antes!\"",
      "L": [
        "Envie um resumo de 3 tópicos 30 minutos ANTES do horário em que a chefia costuma cobrar.",
        "Pergunte uma vez no início: \"Como seria uma v1 nota 10 para eu acertar já na primeira?\"",
        "Mantenha combinados de escopo por escrito no chat ou e-mail e desconecte após 18h."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Friction — Lock Predictable Check-In Cadence & Focus Blocks",
      "D": "A fixed daily/twice-weekly check-in rhythm protects your deep work cleanly.",
      "S": "\"Predictable visibility buys uninterrupted deep work.\"",
      "L": [
        "Batch status updates at 11:30 AM or 4:30 PM.",
        "Confirm success criteria before starting new tasks.",
        "Protect 90-min focus blocks on your shared calendar."
      ]
    },
    "ko": {
      "T": "조절 가능한 마찰 — 예측 가능한 보고 주기와 집중 블록만 고정하세요",
      "D": "기본 호흡이 나쁘지 않습니다. 고정 공유 시간만 잡으면 집중 시간을 안정적으로 확보할 수 있습니다.",
      "S": "\"예측 가능한 짧은 공유가 방해받지 않는 집중 시간을 사 온다.\"",
      "L": [
        "진행 공유는 오전 11시 반 또는 오후 4시 반으로 묶어 보내세요.",
        "새 업무 시작 전 완료 기준을 2줄로 먼저 확인하세요.",
        "공유 캘린더에 90분 집중 블록을 명시해 두세요."
      ]
    },
    "zh": {
      "T": "摩擦可控——锁死可预期的双边同步频率与专注区块",
      "D": "固定每天或每周两次简短同步节点，就能漂亮地换来大片不受打扰的深潜时间。",
      "S": "“用可预期的透明进展，买回不被随意打断的整块深度专注。”",
      "L": [
        "把状态更新集中到上午11:30或下午4:30固定发出",
        "开干任何新任务前先用一句话对齐“做完长什么样”",
        "在共享日历明确标好每天90分钟的专注工作区块"
      ]
    },
    "ja": {
      "T": "調整可能な摩擦——固定の共有タイミングと集中ブロックを定着させる",
      "D": "決まった頻度での短い共有リズムを築くことで、邪魔されない深い作業時間をきれいに確保できます。",
      "S": "「予測できる透明性が、中断されない深い集中時間を買い戻す。」",
      "L": [
        "進捗共有を11:30または16:30などの定時バッチに固定する",
        "新しいタスクを始める前に成功基準をひと言確認しておく",
        "共有カレンダーに90分の集中ブロックをはっきり確保する"
      ]
    },
    "de": {
      "T": "Gut steuerbar — Feste Update-Taktung & Fokusblöcke verankern",
      "D": "Ein verlässlicher Tages- oder Wochenrhythmus schützt deine Deep-Work-Phasen zuverlässig.",
      "S": "„Planbare Sichtbarkeit erkauft ungestörte tiefe Arbeit.“",
      "L": [
        "Status-Updates gebündelt um 11:30 oder 16:30 Uhr senden",
        "Erfolgskriterien vor dem Start kurz schriftlich klären",
        "90-Min-Fokusblöcke sichtbar im geteilten Kalender reservieren"
      ]
    },
    "fr": {
      "T": "Friction gérable — Verrouillez une cadence fixe de points & vos blocs profonds",
      "D": "Un rythme stable d’updates protège efficacement votre concentration continue.",
      "S": "« Une visibilité prévisible achète du vrai travail de fond sans coupures. »",
      "L": [
        "Regrouper vos points de statut à 11h30 ou 16h30",
        "Valider les critères de réussite avant de démarrer une tâche",
        "Protéger des blocs de 90 min visibles dans votre agenda partagé"
      ]
    },
    "es": {
      "T": "Fricción Manejable — Fija Frecuencia Predecible de Avances y Bloques de Foco",
      "D": "Un ritmo fijo diario o bisemanal de seguimiento protege tu concentración profunda limpiamente.",
      "S": "\"La visibilidad predecible compra bloques ininterrumpidos de trabajo profundo.\"",
      "L": [
        "Agrupa reportes de estado a las 11:30 o a las 16:30.",
        "Confirma criterios de éxito antes de arrancar tareas nuevas.",
        "Bloquea sesiones de foco de 90 min en tu calendario compartido."
      ]
    },
    "pt": {
      "T": "Atrito Administrável — Trave Cadência Previsível de Status e Blocos de Foco",
      "D": "Um ritmo fixo diário ou duas vezes por semana protege seu trabalho fundo com leveza.",
      "S": "\"Visibilidade previsível compra blocos ininterruptos de foco profundo.\"",
      "L": [
        "Agrupe atualizações às 11h30 ou às 16h30.",
        "Confirme critérios de sucesso antes de iniciar novas tarefas.",
        "Proteja blocos de 90 min de foco na agenda compartilhada."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy Autonomy — Clear Trust & Clean Communication Rhythm",
      "D": "You have strong alignment without hovering overhead.",
      "S": "\"Clear expectations keep collaboration light and high-trust.\"",
      "L": [
        "Maintain crisp milestone updates.",
        "Keep documenting key decisions briefly.",
        "Protect end-of-day shutdown boundaries."
      ]
    },
    "ko": {
      "T": "건강한 자율성 — 신뢰와 명확한 소통 리듬이 자리 잡았습니다",
      "D": "불필요한 간섭 없이 투명하고 안정적인 협업 구조를 유지하고 있습니다.",
      "S": "\"명확한 기대치가 가볍고 신뢰 높은 협업을 만든다.\"",
      "L": [
        "간결한 마일스톤 공유 습관을 유지하세요.",
        "핵심 결정 사항은 짧게 기록해 두세요.",
        "퇴근 경계 리듬을 계속 지켜 주세요."
      ]
    },
    "zh": {
      "T": "健康的职场信任自治——清晰同步且毫无盯梢压迫感",
      "D": "你和团队建立了彼此放心的协作契约，既不需要过度解释也没人紧盯过程。",
      "S": "“目标对齐清晰，彼此协作才会又轻盈又充满高信任感。”",
      "L": [
        "继续保持关键里程碑简明同步的职业好习惯",
        "将关键决策简短记录在可查处方便回溯",
        "守住每天晚间干净利落的收工断网线"
      ]
    },
    "ja": {
      "T": "健全な自律と信頼——軽やかでストレスのない連携リズム",
      "D": "細かな監視なしでもしっかり方向性が揃っている、非常に良好な協力関係です。",
      "S": "「明確な期待の共有が、軽やかで高信頼な協働を保ってくれる。」",
      "L": [
        "簡潔な節目アップデートの習慣を継続する",
        "重要な決定事項だけは短く文字記録に残し続ける",
        "1日の終わりのシャットダウン境界をしっかり守る"
      ]
    },
    "de": {
      "T": "Gesunde Autonomie — klares Vertrauen & ruhige Kommunikation",
      "D": "Du genießt echte Handlungsfreiheit ohne ständige Kontrolle im Nacken.",
      "S": "„Klare Erwartungen halten Zusammenarbeit leicht und vertrauensvoll.“",
      "L": [
        "Präzise Meilenstein-Updates beibehalten",
        "Wichtige Beschlüsse knapp schriftlich festhalten",
        "Feierabend-Grenze konsequent schützen"
      ]
    },
    "fr": {
      "T": "Saine autonomie — confiance claire et communication fluide",
      "D": "Vous bénéficiez d’un excellent alignement sans surveillance pesante.",
      "S": "« Des attentes nettes rendent la collaboration légère et fiable. »",
      "L": [
        "Maintenir vos points d’étape concis sur les jalons clés",
        "Consigner brièvement les décisions importantes",
        "Préserver votre coupure nette en fin de journée"
      ]
    },
    "es": {
      "T": "Autonomía Sana — Confianza Clara y Comunicación Limpia",
      "D": "Tienes alineamiento sólido sin supervisión asfixiante encima.",
      "S": "\"Expectativas claras mantienen la colaboración ligera y con alta confianza.\"",
      "L": [
        "Mantén reportes nítidos por hitos.",
        "Sigue documentando decisiones clave brevemente.",
        "Cuida tu límite de cierre al fin de la jornada."
      ]
    },
    "pt": {
      "T": "Autonomia Saudável — Confiança Clara e Comunicação Limpa",
      "D": "Você tem alinhamento sólido sem supervisão sufocante por cima.",
      "S": "\"Expectativas claras mantêm a parceria leve e confiante.\"",
      "L": [
        "Mantenha atualizações enxutas por marcos.",
        "Continue registrando decisões-chave de forma breve.",
        "Proteja seu limite de encerramento do dia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_micromanager_buffer_v1";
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
      window.gtag('event', "micromanager_buffer_complete", {
        tool_slug: "workplace-micromanager-calm-buffer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/workplace-micromanager-calm-buffer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "workplace-micromanager-calm-buffer",
        filename: "dopabrain-workplace-micromanager-calm-buffer-card.png",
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
