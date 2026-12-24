/* Bedtime Racing-Mind Worry Shelf & 90-Second Offload
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Bedtime Racing-Mind Worry Shelf & 90-Second Offload | DopaBrain",
    "metaDesc": "Body exhausted yet your brain suddenly replays 2019 embarrassments and tomorrow’s bills the second your head hits the pillow? Park 1 worry locally and trigger cognitive-shuffle sleep cues.",
    "kicker": "NIGHT CALM • BEDTIME RACING-MIND WORRY SHELF & COGNITIVE SHUFFLE",
    "heroTitle": "Bedtime Racing-Mind Worry Shelf & 90-Second Offload",
    "heroLead": "Body exhausted yet your brain suddenly replays 2019 embarrassments and tomorrow’s bills the second your head hits the pillow? Park 1 worry locally and trigger cognitive-shuffle sleep cues.",
    "chip1": "5 Night Loops",
    "chip2": "Cognitive Shuffle",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PILLOW-TIME RACING PATTERNS (1 = QUIET, 5 = LOUD)",
    "step1Title": "What flips your brain \"ON\" the moment lights go out?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Park ONE loud thought onto tomorrow’s 10 AM Worry Shelf (100% local, never uploaded):",
    "ctaBtn": "Park Thought & Start 90-Second Sleep Shuffle",
    "resultBadge": "STEP 2 • YOUR BEDTIME COGNITIVE-SHUFFLE SLEEP PROTOCOL",
    "noteTitle": "Safely Parked Until Tomorrow 10 AM",
    "meterLabel": "Bedtime Mind Quiet",
    "scriptTitle": "Cognitive Shuffle Sleep Prompt (Luc Beaudoin Method)",
    "stepsTitle": "3 Gentle Tricks That Quiet a Racing Pillow Brain",
    "stickyTitle": "Give your ears one soft, predictable sound anchor while drifting off.",
    "stickySub": "Open Free White Noise & Rain Player",
    "stickyBtn": "Play Night Sound →",
    "skip": "Skip to Tool",
    "back": "← All tools",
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
    "title": "잠들기 전 꼬리무는 잡생각 선반 & 90초 인지 셔플 | DopaBrain",
    "metaDesc": "몸은 천근만근인데 베개에만 누우면 옛날 실수와 내일 걱정이 쏟아지나요? 머릿속 1가지 걱정을 \"내일 선반\"에 잠시 올려두고 90초 인지 셔플로 수면 스위치를 켜세요.",
    "kicker": "취침 마인드 오프로드 · 잠들기 전 잡생각 선반 & 90초 인지 셔플",
    "heroTitle": "잠들기 전 꼬리무는 잡생각 선반 & 90초 인지 셔플",
    "heroLead": "몸은 천근만근인데 베개에만 누우면 옛날 실수와 내일 걱정이 쏟아지나요? 머릿속 1가지 걱정을 \"내일 선반\"에 잠시 올려두고 90초 인지 셔플로 수면 스위치를 켜세요.",
    "chip1": "5가지 밤 잡생각",
    "chip2": "90초 인지 셔플",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 취침 직전 잡생각·과각성 패턴 점검 (1 = 고요, 5 = 시끄러움)",
    "step1Title": "불을 끄자마자 머릿속 스위치를 켜 버리는 주된 생각은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 제일 시끄러운 생각 1가지를 \"내일 오전 10시 선반\"에 올려두기 (100% 로컬):",
    "ctaBtn": "걱정 올려두고 90초 수면 셔플 보기",
    "resultBadge": "2단계 • 잡생각을 잠재우는 취침 인지 셔플 프로토콜",
    "noteTitle": "내일 오전 10시 선반에 안전 보관됨",
    "meterLabel": "취침 마인드 고요 지수",
    "scriptTitle": "뇌에 \"이제 자도 안전해\" 신호를 보내는 인지 셔플 방법",
    "stepsTitle": "베개 위 폭주하는 생각을 부드럽게 멈추는 3단계",
    "stickyTitle": "잠들기 직전 귀에 잔잔한 빗소리·파도 소리를 배경으로 깔아 보세요.",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "수면 사운드 켜기 →",
    "skip": "도구 본문으로 이동",
    "back": "← 전체 도구",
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
    "title": "睡前脑内狂飙思绪寄存架 & 90秒认知洗牌助眠 | DopaBrain",
    "heroTitle": "睡前脑内狂飙思绪寄存架 & 90秒认知洗牌助眠",
    "heroLead": "一关灯大脑反而越转越欢？用心理学“认知洗牌(Cognitive Shuffle)”打断深夜解题警觉态——本地存好最吵的那1个念头到明早10点再看，今晚安心睡觉。",
    "back": "← 全部工具",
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
    "metaDesc": "身体累到散架，头一沾枕头脑海却突然高清重播几年前尴尬糗事和明天账单？本地把烦人念头“寄存”进明天上午10点，启动90秒认知洗牌自然入梦。",
    "kicker": "夜间静心 • 睡前乱想寄存架与90秒认知洗牌助眠",
    "chip1": "5大夜半乱想",
    "chip2": "90秒认知洗牌",
    "step1Badge": "第 1 步 • 评估头沾枕头时的思绪噪音（1 = 宁静，5 = 脑内开锅）",
    "step1Title": "一关房间灯就瞬间把你大脑开关推成“开机”的通常是什么念头？",
    "step1Sub": "全部烦恼寄存笔记100%存在本地浏览器，绝对私密从不上传。",
    "inputLabel": "选填：把此刻最吵的那1件事先“寄存”到明天上午10点的担忧架子上（100%本地）：",
    "ctaBtn": "寄存念头 & 开启90秒认知洗牌助眠",
    "resultBadge": "第 2 步 • 你的睡前认知洗牌温柔入睡协议",
    "noteTitle": "已安全寄存至明早10点担忧架",
    "meterLabel": "睡前大脑安静度",
    "scriptTitle": "Luc Beaudoin 认知洗牌法实操提示词",
    "stepsTitle": "温柔安抚枕边高速空转大脑的3个心理学巧招",
    "stickyTitle": "入睡前要不要给耳朵配一段平稳可预期的轻柔声景当背景？",
    "stickySub": "打开免费白噪音与自然雨声助眠器",
    "stickyBtn": "助眠白噪音 →"
  },
  "ja": {
    "title": "就寝前の暴走思考「心配棚」＆90秒認知シャッフル睡眠法 | DopaBrain",
    "heroTitle": "寝る前の暴走思考「心配棚」＆90秒認知シャッフル",
    "heroLead": "電気を消した途端に頭が冴えわたる夜に。心理学者リュック・ボードゥアンの「認知シャッフル睡眠法」で論理的思考をそっと止め、今夜は安心して眠れる状態へ導きます。",
    "back": "← すべてのツール",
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
    "metaDesc": "体はくたくたなのに枕に頭をつけた瞬間、過去の失敗や明日の不安が一気に押し寄せませんか？1つの悩みを「明朝10時の棚」に預け、90秒の認知シャッフルで眠りのスイッチを入れます。",
    "kicker": "夜のリセット • 就寝前思考オフロード＆認知シャッフル",
    "chip1": "5つの夜ループ",
    "chip2": "90秒認知シャッフル",
    "step1Badge": "STEP 1 • 就寝直前の頭のおしゃべり度を評価（1 = 静か、5 = 騒がしい）",
    "step1Title": "電気を消した瞬間に脳のスイッチを「ON」にしてしまうものは何ですか？",
    "step1Sub": "入力した心配事はブラウザ内のみに保存され、外部へ送信されることは一切ありません。",
    "inputLabel": "任意：今いちばんうるさい思考1つを「明日朝10時の心配棚」へ一時預け（100% ローカル）：",
    "ctaBtn": "思考を預けて90秒認知シャッフルへ",
    "resultBadge": "STEP 2 • 脳の警戒を解く就寝前認知シャッフル手順",
    "noteTitle": "明日朝10時まで安全に預けた思考",
    "meterLabel": "就寝前の脳の静けさ",
    "scriptTitle": "認知シャッフル睡眠法（リュック・ボードゥアン法）実践ガイド",
    "stepsTitle": "枕の上で暴走する脳をやさしく鎮める3つのメソッド",
    "stickyTitle": "眠りに落ちるまで、一定で穏やかな雨音や波の音を耳に添えてみませんか？",
    "stickySub": "無料のホワイトノイズ・雨音プレイヤーを開く",
    "stickyBtn": "夜サウンド →"
  },
  "es": {
    "title": "Estante de Preocupaciones y Barajado Cognitivo al Dormir | DopaBrain",
    "metaDesc": "¿Tu mente se acelera al apoyar la cabeza en la almohada? Evalúa 5 señales en tu navegador y aplica la Estante de Preocupaciones de las 10 AM y el Barajado Cognitivo.",
    "kicker": "SUEÑO SERENO • ESTANTE DE PREOCUPACIONES Y BARAJADO COGNITIVO",
    "heroTitle": "Calma para la Mente Acelerada al Acostarse",
    "heroLead": "¿La cama se convierte en sala de reuniones mental a medianoche? Diagnostica 5 bucles nocturnos localmente y saca pensamientos con la Estante y el Barajado Cognitivo.",
    "chip1": "Barajado cognitivo",
    "chip2": "Estante 10 AM",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ACELERACIÓN MENTAL NOCTURNA (1 = CALMA, 5 = SIN FRENO)",
    "step1Title": "¿Qué enciende tu mente justo cuando apagas la luz?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: El pensamiento repetitivo que quieres dejar hoy en la Estante hasta las 10 AM (100% local):",
    "ctaBtn": "Activar mi Barajado Cognitivo ahora",
    "resultBadge": "PASO 2 • TU ESTANTE DE PREOCUPACIONES + BARAJADO COGNITIVO",
    "noteTitle": "Pensamiento guardado para mañana 10:00 AM",
    "meterLabel": "Facilidad para conciliar el sueño",
    "scriptTitle": "Guion exacto del Barajado Cognitivo (Luc Beaudoin) en la cama",
    "stepsTitle": "3 pasos que apagan la rumiación nocturna en 5 minutos",
    "stickyTitle": "¿Despiertas sobresaltado a mitad de madrugada sin poder volver?",
    "stickySub": "Aprende el protocolo rápido para despertares nocturnos en 2 min",
    "stickyBtn": "Insomnio 3 AM →",
    "skip": "Ir a la herramienta",
    "back": "← Todas las herramientas",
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
    "title": "Prateleira de Preocupações e Embaralhamento Cognitivo ao Dormir | DopaBrain",
    "metaDesc": "Sua cabeça acelera assim que você apaga a luz? Mapeie 5 sinais no navegador e aplique a Prateleira das 10h com o Embaralhamento Cognitivo de Luc Beaudoin.",
    "kicker": "SONO CALMO • PRATELEIRA E EMBARALHAMENTO COGNITIVO",
    "heroTitle": "Calma para a Mente Acelerada na Hora de Dormir",
    "heroLead": "O travesseiro vira sala de reunião à meia-noite? Audite 5 gatilhos de ruminação localmente e desligue o modo analítico com o Embaralhamento Cognitivo.",
    "chip1": "Embaralhamento cognitivo",
    "chip2": "Prateleira às 10h",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA ACELERAÇÃO NOTURNA (1 = CALMA, 5 = SEM FREIO)",
    "step1Title": "O que liga sua mente justo na hora de deitar no escuro?",
    "step1Sub": "Seus pensamentos ficam 100% locais no aparelho — nada sai daqui.",
    "inputLabel": "Opcional: 1 preocupação de hoje para deixar na Prateleira até amanhã às 10h (100% local):",
    "ctaBtn": "Ativar Embaralhamento Cognitivo hoje",
    "resultBadge": "PASSO 2 • SUA PRATELEIRA DAS 10H + EMBARALHAMENTO COGNITIVO",
    "noteTitle": "Pendência guardada para amanhã às 10h",
    "meterLabel": "Desaceleração para dormir",
    "scriptTitle": "Passo a passo do Embaralhamento Cognitivo (Luc Beaudoin)",
    "stepsTitle": "3 hábitos rápidos que desligam a ruminação em 5 minutos",
    "stickyTitle": "Costuma despertar às 3h da manhã sem conseguir voltar a dormir?",
    "stickySub": "Veja o plano rápido de retorno ao sono em 2 minutos",
    "stickyBtn": "Despertar 3h →",
    "skip": "Ir para a ferramenta",
    "back": "← Todas as ferramentas",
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
    "title": "Gedankenrasen im Bett: Sorgen-Regal & 90-Sek-Cognitive-Shuffle | DopaBrain",
    "heroTitle": "Gedankenrasen im Bett: Sorgen-Regal & 90-Sek-Shuffle",
    "heroLead": "Kaum ist das Licht aus, dreht dein Kopf voll auf? Parke laute Gedanken sicher bis morgen 10 Uhr und signalisiere mit dem 90-Sekunden-Cognitive-Shuffle: Schlafzeit.",
    "back": "← Alle Tools",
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
    "metaDesc": "Körper müde, aber kaum liegt der Kopf auf dem Kissen, laufen Peinlichkeiten aus 2019 und Morgen-To-dos im HD-Kino? Parke 1 Sorge lokal & nutze Cognitive Shuffle.",
    "kicker": "NACHTRUHE • SORGEN-REGAL & COGNITIVE SHUFFLE",
    "chip1": "5 Nacht-Schleifen",
    "chip2": "Cognitive Shuffle",
    "step1Badge": "SCHRITT 1 • GEDANKENLÄRM IM BETT PRÜFEN (1 = RUHIG, 5 = LAUT)",
    "step1Title": "Was schaltet dein Gehirn genau beim Licht-Ausmachen auf „AN“?",
    "step1Sub": "Alle Sorgen-Notizen bleiben zu 100 % privat und lokal auf deinem Gerät.",
    "inputLabel": "Optional: Einen lauten Gedanken sicher auf das „Morgen 10 Uhr“-Regal parken (100 % lokal):",
    "ctaBtn": "Gedanken parken & 90-Sek-Shuffle starten",
    "resultBadge": "SCHRITT 2 • DEIN ABENDLICHES COGNITIVE-SHUFFLE-PROTOKOLL",
    "noteTitle": "Sicher geparkt bis morgen 10 Uhr",
    "meterLabel": "Gedankenruhe vor dem Schlaf",
    "scriptTitle": "Cognitive-Shuffle-Anleitung (Methode Luc Beaudoin)",
    "stepsTitle": "3 sanfte Tricks gegen rasende Gedanken auf dem Kissen",
    "stickyTitle": "Ein weicher, gleichmäßiger Regen- oder Brown-Noise-Anker beim Einschlafen?",
    "stickySub": "Kostenlosen White-Noise- & Regen-Player öffnen",
    "stickyBtn": "Nachtklang →"
  },
  "fr": {
    "title": "Pensées qui Tournent au Coucher : Étagère à Soucis & Shuffle 90s | DopaBrain",
    "heroTitle": "Étagère à Soucis du Soir & Cognitive Shuffle 90s",
    "heroLead": "Votre esprit s’allume sitôt la lumière éteinte ? Mettez le souci du moment de côté jusqu’à 10h demain et utilisez le Cognitive Shuffle pour signaler au cerveau qu’il peut dormir.",
    "back": "← Tous les outils",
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
    "metaDesc": "Corps épuisé mais le cerveau rejoue des gaffes de 2019 et vos factures dès que la tête touche l’oreiller ? Déposez 1 souci en local & lancez le Cognitive Shuffle.",
    "kicker": "CALME NOCTURNE • DÉCHARGE MENTALE & COGNITIVE SHUFFLE",
    "chip1": "5 boucles nocturnes",
    "chip2": "Cognitive Shuffle",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE BRUIT MENTAL AU LIT (1 = CALME, 5 = ENVAHISSANT)",
    "step1Title": "Qu’est-ce qui rallume votre cerveau à la seconde où vous éteignez ?",
    "step1Sub": "Vos pensées notées restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Déposer UNE pensée bruyante sur l’étagère de demain 10h (100 % local) :",
    "ctaBtn": "Déposer la pensée & voir le Shuffle 90s",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DOUX DE COGNITIVE SHUFFLE",
    "noteTitle": "Déposé en sécurité jusqu’à demain 10h",
    "meterLabel": "Calme mental au coucher",
    "scriptTitle": "Guide pratique du Cognitive Shuffle (méthode Luc Beaudoin)",
    "stepsTitle": "3 astuces douces pour apaiser un cerveau en ébullition sur l’oreiller",
    "stickyTitle": "Offrir à vos oreilles un son doux et régulier de pluie pour glisser dans le sommeil ?",
    "stickySub": "Ouvrir notre Lecteur Bruit Blanc & Pluie gratuit",
    "stickyBtn": "Son nocturne →"
  },
  "ru": {
    "title": "Полка тревог перед сном и 90-секундный когнитивный шаффл | DopaBrain",
    "heroTitle": "Полка тревог перед сном и 90-секундный когнитивный шаффл",
    "heroLead": "Запишите тревожные мысли на завтра, на 10 утра, и 90 секунд представляйте не связанные между собой вещи.",
    "back": "← All tools"
  },
  "hi": {
    "title": "सोने से पहले चिंता शेल्फ़ और 90-सेकंड कॉग्निटिव शफ़ल | DopaBrain",
    "heroTitle": "सोने से पहले चिंता शेल्फ़ और 90-सेकंड कॉग्निटिव शफ़ल",
    "heroLead": "सोने से पहले की चिंताएँ कल सुबह 10 बजे के लिए लिख दें, फिर 90 सेकंड तक अलग-अलग चीज़ों की कल्पना करें",
    "back": "← All tools"
  },
  "id": {
    "title": "Rak Pikiran Sebelum Tidur & Cognitive Shuffle 90 Detik | DopaBrain",
    "heroTitle": "Rak Pikiran Sebelum Tidur & Cognitive Shuffle 90 Detik",
    "heroLead": "Catat kekhawatiran untuk besok jam 10 pagi, lalu bayangkan hal-hal yang tidak berhubungan selama 90 detik.",
    "back": "← All tools"
  },
  "tr": {
    "title": "Uyku Öncesi Düşünce Rafı ve 90 Saniye Bilişsel Karıştırma | DopaBrain",
    "heroTitle": "Uyku Öncesi Düşünce Rafı ve 90 Saniye Bilişsel Karıştırma",
    "heroLead": "Endişelerinizi yarın saat 10 için yazın, sonra 90 saniye boyunca birbiriyle ilgisiz şeyler hayal edin.",
    "back": "← All tools"
  }
};

  var AXES = [
  {
    "id": "unprocessed_day_backlog",
    "en": "First Quiet Moment All Day — Zero daytime pauses so all emotions arrive at 11:30 PM",
    "ko": "하루 첫 정적 폭발 — 낮에 쉴 틈이 없어 미뤄 둔 생각들이 밤 11시 반에 한꺼번에 몰려옴",
    "zh": "全天首次完全安静的反扑——白天忙到半分钟喘息都没有，全部情绪杂念赶在23:30总爆发",
    "ja": "1日で最初の静寂——昼間休みなく動き続けた反動で未処理の感情が23:30に押し寄せる",
    "de": "Erste Ruhe des Tages erst um 23:30 Uhr — alle tagsüber verdrängten Gedanken stauen sich auf",
    "fr": "Premier silence de la journée à 23h30 : tout l’arriéré mental et émotionnel déferle d’un coup",
    "es": "Modo resolver problemas en la cama — Repasar listas y correos a medianoche",
    "pt": "Modo resolução de problemas — Ficar repassando e-mails e listas no escuro"
  },
  {
    "id": "cringe_memory_reel",
    "en": "Midnight Cringe Replay — Reliving awkward conversations from years ago in HD detail",
    "ko": "이불킥 기억 재생 — 몇 년 전 민망했던 말실수가 고화질로 갑자기 떠오름",
    "zh": "深夜尴尬黑历史高清回放——毫无征兆突然重播好几年前说错的一句尴尬话",
    "ja": "深夜の黒歴史リプレイ——何年も前の恥ずかしい発言を突然ハイビジョンで思い出す",
    "de": "Mitternachts-Fauxpas-Kino: peinliche Situationen von vor Jahren in HD durchleben",
    "fr": "Rediffusion nocturne en HD de vieux souvenirs gênants d’il y a plusieurs années",
    "es": "Temor a no dormir — Ponerte tenso cada 20 minutos porque aún estás despierto",
    "pt": "Ansiedade pelo sono — Ficar tenso a cada 20 min percebendo que ainda não dormiu"
  },
  {
    "id": "problem_solving_in_bed",
    "en": "Bedtime Problem-Solving — Trying to fix complex finances or career dilemmas at 1 AM",
    "ko": "새벽 1시 문제 해결 시도 — 피곤한 뇌로 복잡한 인생·돈 문제를 침대에서 풀려 함",
    "zh": "半夜一点躺在床上试图解决人生难题——指望疲惫的大脑凌晨解决复杂财务或职场抉择",
    "ja": "深夜1時の問題解決会議——疲弊した頭で複雑な家計や仕事の悩みをベッドで解決しようとする",
    "de": "Um 1 Uhr nachts im Bett komplexe Finanz- oder Jobprobleme lösen wollen",
    "fr": "Tenter de résoudre des dilemmes financiers ou pro complexes au lit à 1h du matin",
    "es": "Sin descarga previa en papel — Acostarte directo con todo en la cabeza",
    "pt": "Sem descarga no papel — Deitar direto carregando todas as pendências na mente"
  },
  {
    "id": "phone_distraction_loop",
    "en": "Bright-Screen Escape — Grabbing your phone to drown thoughts, spiking alertness further",
    "ko": "스마트폰 도피 — 생각을 덮으려 폰을 켰다가 블루라이트·도파민으로 더 깸",
    "zh": "拿强光屏幕盖过乱想——受不了杂念于是拿起手机刷视频，蓝光多巴胺反而彻夜赶跑睡意",
    "ja": "明るいスマホへの逃避——雑念を消そうと画面を見てブルーライトと刺激で余計に覚醒する",
    "de": "Flucht ins helle Display, um Gedanken zu übertönen — weckt durch Licht & Reize nur weiter auf",
    "fr": "Attraper le téléphone pour couvrir ses pensées et réveiller le cerveau avec lumière et dopamine",
    "es": "Pantallas hasta cerrar los ojos — Entrar a la cama recién salido del móvil",
    "pt": "Tela até fechar os olhos — Apagar o celular já dentro das cobertas"
  },
  {
    "id": "frustration_trying_hard",
    "en": "Trying Too Hard to Blank Out — Getting angry at thoughts, which pumps adrenaline",
    "ko": "잡생각 억누르기 — \"생각하지 마!\" 하고 애쓸수록 오히려 각성이 높아짐",
    "zh": "生自己闷气强迫脑子一片空白——越命令“不准乱想赶紧睡”，肾上腺素飙升越清醒",
    "ja": "「無にならなきゃ」と力んで焦る——思考に腹を立てるほどアドレナリンが出て目が冴える",
    "de": "Krämpfig versuchen „an nichts zu denken“ — Wut auf die Gedanken pumpt nur Adrenalin",
    "fr": "S’énerver contre ses pensées en voulant faire le vide à tout prix, ce qui relance l’adrénaline",
    "es": "Bucle circular de \"qué pasará\" — Preocupaciones sin acción posible a esa hora",
    "pt": "Ciclo circular de \"e se...\" — Preocupações sem nenhuma ação possível à meia-noite"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Loud Racing Mind — Park It on the 10 AM Shelf & Run a 90-Second \"Random Word\" Cognitive Shuffle",
      "D": "Cognitive scientist Luc Beaudoin showed that logical problem-solving tells your brain \"stay alert!\", whereas picturing harmless, disconnected images (Cognitive Shuffle) mimics natural micro-dreaming and signals the brain it is safe to fall asleep.",
      "S": "\"Pick a neutral word like B-E-D-T-I-M-E → Picture 3 cozy objects starting with B (bear, bread, boat), then E (elephant, envelope)... let images drift without effort.\"",
      "L": [
        "Remind your brain gently: \"This thought is safely written on tomorrow’s 10 AM shelf—the night shift is off duty.\"",
        "Run the Cognitive Shuffle (random harmless visual images letter by letter) to occupy verbal worry channels.",
        "Keep lights off and phone out of reach—pair with steady rain or brown noise."
      ]
    },
    "ko": {
      "T": "취침 잡생각 높음 — 내일 10시 선반에 주차하고 \"임의 단어 시각화\" 인지 셔플을 실행하세요",
      "D": "인지과학자 뤽 보두앵(Luc Beaudoin)의 연구에 따르면 논리적 고민은 뇌를 깨우지만, 서로 무관하고 평온한 사물을 떠올리는 \"인지 셔플\"은 자연스러운 입면 꿈 상태를 모방해 뇌에 수면 허가 신호를 보냅니다.",
      "S": "\"마음속으로 가·나·다 순서로 평온한 사물 3개씩을 그림처럼 떠올려 보세요(가: 가방·가로등·가을 낙엽 → 나: 나무·나비·난로...). 논리 없이 흐르듯 넘깁니다.\"",
      "L": [
        "뇌에게 부드럽게 말해 주세요: \"이 고민은 내일 오전 10시 선반에 잘 적어 두었어. 야간 당직은 퇴근!\"",
        "가·나·다(또는 알파벳) 순서로 무해한 사물을 하나씩 머릿속 그림으로 띄우는 인지 셔플로 걱정 회로를 비우세요.",
        "휴대폰은 손 닿지 않는 곳에 두고 잔잔한 빗소리·브라운 노이즈를 배경으로 깔아 보세요."
      ]
    },
    "zh": {
      "T": "深夜高速脑转——把烦恼放进明早10点架子，执行90秒“随机词”认知洗牌",
      "D": "认知科学家Luc Beaudoin发现：逻辑解题会告诉大脑“继续保持警觉！”，而在脑海中轻松浮现毫无关联的小画面（认知洗牌）能模拟自然入梦前的微梦境，瞬间向大脑发出“安全可入睡”信号。",
      "S": "“心里挑一个中性词比如 B-E-D-T-I-M-E → 依次不费力地浮现B开头的3样温和物品画面（小熊bear、面包bread、小船boat），然后换E（大象elephant、信封envelope）……让画面像云朵一样自己飘过。”",
      "L": [
        "温柔地跟自己说一句：“这件事已安全写进明天上午10点的寄存架——今晚夜班团队下班了。”",
        "立刻用“认知洗牌法”按字母逐个脑补无关日常小物画面，占用语言焦虑通道",
        "保持卧室熄灯、手机放手够不到的地方，搭配轻柔持续雨声或棕色白噪音"
      ]
    },
    "ja": {
      "T": "夜の思考暴走状態——「明朝10時の棚」に預け、90秒のランダム連想シャッフルを実行",
      "D": "認知科学者リュック・ボードゥアンの研究では、論理的な悩み解決は脳に「まだ起きろ」と命じる一方、無関係で穏やかな映像を次々浮かべる認知シャッフルは入眠直前の自然な夢見状態を模倣します。",
      "S": "「頭の中で中立な単語（例：あ・い・う・え・お）を1つ決め、『あ』のつく穏やかな映像を3つ（アヒル・あんぱん・雨傘…）、次は『い』…と力まず順番に思い浮かべる。」",
      "L": [
        "「この心配は明朝10時の棚に預けた。今夜の夜勤チームはもう解散」と優しく自分に伝える",
        "論理的な思考ではなく「意味のないランダム映像連想（認知シャッフル）」で心配回路をそっと塞ぐ",
        "照明を消してスマホを手の届かない場所へ置き、静かな雨音かブラウンノイズを合わせる"
      ]
    },
    "de": {
      "T": "Lautes Gedankenrasen — Aufs 10-Uhr-Regal parken & 90-Sek-Cognitive-Shuffle starten",
      "D": "Kognitionsforscher Luc Beaudoin zeigte: Logisches Problemlösen signalisiert „Wach bleiben!“, während harmlose, unzusammenhängende Bilder (Cognitive Shuffle) natürliches Mikrotäumen nachahmen.",
      "S": "„Ein neutrales Wort wie R-U-H-E-Z-E-I-T wählen → bei R mühelos 3 ruhige Bilder vorstellen (Regen, Reh, Rucksack), dann U… und sanft dahintreiben.“",
      "L": [
        "Sanft innerlich sagen: „Der Gedanke liegt sicher auf dem Morgen-10-Uhr-Regal — Nachtschicht hat frei.“",
        "Den Cognitive Shuffle (zufällige, harmlose Bilderketten Buchstabe für Buchstabe) laufen lassen",
        "Licht aus, Handy außer Reichweite lassen & gleichmäßigen Regen oder Brown Noise abspielen"
      ]
    },
    "fr": {
      "T": "Pensées très agitées — Déposez sur l’étagère 10h & lancez un Cognitive Shuffle de 90s",
      "D": "Le chercheur Luc Beaudoin a montré que résoudre des problèmes maintient le cerveau en alerte, tandis qu’évoquer des images neutres et décousues (Cognitive Shuffle) imite le pré-rêve et déclenche l’endormissement.",
      "S": "« Choisir un mot neutre comme N-U-A-G-E-S → visualiser sans effort 3 images douces commençant par N (navire, noisette, neige), puis U… et laisser glisser. »",
      "L": [
        "Rappeler doucement à son esprit : « Cette pensée est rangée pour demain 10h — l’équipe de nuit ferme boutique. »",
        "Lancer le Cognitive Shuffle lettre par lettre pour occuper le canal verbal anxieux",
        "Garder lumière éteinte et téléphone hors de portée, avec pluie douce ou bruit brun"
      ]
    },
    "es": {
      "T": "Mente en carrusel intenso — Vacía en la Estante 10 AM y practica Barajado Cognitivo",
      "D": "Luc Beaudoin diseñó el Barajado Cognitivo (Cognitive Shuffle) al notar que el cerebro concilia el sueño cuando produce imágenes inconexas aleatorias (microsueños), no secuencias lógicas. Esto corta la rumiación analítica sin esfuerzo.",
      "S": "\"Elige una palabra neutra (ej. CASA): C = Camión verde, Café, Cuchara... luego A = Árbol, Almohada, Avión... imagina cada objeto 4 segundos sin hilo lógico hasta dormirte.\"",
      "L": [
        "Dos horas antes de acostarte, anota tus pendientes en un papel (\"Estante de las 10:00 AM\") y déjalo fuera del cuarto.",
        "Al acostarte, haz el Barajado Cognitivo con palabras neutras (ej. P-E-R-A o M-E-S-A), visualizando imágenes sueltas sin historia.",
        "Si llevas más de 25 minutos muy despierto, sal a leer algo suave con luz cálida 10 minutos y vuelve solo con sueño."
      ]
    },
    "pt": {
      "T": "Mente muito acelerada — Use a Prateleira das 10h + Embaralhamento Cognitivo",
      "D": "Luc Beaudoin criou o Embaralhamento Cognitivo (Cognitive Shuffle) observando que o cérebro entra no sono quando produz imagens soltas sem lógica linear, desligando a área analítica de preocupação.",
      "S": "\"Escolha uma palavra neutra (ex.: C-A-S-A): C = Caminhão azul, Café, Cadeira... A = Árvore, Avião, Almofada... visualize cada imagem por 4 segundos sem criar história até pegar no sono.\"",
      "L": [
        "Mais cedo à noite, escreva suas pendências num papel (\"Prateleira das 10h de amanhã\") e deixe fora da cama.",
        "No escuro, aplique o Embaralhamento Cognitivo com palavras neutras (ex.: P-E-R-A), vendo imagens desconexas sem enredo.",
        "Se passar de 25 min muito acordado, levante e leia algo leve com luz baixa por 10 min até voltar o sono."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional Pillow Chatter — Keep a Paper Pad Beside Bed & Try 60s Shuffle",
      "D": "Writing one quick 5-word reminder in the dark stops your brain from repeating it all night.",
      "S": "\"Write it once, picture something cozy, drift.\"",
      "L": [
        "Keep a pen and notepad (not phone) on your nightstand.",
        "Do a 3-minute brain offload at 9:30 PM before brushing teeth.",
        "Exhale softly through slightly parted lips 4 times."
      ]
    },
    "ko": {
      "T": "가끔 찾아오는 잡생각 — 침대 옆 종이 메모장과 60초 인지 셔플을 챙겨 두세요",
      "D": "짧게 5단어만 종이에 적어 내려놓으면 뇌가 잊지 않으려 반복 재생하는 습관이 금방 멈춥니다.",
      "S": "\"한 번 적어 내려놓고, 포근한 이미지를 떠올리며 흘려보낸다.\"",
      "L": [
        "침대 옆엔 폰 대신 작은 메모지와 펜을 두세요.",
        "밤 9시 반 양치 전 3분만 머릿속 메모를 비워 두세요.",
        "입술을 살짝 벌리고 부드럽게 4번 길게 내쉬어 보세요."
      ]
    },
    "zh": {
      "T": "偶发枕边唠叨——床头备一本纯纸笔记本 + 60秒微洗牌",
      "D": "黑暗里花几秒把忽然冒出的小提醒写上5个字，就能直接阻止大脑整晚循环播报提醒你。",
      "S": "“落纸一次，画面想一件温柔小物，自然沉入梦乡。”",
      "L": [
        "床头柜只放一支笔和纸质小本（绝不用手机记事）",
        "晚上9:30刷牙前例行做一次3分钟大脑清仓",
        "微张嘴唇像轻吹蜡烛一样长长慢呼气4轮放松肩颈"
      ]
    },
    "ja": {
      "T": "ときどき枕元でおしゃべり——ベッド横に紙メモ＆60秒イメージ連想",
      "D": "暗闇の中で5単語だけ紙に書いておけば、脳が忘れまいと夜通しリピートするのを止められます。",
      "S": "「一度紙に書いたら、心地よい情景を1つ浮かべてあとは漂う。」",
      "L": [
        "枕元にはスマホではなく紙のメモ帳とペンを置いておく",
        "夜21:30の歯磨き前に3分だけ頭の中を書き出す習慣を作る",
        "口を少しすぼめて4回ゆっくり長く息を吐き肩の力を抜く"
      ]
    },
    "de": {
      "T": "Gelegentliches Kissen-Grübeln — Papierblock ans Bett & 60-Sek-Shuffle",
      "D": "Ein kurzes 5-Wort-Stichwort auf Papier stoppt den inneren Wiederholungs-Alarm sofort.",
      "S": "„Einmal aufschreiben, etwas Gemütliches vorstellen und abgleiten.“",
      "L": [
        "Stift und Notizblock (nicht das Handy!) auf den Nachttisch legen",
        "Um 21:30 Uhr vor dem Zähneputzen 3 Min. Kopf leeren",
        "Viermal sanft und langsam durch leicht geöffnete Lippen ausatmen"
      ]
    },
    "fr": {
      "T": "Bavardage nocturne léger — Carnet papier au chevet & Shuffle de 60 s",
      "D": "Noter 5 mots sur un carnet évite à votre cerveau de répéter le rappel toute la nuit.",
      "S": "« Écrire une fois, évoquer une image douce et dériver. »",
      "L": [
        "Garder un bloc et stylo (jamais le mobile) sur la table de nuit",
        "Vider 3 min ses pensées vers 21h30 avant le brossage de dents",
        "Expirer longuement 4 fois lèvres entrouvertes pour détendre le corps"
      ]
    },
    "es": {
      "T": "Rumiación moderada — Instala descarga de 3 minutos antes de apagar luz",
      "D": "El cuerpo quiere descansar, pero pequeños temas abiertos del día siguiente aprovechan el silencio para aparecer.",
      "S": "\"Esto queda anotado para revisarlo mañana a las 10:00 AM; ahora solo toca imaginar objetos sueltos.\"",
      "L": [
        "Deja una libreta física en la mesa antes de entrar en la cama para volcar cualquier idea suelta en 60 segundos.",
        "Apaga pantallas 30 minutos antes y baja luces.",
        "Exhala más largo de lo que inhalas (4 segundos dentro, 6 fuera) cuatro veces."
      ]
    },
    "pt": {
      "T": "Ruminação moderada — Faça descarga de 3 minutos antes de apagar a luz",
      "D": "Seu corpo pede descanso, mas pequenas tarefas de amanhã aproveitam o escuro para cobrar atenção.",
      "S": "\"Já coloquei na lista das 10h de amanhã; agora minha única tarefa é visualizar imagens soltas.\"",
      "L": [
        "Tenha um bloquinho fora da cama para despejar qualquer ideia em 60 segundos antes de deitar.",
        "Corte telas fortes 30 minutos antes do sono.",
        "Faça 4 respirações com saída longa (inspira 4s, solta 6s)."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Peaceful Night Wind-Down — Calm Pre-Sleep Mind",
      "D": "Your mind transitions smoothly from daytime thinking into restorative sleep.",
      "S": "\"Today is complete; tomorrow can wait for daylight.\"",
      "L": [
        "Keep protecting your pre-bed screen curfew.",
        "Maintain your evening brain-offload habit.",
        "Enjoy deep, uninterrupted rest."
      ]
    },
    "ko": {
      "T": "고요한 밤 전환 — 잠들기 전 마음이 아주 평온합니다",
      "D": "낮의 생각에서 밤의 깊은 휴식으로 부드럽게 넘어가는 훌륭한 리듬을 갖추고 있습니다.",
      "S": "\"오늘 하루는 충분했다. 내일의 일은 아침 햇살에 맡긴다.\"",
      "L": [
        "취침 전 화면 끄기 습관을 계속 지켜 나가세요.",
        "저녁 생각 정리 루틴을 유지하세요.",
        "깊고 개운한 숙면을 누리세요."
      ]
    },
    "zh": {
      "T": "宁静平和的睡前心流——高质量入睡过渡体质",
      "D": "你的大脑非常顺滑地就能从白天的思考切回夜晚深度修整状态。",
      "S": "“今天已完整落幕；明天的事安稳留给明早的天亮。”",
      "L": [
        "继续守护睡前自觉远离强刺激屏幕的界线",
        "维持晚上随手清完明日大事的好习惯",
        "尽情享受一整夜安稳无打扰的深睡眠"
      ]
    },
    "ja": {
      "T": "穏やかな夜のスイッチオフ——心地よい入眠習慣",
      "D": "日中の思考モードから夜の休息モードへの切り替えがとてもスムーズです。",
      "S": "「今日はこれで完了。明日のことは朝の光に任せればいい。」",
      "L": [
        "就寝前のスクリーンオフ習慣を引き続き守る",
        "夜の頭の中整理ルーティンを大事に続ける",
        "深く途切れのない穏やかな休息を味わう"
      ]
    },
    "de": {
      "T": "Ruhiger Abend-Übergang — entspannter Geist vor dem Schlafen",
      "D": "Dein Geist schaltet abends sanft vom Tagesdenken in die Erholung um.",
      "S": "„Heute ist abgeschlossen; morgen darf auf das Tageslicht warten.“",
      "L": [
        "Deine abendliche Bildschirm-Grenze weiterhin schützen",
        "Das kurze Gedanken-Entladen am Abend beibehalten",
        "Tiefe, ungestörte Nachtruhe genießen"
      ]
    },
    "fr": {
      "T": "Endormissement paisible — transition mentale sereine",
      "D": "Votre esprit passe sans heurt de la réflexion diurne au repos nocturne.",
      "S": "« Aujourd’hui est complet ; demain attendra le lever du jour. »",
      "L": [
        "Continuer à protéger votre couvre-feu d’écrans le soir",
        "Garder votre léger rituel de décharge mentale du soir",
        "Profiter d’un sommeil profond et continu"
      ]
    },
    "es": {
      "T": "Aterrizaje nocturno sereno — Protege tus últimas 30 min sin pantallas",
      "D": "Tu transición al descanso está muy bien regulada. Guarda el Barajado Cognitivo como recurso para noches puntuales.",
      "S": "\"Mente descargada en papel, luz baja e imágenes suaves.\"",
      "L": [
        "Mantén horario regular para levantarte incluso fines de semana.",
        "Cuida habitación fresca y oscura.",
        "Recurriendo al Barajado Cognitivo en viajes o estrés puntual evitas el insomnio."
      ]
    },
    "pt": {
      "T": "Boa desaceleração noturna — Preserve seus 30 min sem telas",
      "D": "Sua transição para o sono já flui bem. Guarde o Embaralhamento Cognitivo para noites mais agitadas.",
      "S": "\"Pendências no papel, luz baixa e imagens leves.\"",
      "L": [
        "Mantenha horário parecido de acordar durante a semana.",
        "Deixe o quarto fresco e escuro.",
        "Use o Embaralhamento Cognitivo em viagens ou dias tensos para pegar rápido no sono."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_worry_shelf_v1";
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
      window.gtag('event', "bedtime_worry_shelf_complete", {
        tool_slug: "racing-mind-bedtime-worry-shelf",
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
    if (back) back.href = state.lang === 'en' ? '/portal/tools/' : '/portal/tools/?lang=' + state.lang;
    document.querySelector('[data-all-tools]')?.setAttribute('href', state.lang === 'ko' ? '/portal/' : '/portal/' + state.lang + '/');
    document.querySelector('.revenue-sticky-cta')?.setAttribute('href', '/white-noise/?source=tool_sticky_cta&lang=' + state.lang);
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
      SaveShare.copy(txt).then(function (ok) { if (ok) showToast(t('copied')); });
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/racing-mind-bedtime-worry-shelf.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      SaveShare.copy(shareUrl).then(function (ok) { if (ok) showToast(t('shared')); });
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      var ok = window.DopaBrainStoryCard.downloadStoryCard({
        slug: "racing-mind-bedtime-worry-shelf",
        filename: "dopabrain-racing-mind-bedtime-worry-shelf-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
        accent2: "#6366f1"
      });
      if (ok) showToast(t('savedCard'));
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
