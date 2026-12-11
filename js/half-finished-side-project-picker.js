/* Half-Finished Side Project Picker & 1-Active-Goal Rule
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Half-Finished Side Project Picker & 1-Active-Goal Rule | DopaBrain",
    "metaDesc": "Sitting on 7 half-built repos, drafts, or hobbies—jumping to shiny idea #8 whenever #1 hits the boring middle? Park 6 guilt-free and pick 1 project to ship in 14 days locally.",
    "kicker": "MAKER FOCUS • HALF-FINISHED SIDE PROJECT PICKER & 1-SHIP RULE",
    "heroTitle": "Half-Finished Side Project Picker & 1-Active-Goal Rule",
    "heroLead": "Sitting on 7 half-built repos, drafts, or hobbies—jumping to shiny idea #8 whenever #1 hits the boring middle? Park 6 guilt-free and pick 1 project to ship in 14 days locally.",
    "chip1": "5 Shiny-Object Leaks",
    "chip2": "14-Day Ship Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR PROJECT-HOPPING HABITS (1 = SHIPPING, 5 = SCATTERED)",
    "step1Title": "Why do promising side projects stall at 60% completion?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE project I am locking in to finish a tiny v1 of first (100% local):",
    "ctaBtn": "Lock In My 1-Project Ship Plan",
    "resultBadge": "STEP 2 • YOUR 14-DAY SHIP-ONE PROTOCOL",
    "noteTitle": "My Active #1 Ship Lock",
    "meterLabel": "Finishing Momentum",
    "scriptTitle": "Your Shiny-Idea Parking Rule",
    "stepsTitle": "3 Maker Rules That Turn Half-Built Drafts Into Shipped Work",
    "stickyTitle": "Ready to put 25 focused minutes into your #1 project right now?",
    "stickySub": "Open the free 25-Min Focus Timer",
    "stickyBtn": "Start 25-Min Sprint →",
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
    "title": "쌓인 미완성 사이드 프로젝트 정리 & \"단 1개 먼저 출시\" 선택기 | DopaBrain",
    "metaDesc": "미완성 저장소·초안·취미가 7개나 쌓여 있는데 지루한 중반부만 되면 8번째 새 아이디어로 갈아타시나요? 6개를 죄책감 없이 보류하고 14일 안에 끝낼 단 1개를 고르세요.",
    "kicker": "메이커 집중 · 미완성 사이드 프로젝트 정리 & 단 1개 완주 선택기",
    "heroTitle": "쌓인 미완성 사이드 프로젝트 정리 & \"단 1개 먼저 출시\" 선택기",
    "heroLead": "미완성 저장소·초안·취미가 7개나 쌓여 있는데 지루한 중반부만 되면 8번째 새 아이디어로 갈아타시나요? 6개를 죄책감 없이 보류하고 14일 안에 끝낼 단 1개를 고르세요.",
    "chip1": "5가지 새아이디어 함정",
    "chip2": "14일 1개 완주",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 프로젝트 갈아타기 패턴 점검 (1 = 완주 중심, 5 = 분산 심각)",
    "step1Title": "야심 차게 시작한 사이드 프로젝트가 60%에서 멈추는 가장 큰 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다른 6개를 잠시 보류하고 가장 먼저 v1을 끝낼 단 1개의 프로젝트 (100% 로컬):",
    "ctaBtn": "내 1개 완주 플랜 확정하기",
    "resultBadge": "2단계 • 14일 단 1개 완주 프로토콜",
    "noteTitle": "최우선 완주 프로젝트",
    "meterLabel": "완주 추진 지수",
    "scriptTitle": "새 아이디어가 떠올랐을 때의 보류 규칙",
    "stepsTitle": "미완성 초안을 실제 결과물로 바꾸는 3가지 규칙",
    "stickyTitle": "지금 바로 최우선 프로젝트 1개에 25분 집중 타이머를 돌려볼까요?",
    "stickySub": "무료 25분 포모도로 타이머 열기",
    "stickyBtn": "25분 집중 시작 →",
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
    "title": "堆积半成品副业项目筛选与“先只上线1个”锁定器 | DopaBrain",
    "heroTitle": "堆积半成品副业项目筛选与“先只上线1个”锁定器",
    "heroLead": "电脑存了七八个做了一半的热血点子，每次到了繁琐收尾期就手痒去开第8个？本地自查5大新点子诱惑，把6个安心入库，死磕14天发布第1个v1。",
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
    "metaDesc": "硬盘里躺着7个写了60%的仓库、文章或爱好草稿，一遇到枯燥中段就又开第8个新坑？本地果断搁置6个、只锁死1个14天发出极简v1。",
    "kicker": "创客聚焦 • 半成品收敛与单项目14天发布规则",
    "chip1": "5大开新坑诱因",
    "chip2": "14天锁1个上线",
    "step1Badge": "第 1 步 • 评估频繁换新坑的习惯（1 = 稳步交付，5 = 遍地半成品）",
    "step1Title": "为什么充满灵气的业余项目总停在60%进度条？",
    "step1Sub": "全部评估和项目选择100%留在本地，放心整理你珍藏的灵感。",
    "inputLabel": "选填：我决定暂时收起其他6个、先在14天做出极简v1的那唯一项目（100%本地）：",
    "ctaBtn": "锁定我的“单项目14天交付”计划",
    "resultBadge": "第 2 步 • 你的14天先上线1个极简方案",
    "noteTitle": "本轮唯一锁定发布的项目 #1",
    "meterLabel": "交付收尾推动力",
    "scriptTitle": "防手痒开新坑的“灵感保险库”规则",
    "stepsTitle": "把半成品文件夹变成真正对外发布作品的3条铁律",
    "stickyTitle": "现在就给选定的第1号项目投入一个25分钟专注冲刺吗？",
    "stickySub": "打开免费25分钟番茄专注计时器",
    "stickyBtn": "25分钟冲刺 →"
  },
  "ja": {
    "title": "積み上がった作りかけプロジェクト整理＆「まず1つ出す」選択ツール | DopaBrain",
    "heroTitle": "作りかけ副業プロジェクト整理＆1つだけ出荷プラン",
    "heroLead": "60%で止まったフォルダが増えていませんか？5つの「目移りループ」をローカルで点検し、6つを安心して保管箱へ入れて14日以内にv1を出荷する1本をロックします。",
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
    "metaDesc": "未完成のリポジトリや下書きが7個もあり、退屈な中盤になるとすぐ8個目の新アイデアに飛びついていませんか？6つを罪悪感なく一時保管し14日でv1を出す1つを選びます。",
    "kicker": "個人開発・創作集中 • 1つだけ完走ルール",
    "chip1": "5つの目移り罠",
    "chip2": "14日で1本出荷",
    "step1Badge": "STEP 1 • プロジェクト乗り換え癖を評価（1 = 完走、5 = 散乱）",
    "step1Title": "有望だった個人プロジェクトが60%で止まってしまう原因は何ですか？",
    "step1Sub": "入力内容や選択したプロジェクト名はブラウザ内のみに保存され、外部送信されません。",
    "inputLabel": "任意：他の6つを保留して、まず最小のv1を出し切る唯一のプロジェクト1件（100% ローカル）：",
    "ctaBtn": "1本完走・出荷プランをロックする",
    "resultBadge": "STEP 2 • 14日以内に1つ出し切るプロトコル",
    "noteTitle": "最優先で仕上げるプロジェクト #1",
    "meterLabel": "やり切り・出荷推進力",
    "scriptTitle": "新しい閃きが出た時の「アイデア保管庫」ルール",
    "stepsTitle": "未完成の山を「世に出た作品」に変える3つの制作ルール",
    "stickyTitle": "決めた1本目のプロジェクトへ今すぐ25分タイマーを回しますか？",
    "stickySub": "無料の25分ポモドーロタイマーを開く",
    "stickyBtn": "25分スプリント →"
  },
  "es": {
    "title": "Selector de Proyectos Personales a Medias y Regla de 1 Meta Activa | DopaBrain",
    "metaDesc": "¿Acumulas 7 proyectos o borradores a medio hacer y saltas al nº 8 cuando el nº 1 se vuelve tedioso? Aparca 6 sin culpa y elige 1 versión v1 para lanzar en 14 días.",
    "kicker": "ENFOQUE CREADOR • SELECTOR DE PROYECTOS Y REGLA DE LANZAR 1",
    "heroTitle": "Selector de Proyectos a Medias y Regla de Un Solo Proyecto",
    "heroLead": "¿Tienes 7 proyectos a mitad de camino y saltas a una idea nueva en cuanto llega el trabajo pesado? Aparca 6 sin culpa y elige 1 para publicar su v1 en 14 días.",
    "chip1": "5 Fugas de dispersión",
    "chip2": "Meta de cierre 14 días",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • REVISA TUS SALTOS DE PROYECTO (1 = TERMINO, 5 = DISPERSO)",
    "step1Title": "¿Por qué tus proyectos prometedores se atascan al llegar al 60%?",
    "step1Sub": "Tus datos quedan 100% en tu navegador local.",
    "inputLabel": "Opcional: El ÚNICO proyecto que bloqueo para terminar una pequeña v1 primero:",
    "ctaBtn": "Fijar mi plan de lanzamiento de 1 proyecto",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE LANZAMIENTO EN 14 DÍAS",
    "noteTitle": "Mi proyecto nº 1 bloqueado para terminar",
    "meterLabel": "Impulso de cierre",
    "scriptTitle": "Tu regla del baúl de ideas brillantes",
    "stepsTitle": "3 reglas de creador que convierten borradores en lanzamientos",
    "stickyTitle": "¿Listo para dedicar 25 minutos enfocados a tu proyecto nº 1 ahora?",
    "stickySub": "Abre gratis el Temporizador de Enfoque 25 min",
    "stickyBtn": "Iniciar sprint →",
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
    "title": "Seletor de Projetos Paralelos Inacabados e Regra de 1 Foco | DopaBrain",
    "metaDesc": "Sentado em 7 projetos pela metade e pulando para a ideia nº 8 sempre que o nº 1 fica chato? Estacione 6 sem culpa e lance 1 versão enxuta em 14 dias.",
    "kicker": "FOCO CRIADOR • SELETOR DE PROJETOS E REGRA DE LANÇAR 1",
    "heroTitle": "Seletor de Projetos Inacabados e Regra de Um Projeto Ativo",
    "heroLead": "Com 7 rascunhos pela metade e pulando para a novidade nº 8 quando bate o meio tedioso? Pause 6 sem culpa e escolha 1 para publicar em 14 dias.",
    "chip1": "5 Desvios de brilho",
    "chip2": "Trava de entrega 14d",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AUDITE SEUS PULOS ENTRE PROJETOS (1 = ENTREGO, 5 = DISPERSO)",
    "step1Title": "Por que projetos promissores costumam travar nos 60%?",
    "step1Sub": "Tudo permanece 100% no seu navegador local.",
    "inputLabel": "Opcional: O ÚNICO projeto que travo agora para entregar uma v1 pequena primeiro:",
    "ctaBtn": "Travar meu plano de entrega de 1 projeto",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ENTREGA EM 14 DIAS",
    "noteTitle": "Meu projeto nº 1 travado para finalizar",
    "meterLabel": "Ritmo de finalização",
    "scriptTitle": "Sua regra do cofre de ideias novas",
    "stepsTitle": "3 regras práticas que transformam rascunhos em entregas reais",
    "stickyTitle": "Pronto para investir 25 minutos focados no seu projeto nº 1 agora?",
    "stickySub": "Abra o Timer gratuito de 25 Minutos",
    "stickyBtn": "Iniciar sprint →",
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
    "title": "Halbfertige Nebenprojekte sortieren & 1-Ziel-Regel | DopaBrain",
    "heroTitle": "Halbfertige Projekte-Auswahl & 14-Tage-Finish-Plan",
    "heroLead": "Warum versanden gute Nebenprojekte immer bei 60 %? Prüfe 5 typische Shiny-Object-Fallen lokal, parke den Rest ruhig und bringe genau 1 schlankes v1 in 14 Tagen ins Ziel.",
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
    "metaDesc": "7 halbfertige Repos oder Entwürfe auf der Platte — und sobald es zäh wird, lockt Idee #8? Parke 6 ohne Schuldgefühl und bringe 1 kleines v1 in 14 Tagen raus.",
    "kicker": "MAKER-FOKUS • 1-PROJEKT-SHIP-REGEL",
    "chip1": "5 Ideen-Fallen",
    "chip2": "14-Tage-Finish",
    "step1Badge": "SCHRITT 1 • PROJEKT-HOPPING PRÜFEN (1 = LIEFERT, 5 = VERZETTELT)",
    "step1Title": "Warum bleiben vielversprechende Nebenprojekte bei 60 % hängen?",
    "step1Sub": "Alle Projektnotizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Das EINE Projekt, von dem ich zuerst ein kleines v1 veröffentliche (100 % lokal):",
    "ctaBtn": "Meinen 1-Projekt-Finish-Plan fixieren",
    "resultBadge": "SCHRITT 2 • DEIN 14-TAGE-SHIP-ONE-PROTOKOLL",
    "noteTitle": "Mein aktives Fokusprojekt #1",
    "meterLabel": "Fertigstellungs-Momentum",
    "scriptTitle": "Deine Park-Regel für glänzende neue Ideen",
    "stepsTitle": "3 Maker-Regeln, die halbfertige Ordner in echte Releases verwandeln",
    "stickyTitle": "Direkt die ersten 25 Minuten Fokus in Projekt #1 investieren?",
    "stickySub": "Kostenlosen 25-Min-Fokus-Timer öffnen",
    "stickyBtn": "25m Sprint →"
  },
  "fr": {
    "title": "Trier ses Projets Inachevés & Règle d’1 Seul Lancement | DopaBrain",
    "heroTitle": "Sélecteur de Projets Inachevés & Plan Sortie 14 Jours",
    "heroLead": "Vos side-projects calent tous à 60 % ? Auditez 5 pièges de dispersion en local, garez 6 envies au calme et verrouillez un seul v1 minimal à livrer en 14 jours.",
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
    "metaDesc": "7 dépôts ou brouillons à moitié finis, et l’envie de lancer l’idée #8 dès que le milieu devient fastidieux ? Mettez-en 6 en pause sans culpabilité pour sortir 1 v1 en 14 jours.",
    "kicker": "FOCUS CRÉATEUR • RÈGLE DU PROJET UNIQUE",
    "chip1": "5 pièges de dispersion",
    "chip2": "1 sortie en 14 j",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE PAPILLONNAGE (1 = FINISSEUR, 5 = DISPERSÉ)",
    "step1Title": "Pourquoi vos projets prometteurs s’arrêtent-ils à 60 % du chemin ?",
    "step1Sub": "Vos choix restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : L’UNIQUE projet dont je verrouille la sortie d’une petite v1 (100 % local) :",
    "ctaBtn": "Verrouiller mon projet n°1",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE SORTIE EN 14 JOURS",
    "noteTitle": "Mon objectif de livraison n°1",
    "meterLabel": "Élan d’achèvement",
    "scriptTitle": "Règle de mise en coffre des nouvelles idées brillantes",
    "stepsTitle": "3 règles de créateur pour transformer vos brouillons en projets publiés",
    "stickyTitle": "Consacrer 25 min dès maintenant à faire avancer votre projet n°1 ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Sprint 25m →"
  },
  "ru": {
    "title": "Выбор одного незавершённого проекта (14 дней) | DopaBrain",
    "heroTitle": "Выбор одного незавершённого проекта (14 дней)",
    "heroLead": "Остановите скачки между идеями: отложите лишнее и доведите до релиза 1 проект v1.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "अधूरे साइड-प्रोजेक्ट पिकर और 1-लक्ष्य नियम | DopaBrain",
    "heroTitle": "अधूरे साइड-प्रोजेक्ट पिकर और 1-लक्ष्य नियम",
    "heroLead": "नए आइडिया पर कूदना रोकें और 14 दिनों में 1 छोटा v1 पूरा करने का प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemilih Proyek Setengah Jadi & Aturan 1 Selesai | DopaBrain",
    "heroTitle": "Pemilih Proyek Setengah Jadi & Aturan 1 Selesai",
    "heroLead": "Hentikan loncat ide baru: parkir draf lain dan selesaikan 1 v1 kecil dalam 14 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yarım Kalan Proje Seçici ve 1 Hedef Kuralı | DopaBrain",
    "heroTitle": "Yarım Kalan Proje Seçici ve 1 Hedef Kuralı",
    "heroLead": "Yeni fikir zıplamasını durdurun, diğerlerini park edip 14 günde 1 küçük v1 tamamlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "boring_middle_escape",
    "en": "Boring-Middle Escape — Starting a fresh repo/notebook the exact week polish & debugging begins",
    "ko": "지루한 중반부 이탈 — 초기 설렘이 끝나고 마무리·디버깅이 시작되면 새 프로젝트를 엶",
    "zh": "逃避枯燥中段——刚结束新鲜搭建、轮到调Bug与打磨收尾那周就去开新仓库",
    "ja": "退屈な中盤からの逃避——初期の興奮が終わりバグ取りや仕上げの週に別案を始める",
    "de": "Flucht vor der zähen Mitte: neues Repo starten, sobald Feinschliff und Debugging anstehen",
    "fr": "Fuir le milieu fastidieux : ouvrir un nouveau projet dès que commencent finition et débogage",
    "es": "Huida de la mitad aburrida — Abrir otra carpeta justo la semana en que toca pulir fallos",
    "pt": "Fuga do meio entediante — Abrir outra ideia bem na semana de polimento e ajustes"
  },
  {
    "id": "no_wip_limit",
    "en": "Zero WIP Limit — Trying to advance 5 big side goals in the same week and finishing zero",
    "ko": "동시 진행 무제한 — 한 주에 5개 목표를 동시에 밀다가 아무것도 못 끝냄",
    "zh": "零在制上限——同一周里妄想同时推进5个心头好，结果年底0个完成",
    "ja": "同時進行の上限ゼロ——同じ週に5つの個人目標を同時に進めようとして全滅する",
    "de": "Kein WIP-Limit: 5 große Nebenziele gleichzeitig anschieben und null beenden",
    "fr": "Aucune limite d’en-cours : vouloir avancer 5 projets la même semaine et n’en finir aucun",
    "es": "Cero límite de trabajo paralelo — Empujar 5 metas grandes a la vez y no acabar ninguna",
    "pt": "Zero limite paralelo — Tentar avançar 5 metas grandes juntas sem concluir nenhuma"
  },
  {
    "id": "scope_ballooning",
    "en": "V1 Feature Bloat — Turning a 2-weekend idea into a 6-month perfectionist monster",
    "ko": "v1 범위 비대화 — 2주짜리 아이디어를 6개월짜리 거대 계획으로 키워 압도됨",
    "zh": "v1功能无限膨胀——把原本两周末能搞定的小点子加戏加成了半年巨兽",
    "ja": "v1の肥大化——週末2回で作れるはずの案を半年規模の巨大計画へ膨らませて挫折する",
    "de": "v1-Aufblähung: aus einer 2-Wochenend-Idee ein 6-Monats-Perfektionsmonster bauen",
    "fr": "Dérive de v1 : transformer une idée de 2 week-ends en chantier perfectionniste de 6 mois",
    "es": "Inflado de alcance v1 — Convertir algo de 2 fines de semana en un monstruo de 6 meses",
    "pt": "Inchaço da v1 — Transformar algo de 2 fins de semana num monstro perfeccionista"
  },
  {
    "id": "fear_of_publishing",
    "en": "Shipping Fear — Polishing privately forever so nobody can judge the finished work",
    "ko": "공개 두려움 — 평가받을까 봐 완벽한 다듬기만 반복하며 출시를 미룸",
    "zh": "发布露怯恐惧——以“还不够好”为借口只在本地永远擦拭打磨，怕被真实用户评价",
    "ja": "公開への恐れ——批判を恐れて「まだ完璧じゃない」とローカルで永遠に磨き続ける",
    "de": "Veröffentlichungsangst: ewig lokal polieren, damit niemand das fertige Werk bewerten kann",
    "fr": "Peur de publier : peaufiner à l’infini en privé pour éviter le jugement réel",
    "es": "Miedo a publicar — Pulir en privado para siempre evitando cualquier crítica externa",
    "pt": "Medo de publicar — Polir no privado para sempre para evitar qualquer julgamento"
  },
  {
    "id": "unparked_ideas",
    "en": "Fear of Losing New Ideas — Jumping immediately because you lack a trusted \"Later Vault\"",
    "ko": "아이디어 유실 불안 — \"나중에 볼 보관함\"이 없어서 떠오르자마자 손대 버림",
    "zh": "怕灵感跑掉——手里没有可信赖的“以后再做灵感库”，生出新点子就立刻动手怕忘了",
    "ja": "アイデア消滅不安——信頼できる「あとでやる保管庫」がなく思いつき次第手を出してしまう",
    "de": "Verlustangst bei neuen Ideen: sofort loslegen statt im verlässlichen „Später-Tresor“ parken",
    "fr": "Peur de perdre une idée : démarrer tout de suite faute d’un coffre « À faire plus tard »",
    "es": "Temor a perder nuevas chispas — Saltar de inmediato por falta de un \"Baúl para Después\"",
    "pt": "Medo de perder ideias novas — Pular já porque falta um \"Cofre para Depois\" confiável"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Severe WIP Scatter — Archive Everything Except 1 Tiny 14-Day V1",
      "D": "Finishing one imperfect 80% project builds ten times the confidence and real-world feedback of ten 60% folders sitting on your hard drive.",
      "S": "\"Every new idea goes straight into my Later Vault for 14 days—not killed, just patiently queued behind my active #1 ship.\"",
      "L": [
        "Move all other side-project folders into a single \"_PAUSED_FOR_14_DAYS\" archive folder today.",
        "Cut your #1 project’s v1 scope in half so it can ship within 14 days.",
        "Put one visible \"Definition of Done\" sticky note on your desk and work 25 minutes daily until shipped."
      ]
    },
    "ko": {
      "T": "동시 진행 과부하 — 14일 안에 끝낼 초소형 v1 단 1개만 남기고 나머지를 보류하세요",
      "D": "하드디스크에 잠든 60%짜리 10개보다 80% 완성도로 세상에 내놓은 단 1개가 훨씬 큰 자신감과 피드백을 줍니다.",
      "S": "\"새로 떠오른 아이디어는 버리는 게 아니라 14일 동안 보류 노트에 고이 저장해 두고, 지금 #1 v1 완주에만 집중한다.\"",
      "L": [
        "지금 당장 다른 프로젝트 폴더들을 \"_14일_보류함\"으로 옮겨 시야를 비우세요.",
        "#1 프로젝트의 v1 기능을 절반으로 줄여 14일 안에 공개 가능한 크기로 자르세요.",
        "\"출시 완료 기준 3줄\"을 적어 두고 완주할 때까지 매일 25분씩만 투자하세요."
      ]
    },
    "zh": {
      "T": "重度多头分散——立刻归档其余全部，14天只交一个超小v1",
      "D": "哪怕把一个80分不完美的极简成品真正发出去，带来的自信与真实反馈也是硬盘里十个60分半成品的十倍。",
      "S": "“任何冒出来的新灵感全都先锁进我的‘14天灵感保险库’——不是毙掉它们，而是排队等我把眼前这1个发布完。”",
      "L": [
        "今天就把除第1号外的所有草稿目录全部拖进一个“_暂存14天_待发布后再看”文件夹",
        "把第1号项目v1的需求砍掉一半，狠心删到14天内稳稳能发出去的体量",
        "桌面贴一张明晃晃的“Done上线标准”纸条，每天只投入25分钟稳步推进直到对外发版"
      ]
    },
    "ja": {
      "T": "重度の分散状態——残り全部を棚上げし14日で超小型v1を1つ出す",
      "D": "不完全でも80点で世に出した1つの成果物は、HDDに眠る60%止まりの10フォルダ分の自信と現実フィードバックをもたらします。",
      "S": "「新しい閃きは潰すのではなく、今の1本を出し終えるまで14日間『アイデア保管庫』に並ばせる。」",
      "L": [
        "今日、最優先1件以外のフォルダをすべて「_14日間休止アーカイブ」へ一括退避する",
        "1本目のv1要件を半分に削り、14日以内に絶対終わるサイズへ縮める",
        "机に「完了条件（DoD）」の付箋を1枚貼り、出荷するまで毎日25分だけ進める"
      ]
    },
    "de": {
      "T": "Starke WIP-Verzettelung — Alles archivieren bis auf 1 schlankes 14-Tage-v1",
      "D": "Ein einziges unperfektes 80-%-Release bringt zehnmal mehr Selbstvertrauen und echtes Feedback als zehn halbfertige 60-%-Ordner auf der Festplatte.",
      "S": "„Jede neue Idee wandert für 14 Tage in meinen Später-Tresor — nicht gestorben, nur geparkt hinter Projekt #1.“",
      "L": [
        "Alle anderen Nebenprojekt-Ordner heute in einen einzigen „_PAUSIERT_14_TAGE“-Ordner schieben",
        "Den v1-Umfang von Projekt #1 halbieren, damit es sicher in 14 Tagen live geht",
        "Eine sichtbare „Definition of Done“-Notiz an den Monitor kleben & täglich 25 Min. bauen"
      ]
    },
    "fr": {
      "T": "Forte dispersion — Archivez tout sauf 1 minuscule v1 à livrer en 14 jours",
      "D": "Sortir un seul projet imparfait à 80 % apporte dix fois plus de confiance et de vrais retours que dix dossiers à 60 % oubliés sur un disque dur.",
      "S": "« Chaque nouvelle idée va droit dans mon Coffre 14 jours : pas tuée, simplement mise en file derrière mon projet #1. »",
      "L": [
        "Déplacer dès aujourd’hui tous les autres brouillons dans un dossier « _EN_PAUSE_14J »",
        "Diviser par deux le périmètre de la v1 du projet #1 pour qu’il sorte en 14 jours",
        "Coller une « Définition du Fini » visible sur le bureau et avancer 25 min par jour jusqu’au lancement"
      ]
    },
    "es": {
      "T": "Dispersión severa — Archiva todo salvo 1 v1 mínima de 14 días",
      "D": "Terminar un proyecto imperfecto al 80% aporta diez veces más aprendizaje y confianza que diez carpetas al 60% en el disco.",
      "S": "\"Cada nueva idea entra directa a mi Baúl por 14 días — no muere, solo hace fila detrás de mi entrega nº 1.\"",
      "L": [
        "Mueve hoy el resto de carpetas a una carpeta única \"_EN_PAUSA_14_DIAS\".",
        "Recorta a la mitad el alcance de la v1 de tu proyecto nº 1 para lanzarlo en 14 días.",
        "Pon una nota visible de \"Definición de Terminado\" y trabaja 25 minutos al día hasta cerrarlo."
      ]
    },
    "pt": {
      "T": "Dispersão alta — Arquive tudo menos 1 v1 enxuta de 14 dias",
      "D": "Concluir um projeto imperfeito em 80% gera dez vezes mais confiança e retorno real do que dez pastas paradas em 60% no computador.",
      "S": "\"Cada ideia nova vai direto para meu Cofre por 14 dias — não morreu, só entrou na fila atrás do meu projeto nº 1.\"",
      "L": [
        "Mova todas as outras pastas hoje para \"_PAUSADO_POR_14_DIAS\".",
        "Corte pela metade o escopo v1 do projeto nº 1 para caber dentro de 14 dias.",
        "Deixe um post-it visível com \"Critério de Pronto\" e trabalhe 25 min por dia até publicar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Shiny-Object Pull — Enforce a Strict 1-Active-Project Rule & Idea Vault",
      "D": "Capturing new sparks in a vault without switching contexts lets you finish fast.",
      "S": "\"Finish one small thing before opening the next.\"",
      "L": [
        "Keep 1 plain text \"Later Ideas\" file.",
        "Define a 1-hour weekend shipping milestone.",
        "Share a tiny work-in-progress screenshot to build momentum."
      ]
    },
    "ko": {
      "T": "새 아이디어 유혹 있음 — 동시 진행 1개 제한과 아이디어 보관함을 쓰세요",
      "D": "새 영감을 보관함에만 적고 작업을 바꾸지 않으면 완주 속도가 두 배로 빨라집니다.",
      "S": "\"작은 것 하나를 끝낸 뒤에 다음 문을 연다.\"",
      "L": [
        "\"나중에 할 아이디어\" 메모 파일 1개만 두세요.",
        "주말 1시간 단위 작은 완료 마일스톤을 정하세요.",
        "진행 화면을 작게 기록하며 마무리 동력을 만드세요."
      ]
    },
    "zh": {
      "T": "轻度新点子摇摆——严守“1个在制上限” + 灵感备忘库",
      "D": "只要把随时蹦出来的闪光点顺手关进备忘录而不切窗口，你很快就能连续完工上线。",
      "S": "“把手头小成品收尾推出去，再去开下一个。”",
      "L": [
        "只保留1份极简纯文本“以后灵感库”收容所有新念头",
        "给自己定一个本周末只要1小时就能跨过的微型上线里程碑",
        "往社交圈或朋友群发一张半成品进度截图，借公开承诺推动完赛"
      ]
    },
    "ja": {
      "T": "軽度の目移り傾向——「同時1本ルール」とアイデアメモ箱を徹底",
      "D": "作業を切り替える代わりにメモ箱へ逃がす習慣がつけば、すぐに完成させて世に出せます。",
      "S": "「小さな1つを出し切ってから、次を開ける。」",
      "L": [
        "「あとで作るメモ」用のシンプルなテキストを1つだけ持つ",
        "今週末1時間で終わる小さな出荷マイルストーンを決める",
        "進捗スクショを1枚どこかに共有して勢いをつける"
      ]
    },
    "de": {
      "T": "Leichter Ideen-Sog — Strikte 1-Projekt-Regel & Ideen-Parkplatz nutzen",
      "D": "Neue Funken zu notieren statt sofort das Projekt zu wechseln katapultiert dich schnell über die Ziellinie.",
      "S": "„Eine kleine Sache fertig ausliefern, bevor die nächste beginnt.“",
      "L": [
        "Eine schlichte Textdatei „Später-Ideen“ als Auffangbecken führen",
        "Einen 1-Stunden-Wochenend-Meilenstein zum Zeigen definieren",
        "Einen kleinen Work-in-Progress-Screenshot teilen für Momentum"
      ]
    },
    "fr": {
      "T": "Légère tentation de nouveauté — Tenez la règle d’1 seul projet actif",
      "D": "Capturer les nouvelles étincelles dans un carnet sans changer de projet vous mènera vite au lancement.",
      "S": "« Terminer un petit projet concret avant d’en ouvrir un autre. »",
      "L": [
        "Garder un seul fichier texte « Idées plus tard » pour tout décharger",
        "Fixer un mini-jalon livrable en 1h ce week-end",
        "Partager une courte capture d’avancement pour créer de l’élan"
      ]
    },
    "es": {
      "T": "Atracción leve por novedades — Regla estricta de 1 proyecto activo y baúl de ideas",
      "D": "Anotar chispas nuevas sin cambiar de contexto te permite concluir rápido.",
      "S": "\"Termino una cosa pequeña antes de abrir la siguiente.\"",
      "L": [
        "Usa un archivo plano único de \"Ideas para Después\".",
        "Fija un hito de cierre de fin de semana en 1 hora.",
        "Comparte una captura breve de avance para ganar impulso."
      ]
    },
    "pt": {
      "T": "Desvio leve por novidades — Regra rígida de 1 projeto ativo + cofre de ideias",
      "D": "Capturar faíscas num arquivo sem trocar de contexto acelera suas entregas.",
      "S": "\"Finalizo uma entrega pequena antes de abrir a próxima.\"",
      "L": [
        "Mantenha 1 único arquivo simples \"Ideias Futuras\".",
        "Defina um marco de 1 hora no fim de semana para fechar etapa.",
        "Compartilhe uma prévia rápida para sustentar embalo."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Finisher Rhythm — Clean WIP Discipline",
      "D": "You protect focus by finishing small v1 releases before expanding scope.",
      "S": "\"Shipped small beats imagined huge.\"",
      "L": [
        "Celebrate your latest finished milestone.",
        "Pick just 1 next upgrade from real feedback.",
        "Keep WIP strictly at 1–2 active goals."
      ]
    },
    "ko": {
      "T": "단단한 완주 리듬 — 실행력과 마무리가 균형 잡힘",
      "D": "작은 v1 출시를 끝까지 마무리한 뒤 확장하는 건강한 습관을 갖고 있습니다.",
      "S": "\"거대한 상상보다 작은 완주가 강하다.\"",
      "L": [
        "최근 완료한 결과물을 충분히 축하하세요.",
        "실제 반응을 보고 다음 개선 1가지만 고르세요.",
        "동시 진행 프로젝트는 항상 1~2개 이하로 유지하세요."
      ]
    },
    "zh": {
      "T": "强力完赛者节奏——干净利落的在制品约束习惯",
      "D": "你非常懂得先发小而美v1、再听反馈慢慢迭代，很少沉迷无尽加功能陷阱。",
      "S": "“发出去的小成品，胜过大脑里一万个宏大空想。”",
      "L": [
        "别忘了给自己刚刚发完的里程碑认真庆祝一下",
        "仅根据真实使用反馈挑选下一个要补的1个小升级",
        "始终把并行业余在制数牢牢锁在1–2个以内"
      ]
    },
    "ja": {
      "T": "強力な完走リズム——見事なWIP（仕掛り）管理力",
      "D": "大きく広げる前に小さなv1を出す大切さをよく理解し実践できています。",
      "S": "「小さくても世に出た完成品は、頭の中の壮大な構想に勝る。」",
      "L": [
        "直近で出し切ったマイルストーンをしっかり祝う",
        "実際の反応を見て次の1つだけの改善を選ぶ",
        "同時進行は常に1〜2本以内に保ち続ける"
      ]
    },
    "de": {
      "T": "Starker Finisher-Rhythmus — saubere WIP-Disziplin",
      "D": "Du schützt deinen Fokus, indem du kleine v1-Versionen auslieferst bevor der Umfang wächst.",
      "S": "„Klein ausgeliefert schlägt groß erträumt.“",
      "L": [
        "Deinen letzten abgeschlossenen Meilenstein bewusst feiern",
        "Aus echtem Feedback genau das nächste 1 Upgrade wählen",
        "WIP strikt bei 1–2 aktiven Zielen halten"
      ]
    },
    "fr": {
      "T": "Solide rythme de finisseur — belle discipline d’en-cours",
      "D": "Vous protégez votre attention en livrant de petites v1 avant d’élargir le périmètre.",
      "S": "« Petit mais sorti vaut mieux qu’immense mais rêvé. »",
      "L": [
        "Célébrer votre dernier jalon réellement publié",
        "Choisir uniquement 1 amélioration suivante à partir des retours réels",
        "Maintenir vos projets actifs à 1 ou 2 maximum"
      ]
    },
    "es": {
      "T": "Ritmo sólido de cierre — Disciplina limpia de foco",
      "D": "Proteges tu energía lanzando versiones v1 chicas antes de ampliar alcance.",
      "S": "\"Algo pequeño publicado vence a algo gigante imaginado.\"",
      "L": [
        "Celebra tu último hito terminado.",
        "Elige solo 1 mejora basada en uso real.",
        "Mantén trabajo simultáneo en 1–2 metas máximo."
      ]
    },
    "pt": {
      "T": "Ritmo forte de conclusão — Boa disciplina de escopo",
      "D": "Você protege foco entregando v1 enxutas antes de crescer o projeto.",
      "S": "\"Pequeno publicado ganha de gigante imaginado.\"",
      "L": [
        "Comemore sua última entrega concluída.",
        "Escolha apenas 1 próximo ajuste a partir de retorno real.",
        "Mantenha o paralelo travado em 1–2 frentes."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_side_project_v1";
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
      window.gtag('event', "side_project_picker_complete", {
        tool_slug: "half-finished-side-project-picker",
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
      var shareUrl = "https://dopabrain.com/portal/tools/half-finished-side-project-picker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "half-finished-side-project-picker",
        filename: "dopabrain-half-finished-side-project-picker-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
        accent2: "#ec4899"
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
