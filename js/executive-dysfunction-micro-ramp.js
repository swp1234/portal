/* Executive Dysfunction & Task-Initiation Micro-Ramp
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Executive Dysfunction & Task-Initiation Micro-Ramp | DopaBrain",
    "metaDesc": "Staring at a simple task for two hours unable to start even though you genuinely want to? Rate 5 initiation blocks locally and generate a frictionless 90-second micro-ramp.",
    "kicker": "TASK INITIATION • ZERO-WALL MICRO-RAMP",
    "heroTitle": "Executive Dysfunction & Task-Initiation Micro-Ramp",
    "heroLead": "Staring at a simple task for two hours unable to start even though you genuinely want to? Rate 5 initiation blocks locally and generate a frictionless 90-second micro-ramp.",
    "chip1": "5 Initiation Blocks",
    "chip2": "90s Micro-Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • IDENTIFY THE INVISIBLE WALL (1 = LOW, 5 = STUCK SOLID)",
    "step1Title": "What is making the first 60 seconds feel impossible right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The laughably tiny 30-second physical first move (100% local):",
    "ctaBtn": "Build 90-Second Micro-Ramp",
    "resultBadge": "STEP 2 • YOUR ZERO-WALL LAUNCH SEQUENCE",
    "noteTitle": "My 30-Second Physical First Move",
    "meterLabel": "Task Launch Ease",
    "scriptTitle": "Anti-Paralysis Permission Cue",
    "stepsTitle": "3 Zero-Shame Steps to Break Task Paralysis",
    "stickyTitle": "Need deeper ADHD & focus-friction scaffolding?",
    "stickySub": "Open the ADHD Focus Friction & Micro-Start Audit",
    "stickyBtn": "Focus Audit →",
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
    "title": "실행기능 마비·작업 착수 90초 램프 | DopaBrain",
    "metaDesc": "해야 한다는 걸 알면서도 2시간째 시작 버튼을 못 누르고 멈춰 있나요? 5가지 착수 장벽을 비공개로 점검하고 부담 0의 90초 시작 램프를 생성하세요.",
    "kicker": "실행기능 마비 탈출 · 90초 착수 램프",
    "heroTitle": "실행기능 마비·작업 착수 90초 램프",
    "heroLead": "해야 한다는 걸 알면서도 2시간째 시작 버튼을 못 누르고 멈춰 있나요? 5가지 착수 장벽을 비공개로 점검하고 부담 0의 90초 시작 램프를 생성하세요.",
    "chip1": "5가지 착수 장벽",
    "chip2": "90초 마이크로 시작",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 보이지 않는 시작 장벽 점검 (1 = 가벼움, 5 = 꽉 막힘)",
    "step1Title": "지금 첫 60초를 시작하기 가장 어렵게 만드는 원인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 웃길 정도로 작은 30초짜리 첫 물리적 동작 (100% 로컬):",
    "ctaBtn": "90초 착수 램프 만들기",
    "resultBadge": "2단계 • 장벽 없는 90초 착수 시퀀스",
    "noteTitle": "나의 30초 첫 물리적 동작",
    "meterLabel": "작업 착수 용이도",
    "scriptTitle": "시작 마비를 푸는 허락 문장",
    "stepsTitle": "시작 마비를 푸는 3단계",
    "stickyTitle": "ADHD·집중 마찰을 더 깊이 점검해 볼까요?",
    "stickySub": "ADHD 집중 마찰 감사 & 맞춤 실행 설계 도구 열기",
    "stickyBtn": "집중 감사 →",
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
    "title": "执行功能卡顿与 90 秒微启动斜坡 | DopaBrain",
    "heroTitle": "执行功能卡顿与 90 秒微启动斜坡",
    "heroLead": "明明心里真想去做，却对着一件小事枯坐两小时动弹不得？在本地评估 5 大启动卡点，立刻生成无门槛的 90 秒破冰小斜坡。",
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
    "metaDesc": "盯着一件简单的事情发呆两小时却怎么也按不下开始键？本地评估 5 大任务启动阻力，生成零羞耻的 90 秒微启动斜坡。",
    "kicker": "任务启动 • 零壁垒微斜坡",
    "chip1": "5 大启动障碍",
    "chip2": "90 秒微斜坡",
    "step1Badge": "第 1 步 • 找出面前的隐形墙（1 = 轻度，5 = 彻底卡死）",
    "step1Title": "现在是什么让最初的 60 秒显得难如登天？",
    "step1Sub": "所有输入 100% 保留在本地浏览器中——不会向任何服务器发送信息。",
    "inputLabel": "选填：小到好笑的 30 秒身体第一动（100% 本地）：",
    "ctaBtn": "生成我的 90 秒微启动斜坡",
    "resultBadge": "第 2 步 • 你的零门槛启动序列",
    "noteTitle": "我的 30 秒身体第一动",
    "meterLabel": "任务启动顺畅度",
    "scriptTitle": "破解启动瘫痪的自我允许句式",
    "stepsTitle": "零羞耻打破“任务冻结”的 3 个微步骤",
    "stickyTitle": "需要更深入的 ADHD 与专注摩擦支架吗？",
    "stickySub": "打开 ADHD 专注摩擦审计与微起步规划器",
    "stickyBtn": "专注审计 →"
  },
  "ja": {
    "title": "実行機能ストップ・90秒タスク着手マイクロランプ | DopaBrain",
    "heroTitle": "実行機能ストップ・90秒着手ランプ",
    "heroLead": "頭ではやろうと思っているのに、何時間も最初の一歩が出ずに止まっていませんか？5つの着手壁を整理し、抵抗ゼロの90秒スロープを作りましょう。",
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
    "metaDesc": "やりたいのに簡単な作業の前で2時間固まって動けませんか？5つの着手障壁をローカルで診断し、罪悪感ゼロで動き出せる90秒スロープを作成します。",
    "kicker": "タスク着手 • 壁ゼロのマイクロランプ",
    "chip1": "5つの着手壁",
    "chip2": "90秒スタート",
    "step1Badge": "STEP 1 • 目に見えないスタートの壁を点検（1 = 軽い、5 = 完全に固着）",
    "step1Title": "今、最初の60秒を不可能に感じさせている最大の要因は？",
    "step1Sub": "回答はブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：笑えるほど小さい「30秒の最初の身体動作」1つ（100% ローカル）：",
    "ctaBtn": "90秒マイクロランプを作成",
    "resultBadge": "STEP 2 • 壁のない90秒スタート手順",
    "noteTitle": "私の30秒フィジカル最初の一歩",
    "meterLabel": "作業スタートのしやすさ",
    "scriptTitle": "フリーズを解く自分への許可フレーズ",
    "stepsTitle": "罪悪感なく先延ばし凍結を解く 3 ステップ",
    "stickyTitle": "より詳しい ADHD・集中摩擦の足場作りが必要ですか？",
    "stickySub": "ADHD集中摩擦チェック＆マイクロ開始設計を開く",
    "stickyBtn": "集中監査へ →"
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
    "title": "Micro-Rampa de 90s para Disfunción Ejecutiva e Inercia | DopaBrain",
    "heroTitle": "Micro-Rampa de 90s para Disfunción Ejecutiva y Parálisis",
    "heroLead": "¿Frente a una tarea simple durante horas sin poder arrancar aunque de verdad quieras? Evalúa 5 bloqueos de activación en local y diseña un despegue de 90 segundos.",
    "metaDesc": "¿Mirando una tarea sencilla dos horas sin lograr empezar aunque quieras? Evalúa 5 bloqueos de inicio en local y genera una rampa suave de 90 segundos.",
    "kicker": "INICIO DE TAREA • MICRO-RAMPA SIN MURO",
    "chip1": "5 Bloqueos de Inicio",
    "chip2": "Micro-Rampa 90s",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • IDENTIFICA EL MURO INVISIBLE (1 = BAJO, 5 = BLOQUEO TOTAL)",
    "step1Title": "¿Qué vuelve casi imposible los primeros 60 segundos ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: El primer movimiento físico ridículamente pequeño de 30s (100 % local):",
    "ctaBtn": "Crear Micro-Rampa de 90 Segundos",
    "resultBadge": "PASO 2 • TU SECUENCIA DE DESPEGUE SIN MURO",
    "noteTitle": "Mi Primer Movimiento Físico de 30 Segundos",
    "meterLabel": "Facilidad de Arranque",
    "scriptTitle": "Permiso Anti-Parálisis",
    "stepsTitle": "3 Pasos Sin Culpa para Romper la Parálisis de Tarea",
    "stickyTitle": "¿Necesitas más apoyo para fricción de enfoque y TDAH?",
    "stickySub": "Abre la Auditoría de Fricción TDAH y Micro-Arranque",
    "stickyBtn": "Auditoría TDAH →"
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
    "title": "Microrrampa de 90s para Disfunção Executiva e Inércia | DopaBrain",
    "heroTitle": "Microrrampa de 90s para Disfunção Executiva e Paralisia",
    "heroLead": "Olhando para uma tarefa simples por horas sem conseguir começar mesmo querendo? Avalie 5 travas localmente e crie uma partida sem atrito em 90 segundos.",
    "metaDesc": "Encarando uma tarefa simples por duas horas sem conseguir começar mesmo querendo? Avalie 5 bloqueios localmente e monte uma rampa suave de 90 segundos.",
    "kicker": "INICIAÇÃO DE TAREFAS • MICRORRAMPA SEM MURO",
    "chip1": "5 Travas de Início",
    "chip2": "Microrrampa 90s",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE O MURO INVISÍVEL (1 = LEVE, 5 = TRAVADO)",
    "step1Title": "O que está tornando os primeiros 60 segundos quase impossíveis agora?",
    "step1Sub": "Suas respostas permanecem 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: O primeiro movimento físico absurdamente pequeno de 30s (100 % local):",
    "ctaBtn": "Montar Microrrampa de 90 Segundos",
    "resultBadge": "PASSO 2 • SUA SEQUÊNCIA DE PARTIDA SEM ATOLAMENTO",
    "noteTitle": "Meu Primeiro Movimento Físico de 30 Segundos",
    "meterLabel": "Facilidade de Arranque",
    "scriptTitle": "Permissão Antiparalisia",
    "stepsTitle": "3 Passos Sem Culpa para Quebrar a Paralisia da Tarefa",
    "stickyTitle": "Quer mais apoio prático para atrito de foco e TDAH?",
    "stickySub": "Abra a Auditoria de Atrito TDAH e Microinício",
    "stickyBtn": "Auditoria TDAH →"
  },
  "de": {
    "title": "Exekutive Blockade: 90-Sekunden-Mikro-Rampe | DopaBrain",
    "heroTitle": "Exekutive Starthilfe: 90s-Mikro-Rampe",
    "heroLead": "Du willst eigentlich anfangen, starrst aber zwei Stunden lang festgefroren auf die Aufgabe? Prüfe 5 unsichtbare Hürden lokal für eine sanfte 90-Sekunden-Rampe.",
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
    "metaDesc": "Zwei Stunden vor einer simplen Aufgabe sitzen ohne starten zu können? Bewerte 5 Startblockaden lokal und erhalte eine reibungsfreie 90-Sekunden-Mikro-Rampe.",
    "kicker": "AUFGABENSTART • SCHWELLENFREIE RAMPE",
    "chip1": "5 Starthürden",
    "chip2": "90-Sek-Rampe",
    "step1Badge": "SCHRITT 1 • DIE UNSICHTBARE WAND PRÜFEN (1 = LEICHT, 5 = FESTGEFAHREN)",
    "step1Title": "Was lässt die ersten 60 Sekunden gerade unmöglich erscheinen?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal und privat in deinem Browser.",
    "inputLabel": "Optional: Der lächerlich kleine 30-Sekunden-Startgriff (100 % lokal):",
    "ctaBtn": "90-Sekunden-Rampe bauen",
    "resultBadge": "SCHRITT 2 • DEINE SCHWELLENFREIE STARTSEQUENZ",
    "noteTitle": "Mein erster 30-Sekunden-Handgriff",
    "meterLabel": "Start-Leichtigkeit",
    "scriptTitle": "Erlaubnissatz gegen die Aufgabenlähmung",
    "stepsTitle": "3 schamfreie Schritte gegen das Festfrieren",
    "stickyTitle": "Brauchst du tiefere ADHS- & Fokusreibungs-Hilfe?",
    "stickySub": "Öffne das ADHS-Fokusreibungs- & Mikro-Start-Audit",
    "stickyBtn": "Fokus-Audit →"
  },
  "fr": {
    "title": "Dysfonction Exécutive : Micro-Rampe de Lancement 90s | DopaBrain",
    "heroTitle": "Micro-Rampe 90s (Paralysie de Tâche)",
    "heroLead": "Vous voulez vraiment agir mais restez figé(e) deux heures avant la première seconde ? Évaluez 5 murs invisibles en local pour lancer une rampe fluide de 90 secondes.",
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
    "metaDesc": "Bloqué(e) deux heures devant une tâche simple sans arriver à démarrer ? Évaluez 5 freins d’amorçage en local et générez une micro-rampe douce de 90 secondes.",
    "kicker": "AMORÇAGE DOUX • MICRO-RAMPE 90S",
    "chip1": "5 freins évalués",
    "chip2": "Rampe de 90s",
    "step1Badge": "ÉTAPE 1 • REPÉRER LE MUR INVISIBLE (1 = LÉGER, 5 = FIGÉ)",
    "step1Title": "Qu’est-ce qui rend les 60 premières secondes impossibles là tout de suite ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, sans aucun envoi.",
    "inputLabel": "Optionnel : Le premier geste physique ridiculement petit de 30 s (100 % local) :",
    "ctaBtn": "Créer ma micro-rampe 90s",
    "resultBadge": "ÉTAPE 2 • VOTRE SÉQUENCE DE LANCEMENT SANS MUR",
    "noteTitle": "Mon premier geste physique de 30 s",
    "meterLabel": "Facilité de mise en route",
    "scriptTitle": "Phrase d’autorisation anti-paralysie",
    "stepsTitle": "3 étapes sans culpabilité pour débloquer l’élan",
    "stickyTitle": "Besoin d’un soutien plus poussé TDAH & friction attentionnelle ?",
    "stickySub": "Ouvrir l’Audit Friction Focus TDAH & Micro-Départ",
    "stickyBtn": "Audit Focus →"
  },
  "ru": {
    "title": "Микро-старт за 90с при параличе задач | DopaBrain",
    "heroTitle": "Микро-старт за 90с при параличе задач",
    "heroLead": "Разберите 5 барьеров старта и запустите лёгкий 90-секундный разгон без чувства вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "एग्जीक्यूटिव डिसफंक्शन 90-सेकंड रैंप | DopaBrain",
    "heroTitle": "एग्जीक्यूटिव डिसफंक्शन 90-सेकंड रैंप",
    "heroLead": "काम शुरू करने की 5 बाधाएं पहचानें और 90-सेकंड का आसान माइक्रो-स्टार्ट बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Mikro-Ramp 90 Detik Atasi Macet Tugas | DopaBrain",
    "heroTitle": "Mikro-Ramp 90 Detik Atasi Macet Tugas",
    "heroLead": "Kenali 5 penghambat mulai tugas dan bangun langkah mikro 90 detik tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Görev Başlatma 90 Saniye Mikro Rampası | DopaBrain",
    "heroTitle": "Görev Başlatma 90 Saniye Mikro Rampası",
    "heroLead": "5 başlama engelini analiz edin ve baskısız 90 saniyelik başlangıç rampası kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "too_many_steps",
    "en": "Unchunked Blob — Seeing 15 hidden sub-steps mashed into one overwhelming label",
    "ko": "쪼개지지 않은 덩어리 — 15개 세부 단계가 하나의 거대한 숙제처럼 보임",
    "zh": "未切分的大块任务 — 一想到“一团 15 个隐藏子步骤”就大脑宕机",
    "ja": "未分解の巨大な塊 — 隠れた15の細かな工程が一つの重い塊に見えている",
    "de": "Unzerteilter Aufgabenberg — 15 versteckte Teilschritte wirken wie ein riesiger Block",
    "fr": "Bloc compact non découpé — 15 sous-étapes floues compressées en une montagne",
    "es": "Bloque sin trocear — Ver 15 sub-pasos ocultos aplastados bajo un solo título abrumador",
    "pt": "Bloco sem fatiar — Enxergar 15 subetapas ocultas esmagadas num único rótulo pesado"
  },
  {
    "id": "emotional_dread",
    "en": "Emotional Wall — Associating the task with boredom, critique, or past frustration",
    "ko": "감정적 벽 — 지루함·평가·과거 실패 기억이 과제와 연결되어 회피 유발",
    "zh": "情绪畏难墙 — 把任务自动联想到无聊、被批评或过去挫败",
    "ja": "感情的な壁 — 退屈・評価・過去の失敗記憶が作業と結びついて手が止まる",
    "de": "Emotionale Wand — Aufgabe verknüpft sich mit Langeweile, Kritik oder Frust",
    "fr": "Mur émotionnel — Tâche associée à l’ennui, au jugement ou à une vieille frustration",
    "es": "Muro emocional — Asociar la tarea con aburrimiento, crítica o frustración previa",
    "pt": "Muro emocional — Associar a tarefa a tédio, crítica ou frustração antiga"
  },
  {
    "id": "zero_dopamine",
    "en": "Flat Interest / Novelty — Task feels painfully dry so your brain seeks any quick hit",
    "ko": "흥미·보상 부족 — 너무 건조해서 뇌가 계속 다른 자극을 찾음",
    "zh": "低兴趣枯燥感 — 事情干巴巴毫无反馈，大脑不断去抓别的刺激",
    "ja": "興味・報酬の欠乏 — 単調すぎて脳が別の手っ取り早い刺激を探し続ける",
    "de": "Fehlender Reiz / Dopamin — Aufgabe wirkt zäh trocken, das Gehirn sucht Ablenkung",
    "fr": "Déficit de stimulation — Tâche trop sèche, le cerveau cherche une récompense rapide",
    "es": "Estímulo plano — La tarea se siente árida y el cerebro busca cualquier chispa rápida",
    "pt": "Estímulo zerado — A tarefa parece seca demais e o cérebro busca qualquer distração rápida"
  },
  {
    "id": "setup_friction",
    "en": "Setup Friction — Missing file, messy desk, or login hurdle blocking immediate entry",
    "ko": "준비 마찰 — 파일 찾기·로그인·어지러운 환경 때문에 시작 전부터 지침",
    "zh": "启动环境摩擦 — 文件找不到、桌面太乱、还要登录验证把人劝退",
    "ja": "準備の摩擦 — ファイル探し・ログイン・散らかった机で開始前に力尽きる",
    "de": "Vorbereitungsreibung — Datei suchen, Login-Hürde oder unruhiger Schreibtisch bremsen",
    "fr": "Friction de mise en place — Fichier introuvable, mot de passe ou bureau en désordre",
    "es": "Fricción de preparación — Archivo perdido, mesa desordenada o clave pendiente bloqueando todo",
    "pt": "Atrito de preparo — Arquivo sumido, mesa bagunçada ou senha travando a entrada imediata"
  },
  {
    "id": "time_blindness",
    "en": "Time Uncertainty — Not knowing if it takes 10 minutes or 3 hours, so delaying indefinitely",
    "ko": "시간 감각 불확실 — 10분 걸릴지 3시간 걸릴지 몰라 선뜻 시작 못 함",
    "zh": "时长未知感 — 不清楚只要 10 分钟还是得耗 3 小时，干脆一拖再拖",
    "ja": "所要時間の不透明さ — 10分で終わるか3時間かかるか読めず先延ばしになる",
    "de": "Zeit-Unsicherheit — Unklar, ob es 10 Minuten oder 3 Stunden dauert",
    "fr": "Flou temporel — Ne pas savoir si cela prend 10 min ou 3h paralyse le démarrage",
    "es": "Incertidumbre de tiempo — No saber si lleva 10 minutos o 3 horas y postergar sin fin",
    "pt": "Cegueira temporal — Não saber se leva 10 minutos ou 3 horas e adiar indefinidamente"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Full Task Paralysis — Separate \"Opening\" From \"Doing\"",
      "D": "Executive paralysis is not a moral failure—it’s an activation-energy bottleneck. Making the goal literally just opening the file or standing up bypasses the threat response.",
      "S": "\"My only job for the next 90 seconds is setup—not finishing. Once it’s open, I have full permission to pause.\"",
      "L": [
        "Do ONLY the physical setup (open tab, put shoes on, place bowl on counter) and stop if you want.",
        "Add gentle body-doubling or upbeat instrumental sound to raise baseline stimulation.",
        "Set a playful 5-minute \"see how far I get\" timer—no pressure to finish."
      ]
    },
    "ko": {
      "T": "강한 착수 마비 — \"열기\"와 \"완성하기\"를 완전히 분리하세요",
      "D": "실행 마비는 의지 부족이 아니라 \"시작 에너지 병목\"입니다. 목표를 완성하기가 아니라 \"파일만 열기\"로 낮추면 뇌의 거부 반응이 풀립니다.",
      "S": "\"다음 90초 동안 내 목표는 완성이 아니라 준비만 해두기야. 열어두고 멈춰도 완전히 괜찮아.\"",
      "L": [
        "오직 물리적 준비(문서 열기, 신발 꺼내기, 재료 놓기) 1가지만 하고 멈춰도 괜찮다고 정하세요.",
        "가벼운 경쾌한 연주곡이나 작업 ASMR을 틀어 뇌의 각성을 부드럽게 올려주세요.",
        "완성 압박 없이 \"5분만 어디까지 가나 보자\" 타이머를 켜고 시작하세요."
      ]
    },
    "zh": {
      "T": "重度启动瘫痪 — 把“打开文件”和“做完事情”彻底拆开",
      "D": "执行瘫痪不是道德懒惰，而是典型的“启动能量瓶颈”。把当前目标缩小到“仅仅打开文档”或“站起来”，就能安全绕过大脑的威胁警报。",
      "S": "“未来 90 秒我只负责铺好桌面，不用负责做完。只要打开了，我完全有权停下来。”",
      "L": [
        "只完成纯粹物理准备（点开标签页、穿上鞋、把碗放水池）然后允许自己立刻停。",
        "加上轻量伴随刺激（轻快纯音乐、工作白噪音或语音陪伴）托起基础唤醒度。",
        "开一个好玩的 5 分钟“看看能推几步”计时器——绝不强求做完。"
      ]
    },
    "ja": {
      "T": "強い着手フリーズ — 「開くこと」と「終わらせること」を完全に切り離そう",
      "D": "実行機能の停止は怠慢ではなく「起動エネルギーのボトルネック」です。ゴールを完了ではなく「ファイルを開くだけ」に下げると脳の警戒反応がすっと解けます。",
      "S": "「次の90秒でやるのは準備だけ、完成させる必要はない。開けたら一度休んでもOK。」",
      "L": [
        "物理的な下準備（タブを開く、靴を出す、道具を置く）だけやって止まっても良いと決める。",
        "心地よいインスト曲や作業用BGMで脳の覚醒レベルをそっと底上げする。",
        "仕上げのプレッシャーを外し「5分でどこまで進むか実験」タイマーだけ押してみる。"
      ]
    },
    "de": {
      "T": "Starke Aufgabenblockade — „Öffnen“ strikt vom „Erledigen“ trennen",
      "D": "Exekutive Lähmung ist kein Charakterfehler, sondern ein Aktivierungs-Engpass. Wenn das einzige Ziel lautet „nur die Datei öffnen“, umgehst du den Stressalarm im Kopf.",
      "S": "„Meine einzige Aufgabe in den nächsten 90 Sekunden ist das Bereitlegen – nicht das Fertigmachen. Danach darf ich pausieren.“",
      "L": [
        "Mach NUR die physische Vorbereitung (Tab öffnen, Schuhe hinstellen) und stoppe bei Bedarf.",
        "Nutze dezentes Body-Doubling oder ruhige Instrumentalmusik für etwas Grundaktivierung.",
        "Stelle einen spielerischen 5-Minuten-„Mal schauen“-Timer ohne jeden Abschlussdruck."
      ]
    },
    "fr": {
      "T": "Forte paralysie d’amorçage — Séparez « Ouvrir » de « Terminer »",
      "D": "La paralysie exécutive n’est pas de la paresse, c’est un goulet d’énergie d’activation. Viser uniquement « ouvrir le fichier » contourne aussitôt l’alarme mentale.",
      "S": "« Mon seul job pendant 90 secondes est d’installer — pas de finir. Une fois ouvert, j’ai le droit de m’arrêter. »",
      "L": [
        "Ne faites QUE la préparation matérielle (ouvrir l’onglet, poser le cahier) puis autorisez-vous une pause.",
        "Ajoutez un fond sonore rythmé sans paroles ou une présence en parallèle douce.",
        "Lancez un minuteur joueur de 5 min « juste pour voir » sans exiger le bout."
      ]
    },
    "es": {
      "T": "Parálisis total de inicio — Separa «abrir» de «hacer»",
      "D": "La parálisis ejecutiva no es pereza moral; es un cuello de botella de energía de activación. Hacer que la meta sea solo abrir el archivo o ponerte de pie esquiva la respuesta de amenaza.",
      "S": "«Mi único trabajo durante 90 segundos es preparar, no terminar. En cuanto esté abierto, tengo permiso total para pausar.»",
      "L": [
        "Haz ÚNICAMENTE la preparación física (abrir pestaña, ponerte calzado, dejar el cuaderno en mesa) y detente si quieres.",
        "Añade acompañamiento silencioso o música instrumental animada para subir la activación base.",
        "Pon un temporizador ligero de 5 minutos «a ver hasta dónde llego», sin presión de terminar."
      ]
    },
    "pt": {
      "T": "Paralisia total na largada — Separe «abrir» de «fazer»",
      "D": "Paralisia executiva não é falha moral — é gargalo de energia de ativação. Tornar a meta literalmente só abrir o arquivo ou ficar de pé desarma a resposta de ameaça.",
      "S": "«Meu único trabalho nos próximos 90 segundos é preparar, não concluir. Depois que abrir, tenho permissão total para pausar.»",
      "L": [
        "Faça APENAS o preparo físico (abrir a aba, calçar o tênis, colocar a vasilha na pia) e pare se quiser.",
        "Adicione companhia silenciosa (body doubling) ou áudio instrumental animado para elevar a base.",
        "Ligue um timer leve de 5 minutos «só para ver até onde vai» — sem cobrança de terminar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Activation Friction — Chunk Into Three 5-Minute Stepping Stones",
      "D": "Once you see the first concrete 5-minute step, momentum will carry you smoothly through the rest.",
      "S": "\"Small visible steps beat big heroic intentions every time.\"",
      "L": [
        "Write 3 micro-steps that each take under 5 minutes.",
        "Start with the easiest 2-minute step to spark momentum.",
        "Pair the task with a pleasant drink or cozy workspace cue."
      ]
    },
    "ko": {
      "T": "중간 착수 마찰 — 5분짜리 징검다리 3개로 쪼개세요",
      "D": "눈에 보이는 5분짜리 첫 징검다리만 정하면 나머지는 관성으로 자연스럽게 이어집니다.",
      "S": "\"거창한 결심보다 눈에 보이는 5분짜리 첫걸음이 훨씬 강력하다.\"",
      "L": [
        "각각 5분 안에 끝나는 아주 작은 단계 3개를 적어두세요.",
        "가장 만만한 2분짜리 단계부터 시작해 추진력을 붙이세요.",
        "좋아하는 음료나 아늑한 조명과 과제를 연결해 보세요."
      ]
    },
    "zh": {
      "T": "中度启动摩擦 — 切分成三块 5 分钟落脚石",
      "D": "一旦眼前看得到头一个具体 5 分钟微步骤，起步后的惯性就会顺滑推着你往下走。",
      "S": "“看得见的小台阶，永远比宏伟的空口决心更有用。”",
      "L": [
        "写下 3 个各自 5 分钟内能走完的极小动作。",
        "专挑其中最轻松的 2 分钟热身动作先下手点燃势头。",
        "配一杯喜欢的饮品或暖光台灯作为轻松伴随线索。"
      ]
    },
    "ja": {
      "T": "中程度の着手摩擦 — 5分刻みの飛び石3つに分解しよう",
      "D": "最初の具体的な5分ステップが目に見えさえすれば、あとは勢いが自然につれてきてくれます。",
      "S": "「大きな決意より、目に見える小さな5分ステップの方がいつでも前に進む。」",
      "L": [
        "それぞれ5分以内で終わる極小ステップを3つメモに書く。",
        "いちばん気が楽な2分の手順から手をつけて弾みをつける。",
        "好きな飲み物や心地よい照明を「着手スイッチ」として組み合わせる。"
      ]
    },
    "de": {
      "T": "Mittlere Startreibung — In drei 5-Minuten-Trittsteine zerlegen",
      "D": "Sobald der erste konkrete 5-Minuten-Schritt sichtbar vor dir liegt, trägt dich der Schwung fast von allein weiter.",
      "S": "„Kleine sichtbare Schritte schlagen große heroische Vorsätze jedes Mal.“",
      "L": [
        "Schreibe 3 Mikro-Schritte auf, die jeweils unter 5 Minuten dauern.",
        "Beginne mit dem allerleichtesten 2-Minuten-Schritt, um Schwung aufzunehmen.",
        "Verknüpfe den Start mit einem angenehmen Getränk oder gemütlichem Licht."
      ]
    },
    "fr": {
      "T": "Friction modérée — Découpez en trois marches de 5 minutes",
      "D": "Dès que vous visualisez le premier pas concret de 5 min, l’élan prend le relais sans avoir à forcer.",
      "S": "« Des petits pas visibles l’emportent toujours sur les grandes résolutions abstraites. »",
      "L": [
        "Notez 3 micro-étapes qui prennent chacune moins de 5 minutes.",
        "Commencez par celle de 2 min la plus facile pour déclencher le mouvement.",
        "Associez l’effort à une boisson agréable ou une ambiance apaisante."
      ]
    },
    "es": {
      "T": "Fricción moderada — Divide en tres escalones de 5 minutos",
      "D": "En cuanto ves el primer paso concreto de 5 minutos, el impulso te llevará con suavidad por el resto.",
      "S": "«Pasos pequeños y visibles vencen siempre a las intenciones heroicas.»",
      "L": [
        "Anota 3 micro-pasos que tomen menos de 5 minutos cada uno.",
        "Empieza por el paso más fácil de 2 minutos para encender el movimiento.",
        "Acompaña la tarea con una bebida agradable o señal cómoda en tu escritorio."
      ]
    },
    "pt": {
      "T": "Atrito moderado — Fatie em três degraus de 5 minutos",
      "D": "Assim que você enxerga o primeiro passo concreto de 5 minutos, o embalo conduz o restante com suavidade.",
      "S": "«Passos pequenos e visíveis vencem intenções heroicas gigantes todas as vezes.»",
      "L": [
        "Escreva 3 micropassos em que cada um leve menos de 5 minutos.",
        "Comece pelo degrau mais fácil de 2 minutos para gerar tração.",
        "Combine a tarefa com uma bebida gostosa ou sinal acolhedor na mesa."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Low Friction — Launch Directly Into Your First Sprint",
      "D": "Activation energy is already in your favor. Dive straight in while inertia is light.",
      "S": "\"I’m starting smoothly now—progress over perfection.\"",
      "L": [
        "Start a 20-minute focus block right away.",
        "Check off your first micro-milestone visibly for a clean reward cue.",
        "Keep the workspace clear for tomorrow’s easy start."
      ]
    },
    "ko": {
      "T": "착수 장벽 낮음 — 지금 바로 첫 스프린트에 진입하세요",
      "D": "시작 에너지가 이미 충분합니다. 망설임 없이 바로 첫 블록에 들어가세요.",
      "S": "\"지금 가볍게 시작한다—완벽보다 꾸준한 진전이 우선이야.\"",
      "L": [
        "지금 바로 20분 집중 블록을 시작하세요.",
        "첫 작은 단계를 완료할 때마다 눈에 보이게 체크해 보상감을 챙기세요.",
        "내일도 쉽게 시작할 수 있게 마무리 후 책상을 1분만 정돈해 두세요."
      ]
    },
    "zh": {
      "T": "低启动阻力 — 直接迈入首个工作冲刺块",
      "D": "此刻启动能量已经站在你这边。趁着惯性还轻盈，干脆利落投入第一块专注时段。",
      "S": "“我现在稳步起跑——持续推进比十全十美更重要。”",
      "L": [
        "立刻启动一个 20 分钟专注块。",
        "每完成一个小节点就在眼前打勾，换取即时正向反馈。",
        "收尾后花 1 分钟整理桌面，让明天一样轻松起跑。"
      ]
    },
    "ja": {
      "T": "着手ハードル低い状態 — このまま最初のスプリントへ入ろう",
      "D": "起動エネルギーはすでに味方についています。腰が軽いうちに最初の集中ブロックへ飛び込みましょう。",
      "S": "「今スムーズに動き出す—完璧より着実な前進を大事にしよう。」",
      "L": [
        "このまま20分集中ブロックをすぐスタートする。",
        "最初の小さな節目を終えたら目に見える形でチェックを入れて報酬感を得る。",
        "終了後は明日も楽に始められるよう1分だけ机を整えて終える。"
      ]
    },
    "de": {
      "T": "Geringe Startreibung — Direkt in deinen ersten Sprint einsteigen",
      "D": "Die Aktivierungsenergie spielt dir bereits in die Karten. Starte jetzt direkt, solange die Schwelle niedrig ist.",
      "S": "„Ich starte jetzt geschmeidig – Fortschritt zählt mehr als Perfektion.“",
      "L": [
        "Starte sofort einen 20-Minuten-Fokusblock.",
        "Hake deinen ersten Mikro-Meilenstein sichtbar ab für ein klares Erfolgssignal.",
        "Räume danach kurz 1 Minute auf für einen ebenso leichten Start morgen."
      ]
    },
    "fr": {
      "T": "Faible friction — Entrez directement dans votre premier sprint",
      "D": "L’énergie d’activation est déjà favorable. Lancez-vous tout de suite tant que le seuil est bas.",
      "S": "« Je démarre avec fluidité maintenant — avancer compte plus que la perfection. »",
      "L": [
        "Lancez immédiatement un bloc focus de 20 minutes.",
        "Cochez visiblement votre premier micro-jalon pour activer la récompense.",
        "Rangez l’espace 1 min après coup pour garder demain tout aussi fluide."
      ]
    },
    "es": {
      "T": "Baja fricción — Despega directo hacia tu primer sprint",
      "D": "La energía de activación ya juega a tu favor. Entra ahora mientras la inercia es mínima.",
      "S": "«Arranco con fluidez ahora mismo — progreso antes que perfección.»",
      "L": [
        "Inicia de inmediato un bloque de enfoque de 20 minutos.",
        "Marca de forma visible tu primer micro-hito para darte una señal clara de avance.",
        "Deja el espacio despejado para facilitar también el arranque de mañana."
      ]
    },
    "pt": {
      "T": "Baixo atrito — Decole direto no seu primeiro sprint",
      "D": "A energia de ativação já está a seu favor. Mergulhe agora enquanto a inércia está leve.",
      "S": "«Estou começando com leveza agora — progresso acima de perfeição.»",
      "L": [
        "Comece um bloco de 20 minutos de foco imediatamente.",
        "Marque o primeiro micromarco visivelmente para registrar recompensa limpa.",
        "Deixe a mesa livre para facilitar a largada de amanhã também."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_exec_ramp_v1";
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
      window.gtag('event', "exec_ramp_complete", {
        tool_slug: "executive-dysfunction-micro-ramp",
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
      var shareUrl = "https://dopabrain.com/portal/tools/executive-dysfunction-micro-ramp.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "executive-dysfunction-micro-ramp",
        filename: "dopabrain-executive-dysfunction-micro-ramp-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#3b82f6",
        accent2: "#14b8a6"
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
