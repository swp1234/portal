/* Flight & Turbulence Anxiety Grounding Protocol
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Flight & Turbulence Anxiety Grounding Protocol | DopaBrain",
    "metaDesc": "Gripping the armrests at every bump or unfamiliar cabin sound? Audit 5 flight-anxiety triggers locally and pack an offline-ready Jell-O physics reminder + breathing anchor for your next trip.",
    "kicker": "TRAVEL CALM • FLIGHT & TURBULENCE ANXIETY PROTOCOL",
    "heroTitle": "Flight & Turbulence Anxiety Grounding Protocol",
    "heroLead": "Gripping the armrests at every bump or unfamiliar cabin sound? Audit 5 flight-anxiety triggers locally and pack an offline-ready Jell-O physics reminder + breathing anchor for your next trip.",
    "chip1": "5 Flight Triggers",
    "chip2": "Turbulence Physics",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR FLIGHT ANXIETY TRIGGERS (1 = RELAXED, 5 = GRIPPING SEAT)",
    "step1Title": "Which part of flying triggers the biggest adrenaline surge?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One offline comfort item (playlist, movie, snack) I will pre-download before boarding (100% local):",
    "ctaBtn": "Build My Flight & Turbulence Calm Card",
    "resultBadge": "STEP 2 • YOUR IN-FLIGHT GROUNDING & TURBULENCE CARD",
    "noteTitle": "My Pre-Downloaded Cabin Anchor",
    "meterLabel": "In-Flight Calm Readiness",
    "scriptTitle": "Turbulence Reality-Anchor Mantra",
    "stepsTitle": "3 In-Seat Resets When Bumps or Cabin Noises Start",
    "stickyTitle": "Want steady brown noise to mask unfamiliar cabin sounds?",
    "stickySub": "Try the free White & Brown Noise Generator",
    "stickyBtn": "Open Soundscape →",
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
    "title": "비행기 공포·난기류 흔들림 안심 & 오감 그라운딩 키트 | DopaBrain",
    "metaDesc": "비행기 흔들림이나 엔진 소리 변화마다 팔걸이를 꽉 쥐게 되나요? 5가지 비행 불안 포인트를 점검하고 오프라인에서도 쓸 수 있는 난기류 젤리 원리·호흡 안심 프로토콜을 챙기세요.",
    "kicker": "비행 평온 · 비행기 공포·난기류 흔들림 진정 프로토콜",
    "heroTitle": "비행기 공포·난기류 흔들림 안심 & 오감 그라운딩 키트",
    "heroLead": "비행기 흔들림이나 엔진 소리 변화마다 팔걸이를 꽉 쥐게 되나요? 5가지 비행 불안 포인트를 점검하고 오프라인에서도 쓸 수 있는 난기류 젤리 원리·호흡 안심 프로토콜을 챙기세요.",
    "chip1": "5가지 비행 불안",
    "chip2": "난기류 안심 원리",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 비행 중 긴장이 올라오는 순간 점검 (1 = 여유, 5 = 팔걸이 꽉 쥠)",
    "step1Title": "비행 과정 중 심장이 가장 크게 뛰는 구간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 탑승 전 미리 오프라인 저장할 안심 아이템 1가지 (음악·영상·간식, 100% 로컬):",
    "ctaBtn": "내 비행·난기류 안심 프로토콜 보기",
    "resultBadge": "2단계 • 기내 난기류 안심 & 그라운딩 카드",
    "noteTitle": "오프라인 저장 안심 아이템",
    "meterLabel": "기내 평온 준비도",
    "scriptTitle": "흔들릴 때 속으로 읽는 난기류 사실 앵커",
    "stepsTitle": "기체가 흔들릴 때 좌석에서 바로 쓰는 3가지 진정법",
    "stickyTitle": "낯선 기내 소음을 부드럽게 덮어 주는 브라운 노이즈를 미리 확인해 볼까요?",
    "stickySub": "무료 화이트·브라운 노이즈 플레이어",
    "stickyBtn": "사운드 열기 →",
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
    "title": "飞行恐惧与气流颠簸稳心锚定指南 | DopaBrain",
    "heroTitle": "飞行恐惧与气流颠簸稳心锚定指南",
    "heroLead": "客舱广播一响、机身轻微抖动就心提到嗓子眼？本地诊断5大乘机焦虑源，为你备好“不舒服不等于不安全”的离线机上稳心卡片。",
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
    "metaDesc": "飞机一遇颠簸或机舱声音一变就死死攥紧扶手？在本地排查5大飞行恐慌开关，带上可离线使用的“果冻物理学稳心口诀 + 掌心张开呼吸法”从容登机。",
    "kicker": "出行安神 • 乘机紧张与颠簸气流稳心协议",
    "chip1": "5大乘机焦虑源",
    "chip2": "颠簸物理真相",
    "step1Badge": "第 1 步 • 评估乘机过程中最拉高肾上腺素的时刻（1 = 轻松，5 = 攥紧扶手）",
    "step1Title": "整趟飞行流程中，哪一瞬间最让你的心跳猛烈加速？",
    "step1Sub": "回答和离线安抚清单100%存在当前浏览器，飞行模式打开也能稳稳参考。",
    "inputLabel": "选填：登机前我会提前离线缓存的1样个人舒心陪伴物（歌单、电影、小零食，100%本地）：",
    "ctaBtn": "生成我的空中颠簸稳心卡片",
    "resultBadge": "第 2 步 • 你的机上颠簸稳心与接地卡片",
    "noteTitle": "登机前预缓存的个人稳心伴侣",
    "meterLabel": "机舱从容镇定就绪度",
    "scriptTitle": "遇到颠簸时默念的“空中果冻物理”实况口诀",
    "stepsTitle": "车身抖动或陌生机舱响动开始时座位上立刻能做的3步复位",
    "stickyTitle": "想备一段平稳柔和的棕色白噪音温和遮盖陌生的机舱引擎嗡鸣吗？",
    "stickySub": "打开免费白噪音与棕色噪音生成器",
    "stickyBtn": "打开声景 →"
  },
  "ja": {
    "title": "飛行機恐怖・乱気流揺れ安心＆グラウンディング手順 | DopaBrain",
    "heroTitle": "飛行機恐怖＆乱気流の安心グラウンディング手順",
    "heroLead": "機体の揺れや耳慣れない音にビクッとしていませんか？5つの空の緊張スイッチをローカルで点検し、「不快＝危険ではない」を支える機内シート用プランを整えます。",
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
    "metaDesc": "飛行機の揺れやエンジン音の変化で思わず肘掛けを握りしめていませんか？5つの飛行不安トリガーをローカル点検し、機内オフラインでも使える「ゼリー物理学」と呼吸アンカーを作ります。",
    "kicker": "空の旅の安心 • 飛行不安＆乱気流グラウンディング",
    "chip1": "5つの飛行不安",
    "chip2": "乱気流の物理知識",
    "step1Badge": "STEP 1 • フライト中に緊張が跳ね上がる場面を評価（1 = 余裕、5 = 肘掛け緊握）",
    "step1Title": "搭乗から着陸までの中で、いちばん心臓が高鳴る瞬間はどこですか？",
    "step1Sub": "回答と機内アイテムメモはブラウザ内にのみ保存され、オフラインでも利用できます。",
    "inputLabel": "任意：搭乗前にあらかじめ端末へオフライン保存しておく安心アイテム1つ（100% ローカル）：",
    "ctaBtn": "機内リラックス＆乱気流カードを作る",
    "resultBadge": "STEP 2 • 座席ですぐ使える機内グラウンディングカード",
    "noteTitle": "事前ダウンロード済み安心アイテム",
    "meterLabel": "機内の落ち着き準備度",
    "scriptTitle": "揺れたときに心の中で読む「ゼリーの海」安心マントラ",
    "stepsTitle": "揺れや機内音が始まったら座席でできる3つのリセット",
    "stickyTitle": "慣れないエンジン音や機内の物音を穏やかに包むブラウンノイズを試しますか？",
    "stickySub": "無料のホワイト・ブラウンノイズ生成器を開く",
    "stickyBtn": "サウンドへ →"
  },
  "es": {
    "title": "Protocolo de Calma ante Ansiedad de Vuelo y Turbulencias | DopaBrain",
    "metaDesc": "¿Aprietas el reposabrazos con cada bache o ruido de cabina? Audita 5 detonantes antes de volar y guarda offline el principio físico de la gelatina + ancla respiratoria.",
    "kicker": "CALMA AL VIAJAR • PROTOCOLO DE VUELO Y TURBULENCIAS",
    "heroTitle": "Protocolo de Calma ante Vuelos y Turbulencias",
    "heroLead": "¿Te tensas ante cada bache del avión o sonido nuevo de cabina? Prepara ANTES de despegar tu ancla de física del aire, audio offline y respiración lenta.",
    "chip1": "5 Detonantes de vuelo",
    "chip2": "Física de turbulencia",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS NERVIOS AL VOLAR (1 = RELAJADO, 5 = AGARRANDO EL ASIENTO)",
    "step1Title": "¿Qué momento del vuelo dispara mayor subida de adrenalina?",
    "step1Sub": "Tus respuestas son 100% locales en tu navegador.",
    "inputLabel": "Opcional: Un recurso offline (lista, peli o snack) que descargaré antes de embarcar:",
    "ctaBtn": "Crear mi tarjeta de calma en vuelo",
    "resultBadge": "PASO 2 • TU TARJETA DE ANCLAJE EN VUELO Y TURBULENCIAS",
    "noteTitle": "Mi ancla offline descargada para cabina",
    "meterLabel": "Calma lista para volar",
    "scriptTitle": "Mantra realista ante baches de turbulencia",
    "stepsTitle": "3 reinicios rápidos en el asiento al empezar las turbulencias",
    "stickyTitle": "¿Quieres ruido marrón continuo para cubrir sonidos nuevos de cabina?",
    "stickySub": "Prueba gratis el Generador de Ruido Blanco y Marrón",
    "stickyBtn": "Abrir audio →",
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
    "title": "Protocolo de Calma para Medo de Voar e Turbulência | DopaBrain",
    "metaDesc": "Segurando firme no braço da poltrona a cada sacudida ou barulho da cabine? Mapeie 5 gatilhos e leve offline a analogia da gelatina + âncora respiratória.",
    "kicker": "CALMA EM VIAGENS • PROTOCOLO DE VOO E TURBULÊNCIA",
    "heroTitle": "Protocolo de Calma para Medo de Voo e Turbulência",
    "heroLead": "Aperto no peito a cada balanço ou barulho diferente no avião? Prepare ANTES do embarque áudio offline, respiração calma e leitura física real da turbulência.",
    "chip1": "5 Gatilhos no voo",
    "chip2": "Física da turbulência",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS GATILHOS DE VOO (1 = RELAXADO, 5 = TRAVADO NA POLTRONA)",
    "step1Title": "Que parte da viagem aérea dispara mais adrenalina?",
    "step1Sub": "Tudo permanece 100% privado no navegador local.",
    "inputLabel": "Opcional: Um item offline (áudio, filme ou lanche) que vou baixar antes do embarque:",
    "ctaBtn": "Gerar meu cartão de calma para o voo",
    "resultBadge": "PASSO 2 • SEU CARTÃO DE ATERRAMENTO EM VOO",
    "noteTitle": "Minha âncora offline de cabine",
    "meterLabel": "Prontidão calma no voo",
    "scriptTitle": "Lembrete realista para horas de turbulência",
    "stepsTitle": "3 ajustes rápidos na poltrona quando a turbulência começa",
    "stickyTitle": "Quer ruído marrom constante para mascarar sons da cabine?",
    "stickySub": "Abra grátis o Gerador de Ruído Branco e Marrom",
    "stickyBtn": "Abrir sons →",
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
    "title": "Flugangst & Turbulenzen ruhig erden: Bord-Protokoll | DopaBrain",
    "heroTitle": "Flugangst & Turbulenz Erdungs-Protokoll",
    "heroLead": "Jedes Rütteln oder Triebwerksgeräusch jagt Adrenalin hoch? Analysiere 5 typische Flug-Trigger lokal für eine beruhigende Bord-Erinnerung ganz ohne Netz.",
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
    "metaDesc": "Krallst du dich bei jedem Wackler oder ungewohnten Kabinengeräusch in die Armlehne? Prüfe 5 Flugangst-Trigger lokal & nimm die Götterspeise-Physik mit an Bord.",
    "kicker": "REISERUHE • FLUGANGST- & TURBULENZ-PROTOKOLL",
    "chip1": "5 Flug-Trigger",
    "chip2": "Turbulenz-Physik",
    "step1Badge": "SCHRITT 1 • FLUGANGST-AUSLÖSER PRÜFEN (1 = LOCKER, 5 = FESTGEKRALLT)",
    "step1Title": "Welcher Teil des Flugs lässt dein Adrenalin am stärksten hochschießen?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein Offline-Wohlfühl-Begleiter (Playlist, Film, Snack) vor dem Boarding geladen (100 % lokal):",
    "ctaBtn": "Meine Flug- & Turbulenz-Ruhekarte bauen",
    "resultBadge": "SCHRITT 2 • DEINE BORD-ERDUNGS- & TURBULENZ-KARTE",
    "noteTitle": "Mein vorgeladener Kabinen-Anker",
    "meterLabel": "Innere Flugruhe-Bereitschaft",
    "scriptTitle": "Realitäts-Mantra bei Turbulenzen",
    "stepsTitle": "3 direkte Sitz-Resets, sobald Wackler oder Kabinenlaute starten",
    "stickyTitle": "Gleichmäßiges Brown Noise gegen ungewohnte Kabinengeräusche an Bord?",
    "stickySub": "Kostenlosen White- & Brown-Noise-Generator öffnen",
    "stickyBtn": "Soundscape →"
  },
  "fr": {
    "title": "Peur en Avion & Turbulences : Protocole d’Ancrage | DopaBrain",
    "heroTitle": "Protocole Anti-Peur en Avion & Turbulences",
    "heroLead": "Chaque secousse fait grimper l’adrénaline ? Repérez 5 réflexes d’anxiété en vol en local pour emporter votre repère concret « inconfortable ne veut pas dire dangereux ».",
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
    "metaDesc": "Crispé sur les accoudoirs au moindre trou d’air ou bruit de cabine ? Auditez 5 déclencheurs en local et gardez la physique rassurante de l’air porteur + ancrage respiratoire.",
    "kicker": "SÉRÉNITÉ VOL • PROTOCOLE TURBULENCES",
    "chip1": "5 déclencheurs vol",
    "chip2": "Physique de l’air",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES PICS D’ANXIÉTÉ EN VOL (1 = CALME, 5 = CRISPÉ)",
    "step1Title": "Quel moment du vol déclenche la plus forte poussée d’adrénaline ?",
    "step1Sub": "Vos notes restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Un repère réconfortant hors ligne (playlist, film, encas) téléchargé avant l’embarquement (100 % local) :",
    "ctaBtn": "Créer ma carte calme avion & turbulences",
    "resultBadge": "ÉTAPE 2 • VOTRE FICHE D’ANCRAGE EN CABINE",
    "noteTitle": "Mon repère embarqué hors ligne",
    "meterLabel": "Sérénité en cabine",
    "scriptTitle": "Mantra de réalité face aux turbulences",
    "stepsTitle": "3 gestes sur votre siège dès que ça secoue ou change de bruit",
    "stickyTitle": "Un bruit brun régulier pour masquer les sons inhabituels de la cabine ?",
    "stickySub": "Ouvrir notre Générateur Bruit Blanc & Brun gratuit",
    "stickyBtn": "Ouvrir l’audio →"
  },
  "ru": {
    "title": "Протокол спокойствия при аэрофобии и турбулентности | DopaBrain",
    "heroTitle": "Протокол спокойствия при аэрофобии и турбулентности",
    "heroLead": "Снимите тревогу в полёте с помощью фактов о воздухе и заземления в кресле.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फ्लाइट और टर्बुलेंस चिंता शांत प्रोटोकॉल | DopaBrain",
    "heroTitle": "फ्लाइट और टर्बुलेंस चिंता शांत प्रोटोकॉल",
    "heroLead": "उड़ान के डर को सरल भौतिकी तथ्यों और सीट ग्राउंडिंग से शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Protokol Tenang Cemas Terbang & Turbulensi | DopaBrain",
    "heroTitle": "Protokol Tenang Cemas Terbang & Turbulensi",
    "heroLead": "Redakan gugup di pesawat dengan fakta fisika udara dan teknik grounding kursi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Uçuş Korkusu ve Türbülans Sakinlik Protokolü | DopaBrain",
    "heroTitle": "Uçuş Korkusu ve Türbülans Sakinlik Protokolü",
    "heroLead": "Türbülans gerçekleri ve koltuk içi nefes teknikleriyle uçuş kaygısını yatıştırın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "turbulence_drop_fear",
    "en": "Turbulence Fear — Feeling like bumps mean the plane is dropping instead of riding air waves",
    "ko": "난기류 추락 공포 — 기체 흔들림을 공기 파도가 아니라 추락 위험으로 느낌",
    "zh": "颠簸坠落误觉——把气浪颠簸当成飞机要往下掉，而不是在托住翅膀的空气波浪上行驶",
    "ja": "乱気流の落下錯覚——気流の揺れを「空気の波乗り」ではなく「落ちる危険」と感じてしまう",
    "de": "Turbulenz-Angst: Wackeln als „Abstürzen“ spüren statt als Fahren auf festen Luftwellen",
    "fr": "Peur des turbulences : vivre les secousses comme une chute au lieu de vagues d’air portantes",
    "es": "Miedo a turbulencias — Sentir que el avión cae en lugar de rodar sobre ondas de aire",
    "pt": "Medo da turbulência — Sentir como se o avião estivesse caindo em vez de passando em ondas de ar"
  },
  {
    "id": "cabin_sound_hypervigilance",
    "en": "Sound Hypervigilance — Scanning every engine pitch change, chime, or wing flap noise",
    "ko": "소리 과경계 — 엔진음 변화·벨 소리·날개 작동음마다 위험 신호인지 살핌",
    "zh": "过度紧盯各种声响——引擎音调微变、安全带叮咚声、襟翼伸缩声全拿来当报警铃扫听",
    "ja": "音の過警戒——エンジン音の変化・チャイム・フラップ作動音のたびに異常ではないか身構える",
    "de": "Geräusch-Hypervigilanz bei jedem Triebwerkston, Gong oder Klappengeräusch",
    "fr": "Hypervigilance sonore à chaque variation de moteur, carillon ou bruit de volets",
    "es": "Hipervigilancia de sonidos — Escanear cada cambio del motor, timbre o movimiento de alas",
    "pt": "Hipervigilância sonora — Ficar atento a cada som de turbina, sino ou flap da asa"
  },
  {
    "id": "closed_door_claustro",
    "en": "Closed-Door Trapped Feeling — Feeling uneasy once the cabin door locks before pushback",
    "ko": "폐쇄감 긴장 — 탑승문이 닫히는 순간 나갈 수 없다는 생각에 답답해짐",
    "zh": "舱门锁死封闭局促感——廊桥撤走舱门一扣死，突然意识到“下不去”就开始胸闷",
    "ja": "密閉ドアの閉塞感——搭乗ドアが閉まった瞬間に降りられない意識が湧き息苦しくなる",
    "de": "Geschlossene-Tür-Beklemmung direkt nach dem Verriegeln vor dem Zurücksetzen",
    "fr": "Sensation d’enfermement dès que la porte de l’appareil se verrouille avant le repoussage",
    "es": "Encierro al cerrar puerta — Sentir inquietud apenas cierran la puerta de cabina",
    "pt": "Aperto após fechar a porta — Desconforto assim que a porta da aeronave trava"
  },
  {
    "id": "takeoff_surge",
    "en": "Takeoff Acceleration Rush — Heart racing during runway roll and initial climb",
    "ko": "이륙 가속 긴장 — 활주로 가속과 상승 각도에서 아드레날린이 확 치솟음",
    "zh": "跑道加速起飞仰角推背感——发动机全功率起跳爬升那几十秒心跳狂飙",
    "ja": "離陸の加速G——滑走から急上昇へ移る数十秒でアドレナリンが一気に跳ね上がる",
    "de": "Startbahn-Schub & Steigflug lösen starkes Herzrasen in den ersten Minuten aus",
    "fr": "Poussée au décollage et montée initiale qui font bondir le rythme cardiaque",
    "es": "Aceleración del despegue — Pulso acelerado durante la carrera en pista y ascenso inicial",
    "pt": "Arrancada da decolagem — Coração disparando na corrida da pista e subida inicial"
  },
  {
    "id": "pre_trip_dread",
    "en": "Pre-Flight Anticipation — Worrying about the flight days before reaching the airport",
    "ko": "출발 전 예기 불안 — 공항 가기 며칠 전부터 비행 걱정으로 잠을 설침",
    "zh": "出发前几天就开始提前焦虑——还没到机场，脑子里已经预先害怕了无数次",
    "ja": "出発数日前からの予期不安——空港へ行く何日も前から飛行の心配で眠りが浅くなる",
    "de": "Tage vorher beginnende Vorab-Angst schon lange vor dem Weg zum Flughafen",
    "fr": "Appréhension des jours avant le vol perturbant déjà le sommeil avant l’aéroport",
    "es": "Anticipación previa — Preocuparte por el vuelo días antes de ir al aeropuerto",
    "pt": "Antecipação pré-viagem — Ficar apreensivo com o voo dias antes de embarcar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Flight Nerves — Anchor on \"Uncomfortable ≠ Unsafe\" + Jell-O Physics + Unclenched Hands",
      "D": "Aviation psychology & pilot coaching emphasize that air at 500 mph acts like dense Jell-O supporting the wings—turbulence is simply bumpy pavement in the sky, uncomfortable for passengers yet routine for aircraft engineered for far greater loads.",
      "S": "\"Turbulence is uncomfortable, not unsafe. Like a boat on choppy water or a car on gravel, the air is firmly holding the wings.\"",
      "L": [
        "Open your palms face-up on your lap (unclenching armrests signals physical safety to your amygdala).",
        "Watch the flight attendants calmly pouring coffee or chatting—they know normal bumps instinctively.",
        "Put on downloaded familiar comfort audio/video and try writing your name with your non-dominant hand during bumps to occupy working memory."
      ]
    },
    "ko": {
      "T": "비행 긴장 높음 — \"불편함 ≠ 위험\" 사실 앵커 + 젤리 공기 원리 + 손바닥 펴기를 쓰세요",
      "D": "항공 심리학·파일럿 코칭에 따르면 시속 800km에서 공기는 날개를 단단히 받치는 젤리처럼 작용합니다. 난기류는 하늘의 울퉁불퉁한 도로일 뿐 승객에게 불편할지언정 기체에는 일상적인 구간입니다.",
      "S": "\"난기류는 불편할 뿐 위험하지 않다. 물결 위 배나 자갈길 위 자동차처럼 두꺼운 공기가 날개를 단단히 받치고 있다.\"",
      "L": [
        "팔걸이에서 손을 떼고 무릎 위에 손바닥을 펴 올려 두세요(근육 이완이 뇌에 안전 신호를 보냅니다).",
        "승무원들의 평소처럼 침착한 표정과 움직임을 기준 앵커로 삼으세요.",
        "오프라인 저장한 익숙한 영상·음악을 켜고, 흔들릴 땐 왼손(비주손)으로 이름을 써 보며 주의력을 전환하세요."
      ]
    },
    "zh": {
      "T": "高乘机紧张度——抓牢“不舒服≠不安全” + 果冻空气物理学 + 松开双手掌心朝上",
      "D": "航空心理学与机长辅导反复解释：在时速500英里下，空气对机翼的托举力就跟紧实的“果冻”一样厚实！颠簸不过像开车压过碎石路面一样让乘客觉得不舒服，对远超此载荷设计的现代客机只是家常便饭。",
      "S": "“颠簸只是不舒服，绝不是不安全。就像小船过碎浪或汽车走石子路，厚实的空气稳稳托着机翼。”",
      "L": [
        "主动摊开双手掌心向上轻轻搭在膝盖上（松开死抓扶手的拳头就是在向杏仁核发送安全信号）",
        "看看过道里正从容倒咖啡或闲聊的空乘乘务员——他们凭借本能最懂什么叫日常小波纹",
        "遇颠簸时立刻戴上预下载的熟悉舒缓音频/视频，并用非惯用手写自己名字占用工作记忆焦虑通道"
      ]
    },
    "ja": {
      "T": "空の緊張度高め——「不快≠危険」＋ゼリーの物理＋手のひら上向きリラックスへ",
      "D": "航空心理学とパイロットコーチングでは、時速約800kmで飛ぶ翼にとって周囲の空気は「固めたゼリー」のように密に機体を支えていると説明されます。乱気流は危険ではなく空の砂利道にすぎません。",
      "S": "「乱気流は不快なだけで、危険ではない。波の上の船や砂利道上の車と同じで、空気はしっかりと翼を支えている。」",
      "L": [
        "肘掛けを握るのをやめ、両手のひらを上に向けて太ももの上に開く（身体から扁桃体へ安全信号を送る）",
        "通路で平然とコーヒーを注いだり会話したりしている客室乗務員の落ち着いた表情を見る",
        "揺れている間は保存しておいたお気に入りの音声・動画を流し、利き手と反対の手で自分の名前を書いて注意をそらす"
      ]
    },
    "de": {
      "T": "Hohe Flugnervosität — „Unangenehm ≠ unsicher“ + Götterspeise-Physik + lockere Hände",
      "D": "Flugpsychologie und Piloten betonen: Bei 800 km/h wirkt Luft unter den Tragflächen so dicht und tragend wie feste Götterspeise. Turbulenzen sind schlicht Holperstraßen am Himmel — unangenehm, aber Routine für das Flugzeug.",
      "S": "„Turbulenzen sind unangenehm, nicht unsicher. Wie ein Boot auf kleinen Wellen oder ein Auto auf Schotter trägt die Luft die Flügel fest.“",
      "L": [
        "Handflächen geöffnet nach oben auf den Schoß legen (nicht an die Armlehne krallen — Signal an die Amygdala)",
        "Schau ruhig zu den Flugbegleiterinnen, wie entspannt sie plaudern oder Kaffee einschenken",
        "Vertraute Offline-Audio/Videos starten und während der Wackler deinen Namen mit der schwachen Hand schreiben"
      ]
    },
    "fr": {
      "T": "Forte anxiété en vol — « Inconfortable ≠ dangereux » + physique de l’air + mains ouvertes",
      "D": "La psychologie aéronautique rappelle qu’à 850 km/h, l’air soutient les ailes aussi fermement qu’un bloc de gélatine dense. Les turbulences sont de simples pavés dans le ciel, routiniers pour la structure.",
      "S": "« Les turbulences sont inconfortables, pas dangereuses : comme un bateau sur du clapot ou une voiture sur gravier, l’air porte fermement les ailes. »",
      "L": [
        "Ouvrir les paumes vers le haut sur vos cuisses (relâcher les accoudoirs envoie un signal de sécurité à l’amygdale)",
        "Observer le calme des hôtesses et stewards servant calmement boissons ou discussions",
        "Lancer un contenu familier téléchargé et tracer votre nom de la main non dominante durant les secousses"
      ]
    },
    "es": {
      "T": "Nervios intensos — Repite \"Incómodo ≠ Peligroso\" + física de gelatina + manos abiertas",
      "D": "La psicología aeronáutica recuerda que el aire a 800 km/h sostiene las alas con la densidad de una gelatina espesa: la turbulencia es asfalto irregular en el cielo, molesta al cuerpo pero rutinaria para la estructura.",
      "S": "\"La turbulencia es incómoda, no insegura. Igual que un barco en agua picada o un auto en empedrado, el aire sostiene firmes las alas.\"",
      "L": [
        "Coloca las palmas abiertas hacia arriba sobre las piernas (soltar el reposabrazos envía señal física de seguridad).",
        "Observa a la tripulación servir bebidas o charlar con naturalidad: distinguen al instante lo normal.",
        "Pon tu audio offline favorito y prueba escribir tu nombre con la mano no dominante durante baches."
      ]
    },
    "pt": {
      "T": "Nervos altos no voo — Ancore em \"Desconfortável ≠ Perigoso\" + física da gelatina + mãos abertas",
      "D": "A psicologia aeronáutica explica que o ar a 800 km/h sustenta as asas quase como gelatina densa: turbulência é só estrada esburacada no ar — desconfortável, porém rotineira para o projeto do avião.",
      "S": "\"Turbulência é desconfortável, não insegura. Como um barco em mar mexido ou carro em paralelepípedo, o ar sustenta firme as asas.\"",
      "L": [
        "Abra as palmas para cima sobre as coxas (soltar o braço da poltrona sinaliza segurança à amígdala).",
        "Observe os comissários conversando ou servindo tranquilos — o corpo deles conhece movimentos normais.",
        "Coloque áudio offline confortável e tente escrever seu nome com a outra mão durante sacudidas para ocupar a memória."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Flight Jitters — Pre-Download Comfort Media & Choose Wing/Aisle Seat",
      "D": "Seats directly over the wings experience the least pivot motion, and familiar audio smooths takeoff.",
      "S": "\"Bumps pass in minutes; my seatbelt and breath keep me steady.\"",
      "L": [
        "Choose a seat over the wings (minimal pitch) or aisle for extra breathing space.",
        "Skip pre-flight coffee/alcohol that amplify heart rate.",
        "Sip cold water slowly during climb and descent."
      ]
    },
    "ko": {
      "T": "중간 비행 긴장 — 날개 부근·통로 좌석 선택과 오프라인 안정 콘텐츠가 효과적입니다",
      "D": "날개 위 좌석은 흔들림 체감이 가장 적고, 익숙한 오디오가 이륙 소음 긴장을 크게 낮춰 줍니다.",
      "S": "\"흔들림은 몇 분이면 지나간다. 안전벨트와 느린 호흡이 나를 단단히 잡아준다.\"",
      "L": [
        "체감 흔들림이 가장 적은 날개 위 좌석이나 답답함이 덜한 통로석을 골라 보세요.",
        "탑승 전 심박을 올리는 과도한 카페인·알코올은 피하세요.",
        "이착륙 중에는 시원한 물을 조금씩 천천히 마셔 보세요."
      ]
    },
    "zh": {
      "T": "轻中度飞行小紧张——预先缓存喜爱音视频 + 选机翼上方或过道位",
      "D": "机翼正上方的座位物理俯仰晃动最小，配上耳熟的音频能让起飞爬升平稳得多。",
      "S": "“气流小浪几分钟就过；安全带和舒缓呼吸稳稳陪着我。”",
      "L": [
        "值机时尽量选正对机翼上方的窗/过道位（全舱最稳支点且出入透气自在）",
        "登机前特意跳过浓咖啡或酒精，以免人为放大心跳速率",
        "起飞爬升与降落时手边留冰水小口慢咽保持放松"
      ]
    },
    "ja": {
      "T": "中程度のフライト緊張——事前の安心メディア保存＋翼の上・通路側席を選ぶ",
      "D": "主翼の真上の座席はシーソーの支点にあたり揺れ幅が最も小さく、聞き慣れた音が離陸を和らげます。",
      "S": "「揺れは数分で通り過ぎる。シートベルトとゆっくりした呼吸が私を支えている。」",
      "L": [
        "座席指定では揺れが最も少ない主翼付近または開放感のある通路側を選ぶ",
        "搭乗前のカフェイン・アルコールを控えて心拍の上昇を防ぐ",
        "上昇中や降下中は冷たい水を少しずつ口に含んで落ち着かせる"
      ]
    },
    "de": {
      "T": "Moderates Flugkribbeln — Medien vorladen & Flügel-/Gangplatz wählen",
      "D": "Plätze direkt über den Tragflächen bewegen sich physikalisch am wenigsten; vertraute Stimmen glätten den Start.",
      "S": "„Wackler ziehen in Minuten vorbei; Gurt und ruhiger Atem halten mich sicher.“",
      "L": [
        "Sitz über den Tragflächen (geringste Bewegung) oder am Gang für mehr Luft wählen",
        "Vor dem Flug auf extra Kaffee oder Alkohol verzichten",
        "Bei Steig- und Sinkflug langsam kühles Wasser trinken"
      ]
    },
    "fr": {
      "T": "Trac modéré — Téléchargez vos contenus & choisissez aile ou couloir",
      "D": "Les sièges au-dessus des ailes subissent le moins d’amplitude ; une voix familière adoucit le décollage.",
      "S": "« Les secousses passent en quelques minutes ; ma ceinture et mon souffle me gardent posé. »",
      "L": [
        "Choisir un siège au niveau des ailes (pivot le plus stable) ou côté couloir",
        "Éviter café ou alcool avant l’embarquement pour ne pas accélérer le pouls",
        "Boire de l’eau fraîche par petites gorgées au décollage et à l’atterrissage"
      ]
    },
    "es": {
      "T": "Nervios moderados — Descarga media tranquila y elige asiento sobre el ala o pasillo",
      "D": "Los asientos justo sobre las alas sienten menos cabeceo y el audio conocido suaviza el despegue.",
      "S": "\"Los baches pasan en minutos; el cinturón y mi respiración me sostienen estable.\"",
      "L": [
        "Elige fila sobre las alas (menor oscilación) o pasillo para más aire.",
        "Evita café o alcohol justo antes de embarcar si aceleran tu pulso.",
        "Bebe sorbos de agua fría durante ascenso y descenso."
      ]
    },
    "pt": {
      "T": "Apreensão leve — Baixe mídia calma antes e escolha assento na asa ou corredor",
      "D": "Poltronas na altura das asas balançam menos e um áudio familiar suaviza a decolagem.",
      "S": "\"Sacudidas passam em minutos; meu cinto e minha respiração mantêm calma.\"",
      "L": [
        "Prefira assento sobre a asa (menor inclinação) ou corredor para sensação de espaço.",
        "Evite café forte ou álcool antes de voar se acelerarem seu coração.",
        "Tome goles lentos de água fria na subida e descida."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Flyer — Calm Routine & Smooth Travel Habits",
      "D": "You handle cabin sensations calmly; keep enjoying smooth, well-paced travel.",
      "S": "\"Air travel is my quiet offline reading and rest window.\"",
      "L": [
        "Stay hydrated across long flights.",
        "Stretch calves lightly in the aisle when signs are off.",
        "Enjoy offline books or podcasts in peace."
      ]
    },
    "ko": {
      "T": "여유로운 비행 리듬 — 차분하고 안정적인 여행 습관을 갖고 있습니다",
      "D": "기내 감각과 환경 변화를 침착하게 받아들이고 있습니다. 편안한 여정을 즐기세요.",
      "S": "\"비행 시간은 알림 없이 온전히 쉬고 읽는 나만의 오프라인 휴식처다.\"",
      "L": [
        "장거리 비행 중 수분을 충분히 보충하세요.",
        "좌석 벨트 등이 꺼지면 가볍게 종아리를 스트레칭하세요.",
        "오프라인 독서와 휴식을 여유롭게 즐기세요."
      ]
    },
    "zh": {
      "T": "淡定平稳飞行者——舒适优雅的空中离线时光",
      "D": "你早已把机舱里的各种动静接纳为日常旅行节奏。尽情享受这段无弹窗打扰的空中阅读小憩吧。",
      "S": "“长途飞行恰好是我难得的离线读书与安心歇息时间。”",
      "L": [
        "长途航班全程记得定时多喝温水保湿",
        "亮起走动允许灯时站起来在过道轻柔活动下小腿肌肉",
        "戴着耳机静静听完一本好书或几集喜欢的播客"
      ]
    },
    "ja": {
      "T": "落ち着いた空の旅人——穏やかで快適なフライト習慣",
      "D": "機内の音や揺れを自然に受け流せています。電波のない静かな読書と休息時間を存分に楽しんでください。",
      "S": "「フライトは、通知に邪魔されず本と休息を味わえる貴重なオフライン時間。」",
      "L": [
        "長距離フライト中はこまめな水分補給を保つ",
        "ベルト着用サインが消えたら通路で軽くふくらはぎを伸ばす",
        "オフラインの本やポッドキャストをゆっくり満喫する"
      ]
    },
    "de": {
      "T": "Entspannter Vielflieger — ruhige Routine über den Wolken",
      "D": "Kabinengeräusche lassen dich gelassen; genieße diese seltene Zeit ohne ständige Nachrichten.",
      "S": "„Flugzeit ist meine ruhige Offline-Lese- und Ausruhzeit.“",
      "L": [
        "Auf langen Flügen regelmäßig Wasser trinken",
        "Bei ausgeschaltetem Anschnallzeichen im Gang kurz die Waden dehnen",
        "Offline-Bücher oder Podcasts in aller Ruhe genießen"
      ]
    },
    "fr": {
      "T": "Voyageur serein — belle aisance en vol",
      "D": "Les sensations en cabine vous laissent paisible ; savourez cette parenthèse hors connexion.",
      "S": "« Le vol est ma précieuse fenêtre calme de lecture et de repos hors ligne. »",
      "L": [
        "Bien rester hydraté tout au long des vols longs",
        "Étirer doucement les mollets dans l’allée quand le signal est éteint",
        "Profiter tranquillement de livres ou podcasts téléchargés"
      ]
    },
    "es": {
      "T": "Viajero sereno — Rutina tranquila en cabina",
      "D": "Manejas los cambios del vuelo con calma y ritmo constante.",
      "S": "\"Volar es mi franja tranquila de lectura y descanso sin conexión.\"",
      "L": [
        "Hidrátate bien en vuelos largos.",
        "Estira pantorrillas en el pasillo cuando la señal esté apagada.",
        "Disfruta libros o pódcast descargados en paz."
      ]
    },
    "pt": {
      "T": "Passageiro tranquilo — Boa rotina de voo",
      "D": "Você lida com naturalidade com os movimentos e sons da cabine.",
      "S": "\"Voar é minha janela calma offline para leitura e descanso.\"",
      "L": [
        "Mantenha-se hidratado em voos longos.",
        "Alongue as panturrilhas no corredor com o sinal desligado.",
        "Curta livros ou podcasts baixados em paz."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_flying_turbulence_calm_v1";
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
      window.gtag('event', "flying_turbulence_calm_complete", {
        tool_slug: "flying-turbulence-calm-protocol",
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
      var shareUrl = "https://dopabrain.com/portal/tools/flying-turbulence-calm-protocol.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "flying-turbulence-calm-protocol",
        filename: "dopabrain-flying-turbulence-calm-protocol-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
        accent2: "#8b5cf6"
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
