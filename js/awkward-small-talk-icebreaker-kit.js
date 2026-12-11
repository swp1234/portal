/* Awkward Small-Talk & Party Conversation Calm Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Awkward Small-Talk & Party Conversation Calm Kit | DopaBrain",
    "metaDesc": "Dreading holiday parties, work mixers, or elevator silences because your mind goes blank after \"So, what do you do?\" Prep 3 effortless curiosity openers and graceful exit lines locally.",
    "kicker": "SOCIAL EASE • SMALL-TALK & PARTY CONVERSATION CALM KIT",
    "heroTitle": "Awkward Small-Talk & Party Conversation Calm Kit",
    "heroLead": "Dreading holiday parties, work mixers, or elevator silences because your mind goes blank after \"So, what do you do?\" Prep 3 effortless curiosity openers and graceful exit lines locally.",
    "chip1": "5 Chat Traps",
    "chip2": "3 Warm Openers",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SMALL-TALK FRICTION POINTS (1 = EASY, 5 = AWKWARD)",
    "step1Title": "What makes casual parties or mixers feel draining?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One fun recent thing (show, trip, hobby, food) I can share when asked \"What’s new?\" (100% local):",
    "ctaBtn": "Build My Pocket Small-Talk & Graceful Exit Kit",
    "resultBadge": "STEP 2 • YOUR ZERO-PRESSURE CONVERSATION POCKET CARD",
    "noteTitle": "My Ready \"What’s New?\" Story",
    "meterLabel": "Social Conversation Ease",
    "scriptTitle": "3 Effortless Openers + 1 Graceful Exit Line",
    "stepsTitle": "3 Listening Tricks That Make You Effortlessly Likable",
    "stickyTitle": "Do crowded rooms drain your social battery faster than average?",
    "stickySub": "Take the free 2-Min HSP Sensitivity Test",
    "stickyBtn": "HSP Test →",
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
    "title": "모임·파티 어색한 스몰톡 탈출 & 자연스러운 대화 이어가기 키트 | DopaBrain",
    "metaDesc": "연말 모임이나 네트워킹 자리에서 \"무슨 일 하세요?\" 다음에 할 말이 끊겨 어색하신가요? 상대가 기분 좋게 말문을 여는 질문 3가지와 깔끔한 자리 이동 멘트를 미리 챙기세요.",
    "kicker": "대화 평온 · 모임·네트워킹 어색한 스몰톡 탈출 & 자연스러운 질문 키트",
    "heroTitle": "모임·파티 어색한 스몰톡 탈출 & 자연스러운 대화 이어가기 키트",
    "heroLead": "연말 모임이나 네트워킹 자리에서 \"무슨 일 하세요?\" 다음에 할 말이 끊겨 어색하신가요? 상대가 기분 좋게 말문을 여는 질문 3가지와 깔끔한 자리 이동 멘트를 미리 챙기세요.",
    "chip1": "5가지 대화 함정",
    "chip2": "3가지 호기심 질문",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 모임·스몰톡에서 가장 어색한 순간 점검 (1 = 편안, 5 = 어색함)",
    "step1Title": "가벼운 모임이나 네트워킹에서 대화가 가장 막히는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: \"요즘 어떻게 지내세요?\" 물을 때 꺼낼 가벼운 근황 1가지 (100% 로컬):",
    "ctaBtn": "내 주머니 속 스몰톡 질문 & 마무리 멘트 보기",
    "resultBadge": "2단계 • 부담 없는 모임 대화 & 자연스런 이동 카드",
    "noteTitle": "준비된 가벼운 근황 1줄",
    "meterLabel": "스몰톡 여유도",
    "scriptTitle": "바로 써먹는 질문 2개 + 자연스런 자리 이동 멘트",
    "stepsTitle": "말을 많이 안 해도 호감 가는 3가지 대화 습관",
    "stickyTitle": "시끌벅적한 모임이 남들보다 유독 에너지를 빨리 깎아먹는 HSP 기질인가요?",
    "stickySub": "무료 2분 HSP 민감성 테스트 바로가기",
    "stickyBtn": "HSP 테스트 →",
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
    "title": "派对聚会尴尬冷场急救与自然寒暄口袋卡 | DopaBrain",
    "heroTitle": "派对聚会尴尬冷场急救与自然寒暄口袋卡",
    "heroLead": "说完“你在哪行高就”就陷入十秒钟死寂？在本地盘点5大寒暄尴尬卡点，提前装好不靠硬搞笑的好奇提问与零愧疚退场话术进兜里。",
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
    "metaDesc": "怕死节日聚会、行业酒会或电梯尴尬沉默——问完“你是做什么的”后大脑瞬间死机？本地备好3句好奇破冰开场和1句体面退场金句。",
    "kicker": "社交从容 • 派对寒暄破冰与优雅退场工具包",
    "chip1": "5大寒暄卡点",
    "chip2": "3句暖心开场",
    "step1Badge": "第 1 步 • 评估日常寒暄聚会的紧绷点（1 = 自在，5 = 脚趾抠地）",
    "step1Title": "轻松派对或交流会里，什么瞬间最抽空你的能量？",
    "step1Sub": "回答和自备近况梗100%留在本地浏览器，聚会前随手翻一眼即可。",
    "inputLabel": "选填：被问“最近怎么样”时我能顺口聊的1件轻松近期小事（100%本地）：",
    "ctaBtn": "生成我的口袋寒暄与优雅退场卡",
    "resultBadge": "第 2 步 • 你的零压力社交口袋提示卡",
    "noteTitle": "备好的轻松“最近小事”梗",
    "meterLabel": "寒暄社交自在度",
    "scriptTitle": "即拿即用 2 句自然破冰 + 1 句体面开溜金句",
    "stepsTitle": "不用当话痨也能让人瞬间对你产生好感的3个倾听微习惯",
    "stickyTitle": "人声嘈杂的聚会是不是比一般人更快耗光你的社交电量？",
    "stickySub": "测测看你是不是高敏感HSP（免费2分钟）",
    "stickyBtn": "HSP测试 →"
  },
  "ja": {
    "title": "気まずい雑談・立食パーティー脱出＆自然な会話キット | DopaBrain",
    "heroTitle": "気まずい雑談脱出＆自然な会話ポケットキット",
    "heroLead": "「お仕事は何を？」の後の沈黙が怖い方へ。5つの雑談つまずきポイントをローカル点検し、面白いことを言おうとせず会話が弾む質問＆スマートな離脱フレーズを手元に用意。",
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
    "metaDesc": "交流会や忘年会で「普段どんなお仕事を？」の次に頭が真っ白になりませんか？頑張りすぎずに相手が話し出す3つの好奇心質問と、品よく抜ける一言を準備します。",
    "kicker": "会話の気楽さ • 雑談・パーティー会話キット",
    "chip1": "5つの会話罠",
    "chip2": "3つの自然質問",
    "step1Badge": "STEP 1 • 雑談・パーティーの緊張ポイントを評価（1 = 気楽、5 = 気まずい）",
    "step1Title": "気軽な集まりで会話や気力を最も消耗させる瞬間は何ですか？",
    "step1Sub": "回答や近況ネタのメモはブラウザ内にのみ保存され、外部に送信されません。",
    "inputLabel": "任意：「最近どうですか？」と聞かれた時に返す軽い近況ネタ1つ（100% ローカル）：",
    "ctaBtn": "ポケット会話カード＆退席フレーズを作る",
    "resultBadge": "STEP 2 • プレッシャーゼロの雑談ポケットカード",
    "noteTitle": "準備済みの軽い近況ストーリー",
    "meterLabel": "雑談の気楽さスコア",
    "scriptTitle": "そのまま使える質問2選＋角が立たない中座フレーズ",
    "stepsTitle": "たくさん話さなくても好印象になる3つの聴き方コツ",
    "stickyTitle": "賑やかな場所だと人より早くソーシャルバッテリーが切れるHSP気質ですか？",
    "stickySub": "無料の2分HSP繊細さチェックを試す",
    "stickyBtn": "HSP診断 →"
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
    "title": "Kit Contra Charlas Incómodas y Rompehielos de Fiestas | DopaBrain",
    "heroTitle": "Kit de Calma Para Charlas Informales y Rompehielos Sin Presión",
    "heroLead": "¿Te quedas en blanco tras preguntar el clima o el trabajo? Evalúa 5 trabas sociales en local y llévate 3 preguntas amables y una salida elegante en el bolsillo.",
    "metaDesc": "¿Temes reuniones, cócteles o silencios en el ascensor porque quedas en blanco tras «¿y a qué te dedicas?»? Prepara 3 aperturas curiosas y salidas amables en local.",
    "kicker": "SOLTURA SOCIAL • KIT PARA CHARLAS Y REUNIONES",
    "chip1": "5 Trampas de Charla",
    "chip2": "3 Preguntas Cálidas",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN EN CHARLAS BREVES (1 = FÁCIL, 5 = INCÓMODO)",
    "step1Title": "¿Qué hace que eventos casuales o encuentros rápidos te agoten?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Algo breve y ameno (serie, viaje, receta o afición) para contar si preguntan «¿qué hay de nuevo?» (100 % local):",
    "ctaBtn": "Crear mi Tarjeta de Charla Ligera y Salida Amable",
    "resultBadge": "PASO 2 • TU TARJETA DE BOLSILLO SIN PRESIÓN SOCIAL",
    "noteTitle": "Mi Historia Lista Para «¿Qué Tal Todo?»",
    "meterLabel": "Soltura en Conversación Informal",
    "scriptTitle": "3 Aperturas Sencillas + 1 Salida Amable",
    "stepsTitle": "3 Trucos de Escucha Que Generan Simpatía Sin Esfuerzo",
    "stickyTitle": "¿Los salones ruidosos vacían tu batería social más rápido que la media?",
    "stickySub": "Haz gratis el Test de Alta Sensibilidad (PAS) en 2 Min",
    "stickyBtn": "Test PAS →"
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
    "title": "Kit Para Quebra-Gelo e Conversa Informal Sem Constrangimento | DopaBrain",
    "heroTitle": "Kit de Calma Para Conversa Informal e Quebra-Gelo em Eventos",
    "heroLead": "Dá branco depois de perguntar sobre trabalho ou clima em festas e encontros? Avalie 5 atritos localmente e leve no bolso 3 perguntas gentis + saída elegante.",
    "metaDesc": "Receio de festas, eventos ou silêncios no elevador porque dá branco após «o que você faz?»? Prepare 3 aberturas curiosas e uma saída elegante localmente.",
    "kicker": "LEVEZA SOCIAL • KIT DE QUEBRA-GELO E FESTAS",
    "chip1": "5 Travas de Papo",
    "chip2": "3 Aberturas Leves",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU ATRITO EM CONVERSAS LEVES (1 = FÁCIL, 5 = ESTRANHO)",
    "step1Title": "O que torna festas ou conversas rápidas tão cansativas para você?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma novidade leve (série, viagem, comida ou hobby) pronta se perguntarem «e as novidades?» (100 % local):",
    "ctaBtn": "Montar Meu Cartão de Papo Leve e Saída Elegante",
    "resultBadge": "PASSO 2 • SEU CARTÃO DE BOLSO SEM PRESSÃO SOCIAL",
    "noteTitle": "Minha História Pronta Para «E as Novidades?»",
    "meterLabel": "Conforto em Conversa Informal",
    "scriptTitle": "3 Aberturas Naturais + 1 Saída Elegante",
    "stepsTitle": "3 Truques de Escuta Que Criam Simpatia Sem Esforço",
    "stickyTitle": "Salas cheias esvaziam sua bateria social mais rápido que a média?",
    "stickySub": "Faça grátis o Teste de Alta Sensibilidade (PAS) em 2 Min",
    "stickyBtn": "Teste PAS →"
  },
  "de": {
    "title": "Small-Talk- & Party-Gesprächskit ohne Peinlichkeit | DopaBrain",
    "heroTitle": "Small-Talk- & Party-Gesprächskit für entspannte Runden",
    "heroLead": "Grauen vor Stehempfängen und Aufzug-Stille? Analysiere 5 typische Gesprächs-Fallen lokal und nimm 3 entspannte Einstiegsfragen sowie eine charmante Verabschiedung mit.",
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
    "metaDesc": "Nach „Und was machst du beruflich?“ herrscht sofort peinliche Stille? Prüfe 5 Small-Talk-Fallen lokal & speichere 3 lockere Neugier-Fragen plus Ausstiegs-Satz.",
    "kicker": "SOZIALE LEICHTIGKEIT • SMALL-TALK-POCKET-KIT",
    "chip1": "5 Gesprächs-Fallen",
    "chip2": "3 warme Einstiege",
    "step1Badge": "SCHRITT 1 • SMALL-TALK-BREMSEN PRÜFEN (1 = LOCKER, 5 = VERKRAMPFT)",
    "step1Title": "Was macht lockere Partys oder Netzwerk-Treffen besonders anstrengend?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 1 leichte Sache (Serie, Reise, Essen), falls jemand „Was gibt’s Neues?“ fragt (100 % lokal):",
    "ctaBtn": "Meine Small-Talk- & Exit-Karte bauen",
    "resultBadge": "SCHRITT 2 • DEINE DRUCKFREIE POCKET-GESPRÄCHSKARTE",
    "noteTitle": "Meine bereite „Was gibt’s Neues?“-Story",
    "meterLabel": "Gesprächs-Entspanntheit",
    "scriptTitle": "2 leichte Einstiege + 1 eleganter Abschiedssatz",
    "stepsTitle": "3 Zuhör-Kniffe, die dich mühelos sympathisch wirken lassen",
    "stickyTitle": "Leeren volle Räume deine soziale Batterie schneller als bei anderen?",
    "stickySub": "Kostenlosen 2-Min-HSP-Sensibilitätstest machen",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Kit Anti-Malaise : Small-Talk & Soirées Sans Pression | DopaBrain",
    "heroTitle": "Kit Small-Talk & Sortie Élégante en Soirée",
    "heroLead": "Redoutez-vous les silences gênants en cocktail ou dans l’ascenseur ? Repérez 5 pièges en local et gardez en poche 3 ouvertures naturelles ainsi qu’une phrase pour vous éclipser.",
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
    "metaDesc": "Le vide total après « Et tu fais quoi dans la vie ? » en soirée ou entre collègues ? Auditez 5 blocages en local et préparez 3 questions curieuses + 1 sortie élégante.",
    "kicker": "AISANCE SOCIALE • KIT CONVERSATION LÉGÈRE",
    "chip1": "5 blocages types",
    "chip2": "3 ouvertures douces",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA GÊNE EN CONVERSATION (1 = FACILE, 5 = TENDU)",
    "step1Title": "Qu’est-ce qui rend les pots ou soirées particulièrement fatigants pour vous ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : 1 petite actu légère (film, plat, sortie) à partager si on demande « Quoi de neuf ? » (100 % local) :",
    "ctaBtn": "Créer ma carte de poche conversation",
    "resultBadge": "ÉTAPE 2 • VOTRE FICHE CONVERSATION SANS PRESSION",
    "noteTitle": "Mon anecdote prête pour « Quoi de neuf ? »",
    "meterLabel": "Aisance relationnelle",
    "scriptTitle": "2 amorces fluides + 1 phrase élégante pour changer de cercle",
    "stepsTitle": "3 astuces d’écoute pour devenir naturellement attachant",
    "stickyTitle": "Les salles bruyantes vident-elles votre batterie sociale plus vite que la moyenne ?",
    "stickySub": "Faire le test gratuit Sensibilité HSP en 2 min",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Набор для лёгкого смол-тока на вечеринках и нетворкинге | DopaBrain",
    "heroTitle": "Набор для лёгкого смол-тока на вечеринках и нетворкинге",
    "heroLead": "3 живых вопроса, короткий ответ «что нового» и вежливый способ завершить беседу.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "असहज स्मॉल-टॉक और पार्टी बातचीत शांत किट | DopaBrain",
    "heroTitle": "असहज स्मॉल-टॉक और पार्टी बातचीत शांत किट",
    "heroLead": "3 सहज सवाल और विनम्र विदाई वाक्य पहले से तैयार रखें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Basa-Basi & Obrolan Pesta | DopaBrain",
    "heroTitle": "Kit Tenang Basa-Basi & Obrolan Pesta",
    "heroLead": "Siapkan 3 pembuka obrolan hangat dan kalimat pamit sopan tanpa canggung.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Garip Sohbetleri Aşma ve Parti İletişim Kiti | DopaBrain",
    "heroTitle": "Garip Sohbetleri Aşma ve Parti İletişim Kiti",
    "heroLead": "3 doğal merak sorusu, kısa gündem cevabı ve nazik ayrılma cümlesi hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "blank_after_hello",
    "en": "Mind Blank After \"Hello\" — Running out of topics after asking about work or weather",
    "ko": "인사 직후 정적 — 직업·날씨 물어본 뒤 다음 질문이 안 떠올라 당황함",
    "zh": "“你好”之后秒冷场——问完干哪行或今天天气后脑子直接断片接不上话",
    "ja": "挨拶のあと即フリーズ——仕事や天気を聞いたあとに次の話題が出ず焦る",
    "de": "Leere nach „Hallo“: nach Job- oder Wetterfrage fällt kein weiteres Thema ein",
    "fr": "Trou noir après « Bonjour » : plus d’idée après la question sur le métier ou la météo",
    "es": "Blanco tras el «Hola» — Quedarte sin tema después de preguntar por trabajo o clima",
    "pt": "Branco após o «Oi» — Ficar sem assunto depois de perguntar sobre trabalho ou tempo"
  },
  {
    "id": "impress_pressure",
    "en": "Pressure to Sound Interesting — Trying hard to perform instead of simply being curious",
    "ko": "재미있어야 한다는 압박 — 호기심으로 듣기보다 멋진 말을 해야 한다는 부담이 큼",
    "zh": "想表现得幽默健谈的压力——硬逼自己当个“有趣的人”，忘了只要真心好奇就够了",
    "ja": "面白く話さねばという重圧——純粋に聴くより「魅力的に話さなきゃ」と力んでしまう",
    "de": "Druck, originell zu wirken: performen wollen statt einfach neugierig zuzuhören",
    "fr": "Pression d’avoir l’air brillant au lieu d’être simplement curieux de l’autre",
    "es": "Presión por sonar brillante — Intentar lucir ingenioso en vez de mostrar curiosidad sincera",
    "pt": "Pressão para impressionar — Tentar soar interessante em vez de só ser curioso"
  },
  {
    "id": "stuck_in_loop",
    "en": "No Graceful Exit Line — Getting trapped in one chat for 40 minutes unsure how to step away",
    "ko": "마무리 멘트 부재 — 대화를 자연스럽게 끊고 이동할 타이밍을 못 잡음",
    "zh": "找不到退场话术——被聊了40分钟不想继续的话题却不知道怎么礼貌抽身去拿杯水",
    "ja": "抜け出し方が分からない——1人の会話に40分捕まっても自然な切り上げ方が浮かばない",
    "de": "Kein eleganter Ausstieg: 40 Min. in einem Gespräch feststecken ohne höflichen Übergang",
    "fr": "Coincé dans un échange : rester 40 min faute de phrase polie pour s’éclipser",
    "es": "Sin salida cortés — Quedar atrapado 40 minutos en una misma charla sin saber cómo retirarte",
    "pt": "Sem saída educada — Ficar preso 40 minutos num papo sem saber como sair com leveza"
  },
  {
    "id": "whats_new_freeze",
    "en": "Freezing at \"What’s New?\" — Saying \"just busy\" because nothing comes to mind",
    "ko": "\"요즘 어때?\" 백지화 — 갑자기 물으면 \"그냥 바빠요\" 말고 할 말이 안 떠오름",
    "zh": "一被问“最近忙啥呢”就僵住——只会干巴巴回一句“就那样、瞎忙”然后陷入沉默",
    "ja": "「最近どう？」で思考停止——用意がなく「まあ忙しいですね」だけで会話が止まる",
    "de": "Blockade bei „Was gibt’s Neues?“ — reflexhaft „Ach, viel zu tun“ murmeln",
    "fr": "Panne sèche à « Quoi de neuf ? » : répondre juste « pas mal débordé »",
    "es": "Bloqueo ante «¿Qué hay de nuevo?» — Decir «nada, mucho trabajo» por no recordar nada fresco",
    "pt": "Trava no «E as novidades?» — Responder só «correria» por dar branco na hora"
  },
  {
    "id": "post_party_replay",
    "en": "Post-Party Replay — Over-analyzing every sentence I said on the ride home",
    "ko": "귀가 후 이불킥 — 집에 오면서 내가 했던 말 한 마디 한 마디를 검열함",
    "zh": "回家路上逐帧复盘——聚会散场坐在车里反复审问自己刚才每句话是不是说蠢了",
    "ja": "帰り道の一人反省会——帰宅途中に自分が言ったひと言を全部検閲して落ち込む",
    "de": "Heimweg-Grübeln: jeden gesagten Satz auf der Rückfahrt zerlegen",
    "fr": "Relecture critique au retour : analyser chaque phrase prononcée pendant le trajet",
    "es": "Autocrítica de regreso a casa — Analizar cada frase dicha durante todo el trayecto",
    "pt": "Replay pós-festa na volta — Ficar analisando cada frase que você falou no caminho de casa"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Small-Talk Tension — Be Interested (Not Interesting) & Carry 2 Openers + 1 Warm Exit",
      "D": "Conversation research (Huang et al., Harvard) proved people who ask warm follow-up questions are consistently rated far more likable than people who try to impress with clever stories.",
      "S": "Openers: \"How do you know the host?\" / \"What’s been the highlight of your week so far?\" · Exit: \"It was so great meeting you—I’m going to grab a fresh drink and say hi to a few folks, enjoy the evening!\"",
      "L": [
        "Ask one \"shared context\" opener (the food, music, venue, or how they know the host) + one follow-up (\"Oh nice, how did you get into that?\").",
        "Keep your 1-line \"What’s new?\" pocket story ready so you never freeze when asked.",
        "Set a calm 60–90 min party cap and use your warm exit line guilt-free whenever your battery dips."
      ]
    },
    "ko": {
      "T": "스몰톡 긴장 높음 — \"재미있는 사람\" 대신 \"관심 갖는 사람\" 모드로 질문 2개+이동 멘트 1개만 챙기세요",
      "D": "하버드 대화 연구(Huang 등)에 따르면 화려한 이야기를 늘어놓는 사람보다 상대의 말에 따뜻한 꼬리 질문을 던지는 사람이 압도적으로 높은 호감을 얻습니다.",
      "S": "질문: \"주최자분과는 어떻게 알게 되셨어요?\" / \"요즘 제일 빠져 있는 취미나 콘텐츠 있으세요?\" · 이동: \"이야기 정말 반가웠어요! 저는 음료 한 잔 더 챙기고 다른 분께도 인사드려 볼게요, 즐거운 시간 보내세요!\"",
      "L": [
        "\"주최자와의 인연·음식·요즘 소소한 즐거움\" 질문 1개와 \"오, 어떻게 시작하게 되셨어요?\" 꼬리 질문 1개만 챙기세요.",
        "미리 적은 가벼운 근황 1줄을 주머니처럼 꺼내 쓰면 \"요즘 어때?\" 질문에 절대 막히지 않습니다.",
        "모임 체류 상한선(60~90분)을 미리 정하고 에너지가 떨어지면 따뜻한 이동 멘트로 가볍게 마무리하세요."
      ]
    },
    "zh": {
      "T": "高寒暄紧绷感——学会“去好奇而非炫耀”，口袋装2个问句+1句退场",
      "D": "哈佛大学Huang团队的对话实验证实：真诚提出“温暖追问”的人，好感度远远高于绞尽脑汁讲段子表现自己的人。",
      "S": "开场：“你跟主人是怎么认识的呀？” / “这周到目前为止最让你开心的一件小事是啥？” · 退场：“认识你超开心——我去加杯水顺便跟另外几位老友打声招呼，今晚玩得愉快呀！”",
      "L": [
        "用1句“此时此地共享语境”破冰（夸点心/音乐/场地或问怎么认识的），再顺势追问一句（“真不错，怎么接触到这行的？”）",
        "提前兜里备好1句轻松的“最近看了一部挺有意思的剧/尝了家店”，彻底不再词穷",
        "提前给自己设好60–90分钟安心离场闹钟，电量一掉就坦然微笑用退场句告别"
      ]
    },
    "ja": {
      "T": "雑談ストレス高め——「面白く語る」のをやめ質問2つ＋離脱1つを携える",
      "D": "ハーバード大学のHuangらの会話研究でも、気の利いた話を披露する人より「温かい深掘り質問」をする人の方が圧倒的に好かれると証明されています。",
      "S": "質問：「主催の方とはどこで繋がったんですか？」 / 「今週ここまでで一番嬉しかったことは何ですか？」 · 離脱：「お話しできて嬉しかったです！ちょっと飲み物を取ってあちらの方にも挨拶してきますね！」",
      "L": [
        "「その場の共通話題」（料理・音楽・会場や主催者との縁）1つ＋深掘り質問1つ（「素敵ですね、何がきっかけで？」）を使う",
        "「最近どう？」に返す1行の近況メモ（最近ハマった食べ物や本）を1つポケットに用意する",
        "滞在は60〜90分目安と決め、電池が切れたら罪悪感なく離脱フレーズで微笑んで動く"
      ]
    },
    "de": {
      "T": "Hohe Small-Talk-Anspannung — Sei interessiert (nicht interessant) + 2 Fragen & 1 Exit",
      "D": "Gesprächsforschung (Huang et al., Harvard) beweist: Wer warm nachfragt, wirkt deutlich sympathischer als jemand, der mit schlauen Stories beeindrucken will.",
      "S": "Einstiege: „Woher kennst du die Gastgeber?“ / „Was war bisher das Schönste an deiner Woche?“ · Exit: „So schön, dich kennenzulernen — ich hol mir fix ein frisches Getränk und sag noch ein paar Leuten Hallo, schönen Abend dir!“",
      "L": [
        "1 Frage zum gemeinsamen Raum stellen (Essen, Musik, Ort, Gastgeber) + 1 Nachfrage („Wie kamst du dazu?“)",
        "Deine 1-Zeilen-„Was gibt’s Neues?“-Antwort vorab bereitlegen, damit du nie stammelst",
        "Ein ruhiges 60–90-Min.-Party-Limit setzen und bei sinkendem Akku schuldlos den Exit-Satz nutzen"
      ]
    },
    "fr": {
      "T": "Forte tension sociale — Soyez curieux (pas brillant) : 2 amorces + 1 sortie",
      "D": "Les travaux d’Alison Wood Brooks / Huang (Harvard) prouvent que poser des questions de relance chaleureuses rend bien plus aimable que chercher à impressionner.",
      "S": "Amorces : « Comment connais-tu les hôtes ? » / « Quel a été le meilleur moment de ta semaine ? » · Sortie : « Ravi d’avoir discuté avec toi — je vais me chercher un verre et saluer deux visages, belle soirée ! »",
      "L": [
        "Lancer 1 question liée au contexte partagé (buffet, musique, hôte) + 1 relance (« Génial, comment as-tu découvert ça ? »)",
        "Préparer en poche 1 mini-réponse simple pour « Quoi de neuf ? » sans vous figer",
        "Fixer un plafond calme de 60–90 min et utiliser votre phrase de sortie dès que l’énergie baisse"
      ]
    },
    "es": {
      "T": "Mucha tensión en charlas — Sé curioso (no brillante) y lleva 2 preguntas + 1 salida amable",
      "D": "Estudios de Harvard (Huang et al.) prueban que quienes hacen preguntas de seguimiento cálidas resultan mucho más simpáticos que quienes buscan impresionar con anécdotas.",
      "S": "Aperturas: «¿De qué conoces al anfitrión?» / «¿Qué fue lo mejor de tu semana hasta ahora?» · Salida: «¡Qué gusto conocerte! Voy a servirme algo fresco y saludar a un par de personas, ¡disfruta la tarde!»",
      "L": [
        "Haz una pregunta sobre el contexto compartido (comida, música, lugar o cómo conocen al anfitrión) + un seguimiento («¡Qué bien! ¿Y cómo empezaste con eso?»).",
        "Lleva preparada tu frase de 1 línea para «¿qué hay de nuevo?» para nunca quedar en blanco.",
        "Ponte un límite sereno de 60–90 min en el evento y usa tu salida amable sin culpa si baja tu batería."
      ]
    },
    "pt": {
      "T": "Tensão alta no papo leve — Seja interessado (não brilhante) e leve 2 aberturas + 1 saída",
      "D": "Pesquisa de Harvard (Huang et al.) comprovou que pessoas que fazem boas perguntas de acompanhamento agradam muito mais do que quem tenta impressionar com grandes histórias.",
      "S": "Aberturas: «Como você conhece quem organizou?» / «Qual foi o ponto alto da sua semana até aqui?» · Saída: «Muito bom te conhecer! Vou pegar uma bebida e cumprimentar mais algumas pessoas — aproveita o evento!»",
      "L": [
        "Faça 1 pergunta sobre o contexto em comum (comida, música, lugar ou anfitrião) + 1 continuação curiosa («Que legal! Como começou com isso?»).",
        "Leve pronta sua resposta curta de 1 linha para «e as novidades?» para nunca travar.",
        "Defina um limite tranquilo de 60–90 min no evento e use sua saída gentil sem culpa quando a bateria cair."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Comfortable — Add One Warm Follow-Up & A Clean Exit Line",
      "D": "You connect well once rolling; having a ready exit phrase removes 90% of mixer fatigue.",
      "S": "\"Warm curiosity opens chats; kind honesty closes them.\"",
      "L": [
        "Look for fellow solo guests near the snack table—they are happiest to chat!",
        "Use people’s names once naturally while talking.",
        "Skip post-party self-critique on the ride home."
      ]
    },
    "ko": {
      "T": "무난한 대화 감각 — 꼬리 질문 1개와 깔끔한 자리 이동 멘트만 더하면 완벽합니다",
      "D": "말문이 트이면 대화를 잘 이어갑니다. 편하게 이동하는 마무리 한 줄만 익혀 두면 피로가 확 줄어듭니다.",
      "S": "\"따뜻한 호기심으로 열고, 다정한 인사로 가볍게 닫는다.\"",
      "L": [
        "음료·다과 테이블 근처에 혼자 서 있는 분께 먼저 가볍게 말을 걸어 보세요.",
        "대화 중 상대 이름을 자연스럽게 한 번 불러 주면 금세 친근해집니다.",
        "귀갓길에는 잘한 순간 1가지만 떠올리고 말실수 복기는 멈추세요."
      ]
    },
    "zh": {
      "T": "聊开后很自然——加一句温和追问和利落收尾句就完美",
      "D": "只要度过前两分钟你就能自然聊起来；手里备稳一句体面告别话，就能省下90%应酬疲惫感。",
      "S": "“温暖的好奇心负责开启对话，坦诚善意地画上句号。”",
      "L": [
        "在甜品台或角落找同样独自站着的嘉宾开口——他们其实最盼着有人友善聊几句！",
        "交谈中顺口自然叫一两次对方的名字瞬间拉近距离",
        "回家的路上禁止展开“自我言语审判复盘”"
      ]
    },
    "ja": {
      "T": "話せば自然体——温かい深掘り1つと爽やかな切り上げ文を足すだけ",
      "D": "軌道に乗れば会話上手なタイプです。いつでも席を離れられる合言葉があるだけでパーティー疲労が9割減ります。",
      "S": "「温かな好奇心で会話を開き、優しい正直さで心地よく閉じる。」",
      "L": [
        "テーブル付近に1人でいる相手に声をかけてみる（相手も話しかけられて安心しやすい）",
        "会話中に自然なタイミングで相手の名前を1度だけ呼んでみる",
        "帰り道の「あの発言どうだったかな」自己採点をスッパリやめる"
      ]
    },
    "de": {
      "T": "Meist entspannt — 1 warmes Nachfragen & 1 sauberen Ausstieg ergänzen",
      "D": "Läuft das Gespräch erst einmal, klappt es gut. Ein fertiger Exit-Satz nimmt 90 % des Event-Stresses.",
      "S": "„Warme Neugier öffnet Gespräche; freundliche Ehrlichkeit schließt sie sauber.“",
      "L": [
        "Nach anderen Solo-Gästen am Snack-Tisch Ausschau halten — sie freuen sich über ein Hallo",
        "Im Gespräch einmal ganz natürlich den Namen des Gegenübers verwenden",
        "Die Heimweg-Selbstkritik bewusst überspringen"
      ]
    },
    "fr": {
      "T": "Globalement à l’aise — Ajoutez 1 relance curieuse & 1 sortie propre",
      "D": "Une fois lancé, le courant passe bien ; avoir une phrase de sortie prête élimine 90 % de fatigue.",
      "S": "« La curiosité chaleureuse ouvre la discussion ; la sincérité aimable la conclut. »",
      "L": [
        "Repérer d’autres personnes seules près du buffet : elles sont souvent ravies d’échanger",
        "Employer le prénom de votre interlocuteur une fois naturellement",
        "Couper court à l’auto-critique sur le trajet du retour"
      ]
    },
    "es": {
      "T": "Bastante cómodo — Suma una pregunta curiosa y una salida limpia",
      "D": "Conectas bien en cuanto arranca la charla; tener lista la despedida quita el 90 % del cansancio.",
      "S": "«La curiosidad cálida abre charlas; la honestidad amable las cierra bien.»",
      "L": [
        "Acércate a otros invitados que estén solos cerca de la mesa de bebidas — agradecen charlar.",
        "Usa el nombre de la persona una vez con naturalidad.",
        "Corta la autocrítica de regreso a casa."
      ]
    },
    "pt": {
      "T": "Quase à vontade — Adicione uma boa pergunta de retorno e uma saída limpa",
      "D": "Você conversa bem depois que embala; ter uma frase de saída pronta elimina 90 % da fadiga social.",
      "S": "«Curiosidade gentil abre conversas; honestidade simpática encerra bem.»",
      "L": [
        "Procure outros convidados sozinhos perto da mesa de lanches — são os mais abertos a conversar.",
        "Use o nome da pessoa uma vez naturalmente durante o papo.",
        "Pule a autocrítica pós-festa no caminho de volta."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Natural Warm Connector — Easy, Curious & Grounded",
      "D": "Your relaxed curiosity puts everyone around you at ease immediately.",
      "S": "\"Real connection starts with noticing and listening warmly.\"",
      "L": [
        "Introduce two quiet guests to each other when you spot a shared interest.",
        "Protect recharge time after big social weeks.",
        "Enjoy genuine everyday curiosity."
      ]
    },
    "ko": {
      "T": "자연스러운 대화 메이커 — 편안하고 따뜻한 호기심으로 분위기를 이끕니다",
      "D": "힘을 뺀 따뜻한 호기심 덕분에 주변 사람들이 금세 편안해집니다.",
      "S": "\"진짜 대화는 잘 말하기보다 따뜻하게 귀 기울이는 데서 시작된다.\"",
      "L": [
        "공통 관심사가 보이는 두 사람을 자연스럽게 이어 주어 보세요.",
        "모임이 많은 주간엔 혼자 충전하는 시간도 꼭 챙기세요.",
        "일상의 가벼운 호기심을 즐겁게 이어 가세요."
      ]
    },
    "zh": {
      "T": "天然暖场连接者——轻松、真诚且不费力的好感磁场",
      "D": "你放松不端着的好奇心能让身边每个人几秒内卸下戒备、感到安心自在。",
      "S": "“真正美好的连接，永远始于用心地看见和温暖地倾听。”",
      "L": [
        "发现两位安静落单的朋友有共同兴趣时，顺手牵线介绍彼此认识",
        "密集社交周结束记得给自己好好留出独处充电窗口",
        "继续享受生活里每次不设限的真诚小交流"
      ]
    },
    "ja": {
      "T": "自然な聞き上手コネクター——気負いのない心地よい存在感",
      "D": "あなたの肩の力が抜けた好奇心は、周りの人の緊張をすぐ和らげる素敵な力です。",
      "S": "「本当の繋がりは、相手を温かく見つめて聴くことから始まる。」",
      "L": [
        "共通の趣味がありそうな控えめな2人をさりげなく紹介して繋ぐ",
        "大きな交流のあとの週末はしっかり1人の充電時間を守る",
        "日常のちょっとした会話の面白さをこれからも楽しむ"
      ]
    },
    "de": {
      "T": "Natürlicher Warm-Connector — entspannt, neugierig & präsent",
      "D": "Deine lockere, aufrichtige Neugier sorgt dafür, dass sich fast jeder neben dir sofort wohlfühlt.",
      "S": "„Echte Verbindung beginnt damit, aufmerksam wahrzunehmen und warm zuzuhören.“",
      "L": [
        "Zwei ruhigere Gäste mit gemeinsamen Interessen locker miteinander bekannt machen",
        "Nach intensiven Event-Wochen gezielt Solo-Erholungszeit schützen",
        "Alltägliche kleine Gespräche weiter genießen"
      ]
    },
    "fr": {
      "T": "Connecteur chaleureux naturel — aisance & écoute authentique",
      "D": "Votre curiosité détendue met immédiatement votre entourage en confiance sans effort.",
      "S": "« Le vrai lien commence par une attention bienveillante et une écoute sincère. »",
      "L": [
        "Mettre discrètement en relation deux invités discrets partageant un intérêt",
        "Protéger vos plages de recharge calme après les grosses semaines sociales",
        "Continuer à savourer la curiosité authentique au quotidien"
      ]
    },
    "es": {
      "T": "Conector cálido natural — Sencillo, curioso y en calma",
      "D": "Tu curiosidad relajada hace sentir cómodos al instante a quienes te rodean.",
      "S": "«La conexión real empieza con notar y escuchar con calidez.»",
      "L": [
        "Presenta entre sí a dos personas tranquilas cuando notes gustos en común.",
        "Protege tiempo de recarga tras semanas muy sociales.",
        "Disfruta tu curiosidad genuina del día a día."
      ]
    },
    "pt": {
      "T": "Conector acolhedor natural — Leve, curioso e tranquilo",
      "D": "Sua curiosidade descontraída deixa qualquer pessoa à vontade em instantes.",
      "S": "«Conexão verdadeira começa em perceber e ouvir com simpatia.»",
      "L": [
        "Apresente dois convidados mais quietos entre si quando perceber algo em comum.",
        "Proteja tempo de recarga após semanas cheias de eventos.",
        "Aproveite sua curiosidade genuína no dia a dia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_small_talk_icebreaker_v1";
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
      window.gtag('event', "small_talk_icebreaker_complete", {
        tool_slug: "awkward-small-talk-icebreaker-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/awkward-small-talk-icebreaker-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "awkward-small-talk-icebreaker-kit",
        filename: "dopabrain-awkward-small-talk-icebreaker-kit-card.png",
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
