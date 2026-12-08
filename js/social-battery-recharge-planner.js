/* Social Battery & Introvert / HSP Recharge Calculator
 * 100% client-side, deterministic, privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Social Battery & Introvert / HSP Recharge Calculator | DopaBrain",
    "metaDesc": "Free 12-language Social Battery Calculator for introverts and HSPs. Measure remaining social energy, calculate solitude recharge minutes, and get a polite exit script.",
    "skip": "Skip to Social Battery Calculator",
    "back": "← Tools Catalog",
    "langLabel": "Language:",
    "kicker": "INTROVERT & HSP ENERGY LAB",
    "heroTitle": "Social Battery & Recharge Calculator",
    "heroLead": "Check your live Social Battery percentage after meetings, crowds, or masking — and get an instant solitude recharge plan, polite early-exit script, and 1080×1920 Story Card.",
    "chip1": "6 Social Drainers",
    "chip2": "Polite Exit Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • TEMPERAMENT & TODAY'S DRAINERS",
    "step1Title": "What drained your social energy today?",
    "step1Sub": "Choose your baseline temperament, then tap every social or sensory drainer you experienced today.",
    "tempLabel": "Your Social Energy Baseline:",
    "calcBtn": "Calculate My Social Battery",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR SOCIAL BATTERY & RECHARGE PLAN",
    "meterBat": "Remaining Social Battery",
    "meterRec": "Recommended Quiet Recharge",
    "menuTitle": "3-Step Low-Input Decompression Menu",
    "exitTitle": "Warm, Guilt-Free Early-Exit Script",
    "storyBtn": "Save 1080×1920 Battery Card (PNG)",
    "copyBtn": "Copy Exit Script",
    "shareBtn": "Share Tool",
    "bridgeSensoryTitle": "5-Minute Sensory Reset",
    "bridgeSensoryDesc": "Lower noise, light, and overstimulation with a timed pocket plan.",
    "bridgeBoundaryTitle": "Boundary Script Generator",
    "bridgeBoundaryDesc": "Decline extra plans clearly without over-explaining or guilt.",
    "bridgeWotTitle": "Window of Tolerance Check",
    "bridgeWotDesc": "Check nervous-system arousal and launch a 60s vagal reset.",
    "refTitle": "Scientific Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer",
    "discText": "This social energy calculator is a recreational self-awareness and sensory-pacing aid, not a clinical assessment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Need to decline tonight's extra plan?",
    "stickySub": "Generate a warm, guilt-free boundary script in 10 seconds",
    "stickyBtn": "Boundary Scripts →",
    "copied": "Polite exit script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 Social Battery Card saved!",
    "tIntro": "Introvert / HSP",
    "tAmbi": "Ambivert",
    "tExtra": "Extravert (Overextended)",
    "minSuffix": " min",
    "minShort": "m"
  },
  "ko": {
    "title": "사회적 배터리 & 내향인·HSP 충전 계산기 | DopaBrain",
    "metaDesc": "회의·모임·눈치 보기 후 남은 사회적 배터리(%)와 필요한 혼자만의 충전 시간, 죄책감 없이 먼저 귀가하는 정중한 멘트를 즉시 계산하세요.",
    "skip": "사회적 배터리 계산기로 이동",
    "back": "← 도구 목록",
    "langLabel": "언어:",
    "kicker": "내향인·HSP 에너지 보호 랩",
    "heroTitle": "사회적 배터리 & 혼자만의 충전 계산기",
    "heroLead": "회의·인파·눈치 보기를 겪고 난 뒤 지금 내 사회적 배터리 잔량(%)을 점검하고, 필요한 고요한 회복 시간과 죄책감 없는 정중한 조기 귀가 멘트를 바로 받아보세요.",
    "chip1": "6가지 소모 요인",
    "chip2": "정중한 귀가 스크립트",
    "chip3": "100% 브라우저 로컬",
    "step1Badge": "1단계 • 기질 선택 및 오늘의 소모 요인",
    "step1Title": "오늘 나의 사회적 에너지를 소모시킨 요인은 무엇인가요?",
    "step1Sub": "평소 에너지 기질을 고른 뒤, 오늘 겪은 사회적·감각적 소모 요인을 모두 탭하세요.",
    "tempLabel": "나의 사회적 에너지 기질 기준선:",
    "calcBtn": "남은 사회적 배터리 계산하기",
    "resetBtn": "초기화",
    "resultBadge": "2단계 • 나의 사회적 배터리 잔량 & 회복 처방",
    "meterBat": "남은 사회적 배터리",
    "meterRec": "권장 저자극 혼자 시간",
    "menuTitle": "3단계 저자극 감각 회복 루틴",
    "exitTitle": "따뜻하고 죄책감 없는 조기 귀가·거절 멘트",
    "storyBtn": "1080×1920 배터리 카드 저장 (PNG)",
    "copyBtn": "멘트 복사",
    "shareBtn": "도구 공유",
    "bridgeSensoryTitle": "5분 감각 과부하 리셋",
    "bridgeSensoryDesc": "빛·소음·자극 과부하를 5분 타이머 루틴으로 빠르게 낮춥니다.",
    "bridgeBoundaryTitle": "거절·경계선 멘트 생성기",
    "bridgeBoundaryDesc": "구구절절 변명하지 않고 정중히 추가 약속을 거절하세요.",
    "bridgeWotTitle": "내성 창(Window of Tolerance)",
    "bridgeWotDesc": "자율신경 각성도를 확인하고 60초 미주신경 호흡을 시작합니다.",
    "refTitle": "심리학 및 HSP 연구 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 사회적 에너지 계산기는 자기이해와 감각 조절을 돕는 참고 도구이며 전문 의학 진단이 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "stickyTitle": "오늘 밤 추가 약속을 정중히 거절해야 하나요?",
    "stickySub": "10초 만에 부담 없는 경계선 거절 멘트를 생성해 보세요",
    "stickyBtn": "경계선 멘트 →",
    "copied": "정중한 귀가 멘트가 복사되었습니다!",
    "shared": "도구 링크가 복사되었습니다!",
    "savedCard": "1080×1920 사회적 배터리 카드를 저장했습니다!",
    "tIntro": "내향인 / 고감각인(HSP)",
    "tAmbi": "양향인(앰비버트)",
    "tExtra": "외향인(무리한 날)",
    "minSuffix": "분",
    "minShort": "분"
  },
  "zh": {
    "title": "社交电量与内向者/HSP 充电计算器 | DopaBrain",
    "metaDesc": "免费12语言社交电量计算器（内向者/高敏感人群 HSP）。实时测算剩余社交电量、所需独处恢复分钟数，并生成体面不内疚的提前离场话术。",
    "skip": "跳至社交电量计算器",
    "back": "← 工具目录",
    "langLabel": "语言：",
    "kicker": "内向者与高敏感人群能量实验室",
    "heroTitle": "社交电量与独处充电计算器",
    "heroLead": "在会议、人群或长期伪装配合之后，即时查看你当下的社交电量百分比、定制独处静养方案，以及温和无内疚的提前退场话术。",
    "chip1": "6类社交耗电源",
    "chip2": "体面退场话术",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 气质基线与今日耗电源",
    "step1Title": "今天是什么消耗了你的社交能量？",
    "step1Sub": "先选择你的基础社交气质，再点选今天经历过的所有社交或感官耗电源。",
    "tempLabel": "你的社交能量基线：",
    "calcBtn": "计算我的社交电量",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的社交电量与独处回血方案",
    "meterBat": "剩余社交电量",
    "meterRec": "建议安静充电时长",
    "menuTitle": "3 步低输入感官减压菜单",
    "exitTitle": "温和、无内疚感的提前退场话术",
    "storyBtn": "保存 1080×1920 电量卡片 (PNG)",
    "copyBtn": "复制退场话术",
    "shareBtn": "分享工具",
    "bridgeSensoryTitle": "5 分钟感官重启",
    "bridgeSensoryDesc": "用定时袖珍计划迅速降低噪音、光线与过度刺激。",
    "bridgeBoundaryTitle": "边界话术生成器",
    "bridgeBoundaryDesc": "不过度解释、不内疚地清晰婉拒额外安排。",
    "bridgeWotTitle": "情绪耐受窗口自检",
    "bridgeWotDesc": "检查神经唤醒状态并开启 60 秒迷走神经重置。",
    "refTitle": "科学框架与参考文献",
    "discTitle": "编辑与自我反思声明",
    "discText": "本社交能量计算器仅供自我觉察与感官节奏管理之用，不构成临床评估。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "stickyTitle": "需要婉拒今晚额外的社交邀请吗？",
    "stickySub": "10 秒生成温和而不带负罪感的边界表达话术",
    "stickyBtn": "边界话术 →",
    "copied": "已复制体面退场话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 社交电量卡片！",
    "tIntro": "内向者 / 高敏感 (HSP)",
    "tAmbi": "中间性格",
    "tExtra": "外向者（超负荷状态）",
    "minSuffix": " 分钟",
    "minShort": "分"
  },
  "ja": {
    "title": "ソーシャルバッテリー＆内向型・HSP充電計算機 | DopaBrain",
    "metaDesc": "無料12言語の内向型・HSP向けソーシャルバッテリー計算機。残りの対人エネルギー(%)、必要なひとり回復時間、罪悪感のない早退フレーズをすぐ算出します。",
    "skip": "ソーシャルバッテリー計算機へ",
    "back": "← ツール一覧",
    "langLabel": "言語:",
    "kicker": "内向型＆HSPエネルギーラボ",
    "heroTitle": "ソーシャルバッテリー＆充電計算機",
    "heroLead": "会議・人混み・気遣いのあとに残った対人バッテリー残量（%）を確認し、ひとり回復プランと角が立たない丁寧な早退フレーズをすぐ受け取れます。",
    "chip1": "6つの消耗要因",
    "chip2": "丁寧な早退フレーズ",
    "chip3": "100% ローカル保護",
    "step1Badge": "ステップ 1 • 気質タイプと今日の消耗要因",
    "step1Title": "今日、あなたの対人エネルギーを削ったものは何ですか？",
    "step1Sub": "ベースとなる気質を選び、今日経験した対人・感覚の消耗項目をタップしてください。",
    "tempLabel": "あなたの対人エネルギー基準：",
    "calcBtn": "ソーシャルバッテリーを計算",
    "resetBtn": "リセット",
    "resultBadge": "ステップ 2 • バッテリー残量＆充電プラン",
    "meterBat": "残りの対人バッテリー",
    "meterRec": "おすすめの静かな回復時間",
    "menuTitle": "3ステップ低刺激リラックスメニュー",
    "exitTitle": "温かく罪悪感のない早退スクリプト",
    "storyBtn": "1080×1920 バッテリーカード保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "bridgeSensoryTitle": "5分間 感覚オーバーロードリセット",
    "bridgeSensoryDesc": "タイマー付きプランで光・音・情報過多を素早く落ち着かせます。",
    "bridgeBoundaryTitle": "バウンダリー言葉ジェネレーター",
    "bridgeBoundaryDesc": "言い訳しすぎず丁寧に誘いを断るフレーズを作成。",
    "bridgeWotTitle": "耐性の窓チェック",
    "bridgeWotDesc": "自律神経の覚醒度を確認し60秒の迷走神経リセットへ。",
    "refTitle": "科学的フレームワーク＆参考文献",
    "discTitle": "編集・自己省察に関する免責事項",
    "discText": "本計算機は自己理解と感覚ペース配分のための補助ツールであり、医療上の臨床評価ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "stickyTitle": "今夜の追加の予定を丁寧に断りたいですか？",
    "stickySub": "10秒で罪悪感のない境界線フレーズを作成できます",
    "stickyBtn": "断り方フレーズ →",
    "copied": "丁寧な早退フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 バッテリーカードを保存しました！",
    "tIntro": "内向型 / HSP",
    "tAmbi": "両向型（アンビバート）",
    "tExtra": "外向型（頑張りすぎの日）",
    "minSuffix": "分",
    "minShort": "分"
  },
  "de": {
    "title": "Social Battery & Introvertierte / HSP Lade-Rechner | DopaBrain",
    "metaDesc": "Kostenloser 12-sprachiger Social-Battery-Rechner für Introvertierte & HSPs. Miss deine verbleibende Energie, berechne Ruheminuten & erhalte höfliche Abschiedssätze.",
    "skip": "Zum Social-Battery-Rechner",
    "back": "← Tool-Katalog",
    "langLabel": "Sprache:",
    "kicker": "INTROVERTIERTEN- & HSP-ENERGIELABOR",
    "heroTitle": "Social Battery & Auflade-Rechner",
    "heroLead": "Prüfe deine aktuelle Social-Battery-Quote nach Meetings, Menschenmengen oder Masking — mit sofortigem Ruheplan, höflichem Ausstiegssatz und 1080×1920 Story Card.",
    "chip1": "6 Energiefresser",
    "chip2": "Höfliche Abschiedssätze",
    "chip3": "100 % lokal & privat",
    "step1Badge": "SCHRITT 1 • TEMPERAMENT & HEUTIGE BELASTUNGEN",
    "step1Title": "Was hat heute deine soziale Energie geleert?",
    "step1Sub": "Wähle dein Grundtemperament und tippe jeden sozialen oder sensorischen Stressfaktor von heute an.",
    "tempLabel": "Deine soziale Energie-Basis:",
    "calcBtn": "Meine Social Battery berechnen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN SOCIAL-BATTERY- & RUHEPLAN",
    "meterBat": "Verbleibende Social Battery",
    "meterRec": "Empfohlene ruhige Ladezeit",
    "menuTitle": "3-Schritte-Reizreduktions-Menü",
    "exitTitle": "Warmer, schuldfreier Früh-Ausstiegssatz",
    "storyBtn": "1080×1920 Akku-Karte speichern (PNG)",
    "copyBtn": "Abschiedssatz kopieren",
    "shareBtn": "Tool teilen",
    "bridgeSensoryTitle": "5-Minuten-Sinnes-Reset",
    "bridgeSensoryDesc": "Senke Lärm, Licht und Überreizung mit einem kurzen Timer-Plan.",
    "bridgeBoundaryTitle": "Grenzen-Skript-Generator",
    "bridgeBoundaryDesc": "Sage Zusatzpläne klar ab, ohne dich endlos zu rechtfertigen.",
    "bridgeWotTitle": "Window-of-Tolerance-Check",
    "bridgeWotDesc": "Prüfe deine Nervenaktivierung und starte einen 60s-Vagus-Reset.",
    "refTitle": "Wissenschaftliche Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion",
    "discText": "Dieser Rechner dient der Selbstwahrnehmung und Reizsteuerung im Alltag und ersetzt keine klinische Beurteilung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "stickyTitle": "Musst du einen zusätzlichen Plan heute Abend absagen?",
    "stickySub": "Erstelle in 10 Sekunden eine herzliche, schuldfreie Absage",
    "stickyBtn": "Grenzen-Skripte →",
    "copied": "Höflichen Abschiedssatz kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 Social-Battery-Karte gespeichert!",
    "tIntro": "Introvertiert / HSP",
    "tAmbi": "Ambivertiert",
    "tExtra": "Extravertiert (überfordert)",
    "minSuffix": " Min",
    "minShort": "m"
  },
  "fr": {
    "title": "Calculateur Batterie Sociale & Recharge Introvertis / HSP | DopaBrain",
    "metaDesc": "Calculateur gratuit en 12 langues pour introvertis et hypersensibles (HSP). Mesurez votre énergie sociale restante, le temps de solitude requis et obtenez une phrase de départ polie.",
    "skip": "Aller au calculateur",
    "back": "← Catalogue d’outils",
    "langLabel": "Langue :",
    "kicker": "LABO ÉNERGIE INTROVERTIS & HSP",
    "heroTitle": "Calculateur de Batterie Sociale",
    "heroLead": "Vérifiez votre pourcentage d’énergie sociale après réunions, foule ou suradaptation — avec plan de solitude, phrase de sortie élégante et carte Story 1080×1920.",
    "chip1": "6 sources de fatigue",
    "chip2": "Phrases de sortie polies",
    "chip3": "100 % privé (local)",
    "step1Badge": "ÉTAPE 1 • TEMPÉRAMENT & SOURCES DU JOUR",
    "step1Title": "Qu’est-ce qui a vidé votre énergie sociale aujourd’hui ?",
    "step1Sub": "Choisissez votre profil de base, puis touchez chaque facteur social ou sensoriel vécu aujourd’hui.",
    "tempLabel": "Votre base d’énergie sociale :",
    "calcBtn": "Calculer ma Batterie Sociale",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE NIVEAU & PLAN DE RECHARGE",
    "meterBat": "Batterie sociale restante",
    "meterRec": "Recharge calme conseillée",
    "menuTitle": "Menu de décompression douce en 3 étapes",
    "exitTitle": "Phrase chaleureuse de départ anticipé sans culpabilité",
    "storyBtn": "Enregistrer carte Batterie 1080×1920 (PNG)",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager l’outil",
    "bridgeSensoryTitle": "Reset Sensoriel 5 Minutes",
    "bridgeSensoryDesc": "Réduisez bruit, lumière et surstimulation avec un plan minuté.",
    "bridgeBoundaryTitle": "Générateur de Limites",
    "bridgeBoundaryDesc": "Déclinez un ajout d’agenda clairement sans vous sur-justifier.",
    "bridgeWotTitle": "Bilan Fenêtre de Tolérance",
    "bridgeWotDesc": "Vérifiez votre état nerveux et lancez un reset vagal de 60s.",
    "refTitle": "Cadres scientifiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion",
    "discText": "Ce calculateur d’énergie sociale est une aide ludique à l’écoute sensorielle, non une évaluation clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "stickyTitle": "Besoin de décliner une sortie supplémentaire ce soir ?",
    "stickySub": "Générez une limite douce et claire en 10 secondes",
    "stickyBtn": "Scripts de limites →",
    "copied": "Phrase de sortie polie copiée !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte Batterie Sociale 1080×1920 enregistrée !",
    "tIntro": "Introverti / HSP",
    "tAmbi": "Ambiverti",
    "tExtra": "Extraverti (saturé)",
    "minSuffix": " min",
    "minShort": "m"
  },
  "es": {
    "title": "Calculadora de Batería Social e Introversión / PAS | DopaBrain",
    "metaDesc": "Calculadora gratuita de batería social en 12 idiomas para introvertidos y PAS. Mide tu energía restante, minutos de recarga y copia un guion amable de salida.",
    "skip": "Ir a la calculadora de batería social",
    "back": "← Catálogo de herramientas",
    "langLabel": "Idioma:",
    "kicker": "LABORATORIO DE ENERGÍA INTROVERTIDA Y PAS",
    "heroTitle": "Calculadora de Batería Social",
    "heroLead": "Comprueba tu batería social real tras reuniones, ruido o masking social — y obtén minutos de recarga, guion amable para retirarte y tarjeta 1080×1920.",
    "chip1": "6 drenajes sociales",
    "chip2": "Guiones amables de salida",
    "chip3": "100% privado (local)",
    "step1Badge": "PASO 1 • TEMPERAMENTO Y DRENAJES DE HOY",
    "step1Title": "¿Qué consumió tu energía social hoy?",
    "step1Sub": "Elige tu línea base y toca cada desgaste social o sensorial que viviste hoy.",
    "tempLabel": "Tu línea base de energía social:",
    "calcBtn": "Calcular Mi Batería Social",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU BATERÍA SOCIAL Y PLAN DE RECARGA",
    "meterBat": "Batería Social Restante",
    "meterRec": "Recarga Silenciosa Recomendada",
    "menuTitle": "Menú de Descompresión de 3 Pasos",
    "exitTitle": "Guion Cálido para Salir Temprano Sin Culpa",
    "storyBtn": "Guardar Tarjeta de Batería 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir",
    "bridgeSensoryTitle": "Reset Sensorial de 5 Minutos",
    "bridgeSensoryDesc": "Reduce ruido, luz y sobrecarga con un plan breve.",
    "bridgeBoundaryTitle": "Generador de Límites Sanos",
    "bridgeBoundaryDesc": "Declina planes extra con claridad y sin justificarte de más.",
    "bridgeWotTitle": "Ventana de Tolerancia",
    "bridgeWotDesc": "Evalúa tu activación nerviosa y lanza un reset vagal de 60s.",
    "refTitle": "Marcos Científicos y Referencias",
    "discTitle": "Aviso de autorreflexión editorial",
    "discText": "Esta calculadora estima ritmo social y sensorial para autoconocimiento cotidiano; no constituye diagnóstico clínico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "stickyTitle": "¿Necesitas rechazar un plan extra esta noche?",
    "stickySub": "Crea un guion de límites cálido y sin culpa en 10 segundos",
    "stickyBtn": "Guiones de límites →",
    "copied": "¡Guion amable copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta de batería 1080×1920 guardada!",
    "tIntro": "Introvertido/a / PAS",
    "tAmbi": "Ambivertido/a",
    "tExtra": "Extrovertido/a (saturado/a)",
    "minSuffix": " min",
    "minShort": "m"
  },
  "pt": {
    "title": "Calculadora de Bateria Social e Introversão / PAS | DopaBrain",
    "metaDesc": "Calculadora gratuita de bateria social em 12 idiomas para introvertidos e pessoas altamente sensíveis. Veja sua energia restante, tempo de recarga e script educado de saída.",
    "skip": "Ir para a calculadora de bateria social",
    "back": "← Catálogo de Ferramentas",
    "langLabel": "Idioma:",
    "kicker": "LABORATÓRIO DE ENERGIA INTROVERTIDA E PAS",
    "heroTitle": "Calculadora de Bateria Social",
    "heroLead": "Veja sua porcentagem real de bateria social após reuniões, multidões ou masking — e receba um plano de recarga em silêncio, script educado de saída e card 1080×1920.",
    "chip1": "6 drenadores sociais",
    "chip2": "Scripts gentis de saída",
    "chip3": "100% privado (local)",
    "step1Badge": "PASSO 1 • TEMPERAMENTO E DRENADORES DE HOJE",
    "step1Title": "O que drenou sua energia social hoje?",
    "step1Sub": "Escolha sua base e toque em cada desgaste social ou sensorial vivido hoje.",
    "tempLabel": "Sua base de energia social:",
    "calcBtn": "Calcular Minha Bateria",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASSO 2 • SUA BATERIA SOCIAL E PLANO DE RECARGA",
    "meterBat": "Bateria Social Restante",
    "meterRec": "Recarga Silenciosa Recomendada",
    "menuTitle": "Menu de Descompressão em 3 Passos",
    "exitTitle": "Script Gentil para Sair Cedo Sem Culpa",
    "storyBtn": "Salvar Card de Bateria 1080×1920 (PNG)",
    "copyBtn": "Copiar Script",
    "shareBtn": "Compartilhar",
    "bridgeSensoryTitle": "Reset Sensorial de 5 Minutos",
    "bridgeSensoryDesc": "Abaixe ruído, luz e superestimulação com um plano rápido.",
    "bridgeBoundaryTitle": "Gerador de Scripts de Limites",
    "bridgeBoundaryDesc": "Recuse planos extras com clareza e sem se justificar demais.",
    "bridgeWotTitle": "Check Janela de Tolerância",
    "bridgeWotDesc": "Cheque sua ativação nervosa e faça um reset vagal de 60s.",
    "refTitle": "Referências Científicas",
    "discTitle": "Aviso de autorreflexão editorial",
    "discText": "Esta calculadora de energia social apoia o autoconhecimento e o ritmo sensorial; não é avaliação clínica.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "stickyTitle": "Precisa recusar um compromisso extra hoje à noite?",
    "stickySub": "Gere um script de limite acolhedor e sem culpa em 10 segundos",
    "stickyBtn": "Scripts de limites →",
    "copied": "Script educado copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card de bateria 1080×1920 salvo!",
    "tIntro": "Introvertido(a) / PAS",
    "tAmbi": "Ambivertido(a)",
    "tExtra": "Extrovertido(a) (esgotado)",
    "minSuffix": " min",
    "minShort": "m"
  },
  "ru": {
    "title": "Калькулятор социальной батареи (интроверты/HSP) | DopaBrain",
    "heroTitle": "Калькулятор социальной батареи",
    "calcBtn": "Рассчитать заряд",
    "back": "← Каталог"
  },
  "hi": {
    "title": "सोशल बैटरी और अंतर्मुखी / HSP रिचार्ज कैलकुलेटर | DopaBrain",
    "heroTitle": "सोशल बैटरी व रिचार्ज कैलकुलेटर",
    "calcBtn": "मेरी सोशल बैटरी गणना करें",
    "back": "← कैटलॉग"
  },
  "id": {
    "title": "Kalkulator Baterai Sosial Introvert & HSP | DopaBrain",
    "heroTitle": "Kalkulator Baterai Sosial",
    "calcBtn": "Hitung Baterai Sosial Saya",
    "back": "← Katalog Alat"
  },
  "tr": {
    "title": "Sosyal Pil ve İçe Dönük / HSP Şarj Hesaplayıcı | DopaBrain",
    "heroTitle": "Sosyal Pil ve Şarj Hesaplayıcı",
    "calcBtn": "Sosyal Pilimi Hesapla",
    "back": "← Katalog"
  }
};

  var DRAINERS = [
  {
    "id": "meetings",
    "cost": 16,
    "emoji": "💻",
    "en": {
      "name": "Back-to-Back Calls / Meetings",
      "sub": "Camera-on focus and rapid verbal turn-taking"
    },
    "ko": {
      "name": "연속 화상회의·미팅",
      "sub": "카메라 켠 상태의 연속 대화와 집중 소모"
    },
    "zh": {
      "name": "连轴转视频会与会议",
      "sub": "开着摄像头持续专注、高频轮流发言的消耗"
    },
    "ja": {
      "name": "連続オンライン会議・ミーティング",
      "sub": "カメラONでの集中と素早い会話のキャッチボール"
    },
    "de": {
      "name": "Direkt aufeinanderfolgende Calls / Meetings",
      "sub": "Fokus mit eingeschalteter Kamera und schnellem Sprechwechsel"
    },
    "fr": {
      "name": "Appels / Réunions enchaînées",
      "sub": "Concentration caméra allumée et tours de parole rapides"
    },
    "es": {
      "name": "Llamadas / reuniones seguidas",
      "sub": "Foco con cámara encendida y turnos rápidos de palabra"
    },
    "pt": {
      "name": "Chamadas / reuniões seguidas",
      "sub": "Foco de câmera ligada e trocas verbais rápidas"
    }
  },
  {
    "id": "crowds",
    "cost": 18,
    "emoji": "🏙️",
    "en": {
      "name": "Crowded / Noisy Environment",
      "sub": "Bright lights, overlapping voices, transit rush"
    },
    "ko": {
      "name": "시끄럽고 붐비는 공간",
      "sub": "강한 조명, 겹치는 소음, 혼잡한 이동"
    },
    "zh": {
      "name": "拥挤嘈杂环境",
      "sub": "刺眼灯光、多重人声叠加与拥挤通勤"
    },
    "ja": {
      "name": "混雑した騒がしい場所",
      "sub": "強い照明、重なり合う話し声、満員移動の刺激"
    },
    "de": {
      "name": "Volle / laute Umgebung",
      "sub": "Helles Licht, überlappende Stimmen, Gedränge"
    },
    "fr": {
      "name": "Environnement bruyant ou bondé",
      "sub": "Lumières fortes, voix superposées, bousculade"
    },
    "es": {
      "name": "Entorno ruidoso o concurrido",
      "sub": "Luces fuertes, voces superpuestas, trayectos llenos"
    },
    "pt": {
      "name": "Ambiente cheio ou barulhento",
      "sub": "Luzes fortes, várias vozes, transporte lotado"
    }
  },
  {
    "id": "smalltalk",
    "cost": 14,
    "emoji": "🗣️",
    "en": {
      "name": "Extended Small Talk",
      "sub": "Keeping polite surface conversation flowing"
    },
    "ko": {
      "name": "길어진 스몰토크·어색한 자리",
      "sub": "어색한 공백을 메우며 이어간 사교 대화"
    },
    "zh": {
      "name": "冗长的表面寒暄",
      "sub": "不断填补冷场、维持礼貌浅层闲聊的精力消耗"
    },
    "ja": {
      "name": "長時間の雑談・世間話",
      "sub": "気まずい沈黙を埋めるために続けた社交トーク"
    },
    "de": {
      "name": "Ausgedehnter Smalltalk",
      "sub": "Höfliche Oberflächengespräche am Laufen halten"
    },
    "fr": {
      "name": "Longue discussion superficielle",
      "sub": "Maintenir une conversation polie sans blanc"
    },
    "es": {
      "name": "Charla superficial prolongada",
      "sub": "Sostener conversación cortés y llenar silencios"
    },
    "pt": {
      "name": "Conversa fiada prolongada",
      "sub": "Sustentar papo social educado sem pausa"
    }
  },
  {
    "id": "masking",
    "cost": 22,
    "emoji": "🎭",
    "en": {
      "name": "Social Masking / People-Pleasing",
      "sub": "Monitoring tone, smiling through exhaustion"
    },
    "ko": {
      "name": "감정노동·눈치 보기·가면 쓰기",
      "sub": "피곤한데도 밝은 척 표정과 말투를 계속 관리함"
    },
    "zh": {
      "name": "社交面具 / 讨好配合",
      "sub": "明明疲惫却还要维持笑容与谨慎监控语气"
    },
    "ja": {
      "name": "社会的マスキング・気遣い疲れ",
      "sub": "疲れていても明るい表情と声色を演じ続けること"
    },
    "de": {
      "name": "Soziales Masking / People-Pleasing",
      "sub": "Tonfall kontrollieren und trotz Erschöpfung weiterlächeln"
    },
    "fr": {
      "name": "Masquage social / Suradaptation",
      "sub": "Contrôler son ton et sourire malgré l’épuisement"
    },
    "es": {
      "name": "Masking social / complacer",
      "sub": "Vigilar el tono y sonreír pese al cansancio"
    },
    "pt": {
      "name": "Masking social / agradar a todos",
      "sub": "Policiar o tom e sorrir mesmo exausto(a)"
    }
  },
  {
    "id": "interruptions",
    "cost": 12,
    "emoji": "🔔",
    "en": {
      "name": "Constant Pings & Interruptions",
      "sub": "Context switches with zero quiet buffer"
    },
    "ko": {
      "name": "끊임없는 알림과 흐름 방해",
      "sub": "메신저·호출로 혼자 집중할 틈이 없었음"
    },
    "zh": {
      "name": "消息提示音与频繁打断",
      "sub": "没有安静缓冲地带的频繁上下文切换"
    },
    "ja": {
      "name": "絶え間ない通知と割り込み",
      "sub": "メッセージや呼びかけで一人になる隙間がゼロ"
    },
    "de": {
      "name": "Ständige Pings & Unterbrechungen",
      "sub": "Kontextwechsel ohne jede ruhige Atempause"
    },
    "fr": {
      "name": "Notifications & interruptions constantes",
      "sub": "Changements de contexte sans sas de calme"
    },
    "es": {
      "name": "Notificaciones e interrupciones",
      "sub": "Cambios de contexto sin margen de silencio"
    },
    "pt": {
      "name": "Alertas e interrupções constantes",
      "sub": "Trocas de foco sem nenhum respiro silencioso"
    }
  },
  {
    "id": "venting",
    "cost": 16,
    "emoji": "🌧️",
    "en": {
      "name": "Absorbing Others' Heavy Emotions",
      "sub": "High empathy listening without decompression"
    },
    "ko": {
      "name": "타인의 감정·고민 떠안기",
      "sub": "높은 공감력으로 남의 불안을 고스란히 흡수함"
    },
    "zh": {
      "name": "吸收他人沉重情绪",
      "sub": "高共情倾听后缺少自我卸压缓冲"
    },
    "ja": {
      "name": "他人の重い感情を吸収",
      "sub": "高い共感力で相手の不安までそのまま受け止めてしまう"
    },
    "de": {
      "name": "Schwere Gefühle anderer aufnehmen",
      "sub": "Intensives empathisches Zuhören ohne Entlastung danach"
    },
    "fr": {
      "name": "Absorber les émotions lourdes d’autrui",
      "sub": "Écoute très empathique sans sas de décompression"
    },
    "es": {
      "name": "Absorber cargas emocionales ajenas",
      "sub": "Escuchar con alta empatía sin tiempo para descomprimir"
    },
    "pt": {
      "name": "Absorver desabafos pesados",
      "sub": "Escuta empática intensa sem tempo para descarregar"
    }
  }
];

  var TIER_COPY = {
  "critical": {
    "en": {
      "title": "Critical Battery — Immediate Low-Input Recovery",
      "desc": "Your sensory and social circuits are near empty. Pause non-urgent replies and claim uninterrupted low-stimulation quiet tonight.",
      "steps": [
        "10-Minute Sensory Cutoff: Switch on Do Not Disturb, dim lights, and sit without voices or screens for 10 minutes.",
        "Skip Social Scrolling: Feeds keep your social brain firing. Choose a warm shower, silence, brown noise, or paper reading instead.",
        "Buffer Tomorrow: Protect the first 60 minutes tomorrow morning with zero meetings or calls."
      ],
      "exit": "\"It was so good seeing everyone tonight! I'm heading out a bit early to recharge for tomorrow — thanks for a lovely evening and talk soon.\""
    },
    "ko": {
      "title": "배터리 위험 구간 — 즉시 저자극 휴식 모드",
      "desc": "사회적·감각적 과부하가 임계치에 도달했습니다. 오늘은 추가 약속이나 답장을 미루고 빛과 소리를 줄인 완전한 혼자만의 시간이 필요합니다.",
      "steps": [
        "즉시 10분 차단: 방해금지 모드를 켜고 조명을 낮춘 뒤, 이어폰·소음 없이 10분간 눈을 쉬게 하세요.",
        "스크롤 금지 원칙: SNS 피드는 뇌를 계속 사회적 비교 모드에 묶어둡니다. 따뜻한 샤워나 조용한 산책으로 전환하세요.",
        "내일 완충 여백: 내일 오전 첫 60분은 대화 없는 단독 작업으로 비워두세요."
      ],
      "exit": "\"오늘 함께해서 정말 반가웠어요! 저는 내일 컨디션 관리 때문에 먼저 들어가 쉬려고 해요. 조심히 들어가시고 조만간 또 봬요.\""
    },
    "zh": {
      "title": "电量危急区 — 立即开启低输入静养模式",
      "desc": "你的感官与社交回路已接近见底。今天请暂停非紧急回复，给自己一段光线柔和、无人声打扰的纯粹独处夜晚。",
      "steps": [
        "立刻 10 分钟感官断电：开启勿扰模式、调暗灯光，不听人声也不看屏幕静坐 10 分钟。",
        "跳过社交刷屏：信息流会让社交脑持续工作。换成热水澡、白/棕噪音或翻阅纸质书。",
        "明天留白缓冲：明早清醒后的前 60 分钟坚决不排会议或通话。"
      ],
      "exit": "“今晚和大家见面真开心！为了明天保持好状态，我先早一步回去充电休息啦，谢谢大家今晚的陪伴，回头聊！”"
    },
    "ja": {
      "title": "バッテリー危険域 — 今すぐ低刺激リカバリーへ",
      "desc": "感覚回路も対人回路もほぼ空っぽです。急ぎでない返信は明日に回し、光と音を落とした完全なひとり静養時間を確保しましょう。",
      "steps": [
        "今すぐ10分遮断：おやすみモードをONにし、照明を落として声も画面もなしで10分間目を休めます。",
        "SNSスクロール回避：タイムラインは社交脳を休ませません。温かいシャワー・無音・紙の本に切り替えましょう。",
        "明朝のバッファ確保：明日の最初の60分は打ち合わせや通話ゼロで守ってください。"
      ],
      "exit": "「今夜は皆さんに会えてとても嬉しかったです！明日に備えて少し早めに失礼しますね。楽しい時間をありがとうございました！」"
    },
    "de": {
      "title": "Kritischer Akkustand — Sofortige Reizpause einlegen",
      "desc": "Deine sozialen und sensorischen Speicher sind fast leer. Pausiere unwichtige Antworten und gönn dir heute Abend ungestörte reizarme Stille.",
      "steps": [
        "10-Minuten-Sinnespause: „Nicht stören“ aktivieren, Licht dimmen und 10 Minuten ohne Stimmen oder Bildschirme ruhen.",
        "Kein Social Scrolling: Feeds halten das soziale Gehirn wach. Nimm stattdessen eine warme Dusche, Stille oder ein Buch.",
        "Puffer für morgen: Schütze die ersten 60 Minuten morgen früh ohne Meetings oder Anrufe."
      ],
      "exit": "„Es war total schön, euch heute zu sehen! Ich mache mich etwas früher auf den Heimweg, um für morgen aufzuladen — danke für den schönen Abend!“"
    },
    "fr": {
      "title": "Batterie critique — Récupération sensorielle immédiate",
      "desc": "Vos circuits sociaux et sensoriels sont presque à sec. Mettez en pause les réponses non urgentes et accordez-vous un vrai calme ce soir.",
      "steps": [
        "Coupure sensorielle 10 min : Mode Ne pas déranger, lumière tamisée, 10 minutes sans voix ni écran.",
        "Évitez le scroll social : Les fils gardent le cerveau en alerte. Préférez douche chaude, silence ou lecture papier.",
        "Protégez demain : Bloquez les 60 premières minutes demain matin sans appel ni réunion."
      ],
      "exit": "« C’était super de tous vous voir ce soir ! Je rentre un peu tôt pour recharger les batteries pour demain — merci pour cette belle soirée et à très vite ! »"
    },
    "es": {
      "title": "Batería crítica — Recuperación inmediata de bajo estímulo",
      "desc": "Tus circuitos sociales y sensoriales están casi vacíos. Pausa mensajes no urgentes y protege esta noche en calma y silencio.",
      "steps": [
        "Corte sensorial de 10 min: activa No Molestar, atenúa luces y descansa 10 minutos sin voces ni pantallas.",
        "Evita scrollear en redes: las redes siguen activando tu cerebro social. Elige ducha tibia, silencio, ruido marrón o lectura en papel.",
        "Colchón matinal: protege los primeros 60 minutos de mañana sin reuniones ni llamadas."
      ],
      "exit": "«¡Qué gusto veros esta noche! Voy a retirarme un poco antes para recargar pilas para mañana; ¡gracias y hablamos pronto!»"
    },
    "pt": {
      "title": "Bateria crítica — Recuperação imediata de baixo estímulo",
      "desc": "Seus circuitos sociais e sensoriais estão quase zerados. Pause respostas não urgentes e garanta silêncio hoje à noite.",
      "steps": [
        "Corte sensorial de 10 min: ative o Não Perturbe, diminua a luz e fique 10 minutos sem vozes nem telas.",
        "Evite rolar redes sociais: feeds mantêm o cérebro social ligado. Prefira banho morno, silêncio, ruído marrom ou livro físico.",
        "Margem amanhã: proteja os primeiros 60 minutos da manhã sem reuniões ou ligações."
      ],
      "exit": "“Foi ótimo ver todo mundo hoje! Vou sair um pouco mais cedo para recarregar para amanhã — obrigado(a) pela noite e nos falamos logo.”"
    }
  },
  "low": {
    "en": {
      "title": "Low-Power Mode — Protect Tonight's Quiet Buffer",
      "desc": "You still have reserve fuel, but pushing through extra socializing will trigger a social hangover tomorrow. Schedule a quiet decompression window tonight.",
      "steps": [
        "5-Minute Transition Buffer: Take 5 quiet minutes alone before diving into the next conversation or chore.",
        "Batch Replies: Leave non-urgent personal texts until tomorrow when your bandwidth is refreshed.",
        "30-Minute Solo Anchor: Enjoy one low-demand solo activity (walk, tea, instrumental music, or light fiction)."
      ],
      "exit": "\"Thanks so much for inviting me! I'm a little low on bandwidth tonight so I'm going to stay in and recharge — let's catch up next week.\""
    },
    "ko": {
      "title": "절전 모드 — 오늘 저녁 고요한 충전 필수",
      "desc": "아직 버틸 수는 있지만 방치하면 내일 \"사회적 숙취\"로 이어집니다. 오늘 밤 45~60분 정도 혼자만의 저자극 회복 시간을 확보하세요.",
      "steps": [
        "5분 전환 버퍼: 다음 일정이나 귀가 직후 바로 대화하지 말고 5분간 물 한 잔 마시며 혼자 숨을 고르세요.",
        "선택적 응답: 급하지 않은 개인 메시지는 \"내일 여유 있을 때 천천히 답장\"으로 미뤄도 괜찮습니다.",
        "저자극 취미 30분: 가벼운 스트레칭, 산책, 음악 감상 등 아무도 신경 쓰지 않는 활동에 몰입하세요."
      ],
      "exit": "\"초대해 주셔서 감사해요! 오늘은 에너지가 조금 소진돼서 집에서 쉬어야 할 것 같아요. 다음 주에 컨디션 좋을 때 꼭 같이 봐요.\""
    },
    "zh": {
      "title": "省电模式 — 务必保护今晚的安静充电窗口",
      "desc": "你还有一点备用电量，但如果硬撑额外社交，明天就会出现“社交宿醉”。今晚安排 45–60 分钟低需求独处恢复。",
      "steps": [
        "5 分钟换挡缓冲：下一件事或回到家后先独处喝口水静待 5 分钟，别急着马上说话。",
        "批量延迟回复：非紧急私信放心留到明天精力充沛时再统一回应。",
        "30 分钟独处锚点：做一个完全不必顾及他人眼光的活动（散步、热茶、纯音乐或轻阅读）。"
      ],
      "exit": "“太谢谢你邀请我啦！不过我今晚精力有点见底，想先留在家里充个电，下周状态好时我们一定好好聚！”"
    },
    "ja": {
      "title": "省電力モード — 今夜の静かな回復枠を守ろう",
      "desc": "まだ余力は少しありますが、追加の予定を詰め込むと明日「対人二日酔い」が来ます。今夜は45〜60分のひとり静養時間を確保しましょう。",
      "steps": [
        "5分の切替バッファ：次の予定や帰宅直後はすぐ会話に入らず、水を飲みながら5分ひとり呼吸を整えます。",
        "返信をまとめる：急ぎでない連絡は「明日元気なときにゆっくり返す」と割り切って大丈夫です。",
        "30分のソロ習慣：散歩・お茶・インスト音楽など誰の目も気にしない時間を30分味わいます。"
      ],
      "exit": "「お誘い本当にありがとう！今夜は少しエネルギー切れ気味なのでお家で充電しようと思います。また来週ぜひ会いましょう！」"
    },
    "de": {
      "title": "Energiesparmodus — Ruhigen Puffer heute Abend schützen",
      "desc": "Du hast noch etwas Reserve, aber noch mehr Sozialzeit sorgt morgen für einen „Social Hangover“. Plane heute Abend bewusst ruhige Erholung ein.",
      "steps": [
        "5-Minuten-Übergangspuffer: Gönne dir 5 ruhige Minuten allein, bevor das nächste Gespräch oder die nächste Pflicht folgt.",
        "Antworten bündeln: Verschiebe unwichtige Privatnachrichten auf morgen mit frischer Energie.",
        "30-Minuten-Solo-Anker: Genieße eine reizarme Solo-Aktivität (Spaziergang, Tee, Instrumentalmusik, leichtes Lesen)."
      ],
      "exit": "„Danke dir fürs Einladen! Mein Akku ist heute Abend etwas niedrig, deshalb bleibe ich zum Aufladen daheim — lass uns nächste Woche wieder quatsch­en.“"
    },
    "fr": {
      "title": "Mode économie — Protégez votre sas calme ce soir",
      "desc": "Il vous reste un peu de réserve, mais forcer davantage entraînera une gueule de bois sociale demain. Bloquez un créneau calme ce soir.",
      "steps": [
        "Sas de transition de 5 min : Prenez 5 minutes seul(e) au calme avant d’enchaîner avec un échange ou une tâche.",
        "Grouper les réponses : Laissez les messages non urgents pour demain une fois reposé(e).",
        "Ancre solo de 30 min : Savourez une activité sans sollicitation (marche, thé, musique instrumentale, roman léger)."
      ],
      "exit": "« Merci beaucoup pour l’invitation ! Ma jauge est un peu basse ce soir donc je reste me recharger — on se rattrape la semaine prochaine ! »"
    },
    "es": {
      "title": "Modo ahorro — Protege tu silencio esta noche",
      "desc": "Aún tienes reserva, pero forzar más vida social provocará resaca social mañana. Agenda una ventana tranquila hoy.",
      "steps": [
        "Transición de 5 minutos: tómate 5 minutos en silencio antes de pasar a la siguiente charla o tarea.",
        "Agrupa respuestas: deja mensajes personales no urgentes para mañana cuando tengas más energía.",
        "Ancla en solitario de 30 min: disfruta una actividad tranquila (paseo, té, música instrumental o lectura ligera)."
      ],
      "exit": "«¡Mil gracias por invitarme! Hoy estoy algo justo/a de batería social, así que me quedo descansando; quedamos la semana que viene.»"
    },
    "pt": {
      "title": "Modo economia — Proteja sua calma hoje à noite",
      "desc": "Você ainda tem reserva, mas forçar mais socialização hoje gerará ressaca social amanhã. Garanta um respiro em silêncio.",
      "steps": [
        "Transição de 5 minutos: tire 5 minutos quieto(a) antes de engatar a próxima conversa ou tarefa.",
        "Agrupe mensagens: deixe mensagens pessoais não urgentes para amanhã com a mente descansada.",
        "Âncora solo de 30 min: faça algo leve a sós (caminhada, chá, música instrumental ou leitura calma)."
      ],
      "exit": "“Muito obrigado(a) pelo convite! Hoje estou com pouca bateria social, então vou ficar em casa recarregando — combinamos semana que vem.”"
    }
  },
  "steady": {
    "en": {
      "title": "Steady Charge — Maintain Healthy Social Pacing",
      "desc": "Your social battery is healthy right now. Keep micro-buffers between interactions so you stay energized instead of crashing later.",
      "steps": [
        "15-Minute Bookends: Leave a 15-minute quiet buffer before and after social plans to prevent stealth drain.",
        "Prioritize Low-Masking Company: Favor relaxed 1-on-1 conversations over loud, high-masking groups.",
        "Pre-Set a Soft Exit Time: Decide in advance when you want to head home so you leave while still feeling good."
      ],
      "exit": "\"I had a great time catching up! I'm going to head out now to keep my evening paced — let's do this again soon!\""
    },
    "ko": {
      "title": "안정 구간 — 여백 유지하며 페이싱하기",
      "desc": "아직 여유 에너지가 충분합니다. 무리하지 않고 일정 사이에 짧은 혼자만의 휴식을 끼워 넣으면 내일까지 컨디션을 안정적으로 유지할 수 있습니다.",
      "steps": [
        "15분 미니 리셋: 큰 약속 전후로 15분씩 조용한 혼자만의 준비·정리 시간을 확보하세요.",
        "깊은 대화 우선: 여러 사람과의 얕은 자리보다 마음이 편한 1~2명과의 교류가 에너지를 덜 소모합니다.",
        "종료 시간 미리 정하기: 모임 전에 \"오늘은 9시까지만 있다 가야지\"처럼 가벼운 종료선을 잡아두세요."
      ],
      "exit": "\"오늘 너무 즐거웠어요! 저는 미리 정해둔 시간이 돼서 이만 일어나 볼게요. 다음에 또 편하게 만나요!\""
    },
    "zh": {
      "title": "电量稳健区 — 保持健康的社交节奏分配",
      "desc": "你目前的社交电量还算充裕。只要在各场交流之间保留微缓冲，就能持久保持状态而不至于事后突然崩盘。",
      "steps": [
        "前后 15 分钟书挡缓冲：社交安排前后各留 15 分钟安静时间，防止隐形掉电。",
        "优先低伪装相处：相比喧闹的大聚会，更偏爱放松舒适的 1 对 1 对话。",
        "预先设定温和离场点：赴约前先心里定好大致离开时间，在还觉得愉快的时候从容告辞。"
      ],
      "exit": "“今天聊得太开心了！为了照顾一下今晚的作息节奏我先撤啦，我们很快再约！”"
    },
    "ja": {
      "title": "安定ゾーン — 心地よい社交ペースを維持しよう",
      "desc": "今の対人バッテリーは健康な水準です。予定の合間に短いひとりバッファを挟むことで、あとから一気にガス欠になるのを防げます。",
      "steps": [
        "前後15分のブックエンド：集まりの前後15分は静かな余白を取り、見えない消耗を防ぎます。",
        "素でいられる相手を優先：大人数で気を使う場より、安心できる1対1の会話を大切に。",
        "ソフトな帰宅目安を決める：「今日は21時頃に帰ろう」と先に決めておき、心地よい余韻のまま切り上げます。"
      ],
      "exit": "「今日はたくさんお話しできて楽しかったです！ペース配分のためそろそろおいとましますね。また近いうちに！」"
    },
    "de": {
      "title": "Solider Ladestand — Gesundes Sozial-Pacing halten",
      "desc": "Deine Social Battery ist gut gefüllt. Halte kleine Ruhepuffer zwischen Treffen frei, damit du energievoll bleibst statt später einzubrechen.",
      "steps": [
        "15-Minuten-Buchstützen: Plane vor und nach sozialen Terminen 15 ruhige Minuten gegen schleichenden Verbrauch ein.",
        "Wenig-Masking bevorzugen: Ziehe entspannte 1-zu-1-Gespräche lauten großen Runden vor.",
        "Sanfte Endzeit vorab wählen: Entscheide vorher, wann du gehst, solange sich der Abend noch richtig gut anfühlt."
      ],
      "exit": "„Es war richtig schön, uns mal wieder auszutauschen! Ich mache mich jetzt auf den Weg, um meinen Abend ruhig ausklingen zu lassen — bald wieder!“"
    },
    "fr": {
      "title": "Charge stable — Gardez un rythme social serein",
      "desc": "Votre batterie sociale est en forme. Conservez de courts sas entre vos échanges pour rester stable sans contrecoup plus tard.",
      "steps": [
        "Sas de 15 minutes avant/après : Prévoyez 15 minutes calmes autour de vos sorties pour limiter l’usure discrète.",
        "Privilégiez la compagnie authentique : Favorisez les échanges en tête-à-tête apaisants aux grands groupes bruyants.",
        "Fixez une heure douce de départ : Décidez d’avance quand repartir afin de quitter tant que vous vous sentez bien."
      ],
      "exit": "« C’était un vrai plaisir de se voir ! Je file maintenant pour garder ma soirée fluide — on remet ça vite ! »"
    },
    "es": {
      "title": "Carga estable — Mantén un ritmo social sano",
      "desc": "Tu batería social está en buen nivel. Conserva micro-pausas entre interacciones para no vaciarte sin darte cuenta.",
      "steps": [
        "Márgenes de 15 min: deja 15 minutos tranquilos antes y después de planes para evitar desgaste oculto.",
        "Prioriza vínculos sin máscara: favorece charlas 1 a 1 relajadas frente a grupos ruidosos.",
        "Fija hora amable de salida: decide de antemano cuándo volver a casa mientras aún disfrutas el encuentro."
      ],
      "exit": "«¡Me encantó ponernos al día! Voy saliendo ahora para cuidar el ritmo de la noche — ¡repetimos pronto!»"
    },
    "pt": {
      "title": "Carga estável — Mantenha um ritmo social saudável",
      "desc": "Sua bateria social está saudável agora. Mantenha micropausas entre encontros para seguir bem sem desabar depois.",
      "steps": [
        "Margens de 15 min: deixe 15 minutos silenciosos antes e depois de eventos para evitar drenagem oculta.",
        "Priorize companhias leves: prefira conversas 1 a 1 relaxadas em vez de grupos barulhentos.",
        "Hora combinada de saída: decida antes quando voltar para sair ainda se sentindo bem."
      ],
      "exit": "“Adorei colocar o papo em dia! Vou indo agora para manter meu ritmo da noite — vamos repetir logo!”"
    }
  }
};

  var currentLang = 'en';
  var temperament = 'intro';
  var selected = { meetings: true, masking: true };
  var currentResult = null;

  function detectLang() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var q = (sp.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(q) !== -1) return q;
      var saved = (localStorage.getItem('dopabrain_lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
      var nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
      if (SUPPORTED.indexOf(nav) !== -1) return nav;
    } catch (e) {}
    return 'en';
  }

  function t(key) { return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key; }
  function loc(obj) { return obj[currentLang] || obj.en; }

  function updateLinks() {
    var anchors = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var raw = a.getAttribute('href');
      if (!raw || raw.indexOf('#') === 0) continue;
      try {
        var u = new URL(raw, window.location.origin);
        u.searchParams.set('lang', currentLang);
        a.setAttribute('href', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
  }

  function renderControls() {
    var tempRow = document.getElementById('tempRow');
    if (tempRow) {
      tempRow.textContent = '';
      var temps = [
        { id: 'intro', label: t('tIntro') },
        { id: 'ambi', label: t('tAmbi') },
        { id: 'extra', label: t('tExtra') }
      ];
      for (var i = 0; i < temps.length; i++) {
        (function (tp) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'preset-btn' + (temperament === tp.id ? ' active' : '');
          b.setAttribute('data-temp', tp.id);
          b.setAttribute('aria-pressed', temperament === tp.id ? 'true' : 'false');
          b.textContent = tp.label;
          b.addEventListener('click', function () { temperament = tp.id; renderControls(); });
          tempRow.appendChild(b);
        })(temps[i]);
      }
    }

    var grid = document.getElementById('drainerGrid');
    if (grid) {
      grid.textContent = '';
      for (var j = 0; j < DRAINERS.length; j++) {
        (function (dr) {
          var d = loc(dr);
          var on = Boolean(selected[dr.id]);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'toggle-card' + (on ? ' active' : '');
          btn.setAttribute('data-drainer', dr.id);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          var s = document.createElement('strong');
          s.textContent = dr.emoji + ' ' + d.name;
          var sp = document.createElement('span');
          sp.textContent = d.sub;
          btn.appendChild(s);
          btn.appendChild(sp);
          btn.addEventListener('click', function () {
            selected[dr.id] = !selected[dr.id];
            renderControls();
          });
          grid.appendChild(btn);
        })(DRAINERS[j]);
      }
    }
  }

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  function calculate() {
    var mult = temperament === 'intro' ? 1.2 : (temperament === 'ambi' ? 1.0 : 0.8);
    var drain = 0;
    for (var i = 0; i < DRAINERS.length; i++) {
      if (selected[DRAINERS[i].id]) drain += Math.round(DRAINERS[i].cost * mult);
    }
    var battery = Math.max(5, Math.min(100, 100 - drain));
    var rechargeMins = Math.max(15, Math.min(120, Math.round((100 - battery) * 1.15)));

    var tier = battery <= 25 ? 'critical' : (battery <= 55 ? 'low' : 'steady');
    currentResult = { battery: battery, rechargeMins: rechargeMins, tier: tier };
    renderResult();

    var card = document.getElementById('resultCard');
    if (card) {
      card.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', 'social_battery_complete', {
          event_category: 'wellness_tool',
          tool_slug: 'social-battery-recharge-planner',
          language: currentLang
        });
      } catch (e) {}
    }
  }

  function getTierCopy(res) {
    return loc(TIER_COPY[res.tier]);
  }

  function renderResult() {
    if (!currentResult) return;
    var copy = getTierCopy(currentResult);

    var big = document.getElementById('batteryBigNum');
    var titleEl = document.getElementById('verdictTitle');
    var descEl = document.getElementById('verdictDesc');
    if (big) big.textContent = currentResult.battery + '%';
    if (titleEl) titleEl.textContent = copy.title;
    if (descEl) descEl.textContent = copy.desc;

    var bPct = document.getElementById('batPct');
    var bFill = document.getElementById('batFill');
    var rMins = document.getElementById('recMins');
    var rFill = document.getElementById('recFill');
    if (bPct) bPct.textContent = currentResult.battery + '%';
    if (bFill) bFill.style.width = currentResult.battery + '%';
    if (rMins) rMins.textContent = currentResult.rechargeMins + t('minSuffix');
    if (rFill) rFill.style.width = Math.min(100, Math.round((currentResult.rechargeMins / 120) * 100)) + '%';

    var list = document.getElementById('rechargeList');
    if (list) {
      list.textContent = '';
      for (var i = 0; i < copy.steps.length; i++) {
        var li = document.createElement('li');
        li.textContent = copy.steps[i];
        list.appendChild(li);
      }
    }

    var exitEl = document.getElementById('exitScriptOut');
    if (exitEl) exitEl.textContent = copy.exit;
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('dopabrain_lang', currentLang); } catch (e) {}

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (el.tagName === 'META') el.setAttribute('content', val);
      else if (el.tagName === 'TITLE') document.title = val;
      else el.textContent = val;
    }
    var sel = document.getElementById('langSelect');
    if (sel) sel.value = currentLang;
    updateLinks();
    renderControls();
    if (currentResult) renderResult();
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (l) { applyLang(l); },
    t: t
  };

  function bindEvents() {
    var sel = document.getElementById('langSelect');
    if (sel) {
      sel.addEventListener('change', function () {
        applyLang(sel.value);
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('lang', currentLang);
          window.history.replaceState({}, '', u.toString());
        } catch (e) {}
      });
    }

    var calcBtn = document.getElementById('calcBtn');
    if (calcBtn) calcBtn.addEventListener('click', calculate);

    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        temperament = 'intro';
        selected = { meetings: true, masking: true };
        currentResult = null;
        renderControls();
        var card = document.getElementById('resultCard');
        if (card) card.hidden = true;
      });
    }

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentResult) return;
        var copy = getTierCopy(currentResult);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(copy.exit).then(function () { toast(t('copied')); }).catch(function () { toast(t('copied')); });
        } else {
          toast(t('copied'));
        }
      });
    }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = 'https://dopabrain.com/portal/tools/social-battery-recharge-planner.html?lang=' + currentLang;
        if (navigator.share) {
          navigator.share({ title: document.title, url: shareUrl }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () { toast(t('shared')); }).catch(function () { toast(t('shared')); });
        } else {
          toast(t('shared'));
        }
      });
    }

    var storyBtn = document.getElementById('storyBtn');
    if (storyBtn) {
      storyBtn.addEventListener('click', function () {
        if (!currentResult || !window.DopaBrainStoryCard) return;
        var copy = getTierCopy(currentResult);
        var ok = window.DopaBrainStoryCard.downloadStoryCard({
          slug: 'social-battery-recharge-planner',
          badge: t('kicker'),
          emoji: '🔋',
          toolName: t('heroTitle'),
          headline: currentResult.battery + '% • ' + copy.title,
          subtitle: copy.desc,
          accent: '#10b981',
          accent2: '#06b6d4',
          metrics: [
            { label: t('meterBat'), pct: currentResult.battery, color: '#10b981' },
            { label: t('meterRec'), pct: Math.min(100, Math.round((currentResult.rechargeMins / 120) * 100)), valueText: currentResult.rechargeMins + t('minShort'), color: '#38bdf8' }
          ],
          takeawayLabel: t('exitTitle'),
          takeaway: copy.exit,
          footerUrl: 'dopabrain.com/portal/tools/social-battery-recharge-planner.html'
        });
        if (ok) toast(t('savedCard'));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());
    bindEvents();
  });
})();
