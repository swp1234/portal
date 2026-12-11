/* ADHD Body-Doubling & Co-Working Session Prep
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "ADHD Body-Doubling & Co-Working Session Prep | DopaBrain",
    "metaDesc": "Struggling to start boring tasks alone even when you know they only take 20 minutes? Audit 5 solo-initiation blocks locally and structure a crisp 25-minute body-doubling sprint.",
    "kicker": "ADHD FOCUS • BODY-DOUBLING SESSION PREP",
    "heroTitle": "ADHD Body-Doubling & Co-Working Session Prep",
    "heroLead": "Struggling to start boring tasks alone even when you know they only take 20 minutes? Audit 5 solo-initiation blocks locally and structure a crisp 25-minute body-doubling sprint.",
    "chip1": "5 Initiation Locks",
    "chip2": "25-Min Sprint Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SOLO TASK-INITIATION FRICTION (1 = EASY, 5 = FROZEN)",
    "step1Title": "What stalls your brain most when working alone on a task?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1 concrete 25-minute target to announce at check-in (100% local):",
    "ctaBtn": "Build My Body-Doubling Sprint Plan",
    "resultBadge": "STEP 2 • YOUR 25-MINUTE BODY-DOUBLING PROTOCOL",
    "noteTitle": "My Check-In Declaration (One Clear Output)",
    "meterLabel": "Session Start Momentum",
    "scriptTitle": "2-Line Co-Working Check-In Script",
    "stepsTitle": "3 Proven Moves That Make Body Doubling Click",
    "stickyTitle": "Ready to start your 25-minute quiet sprint clock right now?",
    "stickySub": "Launch the free Pomodoro Focus Timer next",
    "stickyBtn": "Start 25m →",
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
    "title": "ADHD 바디 더블링·동반 집중 세션 준비 플래너 | DopaBrain",
    "metaDesc": "20분이면 끝날 일인데 혼자서는 도저히 시작이 안 되나요? 5가지 단독 착수 마찰을 비공개로 점검하고 딱 떨어지는 25분 바디 더블링 집중 세션을 설계하세요.",
    "kicker": "ADHD 바디 더블링 · 동반 집중 세션 설계",
    "heroTitle": "ADHD 바디 더블링·동반 집중 세션 준비 플래너",
    "heroLead": "20분이면 끝날 일인데 혼자서는 도저히 시작이 안 되나요? 5가지 단독 착수 마찰을 비공개로 점검하고 딱 떨어지는 25분 바디 더블링 집중 세션을 설계하세요.",
    "chip1": "5가지 착수 장벽",
    "chip2": "25분 세션 카드",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 혼자 시작할 때의 마찰 신호 점검 (1 = 쉬움, 5 = 완전 정지)",
    "step1Title": "혼자 앉아 일을 시작하려 할 때 가장 크게 발목을 잡는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 세션 시작할 때 선언할 25분 단일 목표 1가지 (100% 로컬):",
    "ctaBtn": "내 바디 더블링 25분 세션 플랜 보기",
    "resultBadge": "2단계 • 25분 바디 더블링 집중 프로토콜",
    "noteTitle": "체크인 선언 목표 (단일 산출물)",
    "meterLabel": "세션 착수 탄력도",
    "scriptTitle": "동반 집중 파트너에게 쓰는 2줄 체크인 멘트",
    "stepsTitle": "바디 더블링 효과를 극대화하는 3단계",
    "stickyTitle": "선언한 목표를 가지고 바로 25분 집중 타이머를 시작해 볼까요?",
    "stickySub": "무료 뽀모도로 타이머로 즉시 실행 들어가기",
    "stickyBtn": "25분 시작 →",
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
    "title": "ADHD陪伴专注(Body Doubling)冲刺规划 | DopaBrain",
    "heroTitle": "ADHD陪伴专注(Body Doubling)冲刺规划",
    "heroLead": "打破独自开工拖延僵局，快速定制25分钟低阻力结伴专注冲刺。",
    "back": "← 心理健康实验室",
    "skip": "跳至工具",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Sub": "所有输入与评分 100% 仅保存在本地浏览器中。",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡 (PNG)",
    "copyBtn": "复制内容",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "自我觉察说明：",
    "discText": "本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "kicker": "ADHD 专注 • 伴学/共工作（Body Doubling）准备卡",
    "chip1": "5 大启动卡点",
    "chip2": "25 分钟冲刺卡",
    "step1Badge": "第 1 步 • 检视独自开始任务时的阻力（1 = 顺畅，5 = 卡死）",
    "step1Title": "一个人面对任务时，什么最容易让大脑卡在起跑线？",
    "inputLabel": "可选：签到时我要宣告的 1 个具体 25 分钟产出目标（100% 本地）：",
    "ctaBtn": "生成 25 分钟伴学冲刺方案",
    "resultBadge": "第 2 步 • 你的 25 分钟伴学（Body Doubling）协议",
    "noteTitle": "我的签到宣告（1 个清晰结果）",
    "meterLabel": "启动推进势能",
    "scriptTitle": "两句话共工作签到模板",
    "stepsTitle": "让伴学效应真正奏效的 3 个关键动作",
    "stickyTitle": "准备好立刻开启 25 分钟安静冲刺计时器了吗？",
    "stickySub": "接下来打开免费番茄钟专注计时器",
    "stickyBtn": "开始 25 分 →",
    "copied": "已复制签到模板！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "ADHDボディダブリング集中セッション準備 | DopaBrain",
    "heroTitle": "ADHDボディダブリング集中セッション準備",
    "heroLead": "一人だと進まない着手の壁を25分並走スプリントで軽やかに突破します。",
    "back": "← ウェルネスラボ",
    "skip": "ツールへ移動",
    "langLabel": "言語：",
    "chip3": "100% ローカル完結",
    "step1Sub": "入力内容と評価は 100% ブラウザ内にのみ保存されます。",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "コピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワークと参考文献",
    "discTitle": "セルフケアに関するご案内：",
    "discText": "本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "kicker": "ADHD集中 • ボディダブリング開始準備",
    "chip1": "5つの着手ブレーキ",
    "chip2": "25分スプリントカード",
    "step1Badge": "ステップ 1 • ひとり作業での着手摩擦を確認（1 = スムーズ、5 = 動けない）",
    "step1Title": "ひとりで作業に向き合うとき、何が一番スタートを止めますか？",
    "inputLabel": "任意：チェックインで宣言する25分の具体目標 1つ（100%ローカル）：",
    "ctaBtn": "25分スプリント計画を作成",
    "resultBadge": "ステップ 2 • 25分ボディダブリング手順",
    "noteTitle": "チェックイン宣言（明確な1ゴール）",
    "meterLabel": "着手スタート推進力",
    "scriptTitle": "2行で済むコワーキング宣言文",
    "stepsTitle": "ボディダブリングを効かせる3つのコツ",
    "stickyTitle": "今すぐ25分の静かな集中タイマーを始めますか？",
    "stickySub": "無料のポモドーロ集中タイマーを開く",
    "stickyBtn": "25分開始 →",
    "copied": "宣言文をコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Planificador de Sesión Body Doubling (TDAH) | DopaBrain",
    "metaDesc": "¿Te cuesta empezar tareas aburridas a solas aunque duren 20 minutos? Evalúa 5 bloqueos de inicio en tu navegador y diseña un sprint acompañado de 25 minutos.",
    "kicker": "ENFOQUE TDAH • PREPARACIÓN DE SESIÓN BODY DOUBLING",
    "heroTitle": "Planificador de Sesión Body Doubling para TDAH",
    "heroLead": "¿Te cuesta empezar tareas aburridas a solas aunque duren 20 minutos? Evalúa 5 bloqueos de inicio en tu navegador y diseña un sprint acompañado de 25 minutos.",
    "chip1": "5 Bloqueos de inicio",
    "chip2": "Tarjeta sprint 25 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN AL INICIAR A SOLAS (1 = FÁCIL, 5 = CONGELADO)",
    "step1Title": "¿Qué bloquea más tu mente cuando trabajas sin compañía?",
    "step1Sub": "Tus respuestas son 100% privadas en tu navegador: nunca se envía nada fuera.",
    "inputLabel": "Opcional: Mi 1 objetivo concreto de 25 minutos para anunciar al inicio (100% local):",
    "ctaBtn": "Crear mi plan sprint de Body Doubling",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE BODY DOUBLING DE 25 MINUTOS",
    "noteTitle": "Mi declaración de inicio (un resultado claro)",
    "meterLabel": "Impulso para arrancar la sesión",
    "scriptTitle": "Guion breve de 2 líneas para check-in acompañado",
    "stepsTitle": "3 pasos efectivos para que el Body Doubling funcione",
    "stickyTitle": "¿Listo para activar tu temporizador silencioso de 25 minutos ahora mismo?",
    "stickySub": "Abre ahora el temporizador Pomodoro gratuito",
    "stickyBtn": "Iniciar 25m →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Planejador de Sessão Body Doubling (TDAH) | DopaBrain",
    "metaDesc": "Travando para começar tarefas chatas sozinho mesmo sabendo que levam 20 minutos? Avalie 5 bloqueios locais e monte um sprint guiado de 25 minutos.",
    "kicker": "FOCO TDAH • PREPARAÇÃO DE SESSÃO BODY DOUBLING",
    "heroTitle": "Planejador de Sessão Body Doubling para TDAH",
    "heroLead": "Travando para começar tarefas chatas sozinho mesmo sabendo que levam 20 minutos? Avalie 5 bloqueios locais e monte um sprint guiado de 25 minutos.",
    "chip1": "5 Travas de início",
    "chip2": "Cartão sprint 25 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA FRICÇÃO AO INICIAR SOZINHO (1 = FÁCIL, 5 = PARALISADO)",
    "step1Title": "O que mais trava seu cérebro ao trabalhar sozinho numa tarefa?",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador — nada sai do dispositivo.",
    "inputLabel": "Opcional: Minha 1 meta concreta de 25 minutos para anunciar no check-in (100% local):",
    "ctaBtn": "Montar meu plano de sprint Body Doubling",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO BODY DOUBLING DE 25 MINUTOS",
    "noteTitle": "Minha declaração de check-in (uma entrega clara)",
    "meterLabel": "Impulso de início da sessão",
    "scriptTitle": "Roteiro rápido de 2 linhas para check-in em dupla",
    "stepsTitle": "3 ações comprovadas que destravam o Body Doubling",
    "stickyTitle": "Pronto para iniciar seu cronômetro focado de 25 minutos agora?",
    "stickySub": "Abra o Timer Pomodoro gratuito em seguida",
    "stickyBtn": "Iniciar 25m →",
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
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "title": "ADHS Body-Doubling-Session-Planer | DopaBrain",
    "heroTitle": "ADHS Body-Doubling-Session-Planer",
    "heroLead": "Überwinde Startblockaden allein mit einem klaren 25-Minuten-Co-Working-Sprint.",
    "back": "← Mental-Wellness-Labor",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100% Privat (Lokal)",
    "step1Sub": "Deine Angaben bleiben zu 100% lokal in deinem Browser.",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "kicker": "ADHS-FOKUS • BODY-DOUBLING SESSION-PREP",
    "chip1": "5 Start-Blockaden",
    "chip2": "25-Min-Sprint-Karte",
    "step1Badge": "SCHRITT 1 • ALLEIN-START-REIBUNG PRÜFEN (1 = LEICHT, 5 = BLOCKIERT)",
    "step1Title": "Was blockiert deinen Kopf am meisten, wenn du allein arbeitest?",
    "inputLabel": "Optional: Mein 1 konkretes 25-Minuten-Ziel für den Check-in (100% lokal):",
    "ctaBtn": "Body-Doubling-Sprintplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 25-MINUTEN BODY-DOUBLING PROTOKOLL",
    "noteTitle": "Meine Check-in-Ansage (ein klares Ziel)",
    "meterLabel": "Start-Momentum",
    "scriptTitle": "2-Zeilen Co-Working Check-in-Skript",
    "stepsTitle": "3 erprobte Hebel für Body Doubling",
    "stickyTitle": "Bereit, jetzt sofort einen ruhigen 25-Minuten-Sprint zu starten?",
    "stickySub": "Kostenlosen Pomodoro-Fokus-Timer öffnen",
    "stickyBtn": "25m starten →",
    "copied": "Check-in-Text kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Préparateur Session Body Doubling (TDAH) | DopaBrain",
    "heroTitle": "Préparateur Session Body Doubling (TDAH)",
    "heroLead": "Débloquez le démarrage de tâche grâce à un sprint clair de 25 minutes accompagné.",
    "back": "← Labo Bien-Être Mental",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100% Privé (Local)",
    "step1Sub": "Vos réponses restent 100% locales dans votre navigateur.",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Partager",
    "faqTitle": "Questions Fréquentes",
    "refTitle": "Cadres Psychologiques et Références",
    "discTitle": "Note d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "kicker": "FOCUS TDAH • PRÉPARATION SESSION BODY-DOUBLING",
    "chip1": "5 freins au démarrage",
    "chip2": "Carte sprint 25 min",
    "step1Badge": "ÉTAPE 1 • REPÉRER LA FRICTION EN SOLO (1 = FACILE, 5 = FIGÉ)",
    "step1Title": "Qu’est-ce qui bloque le plus votre cerveau quand vous travaillez seul ?",
    "inputLabel": "Optionnel : mon objectif concret de 25 minutes à annoncer (100% local) :",
    "ctaBtn": "Créer mon sprint Body-Doubling",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE BODY-DOUBLING 25 MIN",
    "noteTitle": "Ma déclaration de départ (1 livrable clair)",
    "meterLabel": "Élan de démarrage",
    "scriptTitle": "Message check-in en 2 lignes",
    "stepsTitle": "3 leviers qui rendent le Body Doubling efficace",
    "stickyTitle": "Prêt à lancer votre minuteur de 25 minutes maintenant ?",
    "stickySub": "Ouvrir le minuteur Pomodoro gratuit",
    "stickyBtn": "Lancer 25m →",
    "copied": "Message copié !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Подготовка сессии боди-даблинга (СДВГ) | DopaBrain",
    "heroTitle": "Подготовка сессии боди-даблинга (СДВГ)",
    "heroLead": "Снимите ступор старта задач за счёт чёткого 25-минутного совместного спринта.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ADHD बॉडी-डबलिंग फोकस सेशन प्लानर | DopaBrain",
    "heroTitle": "ADHD बॉडी-डबलिंग फोकस सेशन प्लानर",
    "heroLead": "अकेले काम शुरू करने की जड़ता तोड़ें और 25-मिनट का स्पष्ट फोकस स्प्रिंट बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Persiapan Sesi Body Doubling (ADHD) | DopaBrain",
    "heroTitle": "Persiapan Sesi Body Doubling (ADHD)",
    "heroLead": "Atasi macet memulai tugas sendirian dengan sprint fokus 25 menit yang terstruktur.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "DEHB Body Doubling Odak Oturumu Planı | DopaBrain",
    "heroTitle": "DEHB Body Doubling Odak Oturumu Planı",
    "heroLead": "Tek başına başlama kilidini 25 dakikalık net eşlik sprintiyle aşın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "blank_start_wall",
    "en": "Vague Task Wall — Sitting down with \"clean room\" instead of one visible micro-step",
    "ko": "모호한 목표 장벽 — \"방 정리\"처럼 막연한 과제라 어디서 손댈지 모름",
    "zh": "目标过于模糊 — 只写了“收拾房间”而不是一个可见的微步骤",
    "ja": "曖昧なタスクの壁 — 「部屋を片付ける」など大きすぎて最初の1手が見えない",
    "de": "Vage Aufgabenwand — „Zimmer aufräumen“ statt eines konkreten Mini-Schritts",
    "fr": "Tâche trop vague — S’asseoir devant « ranger » au lieu d’une micro-étape claire",
    "es": "Muro de tarea vaga — Sentarte con \"ordenar el cuarto\" en lugar de un micropaso visible",
    "pt": "Muro da tarefa vaga — Sentar pensando em \"arrumar tudo\" em vez de um micropasso claro"
  },
  {
    "id": "time_blindness",
    "en": "Time Blindness — Losing track of 45 minutes scrolling before opening the actual file",
    "ko": "시간 감각 실종 — 파일 열기 전에 잠깐 딴짓하다 45분이 훌쩍 지나감",
    "zh": "时间盲区 — 还没点开正事文件，先刷了 45 分钟手机也没察觉",
    "ja": "時間盲（タイムブラインド） — ファイルを開く前に45分経っているのに気づかない",
    "de": "Zeitblindheit — 45 Minuten scrollen, bevor die eigentliche Datei überhaupt offen ist",
    "fr": "Cécité temporelle — Laisser filer 45 minutes avant même d’ouvrir le bon fichier",
    "es": "Ceguera temporal — Perder 45 minutos haciendo scroll antes de abrir el archivo real",
    "pt": "Cegueira temporal — Perder 45 minutos no feed antes sequer de abrir o arquivo"
  },
  {
    "id": "low_dopamine_chore",
    "en": "Boring Admin Drag — Paperwork, emails, or chores that offer zero immediate reward",
    "ko": "저자극 행정 피로 — 즉각적 재미가 없는 서류·메일·청소 업무",
    "zh": "枯燥行政阻力 — 表格、邮件或琐事毫无即时成就反馈，极难启动",
    "ja": "退屈な事務作業の重さ — 書類・メール・雑務など即時報酬がないと動き出せない",
    "de": "Trockener Papierkram — E-Mails, Formulare oder Routinen ohne direkten Dopamin-Anreiz",
    "fr": "Corvée sans dopamine — E-mails ou papiers sans récompense immédiate",
    "es": "Fricción por rutina aburrida — Trámites, correos o tareas sin recompensa inmediata",
    "pt": "Arrasto de tarefa chata — Burocracia, e-mails ou obrigações sem recompensa imediata"
  },
  {
    "id": "distraction_drift",
    "en": "Mid-Task Tab Wander — Jumping to unrelated tabs 3 minutes after starting",
    "ko": "3분 만의 탭 이탈 — 시작하고 3분 만에 무의식적으로 다른 창을 염",
    "zh": "中途切走神 — 刚开头 3 分钟就忍不住跳去不相关标签页",
    "ja": "作業中のタブ脱線 — 始めて3分で別の関係ないタブに飛んでしまう",
    "de": "Tab-Drift mittendrin — Drei Minuten nach Start schon in fremde Tabs abbiegen",
    "fr": "Dérive d’onglets — Sauter vers un autre onglet 3 minutes après avoir commencé",
    "es": "Salto de pestañas a mitad — Cambiar a pestañas irrelevantes a los 3 minutos de empezar",
    "pt": "Fuga de abas no meio — Pular para abas aleatórias 3 minutos após começar"
  },
  {
    "id": "isolation_slump",
    "en": "Quiet-Room Isolation — Working alone in silence lowers gentle social accountability",
    "ko": "단독 고립감 — 아무도 없는 공간이라 가벼운 사회적 앵커가 없음",
    "zh": "独处静默低谷 — 一个人闷头坐在安静房间里缺乏温和的外部同伴感",
    "ja": "ひとり空間の失速 — 静かな部屋で孤独に作業すると適度な緊張感が保てない",
    "de": "Stille-Allein-Einbruch — Allein im ruhigen Zimmer fehlt ein sanfter sozialer Anker",
    "fr": "Creux de solitude — Travailler seul en silence prive d’un léger cadre social",
    "es": "Aislamiento en silencio — Trabajar completamente a solas reduce el anclaje social suave",
    "pt": "Isolamento silencioso — Trabalhar sozinho no silêncio reduz a ancoragem social leve"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Solo Friction — Use Structured 2-Min Check-In + 25-Min Parallel Work",
    "koT": "단독 착수 마찰 높음 — 2분 선언 + 25분 병렬 작업으로 뇌 시동을 거세요",
    "enD": "Body doubling works by supplying a gentle, judgment-free social anchor that reduces initiation friction and time blindness—whether via a friend on mute video, a coffee shop table, or a quiet virtual co-working room.",
    "koD": "바디 더블링은 평가 없는 타인의 조용한 존재감만으로 착수 마찰과 시간 맹점을 낮춰 주는 기법입니다. 지인과 음소거 통화, 카페 창가, 온라인 스터디룸 어디서든 25분 단위로 실행하세요.",
    "enS": "\"Hey! For the next 25 minutes my ONLY goal is [one concrete task]. I’ll check back at :30 with a quick done/progress emoji!\"",
    "koS": "\"안녕! 지금부터 25분 동안 내 유일한 목표는 [구체적 작업 1개]야. 30분 뒤에 완료 여부만 가볍게 공유하자!\"",
    "enL": [
      "Open ONLY the 1 document/tab needed BEFORE starting the 25-minute timer.",
      "Pair with a live muted partner, study-with-me stream, or café corner so gentle presence anchors you.",
      "Celebrate checking out at minute 25—even 60% progress breaks the avoidance wall."
    ],
    "koL": [
      "25분 타이머를 누르기 전에 필요한 문서·탭 딱 1개만 미리 화면에 열어 두세요.",
      "지인 음소거 통화·Study-with-me 영상·카페 테이블 등 가벼운 동반 환경을 세팅하세요.",
      "25분 뒤 완벽히 못 끝냈더라도 착수 장벽을 깼다는 사실 자체를 체크아웃으로 축하하세요."
    ],
    "zhT": "单人启动阻力高 — 用“2 分钟签到 + 25 分钟并行”破冰",
    "jaT": "ひとり着手の摩擦が高い状態 — 「2分宣言＋25分並走」で動かそう",
    "deT": "Hohe Start-Reibung — 2-Min-Check-in + 25 Min. Parallel-Arbeit nutzen",
    "frT": "Forte friction solo — Utiliser un check-in 2 min + 25 min en parallèle",
    "zhD": "“伴学效应（Body Doubling）”通过一个不带评判的温和陪伴感，同时降低启动阻力和时间盲区——无论静音连麦朋友、咖啡馆角落还是线上自习室都有效。",
    "jaD": "ボディダブリングは、評価されない穏やかな「誰かの存在感」で着手ハードルと時間感覚のズレを和らげます。通話ミュートやカフェ、作業配信でも機能します。",
    "deD": "Body Doubling liefert einen ruhigen, wertfreien sozialen Anker gegen Start-Blockaden und Zeitblindheit – per Stumm-Call, im Café oder im Co-Working-Stream.",
    "frD": "Le Body Doubling fournit un repère social doux et sans jugement qui réduit la friction et la perte de notion du temps (appel muet, café, session en ligne).",
    "zhS": "“嗨！接下来 25 分钟我只做【这 1 件具体小事】。30 分时回来发个完成表情签到！”",
    "jaS": "「これから25分間、私のゴールは【この具体的な1つ】だけ。終わったら進捗スタンプで戻ってきます！」",
    "deS": "„Hey! Mein EINZIGES Ziel für die nächsten 25 Min. ist [konkrete Aufgabe]. Um :30 melde ich kurz den Stand!“",
    "frS": "« Salut ! Pour les 25 prochaines minutes mon UNIQUE objectif est [tâche concrète]. Je fais signe à la fin ! »",
    "zhL": [
      "按下 25 分钟计时器前，只打开这 1 件事所需的单个窗口或文档。",
      "搭配静音连麦伙伴、Study-with-me 直播或咖啡馆座位，借用安静陪伴感稳住专注。",
      "第 25 分钟准时收尾打卡——哪怕只完成 60%，也已经打破拖延高墙。"
    ],
    "jaL": [
      "25分タイマーを押す前に、必要な1ファイル／1タブだけ開いて他を閉じる。",
      "ミュート通話の相手、作業配信、またはカフェの席で静かな並走感をつくる。",
      "25分で必ず一区切りして報告する——60%進んだだけでも先延ばしの壁は突破済み。"
    ],
    "deL": [
      "Vor dem Start des 25-Min-Timers NUR das eine benötigte Dokument bzw. den einen Tab öffnen.",
      "Mit stummem Partner, Study-Stream oder im Café arbeiten für sanfte Präsenz.",
      "Nach 25 Min. kurz auschecken – selbst 60% Fortschritt brechen die Aufschiebe-Mauer."
    ],
    "frL": [
      "Avant de lancer le chrono de 25 min, n’ouvrez QUE le document ou l’onglet nécessaire.",
      "Travaillez avec un binôme en sourdine, un stream d’étude ou dans un café.",
      "Faites le point à la 25e minute : même 60 % d’avancement brise le blocage."
    ],
    "esT": "Fricción alta a solas — Usa check-in de 2 min + 25 min en paralelo",
    "esD": "El Body Doubling ofrece un ancla social amable y sin juicios que reduce el bloqueo de inicio y la ceguera temporal, ya sea en llamada en silencio, en un café o en una sala virtual.",
    "esS": "\"¡Hola! Durante los próximos 25 minutos mi ÚNICO objetivo es [una tarea concreta]. Vuelvo a :30 para contarte cómo quedó.\"",
    "esL": [
      "Abre SOLO el documento o pestaña necesaria ANTES de pulsar el temporizador de 25 minutos.",
      "Conéctate con alguien en llamada muda, un stream de estudio o una mesa de café tranquila.",
      "Celebra cerrar al minuto 25: incluso avanzar un 60% ya rompe el muro de evitación."
    ],
    "ptT": "Alta fricção sozinho — Use check-in de 2 min + 25 min em paralelo",
    "ptD": "O Body Doubling oferece uma âncora social leve e sem julgamentos que reduz a paralisia inicial e a cegueira temporal — por chamada no mudo, café ou sala virtual.",
    "ptS": "\"Oi! Nos próximos 25 minutos minha ÚNICA meta é [uma tarefa concreta]. Volto às :30 com um resumo rápido!\"",
    "ptL": [
      "Abra APENAS o documento ou aba necessária ANTES de ligar o timer de 25 minutos.",
      "Pareie com um amigo no mudo, live study-with-me ou mesa tranquila em cafeteria.",
      "Comemore o check-out no minuto 25 — até 60% feito já quebra o bloqueio de evitação."
    ]
  },
  "mid": {
    "enT": "Moderate Drift — Add a Visible Countdown & Midpoint Check",
    "koT": "중간 집중 이탈 — 눈에 보이는 카운트다운과 종료 체크아웃만 붙이세요",
    "enD": "You can start once the goal is concrete; keeping a visible timer and a brief text check-out prevents tab wandering halfway through.",
    "koD": "목표만 구체화하면 시작은 잘 됩니다. 눈에 보이는 타이머와 짧은 완료 인증만 추가하면 중간 이탈이 확 줄어듭니다.",
    "enS": "\"One open tab, 25 visible minutes, quick text check-in when the bell rings.\"",
    "koS": "\"탭은 하나, 타이머는 눈에 보이게 25분, 끝나면 짧은 완료 보고.\"",
    "enL": [
      "Shrink your target so it clearly fits inside 25 minutes.",
      "Keep your phone out of reach until the 5-minute break.",
      "Stack two 25-minute blocks with a 5-minute stretch between them."
    ],
    "koL": [
      "25분 안에 분명히 손에 잡히는 분량으로 목표를 작게 자르세요.",
      "5분 휴식 전까지 스마트폰은 손이 닿지 않는 곳에 두세요.",
      "25분 집중 2세트를 5분 스트레칭을 사이에 두고 이어서 진행하세요."
    ],
    "zhT": "轻度中途走神 — 加一个可见倒计时与中点报备",
    "jaT": "中程度の脱線傾向 — 見えるタイマーと終了メッセージを追加しよう",
    "deT": "Mittlerer Drift — Sichtbaren Countdown & Kurz-Check ergänzen",
    "frT": "Dérive modérée — Ajouter un chrono visible et un point rapide",
    "zhD": "只要目标具体你就能开工；配一个放在视野里的倒计时器，就能防止做到一半跑去刷网页。",
    "jaD": "ゴールが具体的になれば動き出せます。目に入るタイマーと終了報告で途中のタブ脱線を防げます。",
    "deD": "Ist das Ziel konkret, kommen Sie ins Rollen; ein sichtbarer Timer verhindert Tab-Abweichungen mittendrin.",
    "frD": "Une fois l’objectif concret, vous démarrez bien ; un chrono visible évite de dériver en cours de route.",
    "zhS": "“只开 1 个标签页，25 分钟可见倒计时，响铃时发一句简短报备。”",
    "jaS": "「タブは1つ、見える25分タイマー、鳴ったら一言チェックアウト。」",
    "deS": "„Ein offener Tab, 25 sichtbare Minuten, kurzes Zeichen beim Klingeln.“",
    "frS": "« Un seul onglet, 25 minutes visibles, un mot rapide quand ça sonne. »",
    "zhL": [
      "把目标再缩小一点，确保它明显能塞进 25 分钟内。",
      "把手机放到伸手够不到的位置，直到 5 分钟休息再看。",
      "连做两个 25 分钟块，中间穿插 5 分钟起身拉伸。"
    ],
    "jaL": [
      "25分以内に余裕で収まるサイズまで目標を小さく削る。",
      "5分休憩が来るまでスマホは手の届かない場所に置く。",
      "25分ブロックを2本続け、間に5分のストレッチを挟む。"
    ],
    "deL": [
      "Ziel so klein schneiden, dass es locker in 25 Minuten passt.",
      "Handy bis zur 5-Minuten-Pause außer Griffweite legen.",
      "Zwei 25-Minuten-Blöcke mit 5 Min. Dehnen dazwischen koppeln."
    ],
    "frL": [
      "Réduisez la cible pour qu’elle tienne aisément en 25 minutes.",
      "Posez le téléphone hors de portée jusqu’à la pause de 5 minutes.",
      "Enchaînez deux blocs de 25 minutes séparés par 5 minutes d’étirements."
    ],
    "esT": "Desvío moderado — Añade cuenta atrás visible y revisión a mitad",
    "esD": "Arrancas bien cuando la meta es concreta; mantener un reloj visible y un mensaje breve de cierre evita abrir otras pestañas.",
    "esS": "\"Una pestaña abierta, 25 minutos visibles y un mensaje rápido al sonar la campana.\"",
    "esL": [
      "Reduce tu meta para que quepa claramente dentro de 25 minutos.",
      "Deja el teléfono fuera de alcance hasta el descanso de 5 minutos.",
      "Encadena dos bloques de 25 minutos con un estiramiento breve entre ambos."
    ],
    "ptT": "Desvio moderado — Adicione contagem visível e checagem rápida",
    "ptD": "Você começa quando o alvo é concreto; manter um timer visível e check-out por texto evita fugir para outras abas.",
    "ptS": "\"Uma aba aberta, 25 minutos visíveis, check-in rápido quando o alarme tocar.\"",
    "ptL": [
      "Encolha a meta para caber com folga em 25 minutos.",
      "Deixe o celular longe do alcance até a pausa de 5 minutos.",
      "Empilhe dois blocos de 25 minutos com alongamento leve no intervalo."
    ]
  },
  "high": {
    "enT": "Strong Execution Flow — Use Body Doubling as a Bonus Booster",
    "koT": "안정적인 실행 흐름 — 지루한 행정 업무용 부스터로 가볍게 활용하세요",
    "enD": "Your self-starting muscles are steady. Save body-doubling sprints specifically for dull admin days when you want extra lightness and speed.",
    "koD": "스스로 시작하는 힘이 이미 단단합니다. 바디 더블링은 유독 하기 싫은 행정·정리 업무를 가볍게 털어내는 날의 부스터로 쓰면 딱 좋습니다.",
    "enS": "\"Parallel presence turns dull chores into easy 25-minute wins.\"",
    "koS": "\"함께하는 조용한 리듬이 지루한 행정 업무를 25분짜리 가벼운 승리로 바꾼다.\"",
    "enL": [
      "Batch weekly boring paperwork into one Friday body-doubling hour.",
      "Share quick wins with an accountability buddy to keep momentum fun.",
      "Enjoy your clean desk and clear evening afterward."
    ],
    "koL": [
      "매주 귀찮은 서류·정리는 금요일 1시간 바디 더블링에 몰아 처리하세요.",
      "집중 메이트와 짧은 완료 소감을 나누며 리듬을 즐기세요.",
      "깔끔하게 끝낸 뒤의 홀가분한 저녁을 만끽하세요."
    ],
    "zhT": "执行流顺畅 — 把伴学留作枯燥杂务的加速器",
    "jaT": "安定した実行フロー — 退屈な事務作業日のブーストに活用しよう",
    "deT": "Starker Umsetzungsflow — Body Doubling als Bonus-Turbo nutzen",
    "frT": "Bon élan d’exécution — Garder le Body Doubling pour les corvées",
    "zhD": "你的自我启动肌群很稳健。把伴学冲刺专门留给不想碰的报销、邮件和琐事日，会既轻松又高效。",
    "jaD": "自力で始める力は安定しています。ボディダブリングは気が乗らない事務作業を軽く片づけるブーストとして使いましょう。",
    "deD": "Ihre Selbststart-Muskeln sind stabil. Heben Sie sich Body Doubling gezielt für trockene Admin-Tage auf.",
    "frD": "Votre capacité d’amorçage est solide. Réservez ces sessions aux journées de paperasse pénible.",
    "zhS": "“温和的同伴在场感，能把枯燥杂务变成轻松的 25 分钟小胜利。”",
    "jaS": "「静かな並走の場があれば、退屈な雑務も25分の気持ちよい達成に変わる。」",
    "deS": "„Parallele Präsenz verwandelt trockene Pflichten in leichte 25-Minuten-Siege.“",
    "frS": "« La présence en parallèle transforme les corvées en victoires faciles de 25 minutes. »",
    "zhL": [
      "把每周繁琐账单/文档打包进每周五 1 小时的伴学冲刺。",
      "和同频伙伴分享小进展，保持轻快节奏。",
      "做完后享受整洁桌面与毫无心理负担的夜晚。"
    ],
    "jaL": [
      "週次の細かな事務処理は金曜1時間のボディダブリング枠にまとめる。",
      "仲間と小さな完了を共有して勢いを楽しく保つ。",
      "終えたあとの片づいた机と気楽な夜を楽しむ。"
    ],
    "deL": [
      "Wöchentlichen Papierkram in einer gemeinsamen Freitags-Stunde bündeln.",
      "Kleine Etappensiege mit einem Buddy teilen.",
      "Danach den freien Schreibtisch und ruhigen Abend genießen."
    ],
    "frL": [
      "Regroupez l’administratif hebdomadaire sur un créneau fixe le vendredi.",
      "Partagez vos petites victoires avec un binôme.",
      "Profitez ensuite d’un bureau dégagé et d’une soirée libre."
    ],
    "esT": "Flujo sólido de ejecución — Usa el Body Doubling como impulso extra",
    "esD": "Tu capacidad de arranque es estable. Reserva el acompañamiento para días de tareas administrativas pesadas.",
    "esS": "\"La presencia paralela convierte tareas pesadas en logros sencillos de 25 minutos.\"",
    "esL": [
      "Agrupa trámites aburridos semanales en una sola hora de Body Doubling los viernes.",
      "Comparte pequeños logros con un compañero para mantener el ritmo ligero.",
      "Disfruta tu escritorio despejado al terminar."
    ],
    "ptT": "Bom ritmo de execução — Use o Body Doubling como acelerador bônus",
    "ptD": "Seu arranque está firme. Guarde sessões em dupla para dias de burocracia chata quando quiser mais leveza.",
    "ptS": "\"Presença paralela transforma tarefas chatas em vitórias fáceis de 25 minutos.\"",
    "ptL": [
      "Agrupe tarefas chatas da semana em 1 hora de Body Doubling na sexta.",
      "Troque vitórias rápidas com um parceiro para manter o embalo divertido.",
      "Curta sua mesa limpa e noite tranquila depois."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_body_doubling_prep_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "body_doubling_prep_complete", {
        tool_slug: "adhd-body-doubling-session-prep",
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
      lbl.textContent = ax[state.lang] || ax.en;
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

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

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
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/adhd-body-doubling-session-prep.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "adhd-body-doubling-session-prep",
        filename: 'dopabrain-adhd-body-doubling-session-prep-card.png',
        badge: "ADHD FOCUS • BODY-DOUBLING SESSION PREP",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#8b5cf6",
        accent2: "#06b6d4"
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
