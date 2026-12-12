/* Smartphone Scroll Friction & Grayscale Setup Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Smartphone Scroll Friction & Grayscale Setup Builder | DopaBrain",
    "metaDesc": "Willpower fails against billion-dollar feed algorithms, but adding 15 seconds of friction breaks autopilot pickups. Audit 5 automatic phone triggers locally and build a 3-layer friction setup.",
    "kicker": "HABIT DESIGN • SMARTPHONE SCROLL FRICTION BUILDER",
    "heroTitle": "Smartphone Scroll Friction & Grayscale Setup Builder",
    "heroLead": "Willpower fails against billion-dollar feed algorithms, but adding 15 seconds of friction breaks autopilot pickups. Audit 5 automatic phone triggers locally and build a 3-layer friction setup.",
    "chip1": "5 Autopilot Triggers",
    "chip2": "3-Layer Setup",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR AUTOPILOT PHONE PICKUPS (1 = RARE, 5 = AUTOMATIC)",
    "step1Title": "Where does your thumb open apps before your conscious mind notices?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The #1 time-sink app I will move off my home screen today (100% local):",
    "ctaBtn": "Build My 3-Layer Phone Friction Setup",
    "resultBadge": "STEP 2 • YOUR 3-LAYER PHONE FRICTION BLUEPRINT",
    "noteTitle": "Primary App to Add Friction To",
    "meterLabel": "Intentional Phone Control",
    "scriptTitle": "15-Second Speed-Bump Rule",
    "stepsTitle": "3 Friction Tweaks That Outperform Pure Willpower",
    "stickyTitle": "Check how constant screen switching impacts your daily stress",
    "stickySub": "Take the free 2-min Stress Check next",
    "stickyBtn": "Stress Check →",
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
    "title": "스마트폰 무의식 스크롤 차단·물리적 마찰 설계기 | DopaBrain",
    "metaDesc": "의지력만으로 알고리즘을 이기긴 어렵지만, 딱 15초의 불편한 마찰을 넣으면 무의식 터치가 멈춥니다. 5가지 자동 습관을 점검하고 3단계 스마트폰 마찰 세팅을 완성하세요.",
    "kicker": "습관 설계 · 스마트폰 무의식 스크롤 마찰 빌더",
    "heroTitle": "스마트폰 무의식 스크롤 차단·물리적 마찰 설계기",
    "heroLead": "의지력만으로 알고리즘을 이기긴 어렵지만, 딱 15초의 불편한 마찰을 넣으면 무의식 터치가 멈춥니다. 5가지 자동 습관을 점검하고 3단계 스마트폰 마찰 세팅을 완성하세요.",
    "chip1": "5가지 무의식 트리거",
    "chip2": "3단계 마찰 세팅",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 무의식 스마트폰 집어 들기 패턴 점검 (1 = 드묾, 5 = 자동 반사)",
    "step1Title": "의식하기도 전에 엄지손가락이 먼저 앱을 여는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 홈 화면에서 치울 1순위 시간 도둑 앱 이름 (100% 로컬):",
    "ctaBtn": "내 3단계 스마트폰 마찰 세팅 보기",
    "resultBadge": "2단계 • 3단계 스마트폰 스크롤 마찰 설계도",
    "noteTitle": "마찰을 걸 1순위 앱",
    "meterLabel": "스마트폰 주도권 지수",
    "scriptTitle": "15초 감속 룰",
    "stepsTitle": "의지력보다 강력한 3가지 환경 마찰 세팅",
    "stickyTitle": "잦은 스마트폰 확인이 일상 스트레스에 미치는 영향을 측정해 볼까요?",
    "stickySub": "무료 2분 스트레스 체크로 피로도 확인",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "手机无意识刷屏阻断与灰阶防沉迷设置器 | DopaBrain",
    "heroTitle": "手机无意识刷屏阻断与灰阶防沉迷设置器",
    "heroLead": "大拇指比理智快一步已经点进短视频？本地排查5大自动驾驶拿手机场景，靠隐藏首屏图标、去红点+灰阶快捷键与移开床头充电器3招打断惯性。",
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
    "metaDesc": "仅靠意志力很难赢过千亿级推荐算法，但只要加15秒微操作阻力就能瞬间打断无意识点开。本地自查5大自动亮屏习惯，搭起3层手机物理摩擦防护网。",
    "kicker": "习惯设计 • 手机刷屏阻断与灰阶防沉迷设计器",
    "chip1": "5大自动诱因",
    "chip2": "3层防沉迷设置",
    "step1Badge": "第 1 步 • 评估无意识拿手机刷屏频率（1 = 很少，5 = 条件反射）",
    "step1Title": "什么瞬间你的拇指总是先于理智自动点进杀时间App？",
    "step1Sub": "全部评估与首屏治理计划100%留在本地，安全无私密追踪。",
    "inputLabel": "选填：我今天立刻要从手机第一屏彻底挪走的那第1号吸时间App（100%本地）：",
    "ctaBtn": "生成我的3层手机摩擦设置蓝图",
    "resultBadge": "第 2 步 • 你的3层防无意识滑屏工程设置图",
    "noteTitle": "今日首推加阻力的吸时间App",
    "meterLabel": "手机使用主动掌控力",
    "scriptTitle": "跑赢算法惯性的“15秒减速带”法则",
    "stepsTitle": "全面跑赢纯靠咬牙克制的3个手机界面摩擦力改动",
    "stickyTitle": "测测高频切屏刷手机正给你的日常压力悄悄加码多少。",
    "stickySub": "体验免费2分钟即时压力检测",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "スマホ無意識スクロール遮断＆グレースケール摩擦設計ビルダー | DopaBrain",
    "heroTitle": "スマホ無意識スクロール遮断＆3層摩擦ビルダー",
    "heroLead": "気づく前に親指がSNSを開いていませんか？5つのオートパイロット要因をローカル点検し、ホーム退避・バッジオフ・充電場所変更の3ステップを設計します。",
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
    "metaDesc": "巨大なレコメンドアルゴリズムに意志力だけで勝つのは困難ですが、たった15秒の「手間」を挟めば無意識の起動が止まります。5つの自動習慣を点検し3層摩擦を設計。",
    "kicker": "習慣デザイン • スマホ無意識スクロール摩擦ビルダー",
    "chip1": "5つの無意識トリガー",
    "chip2": "3層摩擦セッティング",
    "step1Badge": "STEP 1 • 無意識スマホ起動の頻度を評価（1 = まれ、5 = 自動反射）",
    "step1Title": "理性が追いつく前に親指が勝手にアプリを開いてしまうのはいつですか？",
    "step1Sub": "回答やアプリ名メモはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：今日ホーム画面から真っ先に追い出す時間泥棒アプリ第1位（100% ローカル）：",
    "ctaBtn": "3層スマホ摩擦セッティングを作る",
    "resultBadge": "STEP 2 • 意志力に頼らない3層スマホ摩擦設計図",
    "noteTitle": "優先して摩擦をかけるアプリ",
    "meterLabel": "スマホ主導権スコア",
    "scriptTitle": "15秒スピードバンプ・ルール",
    "stepsTitle": "根性論より確実に効く3つのUI環境チューニング",
    "stickyTitle": "画面の頻繁な切り替えが日々のストレスに与えている影響も測ってみますか？",
    "stickySub": "無料の2分ストレスチェックへ",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Constructor de Fricción contra el Scroll Infinito del Móvil | DopaBrain",
    "metaDesc": "¿Desbloqueas el teléfono en automático y pierdes 45 minutos en feeds? Audita 5 ganchos de hábito y añade fricción en 3 capas con escala de grises y cargador fuera.",
    "kicker": "ATENCIÓN CONSCIENTE • FRICCIÓN CONTRA EL DOOMSCROLLING",
    "heroTitle": "Constructor de Fricción contra el Scroll Infinito",
    "heroLead": "¿La fuerza de voluntad no basta contra algoritmos diseñados para retenerte? Diagnostica 5 trampas en tu navegador e instala 3 capas físicas de fricción en 5 minutos.",
    "chip1": "3 Capas de fricción",
    "chip2": "Escala de grises",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA TUS GANCHOS DE SCROLL (1 = BAJO, 5 = AUTOMÁTICO)",
    "step1Title": "¿En qué momentos el teléfono toma tu atención sin permiso?",
    "step1Sub": "Todas tus respuestas permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: El primer sustituto físico de 2 minutos que pondrás a mano (libro, agua, estiramiento — 100% local):",
    "ctaBtn": "Crear mi escudo de 3 capas hoy",
    "resultBadge": "PASO 2 • TU ARQUITECTURA DE FRICCIÓN EN 3 CAPAS",
    "noteTitle": "Sustituto analógico elegido hoy",
    "meterLabel": "Protección de atención libre",
    "scriptTitle": "Regla de corte amable cuando te atrapas en el feed",
    "stepsTitle": "3 barreras físicas más fuertes que la fuerza de voluntad",
    "stickyTitle": "¿Notas tu mente saltando cada 5 segundos tras ver videos cortos?",
    "stickySub": "Prueba el reset de 7 días para recuperar calma mental",
    "stickyBtn": "Reset 7 días →",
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
    "title": "Construtor de Atrito contra Rolagem Infinita no Celular | DopaBrain",
    "metaDesc": "Abre o feed no piloto automático e perde 45 minutos sem perceber? Mapeie 5 gatilhos no navegador e instale 3 camadas físicas de atrito com tela cinza e carregador longe.",
    "kicker": "ATENÇÃO LIVRE • ATRITO CONTRA O DOOMSCROLLING",
    "heroTitle": "Construtor de Atrito contra Rolagem Infinita",
    "heroLead": "Força de vontade sozinha perde para feeds desenhados para prender atenção. Audite 5 gatilhos localmente e crie 3 barreiras físicas simples em 5 minutos.",
    "chip1": "3 Camadas físicas",
    "chip2": "Escala de cinza",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEUS GATILHOS DE TELA (1 = RARO, 5 = AUTOMÁTICO)",
    "step1Title": "Em quais momentos sua mão pega o celular antes mesmo de pensar?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: 1 substituto rápido de 2 min ao alcance (livro, água, alongar — 100% local):",
    "ctaBtn": "Montar meu escudo de 3 camadas hoje",
    "resultBadge": "PASSO 2 • SUA BARREIRA EM 3 CAMADAS CONTRA O FEED",
    "noteTitle": "Substituto escolhido para os 2 minutos",
    "meterLabel": "Blindagem da atenção",
    "scriptTitle": "Frase de corte sem culpa quando perceber a rolagem",
    "stepsTitle": "3 atritos no ambiente mais fortes que força de vontade",
    "stickyTitle": "Os vídeos curtos deixaram sua mente inquieta o dia todo?",
    "stickySub": "Experimente o protocolo de 7 dias para recuperar foco fundo",
    "stickyBtn": "Reset 7 dias →",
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
    "title": "Smartphone-Scroll-Reibung & Graustufen-Setup-Planer | DopaBrain",
    "heroTitle": "Smartphone-Scroll-Reibung & Graustufen-Setup",
    "heroLead": "Dein Daumen öffnet Feeds schneller als dein Verstand schaut? Prüfe 5 Autopilot-Trigger lokal und baue in 3 einfachen Einstellungen wirksame Bremsschwellen ein.",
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
    "metaDesc": "Gegen Milliarden-Algorithmen scheitert reine Willenskraft — doch schon 15 Sekunden Reibung stoppen den Griff zum Handy. Prüfe 5 Trigger lokal für dein 3-Stufen-Setup.",
    "kicker": "GEWOHNHEITSDESIGN • SMARTPHONE-REIBUNGSPLANER",
    "chip1": "5 Autopilot-Trigger",
    "chip2": "3-Schicht-Setup",
    "step1Badge": "SCHRITT 1 • AUTOMATISCHES HANDY-GREIFEN PRÜFEN (1 = SELTEN, 5 = REFLEX)",
    "step1Title": "Wo tippt dein Daumen Apps an, bevor es dir bewusst wird?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die #1 Zeitfresser-App, die heute vom Startbildschirm fliegt (100 % lokal):",
    "ctaBtn": "Mein 3-Stufen-Reibungs-Setup bauen",
    "resultBadge": "SCHRITT 2 • DEIN 3-STUFEN-HANDY-REIBUNGSPLAN",
    "noteTitle": "Meine Top-App für mehr Reibung",
    "meterLabel": "Bewusste Handy-Kontrolle",
    "scriptTitle": "Die 15-Sekunden-Bremsschwelle",
    "stepsTitle": "3 kleine Einstellungs-Tricks statt reiner Willenskraft",
    "stickyTitle": "Prüfe, wie stark ständiges Screen-Switching dein Stresslevel hebt",
    "stickySub": "Kostenlosen 2-Min-Stresscheck starten",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Freiner le Scroll sur Smartphone & Réglage Niveaux de Gris | DopaBrain",
    "heroTitle": "Constructeur de Friction Smartphone & Niveaux de Gris",
    "heroLead": "Votre pouce ouvre les applis avant même que vous y pensiez ? Repérez 5 réflexes automatiques en local pour poser 3 freins physiques et visuels durables.",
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
    "metaDesc": "La volonté seule cède devant les algorithmes, mais 15 secondes de friction cassent le réflexe automatique. Auditez 5 déclencheurs en local et montez 3 barrières simples.",
    "kicker": "DESIGN D’HABITUDES • FRICTION SMARTPHONE",
    "chip1": "5 déclencheurs auto",
    "chip2": "Réglage en 3 couches",
    "step1Badge": "ÉTAPE 1 • MESURER LES PRISES RÉFLEXES (1 = RARE, 5 = AUTOMATIQUE)",
    "step1Title": "Où votre pouce lance-t-il une appli avant votre conscience ?",
    "step1Sub": "Vos réglages restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : L’appli chronophage n°1 que je retire de l’écran d’accueil aujourd’hui (100 % local) :",
    "ctaBtn": "Créer mon réglage friction 3 niveaux",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE FRICTION EN 3 COUCHES",
    "noteTitle": "Appli cible à freiner en priorité",
    "meterLabel": "Maîtrise consciente du mobile",
    "scriptTitle": "Règle du ralentisseur de 15 secondes",
    "stepsTitle": "3 ajustements d’interface plus forts que la pure volonté",
    "stickyTitle": "Mesurez l’impact de ces vérifications continues sur votre stress quotidien",
    "stickySub": "Faire le test gratuit Stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Конструктор «трения» против скроллинга телефона | DopaBrain",
    "heroTitle": "Конструктор «трения» против скроллинга телефона",
    "heroLead": "Сломайте автопилот с помощью ч/б экрана, отключения бейджей и дистанции.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "स्मार्टफोन स्क्रॉल फ्रिक्शन बिल्डर | DopaBrain",
    "heroTitle": "स्मार्टफोन स्क्रॉल फ्रिक्शन बिल्डर",
    "heroLead": "ग्रेस्केल और 3-लेयर स्मार्ट बाधाओं से अनजाने फोन स्क्रॉलिंग को रोकें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pembuat Hambatan Scroll HP Otomatis | DopaBrain",
    "heroTitle": "Pembuat Hambatan Scroll HP Otomatis",
    "heroLead": "Hentikan kebiasaan buka HP refleks dengan layar abu-abu & 3 lapis friksi cerdas.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Telefon Otomatik Kaydırma Sürtünme Planlayıcı | DopaBrain",
    "heroTitle": "Telefon Otomatik Kaydırma Sürtünme Planlayıcı",
    "heroLead": "Gri tonlama ve akıllı engellerle refleks telefon kullanımını azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "muscle_memory_tap",
    "en": "Home-Screen Muscle Memory — Opening social apps purely from thumb position",
    "ko": "홈 화면 근육 기억 — 습관적으로 같은 자리 아이콘을 누름",
    "zh": "首屏图标肌肉记忆——大拇指不经思考顺手点中固定位置的社交娱乐App",
    "ja": "ホーム画面の筋肉記憶——考えないまま決まった場所のSNSアイコンを指が押している",
    "de": "Startbildschirm-Muskelgedächtnis: Social-App rein über die Daumenposition öffnen",
    "fr": "Mémoire musculaire de l’écran d’accueil : ouvrir les réseaux au même endroit sans réfléchir",
    "es": "Desbloqueo reflejo — Abrir el teléfono apenas sientes 3 segundos de aburrimiento",
    "pt": "Desbloqueio no reflexo — Pegar o aparelho em qualquer espera de 3 segundos"
  },
  {
    "id": "badge_color_pull",
    "en": "Red Notification Badges — Bright red dots demanding instant clearance",
    "ko": "빨간 배지 유혹 — 숫자 배지를 보면 참지 못하고 바로 탭함",
    "zh": "亮红色角标视觉钩子——看到角落鲜红未读圆点不点掉心里就不踏实",
    "ja": "赤い通知バッジの誘惑——真っ赤な丸印が見えると消さずにいられない",
    "de": "Rote Benachrichtigungs-Badges erzwingen sofortiges Wegtippen",
    "fr": "Pastilles rouges de notification qui exigent d’être effacées sur-le-champ",
    "es": "Móvil en la mesita de noche — Empezar y cerrar el día mirando feeds en la cama",
    "pt": "Celular ao lado da cama — Acordar e dormir rolando a tela no escuro"
  },
  {
    "id": "bedside_charger",
    "en": "Pillow-Side Charging — Phone plugged in within arm’s reach of bed",
    "ko": "머리맡 충전 — 침대에서 팔만 뻗으면 닿는 곳에 폰이 있음",
    "zh": "枕边一臂充电陷阱——充电线就在床头伸手即得之处，半夜醒了顺手就滑",
    "ja": "枕元充電トラップ——ベッドから手を伸ばせば届く距離にスマホを繋いでいる",
    "de": "Ladekabel am Kopfkissen in Armreichweite des Betts",
    "fr": "Chargeur au chevet à portée de bras depuis l’oreiller",
    "es": "Apps sociales en primera pantalla — Tener acceso a un solo toque del pulgar",
    "pt": "Apps na tela inicial — Redes sociais a um toque imediato do polegar"
  },
  {
    "id": "desk_face_up",
    "en": "Face-Up Desk Distraction — Screen lighting up next to keyboard all day",
    "ko": "책상 위 화면 켜짐 — 업무 중 알림 불빛이 계속 시선을 뺏음",
    "zh": "桌面上手机面朝上亮屏——工作干活时每次来通知屏幕在键盘旁一亮就看偏",
    "ja": "机の上で画面上向き放置——作業中ずっとキーボード横で通知画面が光り続ける",
    "de": "Handy liegt mit Display nach oben neben der Tastatur & blinkt den ganzen Tag",
    "fr": "Téléphone face visible près du clavier s’allumant à chaque notification",
    "es": "Notificaciones rojas — Globos y avisos no urgentes secuestrando tu foco",
    "pt": "Bolhas de notificação — Alertas não urgentes puxando seu olhar o dia todo"
  },
  {
    "id": "logged_in_feeds",
    "en": "One-Tap Logged-In Feeds — Zero password or browser friction before endless scroll",
    "ko": "원탭 자동 로그인 — 비밀번호나 검색 없이 0.5초 만에 피드 진입",
    "zh": "零阻力自动免密登录——不需要输密码也不用打开浏览器，0.5秒滑进无限推荐流",
    "ja": "ワンタップ自動ログイン——パスワードも検索手間もなく0.5秒で無限フィードへ突入する",
    "de": "Ein-Tipp-Dauerlogin ohne Passwort- oder Browser-Hürde direkt in den Endlos-Feed",
    "fr": "Accès en un geste déjà connecté sans la moindre étape de recherche ou mot de passe",
    "es": "Hueco sin plan B — No tener nada físico a mano al pausar trabajo o estudio",
    "pt": "Pausa sem plano B — Não ter nada analógico fácil quando levanta para descansar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Autopilot Pull — Install All 3 Physical & UI Speed Bumps Today",
      "D": "Habit science (Wood, 2019; Clear, 2018) proves adding even 10–20 seconds of friction collapses unconscious loops. Redesigning your phone interface works 24/7 without draining willpower.",
      "S": "\"Make intentional tools 1 tap away, and make infinite feeds 4 deliberate steps away.\"",
      "L": [
        "Remove all infinite-scroll apps from your home screen (access only via search or mobile browser).",
        "Turn off every red badge icon and bind a 3-click Grayscale shortcut for evenings.",
        "Move your overnight phone charger across the room or into the hallway tonight."
      ]
    },
    "ko": {
      "T": "자동 반사 강함 — 오늘 바로 3단계 물리·화면 감속 장치를 설치하세요",
      "D": "습관 심리학(Wood, 2019; Clear, 2018)에 따르면 10~20초의 작은 마찰만 추가해도 무의식 습관의 70% 이상이 깨집니다. 의지력을 쥐어짜는 대신 폰 구조 자체를 바꾸세요.",
      "S": "\"필요한 도구는 1탭 거리에, 무한 피드는 4단계 귀찮은 거리에 둔다.\"",
      "L": [
        "무한 스크롤 앱을 홈 화면에서 모두 빼고 검색이나 웹 브라우저로만 열게 하세요.",
        "모든 SNS 빨간 배지 알림을 끄고 저녁 시간 흑백(그레이스케일) 단축키를 설정하세요.",
        "오늘 밤부터 스마트폰 충전기를 침대 손이 닿지 않는 반대편 벽이나 거실로 옮기세요."
      ]
    },
    "zh": {
      "T": "高惯性自动驾驶——今天就装上全部3道物理与界面“减速带”",
      "D": "习惯科学(Wood, 2019; Clear, 2018)一次次证明：只需给坏习惯增加10–20秒操作摩擦力，无意识循环就会成片瓦解。调一次手机设置全天候默默帮你挡，毫不费意志力！",
      "S": "“让刻意选择的好工具只需点1下，让无底洞娱乐信息流变成需要刻意走完4步才能打开。”",
      "L": [
        "把所有无限下拉消磨时间App统统撤出手机首屏（只保留搜索框搜名字或浏览器网页登录才能进）",
        "关闭所有非必要App桌面红色未读数字，并设好晚间三击侧键切换“屏幕黑白灰阶”快捷方式",
        "今晚睡前直接把手机充电线迁到客厅或房间另一头伸手绝对够不到的地方"
      ]
    },
    "ja": {
      "T": "オートパイロット度高め——今日中に3つの物理・UI減速バンプを設置する",
      "D": "習慣科学(Wood, 2019; Clear, 2018)では、たった10〜20秒の摩擦（ひと手間）を挟むだけで無意識ループが劇的に減ると実証されています。",
      "S": "「意図的な便利ツールは1タップで、無限フィードはあえて4ステップ先に置く。」",
      "L": [
        "無限スクロール系アプリをすべてホーム画面から外す（検索かブラウザ経由でのみ開くようにする）",
        "SNSや通販の赤い通知バッジをすべて消し、夜用のグレースケール3回押しショートカットを設定する",
        "今夜からスマホの充電ケーブルを寝室の外、または部屋の対角線上に移す"
      ]
    },
    "de": {
      "T": "Starker Autopilot — Alle 3 physischen & UI-Bremsschwellen heute aktivieren",
      "D": "Gewohnheitsforschung (Wood, 2019; Clear, 2018) beweist: Schon 10–20 Sekunden extra Reibung lassen unbewusste Loops kollabieren — ganz ohne tägliche Willenskraft.",
      "S": "„Bewusste Werkzeuge 1 Tipp entfernt, endlose Feeds 4 bewusste Schritte weit weg.“",
      "L": [
        "Alle Endlos-Scroll-Apps vom Startbildschirm entfernen (Zugriff nur per Suche oder mobilem Browser)",
        "Alle roten App-Badges abschalten & einen 3-Klick-Kurzbefehl für Graustufen am Abend einrichten",
        "Das Ladekabel heute Abend quer ans andere Zimmerende oder in den Flur verlegen"
      ]
    },
    "fr": {
      "T": "Fort pilote automatique — Installez dès aujourd’hui les 3 freins physiques et d’interface",
      "D": "La science des habitudes (Wood, 2019 ; Clear, 2018) prouve qu’ajouter 10 à 20 secondes de friction brise les boucles réflexes 24h/24 sans fatiguer la volonté.",
      "S": "« Les outils choisis à 1 clic, les flux infinis à 4 étapes volontaires. »",
      "L": [
        "Retirer toutes les applis de scroll infini de l’écran d’accueil (accès via recherche ou navigateur uniquement)",
        "Couper chaque pastille rouge et activer un raccourci rapide vers le mode Niveaux de gris le soir",
        "Déplacer le chargeur de nuit à l’autre bout de la pièce ou dans le couloir dès ce soir"
      ]
    },
    "es": {
      "T": "Hábito automático fuerte — Instala las 3 Capas de Fricción en 5 minutos ahora",
      "D": "El diseño conductual demuestra que añadir 10 segundos de fricción física reduce drásticamente hábitos impulsivos sin luchar contra la fuerza de voluntad.",
      "S": "\"Si ya estoy scrolleando, apago pantalla sin reproche, dejo el teléfono en el pasillo y tomo mi sustituto 2 minutos.\"",
      "L": [
        "Capa Física: mueve el cargador fuera del dormitorio (pasillo o sala) y usa un despertador simple de mesa.",
        "Capa Visual: activa atajo de Escala de Grises tras las 21:00 o quita apps sociales de la pantalla 1 a una carpeta lejana.",
        "Capa Sustituta: deja un libro ligero, libreta o agua exactamente donde antes apoyabas el teléfono."
      ]
    },
    "pt": {
      "T": "Piloto automático forte — Instale hoje as 3 Camadas de Atrito em 5 minutos",
      "D": "Economia comportamental mostra que adicionar 10 segundos de atrito físico corta drasticamente hábitos impulsivos sem depender de força de vontade esgotada.",
      "S": "\"Percebi que caí no feed? Sem bronca: travo a tela, deixo o aparelho no corredor e faço 2 min do meu substituto.\"",
      "L": [
        "Camada Física: leve o carregador para fora do quarto (corredor ou sala) e use um despertador simples.",
        "Camada Visual: ative Escala de Cinza após as 21h e jogue redes sociais para a última tela dentro de uma pasta.",
        "Camada Substituta: coloque um livro curto, caderno ou garrafa de água exatamente onde o celular ficava."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Habit Leak — Hide Badges & Move Charger Out of Arm’s Reach",
      "D": "A couple of quick UI tweaks will eliminate most mindless pickups while keeping your phone convenient.",
      "S": "\"No red dots, no bedside scrolling.\"",
      "L": [
        "Disable red notification badges on social and shopping apps.",
        "Keep your phone in a drawer or behind your monitor during focus blocks.",
        "Use Focus / Do Not Disturb schedules automatically after 10 PM."
      ]
    },
    "ko": {
      "T": "중간 습관 누수 — 배지 끄기와 침대 밖 충전 2가지만 바꿔도 확 줄어듭니다",
      "D": "간단한 화면 정리 2가지만 적용해도 불편함 없이 무의식 사용 시간이 크게 줄어듭니다.",
      "S": "\"빨간 배지 제거, 침대 밖 충전.\"",
      "L": [
        "SNS·쇼핑 앱의 빨간 숫자 배지를 모두 꺼 두세요.",
        "집중 시간에는 폰을 서랍이나 모니터 뒤에 보이지 않게 두세요.",
        "밤 10시 이후 방해금지(집중 모드)를 자동 예약해 두세요."
      ]
    },
    "zh": {
      "T": "轻中度惯性漏勺——关掉红点并把手机放离手臂范围外",
      "D": "动动手指改两项界面细节，既丝毫不影响日常联系便捷度，又能瞬间砍掉大半无聊瞎滑。",
      "S": "“桌面无红点诱惑，枕边无手机亮屏。”",
      "L": [
        "彻底取消社交和购物App的桌面红色数字角标",
        "工作专注时段把手机直接放进抽屉或立到显示器背面看不见之处",
        "开启每晚22:00自动生效的专注/睡眠勿扰定时规则"
      ]
    },
    "ja": {
      "T": "軽度の無意識漏れ——バッジ非表示＋手の届かない定位置へ",
      "D": "ほんの2つのUI調整だけで利便性を保ったまま無意識のチラ見を大幅に減らせます。",
      "S": "「赤いドットなし、枕元スマホなし。」",
      "L": [
        "SNSやショッピングアプリの赤い未読バッジ表示をオフにする",
        "集中ブロック中はスマホを引き出しの中かモニターの裏に置く",
        "22時以降の自動おやすみ／集中モードスケジュールを有効にする"
      ]
    },
    "de": {
      "T": "Leichtes Gewohnheitsleck — Badges aus & Handy außer Griffweite",
      "D": "Zwei kleine UI-Änderungen eliminieren die meisten Gedankenlos-Griffe ohne Komfortverlust.",
      "S": "„Keine roten Punkte, kein Scrollen am Bett.“",
      "L": [
        "Rote Benachrichtigungs-Badges bei Social- und Shopping-Apps abschalten",
        "Handy in Fokusblöcken in eine Schublade oder hinter den Monitor legen",
        "Automatischen Fokus-/Ruhezeitplan ab 22 Uhr aktivieren"
      ]
    },
    "fr": {
      "T": "Légère fuite réflexe — Coupez les badges & éloignez le téléphone des mains",
      "D": "Deux réglages rapides suffisent à supprimer l’essentiel des ouvertures machinales.",
      "S": "« Zéro pastille rouge, zéro téléphone au bord du lit. »",
      "L": [
        "Désactiver les pastilles de notification sur réseaux et achats",
        "Placer le téléphone dans un tiroir ou derrière l’écran durant les blocs focus",
        "Activer automatiquement Ne Pas Déranger après 22h"
      ]
    },
    "es": {
      "T": "Fugas puntuales — Protege mañanas y noche blindando notificaciones",
      "D": "Mantienes control en bloques activos, pero los ratos cansados te arrastran al scroll pasivo.",
      "S": "\"Dejo los primeros 20 minutos del día sin redes y muevo apps adictivas a la tercera página.\"",
      "L": [
        "Apaga insignias rojas en todo excepto llamadas y mensajes directos clave.",
        "Cierra sesión o desinstala la app más pesada de lunes a jueves; úsala en navegador si hace falta.",
        "Cuando notes aburrimiento, mira por una ventana 30 segundos antes de desbloquear."
      ]
    },
    "pt": {
      "T": "Escapes em horários cansados — Blinde manhãs e alertas",
      "D": "Você segura bem nos períodos produtivos, mas o cansaço de fim de tarde puxa o feed sem querer.",
      "S": "\"Primeiros 20 minutos do dia sem redes sociais e notificações silenciadas por padrão.\"",
      "L": [
        "Desative bolinhas vermelhas de tudo, deixando só ligações e mensagens importantes.",
        "Use redes mais viciantes só no navegador do computador durante a semana útil.",
        "Antes de abrir a tela no tédio, olhe pela janela por 30 segundos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High Phone Intentionality — Keep Your Clean Setup",
      "D": "Your phone works for you rather than pulling your attention away. Audit new apps quarterly to keep clutter out.",
      "S": "\"My phone is a quiet tool, not a slot machine.\"",
      "L": [
        "Say \"Don’t Allow\" by default to new app notification prompts.",
        "Keep your home screen limited to genuine utilities.",
        "Enjoy the extra hours of calm real-world presence."
      ]
    },
    "ko": {
      "T": "높은 스마트폰 주도권 — 깔끔한 현재 환경을 그대로 유지하세요",
      "D": "스마트폰을 도구로 아주 건강하게 쓰고 계십니다. 분기마다 새로 깐 앱 알림만 정리해 주세요.",
      "S": "\"스마트폰은 슬롯머신이 아니라 내가 부리는 조용한 도구다.\"",
      "L": [
        "새 앱 설치 시 알림 권한 요청은 기본 \"허용 안 함\"으로 유지하세요.",
        "홈 화면에는 꼭 쓰는 실용 도구만 깔끔하게 남겨 두세요.",
        "되찾은 오프라인 여유 시간을 충분히 누리세요."
      ]
    },
    "zh": {
      "T": "极佳的手机自主控制感——继续守护清爽极简桌面",
      "D": "你的手机老老实实为你服务，而不是反过来抢走你的每一点空闲注意力。每季度审视一遍新装App即可。",
      "S": "“我的手机是一把顺手的好工具，绝不是一台口袋老虎机。”",
      "L": [
        "每次安装新App面对“是否允许通知”弹窗时默认点“不允许”",
        "保持首屏只摆真正高频实用的效率基础工具",
        "尽情享受抢回来的真实线下清爽生活小时数"
      ]
    },
    "ja": {
      "T": "高いスマホ自律性——クリーンな環境を維持",
      "D": "スマホに振り回されず道具としてしっかり使いこなせています。四半期に1回新アプリの整理を。",
      "S": "「私のスマホは静かな道具であって、スロットマシンではない。」",
      "L": [
        "新しいアプリを入れた時の通知許可は初期値で「許可しない」を選ぶ",
        "ホーム画面は本当に役立つユーティリティだけに絞る",
        "取り戻したリアルな時間の豊かさをそのまま楽しむ"
      ]
    },
    "de": {
      "T": "Hohe Handy-Selbstbestimmung — klares Setup beibehalten",
      "D": "Dein Smartphone arbeitet für dich statt um deine Aufmerksamkeit zu buhlen.",
      "S": "„Mein Handy ist ein ruhiges Werkzeug, kein Spielautomat.“",
      "L": [
        "Bei neuen Apps standardmäßig „Mitteilungen nicht erlauben“ wählen",
        "Den Startbildschirm weiter auf echte Werkzeuge begrenzen",
        "Die zurückgewonnenen Offline-Stunden bewusst genießen"
      ]
    },
    "fr": {
      "T": "Excellente maîtrise mobile — préservez cette configuration épurée",
      "D": "Votre téléphone vous sert avec sobriété au lieu de capter votre attention sans cesse.",
      "S": "« Mon smartphone est un outil discret, pas une machine à sous. »",
      "L": [
        "Refuser par défaut les notifications à chaque nouvelle installation d’appli",
        "Limiter l’écran d’accueil aux vrais outils du quotidien",
        "Profiter des heures de présence réelle ainsi gagnées"
      ]
    },
    "es": {
      "T": "Uso intencional de pantallas — Mantén la fricción ligera activa",
      "D": "Tu teléfono funciona como herramienta y no como tragamonedas de bolsillo. Conserva tus barreras.",
      "S": "\"El teléfono espera en otro cuarto mientras descanso o trabajo profundo.\"",
      "L": [
        "Haz limpieza rápida de notificaciones una vez al mes.",
        "Reserva los primeros 15 minutos del día para luz real, agua y silencio.",
        "Usa el teléfono con propósito definido antes de desbloquear."
      ]
    },
    "pt": {
      "T": "Relação intencional com o aparelho — Mantenha barreiras leves ligadas",
      "D": "Seu celular serve às suas metas em vez de roubar seu tempo. Continue protegendo o ambiente.",
      "S": "\"Celular longe da mesa no foco profundo e longe do travesseiro à noite.\"",
      "L": [
        "Revise permissões de notificação uma vez por mês.",
        "Proteja os primeiros 15 min após acordar para luz e água antes de olhar telas.",
        "Só desbloqueie já sabendo o que veio resolver."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_phone_friction_builder_v1";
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
      window.gtag('event', "phone_friction_builder_complete", {
        tool_slug: "phone-scroll-friction-builder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/phone-scroll-friction-builder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "phone-scroll-friction-builder",
        filename: "dopabrain-phone-scroll-friction-builder-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f97316",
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
