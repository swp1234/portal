/* Night-Shift & Rotating-Shift Circadian Sleep Anchor
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Night-Shift & Rotating-Shift Circadian Sleep Anchor | DopaBrain",
    "metaDesc": "Working nights or rotating shifts and struggling to stay asleep past noon? Audit 5 circadian-light and caffeine leaks locally and lock in a protected anchor sleep window.",
    "kicker": "SHIFT WORK SLEEP • ANCHOR CIRCADIAN PROTOCOL",
    "heroTitle": "Night-Shift & Rotating-Shift Circadian Sleep Anchor",
    "heroLead": "Working nights or rotating shifts and struggling to stay asleep past noon? Audit 5 circadian-light and caffeine leaks locally and lock in a protected anchor sleep window.",
    "chip1": "5 Shift Sleep Leaks",
    "chip2": "Light & Anchor Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR SHIFT-WORK SLEEP DISRUPTORS (1 = PROTECTED, 5 = SEVERE)",
    "step1Title": "What is breaking up your daytime sleep or shift transitions?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My consistent 4-hour \"anchor sleep\" overlap window across work & off days (100% local):",
    "ctaBtn": "Build My Shift Circadian Plan",
    "resultBadge": "STEP 2 • YOUR SHIFT-WORKER LIGHT & ANCHOR PROTOCOL",
    "noteTitle": "My Protected Anchor Sleep Window",
    "meterLabel": "Circadian Protection Score",
    "scriptTitle": "Household Daytime-Sleep Boundary Line",
    "stepsTitle": "3 Evidence-Based Circadian Moves for Shift Workers",
    "stickyTitle": "Need steady brown noise to block daytime street & household noise?",
    "stickySub": "Open the free White Noise & Sound Masking Mixer",
    "stickyBtn": "Sound Masker →",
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
    "title": "야간·교대근무 수면 앵커 & 생체리듬 보호 플래너 | DopaBrain",
    "metaDesc": "야간·교대근무 후 정오만 되면 눈이 번쩍 떠져 만성 피로에 시달리나요? 5가지 빛·카페인·체온 방해 요인을 점검하고 안정적인 앵커 수면 구간을 설계하세요.",
    "kicker": "교대·야간근무 수면 · 생체시계 앵커 플래너",
    "heroTitle": "야간·교대근무 수면 앵커 & 생체리듬 보호 플래너",
    "heroLead": "야간·교대근무 후 정오만 되면 눈이 번쩍 떠져 만성 피로에 시달리나요? 5가지 빛·카페인·체온 방해 요인을 점검하고 안정적인 앵커 수면 구간을 설계하세요.",
    "chip1": "5가지 교대수면 누수",
    "chip2": "빛·앵커 수면 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 야간·교대근무 수면 방해 요인 점검 (1 = 양호, 5 = 심각)",
    "step1Title": "낮 수면이나 교대 전환 시 가장 크게 리듬을 깨뜨리는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 근무일과 휴무일에 공통으로 지킬 4시간 \"앵커 수면\" 고정 구간 (100% 로컬):",
    "ctaBtn": "내 교대근무 수면 앵커 플랜 보기",
    "resultBadge": "2단계 • 교대근무자 빛 조절 및 앵커 수면 프로토콜",
    "noteTitle": "나의 고정 앵커 수면 구간",
    "meterLabel": "생체시계 보호 지수",
    "scriptTitle": "낮 수면을 지키기 위한 가족·주변 안내 문장",
    "stepsTitle": "교대근무 수면 질을 높이는 3가지 핵심 전략",
    "stickyTitle": "낮 수면 중 바깥 소음과 생활 소음을 덮어줄 브라운노이즈가 필요하신가요?",
    "stickySub": "무료 화이트노이즈 사운드 믹서로 조용한 낮 수면 환경 만들기",
    "stickyBtn": "소음 차단 →",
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
    "title": "夜班与轮班工作者昼夜节律“锚定睡眠”保护方案 | DopaBrain",
    "heroTitle": "夜班与轮班工作者昼夜节律“锚定睡眠”保护",
    "heroLead": "早上下夜班迎着大太阳回家、白天睡不满5小时就被门铃吵醒？本地核查5大昼夜冲突漏斗，建起墨镜挡光 + 100%遮光 + 休息日“4小时交集锚定窗”。",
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
    "metaDesc": "上大夜班或倒班，一到中午12点就惊醒再也睡不着？本地排查5大轮班晨光与咖啡因破坏源，锁好保护白昼恢复力的4小时固定锚定睡眠窗口。",
    "kicker": "轮班睡眠 • 夜班与倒班昼夜节律锚定方案",
    "chip1": "5大轮班漏斗",
    "chip2": "光线与锚定计划",
    "step1Badge": "第 1 步 • 评估轮班白天睡眠受扰度（1 = 安稳，5 = 严重碎片化）",
    "step1Title": "是什么在不断撕裂你的白天补觉质量与倒班过渡期？",
    "step1Sub": "回答和轮班锚定区间100%存本地浏览器，保护隐私作息。",
    "inputLabel": "选填：我在上班日与休假日期间都能重合保持的4小时“核心锚定睡眠”窗口（100%本地）：",
    "ctaBtn": "生成我的轮班生物钟护眠方案",
    "resultBadge": "第 2 步 • 你的轮班光照调控与锚定睡眠协议",
    "noteTitle": "我选定的4小时重叠锚定睡眠窗",
    "meterLabel": "轮班生物钟保护得分",
    "scriptTitle": "告知家人与室友白天睡眠边界的沟通句",
    "stepsTitle": "显著拉长夜班族白天深睡时长的3条昼夜科学招式",
    "stickyTitle": "需要持续稳重的棕色白噪音屏蔽白天的街头车流与客厅动静吗？",
    "stickySub": "打开免费白噪音与声音掩蔽混音器",
    "stickyBtn": "声音掩蔽 →"
  },
  "ja": {
    "title": "夜勤・シフト勤務サーカディアン「アンカー睡眠」保護プラン | DopaBrain",
    "heroTitle": "夜勤・シフト勤務の体内時計アンカー睡眠プラン",
    "heroLead": "朝日の通勤で覚醒してしまい昼間に十分眠れない夜勤・交代勤務の方へ。5つの光・音漏れをローカル点検し、遮光＋サングラス＋休日共通の4時間アンカー睡眠を組めます。",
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
    "metaDesc": "夜勤明けに正午過ぎでパッと目が覚めて慢性的な睡眠不足に陥っていませんか？5つの光・カフェイン阻害要因を点検し、シフトと休日を繋ぐ4時間アンカー睡眠を設計します。",
    "kicker": "シフト勤務睡眠 • 夜勤の体内時計アンカー戦略",
    "chip1": "5つの夜勤漏れ",
    "chip2": "光＆アンカー計画",
    "step1Badge": "STEP 1 • シフト勤務の昼間睡眠妨害度を評価（1 = 安定、5 = 分断深刻）",
    "step1Title": "昼間の睡眠やシフト切り替えを最も乱している要因は何ですか？",
    "step1Sub": "回答や睡眠時間枠メモはブラウザ内にのみ保存され外部へ送信されません。",
    "inputLabel": "任意：夜勤日と休日の両方で毎日重ねて守る4時間の「アンカー睡眠」時間帯（100% ローカル）：",
    "ctaBtn": "シフト体内時計プランを作成する",
    "resultBadge": "STEP 2 • 交代勤務者のための光制御＆アンカー睡眠手順",
    "noteTitle": "私が固定したアンカー睡眠時間帯",
    "meterLabel": "生体リズム保護スコア",
    "scriptTitle": "家族・同居人へ昼睡眠の境界を伝える一言",
    "stepsTitle": "夜勤の昼間睡眠時間を劇的に延ばす3つの科学アプローチ",
    "stickyTitle": "昼間の街の音や生活音をしっかり覆う安定したブラウンノイズを流しますか？",
    "stickySub": "無料のホワイトノイズ・遮音ミキサーを開く",
    "stickyBtn": "音を遮断 →"
  },
  "es": {
    "title": "Planificador de Sueño Ancla y Ritmo Circadiano para Turno Nocturno | DopaBrain",
    "metaDesc": "¿Trabajas de noche o turnos rotativos y no logras dormir profundo de día? Audita 5 bloqueos circadianos y diseña tu sueño ancla de 4 horas con manejo de luz.",
    "kicker": "TURNO NOCTURNO • ANCLA CIRCADIANA Y CONTROL DE LUZ",
    "heroTitle": "Guía de Sueño Ancla para el Turno Nocturno",
    "heroLead": "¿La luz de las 8 AM corta tu melatonina justo cuando vuelves a dormir? Evalúa 5 fugas circadianas en tu navegador y arma tu bloque fijo de sueño ancla.",
    "chip1": "Ancla de 4 horas",
    "chip2": "Gafas de regreso",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU DESFASE EN TURNO NOCTURNO (1 = ESTABLE, 5 = AGOTADO)",
    "step1Title": "¿Qué está saboteando tu descanso diurno o transición entre turnos?",
    "step1Sub": "Tus datos permanecen 100% en tu navegador local.",
    "inputLabel": "Opcional: Tu horario actual de turno nocturno (ej. 22:00 a 06:00 — 100% local):",
    "ctaBtn": "Crear mi horario de sueño ancla",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE SUEÑO ANCLA Y EXPOSICIÓN A LA LUZ",
    "noteTitle": "Horario de turno registrado",
    "meterLabel": "Estabilidad circadiana",
    "scriptTitle": "Regla de oro para proteger la ventana ancla en casa",
    "stepsTitle": "3 palancas de luz y cafeína que salvan el turno de noche",
    "stickyTitle": "¿Te cuesta desconectar el cerebro al salir del trabajo?",
    "stickySub": "Descubre el ritual de aterrizaje y sueño en 2 minutos",
    "stickyBtn": "Mente en calma →",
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
    "title": "Guia de Sono Âncora e Ritmo Circadiano para Turno Noturno | DopaBrain",
    "metaDesc": "Trabalha na madrugada ou em escala 12x36 e não consegue dormir fundo de dia? Mapeie 5 quebras circadianas e monte seu bloco fixo de sono âncora de 4 horas.",
    "kicker": "TURNO DA NOITE • SONO ÂNCORA E CONTROLE DE LUZ",
    "heroTitle": "Plano de Sono Âncora para o Turno Noturno",
    "heroLead": "A luz forte da manhã corta sua melatonina bem na hora de voltar para casa? Audite 5 fugas circadianas localmente e proteja seu bloco fixo de sono.",
    "chip1": "Âncora de 4 horas",
    "chip2": "Óculos no trajeto",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU DESGASTE NA MADRUGADA (1 = ESTÁVEL, 5 = EXAUSTO)",
    "step1Title": "O que mais atrapalha seu sono diurno ou a virada de folga?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: Seu horário de plantão ou turno (ex.: 22h às 6h — 100% local):",
    "ctaBtn": "Gerar meu plano de sono âncora",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE SONO ÂNCORA E LUZ ESTRATÉGICA",
    "noteTitle": "Horário de turno salvo localmente",
    "meterLabel": "Estabilidade circadiana",
    "scriptTitle": "Combinado claro para blindar seu quarto durante o dia",
    "stepsTitle": "3 ajustes de luz e cafeína para atravessar turnos noturnos",
    "stickyTitle": "A mente continua ligada mesmo quando você deita de manhã?",
    "stickySub": "Experimente a técnica de embaralhamento cognitivo em 2 min",
    "stickyBtn": "Dormir melhor →",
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
    "title": "Nachtschicht & Wechselschicht: Zirkadianer Schlaf-Anker | DopaBrain",
    "heroTitle": "Nacht- & Schichtarbeit Zirkadianer Schlaf-Anker",
    "heroLead": "Helles Morgenlicht auf dem Heimweg und Tageslärm zerschießen deinen Erholungsschlaf? Prüfe 5 typische Schicht-Lecks lokal und baue deinen stabilen Licht- & Ankerplan.",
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
    "metaDesc": "Nach der Nachtschicht mittags hellwach trotz Erschöpfung? Prüfe 5 Licht- und Koffein-Lecks lokal und sichere dir ein festes 4-Stunden-Ankerschlaf-Fenster.",
    "kicker": "SCHICHTARBEIT-SCHLAF • ZIRKADIANES ANKER-PROTOKOLL",
    "chip1": "5 Schicht-Lecks",
    "chip2": "Licht & Anker-Plan",
    "step1Badge": "SCHRITT 1 • SCHICHT-SCHLAFSTÖRER PRÜFEN (1 = GESCHÜTZT, 5 = STARK GESTÖRT)",
    "step1Title": "Was reißt deinen Tagschlaf oder die Schichtübergänge immer wieder auseinander?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein überlappendes 4-Std.-„Ankerschlaf“-Fenster für Arbeits- & freie Tage (100 % lokal):",
    "ctaBtn": "Meinen Schicht-Schlafplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN LICHT- & ANKERSCHLAF-PROTOKOLL",
    "noteTitle": "Mein geschütztes Ankerschlaf-Fenster",
    "meterLabel": "Zirkadianer Schutz-Index",
    "scriptTitle": "Klare Haushalts-Grenze für deine Schlafzeit am Tag",
    "stepsTitle": "3 erforschte chronobiologische Tipps für Schichtarbeit",
    "stickyTitle": "Gleichmäßiges Brown Noise gegen Straßen- & Haushaltsgeräusche am Tag?",
    "stickySub": "Kostenlosen White-Noise-Soundmasker öffnen",
    "stickyBtn": "Geräuschschutz →"
  },
  "fr": {
    "title": "Travail de Nuit & Postes Rotatifs : Ancre Circadienne | DopaBrain",
    "heroTitle": "Ancre Circadienne pour Travail de Nuit & Postes",
    "heroLead": "La lumière du matin au retour casse votre mélatonine et raccourcit votre sommeil diurne ? Auditez 5 pertubateurs en local pour poser lunettes sombres, noir complet et ancre de 4h.",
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
    "metaDesc": "En horaires de nuit ou décalés avec un réveil forcé dès midi ? Auditez 5 fuites lumière/caféine en local et verrouillez un créneau fixe de sommeil d’ancrage.",
    "kicker": "SOMMEIL POSTÉ • PROTOCOLE ANCRE CIRCADIENNE",
    "chip1": "5 fuites postées",
    "chip2": "Plan lumière & ancre",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES PERTURBATEURS DIURNES (1 = PROTÉGÉ, 5 = HACHÉ)",
    "step1Title": "Qu’est-ce qui fragmente votre sommeil de jour ou vos changements de rythme ?",
    "step1Sub": "Vos horaires restent 100 % privés et locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Ma fenêtre fixe de 4h de « sommeil d’ancrage » commune aux jours travaillés et repos (100 % local) :",
    "ctaBtn": "Construire mon plan circadien posté",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE LUMIÈRE & ANCRAGE",
    "noteTitle": "Mon créneau protégé de sommeil d’ancrage",
    "meterLabel": "Score de protection circadienne",
    "scriptTitle": "Message clair pour protéger votre sommeil diurne à la maison",
    "stepsTitle": "3 leviers chronobiologiques éprouvés pour travailleurs postés",
    "stickyTitle": "Un bruit brun continu pour masquer les bruits de rue et de maison en journée ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc anti-bruit gratuit",
    "stickyBtn": "Masquage son →"
  },
  "ru": {
    "title": "Якорный сон для ночных смен | DopaBrain",
    "heroTitle": "Якорный сон для ночных смен",
    "heroLead": "Защитите дневной сон от утреннего света и настройте стабильный циркадный якорь.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "नाइट-शिफ्ट सर्केडियन स्लीप एंकर प्लानर | DopaBrain",
    "heroTitle": "नाइट-शिफ्ट सर्केडियन स्लीप एंकर प्लानर",
    "heroLead": "सुबह की धूप व कैफीन को नियंत्रित करें और शिफ्ट वर्क के लिए स्थिर नींद एंकर बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Tidur Jangkar Shift Malam | DopaBrain",
    "heroTitle": "Perencana Tidur Jangkar Shift Malam",
    "heroLead": "Atur pemblokiran cahaya pagi dan jadwal tidur jangkar untuk pekerja shift malam.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Gece Vardiyası Sirkadiyen Uyku Planlayıcı | DopaBrain",
    "heroTitle": "Gece Vardiyası Sirkadiyen Uyku Planlayıcı",
    "heroLead": "Sabah ışığı sızıntılarını engelleyin ve vardiya için sabit uyku penceresi kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "morning_commute_sun",
    "en": "Unfiltered Morning Sun — Driving home into bright daylight without dark sunglasses",
    "ko": "퇴근길 직사광선 — 선글라스 없이 밝은 아침 햇빛을 그대로 쬐며 귀가함",
    "zh": "早班下班直面毫无遮挡的刺眼清晨阳光——没戴深色墨镜直接把褪黑素刹停",
    "ja": "朝帰りの無防備な日光——遮光サングラスなしで強い朝日を浴びて帰宅しメラトニンが止まる",
    "de": "Ungefiltertes Morgenlicht auf dem Heimweg ohne dunkle Sonnenbrille stoppt das Melatonin",
    "fr": "Soleil matinal sans lunettes noires au trajet retour qui stoppe aussitôt la mélatonine",
    "es": "Luz solar al volver — Recibir sol directo en el trayecto de regreso antes de dormir",
    "pt": "Sol forte na volta — Pegar claridade plena no trajeto antes de conseguir dormir"
  },
  {
    "id": "late_shift_caffeine",
    "en": "Late-Shift Caffeine — Drinking coffee or energy drinks in the last 5 hours of a shift",
    "ko": "근무 후반 카페인 — 퇴근 5시간 이내에 커피·에너지음료를 마심",
    "zh": "夜班收尾前5小时仍喝浓茶咖啡——睡前咖啡因还没代谢完导致白天浅睡多梦",
    "ja": "シフト終盤のカフェイン——退勤5時間以内にコーヒーや栄養ドリンクを飲んでしまう",
    "de": "Spätes Koffein in den letzten 5 Schichtstunden sabotiert den anschließenden Tagschlaf",
    "fr": "Caféine dans les 5 dernières heures du poste qui fragmente le sommeil diurne",
    "es": "Cafeína tardía — Tomar café o energéticos pasada la mitad del turno",
    "pt": "Cafeína tardia — Tomar café ou energético na segunda metade do plantão"
  },
  {
    "id": "light_noise_bedroom",
    "en": "Daytime Light & Noise Leaks — Thin curtains, doorbell chimes, or phone pings during sleep",
    "ko": "낮 빛·소음 유입 — 암막 부족, 택배·초인종·알림 때문에 낮잠이 자주 끊김",
    "zh": "白天卧室透光与门铃手机噪音——遮光窗帘不够黑、快递外卖铃声随时吵醒",
    "ja": "昼間の光と騒音漏れ——遮光不足やチャイム・配達・通知で昼眠がすぐ切れてしまう",
    "de": "Tageslicht durch dünne Vorhänge sowie Türklingeln und Handy-Pings während des Schlafs",
    "fr": "Lumière du jour, sonnettes ou notifications qui coupent le sommeil en journée",
    "es": "Sin sueño ancla fijo — Cambiar por completo de horario en los días libres",
    "pt": "Sem janela âncora — Virar totalmente os horários nos dias de folga"
  },
  {
    "id": "full_flip_days_off",
    "en": "Extreme Off-Day Flip — Swinging 12 hours back to full daytime schedule on every 2-day break",
    "ko": "휴무일 극단 반전 — 이틀 쉴 때마다 12시간 리듬을 완전히 뒤집어 시차병 반복",
    "zh": "短短两天休假强行翻转12小时变回全白昼作息——相当于每4天来回横跨地球倒时差",
    "ja": "2日休みの極端な昼夜反転——休みのたびに12時間丸ごと昼型へ戻して時差ボケを繰り返す",
    "de": "Radikaler 12-Std.-Wechsel an freien Tagen zwingt den Körper ständig in permanenten Jetlag",
    "fr": "Bascule totale de 12h les jours de repos qui recrée un décalage horaire permanent",
    "es": "Cuarto luminoso o ruidoso — Entrar claridad por persianas o ruido urbano de mañana",
    "pt": "Quarto claro ou barulhento — Luz pelas frestas e movimento da casa de manhã"
  },
  {
    "id": "heavy_pre_bed_meal",
    "en": "Heavy Pre-Sleep Meal — Eating a large sugary or greasy meal right before daytime bedtime",
    "ko": "취침 직전 과식 — 낮 취침 직전 무거운 식사로 소화·체온 각성이 지속됨",
    "zh": "白天睡觉前猛吃高油高糖大餐——胃部高速消化产热让核心体温降不下来",
    "ja": "昼就寝直前の重い食事——脂っこい・甘い大食いで消化熱と血糖が上がり寝つきが悪い",
    "de": "Schwere, fettige oder zuckerreiche Mahlzeit direkt vor dem Tagschlaf stört das Einschlafen",
    "fr": "Repas copieux ou sucré juste avant de dormir le matin qui élève la température interne",
    "es": "Comida pesada en madrugada — Cenar abundante entre 02:00 y 05:00",
    "pt": "Refeição pesada de madrugada — Comer pratos pesados entre 2h e 5h da manhã"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Circadian Clash — Block Morning Light & Lock In Blackout Conditions First",
      "D": "Circadian researcher Charmane Eastman proved that morning sunlight on the commute home tells the brain’s master clock (SCN) to halt melatonin immediately. Wearing dark wraparound sunglasses on the way home plus full blackout curtains adds 60–90 minutes of daytime sleep.",
      "S": "\"Daytime between 8 AM and 3 PM is my true midnight—my phone stays on Do Not Disturb and my room stays cool, dark, and quiet.\"",
      "L": [
        "Put on dark blue-blocking sunglasses BEFORE stepping outside after your night shift.",
        "Cut all caffeine at least 5–6 hours before your planned daytime bedtime.",
        "Combine blackout curtains (or a contoured sleep mask) + cool 18–20°C room + continuous brown noise."
      ]
    },
    "ko": {
      "T": "생체시계 충돌 심함 — 퇴근길 햇빛 차단과 암막·소음 차단을 최우선으로 세팅하세요",
      "D": "생체리듬 연구에 따르면 야간 퇴근길 아침 햇빛은 뇌 시교차상핵(SCN)에 즉시 기상 신호를 보내 멜라토닌을 끊습니다. 퇴근 시 짙은 선글라스 착용과 완전 암막·소음 마스킹만으로 낮 수면이 1시간 이상 깊어집니다.",
      "S": "\"오전 8시~오후 3시는 나만의 한밤중이야. 방해금지·암막·소음 차단으로 이 시간을 온전히 지킬게.\"",
      "L": [
        "야간 퇴근 후 건물 밖으로 나가기 전에 미리 짙은 선글라스를 착용하세요.",
        "목표 낮 취침 5~6시간 전부터는 모든 카페인 섭취를 중단하세요.",
        "완전 암막 커튼(또는 수면안대) + 서늘한 19도 안팎 온도 + 연속 브라운노이즈를 결합하세요."
      ]
    },
    "zh": {
      "T": "高度节律撕裂——立刻下夜班戴墨镜 + 打造卧室绝对黑夜仓",
      "D": "昼夜节律专家Charmane Eastman研究证明：早上下夜班回家路上那20分钟晨光，会直接向大脑视交叉上核(SCN)下达“天亮了停止分泌褪黑素”的指令。戴深色包裹墨镜加全遮光环境能多抢回60–90分钟白天睡眠！",
      "S": "“早上8点到下午3点就是属于我的真正深夜——手机严守勿扰，卧室保持冰凉、伸手不见五指且安静。”",
      "L": [
        "夜班收工跨出大楼【之前】就先戴好深色防蓝光/包裹型墨镜挡住清晨强光",
        "把所有含咖啡因饮品死死卡在计划白天入睡前5–6小时全部停掉",
        "用全遮光帘（或立体遮光眼罩）+ 18–20°C凉爽室温 + 持续棕色白噪音打造昼夜屏蔽舱"
      ]
    },
    "ja": {
      "T": "生体リズム衝突が大きい状態——まず「退勤前のサングラス」と「完全暗室」を確保",
      "D": "概日リズム研究者チャーメイン・イーストマンらの研究では、夜勤明けの帰宅時の強い朝日が脳の体内時計(SCN)にメラトニン停止を命じることが証明されています。遮光だけで60〜90分睡眠が伸びます。",
      "S": "「午前8時〜午後15時は私にとっての真夜中。スマホはおやすみモード、部屋は涼しく真っ暗で静かに保つ。」",
      "L": [
        "夜勤明けで建物の外へ一歩出る【前に】濃い遮光・ブルーライトカットサングラスを掛ける",
        "昼の就寝予定時刻の遅くとも5〜6時間前までにすべてのカフェインを完全に終える",
        "完全遮光カーテン（または立体アイマスク）＋18〜20°Cの涼しさ＋連続ブラウンノイズを組み合わせる"
      ]
    },
    "de": {
      "T": "Starker Schicht-Konflikt — Zuerst Rückweg-Sonnenbrille & echte Dunkelheit sichern",
      "D": "Chronobiologin Charmane Eastman belegte: Morgenlicht auf dem Heimweg stoppt im Hirn-Taktgeber (SCN) sofort die Melatonin-Ausschüttung. Eine dunkle Rundum-Brille plus Verdunklung schenkt 60–90 Min. mehr Tagschlaf.",
      "S": "„Zwischen 8 und 15 Uhr ist meine echte Mitternacht — Handy auf Nicht-stören und das Zimmer kühl, stockdunkel und ruhig.“",
      "L": [
        "Dunkle Rundum-Sonnenbrille aufsetzen, BEVOR du nach der Nachtschicht vor die Tür trittst",
        "Koffein mindestens 5–6 Stunden vor dem geplanten Tagschlaf strikt beenden",
        "Verdunklungsvorhänge (oder Schlafmaske) + kühle 18–20 °C + durchgehendes Brown Noise kombinieren"
      ]
    },
    "fr": {
      "T": "Fort conflit circadien — Bloquez la lumière du matin & installez le noir complet",
      "D": "Les travaux de Charmane Eastman prouvent que la lumière matinale du trajet retour coupe aussitôt la mélatonine dans le noyau suprachiasmatique. Lunettes sombres + obscurité totale ajoutent 60 à 90 min de sommeil.",
      "S": "« Entre 8h et 15h, c’est ma vraie nuit : téléphone en Ne Pas Déranger, pièce fraîche, obscure et calme. »",
      "L": [
        "Mettre des lunettes de soleil enveloppantes AVANT de sortir du travail après un poste de nuit",
        "Stopper toute caféine au moins 5 à 6 heures avant le coucher diurne prévu",
        "Associer rideaux occultants (ou masque), chambre fraîche à 18–20 °C et bruit brun continu"
      ]
    },
    "es": {
      "T": "Jet-lag nocturno severo — Blindaje con gafas oscuras y Sueño Ancla de 4 horas",
      "D": "La medicina del sueño usa el \"Sueño Ancla\": mantener exactamente las mismas 4 horas de sueño tanto en días de trabajo como en días libres (p. ej. 08:30–12:30), evitando que el reloj biológico se rompa cada semana.",
      "S": "\"Entre las 08:30 y las 12:30 estoy en mi ventana ancla de sueño: teléfono en silencio salvo emergencia.\"",
      "L": [
        "Usa gafas oscuras envolventes apenas salgas del trabajo hasta entrar en tu habitación oscura.",
        "Corta cafeína 5 horas antes de irte a dormir (si duermes a las 08:30, último café antes de las 03:30).",
        "Oscuridad total (cortina blackout o antifaz 3D) y ruido marrón constante para tapar timbres matutinos."
      ]
    },
    "pt": {
      "T": "Descompasso circadiano severo — Óculos escuros na volta e Sono Âncora de 4h",
      "D": "A medicina do sono recomenda o \"Sono Âncora\": manter um bloco fixo idêntico de 4 horas dormindo tanto nos dias de turno quanto nas folgas (ex.: 8h30 às 12h30) para o corpo não sofrer jet lag semanal.",
      "S": "\"Das 8h30 às 12h30 estou no meu sono âncora: celular no silencioso, só atendo emergência.\"",
      "L": [
        "Coloque óculos escuros fechados na saída do plantão e só tire dentro do quarto já escuro.",
        "Corte cafeína pelo menos 5h antes de deitar (se dorme às 8h30, último café antes das 3h30).",
        "Feche frestas de luz com blecaute ou máscara 3D e ligue ruído marrom para cobrir barulho de rua."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Partial Protection — Use Compromise Anchor Sleep on Off Days",
      "D": "Your bedroom setup is decent, yet full 12-hour off-day flips keep creating permanent jet lag. Keeping a 3–4 hour overlapping \"anchor sleep\" window softens transitions dramatically.",
      "S": "\"Keeping a steady 4-hour anchor sleep protects both my shift alertness and my days off.\"",
      "L": [
        "On days off after nights, take a shorter morning recovery sleep + stay up slightly later rather than swinging 12 hours abruptly.",
        "Use bright light intentionally during the first half of your night shift.",
        "Eat your main meal early in the shift and keep pre-bed food light and warm."
      ]
    },
    "ko": {
      "T": "부분 보호 상태 — 휴무일에도 \"절충 앵커 수면\"으로 시차 피로를 줄이세요",
      "D": "수면 환경은 갖춰졌지만 휴무일마다 리듬을 완전히 뒤집으면 매주 시차병을 겪게 됩니다. 근무일과 휴무일에 3~4시간 겹치는 \"앵커 수면\"을 유지하면 훨씬 덜 피곤합니다.",
      "S": "\"4시간 겹치는 앵커 수면을 지켜야 근무일 집중력과 휴무일 컨디션을 둘 다 지킬 수 있어.\"",
      "L": [
        "야간 근무 후 휴무일에는 리듬을 12시간 확 뒤집지 말고 3~4시간 겹치는 절충 구간을 유지하세요.",
        "야간 근무 전반부에 밝은 조명을 의도적으로 활용해 각성을 도우세요.",
        "주 식사는 근무 초반에 마치고 낮 취침 전에는 가벼운 간식 정도로 조절하세요."
      ]
    },
    "zh": {
      "T": "部分防护到位——休息日采用温和折衷的“4小时交集锚定睡眠”",
      "D": "卧室硬件已经不错，主要痛苦源于休假两天彻底翻回朝九晚五。在工作日与休假日重叠守住同一块3–4小时睡眠窗口，过渡疲惫会骤降。",
      "S": "“每天重合锁住稳定的4小时锚定睡眠窗，同时护好我的夜班清醒与休假活力。”",
      "L": [
        "夜班结束后的休息日先睡一段短早上补觉、晚上晚些入睡，别急转12小时全反转",
        "值大夜班前半段刻意接触室内明亮灯光保持清醒基准",
        "把正餐留在夜班前半程吃，白天睡觉前只垫少量温暖清淡小食"
      ]
    },
    "ja": {
      "T": "部分的な保護——休日に折衷案の「4時間アンカー睡眠」を取り入れる段階",
      "D": "寝室環境は整っていますが、休日の12時間まるごと反転が時差疲れを生んでいます。共通の3〜4時間睡眠枠を残すと驚くほど楽になります。",
      "S": "「4時間の共通アンカー睡眠を守ることが、夜勤の集中と休日の元気を両方守る。」",
      "L": [
        "夜勤明けの休日はいきなり12時間昼型に戻さず、朝の短い仮眠＋少し遅めの夜就寝で緩やかに繋ぐ",
        "夜勤の前半パートでは意識的に明るい照明を使って覚醒リズムを保つ",
        "メインの食事はシフトの前半に摂り、昼の就寝前は温かく軽い軽食にとどめる"
      ]
    },
    "de": {
      "T": "Teilweiser Schutz — An freien Tagen einen Kompromiss-Ankerschlaf nutzen",
      "D": "Dein Schlafzimmer passt gut, nur die kompletten 12-Stunden-Sprünge an freien Tagen erzeugen Dauerjetlag. Ein überlappendes 3–4-Std.-Ankerfenster glättet den Wechsel enorm.",
      "S": "„Ein stabiles 4-Std.-Ankerschlaf-Fenster schützt sowohl meine Schicht-Wachheit als auch meine freien Tage.“",
      "L": [
        "Nach Nachtschichten am freien Tag zuerst kürzer morgens schlafen & etwas später ins Bett statt 12-Std.-Umbruch",
        "In der ersten Hälfte der Nachtschicht bewusst helles Licht nutzen",
        "Die Hauptmahlzeit früh in der Schicht essen und vor dem Tagschlaf nur leicht & warm"
      ]
    },
    "fr": {
      "T": "Protection partielle — Adoptez un sommeil d’ancrage compromis les jours de repos",
      "D": "Votre chambre est adaptée, mais basculer brutalement de 12h sur vos repos crée un décalage constant. Conserver 3–4h de sommeil communes adoucit nettement la transition.",
      "S": "« Garder une fenêtre fixe de 4h d’ancrage protège autant ma vigilance en poste que mes jours off. »",
      "L": [
        "Les jours de repos, faire un court sommeil le matin + coucher un peu plus tard au lieu d’inverser de 12h",
        "S’exposer à une lumière vive durant la première moitié du poste de nuit",
        "Prendre le repas principal tôt dans le poste et garder un encas léger et tiède avant de dormir"
      ]
    },
    "es": {
      "T": "Desajuste moderado — Protege el último tramo sin café y ordena comidas",
      "D": "Logras dormir algunas horas de día, pero las transiciones a tus días libres aún dejan resaca física.",
      "S": "\"Hoy corto café a las 03:00 y ceno ligero antes de las 02:00 para dormir hondo al llegar.\"",
      "L": [
        "Haz tu comida principal antes de medianoche y deja algo suave como yogur o fruta tras las 02:00.",
        "Si rotas a día libre, duerme una siesta corta (3–4 h) la primera mañana para cenar con normalidad.",
        "Recibe 15 min de luz solar apenas despiertes en la tarde para estabilizar energía."
      ]
    },
    "pt": {
      "T": "Desajuste moderado — Antecipe o corte de café e ajuste o horário das refeições",
      "D": "Você consegue dormir algumas horas de dia, mas a virada para os dias de folga ainda derruba sua energia.",
      "S": "\"Hoje paro com o café às 3h e faço lanche leve na madrugada para apagar rápido quando chegar.\"",
      "L": [
        "Concentre a refeição principal antes da meia-noite e deixe opções leves após as 2h.",
        "Na transição para folga, durma só 3–4h pela manhã e levante no começo da tarde.",
        "Pegue 15 min de sol logo ao acordar para avisar ao cérebro que seu dia começou."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Pro-Grade Shift Sleep Hygiene — Keep Guarding Your Light Timing",
      "D": "You have mastered the hardest circadian discipline in modern work. Keep protecting your blackout zone and strategic caffeine cutoff.",
      "S": "\"Light timing and dark recovery are my strongest performance tools on shift work.\"",
      "L": [
        "Keep your bedroom strictly cool and phone-silenced during daytime sleep.",
        "Use a short 20-minute prophylactic nap before starting a fresh block of nights.",
        "Review caffeine timing whenever your shift rotation changes."
      ]
    },
    "ko": {
      "T": "숙련된 교대 수면 관리 — 빛·카페인 타이밍을 훌륭하게 지키고 있습니다",
      "D": "가장 어려운 교대근무 생체리듬 관리를 매우 잘 실천하고 계십니다. 지금의 빛 차단과 카페인 컷오프 원칙을 꾸준히 유지하세요.",
      "S": "\"빛 타이밍과 어두운 회복 환경이 교대근무 컨디션을 지키는 최고의 무기다.\"",
      "L": [
        "낮 수면 시간 동안 서늘한 침실과 방해금지 모드를 계속 유지하세요.",
        "새 야간 로테이션 시작 전 20분 예방적 낮잠으로 첫날 피로를 줄이세요.",
        "교대 스케줄이 바뀔 때마다 카페인 컷오프 시각을 함께 재조정하세요."
      ]
    },
    "zh": {
      "T": "专业级轮班睡眠管理——牢牢守护你的光照与熄灯节律",
      "D": "你几乎掌握了现代职场里最难的一门生物钟纪律。继续守住遮光舱与精确咖啡因截止线。",
      "S": "“精准管好光线的时机与彻底黑暗修复，就是我轮班表现最硬的武器。”",
      "L": [
        "坚持白天补觉期间卧室保持冰凉无光与手机完全静音",
        "开启新一轮连上夜班前，利用20分钟预防性小憩提前蓄水",
        "每次轮换班次排期时重新微调确认咖啡因截止时刻"
      ]
    },
    "ja": {
      "T": "プロ級のシフト睡眠管理——光タイミングの規律を守り続ける",
      "D": "現代の働き方の中で最も難しい生体時計コントロールを見事に実践できています。",
      "S": "「光を入れるタイミングと完全な暗闇回復こそが、シフト勤務の最強の武器。」",
      "L": [
        "昼間睡眠中の涼しさとスマホ完全サイレントを引き続き守る",
        "新しい夜勤ブロックに入る直前の20分予防仮眠を上手に使う",
        "勤務シフトが変わるたびにカフェインの締め切り時刻を見直す"
      ]
    },
    "de": {
      "T": "Profi-Schichtschlaf-Hygiene — Licht-Timing weiter schützen",
      "D": "Du beherrschst eine der schwierigsten Schlaf-Disziplinen überhaupt mit Ruhe und System.",
      "S": "„Präzises Licht-Timing und echte Dunkelheit sind meine stärksten Werkzeuge im Schichtdienst.“",
      "L": [
        "Schlafzimmer tagsüber weiter strikt kühl, dunkel & handy-stumm halten",
        "Vor einem neuen Nachtschicht-Block einen kurzen 20-Min-Präventiv-Nap nutzen",
        "Koffein-Cutoffs bei jedem Schichtwechsel kurz neu anpassen"
      ]
    },
    "fr": {
      "T": "Hygiène de sommeil posté exemplaire — continuez ce calibrage lumière",
      "D": "Vous maîtrisez avec brio la discipline circadienne la plus exigeante du monde du travail.",
      "S": "« Le timing de la lumière et l’obscurité vraie sont mes meilleurs alliés en horaires postés. »",
      "L": [
        "Garder la chambre fraîche, noire et téléphone silencieux durant le sommeil de jour",
        "Faire une courte sieste préventive de 20 min avant de lancer un bloc de nuits",
        "Réajuster l’heure limite de caféine à chaque changement de rotation"
      ]
    },
    "es": {
      "T": "Ritmo nocturno adaptado — Mantén constantes tus anclas de luz",
      "D": "Tu cuerpo ha encontrado estabilidad en el turno nocturno. Sigue protegiendo tus horarios fijos.",
      "S": "\"Luz fuerte al iniciar el turno, gafas oscuras al salir y cuarto fresco a 19°C.\"",
      "L": [
        "Conserva el mismo bloque de 4 horas ancla incluso en fines de semana.",
        "Haz una caminata breve al despertar para despejar la inercia de sueño.",
        "Revisa hierro y vitamina D en tus controles médicos anuales."
      ]
    },
    "pt": {
      "T": "Boa adaptação ao noturno — Proteja suas âncoras de luz e escuro",
      "D": "Você já estabeleceu um bom ritmo para trabalhar de noite. Mantenha consistência nos blocos fixos.",
      "S": "\"Luz forte no começo do turno, óculos escuros na volta e quarto escuro e fresco.\"",
      "L": [
        "Mantenha o bloco fixo de 4h sempre que possível na semana.",
        "Faça uma caminhada leve ao acordar para tirar a inércia do sono.",
        "Acompanhe vitamina D e ferro em seus check-ups de rotina."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_night_shift_anchor_v1";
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
      window.gtag('event', "night_shift_anchor_complete", {
        tool_slug: "night-shift-circadian-anchor",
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
      var shareUrl = "https://dopabrain.com/portal/tools/night-shift-circadian-anchor.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "night-shift-circadian-anchor",
        filename: "dopabrain-night-shift-circadian-anchor-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#38bdf8",
        accent2: "#818cf8"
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
