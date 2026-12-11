/* Late Dinner & Heavy-Meal Sleep Recovery Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Late Dinner & Heavy-Meal Sleep Recovery Plan | DopaBrain",
    "metaDesc": "Ate a heavy late dinner or midnight snack and now feeling warm, restless, or uncomfortable lying flat? Use a gentle 10-min walk, left-side rest cue, and zero-guilt recovery plan locally.",
    "kicker": "NIGHT DIGESTION & REST • LATE DINNER & HEAVY-MEAL SLEEP RECOVERY PLAN",
    "heroTitle": "Late Dinner & Heavy-Meal Sleep Recovery Plan",
    "heroLead": "Ate a heavy late dinner or midnight snack and now feeling warm, restless, or uncomfortable lying flat? Use a gentle 10-min walk, left-side rest cue, and zero-guilt recovery plan locally.",
    "chip1": "5 Late-Meal Loops",
    "chip2": "3-Step Comfort Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS DISRUPTING REST TONIGHT (1 = LIGHT, 5 = HEAVY)",
    "step1Title": "How did tonight’s late or heavy meal affect your wind-down?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Tomorrow’s simple 6 PM protein/snack buffer so I do not arrive starving at 10 PM (100% local):",
    "ctaBtn": "Build My Tonight Comfort & Tomorrow Buffer",
    "resultBadge": "STEP 2 • YOUR GENTLE DIGESTION-TO-SLEEP RESET",
    "noteTitle": "Tomorrow’s 5:30 PM Buffer",
    "meterLabel": "Overnight Digestion Comfort",
    "scriptTitle": "Zero-Guilt Tonight Reset Mantra",
    "stepsTitle": "3 Gentle Physical Moves Before Lying Down Tonight",
    "stickyTitle": "Want soft rain audio while resting upright for 20 minutes?",
    "stickySub": "Open the free Rain & Brown Noise Mixer",
    "stickyBtn": "Play Rain Audio →",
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
    "title": "늦은 저녁·야식·과식 후 더부룩한 밤 편안한 수면 회복 플랜 | DopaBrain",
    "metaDesc": "늦은 야근 저녁이나 야식 후 속이 더부룩하고 열감이 올라 잠이 안 오시나요? 자책 없이 10분 가벼운 산책·왼쪽 눕기·상체 각도로 오늘 밤 수면을 부드럽게 회복하세요.",
    "kicker": "야식·수면 회복 · 늦은 저녁·과식 후 속 불편·얕은 잠 완화 3단계 리커버리 플랜",
    "heroTitle": "늦은 저녁·야식·과식 후 더부룩한 밤 편안한 수면 회복 플랜",
    "heroLead": "늦은 야근 저녁이나 야식 후 속이 더부룩하고 열감이 올라 잠이 안 오시나요? 자책 없이 10분 가벼운 산책·왼쪽 눕기·상체 각도로 오늘 밤 수면을 부드럽게 회복하세요.",
    "chip1": "5가지 야식 수면방해",
    "chip2": "3단계 속편안 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 늦은 식사 후 수면 방해 신호 점검 (1 = 가벼움, 5 = 매우 불편)",
    "step1Title": "늦은 저녁·야식 이후 지금 가장 수면을 방해하는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 밤 10시 폭식을 막기 위한 오후 6시 가벼운 간식 계획 1가지 (100% 로컬):",
    "ctaBtn": "오늘 밤 회복 & 내일 예방 플랜 보기",
    "resultBadge": "2단계 • 속 편한 수면 회복 프로토콜",
    "noteTitle": "내일 오후 5:30 허기 완충",
    "meterLabel": "야간 소화·수면 편안도",
    "scriptTitle": "자책 없이 오늘 밤을 편하게 넘기는 한 문장",
    "stepsTitle": "오늘 밤 눕기 전 속을 편하게 하는 3가지 실천",
    "stickyTitle": "20분간 기대어 소화시키는 동안 잔잔한 빗소리를 켜 볼까요?",
    "stickySub": "무료 빗소리·백색소음 플레이어 열기",
    "stickyBtn": "빗소리 켜기 →",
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
    "title": "晚饭太晚与宵夜大餐后舒适助眠恢复计划 | DopaBrain",
    "heroTitle": "晚饭太晚与夜宵后舒适助眠恢复计划",
    "heroLead": "加班晚饭或吃完一顿热辣夜宵后肚子发胀、全身发热难入睡？本地检查 5 大夜宵干扰源，用零愧疚 10 分钟踱步 + 左侧微倾体位安稳入梦。",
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
    "metaDesc": "吃完丰盛夜宵或晚饭后肚子发胀燥热、平躺难受睡不着？本地做一次零自责的 10 分钟缓走、左侧卧姿放松与凉爽卧室调整。",
    "kicker": "夜间消化与休息 • 晚饭/夜宵后舒适助眠恢复",
    "chip1": "5 类夜食干扰",
    "chip2": "3 步舒适复原",
    "step1Badge": "第 1 步 • 检查今晚迟餐如何影响入睡放松（1 = 轻盈，5 = 胀热难受）",
    "step1Title": "今晚这顿迟吃或较饱的餐食，此刻最影响你哪部分？",
    "step1Sub": "回答与餐食计划100%仅保存在本地浏览器，绝不对外传输。",
    "inputLabel": "选填：明天下午 5:30 垫肚子的简易蛋白质小点，防晚上 10 点饿疯暴吃（100% 本地）：",
    "ctaBtn": "生成今晚舒缓助眠 + 明日防饿预案",
    "resultBadge": "第 2 步 • 你的温和助消化入眠恢复方案",
    "noteTitle": "明日傍晚 5:30 防饥饿缓冲垫餐",
    "meterLabel": "夜间消化舒适安稳度",
    "scriptTitle": "放下“吃多了真不该”的零愧疚安神口令",
    "stepsTitle": "今晚躺平前先舒服顺气的 3 个轻微身体动作",
    "stickyTitle": "趁直立斜靠着消化 20 分钟时，放一段柔和雨声舒缓心情吗？",
    "stickySub": "打开免费雨声与棕色白噪音播放器",
    "stickyBtn": "播放助眠雨声 →"
  },
  "ja": {
    "title": "遅い夕食・夜食後の快適安眠リカバリープラン | DopaBrain",
    "heroTitle": "遅い夕食・夜食後の安眠リカバリー設計",
    "heroLead": "遅い時間の食事や夜食のあと、お腹の張りや火照りで寝つきにくいですか？5つの夜間消化ストレスを整理し、自責なしで楽に眠れる3ステップを組めます。",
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
    "metaDesc": "残業後の遅い夕食や夜食のあと胃が重く体が火照って眠れませんか？罪悪感ゼロの10分ゆる歩行・左側を下にした休息・涼しい寝室調整を作成します。",
    "kicker": "夜間消化と安眠 • 遅い食事後の3ステップ回復",
    "chip1": "5つの夜間食影響",
    "chip2": "3ステップ快適法",
    "step1Badge": "STEP 1 • 今夜の遅い食事の影響をチェック（1 = 軽い、5 = 重く苦しい）",
    "step1Title": "今夜の遅い夕食や食べ過ぎで最も眠りを妨げている感覚は？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：明日22時のドカ食いを防ぐ17:30の簡単タンパク質軽食メモ（100% ローカル）：",
    "ctaBtn": "今夜の胃ケア＆明日の予防プラン作成",
    "resultBadge": "STEP 2 • やさしい消化→入眠リカバリー手順",
    "noteTitle": "明日の17:30空腹バッファ",
    "meterLabel": "夜間の消化・入眠快適度",
    "scriptTitle": "罪悪感を手放して今夜を整えるフレーズ",
    "stepsTitle": "今夜横になる前のやさしい消化サポート3ステップ",
    "stickyTitle": "20分ほど上体を起こして落ち着ける間、穏やかな雨音を流しますか？",
    "stickySub": "無料ホワイトノイズ＆雨音プレイヤーを開く",
    "stickyBtn": "雨音を再生 →"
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
    "title": "Plan de Descanso Tras Cena Pesada o Tardía | DopaBrain",
    "heroTitle": "Plan de Recuperación de Sueño Tras Cena Tardía o Pesada",
    "heroLead": "¿Comiste tarde o abundante y ahora notas calor o pesadez al acostarte? Sigue una caminata suave de 10 min, descanso sobre el lado izquierdo y cero culpa en local.",
    "metaDesc": "¿Cenaste tarde o pesado y sientes calor, pesadez o incomodidad al tumbarte? Aplica un paseo suave de 10 min, postura lateral izquierda y plan sin culpa en local.",
    "kicker": "DIGESTIÓN Y DESCANSO NOCTURNO • CENA TARDÍA SIN CULPA",
    "chip1": "5 Errores Nocturnos",
    "chip2": "Alivio en 3 Pasos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • REVISA QUÉ INCOMODA TU DESCANSO HOY (1 = LIGERO, 5 = PESADO)",
    "step1Title": "¿Cómo afectó la cena tardía o pesada a tu noche de hoy?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: El bocado proteico sencillo a las 5:30 PM mañana para no llegar famélico a las 10 PM (100 % local):",
    "ctaBtn": "Crear mi Plan de Alivio Hoy y Prevención Mañana",
    "resultBadge": "PASO 2 • TU TRANSICIÓN SUAVE DE DIGESTIÓN A SUEÑO",
    "noteTitle": "Mi Refuerzo de Mañana a las 5:30 PM",
    "meterLabel": "Confort Digestivo Nocturno",
    "scriptTitle": "Mantra de Cierre Sin Culpa Esta Noche",
    "stepsTitle": "3 Gestos Físicos Suaves Antes de Acostarte Hoy",
    "stickyTitle": "¿Quieres audio suave de lluvia mientras descansas erguido 20 minutos?",
    "stickySub": "Abre gratis el Mezclador de Lluvia y Ruido Marrón",
    "stickyBtn": "Audio Lluvia →"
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
    "title": "Plano de Recuperação de Sono Pós-Jantar Tardio ou Pesado | DopaBrain",
    "heroTitle": "Plano de Recuperação do Sono Após Jantar Tardio ou Pesado",
    "heroLead": "Jantou tarde ou comeu algo pesado e agora sente desconforto ao deitar reto? Faça caminhada suave de 10 min, deite sobre o lado esquerdo e zere a culpa localmente.",
    "metaDesc": "Comeu tarde ou pesado à noite e está sentindo calor ou desconforto ao deitar? Use caminhada leve de 10 min, apoio no lado esquerdo e plano sem culpa localmente.",
    "kicker": "DIGESTÃO E REPOUSO • JANTAR TARDIO SEM CULPA",
    "chip1": "5 Fatores Noturnos",
    "chip2": "Alívio em 3 Passos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE O DESCONFORTO DE HOJE À NOITE (1 = LEVE, 5 = PESADO)",
    "step1Title": "Como a refeição tardia ou pesada afetou sua desaceleração hoje?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Meu lanche leve de proteína às 17h30 amanhã para não chegar morrendo de fome às 22h (100 % local):",
    "ctaBtn": "Montar Plano de Conforto Hoje + Amanhã",
    "resultBadge": "PASSO 2 • SUA TRANSIÇÃO GENTIL DA DIGESTÃO AO SONO",
    "noteTitle": "Meu Lanche-Ponte das 17h30 para Amanhã",
    "meterLabel": "Conforto Digestivo Noturno",
    "scriptTitle": "Lema Sem Culpa para Esta Noite",
    "stepsTitle": "3 Movimentos Físicos Suaves Antes de Deitar Hoje",
    "stickyTitle": "Quer áudio calmo de chuva enquanto descansa sentado por 20 minutos?",
    "stickySub": "Abra grátis o Mixer de Chuva e Ruído Marrom",
    "stickyBtn": "Ouvir Chuva →"
  },
  "de": {
    "title": "Spätes Abendessen & Schlaf-Erholungsplan | DopaBrain",
    "heroTitle": "Spätes Abendessen & Schlaf-Erholungsplan",
    "heroLead": "Nach spätem Essen oder Mitternachtssnack fühlt sich Hinlegen schwer und heiß an? Bewerte 5 Störer lokal für 10 Min. ruhiges Gehen, Linksseitenlage und Null-Schuld-Entspannung.",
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
    "metaDesc": "Nach einem späten oder üppigen Essen unruhig, warm und unkomfortabel beim Liegen? Nutze lokal 10 Min. ruhiges Gehen, Linksseitenlage & ein schuldfreies Reset.",
    "kicker": "NACHTVERDAUUNG & SCHLAF • ERHOLUNGSPLAN",
    "chip1": "5 Spätmahl-Loops",
    "chip2": "3-Schritt-Komfort",
    "step1Badge": "SCHRITT 1 • ABEND-VERDAUUNG PRÜFEN (1 = LEICHT, 5 = SCHWER)",
    "step1Title": "Wie erschwert das späte oder schwere Essen heute Abend dein Runterfahren?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein kleiner 17:30-Uhr-Snack morgen gegen 22-Uhr-Heißhunger (100 % lokal):",
    "ctaBtn": "Meinen Komfort- & Morgenpuffer-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN SANFTER VERDAUUNGS-SCHLAF-RESET",
    "noteTitle": "Mein 17:30-Uhr-Puffer für morgen",
    "meterLabel": "Nächtlicher Verdauungskomfort",
    "scriptTitle": "Schuldfreies Abend-Mantra zum Loslassen",
    "stepsTitle": "3 sanfte Körper-Handgriffe vor dem Hinlegen heute Nacht",
    "stickyTitle": "Beim aufrechten Ruhen für 20 Minuten sanften Regenklang hören?",
    "stickySub": "Kostenlosen Regen- & Brown-Noise-Player öffnen",
    "stickyBtn": "Regen abspielen →"
  },
  "fr": {
    "title": "Plan Sommeil Après Dîner Tardif ou Copieux | DopaBrain",
    "heroTitle": "Plan Sommeil Après Dîner Tardif ou Copieux",
    "heroLead": "Repas tardif ou encas copieux et sensation de lourdeur au coucher ? Identifiez 5 gênes en local pour appliquer 10 min de pas doux, côté gauche et pièce rafraîchie.",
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
    "metaDesc": "Après un dîner tardif ou copieux, sensation de chaleur et d’inconfort allongé(e) ? Appliquez en local 10 min de marche douce, côté gauche et zéro culpabilité.",
    "kicker": "DIGESTION NOCTURNE • RÉCUPÉRATION DOUCE",
    "chip1": "5 facteurs repas tardif",
    "chip2": "Confort en 3 gestes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INCONFORT DE CE SOIR (1 = LÉGER, 5 = LOURD)",
    "step1Title": "En quoi ce repas tardif gêne-t-il votre relâchement ce soir ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Optionnel : Ma petite collation de 17h30 demain pour éviter la fringale de 22h (100 % local) :",
    "ctaBtn": "Créer mon plan confort & prévention",
    "resultBadge": "ÉTAPE 2 • VOTRE RESET DIGESTION-SOMMEIL TOUT EN DOUCEUR",
    "noteTitle": "Mon encas tampon demain à 17h30",
    "meterLabel": "Confort digestif nocturne",
    "scriptTitle": "Mantra zéro culpabilité pour ce soir",
    "stepsTitle": "3 gestes physiques doux avant de vous allonger",
    "stickyTitle": "Écouter une pluie douce pendant 20 min en restant relevé(e) ?",
    "stickySub": "Ouvrir le lecteur Pluie & Bruit Blanc gratuit",
    "stickyBtn": "Jouer la pluie →"
  },
  "ru": {
    "title": "План спокойного сна после позднего ужина | DopaBrain",
    "heroTitle": "План спокойного сна после позднего ужина",
    "heroLead": "Снимите тяжесть 10-минутной прогулкой, положением на левом боку и прохладой без чувства вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "देर रात भारी भोजन के बाद आरामदायक नींद प्लान | DopaBrain",
    "heroTitle": "देर रात भारी भोजन के बाद आरामदायक नींद प्लान",
    "heroLead": "10 मिनट हल्की सैर, बाईं करवट आराम और ठंडे कमरे से रात की भारीपन शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Pemulihan Tidur Setelah Makan Malam Larut | DopaBrain",
    "heroTitle": "Rencana Pemulihan Tidur Setelah Makan Malam Larut",
    "heroLead": "Redakan begah malam dengan jalan pelan 10 menit, tidur miring kiri, dan tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Geç Akşam Yemeği Sonrası Uyku Toparlama Planı | DopaBrain",
    "heroTitle": "Geç Akşam Yemeği Sonrası Uyku Toparlama Planı",
    "heroLead": "Gece ağırlığını 10 dk hafif yürüyüş, sol yan yatış ve serin oda ile rahatlatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "immediate_flat_bed",
    "en": "Lying Flat Too Soon — Getting straight into bed under 60 minutes after a heavy meal",
    "ko": "식후 바로 눕기 — 무거운 식사 후 1시간도 안 돼 수평으로 누워 속이 답답함",
    "zh": "饱腹不到 60 分钟立刻平躺 — 胃压升高引发顶心、反流不适",
    "ja": "食後60分以内の水平就寝 — 重い食事のすぐ後に横になり胃が苦しい",
    "de": "Zu früh flach hinlegen — Unter 60 Min. nach großem Essen ins Bett gehen",
    "fr": "Allongé(e) trop vite — Se coucher à plat moins de 60 min après un gros repas",
    "es": "Acostarte plano muy pronto — Ir directo a la cama en menos de 60 minutos tras cenar fuerte",
    "pt": "Deitar reto cedo demais — Ir direto para a cama antes de 60 min após comer pesado"
  },
  {
    "id": "spicy_fatty_alcohol",
    "en": "Rich / Spicy / Late Drinks — High-fat, spicy food, or nightcaps raising core body temp & heart rate",
    "ko": "기름진·매운 야식/음주 — 심부 체온과 심박수가 올라 잠이 얕아짐",
    "zh": "偏油腻、辛辣或晚间小酒 — 拉高夜间核心体温与静息心率",
    "ja": "脂っこい・辛い食事や寝酒 — 深部体温と心拍数が上がって眠りが浅くなる",
    "de": "Deftig / scharf / Alkohol — Treibt Kerntemperatur und Nachtpuls hoch",
    "fr": "Riche / épicé / alcool tardif — Fait monter température interne et rythme cardiaque",
    "es": "Comida grasa, picante o copa tardía — Elevar calor corporal y pulso en mitad de la noche",
    "pt": "Prato gorduroso, picante ou bebida — Elevar temperatura corporal e batimentos à noite"
  },
  {
    "id": "food_guilt_spiral",
    "en": "Late-Night Guilt Loop — Beating yourself up over eating late, adding cortisol on top of fullness",
    "ko": "야식 자책 루프 — 먹은 것을 후회하며 스트레스 호르몬까지 더해져 잠이 달아남",
    "zh": "吃撑后反复内疚自责 — 后悔吃太晚又叠了一层皮质醇睡不着",
    "ja": "食後の自己嫌悪ループ — 「食べすぎた」と後悔して余計に目が冴える",
    "de": "Essens-Schuldschleife — Sich wegen spätem Essen fertigmacht und Cortisol oben draufpackt",
    "fr": "Boucle de culpabilité — S’en vouloir d’avoir mangé tard et ajouter du stress au ventre plein",
    "es": "Culpa nocturna por comer tarde — Regañarte por cenar tarde y sumar cortisol a la pesadez",
    "pt": "Culpa por comer tarde — Se criticar depois de comer e somar cortisol ao estufamento"
  },
  {
    "id": "skipped_afternoon_fuel",
    "en": "Under-Eating Earlier — Skipping afternoon nutrition and arriving home ravenous at 9:30 PM",
    "ko": "낮 시간 과소 섭취 — 오후에 굶다시피 해서 밤 9~10시에 허기가 폭발함",
    "zh": "下午饿过了头没垫餐 — 下班晚上九十点饿坏了报复性狂吃",
    "ja": "昼〜夕方の栄養不足 — 午後を我慢して21時半の猛烈な空腹を招く",
    "de": "Nachmittags zu wenig gegessen — Abends um 21:30 Uhr ausgehungert nach Hause kommen",
    "fr": "Sous-alimenté(e) l’après-midi — Rentrer affamé(e) à 21h30 et manger deux fois trop",
    "es": "Comer poco por la tarde — Saltarte la merienda y llegar con hambre voraz a las 9:30 PM",
    "pt": "Pular energia à tarde — Ignorar lanche da tarde e chegar faminto às 21h30"
  },
  {
    "id": "warm_room_restless",
    "en": "Overheated Bedroom — Digestion heat + warm blankets causing 2 AM wakeups",
    "ko": "더운 침실 온도 — 소화 열감과 두꺼운 이불이 겹쳐 새벽 2시에 깸",
    "zh": "卧室捂热闷汗 — 消化发热加上厚被子半夜 2 点闷醒",
    "ja": "暑い寝室 — 消化熱と厚手の布団が重なり夜中2時に目が覚める",
    "de": "Zu warmes Zimmer — Verdauungswärme plus dicke Decke weckt um 2 Uhr nachts",
    "fr": "Chambre trop chaude — Chaleur digestive plus couette épaisse réveillant à 2h",
    "es": "Cuarto caluroso — Calor digestivo más mantas gruesas provocando despertares a las 2 AM",
    "pt": "Quarto abafado — Calor da digestão mais cobertor quente gerando despertares às 2h"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Late-Meal Load — Walk 10 Min, Sip Warm Water, Rest on Left Side & Cool the Room",
      "D": "Digesting a large meal raises core body temperature and stomach pressure when flat. A slow 10-minute indoor walk, slight upper-body elevation, sleeping on your left side, and zero food-guilt make tonight dramatically smoother.",
      "S": "\"One late dinner is just human life—guilt raises cortisol, while a gentle 10-minute stroll and cool room help my body digest and rest cleanly.\"",
      "L": [
        "Take an easy 10-minute slow walk (or light tidying upright) and sip a small cup of warm water or caffeine-free ginger/chamomile tea.",
        "Wait 45–60 minutes before lying fully flat; prop your upper torso slightly and start resting on your left side for gentler stomach comfort.",
        "Cool the bedroom by 1–2°C tonight to offset digestion heat, and pack a 5:30 PM snack for tomorrow."
      ]
    },
    "ko": {
      "T": "소화 부담 높음 — 10분 가벼운 걸음·따뜻한 물·왼쪽 눕기·시원한 침실로 회복하세요",
      "D": "늦은 과식은 심부 체온과 위 압력을 높입니다. 10분 천천히 걷기, 상체 살짝 높이기, 왼쪽으로 눕기, 시원한 실내 온도, 그리고 자책 멈추기가 오늘 밤을 가장 편하게 돕습니다.",
      "S": "\"늦은 식사 하루쯤은 자연스러운 일이다. 자책은 각성만 높일 뿐, 10분 천천히 걷고 시원하게 기대어 쉬면 몸이 알아서 회복한다.\"",
      "L": [
        "10분간 천천히 실내를 걷거나 서서 가볍게 정리하며 따뜻한 물·생강/캐모마일차를 조금 마시세요.",
        "최소 45~60분 뒤 베개로 상체를 살짝 높이고 왼쪽으로 누워 위장 부담을 줄이세요.",
        "소화 열감을 상쇄하도록 방 온도를 평소보다 1~2도 시원하게 맞추고, 내일 오후 5:30 간식을 미리 챙기세요."
      ]
    },
    "zh": {
      "T": "夜间消化负重较高 — 轻走 10 分钟、喝点温水、左侧卧起睡并调凉卧室",
      "D": "消化丰盛食物时核心体温升高，立刻平躺也会增加胃部反流压力。先慢走 10 分钟帮助蠕动、垫高上半身微靠 45 分钟后优先左侧睡姿、把房间调凉 1–2℃，并停止自我指责，今夜就会舒服得多。",
      "S": "“偶尔一顿吃晚很正常——苛责自己只会升压力，温和走 10 分钟配合凉爽房间才真的在帮身体消解。”",
      "L": [
        "慢悠悠在室内走动或站着轻量整理 10 分钟，顺便小口喝点温水或无咖啡因姜茶/洋甘菊茶。",
        "尽量等 45～60 分钟再完全平躺，开头用枕头略垫高上身并先朝左侧卧减轻胃压。",
        "今晚卧室温度调凉 1～2°C 对冲消化发热，同时备好明天傍晚 5:30 垫肚子小零食。"
      ]
    },
    "ja": {
      "T": "消化の夜間負荷大 — 10分ゆる散歩・白湯・左向き休息・涼しい部屋で楽にしよう",
      "D": "重い食事の消化は深部体温を上げ、すぐ仰向けになると胃圧も高まります。10分ゆっくり歩き、45分ほど上体を起こしてから左向きで休むと胃が楽になり、自責をやめるほどスムーズに眠れます。",
      "S": "「遅い夕食の日も人間らしくて当然。責めずに10分歩いて部屋を涼しくすれば体はしっかり整う。」",
      "L": [
        "10分間室内をゆっくり歩くか立ったまま軽く片付け、少量の白湯やノンカフェイン茶を飲む。",
        "できれば45〜60分待ってから、最初は少し枕で上体を起こし左側を下にして横になる。",
        "消化の熱感を打ち消すよう部屋を1〜2℃涼しくし、明日の17:30用おやつを準備しておく。"
      ]
    },
    "de": {
      "T": "Hohe späte Verdauungslast — 10 Min. langsam gehen, links ruhen & kühl schlafen",
      "D": "Schwere Verdauung hebt die Körperwärme und Druck im Magen im Liegen. 10 Min. lockeres Gehen, leicht erhöhtes Ruhen auf der linken Seite, 1–2 °C kühler und Null Schuld helfen sofort.",
      "S": "„Ein spätes Essen ist einfach menschlich – Schuld treibt Cortisol hoch, während 10 Minuten leichtes Gehen und ein kühles Zimmer sanft entlasten.“",
      "L": [
        "10 Minuten ruhig umhergehen (oder aufrecht aufräumen) und einen kleinen Schluck warmes Wasser oder Kräutertee trinken.",
        "45–60 Minuten warten vor ganz flachem Liegen; Oberkörper leicht erhöhen und auf der linken Seite starten.",
        "Schlafzimmer heute 1–2 °C kühler stellen und für morgen einen kleinen 17:30-Uhr-Snack einplanen."
      ]
    },
    "fr": {
      "T": "Charge digestive élevée — Marchez 10 min, reposez à gauche & rafraîchissez la chambre",
      "D": "Digérer un gros repas élève la température interne et la pression gastrique à plat. Marcher doucement 10 min, attendre un peu relevé(e), démarrer sur le côté gauche et baisser de 1–2 °C soulagent nettement.",
      "S": "« Un dîner tardif fait juste partie de la vie — culpabiliser réveille le stress, tandis que 10 min de marche et du frais apaisent le corps. »",
      "L": [
        "Marchez 10 min tranquillement (ou rangez debout) avec une petite tasse d’eau tiède ou tisane sans théine.",
        "Attendez 45–60 min avant de vous coucher tout à plat ; relevez un peu le buste et démarrez côté gauche.",
        "Baissez la chambre de 1–2 °C ce soir et prévoyez une petite collation demain vers 17h30."
      ]
    },
    "es": {
      "T": "Carga digestiva alta — Camina 10 min, toma agua tibia, lado izquierdo y cuarto fresco",
      "D": "Digerir una cena abundante sube la temperatura central y la presión gástrica al acostarte plano. Un paseo lento de 10 min, torso algo elevado, iniciar sobre el lado izquierdo y cero culpa mejoran muchísimo la noche.",
      "S": "«Cenar tarde una noche es parte de vivir — la culpa sube el cortisol, mientras un paseo suave y un cuarto fresco ayudan a descansar limpio.»",
      "L": [
        "Camina despacio 10 minutos por casa (u ordena algo ligero de pie) y toma un poco de agua tibia o manzanilla/jengibre sin teína.",
        "Espera 45–60 minutos antes de tumbarte plano; eleva ligeramente el torso y empieza descansando sobre tu lado izquierdo.",
        "Enfría el dormitorio 1–2 °C esta noche para compensar el calor digestivo y prepara una merienda a las 5:30 PM mañana."
      ]
    },
    "pt": {
      "T": "Digestão pesada — Caminhe 10 min, tome água morna, deite no lado esquerdo e refresque o quarto",
      "D": "Digerir refeição grande eleva temperatura corporal e pressão estomacal quando você deita reto. Caminhar devagar por 10 min, elevar levemente o tronco, iniciar do lado esquerdo e largar a culpa suavizam muito a noite.",
      "S": "«Jantar tarde um dia faz parte da vida — culpa sobe cortisol, enquanto caminhada leve e quarto fresco ajudam meu corpo a digerir e descansar bem.»",
      "L": [
        "Faça 10 minutos de caminhada calma em casa (ou arrumação leve em pé) e tome pequenos goles de água morna ou chá de camomila/gengibre sem cafeína.",
        "Espere 45–60 minutos antes de deitar totalmente reto; eleve um pouco o tronco e comece sobre o lado esquerdo.",
        "Refresque o quarto em 1–2 °C hoje para compensar o calor digestivo e já garanta um lanche às 17h30 amanhã."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Fullness — 10-Min Upright Buffer + Cool Room & Left-Side Start",
      "D": "A brief upright buffer and cool sheets help core temperature drop smoothly into deep sleep.",
      "S": "\"Calm digestion, cool pillow, zero guilt.\"",
      "L": [
        "Stay upright reading or listening to rain for 20 minutes.",
        "Avoid chugging large volumes of cold water right before lying down.",
        "Keep tomorrow’s breakfast light and hydrating."
      ]
    },
    "ko": {
      "T": "가벼운 포만감 — 10분 서 있기 + 시원한 방·왼쪽 눕기로 충분합니다",
      "D": "잠시 서서 소화하고 시원하게 눕기만 해도 깊은 잠으로 부드럽게 넘어갈 수 있습니다.",
      "S": "\"편안한 소화, 시원한 베개, 자책 제로.\"",
      "L": [
        "20분만 기대어 빗소리나 가벼운 책을 보며 쉬세요.",
        "눕기 직전 찬물을 한꺼번에 많이 마시지 마세요.",
        "내일 아침은 수분 위주로 가볍게 시작하세요."
      ]
    },
    "zh": {
      "T": "轻微饱腹感 — 直立缓冲 10 分钟加微凉卧室与左侧入睡",
      "D": "短暂停留直立消化和凉爽床品足以帮助深部体温顺利滑入深睡。",
      "S": "“平静消化、微凉枕头、放下自责。”",
      "L": [
        "斜靠看 20 分钟轻书或听听雨声音频再全平躺。",
        "临躺前别一口气灌进大量冰水加重胃部负担。",
        "明天早饭清淡补水为主即可。"
      ]
    },
    "ja": {
      "T": "軽い満腹感 — 10分〜20分の縦姿勢と涼しい部屋＋左向き入眠でOK",
      "D": "少し体を起こした時間と涼しい寝具があれば、深部体温が順調に下がって深く眠れます。",
      "S": "「穏やかな消化、涼しい枕、罪悪感ゼロ。」",
      "L": [
        "20分ほど上体を起こして雨音や軽い読書をしてから横になる。",
        "寝る直前に冷たい水を大量に一気飲みしない。",
        "翌朝の朝食は水分中心に軽めに整える。"
      ]
    },
    "de": {
      "T": "Leichtes Völlegefühl — Aufrechter 10-Min-Puffer + kühl & links starten",
      "D": "Ein kurzer aufrechter Übergang und kühle Decken lassen die Kerntemperatur ruhig sinken.",
      "S": "„Ruhige Verdauung, kühles Kissen, null Schuld.“",
      "L": [
        "20 Minuten halb aufrecht lesen oder Regenklänge hören.",
        "Kurz vorm Hinlegen keine großen Mengen eiskaltes Wasser trinken.",
        "Morgiges Frühstück angenehm leicht und hydrierend halten."
      ]
    },
    "fr": {
      "T": "Légère plénitude — 10–20 min redressé(e) + chambre fraîche et côté gauche",
      "D": "Une courte pause verticale et des draps frais aident la température corporelle à baisser vers le sommeil.",
      "S": "« Digestion posée, oreiller frais, zéro culpabilité. »",
      "L": [
        "Restez redressé(e) 20 min à lire tranquillement ou écouter la pluie.",
        "Évitez d’avaler un grand verre d’eau glacée juste avant de vous allonger.",
        "Gardez un petit-déjeuner léger et hydratant demain matin."
      ]
    },
    "es": {
      "T": "Pesadez moderada — Pausa erguido 10 min + cuarto fresco y lado izquierdo",
      "D": "Un margen breve sentado y sábanas frescas ayudan a bajar la temperatura central para dormir hondo.",
      "S": "«Digestión serena, almohada fresca, cero culpa.»",
      "L": [
        "Quédate erguido leyendo o escuchando lluvia 20 minutos.",
        "Evita beber grandes vasos de agua fría justo antes de acostarte.",
        "Mantén el desayuno de mañana ligero e hidratante."
      ]
    },
    "pt": {
      "T": "Estufamento leve — Intervalo sentado de 10 min + quarto fresco e lado esquerdo",
      "D": "Uma pausa curta na vertical e lençóis frescos ajudam o corpo a esfriar e entrar em sono profundo.",
      "S": "«Digestão calma, travesseiro fresco, zero culpa.»",
      "L": [
        "Fique sentado ou em pé lendo ou ouvindo chuva por 20 minutos.",
        "Evite beber grandes copos de água gelada logo antes de deitar.",
        "Deixe o café da manhã de amanhã leve e hidratante."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Balanced Evening Fueling — Restorative Sleep Rhythm",
      "D": "Finishing dinner 2–3 hours before bed keeps overnight heart rate low and REM restorative.",
      "S": "\"Steady daytime fuel prevents midnight hunger.\"",
      "L": [
        "Keep a go-to 5 PM protein snack on busy workdays.",
        "Enjoy warm herbal tea as your kitchen-closed cue.",
        "Keep bedroom cool and dim."
      ]
    },
    "ko": {
      "T": "안정적인 저녁 식사 리듬 — 깊은 수면 준비 완료",
      "D": "취침 2~3시간 전 식사 마무리로 편안한 야간 회복 리듬을 잘 지키고 있습니다.",
      "S": "\"낮의 규칙적인 에너지가 편안한 밤을 만든다.\"",
      "L": [
        "바쁜 날을 위한 오후 5시 단백질 간식을 상비해 두세요.",
        "따뜻한 허브티 한 잔을 주방 마감 신호로 쓰세요.",
        "침실은 시원하고 어둡게 유지하세요."
      ]
    },
    "zh": {
      "T": "舒衡的晚间进食节律 — 睡前修护水到渠成",
      "D": "睡前 2～3 小时结束晚餐能让整夜静息心率稳维持低位、深度修复睡眠顺滑展开。",
      "S": "“白昼规律供能，才换来安宁不起波澜的深夜。”",
      "L": [
        "忙碌工作日身边常备一份下午 5 点的简单蛋白小食。",
        "用一杯温热无咖啡因花草茶当作今晚收厨的暗号。",
        "保持卧室凉爽且昏暗安静。"
      ]
    },
    "ja": {
      "T": "バランスの取れた夕食リズム — 回復睡眠の準備万端",
      "D": "就寝2〜3時間前に食事を終えることで夜間心拍数が低く保たれ、深いREM回復が進みます。",
      "S": "「日中の安定した栄養が、穏やかで深い夜を守ってくれる。」",
      "L": [
        "忙しい平日のため17時用のシンプルなタンパク質間食を常備する。",
        "温かいハーブティー1杯を「今日のキッチン終了」の合図にする。",
        "寝室を涼しく暗く静かに保つ。"
      ]
    },
    "de": {
      "T": "Ausgeglichene Abendernährung — Erholsamer Schlafrhythmus",
      "D": "Das Abendessen 2–3 Stunden vor dem Schlaf zu beenden hält den Nachtpuls niedrig und erholsam.",
      "S": "„Gleichmäßige Energie am Tag verhindert nächtlichen Heißhunger.“",
      "L": [
        "An vollen Tagen einen festen 17-Uhr-Eiweiß-Snack einplanen.",
        "Eine Tasse warmen Kräutertee als klares Küchen-Ende-Signal nutzen.",
        "Schlafzimmer weiter kühl und ruhig halten."
      ]
    },
    "fr": {
      "T": "Alimentation du soir équilibrée — Sommeil réparateur fluide",
      "D": "Finir de dîner 2 à 3 heures avant le coucher maintient un rythme cardiaque nocturne bas et profond.",
      "S": "« Un apport régulier en journée évite les fringales nocturnes. »",
      "L": [
        "Gardez une petite collation protéinée pour 17h les jours chargés.",
        "Utilisez une tisane chaude comme signal de fin de cuisine.",
        "Conservez la chambre fraîche et tamisée."
      ]
    },
    "es": {
      "T": "Cena equilibrada — Ritmo nocturno reparador",
      "D": "Terminar la cena 2–3 horas antes de acostarte mantiene el pulso nocturno bajo y el sueño REM limpio.",
      "S": "«Comer estable de día evita el hambre voraz de medianoche.»",
      "L": [
        "Ten un tentempié fijo con proteína sobre las 5 PM en días pesados.",
        "Usa una infusión tibia como señal de cierre de cocina.",
        "Conserva el dormitorio fresco y con luz tenue."
      ]
    },
    "pt": {
      "T": "Alimentação noturna equilibrada — Ritmo de sono restaurador",
      "D": "Terminar o jantar 2–3 horas antes de dormir mantém os batimentos baixos e o sono REM reparador.",
      "S": "«Energia firme durante o dia evita fome intensa de madrugada.»",
      "L": [
        "Tenha um lanche proteico prático por volta das 17h nos dias corridos.",
        "Use um chá morno sem cafeína como sinal de cozinha fechada.",
        "Mantenha o quarto fresco e escuro."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_late_meal_v1";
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
      window.gtag('event', "late_meal_sleep_complete", {
        tool_slug: "late-night-heavy-meal-sleep-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/late-night-heavy-meal-sleep-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "late-night-heavy-meal-sleep-reset",
        filename: "dopabrain-late-night-heavy-meal-sleep-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#0ea5e9",
        accent2: "#10b981"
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
