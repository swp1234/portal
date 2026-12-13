/* Weekly Life-Admin & Paperwork 20-Minute Sprint Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Weekly Life-Admin & Paperwork 20-Minute Sprint Planner | DopaBrain",
    "metaDesc": "Unopened mail, medical claims, warranty returns, and tiny forms lingering on your mind for weeks? Score 5 life-admin bottlenecks locally and knock out your top 3 items in one 20-minute burst.",
    "kicker": "LIFE ADMIN • 20-MINUTE WEEKLY PAPERWORK SPRINT",
    "heroTitle": "Weekly Life-Admin & Paperwork 20-Minute Sprint Planner",
    "heroLead": "Unopened mail, medical claims, warranty returns, and tiny forms lingering on your mind for weeks? Score 5 life-admin bottlenecks locally and knock out your top 3 items in one 20-minute burst.",
    "chip1": "5 Admin Bottlenecks",
    "chip2": "20-Min Power Burst",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT YOUR BACKGROUND LIFE-ADMIN DRAG (1 = CLEAR, 5 = PILING UP)",
    "step1Title": "Which tiny adulting errands are quietly eating mental RAM all week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact 3 tiny admin items I will clear in one 20-minute timer (100% local):",
    "ctaBtn": "Launch My 20-Minute Admin Sprint",
    "resultBadge": "STEP 2 • YOUR 20-MINUTE LIFE-ADMIN CLEARANCE PROTOCOL",
    "noteTitle": "My Top 3 Sprint Targets (20 Minutes Total)",
    "meterLabel": "Mental RAM Clearance Score",
    "scriptTitle": "Two-Minute Rule Kickoff Cue",
    "stepsTitle": "3 Moves to Keep Life Admin From Ever Piling Up Again",
    "stickyTitle": "Ready to knock out your top 3 admin items right now in 20 minutes?",
    "stickySub": "Open the free Pomodoro Timer & finish fast",
    "stickyBtn": "20m Timer →",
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
    "title": "밀린 생활 행정·공과금·서류 20분 일괄 처리 스프린트 플래너 | DopaBrain",
    "metaDesc": "안 뜯은 우편물, 보험 청구, 반품, 자잘한 서류들이 몇 주째 머릿속을 맴도나요? 5가지 생활 행정 회피 병목을 점검하고 단 20분 스프린트로 상위 3건을 털어내세요.",
    "kicker": "생활 행정·서류 밀림 탈출 · 주간 20분 행정 스프린트",
    "heroTitle": "밀린 생활 행정·공과금·서류 20분 일괄 처리 스프린트 플래너",
    "heroLead": "안 뜯은 우편물, 보험 청구, 반품, 자잘한 서류들이 몇 주째 머릿속을 맴도나요? 5가지 생활 행정 회피 병목을 점검하고 단 20분 스프린트로 상위 3건을 털어내세요.",
    "chip1": "5가지 행정 병목",
    "chip2": "20분 집중 처리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 밀려 있는 생활 행정 피로 점검 (1 = 깔끔함, 5 = 산더미)",
    "step1Title": "일주일 내내 머릿속 메모리를 은근히 차지하는 사소한 행정 업무는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 20분 타이머 안에 딱 끝내버릴 밀린 행정 3가지 (100% 로컬):",
    "ctaBtn": "내 20분 생활 행정 정리 플랜 만들기",
    "resultBadge": "2단계 • 20분 생활 행정 일괄 정리 프로토콜",
    "noteTitle": "20분 안에 털어낼 핵심 행정 3건",
    "meterLabel": "머릿속 잔여 부하 해소도",
    "scriptTitle": "미루기를 깨는 2분 착수 문장",
    "stepsTitle": "생활 행정이 다시 쌓이지 않게 막는 3단계",
    "stickyTitle": "적어둔 3가지 생활 행정을 지금 바로 20분 타이머로 끝내버릴까요?",
    "stickySub": "무료 뽀모도로 타이머로 20분 만에 홀가분하게 완료",
    "stickyBtn": "20분 타이머 →",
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
    "title": "生活琐事账单与繁杂手续“每周20分钟极速突击” | DopaBrain",
    "heroTitle": "生活琐事账单与繁杂手续20分钟极速突击器",
    "heroLead": "快递退货、自动扣费取消、小表单一拖几个礼拜在后台疯狂占内存？本地排查5大行政拖延卡点，不求一次清光全年旧账，只用20分钟爽快拿下前3件。",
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
    "metaDesc": "未拆封信件、医保报销、退货换货与小表格压在心里拖了好几周？本地锁定5大生活行政堵点，用严格20分钟计时连清前3件烦心小事。",
    "kicker": "生活杂务治理 • 每周20分钟琐事账单极速清扫",
    "chip1": "5大行政卡点",
    "chip2": "20分钟突击战",
    "step1Badge": "第 1 步 • 评估日常杂务背景滞留drag感（1 = 清爽，5 = 堆成山）",
    "step1Title": "哪几件看似微不足道的生活手续正在悄悄耗着你的后台内存？",
    "step1Sub": "清单和账务琐事笔记100%留在本地浏览器，绝不外流。",
    "inputLabel": "选填：我准备一个20分钟计时器一口气清完的那精准3件事（100%本地）：",
    "ctaBtn": "启动我的20分钟行政清扫突击战",
    "resultBadge": "第 2 步 • 你的20分钟生活杂务快速通关方案",
    "noteTitle": "本轮20分钟锁死清零的3件事",
    "meterLabel": "大脑内存释放得分",
    "scriptTitle": "打破“懒得碰”的2分钟极速起跑口诀",
    "stepsTitle": "从此不再让账单手续越积越厚的3个微习惯",
    "stickyTitle": "准备好用20分钟专注倒计时一口气清掉这3件烦人事了吗？",
    "stickySub": "打开免费番茄计时器开始20分钟极速局",
    "stickyBtn": "20分钟开冲 →"
  },
  "ja": {
    "title": "溜まった生活事務・請求・手続き20分一掃スプリント | DopaBrain",
    "heroTitle": "生活事務・手続き20分スピード処理スプリント",
    "heroLead": "小さな手続きを先送りするほど脳のメモリをじわじわ奪われます。5つの事務ボトルネックをローカルで診断し、20分限定タイマーで上位3件を爽快に片づけます。",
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
    "metaDesc": "未開封の封書、保険請求、返品、解約忘れのサブスクが何週間も頭に残っていませんか？5つの事務先延ばし要因を点検し、20分タイマーで上位3件を一気に片づけます。",
    "kicker": "生活事務整理 • 週1回20分の雑務一掃スプリント",
    "chip1": "5つの事務詰まり",
    "chip2": "20分集中クリア",
    "step1Badge": "STEP 1 • 溜まった生活雑務のストレスを評価（1 = スッキリ、5 = 山積み）",
    "step1Title": "1週間じゅう頭の片隅を重くしている小さな日常手続きは何ですか？",
    "step1Sub": "回答やTODOメモはブラウザ内のみに保存され外部送信は一切ありません。",
    "inputLabel": "任意：20分タイマー1回で必ず片づける3つの雑務（100% ローカル）：",
    "ctaBtn": "20分事務スプリントを起動する",
    "resultBadge": "STEP 2 • 20分で脳のメモリを空ける雑務クリア計画",
    "noteTitle": "20分で終わらせる上位3件",
    "meterLabel": "脳メモリ解放スコア",
    "scriptTitle": "重い腰を上げる「2分だけ着火」合言葉",
    "stepsTitle": "生活事務を二度と溜め込まない3つの仕組み",
    "stickyTitle": "決めた3件を今すぐ20分タイマーで片づけてスッキリしませんか？",
    "stickySub": "無料のポモドーロタイマーを開く",
    "stickyBtn": "20分タイマー →"
  },
  "es": {
    "title": "Planificador de Sprint de 20 Minutos para Trámites y Correos | DopaBrain",
    "metaDesc": "¿Cartas sin abrir, reembolsos médicos y formularios pendientes rondando tu cabeza? Evalúa 5 bloqueos de gestión personal en local y resuelve 3 en un sprint de 20 minutos.",
    "kicker": "GESTIÓN PERSONAL • SPRINT SEMANAL DE 20 MINUTOS",
    "heroTitle": "Planificador de Sprint de 20 Min para Trámites Personales",
    "heroLead": "¿Recibos, suscripciones olvidadas y trámites pequeños ocupan RAM mental toda la semana? Evalúa 5 cuellos de botella en local y liquida los 3 principales en 20 minutos.",
    "chip1": "5 Cuellos de Gestión",
    "chip2": "Bloque de 20 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA TU CARGA DE TRÁMITES (1 = AL DÍA, 5 = ACUMULADO)",
    "step1Title": "¿Qué pequeñas tareas de la vida diaria consumen tu mente sin parar?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Las 3 micro-gestiones exactas que liquidaré en un temporizador de 20 min (100% local):",
    "ctaBtn": "Lanzar Mi Sprint de 20 Minutos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE LIMPIEZA ADMINISTRATIVA EN 20 MIN",
    "noteTitle": "Mis 3 Objetivos del Sprint (20 Minutos en Total)",
    "meterLabel": "Claridad de RAM Mental",
    "scriptTitle": "Regla de los 2 Minutos para Arrancar",
    "stepsTitle": "3 Hábitos para que los Trámites Nunca Vuelvan a Acumularse",
    "stickyTitle": "¿Listo para despachar tus 3 gestiones ahora mismo en 20 minutos?",
    "stickySub": "Abre gratis el Temporizador Pomodoro",
    "stickyBtn": "Timer 20m →",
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
    "title": "Planejador de Sprint de 20 Minutos para Burocracias | DopaBrain",
    "metaDesc": "Boletos, reembolsos, cancelamentos e pequenos formulários pesando na cabeça há semanas? Avalie 5 gargalos no navegador e liquide 3 itens em um sprint de 20 minutos.",
    "kicker": "VIDA PRÁTICA • SPRINT SEMANAL DE 20 MINUTOS",
    "heroTitle": "Planejador de Sprint de 20 Min para Pendências e Contas",
    "heroLead": "Contas, assinaturas esquecidas e formulários ocupando memória mental toda semana? Mapeie 5 gargalos localmente e resolva seus 3 principais em um bloco de 20 minutos.",
    "chip1": "5 Gargalos Comuns",
    "chip2": "Fôlego de 20 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • DETECTE SEU ACÚMULO DE BUROCRACIAS (1 = EM DIA, 5 = EMPILHADO)",
    "step1Title": "Quais micro-tarefas da vida adulta mais roubam sua paz mental?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Os 3 itens exatos que vou matar em um timer de 20 minutos (100% local):",
    "ctaBtn": "Iniciar Meu Sprint de 20 Minutos",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE LIMPEZA EM 20 MINUTOS",
    "noteTitle": "Meus 3 Alvos do Sprint (20 Minutos no Total)",
    "meterLabel": "Clareza de Memória Mental",
    "scriptTitle": "Regra dos 2 Minutos para Destravar",
    "stepsTitle": "3 Hábitos para Burocracias Nunca Mais se Acumularem",
    "stickyTitle": "Pronto para liquidar seus 3 itens agora em 20 minutos?",
    "stickySub": "Abra grátis o Timer Pomodoro",
    "stickyBtn": "Timer 20m →",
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
    "title": "Alltags-Orga & Papierkram: 20-Minuten-Sprint-Planer | DopaBrain",
    "heroTitle": "Alltags-Admin & Papierkram 20-Minuten-Sprint",
    "heroLead": "Aufgeschobener Kleinkram frisst dauernd mentalen Speicher. Analysiere 5 typische Orga-Blockaden lokal und räum die 3 nervigsten Dinge in exakt 20 Minuten weg.",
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
    "metaDesc": "Ungeöffnete Briefe, Arztrechnungen, Retouren und Mini-Formulare spuken seit Wochen im Kopf? Prüfe 5 Orga-Bremsen lokal & hake in 20 Min. die Top 3 ab.",
    "kicker": "ALLTAGS-ORGA • 20-MIN-PAPIERKRAM-SPRINT",
    "chip1": "5 Orga-Bremsen",
    "chip2": "20-Min-Power-Sprint",
    "step1Badge": "SCHRITT 1 • ALLTAGS-BALLAST PRÜFEN (1 = FREI, 5 = STAPEL)",
    "step1Title": "Welcher kleine Papierkram blockiert heimlich deinen Arbeitsspeicher?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die exakten 3 Mini-Erledigungen für einen 20-Min-Timer (100 % lokal):",
    "ctaBtn": "Meinen 20-Min-Orga-Sprint starten",
    "resultBadge": "SCHRITT 2 • DEIN 20-MINUTEN-ABLAGE-PROTOKOLL",
    "noteTitle": "Meine Top-3-Ziele (20 Min. gesamt)",
    "meterLabel": "Mentale RAM-Entlastung",
    "scriptTitle": "2-Minuten-Anlauf-Impuls gegen Aufschieben",
    "stepsTitle": "3 Gewohnheiten, damit Papierkram nie wieder anwächst",
    "stickyTitle": "Bereit, diese 3 Punkte jetzt sofort in 20 Minuten wegzuhauen?",
    "stickySub": "Kostenlosen Pomodoro-Timer öffnen",
    "stickyBtn": "20m Timer →"
  },
  "fr": {
    "title": "Administratif & Paperasse : Sprint Hebdo de 20 Min | DopaBrain",
    "heroTitle": "Sprint Administratif & Paperasse en 20 Minutes",
    "heroLead": "Les micro-tâches repoussées saturent la mémoire vive en silence. Repérez 5 goulots d’étranglement en local et liquidez vos 3 priorités sur un chrono de 20 minutes.",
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
    "metaDesc": "Courriers fermés, remboursements, retours colis et petits formulaires qui traînent depuis des semaines ? Auditez 5 freins en local et réglez les 3 pires en 20 minutes.",
    "kicker": "GESTION QUOTIDIENNE • SPRINT ADMIN 20 MIN",
    "chip1": "5 points bloquants",
    "chip2": "Sprint 20 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE RETARD ADMIN (1 = À JOUR, 5 = ENCOMBRÉ)",
    "step1Title": "Quelles petites démarches grignotent discrètement votre charge mentale ?",
    "step1Sub": "Vos listes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Les 3 petites tâches exactes que je règle en 20 min chrono (100 % local) :",
    "ctaBtn": "Lancer mon sprint admin de 20 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE DÉBLOCAGE EN 20 MIN",
    "noteTitle": "Mes 3 cibles du chrono 20 minutes",
    "meterLabel": "Mémoire mentale libérée",
    "scriptTitle": "Déclencheur de la règle des 2 minutes",
    "stepsTitle": "3 réflexes pour ne plus jamais accumuler de paperasse",
    "stickyTitle": "Prêt à boucler vos 3 tâches tout de suite avec 20 min au chrono ?",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Chrono 20m →"
  },
  "ru": {
    "title": "20-минутный спринт по бытовым делам | DopaBrain",
    "heroTitle": "20-минутный спринт по бытовым делам",
    "heroLead": "Разберите зависшие счета, формы и заявки за один лёгкий 20-минутный таймер.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लाइफ-एडमिन 20-मिनट स्प्रिंट प्लानर | DopaBrain",
    "heroTitle": "लाइफ-एडमिन 20-मिनट स्प्रिंट प्लानर",
    "heroLead": "लटके हुए बिल, फॉर्म और छोटे कामों को 20 मिनट के एक शांत स्प्रिंट में निपटाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Sprint Urusan Harian 20 Menit | DopaBrain",
    "heroTitle": "Perencana Sprint Urusan Harian 20 Menit",
    "heroLead": "Beresskan tagihan, formulir, dan urusan tertunda dalam satu sesi cepat 20 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Haftalık Evrak ve Günlük İşler 20 Dk Sprinti | DopaBrain",
    "heroTitle": "Haftalık Evrak ve Günlük İşler 20 Dk Sprinti",
    "heroLead": "Biriken fatura, form ve küçük işleri tek 20 dakikalık sprintte temizleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "mail_pile",
    "en": "Unopened Mail & Receipts — Paper envelopes or PDF notices sitting untouched for weeks",
    "ko": "미개봉 우편·영수증 — 고지서·안내문·영수증이 몇 주째 한쪽에 쌓여 있음",
    "zh": "未拆封信件、发票和售后单据在玄关或邮箱躺了好几周没看",
    "ja": "未開封の封書・領収書・通知PDFが何週間も手つかずのまま積まれている",
    "de": "Ungeöffnete Post, Rechnungen oder Belege liegen seit Wochen unberührt herum",
    "fr": "Courriers, factures et reçus non ouverts accumulés depuis des semaines",
    "es": "Correo y Recibos Sin Abrir — Sobres físicos o PDFs intactos desde hace semanas",
    "pt": "Correspondência e Notas Paradas — Envelopes ou PDFs intocados há semanas"
  },
  {
    "id": "phone_call_dread",
    "en": "Hold-Music Dread — Avoiding 1 quick customer-service call or appointment booking",
    "ko": "고객센터 통화 회피 — 5분이면 끝날 전화 예약이나 문의를 계속 미룸",
    "zh": "一想到要打客服热线听等待音乐或约诊所电话就一拖再拖",
    "ja": "保留音を聞くカスタマー電話や予約の1本が億劫で何日も先送りしている",
    "de": "Warteschleifen-Grauen: vor einem 5-Min.-Serviceanruf oder Termin wochenlang drücken",
    "fr": "Peur du téléphone administratif : repousser un simple appel client ou rendez-vous de 5 min",
    "es": "Pereza de Música de Espera — Postergar una llamada rápida de atención al cliente o cita médica",
    "pt": "Pavor de Musiquinha de Espera — Adiar 1 ligação rápida de atendimento ou agendamento"
  },
  {
    "id": "subscription_leaks",
    "en": "Zombie Subscriptions — Paying for forgotten apps or trials you meant to cancel months ago",
    "ko": "좀비 구독 방치 — 몇 달 전 해지하려던 안 쓰는 구독이 계속 자동 결제됨",
    "zh": "僵尸订阅还在默默自动扣款——几个早就想退的App会员一拖忘了半年",
    "ja": "ゾンビサブスク放置——解約するつもりだった不要アプリが毎月自動引き落としされている",
    "de": "Abo-Leichen: vergessene Probeabos oder Apps laufen mangels 2-Min-Kündigung weiter",
    "fr": "Abonnements fantômes : payer encore des services qu’on voulait résilier il y a 6 mois",
    "es": "Suscripciones Zombi — Pagar apps o pruebas olvidadas que querías cancelar hace meses",
    "pt": "Assinaturas Zumbis — Pagar apps ou testes esquecidos que já queria cancelar"
  },
  {
    "id": "password_form_friction",
    "en": "Login & Form Friction — Stalling on tiny portals because resetting one password feels annoying",
    "ko": "로그인·양식 귀찮음 — 비밀번호 찾기나 서류 첨부가 번거로워 창을 닫아버림",
    "zh": "被“找回密码”和传身份证扫描件这类繁琐小步骤劝退，直接关掉网页",
    "ja": "パスワード再設定や書類添付の手間を見た瞬間「また今度」と画面を閉じてしまう",
    "de": "Login- & Formular-Hürde: wegen Passwort-Reset einfach den Tab wieder schließen",
    "fr": "Friction de mot de passe ou formulaire qui fait refermer l’onglet pour plus tard",
    "es": "Fricción de Contraseñas — Aplazar formularios breves por fastidio a recuperar una clave",
    "pt": "Atrito de Senhas e Portais — Travar em formulários curtos só por preguiça de trocar senha"
  },
  {
    "id": "scattered_notes",
    "en": "Zero Single Inbox — Remembering errands randomly in the shower with no single weekly slot",
    "ko": "고정 처리 시간 부재 — 샤워할 때만 문득 떠오르고 주간 처리 시간이 따로 없음",
    "zh": "没有统一收件箱和每周固定处理时段，只在洗澡时突然想起来干着急",
    "ja": "処理枠と受信箱がなくシャワー中に突然思い出して焦るだけで終わる",
    "de": "Kein fester Sammelort & kein Wochenfenster — Aufgaben fallen nur zufällig unter der Dusche ein",
    "fr": "Aucune boîte unique ni créneau fixe : y penser sous la douche sans rien traiter",
    "es": "Sin Bandeja Única — Recordar recados en la ducha sin un horario semanal fijo",
    "pt": "Sem Caixa Única — Lembrar de tarefas aleatórias no banho sem janela semanal fixa"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Admin Backlog — Do Only Top 3 Items in One 20-Min Burst & Stop",
      "D": "Trying to conquer an entire 2-month backlog in one exhausting Saturday guarantees avoidance. Capping your sprint at 20 minutes with a favorite playlist turns dreaded chores into a crisp dopamine win.",
      "S": "\"I am NOT fixing my whole life today—I am spending 20 easy minutes clearing 3 tiny annoyances and enjoying the relief.\"",
      "L": [
        "Start with the easiest 2-minute task first (open 3 envelopes or cancel 1 trial) to spark momentum.",
        "Put on an upbeat playlist or warm drink while running a strict 20-minute timer.",
        "Throw remaining non-urgent items onto one \"Next Sunday 20-Min Admin\" list and close the folder."
      ]
    },
    "ko": {
      "T": "생활 행정 적체 심함 — 다 끝내려 하지 말고 딱 3건만 20분 안에 끝내고 멈추세요",
      "D": "밀린 두 달 치를 한 번에 다 처리하려 하면 시작조차 하기 싫어집니다. 좋아하는 음악을 틀고 딱 20분 타이머로 가장 쉬운 3건만 끝내면 머릿속 짐이 절반 이상 가벼워집니다.",
      "S": "\"오늘 인생 전체를 정리하는 게 아니야. 딱 20분만 써서 가장 거슬리는 작은 일 3개만 치우고 홀가분해질게.\"",
      "L": [
        "가장 쉬운 2분짜리 일(우편물 3개 뜯기·구독 1개 해지)부터 손대어 시동을 거세요.",
        "기분 좋은 음악이나 따뜻한 음료를 곁들이며 정확히 20분 타이머를 돌리세요.",
        "남은 비긴급 항목은 \"다음 주 일요일 20분 행정\" 메모 한 곳에 몰아넣고 폴더를 닫으세요."
      ]
    },
    "zh": {
      "T": "行政积压重灾区——今天严格只扫清前3件（20分钟整停手！）",
      "D": "想在周六一口气清完两个月旧账只会让人绝望逃避。把突击战上限卡死在20分钟、配上一张喜欢的歌单，能把最讨厌的琐事变成干脆的多巴胺胜利。",
      "S": "“我今天【不是】要拯救整个人生——我只是舒舒服服花20分钟打掉3件小烦心事，然后痛快享受这份轻松感。”",
      "L": [
        "挑最简单2分钟内能搞定的第一件点火（例如拆3封信或顺手退掉1个废订阅）",
        "放点轻松热饮或轻快音乐，严格拧下20分钟倒计时一秒不多拖",
        "剩下的非紧急杂事统统丢进一张“下周日20分钟行政清单”，立刻合上盖子休息"
      ]
    },
    "ja": {
      "T": "事務山積み状態——今日は「上位3件を20分だけ」やり切って強制終了",
      "D": "数ヶ月分の未処理を休日に全部片づけようとすると挫折が確定します。20分の上限と好きな音楽をセットにして小さな達成感を奪いましょう。",
      "S": "「今日で人生全部を立て直すわけじゃない。ただ20分だけ気楽に3つの小用事を片づけてスッキリするだけ。」",
      "L": [
        "最初は一番軽い2分タスク（封書を3つ開ける・サブスク1つ解約など）から着火する",
        "好きな飲み物か音楽をかけて厳密に20分タイマーを回す",
        "急がない残りはすべて「来週日曜20分リスト」へ入れてキッパリ閉じる"
      ]
    },
    "de": {
      "T": "Starker Orga-Stau — Nur Top 3 in exakt 20 Min. abhaken & stoppen",
      "D": "Zwei Monate Rückstand an einem Samstag bezwingen zu wollen führt garantiert zu Blockade. Ein striktes 20-Min-Limit mit guter Musik macht daraus ein schnelles Erfolgserlebnis.",
      "S": "„Ich räume heute NICHT mein ganzes Leben auf — ich löse in 20 lockeren Minuten 3 kleine Nervensägen und genieße die Erleichterung.“",
      "L": [
        "Mit der leichtesten 2-Minuten-Aufgabe starten (3 Briefe öffnen oder 1 Probeabo kündigen)",
        "Gute Playlist oder heißes Getränk neben einen strikten 20-Min-Timer stellen",
        "Alles nicht Dringende auf die Liste „Nächster Sonntag 20-Min-Orga“ packen & schließen"
      ]
    },
    "fr": {
      "T": "Gros retard administratif — Ne liquidez que 3 points en 20 min puis STOP",
      "D": "Vouloir rattraper deux mois en un samedi garantit l’abandon. Plafonner le sprint à 20 minutes avec de la bonne musique transforme la corvée en victoire rapide.",
      "S": "« Je ne règle pas toute ma vie aujourd’hui : j’élimine juste 3 petites épines en 20 minutes faciles et je profite du soulagement. »",
      "L": [
        "Démarrer par la micro-tâche de 2 min la plus simple (ouvrir 3 plis ou couper 1 abonnement)",
        "Mettre une boisson chaude ou playlist agréable et lancer un chrono strict de 20 min",
        "Glisser tout le reste non urgent dans une note « Dimanche prochain 20 min » puis fermer"
      ]
    },
    "es": {
      "T": "Acumulación Alta — Haz Solo 3 Ítems en un Sprint de 20 Min y Para",
      "D": "Intentar resolver dos meses atrasados en un sábado entero garantiza posponerlo. Limitar el bloque a 20 minutos con tu música favorita convierte gestiones pesadas en victoria rápida.",
      "S": "\"Hoy NO voy a arreglar toda mi vida: voy a usar 20 minutos fáciles para tachar 3 fastidios y disfrutar el alivio.\"",
      "L": [
        "Empieza por la tarea más fácil de 2 minutos (abrir 3 sobres o cancelar 1 prueba) para ganar impulso.",
        "Pon música animada o una bebida tibia con temporizador estricto de 20 minutos.",
        "Anota el resto no urgente en una lista única de \"Próximo Domingo 20 Min\" y cierra la carpeta."
      ]
    },
    "pt": {
      "T": "Acúmulo Alto — Faça Só os 3 Principais Itens em 20 Min e Pare",
      "D": "Tentar zerar dois meses acumulados em um sábado inteiro garante procrastinação. Travar o sprint em 20 minutos com música animada transforma chatices em vitória rápida.",
      "S": "\"Hoje NÃO vou resolver a vida inteira — vou gastar 20 minutos leves riscando 3 pendências e curtir o alívio.\"",
      "L": [
        "Comece pela tarefa mais fácil de 2 minutos (abrir 3 boletos ou cancelar 1 teste) para gerar embalo.",
        "Coloque uma playlist boa ou bebida quente com timer rígido de 20 minutos.",
        "Jogue o restante não urgente em uma lista única \"Próximo Domingo 20 Min\" e feche a pasta."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Drift — Lock In One Weekly 20-Min \"Admin Power Hour\"",
      "D": "You handle urgent items well; giving routine paperwork one weekly home prevents random weekday interruptions.",
      "S": "\"Routine paperwork belongs in Sunday’s 20-minute window, not in my weekday focus.\"",
      "L": [
        "Keep one single \"Admin Inbox\" note on your phone where every errand lands immediately.",
        "Use auto-pay and digital alerts for recurring bills to eliminate manual clicks.",
        "Pair your 20-minute weekly sprint with a cozy coffee ritual."
      ]
    },
    "ko": {
      "T": "가벼운 밀림 — 매주 고정 20분 \"행정 정리 타임\"만 예약하면 깔끔해집니다",
      "D": "급한 일은 잘 처리하고 계십니다. 주 1회 20분 고정 타임만 두면 평일 내내 자잘한 일이 떠오르지 않습니다.",
      "S": "\"자잘한 서류와 행정은 일요일 20분 타임에 몰아두고 평일 집중력을 지킨다.\"",
      "L": [
        "떠오르는 모든 자잘한 볼일을 바로 적는 \"생활 행정함\" 메모 1개를 폰에 고정하세요.",
        "공과금·고정비는 자동이체와 알림으로 수동 클릭을 없애세요.",
        "매주 20분 행정 타임을 맛있는 커피 한 잔과 짝지어 기분 좋은 루틴으로 만드세요."
      ]
    },
    "zh": {
      "T": "可控小积压——每周锁定1个固定的“20分钟行政能量块”",
      "D": "急事你都盯得住；给日常繁琐小事留一个每周固定去处，就能彻底免去工作日被打断烦躁。",
      "S": "“常规杂务统一留在周日20分钟窗口处理，平时专注不被任何小单据切碎。”",
      "L": [
        "手机只留唯一一个“生活行政收容备忘录”，冒出琐事立刻扔进去",
        "水电网燃气和常用账单尽量全开自动扣款免除手动点击",
        "把这每周20分钟小冲刺固定绑在周日早晨喝咖啡的时间里"
      ]
    },
    "ja": {
      "T": "管理できる範囲——週1回20分の「定期事務枠」を固定するだけ",
      "D": "急ぎの件は捌けています。日常の細かい書類に週1の定位置を与えると平日の邪魔が消えます。",
      "S": "「定例の雑務は日曜の20分枠に預け、平日の集中力を守る。」",
      "L": [
        "スマホに「生活事務インボックス」メモを1つだけ作り思いついたら即そこへ入れる",
        "固定費や定期請求はできるだけ自動引き落とし・電子通知に切り替える",
        "週1回20分の処理を休日の好きなコーヒー時間とセットにする"
      ]
    },
    "de": {
      "T": "Gut steuerbar — Festen wöchentlichen „20-Min-Orga-Block“ verankern",
      "D": "Dringendes erledigst du bereits zuverlässig; ein fixer Wochentermin hält Routinekram vom Werktag fern.",
      "S": "„Routine-Papierkram gehört ins Sonntags-20-Min-Fenster, nicht in meinen Fokus unter der Woche.“",
      "L": [
        "Eine einzige „Orga-Inbox“-Notiz am Handy führen, in die jede Kleinigkeit sofort wandert",
        "Daueraufträge & digitale Benachrichtigungen für wiederkehrende Rechnungen nutzen",
        "Den 20-Minuten-Sprint fest mit einem gemütlichen Sonntags-Kaffee koppeln"
      ]
    },
    "fr": {
      "T": "Retard léger — Verrouillez un créneau hebdo fixe de « 20 min d’admin »",
      "D": "Vous gérez l’urgent ; donner un rendez-vous fixe à la paperasse évite qu’elle n’envahisse la semaine.",
      "S": "« Les papiers courants vont dans ma fenêtre de 20 min du dimanche, pas dans mes jours de focus. »",
      "L": [
        "Garder une seule note « Boîte Admin » sur mobile pour tout noter aussitôt",
        "Automatiser prélèvements et alertes sur les factures récurrentes",
        "Associer ce créneau hebdo de 20 min à un café tranquille du dimanche"
      ]
    },
    "es": {
      "T": "Desorden Leve — Fija un Bloque Semanal de 20 Minutos de \"Admin\"",
      "D": "Resuelves bien lo urgente; darle un hogar fijo semanal al papeleo evita interrupciones entre semana.",
      "S": "\"El papeleo rutinario pertenece a mi ventana de 20 minutos del domingo, no a mi foco laboral.\"",
      "L": [
        "Usa una sola nota \"Bandeja Admin\" en el celular para anotar cualquier recado al instante.",
        "Activa débito automático y alertas para recibos recurrentes.",
        "Asocia el sprint semanal con un café tranquilo."
      ]
    },
    "pt": {
      "T": "Acúmulo Leve — Trave 20 Minutos Fixos por Semana para Burocracia",
      "D": "Você resolve bem o urgente; dar um horário semanal fixo à papelada evita interrupções na semana.",
      "S": "\"Papelada de rotina pertence à janela de 20 minutos de domingo, não ao meu foco útil.\"",
      "L": [
        "Mantenha uma nota única \"Caixa Admin\" no celular para anotar pendências na hora.",
        "Use débito automático e alertas para contas recorrentes.",
        "Combine seu sprint semanal com um café gostoso."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Crisp Admin Systems — Low Mental Clutter & High Clarity",
      "D": "Your background life admin runs smoothly on light rails. Keep doing quick 10-minute weekly sweeps so clutter never accumulates.",
      "S": "\"Small weekly sweeps keep life effortlessly light.\"",
      "L": [
        "Keep your single digital inbox tidy.",
        "Review annual renewals/subscriptions once a quarter.",
        "Enjoy the calm mental RAM you freed up for creative work and rest."
      ]
    },
    "ko": {
      "T": "깔끔한 행정 시스템 — 머릿속 잔여 부하 없이 매우 명료한 상태입니다",
      "D": "생활 행정이 가벼운 시스템 위에서 매끄럽게 돌아가고 있습니다. 주 1회 10분 가벼운 점검만 유지하세요.",
      "S": "\"매주 10분의 가벼운 정리가 일상을 놀랍도록 가볍게 유지해 준다.\"",
      "L": [
        "단일 행정 메모함을 깔끔하게 유지하세요.",
        "분기 1회 연간 구독·보험 갱신만 가볍게 점검하세요.",
        "비워 둔 머릿속 여유를 창작과 휴식에 마음껏 쓰세요."
      ]
    },
    "zh": {
      "T": "轻盈干练的生活管家——低脑耗、高有序感",
      "D": "你背景里的生活琐事几乎全部在轻快轨道上自动运转。继续用每周10分钟快扫防止灰尘堆积。",
      "S": "“每周花10分钟随手清扫，就能换来整月举重若轻的生活清爽。”",
      "L": [
        "继续保持唯一数字杂务收容本整洁清爽",
        "每季度快速扫描检视一次年度自动续费项目",
        "享受生活杂事井然有序后腾给热爱与休息的宝贵脑力空间"
      ]
    },
    "ja": {
      "T": "整った生活システム——低い負荷で高い明晰さ",
      "D": "日常の裏方タスクが滑らかに回っています。週10分の軽い掃き掃除を続けて快適さを守りましょう。",
      "S": "「週1回の小さな整頓が、毎日を驚くほど軽く保ってくれる。」",
      "L": [
        "一元化したデジタル事務メモをこれからもすっきり保つ",
        "年次更新やサブスクの見直しを四半期に1度だけ行う",
        "雑事に奪われない余裕を大切な創作や休息へ活かす"
      ]
    },
    "de": {
      "T": "Saubere Orga-Systeme — wenig Ballast & viel Klarheit",
      "D": "Dein Hintergrund-Papierkram läuft reibungslos; kurze 10-Min-Checks verhindern jede Anhäufung.",
      "S": "„Kleine wöchentliche Checks halten den Alltag mühelos leicht.“",
      "L": [
        "Deine zentrale digitale Inbox sauber halten",
        "Jährliche Abos & Verträge einmal pro Quartal kurz durchsehen",
        "Die gewonnene geistige Ruhe für echte Prioritäten genießen"
      ]
    },
    "fr": {
      "T": "Gestion fluide — faible charge mentale & bel ordre",
      "D": "Votre intendance courante tourne sur des rails ; un balayage de 10 min par semaine suffit.",
      "S": "« De courts balayages hebdomadaires gardent l’esprit léger sans effort. »",
      "L": [
        "Conserver votre boîte de capture numérique unique bien nette",
        "Revoir abonnements et renouvellements annuels une fois par trimestre",
        "Profiter de l’espace mental libéré pour vos vrais projets et votre repos"
      ]
    },
    "es": {
      "T": "Sistema Administrativo Limpio — Poco Ruido Mental",
      "D": "Tu gestión personal corre sobre rieles suaves. Mantén barridos semanales de 10 minutos para que nunca se acumule nada.",
      "S": "\"Pequeños barridos semanales mantienen la mente ligera.\"",
      "L": [
        "Mantén ordenada tu bandeja digital única.",
        "Revisa renovaciones anuales cada trimestre.",
        "Disfruta la RAM mental libre para descansar y crear."
      ]
    },
    "pt": {
      "T": "Sistemas Práticos em Dia — Baixo Ruído Mental",
      "D": "Sua administração pessoal roda leve. Mantenha varreduras semanais de 10 minutos para nada empilhar.",
      "S": "\"Pequenas limpezas semanais mantêm a cabeça leve.\"",
      "L": [
        "Conserve sua caixa de entrada única organizada.",
        "Revise assinaturas anuais uma vez por trimestre.",
        "Aproveite a clareza mental livre para descanso e criação."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_life_admin_sprint_v1";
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
      window.gtag('event', "life_admin_sprint_complete", {
        tool_slug: "sunday-money-admin-sprint-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-money-admin-sprint-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-money-admin-sprint-plan",
        filename: "dopabrain-sunday-money-admin-sprint-plan-card.png",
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
