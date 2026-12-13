/* Weekly Meal & Errand Decision-Fatigue Simplifier
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Weekly Meal & Errand Decision-Fatigue Simplifier | DopaBrain",
    "metaDesc": "Exhausted at 6 PM trying to answer \"what’s for dinner?\" for the 300th time this year? Audit 5 repetitive daily-choice drains locally and build a 5-default rotation that saves 300+ micro-decisions a month.",
    "kicker": "DAILY LIFE ADMIN • DECISION-FATIGUE SIMPLIFIER",
    "heroTitle": "Weekly Meal & Errand Decision-Fatigue Simplifier",
    "heroLead": "Exhausted at 6 PM trying to answer \"what’s for dinner?\" for the 300th time this year? Audit 5 repetitive daily-choice drains locally and build a 5-default rotation that saves 300+ micro-decisions a month.",
    "chip1": "5 Daily Choice Drains",
    "chip2": "5-Default Rotation",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT REPETITIVE HOUSEHOLD & MEAL CHOICE DRAINS (1 = EASY, 5 = EXHAUSTING)",
    "step1Title": "Which recurring everyday decisions drain your evening willpower most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 3 zero-thought \"emergency 10-minute dinners\" to keep stocked (100% local):",
    "ctaBtn": "Build My Zero-Friction Defaults",
    "resultBadge": "STEP 2 • YOUR LOW-FRICTION WEEKLY DEFAULTS PLAN",
    "noteTitle": "My 3 Zero-Thought 10-Minute Dinners",
    "meterLabel": "Evening Mental Bandwidth Saved",
    "scriptTitle": "Good-Enough Household Standard",
    "stepsTitle": "3 Simple Default Systems That Free Your Evenings",
    "stickyTitle": "Curious how your brain naturally handles routines vs. novelty?",
    "stickySub": "Take the free 60-second Brain Type Quiz next",
    "stickyBtn": "Brain Type →",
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
    "title": "매일 저녁 메뉴·생활 집안일 결정 피로 단순화 플래너 | DopaBrain",
    "metaDesc": "오후 6시마다 \"오늘 저녁 뭐 먹지?\"를 고민하다 지쳐 배달 앱만 켜게 되나요? 5가지 반복 생활 결정 누수를 점검하고 한 달 300개 고민을 없애는 기본값 로테이션을 만드세요.",
    "kicker": "식사·집안일 결정 피로 · 생활 기본값(Default) 설계",
    "heroTitle": "매일 저녁 메뉴·생활 집안일 결정 피로 단순화 플래너",
    "heroLead": "오후 6시마다 \"오늘 저녁 뭐 먹지?\"를 고민하다 지쳐 배달 앱만 켜게 되나요? 5가지 반복 생활 결정 누수를 점검하고 한 달 300개 고민을 없애는 기본값 로테이션을 만드세요.",
    "chip1": "5가지 생활 결정 피로",
    "chip2": "5가지 기본값 로테이션",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 반복되는 식사·생활 결정 피로 점검 (1 = 간편함, 5 = 매우 지침)",
    "step1Title": "퇴근 후 저녁 에너지를 가장 크게 깎아 먹는 반복 생활 고민은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 고민 0초 만에 만들 수 있는 나만의 \"10분 비상 저녁\" 3가지 (100% 로컬):",
    "ctaBtn": "내 생활 기본값(Default) 로테이션 만들기",
    "resultBadge": "2단계 • 결정 피로를 줄이는 주간 기본값 플랜",
    "noteTitle": "고민 0초 10분 비상 저녁 3종",
    "meterLabel": "저녁 정신 에너지 보존 지수",
    "scriptTitle": "완벽한 살림 압박을 내려놓는 기준 문장",
    "stepsTitle": "저녁을 가볍게 만드는 3가지 기본값 시스템",
    "stickyTitle": "내 뇌가 루틴형인지 탐험형인지 인지 성향도 확인해 볼까요?",
    "stickySub": "무료 60초 두뇌 유형 테스트로 나의 사고 스타일 확인",
    "stickyBtn": "두뇌 유형 →",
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
    "title": "晚饭吃什么与家务决策疲劳极简预设器 | DopaBrain",
    "heroTitle": "晚饭吃什么与家务决策疲劳极简预设器",
    "heroLead": "拖着下班空肚子反复纠结“今天吃啥”最后只能乱点外卖？在本地找出5大消耗晚间意志力的日常小选择，建立零脑耗“周一到周五默认轮转”。",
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
    "metaDesc": "每天下午6点饿着肚子回答“今天晚饭吃什么”想了今年第300遍？本地诊断5大日常小选择消耗，搭好省下每月300个微决策的5天默认食谱轮转表。",
    "kicker": "减负日常 • 餐食与家务决策疲劳简化预设",
    "chip1": "5大日常耗电",
    "chip2": "5天默认轮转",
    "step1Badge": "第 1 步 • 评估重复日常家务选择疲劳（1 = 顺滑，5 = 心累）",
    "step1Title": "哪些反反复复的日常小选择最掏空你的晚间意志力？",
    "step1Sub": "全部评估和应急快手菜单100%留在本地，轻松管理生活节拍。",
    "inputLabel": "选填：我家常备库存里3道不用动脑的“10分钟救急晚餐”（100%本地）：",
    "ctaBtn": "生成我的零阻力每周生活默认表",
    "resultBadge": "第 2 步 • 你的低摩擦每周食谱与家务默认方案",
    "noteTitle": "我的3道免思考10分钟救急晚餐",
    "meterLabel": "晚间精力留存度",
    "scriptTitle": "放下“每天必须做大餐”包袱的自洽原则",
    "stepsTitle": "把夜晚还给自己与家人的3套默认省脑系统",
    "stickyTitle": "好奇你的大脑更擅长固定习惯节奏还是新鲜感探索吗？",
    "stickySub": "测一次免费60秒大脑偏好类型测试",
    "stickyBtn": "大脑类型 →"
  },
  "ja": {
    "title": "毎日の夕食＆家事「決断疲れ」シンプル化プランナー | DopaBrain",
    "heroTitle": "夕食・家事の決断疲れシンプル化プランナー",
    "heroLead": "空腹と疲労の中でゼロから献立を考えるほど夕方の気力が消えます。5つの反復決断ストレスをローカル点検し、迷わず回せる平日5日デフォルト表を作ります。",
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
    "metaDesc": "夕方18時に「今日の夜ご飯どうしよう」と今年300回目の悩みで消耗していませんか？5つの日常決断ロスを点検し、月300回の迷いを消す5パターン固定ローテを組みます。",
    "kicker": "日常の決断節約 • 食事＆家事デフォルト化",
    "chip1": "5つの決断消耗",
    "chip2": "平日5枠ローテ",
    "step1Badge": "STEP 1 • 毎日の食事・家事決断疲れを評価（1 = 気楽、5 = 消耗）",
    "step1Title": "夕方の意志力をいちばん削っている毎日の小さな選択は何ですか？",
    "step1Sub": "回答や非常食メモはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：常備しておけば頭を使わず10分で作れる「非常用夕食3品」（100% ローカル）：",
    "ctaBtn": "迷いゼロの週間デフォルトを作る",
    "resultBadge": "STEP 2 • 夜の余裕を取り戻す週間デフォルト設計",
    "noteTitle": "思考ゼロ10分非常食メニュー3品",
    "meterLabel": "夜の思考エネルギー温存率",
    "scriptTitle": "完璧な毎日手料理プレッシャーを下ろす合言葉",
    "stepsTitle": "夕方を軽くする3つの生活デフォルトシステム",
    "stickyTitle": "自分の脳がルーティン型と新奇探索型のどちらかも見てみますか？",
    "stickySub": "無料の60秒ブレインタイプ診断へ",
    "stickyBtn": "脳タイプ診断 →"
  },
  "es": {
    "title": "Simplificador de Fatiga de Decisiones en Comidas y Mandados | DopaBrain",
    "metaDesc": "¿Agotado a las 18:00 respondiendo \"¿qué cenamos?\" por vez 300 en el año? Audita 5 fugas diarias en local y crea una rotación de 5 bases semanales.",
    "kicker": "VIDA PRÁCTICA • SIMPLIFICADOR DE FATIGA DE DECISIONES",
    "heroTitle": "Simplificador de Fatiga en Comidas y Rutinas Diarias",
    "heroLead": "¿Cansado cada tarde decidiendo desde cero qué cocinar o comprar? Audita 5 fugas cotidianas en local y diseña una rotación de 5 bases sin fricción.",
    "chip1": "5 Fugas Diarias",
    "chip2": "Rotación de 5 Bases",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA DECISIONES DOMÉSTICAS REPETITIVAS (1 = FÁCIL, 5 = AGOTADOR)",
    "step1Title": "¿Qué decisiones diarias repetidas desgastan más tu voluntad nocturna?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mis 3 cenas rápidas de 10 minutos para tener siempre en despensa (100% local):",
    "ctaBtn": "Crear Mis Valores por Defecto Sin Fricción",
    "resultBadge": "PASO 2 • TU PLAN SEMANAL CON MENOS FRICCIÓN MENTAL",
    "noteTitle": "Mis 3 Cenas Rápidas de 10 Minutos",
    "meterLabel": "RAM Mental Vespertina Ahorrada",
    "scriptTitle": "Estándar Doméstico Suficientemente Bueno",
    "stepsTitle": "3 Sistemas Simples que Liberan Tus Noches",
    "stickyTitle": "¿Curiosidad por cómo maneja tu cerebro la rutina vs. la novedad?",
    "stickySub": "Haz gratis el Test de Tipo de Cerebro de 60 seg",
    "stickyBtn": "Tipo de Cerebro →",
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
    "title": "Simplificador de Fadiga de Decisão em Refeições e Rotina | DopaBrain",
    "metaDesc": "Exausto às 18h tentando responder \"o que vai ter de jantar?\" pela 300ª vez? Audite 5 ralos repetitivos localmente e monte uma rotação leve de 5 padrões.",
    "kicker": "ROTINA DIÁRIA • SIMPLIFICADOR DE FADIGA DE DECISÃO",
    "heroTitle": "Simplificador de Fadiga em Refeições e Tarefas da Semana",
    "heroLead": "Cansado todo fim de tarde decidindo do zero o que cozinhar ou comprar? Mapeie 5 decisões repetitivas no navegador e adote 5 padrões sem atrito.",
    "chip1": "5 Ralos Diários",
    "chip2": "Rotação de 5 Padrões",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • DETECTE DECISÕES REPETITIVAS DA CASA (1 = LEVE, 5 = EXAUSTIVO)",
    "step1Title": "Quais escolhas cotidianas repetidas mais esgotam sua força à noite?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Meus 3 jantares de emergência de 10 minutos na despensa (100% local):",
    "ctaBtn": "Montar Meus Padrões Sem Atrito",
    "resultBadge": "PASSO 2 • SEU PLANO SEMANAL DE BAIXO ATRITO MENTAL",
    "noteTitle": "Meus 3 Jantares Rápidos Sem Pensar",
    "meterLabel": "Banda Mental Noturna Poupada",
    "scriptTitle": "Padrão Doméstico Bom o Bastante",
    "stepsTitle": "3 Sistemas Simples de Padrão que Libertam Suas Noites",
    "stickyTitle": "Curioso sobre como seu cérebro lida com rotina vs. novidade?",
    "stickySub": "Faça grátis o Quiz de Tipo Cerebral de 60 seg",
    "stickyBtn": "Tipo Cerebral →",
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
    "title": "Essens- & Alltags-Entscheidungsmüdigkeit einfach lösen | DopaBrain",
    "heroTitle": "Essens- & Alltags-Entscheidungsmüdigkeit Planer",
    "heroLead": "Hungrig und müde um 18 Uhr alles neu zu entscheiden raubt abendliche Nerven. Prüfe 5 typische Reibungspunkte lokal für 5 simple Wochentags-Defaults.",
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
    "metaDesc": "Abends um 18 Uhr völlig platt zum 300. Mal fragen „Was kochen wir heute?“ Prüfe 5 tägliche Choice-Drains lokal für eine 5-Tage-Standard-Rotation.",
    "kicker": "ALLTAGSLEICHTIGKEIT • ENTSCHEIDUNGSMÜDIGKEIT LÖSEN",
    "chip1": "5 Alltags-Drains",
    "chip2": "5-Tage-Rotation",
    "step1Badge": "SCHRITT 1 • TÄGLICHE HAUSHALTS-WAHLMÜDIGKEIT PRÜFEN (1 = LEICHT, 5 = PLATT)",
    "step1Title": "Welche wiederkehrende Alltagsentscheidung kostet abends am meisten Kraft?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine 3 gedankenfreien „10-Minuten-Notfall-Abendessen“ auf Vorrat (100 % lokal):",
    "ctaBtn": "Meine mühelosen Defaults bauen",
    "resultBadge": "SCHRITT 2 • DEINE REIBUNGSARME WOCHEN-ROTATION",
    "noteTitle": "Meine 3 gedankenfreien 10-Min-Gerichte",
    "meterLabel": "Gesparte Abend-Willenskraft",
    "scriptTitle": "Gelassener Haushalts-Standard ohne Perfektionsdruck",
    "stepsTitle": "3 einfache Default-Systeme für entspannte Feierabende",
    "stickyTitle": "Neugierig, wie dein Gehirn zwischen Routine & Neuem tickt?",
    "stickySub": "Kostenlosen 60-Sek-Brain-Type-Test starten",
    "stickyBtn": "Brain Type →"
  },
  "fr": {
    "title": "Fatigue Décisionnelle Repas & Quotidien : Plan Simple | DopaBrain",
    "heroTitle": "Planificateur Anti-Fatigue Décisionnelle (Repas & Tâches)",
    "heroLead": "Décider à vide à 18h épuise la volonté restante. Repérez 5 micro-décisions répétitives en local pour économiser des centaines de choix grâce à 5 thèmes hebdomadaires simples.",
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
    "metaDesc": "Épuisé à 18h devant l’éternel « qu’est-ce qu’on mange ce soir ? » Auditez 5 fuites d’énergie du quotidien en local pour créer une rotation simple de 5 repas par défaut.",
    "kicker": "SIMPLICITÉ QUOTIDIENNE • ALLÉGER LES CHOIX",
    "chip1": "5 fuites quotidiennes",
    "chip2": "Rotation 5 thèmes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA FATIGUE MÉNAGÈRE (1 = FLUIDE, 5 = ÉPUISANT)",
    "step1Title": "Quelles petites décisions répétées vident le plus vos soirées ?",
    "step1Sub": "Vos idées restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mes 3 dîners « urgence 10 minutes » sans réfléchir à garder en stock (100 % local) :",
    "ctaBtn": "Créer mes choix par défaut",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE ROTATION SANS FRICTION",
    "noteTitle": "Mes 3 dîners express sans réflexion",
    "meterLabel": "Énergie mentale du soir préservée",
    "scriptTitle": "Règle simple contre la pression culinaire en semaine",
    "stepsTitle": "3 systèmes par défaut pour libérer vos soirées",
    "stickyTitle": "Curieux de voir si votre cerveau préfère routine ou nouveauté ?",
    "stickySub": "Faire le test gratuit Type Cérébral en 60 s",
    "stickyBtn": "Type Cérébral →"
  },
  "ru": {
    "title": "Упрощение выбора ужинов и быта | DopaBrain",
    "heroTitle": "Упрощение выбора ужинов и быта",
    "heroLead": "Уберите вечернюю усталость от выбора еды с помощью 5 простых шаблонов недели.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वीकली मील व डेली डिसीज़न सिम्प्लीफ़ायर | DopaBrain",
    "heroTitle": "वीकली मील व डेली डिसीज़न सिम्प्लीफ़ायर",
    "heroLead": "5 आसान वीकडे थीम से रोज़ शाम \"क्या बनाएं\" की निर्णय थकान खत्म करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Penyederhana Lelah Memilih Menu & Urusan | DopaBrain",
    "heroTitle": "Penyederhana Lelah Memilih Menu & Urusan",
    "heroLead": "Hilangkan bingung makan malam jam 6 sore dengan rotasi 5 menu default mingguan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Akşam Yemeği ve Günlük Karar Sadeleştirici | DopaBrain",
    "heroTitle": "Akşam Yemeği ve Günlük Karar Sadeleştirici",
    "heroLead": "5 haftalık varsayılan tema ile akşam 6 karar yorgunluğunu zahmetsizce bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "dinner_blank",
    "en": "6 PM Dinner Blank — Deciding meals from scratch every evening while hungry and tired",
    "ko": "오후 6시 저녁 공백 — 배고프고 지친 상태에서 매일 백지부터 저녁 메뉴 고민",
    "zh": "傍晚6点食谱一片空白——累到又饿又困时才从头苦想今晚到底吃什么",
    "ja": "18時の献立フリーズ——空腹と疲労の中で毎晩ゼロから夕飯のメニューを考え始める",
    "de": "18-Uhr-Kochblockade: hungrig und müde jeden Abend bei Null über das Essen nachgrübeln",
    "fr": "Trou noir de 18h : devoir inventer le dîner chaque soir à bout de faim et de fatigue",
    "es": "Mente en Blanco a las 18:00 — Decidir la cena desde cero cada tarde con hambre y cansancio",
    "pt": "Branco às 18h no Jantar — Decidir o cardápio do zero toda noite com fome e cansaço"
  },
  {
    "id": "grocery_drift",
    "en": "Unplanned Grocery Runs — Multiple mid-week trips without a reusable core list",
    "ko": "즉흥 장보기 반복 — 고정 장바구니 목록 없이 주중에 여러 번 마트·앱을 뒤짐",
    "zh": "没固定常备采购清单——每周跑好几趟超市或零散翻外卖生鲜App瞎凑单",
    "ja": "行き当たりばったりの買い物——固定リストなしで週に何度もスーパーやアプリを見る",
    "de": "Planloses Einkaufen: mehrfach unter der Woche losgehen ohne feste Basis-Liste",
    "fr": "Courses au fil de l’eau : multiplier les allers-retours faute de liste de base réutilisable",
    "es": "Compras Improvisadas — Ir al súper varias veces por semana sin lista base reutilizable",
    "pt": "Idas Extras ao Mercado — Várias compras soltas na semana sem lista fixa reutilizável"
  },
  {
    "id": "outfit_morning",
    "en": "Morning Friction — Hunting for clothes, keys, or lunch items while rushing out",
    "ko": "아침 준비 마찰 — 출근·등교 직전 옷·소지품·점심을 찾느라 에너지를 먼저 소모",
    "zh": "早起找东西摩擦——出门前还在翻找衣服、钥匙或带走午餐，开局就先耗半管电",
    "ja": "朝の支度ロス——出かける直前に服・鍵・昼食を探して朝から消耗してしまう",
    "de": "Morgen-Reibung: kurz vor dem Losgehen nach Kleidung, Schlüssel oder Lunch suchen",
    "fr": "Friction matinale : chercher tenue, clés ou repas à la dernière minute avant de partir",
    "es": "Fricción Matinal — Buscar llaves, ropa o almuerzo saliendo con prisa",
    "pt": "Atrito Matinal — Procurar chaves, roupa ou lanche na correria de sair"
  },
  {
    "id": "chore_negotiation",
    "en": "Invisible Chore Tax — Tracking laundry, dishes, and bills mentally without fixed days",
    "ko": "보이지 않는 가사 부하 — 빨래·청소·장보기를 요일 기준 없이 머릿속으로만 기억함",
    "zh": "家务全靠记在脑子里——洗衣洗碗换床单没有固定周几分工，全在大脑隐形盘点",
    "ja": "見えない家事負担——洗濯や掃除の固定曜日がなく毎日頭の中で在庫管理している",
    "de": "Unsichtbare Haushaltssteuer: Wäsche & Putzen im Kopf managen statt feste Wochentage",
    "fr": "Charge mentale ménagère : tout garder en tête faute de jours fixes pour les tâches",
    "es": "Impuesto Mental Invisible — Llevar ropa, platos y cuentas en la cabeza sin días fijos",
    "pt": "Imposto Mental Invisível — Controlar roupa, louça e contas na cabeça sem dias fixos"
  },
  {
    "id": "variety_guilt",
    "en": "Novelty Guilt — Believing every weekday meal must be exciting and restaurant-worthy",
    "ko": "매끼 특별함 강박 — 평일 저녁도 매번 새롭고 완벽하게 차려야 한다는 부담",
    "zh": "每顿饭都要新奇愧疚感——总觉得工作日晚餐不做出餐厅花样就很凑合失败",
    "ja": "毎食「特別」でなければという罪悪感——平日の定番リピートに後ろめたさを感じる",
    "de": "Abwechslungs-Schuld: glauben, jedes Werktagsessen müsse kreativ wie im Restaurant sein",
    "fr": "Culpabilité de variété : croire que chaque dîner de semaine doit être original",
    "es": "Culpa de Novedad — Creer que cada comida entre semana debe ser original y elaborada",
    "pt": "Culpa de Novidade — Achar que toda refeição de terça precisa ser criativa e gourmet"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Domestic Decision Drain — Switch to a 5-Theme Weekday Rotation",
      "D": "Psychologists studying ego depletion and household cognitive load (Daminger, 2019) found that \"deciding what needs doing\" is often more tiring than the physical chore itself. Pre-deciding 5 simple weekday defaults hands back hours of calm.",
      "S": "\"Weekday meals are fuel and comfort, not a cooking competition. Repeating 5 easy favorites is smart energy management.\"",
      "L": [
        "Assign 5 effortless weekday dinner themes (e.g., Mon Bowls, Tue Pasta, Wed Sheet-Pan, Thu Soup/Salad, Fri Takeout/Easy).",
        "Save ONE reusable 15-item core grocery checklist on your phone so shopping takes 10 minutes.",
        "Assign 1 fixed weekday per recurring chore (e.g., Wed laundry, Sun 15-min reset) instead of deciding daily."
      ]
    },
    "ko": {
      "T": "생활 결정 피로 높음 — 평일 5가지 고정 테마 로테이션으로 즉시 전환하세요",
      "D": "가사 인지 부하 연구(Daminger, 2019)에 따르면 실제 요리·청소보다 \"무엇을 할지 결정하는 과정\"이 뇌를 훨씬 더 지치게 합니다. 평일 5개 테마 기본값만 정해두어도 저녁이 놀랍게 가벼워집니다.",
      "S": "\"평일 저녁은 요리 경연대회가 아니라 나를 먹여 살리는 연료야. 쉬운 5가지 단골 메뉴를 반복하는 게 가장 똑똑한 전략이야.\"",
      "L": [
        "평일 5일 간편 테마(예: 월 덮밥·화 파스타/면·수 구이·목 국/샐러드·금 자유식)를 고정하세요.",
        "스마트폰 메모에 매주 반복 구매하는 15개 기본 식재료 체크리스트를 저장해 두세요.",
        "빨래·정리 같은 반복 집안일은 매일 고민하지 말고 고정 요일(예: 수요일 빨래)을 배정하세요."
      ]
    },
    "zh": {
      "T": "重度家庭微决策耗竭——立刻切换“周一至周五5大主题轮转”",
      "D": "研究家庭认知负荷的学者(Daminger, 2019)发现：“决定接下来做什么、什么时候做”比动手做家务本身更累人。提前拍板5天餐食主题与固定洗晒日，每月直接为你退回数小时宁静时光。",
      "S": "“工作日餐食的使命是能量与安慰，不是厨艺大赛。轻松轮转5道拿手家常菜就是极聪明的时间管理。”",
      "L": [
        "给周一至周五各定一个超轻松主题（如周一盖饭、周二意面、周三一盘烤、周四汤面沙拉、周五快餐或冰箱大清理）",
        "手机备忘录永久保存唯一1份《15件核心常备菜品》，采买10分钟搞定",
        "给每件定期家务直接锚定周几（如周三洗床品、周日15分钟复位）而不靠每天临时拍脑门决定"
      ]
    },
    "ja": {
      "T": "日常の決断疲れが高い状態——「平日5曜日テーマ制」へ今日から切り替え",
      "D": "家庭内認知負荷の研究(Daminger, 2019)が示す通り、家事そのものより「何を作るか決める作業」の方が脳を疲弊させます。曜日の型を決めるだけで夜が一気に楽になります。",
      "S": "「平日の食事は栄養と安心であって料理コンテストではない。お気に入り5パターンの使い回しは賢い省エネ術。」",
      "L": [
        "月〜金に気楽な定番テーマを割り当てる（例：月=丼もの、火=パスタ、水=一皿焼き、木=スープ・鍋、金=お惣菜/簡単飯）",
        "スマホに再利用できる「基本食材15品リスト」を1つ固定して買い物を10分で終える",
        "洗濯・掃除などの定期家事も「水曜・日曜」など曜日固定にして毎日考えるのをやめる"
      ]
    },
    "de": {
      "T": "Hohe Alltags-Entscheidungslast — Auf 5-Tage-Motto-Rotation umstellen",
      "D": "Studien zu Haushalts-Mental-Load (Daminger, 2019) zeigen: Das Entscheiden, was ansteht, ermüdet oft mehr als die Arbeit selbst. 5 feste Wochentags-Defaults schenken dir ruhige Abende zurück.",
      "S": "„Werktagsküche ist Energie und Wärme, kein Kochwettbewerb. 5 einfache Favoriten zu wiederholen ist kluges Energiemanagement.“",
      "L": [
        "5 simple Wochentags-Mottos vergeben (z. B. Mo Bowl, Di Pasta, Mi Blech, Do Suppe, Fr Locker)",
        "EINE wiederverwendbare 15-Punkte-Basis-Einkaufsliste speichern — Einkauf in 10 Minuten",
        "Wiederkehrenden Haushalt auf feste Tage legen (z. B. Mi Wäsche, So 15-Min-Reset) statt täglich neu entscheiden"
      ]
    },
    "fr": {
      "T": "Forte fatigue décisionnelle — Adoptez la rotation de 5 thèmes en semaine",
      "D": "Les études sur la charge mentale domestique (Daminger, 2019) montrent que décider quoi faire fatigue plus que la tâche elle-même. Fixer 5 thèmes simples rend vos soirées légères.",
      "S": "« Les repas de semaine sont faits pour nourrir et réconforter, pas pour un concours culinaire. Répéter 5 valeurs sûres est un calcul intelligent. »",
      "L": [
        "Attribuer 5 thèmes faciles du lundi au vendredi (ex. lun bol, mar pâtes, mer four, jeu soupe, ven express)",
        "Enregistrer UNE seule liste de courses de base de 15 essentiels sur mobile",
        "Assigner un jour fixe aux tâches récurrentes (ex. mer lessive, dim reset 15 min) sans re-décider chaque matin"
      ]
    },
    "es": {
      "T": "Desgaste Doméstico Alto — Pasa a una Rotación de 5 Temas Entre Semana",
      "D": "Estudios sobre carga cognitiva doméstica (Daminger, 2019) muestran que \"decidir qué toca hacer\" cansa más que la tarea misma. Predefinir 5 temas simples entre semana devuelve horas de calma.",
      "S": "\"Las comidas de lunes a viernes son energía y confort, no un concurso de cocina. Repetir 5 favoritos fáciles es gestión inteligente.\"",
      "L": [
        "Asigna 5 temas fáciles por día (ej. lun bowls, mar pasta, mié bandeja al horno, jue sopa/ensalada, vie algo rápido).",
        "Guarda UNA lista base reutilizable de 15 básicos en el móvil para comprar en 10 minutos.",
        "Asigna 1 día fijo a cada tarea recurrente (ej. mié lavadora, dom orden 15 min) en lugar de decidir cada día."
      ]
    },
    "pt": {
      "T": "Dreno Doméstico Alto — Mude para Uma Rotação de 5 Temas Úteis",
      "D": "Pesquisas sobre carga mental doméstica (Daminger, 2019) mostram que \"decidir o que fazer\" cansa mais que executar. Pré-definir 5 padrões simples devolve horas de calma.",
      "S": "\"Refeições da semana são combustível e conforto, não competição culinária. Repetir 5 favoritos práticos é gestão inteligente.\"",
      "L": [
        "Defina 5 temas fáceis de segunda a sexta (ex.: seg bowls, ter massa, qua assado, qui sopa/salada, sex prático).",
        "Salve UMA lista fixa de 15 itens essenciais no celular para fazer compras em 10 minutos.",
        "Associe 1 dia fixo a cada tarefa repetida (ex.: qua lavanderia, dom reset 15 min) em vez de decidir todo dia."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Evening Drag — Keep 3 Backup 10-Minute Meals Stocked",
      "D": "Most days flow fine, yet unexpected late evenings still trigger takeaway fatigue. Keeping 3 reliable zero-thought pantry meals closes that gap cleanly.",
      "S": "\"When energy drops below 30%, I reach straight for my 10-minute backup meal with zero guilt.\"",
      "L": [
        "Restock your 3 backup pantry/freezer meals every Sunday.",
        "Cook double portions twice a week so tomorrow’s lunch/dinner is automatic.",
        "Prep tomorrow’s essentials (bag, water, outfit) in 3 minutes before bed."
      ]
    },
    "ko": {
      "T": "중간 수준 저녁 피로 — 10분 비상 식사 3종만 상시 구비해도 충분합니다",
      "D": "평소에는 괜찮지만 야근하거나 갑자기 지친 날 결정 마비가 옵니다. 냉장·냉동실에 고민 0초 비상 식사 3종만 늘 채워두면 해결됩니다.",
      "S": "\"에너지가 30% 아래로 떨어지면 죄책감 없이 바로 10분 비상 메뉴를 꺼내 먹을게.\"",
      "L": [
        "매주 일요일 10분 비상 식사 재료 3종이 떨어지지 않게 채워 두세요.",
        "주 2회만 2배 분량으로 만들어 다음 날 한 끼를 자동화하세요.",
        "취침 전 3분만 들여 내일 옷·가방·소지품을 미리 놓아두세요."
      ]
    },
    "zh": {
      "T": "晚间略有拖累——常备3份“10分钟应急餐”食材就稳了",
      "D": "大部分日子顺滑够用，只是偶尔加班回家突然没精力做饭才又焦虑点外卖。厨房留稳3样零思考备餐即可彻底兜底。",
      "S": "“当精力跌破30%时，我毫不内疚地直接启用10分钟应急备餐方案。”",
      "L": [
        "每周日随手补齐那3份常备冷冻/常温10分钟急救餐食库存",
        "每周选两天特意做双人份量，自然变出次日现成午餐或晚餐",
        "睡前只花3分钟把明早衣服、水杯和背包放门边，早起零决策"
      ]
    },
    "ja": {
      "T": "中程度の夕方疲れ——「10分非常用ストック3種」を切らさないだけ",
      "D": "普段は回っていますが、残業で遅くなった日にメニューで迷いやすい状態です。冷凍庫・パントリーに3つの逃げ道を用意しましょう。",
      "S": "「エネルギーが30%を切ったら、迷わず罪悪感ゼロで10分ストックご飯に頼る。」",
      "L": [
        "毎週日曜日に3つの10分非常用ストック食材を補充しておく",
        "週2回だけ倍量作って翌日のお昼や夕食を自動化する",
        "寝る前3分で翌朝のバッグ・水筒・服を揃えて朝の決断をなくす"
      ]
    },
    "de": {
      "T": "Moderater Abend-Ballast — 3 schnelle 10-Min-Notfallgerichte vorhalten",
      "D": "Meist läuft es rund, nur späte Arbeitstage treiben in Bestell-Frust. 3 eiserne Vorratsgerichte schließen genau diese Lücke.",
      "S": "„Unter 30 % Energie greife ich ohne Schuldgefühl zu meinem 10-Minuten-Backup.“",
      "L": [
        "Sonntags deine 3 schnellen Vorrats-/TK-Gerichte kurz auffüllen",
        "Zweimal pro Woche doppelte Portion kochen für automatisches Morgen-Essen",
        "Abends in 3 Min. Tasche, Wasser und Outfit für morgen bereitlegen"
      ]
    },
    "fr": {
      "T": "Légère fatigue du soir — Gardez 3 repas de secours en 10 minutes sous la main",
      "D": "Votre semaine tourne bien, mais les retours tardifs réveillent la panne d’idée.",
      "S": "« Sous 30 % d’énergie, j’attrape mon repas express de 10 min sans la moindre culpabilité. »",
      "L": [
        "Réapprovisionner chaque dimanche vos 3 repas secs ou surgelés de secours",
        "Cuisiner double portion deux soirs par semaine pour automatiser le lendemain",
        "Préparer sac, gourde et tenue en 3 min avant de dormir"
      ]
    },
    "es": {
      "T": "Arrastre Moderado — Ten Siempre 3 Cenas de Emergencia de 10 Minutos",
      "D": "Casi todo fluye bien, pero las tardes largas disparan gasto por agotamiento. Tener 3 opciones sin pensar en alacena cubre esa brecha.",
      "S": "\"Cuando mi energía baja del 30%, paso directo a mi cena respaldo de 10 minutos sin culpa.\"",
      "L": [
        "Repón cada domingo tus 3 ingredientes de emergencia en despensa o congelador.",
        "Cocina doble porción dos veces por semana para dejar listo el almuerzo siguiente.",
        "Deja listos en 3 minutos bolso, agua y ropa la noche anterior."
      ]
    },
    "pt": {
      "T": "Arrasto Moderado — Mantenha 3 Refeições Reserva de 10 Minutos",
      "D": "Quase tudo flui bem, mas noites tardias ainda geram cansaço e delivery por impulso. Três opções garantidas fecham essa fresta.",
      "S": "\"Quando a energia cai abaixo de 30%, vou direto para minha refeição reserva de 10 min sem culpa.\"",
      "L": [
        "Reponha todo domingo seus 3 itens rápidos na despensa ou freezer.",
        "Cozinhe porção dupla duas vezes na semana para garantir o almoço seguinte.",
        "Separe em 3 minutos bolsa, garrafa e roupa antes de dormir."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Smooth Life Defaults — Enjoy the Cognitive Space You Protected",
      "D": "Your everyday systems remove unnecessary friction gracefully. Keep updating your seasonal favorites once a quarter so defaults stay enjoyable.",
      "S": "\"Simple defaults for routine life leave my best brainpower for people and projects I love.\"",
      "L": [
        "Keep your core grocery list synced for effortless restocks.",
        "Rotate 1 fun new recipe on relaxed weekends only, never tired Tuesdays.",
        "Appreciate how calm 6 PM feels when defaults handle the basics."
      ]
    },
    "ko": {
      "T": "매끄러운 생활 기본값 — 잘 다져진 자동화 루틴 덕분에 여유가 풍부합니다",
      "D": "일상 의사결정 자동화가 매우 깔끔합니다. 계절이 바뀔 때 단골 메뉴 1~2개만 교체해 주면 지루함 없이 오래 유지할 수 있습니다.",
      "S": "\"일상의 단순한 기본값이 사랑하는 사람과 중요한 일에 쓸 뇌 에너지를 지켜 준다.\"",
      "L": [
        "기본 장보기 체크리스트를 계속 유지해 장보기 시간을 최소화하세요.",
        "새로운 요리는 지친 화요일이 아닌 여유로운 주말에만 가볍게 시도하세요.",
        "기본값이 지켜주는 오후 6시의 평온함을 충분히 누리세요."
      ]
    },
    "zh": {
      "T": "举重若轻的生活预设大师——尽情享受省出来的清醒脑力",
      "D": "你早已用简单又靠谱的常规默认机制悄悄砍掉了无数日常摩擦。每季度换一次应季爱吃菜单即可常保新鲜。",
      "S": "“把日常琐事交给省心默认选项，才能把最宝贵的脑力留给热爱的人和事。”",
      "L": [
        "保持核心常购菜篮同步干净好用",
        "只挑闲适轻松的周末尝新菜，绝不在疲惫周二晚上挑战高难度食谱",
        "感受傍晚6点心里波澜不惊、不用苦苦抉择的从容感"
      ]
    },
    "ja": {
      "T": "スマートな生活デフォルト達人——守った脳エネルギーを満喫",
      "D": "日常の小さな摩擦をうまく仕組みで消せています。季節ごとに定番を少し入れ替えるだけで快適に保てます。",
      "S": "「日常をシンプルな定番に任せるからこそ、大切な人や挑戦に一番良い頭を使える。」",
      "L": [
        "お気に入りの定番買い物リストをすっきり使い続ける",
        "新しいレシピへの挑戦は疲れた火曜ではなく余裕のある週末だけにする",
        "18時に献立で迷わない静かな夕方の心地よさを味わう"
      ]
    },
    "de": {
      "T": "Eingespielte Alltags-Defaults — freie Denkkapazität genießen",
      "D": "Deine Routinen nehmen dir leise unzählige Kleinstentscheidungen ab.",
      "S": "„Schlichte Defaults im Alltag lassen meine beste Denkkraft für Menschen und Projekte frei.“",
      "L": [
        "Deine zentrale Basis-Einkaufsliste aktuell halten",
        "Neue Rezepte nur am entspannten Wochenende probieren, nicht am müden Dienstag",
        "Die Ruhe um 18 Uhr bewusst genießen"
      ]
    },
    "fr": {
      "T": "Maîtrise des habitudes par défaut — profitez de l’espace mental libéré",
      "D": "Vos routines filtrent élégamment les micro-décisions inutiles du quotidien.",
      "S": "« Des choix simples par défaut libèrent mon esprit pour les personnes et projets qui comptent. »",
      "L": [
        "Garder votre liste de courses de base prête à l’emploi",
        "Tester de nouvelles recettes le week-end tranquille plutôt qu’un mardi fatigué",
        "Savourer le calme de 18h quand le dîner est déjà décidé"
      ]
    },
    "es": {
      "T": "Rutinas Limpias — Disfruta el Espacio Mental Protegido",
      "D": "Tus sistemas diarios eliminan fricción innecesaria con naturalidad. Renueva favoritos una vez por estación.",
      "S": "\"Sistemas simples para la rutina dejan mi mejor energía para personas y proyectos que amo.\"",
      "L": [
        "Mantén sincronizada tu lista base de compras.",
        "Prueba recetas nuevas solo en fines de semana relajados, nunca un martes agotado.",
        "Disfruta lo tranquilas que se sienten las 18:00 con bases claras."
      ]
    },
    "pt": {
      "T": "Padrões Fluidos — Aproveite o Espaço Cognitivo Protegido",
      "D": "Seus sistemas diários removem atrito desnecessário com leveza. Atualize favoritos uma vez por estação.",
      "S": "\"Padrões simples na rotina deixam minha melhor energia para pessoas e projetos que amo.\"",
      "L": [
        "Mantenha sua lista básica sincronizada para repor rápido.",
        "Teste receitas novas apenas em fins de semana tranquilos, nunca em terças exaustas.",
        "Aproveite como as 18h ficam leves quando padrões cuidam do básico."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_life_defaults_v1";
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
      window.gtag('event', "life_defaults_complete", {
        tool_slug: "sunday-meal-decision-fatigue",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-meal-decision-fatigue.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-meal-decision-fatigue",
        filename: "dopabrain-sunday-meal-decision-fatigue-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#22c55e",
        accent2: "#f59e0b"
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
