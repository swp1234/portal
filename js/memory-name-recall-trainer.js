/* Everyday Name & Conversation Recall Warmup Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Everyday Name & Conversation Recall Warmup Lab | DopaBrain",
    "metaDesc": "Forgetting someone’s name three seconds after shaking hands? It is usually an attention leak, not bad memory. Audit 5 encoding slips locally and apply the 3-step LIRA name-lock method.",
    "kicker": "BRAIN TRAINING • EVERYDAY NAME & CONVERSATION RECALL",
    "heroTitle": "Everyday Name & Conversation Recall Warmup Lab",
    "heroLead": "Forgetting someone’s name three seconds after shaking hands? It is usually an attention leak, not bad memory. Audit 5 encoding slips locally and apply the 3-step LIRA name-lock method.",
    "chip1": "5 Encoding Leaks",
    "chip2": "LIRA Name Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHY NAMES SLIP AWAY (1 = SHARP, 5 = INSTANT BLANK)",
    "step1Title": "What usually happens in the 3 seconds someone introduces themselves?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Practice 1 vivid association for a name you want to remember this week (100% local):",
    "ctaBtn": "Build My Everyday Name-Recall Protocol",
    "resultBadge": "STEP 2 • YOUR 3-STEP LIRA NAME-ENCODING PROTOCOL",
    "noteTitle": "My Practice Memory Hook",
    "meterLabel": "Active Encoding Focus",
    "scriptTitle": "Graceful \"Name Refresh\" Recovery Line",
    "stepsTitle": "3 Memory-Science Habits That Lock Names Into Long-Term Recall",
    "stickyTitle": "Want to keep warming up visual & pattern working memory?",
    "stickySub": "Try the free Visual Pattern & IQ Warmup",
    "stickyBtn": "Brain Warmup →",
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
    "title": "방금 들은 사람 이름·대화 핵심 기억력 훈련 랩 | DopaBrain",
    "metaDesc": "악수하고 3초 만에 방금 들은 이름이 하얗게 지워지나요? 기억력 저하가 아니라 입력 순간의 주의 분산 때문입니다. 5가지 입력 누수를 점검하고 3단계 이름 각인 공식을 익히세요.",
    "kicker": "두뇌 기억력 · 방금 들은 이름·대화 기억력 훈련 랩",
    "heroTitle": "방금 들은 사람 이름·대화 핵심 기억력 훈련 랩",
    "heroLead": "악수하고 3초 만에 방금 들은 이름이 하얗게 지워지나요? 기억력 저하가 아니라 입력 순간의 주의 분산 때문입니다. 5가지 입력 누수를 점검하고 3단계 이름 각인 공식을 익히세요.",
    "chip1": "5가지 입력 누수",
    "chip2": "3단계 이름 각인",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 사람 이름과 대화 내용이 빠지는 순간 점검 (1 = 또렷, 5 = 3초 망각)",
    "step1Title": "상대가 이름을 말할 때 그 3초 사이에 내 머릿속에서 일어나는 일은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 꼭 기억하고 싶은 이름 1개와 연상 이미지 연습 (100% 로컬):",
    "ctaBtn": "내 이름·대화 기억력 강화 프로토콜 보기",
    "resultBadge": "2단계 • 3단계 이름·대화 기억 각인 프로토콜",
    "noteTitle": "나의 연상 기억 훅 연습",
    "meterLabel": "기억 입력 집중도",
    "scriptTitle": "이름이 가물가물할 때 품격 있게 다시 묻는 1줄",
    "stepsTitle": "이름을 장기 기억에 단단히 꽂는 3단계",
    "stickyTitle": "기억력 예열에 이어 시각 패턴·논리 두뇌 워밍업도 해 볼까요?",
    "stickySub": "무료 시각 패턴·IQ 퀴즈로 두뇌 활성",
    "stickyBtn": "두뇌 워밍업 →",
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
    "title": "刚听到的人名与谈话要点记忆预热实验室 | DopaBrain",
    "heroTitle": "刚听到的人名与谈话要点记忆预热实验室",
    "heroLead": "自我介绍后3秒就把新朋友名字忘光？往往不是记忆力下降，而是“正在构思自己怎么回应”抢走了注意力。本地自查5大走神漏斗并练熟LIRA三步记名术。",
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
    "metaDesc": "握手后3秒就把对方名字忘得一干二净？这通常不是记性差，而是听的一瞬间走神。本地排查5大编码漏水点，掌握3步LIRA姓名锁定法。",
    "kicker": "脑力训练 • 日常人名与对话细节记忆练习",
    "chip1": "5大编码漏点",
    "chip2": "LIRA 记名法",
    "step1Badge": "第 1 步 • 排查人名秒忘原因（1 = 清晰记牢，5 = 3秒一片空白）",
    "step1Title": "别人报出名字的那短短3秒，你的脑海通常正在干嘛？",
    "step1Sub": "回答和联想练习句100%留在本地浏览器，不会外泄任何私人社交名单。",
    "inputLabel": "选填：为你这周想记住的1个名字练一组生动的画面联想（100%本地）：",
    "ctaBtn": "生成我的日常记名方案",
    "resultBadge": "第 2 步 • 你的3步LIRA名字锁定协议",
    "noteTitle": "我的专属记忆挂钩练习",
    "meterLabel": "当下编码专注度",
    "scriptTitle": "实在没记住时体面自然地“再确认姓名”话术",
    "stepsTitle": "让新认识的人名稳稳写进长期记忆的3个科学习惯",
    "stickyTitle": "想接着练一练视觉图形与工作记忆脑力激活吗？",
    "stickySub": "体验免费视觉图形与逻辑脑力预热测试",
    "stickyBtn": "脑力预热 →"
  },
  "ja": {
    "title": "初対面の名前＆会話要点・記憶定着ウォームアップラボ | DopaBrain",
    "heroTitle": "初対面の名前＆会話要点・記憶定着ウォームアップ",
    "heroLead": "自己紹介から3秒で名前を忘れるのは才能不足ではなく「次に自分が何を言うか」に意識を取られているせい。5つの記憶漏れをローカルで点検しLIRA 3ステップを身につけます。",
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
    "metaDesc": "握手して3秒後には相手の名前の記憶が真っ白に？記憶力の衰えではなく「聞く瞬間の注意漏れ」が原因です。5つの入力漏れを点検し3段階LIRA法を習得しましょう。",
    "kicker": "脳トレ記憶術 • 初対面の人名＆会話要点リコール",
    "chip1": "5つの入力漏れ",
    "chip2": "LIRA名前定着法",
    "step1Badge": "STEP 1 • 名前が抜け落ちる瞬間を評価（1 = 鮮明、5 = 3秒で忘却）",
    "step1Title": "相手が名前を名乗るその3秒間、頭の中では何が起きていますか？",
    "step1Sub": "回答や連想メモはブラウザ内にのみ保存され、外部に送信されることはありません。",
    "inputLabel": "任意：今週しっかり覚えたいお名前1つとイメージ連想練習（100% ローカル）：",
    "ctaBtn": "日常の名前記憶プロトコルを作る",
    "resultBadge": "STEP 2 • 3ステップLIRA名前ロック手順",
    "noteTitle": "私の連想フック練習メモ",
    "meterLabel": "記憶エンコード集中度",
    "scriptTitle": "ど忘れした時に品よく聞き直せる一言",
    "stepsTitle": "人の名前を長期記憶へしっかり定着させる3つの科学習慣",
    "stickyTitle": "視覚パターンとワーキングメモリの脳トレも続けてみませんか？",
    "stickySub": "無料の視覚パターン・IQウォームアップへ",
    "stickyBtn": "脳ウォームアップ →"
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
    "title": "Entrenador de Memoria para Nombres y Charlas | DopaBrain",
    "heroTitle": "Laboratorio de Memoria para Recordar Nombres y Conversaciones",
    "heroLead": "¿Se te borra el nombre tres segundos después de dar la mano? Casi siempre es atención dividida, no mala memoria. Audita 5 fugas en local y fija nombres con LIRA.",
    "metaDesc": "¿Olvidas el nombre a los 3 segundos de saludar? Suele ser fuga de atención, no mala memoria. Audita 5 fallos en local y aplica el método LIRA de 3 pasos.",
    "kicker": "ENTRENAMIENTO MENTAL • MEMORIA DE NOMBRES Y CONVERSACIONES",
    "chip1": "5 Fugas al Oír",
    "chip2": "Método LIRA",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • REVISA POR QUÉ SE ESCAPAN LOS NOMBRES (1 = NÍTIDO, 5 = BLANCO)",
    "step1Title": "¿Qué pasa en los 3 segundos en que alguien se presenta?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Practica 1 asociación vívida para un nombre que quieres recordar esta semana (100 % local):",
    "ctaBtn": "Crear mi Protocolo Diario de Memoria de Nombres",
    "resultBadge": "PASO 2 • TU PROTOCOLO LIRA DE 3 PASOS PARA FIJAR NOMBRES",
    "noteTitle": "Mi Gancho Visual de Práctica",
    "meterLabel": "Enfoque Activo al Codificar",
    "scriptTitle": "Frase Elegante Para Volver a Preguntar el Nombre",
    "stepsTitle": "3 Hábitos Científicos Que Graban Nombres a Largo Plazo",
    "stickyTitle": "¿Quieres seguir ejercitando memoria visual y patrones?",
    "stickySub": "Prueba gratis el Calentamiento Visual e IQ",
    "stickyBtn": "Entreno Mental →"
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
    "title": "Treinador de Memória para Nomes e Conversas | DopaBrain",
    "heroTitle": "Laboratório Prático de Memória para Nomes e Conversas",
    "heroLead": "Esquece o nome três segundos depois da apresentação? Quase sempre é atenção dividida na hora, não memória fraca. Audite 5 deslizes localmente e use o método LIRA.",
    "metaDesc": "Esquece o nome da pessoa 3 segundos após apertar a mão? Em geral é falha de atenção, não memória ruim. Audite 5 desvios localmente e aplique o método LIRA.",
    "kicker": "TREINO CEREBRAL • LEMBRANÇA DE NOMES E CONVERSAS",
    "chip1": "5 Fugas de Atenção",
    "chip2": "Trava LIRA",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA POR QUE NOMES FOGEM (1 = NÍTIDO, 5 = BRANCO TOTAL)",
    "step1Title": "O que costuma acontecer nos 3 segundos em que alguém se apresenta?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Treine 1 associação visual para um nome que quer lembrar na semana (100 % local):",
    "ctaBtn": "Montar Protocolo de Memória de Nomes",
    "resultBadge": "PASSO 2 • SEU MÉTODO LIRA DE 3 PASSOS",
    "noteTitle": "Meu Gancho Prático de Memória",
    "meterLabel": "Foco Ativo na Codificação",
    "scriptTitle": "Frase Elegante para Perguntar o Nome de Novo",
    "stepsTitle": "3 Hábitos Científicos Para Fixar Nomes na Memória",
    "stickyTitle": "Quer continuar aquecendo memória visual e lógica?",
    "stickySub": "Experimente grátis o Aquecimento Visual e QI",
    "stickyBtn": "Treino Cerebral →"
  },
  "de": {
    "title": "Namen- & Gesprächsgedächtnis-Warm-up-Labor | DopaBrain",
    "heroTitle": "Alltags-Namen- & Gesprächsgedächtnis-Trainer",
    "heroLead": "Namen nach 3 Sekunden wieder weg? Schuld ist meist abgelenkte Aufmerksamkeit statt schlechtes Gedächtnis. Prüfe 5 Kodierungs-Lecks lokal und trainiere die LIRA-Methode.",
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
    "metaDesc": "Drei Sekunden nach dem Händedruck den Namen schon wieder vergessen? Meist ist es kein schlechtes Gedächtnis, sondern ein Aufmerksamkeitsleck. Prüfe 5 Fehler lokal.",
    "kicker": "GEHIRNTRAINING • NAMEN & GESPRÄCHSDETAILS MERKEN",
    "chip1": "5 Kodier-Lecks",
    "chip2": "LIRA-Namensanker",
    "step1Badge": "SCHRITT 1 • WARUM NAMEN ENTSCHLÜPFEN (1 = SCHARF, 5 = SOFORT WEG)",
    "step1Title": "Was passiert genau in den 3 Sekunden, in denen sich jemand vorstellt?",
    "step1Sub": "Alle Übungen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine bildhafte Eselsbrücke für einen Namen diese Woche üben (100 % lokal):",
    "ctaBtn": "Mein Namensgedächtnis-Protokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN 3-SCHRITT-LIRA-MERKPROTOKOLL",
    "noteTitle": "Meine geübte Eselsbrücke",
    "meterLabel": "Aktive Kodierungs-Schärfe",
    "scriptTitle": "Sympathischer Satz zum erneuten Nachfragen des Namens",
    "stepsTitle": "3 gedächtnispsychologische Tricks für sicheres Namensbehalten",
    "stickyTitle": "Lust auf ein kurzes Training für visuelles Arbeitsgedächtnis & Logik?",
    "stickySub": "Kostenloses Visuelles Muster- & IQ-Warm-up testen",
    "stickyBtn": "Brain Warm-up →"
  },
  "fr": {
    "title": "Atelier Mémoire des Prénoms & Détails de Conversation | DopaBrain",
    "heroTitle": "Atelier Mémoire des Prénoms & Conversations",
    "heroLead": "Le prénom s’efface en 3 secondes ? Ce n’est pas votre mémoire qui flanche, mais votre écoute occupée à préparer la suite. Auditez 5 fuites en local et appliquez la règle LIRA.",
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
    "metaDesc": "Oublier un prénom 3 secondes après la poignée de main ? C’est presque toujours une fuite d’attention, pas une mauvaise mémoire. Auditez 5 failles en local (méthode LIRA).",
    "kicker": "ENTRAÎNEMENT CÉRÉBRAL • MÉMOIRE DES PRÉNOMS",
    "chip1": "5 fuites d’encodage",
    "chip2": "Ancrage LIRA",
    "step1Badge": "ÉTAPE 1 • COMPRENDRE L’OUBLI IMMÉDIAT (1 = NET, 5 = TROU NOIR)",
    "step1Title": "Que fait votre esprit pendant les 3 secondes où l’on se présente à vous ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Entraîner 1 association visuelle marquante pour un prénom (100 % local) :",
    "ctaBtn": "Créer mon protocole de mémoire",
    "resultBadge": "ÉTAPE 2 • VOTRE MÉTHODE LIRA EN 3 ÉTAPES",
    "noteTitle": "Mon association mémo d’exercice",
    "meterLabel": "Qualité d’encodage actif",
    "scriptTitle": "Phrase élégante pour redemander un prénom oublié",
    "stepsTitle": "3 réflexes scientifiques pour graver les prénoms durablement",
    "stickyTitle": "Continuer à échauffer votre mémoire visuelle et logique ?",
    "stickySub": "Essayer le Test gratuit Visuel & QI",
    "stickyBtn": "Éveil Cérébral →"
  },
  "ru": {
    "title": "Тренажёр памяти на имена и детали разговоров | DopaBrain",
    "heroTitle": "Тренажёр памяти на имена и детали разговоров",
    "heroLead": "Перестаньте забывать имена через 3 секунды с помощью 3-шаговой фиксации.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "नाम और बातचीत याददाश्त वार्मअप लैब | DopaBrain",
    "heroTitle": "नाम और बातचीत याददाश्त वार्मअप लैब",
    "heroLead": "मिलने के 3 सेकंड बाद नाम भूलना रोकें—3-चरण ध्यान तकनीक अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Latihan Ingat Nama & Percakapan Sehari-hari | DopaBrain",
    "heroTitle": "Lab Latihan Ingat Nama & Percakapan Sehari-hari",
    "heroLead": "Atasi lupa nama 3 detik setelah kenalan dengan teknik fokus dan pengulangan 3 langkah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Günlük İsim ve Sohbet Hatırlama Laboratuvarı | DopaBrain",
    "heroTitle": "Günlük İsim ve Sohbet Hatırlama Laboratuvarı",
    "heroLead": "Tanıştıktan 3 saniye sonra isim unutmayı 3 adımlı odak yöntemiyle azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "rehearsing_own_intro",
    "en": "Self-Focus Hijack — Thinking about what I will say next while they say their name",
    "ko": "내 소개 걱정 — 상대가 이름 말할 때 내 다음 말을 머릿속으로 연습 중임",
    "zh": "注意力自我劫持——对方开口报名字时，我正忙着在脑子里默背我待会儿怎么自我介绍",
    "ja": "自己紹介リハーサル——相手が名乗っている最中に自分の返答を頭の中で準備している",
    "de": "Eigen-Fokus-Falle: während der andere seinen Namen sagt, im Kopf die eigene Antwort proben",
    "fr": "Détournement interne : préparer ma propre présentation pendant qu’on me dit son prénom",
    "es": "Secuestro por autofoco — Pensar qué voy a responder mientras el otro dice su nombre",
    "pt": "Autofoco na hora errada — Pensar no que vai responder enquanto a pessoa diz o nome"
  },
  {
    "id": "zero_verbal_echo",
    "en": "Silent Nod Only — Saying \"Nice to meet you\" without repeating their name once",
    "ko": "무반복 인사 — 상대 이름을 입 밖으로 한 번도 안 따라 하고 고개만 끄덕임",
    "zh": "零开口复述——只含糊微笑点点头说“幸会”，没立刻把对方名字自然念一遍",
    "ja": "無反復あいさつ——「はじめまして」と頷くだけで相手の名前を声に出して繰り返さない",
    "de": "Nur stumm Nicken: „Schön, Sie kennenzulernen“ sagen, ohne den Namen einmal auszusprechen",
    "fr": "Hochement muet : dire « enchanté » sans jamais répéter le prénom à voix haute",
    "es": "Solo asentir en silencio — Decir «Mucho gusto» sin repetir su nombre una vez",
    "pt": "Só acenar em silêncio — Dizer «Prazer» sem repetir o nome da pessoa uma única vez"
  },
  {
    "id": "no_visual_anchor",
    "en": "Abstract Sound Only — Hearing syllables without linking a detail, role, or image",
    "ko": "단순 소리 통과 — 얼굴 특징·직업·이미지와 연결 없이 소리만 흘려보냄",
    "zh": "只进耳朵不过画面——听到几个音节却没有把名字和长相特点、职业或意象挂钩",
    "ja": "音だけで素通り——顔の特徴・職業・イメージと結びつけず音節だけ聞き流す",
    "de": "Reiner Klang ohne Bild: Silben hören ohne Verknüpfung zu Beruf, Detail oder Bild",
    "fr": "Son abstrait seul : entendre les syllabes sans les relier à un trait ou contexte",
    "es": "Sonido sin imagen — Oír sílabas sueltas sin unirlas a un detalle, rol o rasgo",
    "pt": "Som solto sem gancho — Ouvir sílabas sem associar a um detalhe, profissão ou imagem"
  },
  {
    "id": "group_batch_overload",
    "en": "5-Person Rapid Intro — Meeting a whole table at once without picking 2 anchors",
    "ko": "단체 인사 과부하 — 5명을 한 번에 소개받고 전부 뭉뚱그려 잊어버림",
    "zh": "多人轰炸过载——一桌五六个人连环介绍时贪多想全记住，结果一个没留住",
    "ja": "グループ一斉紹介の過負荷——5人まとめて紹介されて全員覚えようとし結局ゼロになる",
    "de": "5er-Gruppen-Overload: einen ganzen Tisch auf einmal kennenlernen ohne 2 Anker zu setzen",
    "fr": "Surcharge en groupe : se faire présenter 5 personnes d’un coup sans choisir 2 ancres",
    "es": "Ráfaga de 5 personas — Conocer toda una mesa a la vez sin fijar 2 anclas primero",
    "pt": "Enxurrada de 5 pessoas — Conhecer uma mesa inteira de uma vez sem escolher 2 âncoras"
  },
  {
    "id": "no_goodbye_recall",
    "en": "Skipped Goodbye Echo — Leaving the chat without using their name one final time",
    "ko": "작별 인출 생략 — 헤어질 때 이름을 한 번 더 부르지 않고 끝냄",
    "zh": "跳过告别二次提取——聊完分别时没再顺带叫一声对方名字加深记忆巩固",
    "ja": "お別れ時の再呼び出し省略——最後に名前をもう一度呼ばずに別れてしまう",
    "de": "Kein Abschieds-Abruf: das Gespräch beenden, ohne den Namen zum Abschied nochmals zu nutzen",
    "fr": "Oubli du rappel final : quitter l’échange sans réutiliser le prénom pour dire au revoir",
    "es": "Sin eco al despedirse — Irte de la charla sin usar su nombre una última vez",
    "pt": "Sem eco na despedida — Sair da conversa sem dizer o nome da pessoa uma última vez"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Attention-At-Encoding Leak — Use Repeat + Visual Hook + Goodbye Echo",
      "D": "Memory researchers call this the Baker/baker paradox: our brain easily recalls meaningful context (\"a baker\") far better than arbitrary labels (\"Mr. Baker\"). Repeating the name immediately and tying it to one vivid detail triples recall.",
      "S": "\"I want to make sure I remember your name properly—could you remind me one more time? Thank you, [Name]!\"",
      "L": [
        "Listen 100% during the 2-second intro—pause planning your own reply.",
        "Echo their name naturally right away (\"Great to meet you, Minji!\") and link 1 visual/topic cue.",
        "Use their name once when saying goodbye—spaced retrieval after 10 minutes locks it in."
      ]
    },
    "ko": {
      "T": "입력 순간 주의 누수 — \"즉시 1회 복창 + 특징 연결 + 작별 호명\" 3단 콤보를 쓰세요",
      "D": "기억 심리학의 \"베이커 역설\"에 따르면 뇌는 추상적 이름보다 구체적 맥락·이미지를 훨씬 잘 기억합니다. 듣자마자 자연스레 1번 따라 말하고 인상·관심사와 연결하면 기억률이 3배 오릅니다.",
      "S": "\"성함을 정확히 기억하고 싶어서요, 한 번만 다시 여쭤봐도 될까요? 감사합니다, [이름]님!\"",
      "L": [
        "상대가 이름 말하는 2초 동안은 내 인사말 고민을 완전히 멈추고 귀만 열어 두세요.",
        "즉시 자연스럽게 1번 따라 말하고(\"반갑습니다, 민지님!\") 직업·취미 1가지와 묶으세요.",
        "헤어질 때 이름을 딱 1번 더 부르세요. 10분 뒤 인출이 장기 기억으로 넘깁니다."
      ]
    },
    "zh": {
      "T": "输入瞬时注意漏水——启用“复述 + 画面钩 + 告别再叫”三连击",
      "D": "记忆心理学称之为“贝克尔/面包师悖论”(Baker/baker paradox)：人脑记住抽象姓氏极难，记住有故事画面感的信息却快三倍。当场念出并挂个画面，回忆率飙升。",
      "S": "“为了确保我牢牢记住您的名字——能再提醒我一次吗？谢谢您，[名字]！”",
      "L": [
        "对方报名字的那2秒彻底清空自言自语，100%用眼睛接住对方口型",
        "自然跟句复述（“很高兴认识你，敏智！”），顺手给名字挂1个视觉或职业联想钩",
        "起身道别时再顺口叫一遍对方名字——隔10分钟的提取能瞬间压实长期记忆"
      ]
    },
    "ja": {
      "T": "入力時の注意漏れ——「声出し反復＋連想フック＋別れ際の再呼び出し」を使う",
      "D": "記憶研究ではこれを「ベイカー（パン屋／ベイカー氏）のパラドックス」と呼びます。無味乾燥な音のラベルより意味やイメージに結びついた言葉の方が脳は何倍も強く保持します。",
      "S": "「お名前をきちんと覚えておきたいので、もう一度だけ伺ってもよろしいでしょうか？ありがとうございます、[お名前]さん！」",
      "L": [
        "相手が名乗る2秒間だけは自分のセリフを考えず100%聴くことに集中する",
        "すぐ自然に名前を声に出し（「〇〇さん、はじめまして！」）1つ視覚や話題のフックを紐づける",
        "別れ際にもう一度名前を呼んで挨拶する（約10分後の想起が長期記憶を固定する）"
      ]
    },
    "de": {
      "T": "Aufmerksamkeits-Leck beim Einstieg — Wiederholen + Bildanker + Abschieds-Echo",
      "D": "Gedächtnisforscher nennen dies das Baker/baker-Paradoxon: Berufe und bildhafte Kontexte („Bäcker“) merkt sich das Gehirn dreimal besser als leere Namenslabels („Herr Becker“).",
      "S": "„Ich möchte mir Ihren Namen richtig merken — verraten Sie ihn mir noch einmal kurz? Danke, [Name]!“",
      "L": [
        "In den 2 Sekunden der Vorstellung das eigene Vorreden im Kopf komplett pausieren",
        "Den Namen sofort natürlich wiederholen („Freut mich, Lukas!“) und 1 Merkmal verknüpfen",
        "Beim Verabschieden den Namen einmal wiederholen — Abruf nach ~10 Min. verankert fest"
      ]
    },
    "fr": {
      "T": "Fuite d’attention à l’encodage — Répétition + Ancrage visuel + Rappel de départ",
      "D": "Les chercheurs appellent cela le paradoxe Baker/boulanger : le cerveau retient 3x mieux un contexte imagé qu’un nom isolé. Le redire de suite avec 1 détail change tout.",
      "S": "« Je tiens vraiment à bien retenir votre prénom — pouvez-vous me le redire une fois ? Merci, [Prénom] ! »",
      "L": [
        "Couper votre dialogue intérieur pendant les 2 secondes où l’autre se présente",
        "Répéter le prénom aussitôt (« Ravi de vous voir, Camille ! ») et l’associer à un trait ou sujet",
        "Réutiliser le prénom en disant au revoir : ce rappel à 10 minutes scelle la mémoire"
      ]
    },
    "es": {
      "T": "Fuga al codificar — Repite al instante + gancho visual + eco al despedirte",
      "D": "La paradoja «Baker/panadero» prueba que recordamos contexto significativo («panadero») muchísimo mejor que etiquetas sueltas («Sr. Baker»). Repetir el nombre al instante con un rasgo triplica el recuerdo.",
      "S": "«Quiero recordar bien tu nombre — ¿me lo repites una vez más? ¡Gracias, [Nombre]!»",
      "L": [
        "Escucha al 100 % durante esos 2 segundos — pausa ensayar tu propia presentación.",
        "Repite el nombre de inmediato con naturalidad («¡Encantado, Sofía!») y asócialo a un tema o imagen.",
        "Úsalo una vez al despedirte — recuperar tras 10 minutos fija el rastro duradero."
      ]
    },
    "pt": {
      "T": "Falha de atenção na escuta — Repita na hora + imagem + eco ao se despedir",
      "D": "Psicólogos chamam de paradoxo «Baker/padeiro»: o cérebro guarda contexto vivo («é padeiro») bem melhor que rótulos secos («Sr. Baker»). Repetir o nome na hora ligado a 1 detalhe triplica a lembrança.",
      "S": "«Quero gravar seu nome direitinho — pode me lembrar só mais uma vez? Obrigado, [Nome]!»",
      "L": [
        "Ouça 100 % nos 2 segundos da apresentação — pause ensaiar sua própria fala.",
        "Repita o nome naturalmente na resposta («Prazer, Lucas!») e ligue a 1 detalhe visual ou assunto.",
        "Use o nome uma vez ao se despedir — resgatar após 10 minutos fixa na memória."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Good Social Recall — Add a 10-Second Post-Event Note Anchor",
      "D": "You catch most names in 1-on-1 chats; jotting 3 words privately after group events cements names effortlessly.",
      "S": "\"Listen cleanly, echo once, jot 1 warm detail afterward.\"",
      "L": [
        "Ask a curious follow-up question right after hearing their name.",
        "In group rooms, focus on locking 2–3 names well rather than straining for all 10.",
        "Review your quick note right before meeting that group again."
      ]
    },
    "ko": {
      "T": "양호한 기억력 — 모임 직후 10초 키워드 메모만 더하면 완벽해집니다",
      "D": "1:1 대화 기억은 좋은 편입니다. 단체 모임 직후 10초만 이름+키워드 1단어를 메모해 두면 다음 만남이 훨씬 편해집니다.",
      "S": "\"잘 듣고, 한 번 부르고, 헤어져 1단어만 남긴다.\"",
      "L": [
        "이름을 들은 직후 상대의 관심사에 대해 가벼운 질문을 1개 던져 연결 고리를 만드세요.",
        "단체 자리에서는 10명 다 외우려 애쓰기보다 2~3명부터 확실히 기억하세요.",
        "다음 모임 1분 전에 지난번 적어 둔 키워드를 훑어보세요."
      ]
    },
    "zh": {
      "T": "社交记忆底座良好——散场加一个10秒私密小笔记挂钩",
      "D": "一对一聊天时你大多记得住；群组社交后顺手用手机备忘录记3个关键词就能零遗漏。",
      "S": "“干净地听，顺口叫一声，事后记3个温暖关键词。”",
      "L": [
        "刚听到名字时顺势接一句真诚的好奇追问锁定语境",
        "多人饭局专心锁稳其中2–3位新朋友，不硬逼自己一口吞10个",
        "下次再见该圈子前翻10秒自己的小笔记唤醒名字"
      ]
    },
    "ja": {
      "T": "良好な対人記憶力——解散後の10秒メモで定着率が盤石に",
      "D": "1対1ではよく覚えられています。大人数の場でも解散後に3単語だけメモを残せば取りこぼしがなくなります。",
      "S": "「澄んで聴き、一度声に出し、あとで温かい詳細を1行だけ控える。」",
      "L": [
        "名前を聞いた直後に相手の話題についてもう1つ興味のある質問をする",
        "大人数の場では10人全員ではなくまず2〜3人を確実に覚えることに絞る",
        "次にそのグループに会う直前に手元のメモをサッと見返す"
      ]
    },
    "de": {
      "T": "Solides Namensgedächtnis — 10-Sek-Notiz nach Gruppenevents ergänzen",
      "D": "Im Einzelgespräch klappt es gut; ein kurzes 3-Wort-Stichwort nach großen Runden sichert alles ab.",
      "S": "„Klar zuhören, einmal aussprechen, hinterher 1 nettes Detail notieren.“",
      "L": [
        "Direkt nach dem Namen eine echte Rückfrage zu ihrem Thema stellen",
        "In Gruppen bewusst erst 2–3 Namen verankern statt krampfhaft alle 10",
        "Vor dem nächsten Wiedersehen kurz auf deine 1-Zeilen-Notiz schauen"
      ]
    },
    "fr": {
      "T": "Bonne mémoire sociale — Ajoutez une note privée de 10 s après le groupe",
      "D": "En tête-à-tête vous retenez bien ; noter 3 mots discrets après une grande soirée cimente durablement.",
      "S": "« Écouter pleinement, redire une fois, noter un détail sympathique ensuite. »",
      "L": [
        "Poser juste après le prénom une question curieuse pour fixer le contexte",
        "En groupe, viser 2 ou 3 prénoms solides plutôt que vouloir retenir toute la salle",
        "Relire votre note express juste avant de revoir ce cercle"
      ]
    },
    "es": {
      "T": "Buen recuerdo social — Añade una nota privada de 10s tras el evento",
      "D": "Captas bien en uno a uno; anotar 3 palabras privadas al salir de grupos consolida nombres sin esfuerzo.",
      "S": "«Escuchar limpio, repetir una vez y anotar 1 detalle después.»",
      "L": [
        "Haz una pregunta curiosa justo después de oír su nombre.",
        "En salas grandes prioriza fijar bien 2–3 nombres en vez de estresarte por 10.",
        "Revisa tu nota breve justo antes de volver a ver a ese grupo."
      ]
    },
    "pt": {
      "T": "Boa memória social — Adicione 10s de anotação privada após encontros",
      "D": "Você pega bem em conversas 1:1; anotar 3 palavras em privado após grupos consolida tudo sem esforço.",
      "S": "«Ouvir presente, repetir uma vez, anotar 1 detalhe depois.»",
      "L": [
        "Faça uma pergunta curiosa logo após ouvir o nome.",
        "Em grupos grandes, foque em gravar 2–3 nomes bem em vez de tentar 10 de uma vez.",
        "Dê uma olhada na nota antes de reencontrar aquele grupo."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Sharp Social Memory — Strong Presence & Recall Habit",
      "D": "Remembering names and small details makes people feel genuinely seen. Keep enjoying this warm social superpower.",
      "S": "\"Presence is the secret behind effortless memory.\"",
      "L": [
        "Keep using warm spaced recall at follow-ups.",
        "Pair name recall with remembering one topic they care about.",
        "Train working memory playfully with pattern & reading habits."
      ]
    },
    "ko": {
      "T": "뛰어난 사회적 기억력 — 높은 경청 집중력과 인출 습관을 갖추고 계십니다",
      "D": "상대의 이름과 작은 이야기를 기억하는 능력은 최고의 신뢰 자산입니다.",
      "S": "\"진심 어린 경청이 가장 강력한 기억력이다.\"",
      "L": [
        "다음 만남에서 상대가 전에 언급한 관심사를 자연스레 꺼내 보세요.",
        "독서와 패턴 워밍업으로 작업기억의 탄력을 계속 유지하세요.",
        "이름을 기억해 주는 따뜻한 습관을 계속 나눠 주세요."
      ]
    },
    "zh": {
      "T": "敏锐温暖的人名记忆力——让每个人感到被真正看见的天赋",
      "D": "记住别人的名字与小近况是一种极罕见的社交温柔，持续发挥这份从容魅力。",
      "S": "“真正的专注在场，就是不费力好记性的全部秘密。”",
      "L": [
        "继续在后续问候里自然带出对方名字",
        "把记名字与记住“对方最近关心的1件事”成对打包记忆",
        "闲暇多做阅读与图案工作记忆小练习维持脑力敏锐度"
      ]
    },
    "ja": {
      "T": "鋭く温かい記憶力——相手が大切にされていると感じられる強み",
      "D": "名前や小さな会話を覚えていることは、相手の存在を肯定する素敵な力です。",
      "S": "「無理のない記憶力の秘密は、ただその瞬間に心からそこに居ること。」",
      "L": [
        "次回の連絡や挨拶でも自然に名前を呼び続ける",
        "名前とセットで「その人が大切にしている話題」を1つ覚える",
        "読書やパターン遊びでワーキングメモリを楽しく保つ"
      ]
    },
    "de": {
      "T": "Scharfes Sozialgedächtnis — starke Präsenz und Merkkraft",
      "D": "Namen und kleine Details zu behalten gibt Menschen sofort das Gefühl, wirklich wahrgenommen zu werden.",
      "S": "„Echte Präsenz im Moment ist das Geheimnis hinter mühelosem Erinnern.“",
      "L": [
        "Warme Namensnutzung bei späteren Kontakten weiter pflegen",
        "Namen stets mit einem Thema verbinden, das der Person wichtig ist",
        "Arbeitsgedächtnis spielerisch durch Lesen & Musterübungen fit halten"
      ]
    },
    "fr": {
      "T": "Mémoire sociale vive — vraie qualité de présence",
      "D": "Retenir prénoms et petits repères fait immédiatement sentir aux autres qu’ils comptent.",
      "S": "« La pleine présence est tout le secret d’une mémoire sans effort. »",
      "L": [
        "Continuer d’employer les prénoms naturellement lors de vos suivis",
        "Associer chaque prénom à un sujet qui tient à cœur à la personne",
        "Entretenir la mémoire de travail avec lecture et jeux de motifs"
      ]
    },
    "es": {
      "T": "Memoria social nítida — Presencia cálida y buen hábito",
      "D": "Recordar nombres y detalles hace sentir vistas a las personas. Disfruta ese superpoder amable.",
      "S": "«La presencia es el secreto de la memoria sin esfuerzo.»",
      "L": [
        "Sigue usando recuerdo espaciado en reencuentros.",
        "Asocia cada nombre a un tema que les entusiasme.",
        "Entrena tu memoria de trabajo con lectura y patrones visuales."
      ]
    },
    "pt": {
      "T": "Memória social afiada — Presença atenta e hábito sólido",
      "D": "Lembrar nomes e pequenos detalhes faz as pessoas se sentirem valorizadas.",
      "S": "«Presença verdadeira é o segredo da memória sem esforço.»",
      "L": [
        "Continue praticando resgate espaçado em reencontros.",
        "Ligue o nome da pessoa a um tema de que ela goste.",
        "Treine memória de trabalho com leitura e jogos de padrão."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_memory_name_recall_v1";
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
      window.gtag('event', "memory_name_recall_complete", {
        tool_slug: "memory-name-recall-trainer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/memory-name-recall-trainer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "memory-name-recall-trainer",
        filename: "dopabrain-memory-name-recall-trainer-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#06b6d4",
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
