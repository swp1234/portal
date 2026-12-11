/* Morning Routine & Circadian Energy Architect
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
  "en": {
    "title": "Morning Routine & Circadian Energy Architect | DopaBrain",
    "metaDesc": "Free 12-language Morning Routine & Circadian Energy Architect. Audit 5 morning friction leaks (snoozing, immediate scrolling, caffeine timing) to build a realistic 20-minute high-energy launch sequence locally.",
    "kicker": "CIRCADIAN LAUNCH & ZERO-FRICTION ROUTINE",
    "heroTitle": "Morning Routine & Circadian Energy Architect",
    "heroLead": "You do not need an unrealistic 5 AM cold-plunge marathon. Rate 5 morning energy leaks locally to design a realistic 20-minute circadian launch routine that protects focus all afternoon.",
    "chip1": "5 Morning Leaks",
    "chip2": "20-Min Launch Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR FIRST 45 WAKING MINUTES (1 = RARELY, 5 = DAILY)",
    "step1Title": "Which morning friction traps drain your momentum before 10 AM?",
    "step1Sub": "Honest habits stay 100% browser-local.",
    "inputLabel": "Optional: My #1 non-negotiable 5-minute morning anchor (100% local):",
    "ctaBtn": "Design My 20-Min Circadian Morning",
    "resultBadge": "STEP 2 • YOUR 20-MINUTE CIRCADIAN LAUNCH SEQUENCE",
    "noteTitle": "My #1 Non-Negotiable Morning Anchor",
    "meterLabel": "Morning Energy Protection",
    "scriptTitle": "Your Low-Friction First-20-Minutes Sequence",
    "stepsTitle": "3 Science-Backed Circadian Tweaks",
    "stickyTitle": "Want to align bedtime & caffeine cutoff too?",
    "stickySub": "Calculate your 90-minute sleep cycles in our Sleep Chronotype Reset",
    "stickyBtn": "Sleep Reset →",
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
    "title": "모닝 루틴 & 생체리듬 에너지 아키텍트 (20분 시동 플랜) | DopaBrain",
    "metaDesc": "기상 직후 45분의 5가지 에너지 누수(스누즈·침대 폰 스크롤·즉시 카페인)를 점검하고, 무리 없는 20분 생체리듬 모닝 루틴을 로컬에서 설계하세요.",
    "kicker": "생체리듬 기상 & 무마찰 모닝 루틴 랩",
    "heroTitle": "모닝 루틴·생체리듬 에너지 아키텍트",
    "heroLead": "새벽 5시 미라클 모닝이 아니어도 됩니다. 기상 직후 45분의 5가지 에너지 누수를 점검해 오후 집중력까지 살려주는 현실적인 20분 생체리듬 시동 루틴을 설계하세요.",
    "chip1": "5가지 아침 누수 점검",
    "chip2": "20분 현실 모닝 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 기상 후 45분 에너지 누수 점검 (1 = 거의 없음, 5 = 매일)",
    "step1Title": "오전 10시 전부터 집중력을 깎아먹는 아침 습관은 무엇인가요?",
    "step1Sub": "모든 입력은 100% 브라우저 로컬에서만 처리됩니다.",
    "inputLabel": "선택: 내일 아침 반드시 지킬 5분 핵심 앵커 1가지 (100% 로컬):",
    "ctaBtn": "나의 20분 생체리듬 모닝 루틴 설계",
    "resultBadge": "2단계 • 나의 20분 생체리듬 시동 시퀀스",
    "noteTitle": "내일 아침 나의 #1 5분 핵심 앵커",
    "meterLabel": "아침 에너지 보호 지수",
    "scriptTitle": "기상 후 20분 무마찰 시동 시퀀스",
    "stepsTitle": "오후 피로를 줄이는 3가지 생체시계 조정",
    "stickyTitle": "취침 시간과 카페인 컷오프도 함께 맞추고 싶나요?",
    "stickySub": "수면 크로노타입 리셋에서 90분 수면 사이클을 계산해 보세요",
    "stickyBtn": "수면 리셋 →",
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
    "cardIdxLabel": "보호 지수",
    "cardModeLabel": "구간"
  },
  "zh": {
    "title": "晨间习惯与昼夜节律能量架构师 | DopaBrain",
    "metaDesc": "免费12语言晨间流程与昼夜节律架构师。在本地评估 5 大早晨摩擦耗损（赖床闹钟、醒后刷手机、咖啡时间），定制切实可行的 20 分钟活力启动方案。",
    "kicker": "昼夜节律启动与零摩擦晨间流程",
    "heroTitle": "晨间能量与 20 分钟启动计划",
    "heroLead": "你不需要不切实际的凌晨 5 点冷水澡马拉松。在本地评估 5 个早晨能量漏洞，定制一套现实可行的 20 分钟节律启动序列，保住全下午的专注力。",
    "chip1": "5项晨间漏洞排查",
    "chip2": "20分钟启动计划",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 审计醒后前 45 分钟（1 = 很少，5 = 每天）",
    "step1Title": "上午 10 点前，哪些晨间习惯陷阱正在悄悄消耗你的势头？",
    "step1Sub": "坦诚评分 100% 仅保存在本地浏览器。",
    "inputLabel": "选填：我最不可妥协的 1 个 5 分钟晨间锚点（100% 本地）：",
    "ctaBtn": "定制我的 20 分钟晨间启动流程",
    "resultBadge": "第 2 步 • 你的 20 分钟昼夜节律启动序列",
    "noteTitle": "我的 #1 不可妥协晨间锚点",
    "meterLabel": "晨间能量保护指数",
    "scriptTitle": "醒后前 20 分钟低摩擦启动顺序",
    "stepsTitle": "3 条有科学依据的昼夜节律微调",
    "stickyTitle": "还想顺便对齐就寝时间与咖啡因截止线？",
    "stickySub": "在睡眠时型重置工具中测算 90 分钟睡眠周期",
    "stickyBtn": "睡眠重置 →",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学与昼夜节律参考",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制启动方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "保护指数",
    "cardModeLabel": "模式"
  },
  "ja": {
    "title": "モーニングルーティン＆体内時計エネルギー設計 | DopaBrain",
    "metaDesc": "無料12言語のモーニングルーティン＆体内時計設計ツール。起床後45分の5つの摩擦（スヌーズ・ベッドSNS・カフェイン時間）を診断し、現実的な20分起動プランを作成。",
    "kicker": "体内時計起動＆ゼロ摩擦モーニング",
    "heroTitle": "20分体内時計モーニング設計",
    "heroLead": "非現実的な朝5時の苦行ルーティンは不要です。朝の5つのエネルギー漏れをローカルで評価し、午後まで集中を守る現実的な20分起動シーケンスを設計しましょう。",
    "chip1": "5つの朝の漏れ",
    "chip2": "20分起動プラン",
    "chip3": "100% ローカル保護",
    "step1Badge": "ステップ 1 • 起床後45分の習慣チェック（1 = めったにない、5 = 毎日）",
    "step1Title": "午前10時前から勢いを奪っている朝の摩擦トラップはどれですか？",
    "step1Sub": "入力は100%ブラウザ内のみで完結します。",
    "inputLabel": "任意：これだけは譲れない朝の5分アンカー1つ（100% ローカル）：",
    "ctaBtn": "20分体内時計モーニングを作成",
    "resultBadge": "ステップ 2 • あなたの20分サーカディアン起動手順",
    "noteTitle": "朝の絶対譲れない #1 アンカー",
    "meterLabel": "朝エネルギー防衛指数",
    "scriptTitle": "起床後20分の低摩擦スタート手順",
    "stepsTitle": "午後の失速を防ぐ3つの体内時計チューニング",
    "stickyTitle": "就寝時刻とカフェイン締切も一緒に整えますか？",
    "stickySub": "睡眠クロノタイプリセットで90分睡眠サイクルを計算できます",
    "stickyBtn": "睡眠リセット →",
    "skip": "ツール本文へ",
    "back": "← メンタルウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 まとめカード保存 (PNG)",
    "copyBtn": "手順をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学・生体リズム参考文献",
    "discTitle": "編集・自己省察に関する免責事項：",
    "discText": "本ワークスペースは教育的な自己省察ツールであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "モーニング手順をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 まとめカードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "状態"
  },
  "de": {
    "title": "Morgenroutine & Zirkadianer Energie-Architekt | DopaBrain",
    "metaDesc": "Kostenloser 12-sprachiger Morgenroutine-Architekt. Prüfe 5 Morgen-Energielecks (Snoozen, Handy im Bett, Kaffee-Timing) und erstelle lokal einen realistischen 20-Minuten-Startplan.",
    "kicker": "ZIRKADIANER START & REIBUNGSARME ROUTINE",
    "heroTitle": "Morgenroutine & Energie-Architekt",
    "heroLead": "Du brauchst keinen unrealistischen 5-Uhr-Eisbad-Marathon. Bewerte 5 morgendliche Energielecks lokal und baue einen realistischen 20-Minuten-Start für anhaltenden Fokus.",
    "chip1": "5 Morgen-Lecks",
    "chip2": "20-Min Startplan",
    "chip3": "100 % lokal & privat",
    "step1Badge": "SCHRITT 1 • ERSTE 45 MINUTEN PRÜFEN (1 = SELTEN, 5 = TÄGLICH)",
    "step1Title": "Welche Morgenfallen rauben schon vor 10 Uhr deinen Schwung?",
    "step1Sub": "Deine Angaben bleiben 100 % lokal im Browser.",
    "inputLabel": "Optional: Mein wichtigster 5-Minuten-Morgenanker (100 % lokal):",
    "ctaBtn": "Meine 20-Min-Morgenroutine planen",
    "resultBadge": "SCHRITT 2 • DEINE 20-MINUTEN-STARTSEQUENZ",
    "noteTitle": "Mein wichtigster Morgenanker #1",
    "meterLabel": "Morgen-Energieschutz",
    "scriptTitle": "Deine reibungsarme 20-Minuten-Startsequenz",
    "stepsTitle": "3 wissenschaftlich gestützte Zirkadian-Impulse",
    "stickyTitle": "Schlafenszeit & Koffein-Stopp ebenfalls abstimmen?",
    "stickySub": "Berechne deine 90-Minuten-Schlafzyklen im Schlaf-Chronotyp-Reset",
    "stickyBtn": "Schlaf-Reset →",
    "skip": "Zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Zusammenfassung speichern (PNG)",
    "copyBtn": "Sequenz kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Arbeitsbereich dient der Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Ablaufplan kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus"
  },
  "fr": {
    "title": "Routine Matinale & Énergie Circadienne (Plan 20 Min) | DopaBrain",
    "metaDesc": "Architecte gratuit en 12 langues de routine matinale. Auditez 5 fuites matinales (snooze, écran au réveil, caféine) pour bâtir une séquence réaliste de 20 minutes en local.",
    "kicker": "DÉMARRAGE CIRCADIEN SANS FRICTION",
    "heroTitle": "Routine Matinale & Énergie Circadienne",
    "heroLead": "Pas besoin d’un marathon irréaliste à 5h du matin. Évaluez 5 fuites matinales en local et créez une séquence circadienne réaliste de 20 minutes pour tenir jusqu’au soir.",
    "chip1": "5 fuites matinales",
    "chip2": "Plan de lancement 20 min",
    "chip3": "100 % privé (local)",
    "step1Badge": "ÉTAPE 1 • AUDITER VOS 45 PREMIÈRES MINUTES (1 = RAREMENT, 5 = TOUS LES JOURS)",
    "step1Title": "Quels pièges matinaux vident votre élan avant 10h ?",
    "step1Sub": "Vos habitudes restent 100 % locales dans ce navigateur.",
    "inputLabel": "Optionnel : Mon ancre matinale non négociable de 5 min (100 % locale) :",
    "ctaBtn": "Concevoir mon réveil circadien 20 min",
    "resultBadge": "ÉTAPE 2 • VOTRE SÉQUENCE CIRCADIENNE 20 MINUTES",
    "noteTitle": "Mon ancre matinale #1 non négociable",
    "meterLabel": "Protection d’énergie matinale",
    "scriptTitle": "Votre séquence douce des 20 premières minutes",
    "stepsTitle": "3 ajustements circadiens validés",
    "stickyTitle": "Aligner aussi votre coucher et limite de caféine ?",
    "stickySub": "Calculez vos cycles de 90 minutes dans notre Reset Chronotype",
    "stickyBtn": "Reset Sommeil →",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier la séquence",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Séquence copiée !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode"
  },
  "es": {
    "title": "Arquitecto de Rutina Matinal y Energía Circadiana | DopaBrain",
    "metaDesc": "Audita 5 fugas matinales de energía (posponer alarma, móvil en la cama, café inmediato) y arma una rutina realista de 20 minutos en tu navegador.",
    "kicker": "ARRANQUE CIRCADIANO Y RUTINA SIN FRICCIÓN",
    "heroTitle": "Arquitecto de Rutina Matinal y Energía Circadiana",
    "heroLead": "No necesitas un maratón irreal a las 5 AM. Evalúa 5 fugas matinales en local para diseñar un arranque realista de 20 minutos que cuide tu foco todo el día.",
    "chip1": "5 Fugas matinales",
    "chip2": "Plan arranque 20 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS PRIMEROS 45 MINUTOS AL DESPERTAR (1 = RARO, 5 = DIARIO)",
    "step1Title": "¿Qué fricciones de la mañana drenan tu impulso antes de las 10 AM?",
    "step1Sub": "Tus hábitos quedan 100% privados en el navegador.",
    "inputLabel": "Opcional: Mi ancla matinal innegociable de 5 minutos (100% local):",
    "ctaBtn": "Diseñar mi mañana circadiana de 20 min",
    "resultBadge": "PASO 2 • TU SECUENCIA CIRCADIANA DE 20 MINUTOS",
    "noteTitle": "Mi ancla matinal innegociable",
    "meterLabel": "Protección de energía matinal",
    "scriptTitle": "Tu secuencia sin fricción para los primeros 20 minutos",
    "stepsTitle": "3 ajustes circadianos con respaldo científico",
    "stickyTitle": "¿Quieres alinear también hora de dormir y corte de cafeína?",
    "stickySub": "Calcula ciclos de 90 minutos en Cronotipo y Sueño",
    "stickyBtn": "Ir a Cronotipo →",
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
    "title": "Arquiteto de Rotina Matinal e Energia Circadiana | DopaBrain",
    "metaDesc": "Audite 5 vazamentos matinais (soneca, rolar tela na cama, café imediato) e monte uma rotina realista de 20 minutos no seu navegador.",
    "kicker": "LARGADA CIRCADIANA E ROTINA SEM ATRITO",
    "heroTitle": "Arquiteto de Rotina Matinal e Energia Circadiana",
    "heroLead": "Você não precisa acordar às 5h para rotina irreal. Avalie 5 desgastes da manhã e crie um arranque possível de 20 minutos para proteger seu foco à tarde.",
    "chip1": "5 Fugas da manhã",
    "chip2": "Plano de 20 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AUDITE SEUS PRIMEIROS 45 MINUTOS ACORDADO (1 = RARO, 5 = TODO DIA)",
    "step1Title": "Quais atritos da manhã roubam seu embalo antes mesmo das 10h?",
    "step1Sub": "Seus hábitos ficam 100% locais no navegador.",
    "inputLabel": "Opcional: Minha âncora matinal inegociável de 5 minutos (100% local):",
    "ctaBtn": "Criar minha manhã circadiana de 20 min",
    "resultBadge": "PASSO 2 • SUA SEQUÊNCIA DE ARRANQUE EM 20 MINUTOS",
    "noteTitle": "Minha âncora matinal inegociável",
    "meterLabel": "Proteção de energia matinal",
    "scriptTitle": "Sua sequência leve para os primeiros 20 minutos",
    "stepsTitle": "3 ajustes circadianos baseados em ciência",
    "stickyTitle": "Quer alinhar também horário de dormir e corte de cafeína?",
    "stickySub": "Calcule seus ciclos de 90 min no Cronotipo e Sono",
    "stickyBtn": "Ir para Sono →",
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
  "ru": {
    "title": "Архитектор утренней рутины и циркадной энергии | DopaBrain",
    "heroTitle": "Утренняя рутина 20 минут",
    "ctaBtn": "Собрать план утра за 20 мин",
    "back": "← Лаборатория баланса"
  },
  "hi": {
    "title": "मॉर्निंग रूटीन और सर्केडियन एनर्जी आर्किटेक्ट | DopaBrain",
    "heroTitle": "20-मिनट मॉर्निंग एनर्जी आर्किटेक्ट",
    "ctaBtn": "मेरा 20-मिनट मॉर्निंग प्लान बनाएं",
    "back": "← मानसिक स्वास्थ्य लैब"
  },
  "id": {
    "title": "Arsitek Rutinitas Pagi & Energi Sirkadian | DopaBrain",
    "heroTitle": "Arsitek Rutinitas Pagi 20 Menit",
    "ctaBtn": "Buat Rencana Pagi 20 Menit",
    "back": "← Lab Kesehatan Mental"
  },
  "tr": {
    "title": "Sabah Rutini ve Sirkadiyen Enerji Mimarı | DopaBrain",
    "heroTitle": "Sabah Rutini Enerji Mimarı",
    "ctaBtn": "20 Dk Sabah Planımı Tasarla",
    "back": "← Zihin Sağlığı Laboratuvarı"
  }
};

  var AXES = [
  {
    "id": "bed_scroll",
    "en": "Immediate Bed Scrolling — Checking feeds/news within 2 minutes of waking",
    "ko": "기상 즉시 폰 스크롤 — 눈 뜨자마자 침대에서 2분 안에 피드·뉴스 확인",
    "zh": "醒后立刻刷手机 — 睁眼两分钟内就在床上看消息和动态",
    "ja": "寝床即スクロール — 起きて2分以内にベッドでSNS・ニュースを見る",
    "de": "Sofort-Scrollen im Bett — Feeds oder News in den ersten 2 Minuten prüfen",
    "fr": "Défilement immédiat au lit — Consulter fils ou actus dans les 2 min au réveil",
    "es": "Scroll inmediato en cama — Revisar redes o noticias a los 2 minutos de abrir ojos",
    "pt": "Tela imediata na cama — Checar feeds ou notícias 2 minutos após acordar"
  },
  {
    "id": "snooze",
    "en": "Multi-Snooze Fragmentation — Hitting snooze 2+ times creating sleep inertia",
    "ko": "알람 스누즈 반복 — 5~10분 간격 재알람으로 수면 관성·멍함 심화",
    "zh": "多次贪睡闹钟 — 连按2次以上稍后提醒加重起床昏沉感",
    "ja": "スヌーズ連打 — 2回以上止めてしまい寝起きの頭のもやが悪化",
    "de": "Mehrfach-Snoozen — 2+ Mal schlummern und Schlafträgheit verstärken",
    "fr": "Multi-snooze fragmenté — Répéter le réveil 2+ fois et amplifier l’inertie",
    "es": "Posponer alarma varias veces — Tocar snooze 2+ veces fragmentando el despertar",
    "pt": "Soneca repetida — Apertar soneca 2+ vezes fragmentando a inércia do sono"
  },
  {
    "id": "dim_room",
    "en": "Zero Morning Daylight — Staying in dim indoor light past 9 AM",
    "ko": "아침 자연광 부족 — 기상 후 커튼을 닫아두고 어두운 실내에 머묾",
    "zh": "早晨缺少自然光 — 上午九点后依然待在昏暗室内不拉窗帘",
    "ja": "朝の自然光不足 — 午前9時を過ぎてもカーテンを閉めた暗い部屋に留まる",
    "de": "Kein Morgen-Tageslicht — Bis nach 9 Uhr in gedimmtem Innenlicht bleiben",
    "fr": "Zéro lumière du jour le matin — Rester dans une pièce sombre après 9h",
    "es": "Cero luz natural matinal — Seguir en cuarto en penumbra pasado las 9:00 AM",
    "pt": "Zero luz natural cedo — Ficar no quarto escuro até passar das 9h"
  },
  {
    "id": "instant_caffeine",
    "en": "Immediate Empty-Stomach Caffeine — Drinking coffee within 15 min of waking",
    "ko": "기상 직후 공복 카페인 — 눈 뜨자마자 커피를 마셔 오후 급피로 유발",
    "zh": "醒后 15 分钟空腹喝咖啡 — 太早摄入咖啡因引发下午断崖式犯困",
    "ja": "起床15分以内の空腹カフェイン — 午後の急激な疲労クラッシュを招く",
    "de": "Sofort-Koffein auf leeren Magen — Kaffee in den ersten 15 Minuten nach dem Aufwachen",
    "fr": "Caféine immédiate à jeun — Prendre un café dans les 15 min au réveil",
    "es": "Cafeína en ayunas al instante — Tomar café dentro de los primeros 15 minutos",
    "pt": "Café imediato ao acordar — Tomar café nos primeiros 15 minutos antes da água"
  },
  {
    "id": "no_plan",
    "en": "Reactive Inbox Start — Letting other people’s messages dictate the first hour",
    "ko": "수동적 업무 시작 — 내 우선순위 대신 남의 메시지·알림부터 처리",
    "zh": "被动收件箱开局 — 让别人的消息与群聊决定清醒后的第一小时",
    "ja": "受け身インボックス始動 — 自分の優先事項より他人の通知処理を先にしてしまう",
    "de": "Reaktiver Posteingangs-Start — Fremde Nachrichten bestimmen die erste Stunde",
    "fr": "Démarrage réactif sur messagerie — Laisser les messages des autres dicter la 1re heure",
    "es": "Arranque reactivo en correos — Dejar que mensajes ajenos manden tu primera hora",
    "pt": "Início reativo na caixa de entrada — Deixar recados alheios guiarem sua primeira hora"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Morning Friction — Start With a 3-Step 10-Minute Floor",
      "D": "Fragmented wake-ups and instant scrolling flood your brain with reactive stress before your cortisol rhythm stabilizes. Keep tomorrow dead-simple.",
      "S": "Min 0–2: Feet on floor + 1 glass of water • Min 2–7: Open curtains / step near daylight • Min 7–10: Pick your #1 focus block BEFORE opening feeds.",
      "L": [
        "Charge your phone across the room tonight so snoozing and bed-scrolling require standing up.",
        "Get 5 minutes of outdoor or window daylight within 30 minutes of waking to anchor your circadian clock.",
        "Delay coffee 45–60 minutes after waking (water first) to soften the 2 PM energy crash."
      ]
    },
    "ko": {
      "T": "높은 아침 마찰 — 부담 없는 \"10분 최소 시퀀스\"부터 시작하세요",
      "D": "스누즈와 기상 직후 스크롤이 생체시계가 켜지기도 전에 뇌를 수동 반응 모드로 몰아넣고 있습니다. 내일은 딱 3가지 10분 루틴만 지키세요.",
      "S": "0~2분: 기상 즉시 물 한 잔 • 2~7분: 커튼 열고 자연광 5분 쬐기 • 7~10분: 피드·메신저 열기 전 오늘 핵심 1가지만 확인.",
      "L": [
        "오늘 밤 충전기를 침대에서 떨어진 곳에 두어 스누즈와 침대 폰을 물리적으로 끊으세요.",
        "기상 30분 내 5분간 창가·야외 자연광을 쬐어 생체시계와 밤 수면 타이머를 맞추세요.",
        "기상 직후엔 물부터 마시고 커피는 45~60분 뒤에 마셔 오후 2시 피로 추락을 줄이세요."
      ]
    },
    "zh": {
      "T": "高晨间摩擦 — 从极简的 3 步 10 分钟保底流程起步",
      "D": "碎片化醒来与刚睁眼就刷手机会在皮质醇节律稳定前让大脑陷入被动应激。明早只守住最简单的 3 件事。",
      "S": "0–2 分钟：双脚落地喝 1 杯水 • 2–7 分钟：拉开窗帘接触自然光 5 分钟 • 7–10 分钟：打开消息流前先定好今天唯一的头号任务。",
      "L": [
        "今晚把手机充电器放到房间另一头，从物理上阻断贪睡与躺床刷屏。",
        "醒后 30 分钟内到窗边或户外晒 5 分钟自然光，校准白天清醒与夜间褪黑素时钟。",
        "醒后先喝水，把咖啡推迟 45–60 分钟再喝，缓解下午 2 点的困倦暴跌。"
      ]
    },
    "ja": {
      "T": "朝の摩擦が高め — 無理のない「3ステップ10分」から始めよう",
      "D": "断続的な起床と寝床スクロールが、体内時計が立ち上がる前に脳を反応ストレス状態へ押し込んでいます。明日は極限までシンプルに。",
      "S": "0–2分：床に足をつけてコップ1杯の水 • 2–7分：カーテンを開けて自然光を5分 • 7–10分：SNSを開く前に今日の最優先1つだけ選ぶ。",
      "L": [
        "今夜はスマホの充電器をベッドから離れた場所へ置き、スヌーズと寝床SNSを物理的に防ぎます。",
        "起床30分以内に窓辺または屋外で5分自然光を浴び、体内時計をリセットします。",
        "コーヒーは起きて45〜60分後（まずお水）にずらし、午後2時の急失速を和らげます。"
      ]
    },
    "de": {
      "T": "Hohe Morgen-Reibung — Mit dem 3-Schritte-10-Minuten-Minimum starten",
      "D": "Zerstückeltes Aufwachen und Sofort-Scrollen überfluten dein Gehirn mit Reaktiv-Stress, bevor sich dein Cortisolrhythmus einpendelt. Halte morgen extrem einfach.",
      "S": "Min 0–2: Füße auf den Boden + 1 Glas Wasser • Min 2–7: Vorhänge öffnen / ans Tageslicht • Min 7–10: Fokusblock #1 festlegen BEVOR du Feeds öffnest.",
      "L": [
        "Lade dein Handy heute Nacht am anderen Ende des Raums, damit Snoozen Aufstehen erfordert.",
        "Hole dir innerhalb von 30 Minuten nach dem Aufwachen 5 Minuten Fenster- oder Außenlicht.",
        "Verschiebe den ersten Kaffee um 45–60 Minuten (erst Wasser), um das 14-Uhr-Tief abzuschwächen."
      ]
    },
    "fr": {
      "T": "Forte friction matinale — Démarrez par un socle doux de 10 minutes",
      "D": "Réveils morcelés et écran au lit inondent le cerveau de stress réactif avant même que le rythme du cortisol se cale. Gardez demain ultra simple.",
      "S": "Min 0–2 : Pieds au sol + 1 verre d’eau • Min 2–7 : Ouvrez les rideaux / lumière du jour • Min 7–10 : Choisissez votre priorité #1 AVANT d’ouvrir les fils.",
      "L": [
        "Chargez votre téléphone à l’autre bout de la pièce ce soir pour couper snooze et défilement au lit.",
        "Captez 5 minutes de lumière du jour dans les 30 minutes suivant le réveil pour caler l’horloge interne.",
        "Décalez le premier café de 45–60 minutes après l’eau afin d’atténuer le coup de barre de 14h."
      ]
    },
    "es": {
      "T": "Fricción matinal alta — Empieza con un suelo mínimo de 10 minutos en 3 pasos",
      "D": "Despertar fragmentado y revisar feeds al instante inundan la mente de estrés reactivo antes de que suba el ritmo natural. Haz mañana ultraclaro.",
      "S": "Min 0–2: Pies en suelo + 1 vaso de agua • Min 2–7: Abrir cortinas o acercarte a luz natural • Min 7–10: Elegir tu bloque nº 1 ANTES de abrir redes.",
      "L": [
        "Deja cargando el teléfono al otro lado del cuarto esta noche para obligarte a levantarte.",
        "Recibe 5 minutos de luz exterior o junto a la ventana dentro de los 30 minutos tras despertar.",
        "Espera 45–60 minutos tras levantarte para el primer café (agua primero) y suaviza el bajón de las 14:00."
      ]
    },
    "pt": {
      "T": "Atrito matinal alto — Comece por um piso mínimo de 10 minutos em 3 passos",
      "D": "Acordar picado e rolar o celular na cama inundam o cérebro com urgência reativa antes da curva natural de cortisol estabilizar. Simplifique totalmente o amanhã.",
      "S": "Min 0–2: Pés no chão + 1 copo de água • Min 2–7: Abrir cortinas / ir perto da luz natural • Min 7–10: Escolher seu bloco nº 1 ANTES de abrir redes.",
      "L": [
        "Carregue o celular longe da cama hoje à noite para desligar soneca levantando.",
        "Pegue 5 minutos de claridade externa ou perto da janela nos primeiros 30 minutos acordado.",
        "Adie o primeiro café 45–60 minutos (água primeiro) para suavizar a queda das 14h."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Solid Foundation — Two Small Tweaks Unlock Afternoon Clarity",
      "D": "You already protect part of your morning. Locking in morning daylight and a 25-minute proactive focus block before inbox triage multiplies daily output.",
      "S": "Min 0–5: Water + stretch by sunlit window • Min 5–15: Light movement/shower • Min 15–20: Start your #1 priority before opening chat or email.",
      "L": [
        "Set one visual cue the night before (water glass + sticky note with tomorrow’s #1 task).",
        "Keep notifications muted during the first 30 minutes of your workday.",
        "Track morning energy vs. bedtime once this week to spot your sweet spot."
      ]
    },
    "ko": {
      "T": "탄탄한 기초 — 2가지 작은 조정으로 오후 집중력을 끌어올리세요",
      "D": "이미 좋은 기반이 있습니다. 아침 자연광과 메신저 확인 전 25분 주도적 집중 블록만 더하면 하루 체감 에너지가 확 달라집니다.",
      "S": "0~5분: 물 한 잔 + 창가 스트레칭 • 5~15분: 가벼운 움직임·세면 • 15~20분: 메신저 열기 전 오늘 #1 핵심 업무 바로 착수.",
      "L": [
        "전날 밤 책상에 물컵과 내일 #1 핵심 메모를 미리 올려두세요.",
        "업무 시작 첫 30분은 알림을 꺼두고 내 페이스를 먼저 잡으세요.",
        "이번 주 취침 시각과 다음 날 아침 컨디션의 연결을 가볍게 관찰해 보세요."
      ]
    },
    "zh": {
      "T": "基础扎实 — 两处微调即可释放全下午的清醒效率",
      "D": "你已经保护了一部分早晨。只要把晨光与查收消息前的 25 分钟主动专注块固定下来，全天输出会显著放大。",
      "S": "0–5 分钟：喝水并在阳光窗边伸展 • 5–15 分钟：轻活动/洗漱 • 15–20 分钟：打开聊天或邮件前先启动 #1 头号任务。",
      "L": [
        "前一天晚上先摆好 1 个视觉提示（水杯 + 写着明天 #1 任务的便利贴）。",
        "工作日开场前 30 分钟保持消息通知静音，先稳住自己的节奏。",
        "本周记录一次早起精力与昨晚入睡时间的对应，找到最佳节律窗口。"
      ]
    },
    "ja": {
      "T": "土台は良好 — 2つの微調整で午後のクリアさが伸びます",
      "D": "すでに朝の一部をうまく守れています。朝の自然光と、連絡チェック前の「25分・主体的フォーカス」を加えると一日の質が跳ね上がります。",
      "S": "0–5分：お水＋明るい窓辺でストレッチ • 5–15分：軽い動き・身支度 • 15–20分：メールやチャットを開く前に #1 タスクへ着手。",
      "L": [
        "前夜のうちに机へ「水コップ＋明日の #1 タスク付箋」の視覚トリガーを置いておきます。",
        "始業後の最初の30分は通知をミュートし、自分のペースを先に握ります。",
        "今週1回、就寝時刻と翌朝の体感エネルギーの相関を軽くメモして最適帯を見つけましょう。"
      ]
    },
    "de": {
      "T": "Stabile Basis — Zwei kleine Stellschrauben für Nachmittags-Klarheit",
      "D": "Einen Teil deines Morgens schützt du bereits. Tageslicht plus ein 25-Minuten-Fokusblock vor dem Posteingang vervielfachen deine Tagesenergie.",
      "S": "Min 0–5: Wasser + Dehnen am hellen Fenster • Min 5–15: Leichte Bewegung/Dusche • Min 15–20: Starte Priorität #1 vor Chat oder E-Mail.",
      "L": [
        "Lege abends einen klaren Sichtanker bereit (Wasserglas + Haftnotiz mit Priorität #1).",
        "Lass Benachrichtigungen in den ersten 30 Arbeitsminuten konsequent stumm.",
        "Beobachte diese Woche einmal den Zusammenhang zwischen Schlafenszeit und Morgenenergie."
      ]
    },
    "fr": {
      "T": "Socle solide — Deux ajustements suffisent pour l’après-midi",
      "D": "Vous protégez déjà une partie de votre matinée. Verrouiller la lumière du jour et un bloc proactif de 25 min avant les messages décuple l’élan.",
      "S": "Min 0–5 : Eau + étirement près d’une fenêtre • Min 5–15 : Mouvement doux / douche • Min 15–20 : Lancez la tâche #1 avant mails ou tchats.",
      "L": [
        "Préparez un repère visuel la veille au soir (verre d’eau + post-it de la priorité #1).",
        "Coupez les notifications pendant les 30 premières minutes de votre journée de travail.",
        "Observez une fois cette semaine le lien entre heure du coucher et clarté matinale."
      ]
    },
    "es": {
      "T": "Buena base — Dos ajustes pequeños desbloquean claridad por la tarde",
      "D": "Ya cuidas parte de la mañana. Sumar luz solar temprana y un bloque proactivo de 25 minutos antes de abrir correos multiplica el avance diario.",
      "S": "Min 0–5: Agua + estiramiento junto a la ventana • Min 5–15: Aseo ligero • Min 15–20: Inicia tu prioridad nº 1 antes de abrir chats.",
      "L": [
        "Deja una señal visual la noche anterior (vaso y post-it con la tarea nº 1).",
        "Silencia alertas durante los primeros 30 minutos laborales.",
        "Observa un día esta semana cómo rinde tu mañana según la hora a la que dormiste."
      ]
    },
    "pt": {
      "T": "Boa base — Dois ajustes simples destravam clareza à tarde",
      "D": "Você já protege parte da manhã. Somar luz cedo e um bloco proativo de 25 min antes da caixa de entrada multiplica seu dia.",
      "S": "Min 0–5: Água + espreguiçar perto da janela • Min 5–15: Banho/preparo • Min 15–20: Comece a prioridade nº 1 antes de abrir e-mails.",
      "L": [
        "Deixe uma deixa visual na véspera (copo de água + bilhete com a tarefa nº 1).",
        "Mantenha alertas mudos nos primeiros 30 minutos do expediente.",
        "Observe uma vez na semana a relação entre sua hora de dormir e o ânimo pela manhã."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High-Clarity Circadian Launch — Maintain Your Winning Rhythm",
      "D": "Your morning protects both autonomic energy and proactive focus. Keep it flexible so travel or busy weeks never trigger all-or-nothing restarts.",
      "S": "Keep your 20-minute anchor steady—and on hectic mornings, honor the 5-minute \"water + daylight\" minimum floor.",
      "L": [
        "Protect your evening wind-down—great mornings begin 90 minutes before sleep.",
        "Use your cleanest first 90 minutes for creative or high-leverage deep work.",
        "Keep a 5-minute travel/sick-day version so streaks never break from perfectionism."
      ]
    },
    "ko": {
      "T": "최적화된 생체리듬 기상 — 지금의 훌륭한 루틴을 유지하세요",
      "D": "생체시계와 주도적 집중력을 모두 지키는 훌륭한 아침 구조입니다. 바쁜 날에도 5분 축소 버전으로 유연하게 이어가세요.",
      "S": "지금의 20분 루틴을 유지하되, 유난히 바쁜 날엔 \"물 + 자연광 5분\" 최소 버전만 지켜도 완벽합니다.",
      "L": [
        "좋은 아침은 전날 밤 90분 전부터 시작됩니다—저녁 디지털 일몰을 함께 지키세요.",
        "기상 후 가장 맑은 첫 90분을 가장 가치 높은 몰입 업무에 배치하세요.",
        "출장이나 피곤한 날을 위한 5분 축소 버전을 정해두어 완벽주의 포기를 막으세요."
      ]
    },
    "zh": {
      "T": "高清晰度昼夜节律启动 — 延续你的黄金节奏",
      "D": "你的晨间流程同时护住了自主神经能量与主动专注力。保持适度弹性，让出差或忙碌周也不会触发“要么全做要么全弃”的挫败。",
      "S": "稳住当前的 20 分钟核心流程——遇到极其忙碌的早晨，守住“喝水 + 5 分钟自然光”保底线即可。",
      "L": [
        "护好睡前 90 分钟收尾期——优质早晨从前一天睡前就已经开始。",
        "把最清醒的早间前 90 分钟留给最核心的深度思考或高杠杆工作。",
        "保留一个“出差/疲惫日 5 分钟压缩版”，避免因追求完美而中断习惯。"
      ]
    },
    "ja": {
      "T": "高クリアな体内時計スタート — 今の好循環を守り続けよう",
      "D": "自律神経の余力と主体的な集中の両方を守れる素晴らしい朝習慣です。忙しい日も「5分短縮版」で柔軟につなげましょう。",
      "S": "今の20分アンカーを維持しつつ、慌ただしい朝は「水＋自然光5分」の最低ラインだけ守れば十分です。",
      "L": [
        "夜のクールダウンを守る——最高の朝は就寝90分前から始まっています。",
        "いちばん澄んでいる朝最初の90分を、創造的・重要度の高い作業に割り当てます。",
        "出張や体調がいまひとつの日用に「5分ミニ版」を用意し、完璧主義による途切れを防ぎます。"
      ]
    },
    "de": {
      "T": "Hochklarer Zirkadian-Start — Deinen Erfolgsrhythmus halten",
      "D": "Dein Morgen schützt autonome Energie und proaktiven Fokus gleichermaßen. Bleib flexibel, damit volle Wochen kein Alles-oder-Nichts-Abbruch werden.",
      "S": "Halte deinen 20-Minuten-Anker stabil — und nutze an hektischen Tagen einfach das 5-Minuten-Minimum „Wasser + Tageslicht“.",
      "L": [
        "Schütze dein abendliches Runterfahren — gute Morgen beginnen 90 Minuten vor dem Schlafen.",
        "Nutze deine klarsten ersten 90 Minuten für tiefe, wirkungsvolle Fokusarbeit.",
        "Halte eine 5-Minuten-Reise-/Stress-Variante bereit, damit Perfektionismus keine Serien bricht."
      ]
    },
    "fr": {
      "T": "Lancement circadien haute clarté — Préservez votre rythme gagnant",
      "D": "Votre matinée protège autant l’énergie nerveuse que la concentration proactive. Gardez de la souplesse pour éviter le piège du tout-ou-rien.",
      "S": "Gardez votre ancre de 20 minutes — et les matins pressés, honorez simplement le minimum « eau + lumière du jour 5 min ».",
      "L": [
        "Protégez votre sas du soir : une belle matinée commence 90 minutes avant de dormir.",
        "Allouez vos 90 premières minutes les plus lucides à votre travail profond à fort impact.",
        "Gardez une version courte de 5 min pour les voyages afin de ne jamais casser par perfectionnisme."
      ]
    },
    "es": {
      "T": "Arranque circadiano nítido — Mantén tu ritmo flexible y constante",
      "D": "Tu mañana protege energía autonómica y foco proactivo. Conserva una versión breve de 5 minutos para viajes o días pesados.",
      "S": "Mantén constante tu ancla de 20 minutos — y en días caóticos cumple solo el piso de 5 minutos: agua + luz natural.",
      "L": [
        "Cuida también el cierre nocturno: las buenas mañanas nacen 90 minutos antes de dormir.",
        "Dedica tus primeros 90 minutos limpios a trabajo creativo o de alto impacto.",
        "Usa la versión mínima de 5 minutos en viajes para no romper racha por perfeccionismo."
      ]
    },
    "pt": {
      "T": "Largada circadiana firme — Preserve ritmo flexível",
      "D": "Sua manhã protege energia e foco proativo sem perfeccionismo rígido.",
      "S": "Sustente seus 20 minutos — e em manhãs corridas cumpra apenas o piso de 5 minutos: água + luz natural.",
      "L": [
        "Proteja a desaceleração noturna: boas manhãs começam 90 min antes de dormir.",
        "Invista os primeiros 90 minutos lúcidos em trabalho criativo ou estratégico.",
        "Mantenha uma versão de 5 min para viagens sem quebrar constância."
      ]
    }
  }
};

  var STORAGE_KEY = 'dopabrain_morning_arch_v1';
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

  function loc(obj) {
    return obj[state.lang] || obj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'morning_architect_complete', {
        tool_slug: 'morning-energy-architect',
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
    return { pct: pct, band: band, tier: loc(TIERS[band]) };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();

    document.getElementById('verdictTitle').textContent = res.tier.T;
    document.getElementById('verdictDesc').textContent = res.tier.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier.S;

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
    res.tier.L.forEach(function (item) {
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
      var shareUrl = 'https://dopabrain.com/portal/tools/morning-energy-architect.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'morning-energy-architect',
        filename: 'dopabrain-morning-energy-architect-card.png',
        badge: t('kicker'),
        headline: res.tier.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel'), value: res.pct + '%' },
          { label: t('cardModeLabel'), value: res.band.toUpperCase() }
        ],
        quote: res.tier.S,
        accent: '#eab308',
        accent2: '#10b981'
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
