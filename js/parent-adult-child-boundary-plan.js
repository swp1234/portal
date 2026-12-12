/* Adult Child & Parent Loving Boundary Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Adult Child & Parent Loving Boundary Planner | DopaBrain",
    "metaDesc": "Loving your parents while still feeling 14 years old during unsolicited advice, money, or visit guilt-trips? Audit 5 enmeshment triggers locally and craft warm, adult-to-adult scripts.",
    "kicker": "FAMILY PEACE • ADULT CHILD & PARENT LOVING BOUNDARY PLANNER",
    "heroTitle": "Adult Child & Parent Loving Boundary Planner",
    "heroLead": "Loving your parents while still feeling 14 years old during unsolicited advice, money, or visit guilt-trips? Audit 5 enmeshment triggers locally and craft warm, adult-to-adult scripts.",
    "chip1": "5 Parent Loops",
    "chip2": "Warm Adult Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR ADULT-CHILD BOUNDARY TRIGGERS (1 = CALM, 5 = GUILT-TRAPPED)",
    "step1Title": "Where does love blur into guilt or loss of adulthood?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One boundary I want to hold warmly without blowing up (100% local):",
    "ctaBtn": "Build My Loving Adult Boundary Script",
    "resultBadge": "STEP 2 • YOUR WARM ADULT-TO-ADULT BOUNDARY PROTOCOL",
    "noteTitle": "My Warm Boundary Anchor",
    "meterLabel": "Adult Differentiation",
    "scriptTitle": "Warm-Yet-Firm Adult-to-Adult Boundary Line",
    "stepsTitle": "3 Shifts From Guilty Teen Mode to Calm Adulthood",
    "stickyTitle": "Explore how early family patterns shape your adult relationships.",
    "stickySub": "Take the free 2-Min Attachment Style Check",
    "stickyBtn": "Attachment Test →",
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
    "title": "성인 자녀의 부모님 존중 & 죄책감 없는 경계선 플래너 | DopaBrain",
    "metaDesc": "부모님을 사랑하지만 잔소리·결혼·진로·방문 강요 앞에서 자꾸 어린 시절로 돌아가나요? 5가지 가족 밀착 트리거를 점검하고 사랑과 독립을 함께 지키는 성인 대 성인 대화법을 준비하세요.",
    "kicker": "가족 관계 · 성인 자녀의 부모님 존중 & 건강한 경계선 플래너",
    "heroTitle": "성인 자녀의 부모님 존중 & 죄책감 없는 경계선 플래너",
    "heroLead": "부모님을 사랑하지만 잔소리·결혼·진로·방문 강요 앞에서 자꾸 어린 시절로 돌아가나요? 5가지 가족 밀착 트리거를 점검하고 사랑과 독립을 함께 지키는 성인 대 성인 대화법을 준비하세요.",
    "chip1": "5가지 가족 밀착",
    "chip2": "따뜻한 성인 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 부모님과의 경계선·죄책감 트리거 점검 (1 = 편안, 5 = 죄책감)",
    "step1Title": "부모님과의 대화에서 가장 자주 경계가 무너지는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 화내지 않고 따뜻하게 지키고 싶은 나의 독립 경계 1가지 (100% 로컬):",
    "ctaBtn": "내 따뜻한 성인 경계선 스크립트 보기",
    "resultBadge": "2단계 • 사랑과 독립을 함께 지키는 성인 대화 프로토콜",
    "noteTitle": "따뜻하게 지킬 나의 독립 경계",
    "meterLabel": "성인 분화·자율 지수",
    "scriptTitle": "상처 주지 않으면서 단단히 선을 긋는 1줄",
    "stepsTitle": "죄책감 모드에서 당당한 성인 관계로 옮겨 가는 3단계",
    "stickyTitle": "어린 시절 가족 관계 패턴이 성인 대인관계에 어떤 흔적을 남겼는지 살펴볼까요?",
    "stickySub": "무료 2분 애착 유형 테스트 바로가기",
    "stickyBtn": "애착 테스트 →",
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
    "title": "成年子女与父母：有爱又有边界的对话规划器 | DopaBrain",
    "heroTitle": "成年子女与父母：有爱又有边界对话器",
    "heroLead": "深爱父母却总在指点工作、生活方式或电话叹气里被愧疚绑架？在本地识别5大家庭缠结模式，备好既护住孝心又不交出人生主权的成人对话脚本。",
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
    "metaDesc": "明明深爱父母，却总在面对干涉工作、婚恋、花钱或探视愧疚感时一秒退回14岁？在本地梳理5大缠结触发点，写好温暖坚定的“成年人对成年人”话术。",
    "kicker": "原生家庭平和 • 成年子女与父母温柔边界方案",
    "chip1": "5大家庭循环",
    "chip2": "成人温暖话术",
    "step1Badge": "第 1 步 • 检视与父母互动时的内疚触发点（1 = 从容，5 = 被愧疚捆绑）",
    "step1Title": "爱与关心是在哪里悄悄变成内疚感或退回听话小孩模式的？",
    "step1Sub": "所有评估和个人边界备注只存于当前浏览器本地，绝对私密。",
    "inputLabel": "选填：我最想在不吵架的前提下温柔守住的一条边界（100%本地）：",
    "ctaBtn": "生成我的温柔成人边界话术",
    "resultBadge": "第 2 步 • 你的「成年人对成年人」边界协议",
    "noteTitle": "我的温柔边界锚点",
    "meterLabel": "成人心理分化度",
    "scriptTitle": "不伤感情却又稳住立场的成人边界句",
    "stepsTitle": "从“愧疚青春期模式”走向“平静成年人”的3个转变",
    "stickyTitle": "探索早期家庭互动模式如何影响你的成年亲密关系。",
    "stickySub": "体验免费的2分钟依恋类型测评",
    "stickyBtn": "依恋测评 →"
  },
  "ja": {
    "title": "親と大人として付き合う「愛と境界線」プランナー | DopaBrain",
    "heroTitle": "親と「大人同士」で向き合う愛と境界線プランナー",
    "heroLead": "親を愛しながらも過干渉や罪悪感に飲み込まれていませんか？5つの巻き込まれループをローカル点検し、愛情を保ったまま自立を守る温かい大人フレーズを作成。",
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
    "metaDesc": "親を大切に思っているのに、お節介な助言や「寂しいため息」を向けられると14歳に戻ったように罪悪感でいっぱいになる？5つの共依存パターンをローカル整理。",
    "kicker": "家族の平穏 • 大人の子と親の温かい境界線プランナー",
    "chip1": "5つの親子ループ",
    "chip2": "大人の温かな言葉",
    "step1Badge": "STEP 1 • 親との関係で罪悪感が出るポイントを確認（1 = 穏やか、5 = 罪悪感強）",
    "step1Title": "愛情がいつしか「罪悪感」や「子ども帰り」に変わってしまうのはどの場面ですか？",
    "step1Sub": "回答はすべてお使いのブラウザ内のみに保存され、外部送信されません。",
    "inputLabel": "任意：衝突せずに温かく守りたい「たった1つの境界線」（100%ローカル）：",
    "ctaBtn": "愛ある大人の境界スクリプトを作る",
    "resultBadge": "STEP 2 • 対等な「大人対大人」バウンダリープロトコル",
    "noteTitle": "温かく守る境界アンカー",
    "meterLabel": "大人の自己分化度",
    "scriptTitle": "優しさと芯を両立する大人同士の境界フレーズ",
    "stepsTitle": "罪悪感だらけの思春期モードから穏やかな大人へ移る3つの視点",
    "stickyTitle": "幼少期の家族パターンが現在の人間関係にどう影響しているか見てみましょう。",
    "stickySub": "無料の2分愛着スタイル診断へ",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Plan de Límites Sanos entre Hijos Adultos y Padres | DopaBrain",
    "metaDesc": "¿Opiniones no pedidas, culpa o llamadas diarias que invaden tu paz? Mide 5 puntos de fricción familiar y arma guiones de Cariño + Límite + Giro y Dieta de Información.",
    "kicker": "VÍNCULOS ADULTOS • LÍMITES CON MADRE Y PADRE",
    "heroTitle": "Guía de Límites Sanos con Padres Siendo Adulto",
    "heroLead": "¿Cada llamada acaba en consejos no pedidos, culpa o reproches sobre cómo vives? Audita 5 dinámicas familiares y crea frases de Cariño + Límite + Giro sin romper el afecto.",
    "chip1": "Cariño + Límite + Giro",
    "chip2": "Dieta de info",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA DÓNDE FALTA AIRE EN LA RELACIÓN (1 = LEVE, 5 = MUY TENSO)",
    "step1Title": "¿Qué patrón de contacto con tus padres te agota más hoy?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: 1 tema específico que quieres dejar fuera de opinión (trabajo, pareja, dinero — 100% local):",
    "ctaBtn": "Crear mis frases de límite con cariño",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CARIÑO + LÍMITE + GIRO",
    "noteTitle": "Tema protegido en mi dieta de información",
    "meterLabel": "Autonomía emocional adulta",
    "scriptTitle": "Frase lista (Cariño + Límite sereno + Giro de tema)",
    "stepsTitle": "3 estrategias para sostener el límite sin caer en culpa",
    "stickyTitle": "¿Te cuesta manejar el desgaste general cuando visitas familia?",
    "stickySub": "Prepara tu plan rápido para reuniones familiares tensas",
    "stickyBtn": "Límites familiares →",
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
    "title": "Plano de Limites Saudáveis com Pais na Vida Adulta | DopaBrain",
    "metaDesc": "Conselhos não pedidos, culpa ou ligações diárias tirando sua paz? Mapeie 5 pontos de atrito familiar no navegador e monte falas de Afeto + Limite + Desvio.",
    "kicker": "RELAÇÕES ADULTAS • LIMITES COM PAIS E FAMÍLIA",
    "heroTitle": "Plano de Limites com Pais na Vida Adulta",
    "heroLead": "Conversar com mãe ou pai termina em cobrança, culpa ou invasão sobre suas escolhas? Audite 5 dinâmicas localmente e crie respostas com Afeto + Limite + Desvio.",
    "chip1": "Afeto + Limite + Desvio",
    "chip2": "Dieta de info",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA ONDE FALTA ESPAÇO NESSA RELAÇÃO (1 = LEVE, 5 = MUITO TENSO)",
    "step1Title": "Qual comportamento dos seus pais mais desgasta sua paz hoje?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: 1 assunto pessoal que você quer proteger de palpites (100% local):",
    "ctaBtn": "Gerar minhas falas de limite com afeto",
    "resultBadge": "PASSO 2 • SEU ROTEIRO AFETO + LIMITE + DESVIO DE ASSUNTO",
    "noteTitle": "Assunto blindado na dieta de informação",
    "meterLabel": "Autonomia emocional adulta",
    "scriptTitle": "Fala pronta (Afeto + Limite calmo + Virada de assunto)",
    "stepsTitle": "3 posturas que seguram o limite sem ceder à culpa",
    "stickyTitle": "Reuniões de família maiores também pesam no seu equilíbrio?",
    "stickySub": "Veja roteiros rápidos de proteção para festas e visitas familiares",
    "stickyBtn": "Visitas familiares →",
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
    "title": "Eltern & erwachsenes Kind: Liebevolle Grenzen planen | DopaBrain",
    "heroTitle": "Liebevolle Grenzen zwischen erwachsenem Kind & Eltern",
    "heroLead": "Kaum melden sich die Eltern, fühlst du dich trotz Liebe schuldig oder bevormundet? Analysiere 5 Muster lokal und nutze respektvolle Erwachsenen-Sätze.",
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
    "metaDesc": "Du liebst deine Eltern, fühlst dich bei ungefragten Ratschlägen oder Schuld-Seufzern aber sofort wieder wie 14? Prüfe 5 Verstrickungsmuster lokal mit klaren Sätzen.",
    "kicker": "FAMILIENFRIEDEN • GRENZEN ZU ELTERN PLANEN",
    "chip1": "5 Eltern-Muster",
    "chip2": "Erwachsenen-Skripte",
    "step1Badge": "SCHRITT 1 • VERSTRICKUNGS-TRIGGER PRÜFEN (1 = RUHIG, 5 = SCHULDGEFÜHL)",
    "step1Title": "Wo kippt Liebe in Schuldgefühl oder Rückfall ins Kind-Muster?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine Grenze, die ich warm halten will, ohne zu explodieren (100 % lokal):",
    "ctaBtn": "Mein liebevolles Erwachsenen-Skript bauen",
    "resultBadge": "SCHRITT 2 • DEIN AUGENHÖHE-PROTOKOLL MIT ELTERN",
    "noteTitle": "Mein warmer Grenz-Anker",
    "meterLabel": "Erwachsene Abgrenzung",
    "scriptTitle": "Herzlicher & klarer Satz von Erwachsenem zu Erwachsenem",
    "stepsTitle": "3 Schritte vom schuldbeladenen Teenie-Modus in ruhige Reife",
    "stickyTitle": "Sieh, wie frühe Familienmuster heutige Beziehungen prägen.",
    "stickySub": "Starte den kostenlosen 2-Min-Bindungstest",
    "stickyBtn": "Bindungstest →"
  },
  "fr": {
    "title": "Enfant Adulte & Parents : Limites Aimantes et Claires | DopaBrain",
    "heroTitle": "Limites Aimantes d’Adulte à Adulte avec Vos Parents",
    "heroLead": "Aimer vos parents tout en suffoquant sous la culpabilité ou les conseils forcés ? Démêlez 5 pièges en local et posez des limites douces mais fermes.",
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
    "metaDesc": "Vous aimez vos parents, mais leurs conseils non sollicités ou soupirs de reproche vous ramènent à 14 ans ? Auditez 5 boucles d’emprise en local avec des scripts d’adulte à adulte.",
    "kicker": "PAIX FAMILIALE • PLANIFICATEUR DE LIMITES PARENTALES",
    "chip1": "5 boucles parentales",
    "chip2": "Scripts d’adulte",
    "step1Badge": "ÉTAPE 1 • REPÉRER LES PIÈGES DE CULPABILITÉ (1 = CALME, 5 = PIÉGÉ)",
    "step1Title": "Où l’affection glisse-t-elle vers la culpabilité ou la perte d’autonomie ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : La limite que je veux tenir avec douceur sans exploser (100 % local) :",
    "ctaBtn": "Créer mon script adulte bienveillant",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’ADULTE À ADULTE",
    "noteTitle": "Mon ancre de limite douce",
    "meterLabel": "Différenciation adulte",
    "scriptTitle": "Formule chaleureuse mais ferme d’adulte à adulte",
    "stepsTitle": "3 bascules pour quitter la culpabilité d’ado vers une sérénité adulte",
    "stickyTitle": "Découvrez comment les schémas précoces colorent vos liens d’aujourd’hui.",
    "stickySub": "Faites le test d’attachement gratuit en 2 min",
    "stickyBtn": "Test attachement →"
  },
  "ru": {
    "title": "План тёплых границ для взрослых детей и родителей | DopaBrain",
    "heroTitle": "План тёплых границ для взрослых детей и родителей",
    "heroLead": "Сохраняйте взрослую самостоятельность без чувства вины по формуле «Тепло + Граница + Переход».",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वयस्क संतान और माता-पिता स्नेहपूर्ण सीमा प्लानर | DopaBrain",
    "heroTitle": "वयस्क संतान और माता-पिता स्नेहपूर्ण सीमा प्लानर",
    "heroLead": "बिना अपराधबोध के स्नेह + स्पष्ट सीमा + विषय परिवर्तन से स्वस्थ पारिवारिक संतुलन बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Batas Penuh Kasih Anak Dewasa & Orang Tua | DopaBrain",
    "heroTitle": "Perencana Batas Penuh Kasih Anak Dewasa & Orang Tua",
    "heroLead": "Jaga kemandirian tanpa rasa bersalah dengan skrip Kasih + Batas + Alihkan Topik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yetişkin Çocuk ve Ebeveyn Sevgi Dolu Sınır Planlayıcı | DopaBrain",
    "heroTitle": "Yetişkin Çocuk ve Ebeveyn Sevgi Dolu Sınır Planlayıcı",
    "heroLead": "Suçluluk duymadan yetişkin bağımsızlığınızı Sevgi + Sınır + Konu Değişimiyle koruyun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "unsolicited_life_advice",
    "en": "Unsolicited Advice Avalanches — Feeling critiqued on career, partner, diet, or parenting",
    "ko": "원치 않는 인생 훈수 — 직장·연애·결혼·육아까지 사사건건 지시를 듣는 느낌",
    "zh": "好心指导如潮——对你的职业、伴侣、饮食或育儿不停挑毛病给建议",
    "ja": "お節介アドバイス嵐 — 仕事・パートナー・食事・育児に次々と口を出される",
    "de": "Ratschlag-Lawinen — Kritik an Job, Partnerwahl, Ernährung oder Erziehung",
    "fr": "Avalanche de conseils — Critiques sur le travail, le couple, l’alimentation ou les enfants",
    "es": "Consejos o críticas sin permiso — Opinar sobre tu pareja, sueldo, cuerpo o hijos",
    "pt": "Palpites não pedidos — Opinar sobre seu trabalho, dinheiro, corpo ou relação"
  },
  {
    "id": "guilt_sigh_compliance",
    "en": "Guilt-Sigh Compliance — Rearranging your whole life whenever a parent sounds disappointed",
    "ko": "한숨·서운함 죄책감 — 부모님이 조금만 서운해하시면 내 일정을 다 접고 맞춰 드림",
    "zh": "听见叹气就妥协——父母一表现失落，你就打乱自己全部生活去顺从",
    "ja": "ため息への屈服 — 親がガッカリした声を出すと自分の予定を全部変えてしまう",
    "de": "Schuld-Seufzer-Gehorsam — Sobald Eltern enttäuscht klingen, alles umwerfen",
    "fr": "Soumission au soupir — Tout chambouler dès qu’un parent semble déçu",
    "es": "Uso de culpa (\"Con todo lo que hice...\") — Sentir deuda emocional si dices no",
    "pt": "Pressão por culpa — Ouvir cobranças emocionais sempre que você diz não"
  },
  {
    "id": "information_overshare",
    "en": "Oversharing Sensitive Decisions — Telling them undecided plans and inviting anxious feedback",
    "ko": "미결정 사안 공유 — 아직 결정도 안 된 고민을 미리 말했다가 불안과 간섭을 키움",
    "zh": "过早全盘托出——还没想稳的决定也告诉父母，引来一通焦虑干预",
    "ja": "未確定情報の共有 — まだ決まっていない計画を話し、不安な口出しを呼び込む",
    "de": "Zu frühes Teilen — Unfertige Pläne erzählen und ängstliches Mitreden einladen",
    "fr": "Trop tout dire trop tôt — Parler de projets hésitants et attirer leur anxiété",
    "es": "Exceso de explicaciones (JADE) — Defenderte 20 minutos buscando aprobación",
    "pt": "Excesso de justificativas — Passar 20 min tentando convencer ou agradar"
  },
  {
    "id": "explosive_pushback",
    "en": "Silent Resentment → Blowup — Staying quiet for months until snapping harshly",
    "ko": "참다 폭발 패턴 — 몇 달을 속으로 참다가 사소한 말에 날카롭게 화를 내고 후회함",
    "zh": "忍无可忍大爆发——平时憋着不吭声，攒几个月突然狠狠怼回去又后悔",
    "ja": "我慢からの爆発 — 何ヶ月も黙って耐えた末にキツく怒鳴って自己嫌悪になる",
    "de": "Stille Wut → Explosion — Monatelang schlucken, bis man hart platzt",
    "fr": "Rancœur → explosion — Se taire des mois avant d’éclater sèchement",
    "es": "Disponibilidad ilimitada — Esperar respuesta inmediata a llamadas a toda hora",
    "pt": "Disponibilidade 24h — Cobrança para atender ligações e mensagens na hora"
  },
  {
    "id": "emotional_caretaker",
    "en": "Parent’s Mood Caretaker — Feeling responsible for fixing their boredom or loneliness",
    "ko": "감정 책임자 역할 — 부모님의 외로움이나 기분까지 내가 다 해결해야 할 것 같음",
    "zh": "情绪全职保姆——总觉得有责任替父母排解无聊、孤单或焦虑情绪",
    "ja": "親の気分ケア担当 — 親の退屈や寂しさを自分が解消しなければと思い込む",
    "de": "Stimmungs-Retter — Sich zuständig fühlen, Langweile oder Einsamkeit der Eltern zu lösen",
    "fr": "Soignant émotionnel — Se sentir responsable de guérir l’ennui ou la solitude parentale",
    "es": "Contar demasiado por hábito — Compartir temas sensibles y luego arrepentirte",
    "pt": "Falar demais no automático — Abrir assuntos delicados e sair ferido depois"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Enmeshment Guilt — Use the \"Love + Limit + Pivot\" Formula & Share Decisions After Deciding",
      "D": "Family systems research (Bowen) calls healthy adulthood \"differentiation\"—staying emotionally connected without letting another person’s anxiety steer your choices. Warm, brief boundaries without long debates preserve love far better than silent resentment.",
      "S": "\"I love you and know you care so much about me—[Partner/I] have this decision handled, so let’s not stress about it! Tell me how your garden/trip went this week.\"",
      "L": [
        "Put sensitive topics on a gentle \"Information Diet\"—share big choices AFTER you decide, not while vulnerable.",
        "Use Love + Limit + Pivot (warm acknowledgment + calm 1-line boundary + cheerful topic change).",
        "Allow your parent to feel mildly disappointed for a day without rushing to rescue or argue—that is how both adults grow."
      ]
    },
    "ko": {
      "T": "가족 밀착·죄책감 높음 — \"사랑 표현 + 짧은 선 + 주제 전환\"과 결정 후 공유 원칙을 쓰세요",
      "D": "가족체계 이론(Bowen)에서는 연결을 유지하면서도 타인의 불안에 휘둘리지 않는 힘을 \"자아 분화\"라 부릅니다. 긴 설득 대신 \"감사+짧은 선+화제 전환\"으로 따뜻하게 선을 지키면 오히려 관계가 더 건강해집니다.",
      "S": "\"걱정해 주시는 마음 정말 감사해요. 이 부분은 제가 잘 고민해서 결정할 테니까 너무 염려 마세요! 그보다 이번 주에 다녀오신 모임은 즐거우셨어요?\"",
      "L": [
        "민감한 주제는 \"정보 다이어트\"를 적용해 고민 중일 때가 아니라 결정이 끝난 뒤에 차분히 공유하세요.",
        "\"감사 표현 + 짧은 경계 + 밝은 화제 전환\" 3박자로 논쟁 없이 부드럽게 넘기세요.",
        "부모님이 하루쯤 서운해하셔도 즉시 달려가 해명하지 않고 감정을 존중하며 기다려 드리는 연습을 해 보세요."
      ]
    },
    "zh": {
      "T": "高缠结内疚型 — 用「爱意 + 一句边界 + 换话题」公式，重要决定做完再通知",
      "D": "家庭系统心理学家鲍恩将健康成年定义为「自我分化」：保留亲情连接，但不让他人的焦虑替你拍板。简短温暖而不长篇辩解，比憋到爆发更能守住亲情。",
      "S": "“爸/妈我知道您特别疼我关心我——这件事我和伴侣/我自己已经拿定主意处理好了，您不用操心啦！对了，这周家里花园/外出玩得怎么样？”",
      "L": [
        "对敏感大事实行「温和信息节食」——重大选择等尘埃落定再分享，不在纠结期求认可。",
        "严格使用「表达爱 + 一句平静边界 + 开心换话题」，绝不陷入辩论。",
        "允许父母有一两天轻微的小失落，不必急着去哄或争辩——这是双方走向健康成人关系的必经之路。"
      ]
    },
    "ja": {
      "T": "巻き込まれ・罪悪感強 — 「愛情＋短い境界＋話題転換」＆決定後の事後報告へ",
      "D": "家族療法（ボーエン）で成熟した大人とは「絆を保ちつつ相手の不安で自分の選択を動かさない力」です。短い温かな線引きが、我慢からの爆発よりずっと愛を守ります。",
      "S": "「心配してくれる気持ちはすごく嬉しいし大切だよ！この件は私（たち）でもう決めて進めているから安心してね。ところで今週の旅行（お庭）はどうだった？」",
      "L": [
        "繊細な相談ほど「情報ダイエット」：迷っている途中ではなく、自分で決めた後に報告する。",
        "「感謝＋穏やかな1行の線引き＋明るい話題転換」の型を使い、言い訳や議論に持ち込まない。",
        "親が1日ほど少しガッカリしてもすぐ駆けつけて救おうとせず見守る——それが大人の成長。"
      ]
    },
    "de": {
      "T": "Starke Verstrickungsschuld — „Liebe + Grenze + Themenwechsel“ & erst danach teilen",
      "D": "Bowen nennt gesunde Reife „Differenzierung“: verbunden bleiben, ohne dass die Angst anderer deine Entscheidungen lenkt. Knapp und warm grenzt besser ab als späterer Knall.",
      "S": "„Ich hab euch sehr lieb und weiß, ihr sorgt euch – wir haben das fest im Griff, macht euch keinen Kopf! Erzähl mal, wie war euer Ausflug diese Woche?“",
      "L": [
        "Heikle Themen auf „Info-Diät“ setzen: Große Entscheidungen erst teilen, wenn sie stehen.",
        "Formel Liebe + Grenze + Schwenk (Dank + ruhiger 1-Zeiler + fröhlicher Themenwechsel).",
        "Eltern kurze Enttäuschung einen Tag lang aushalten lassen, ohne sofort zu retten oder zu streiten."
      ]
    },
    "fr": {
      "T": "Forte culpabilité fusionnelle — Formule « Amour + Limite + Pivot » & partage après décision",
      "D": "Bowen appelle l’âge adulte sain la « différenciation » : rester relié sans laisser l’anxiété parentale piloter vos choix. Des limites brèves et douces préservent bien mieux l’amour.",
      "S": "« Je vous aime et je sais combien vous tenez à moi — on gère très bien cette décision, ne vous inquiétez pas ! Racontez-moi plutôt comment s’est passée votre semaine. »",
      "L": [
        "Mettez les sujets sensibles au « régime d’infos » : annoncez vos grands choix une fois tranchés.",
        "Enchaînez Amour + Limite calme en 1 phrase + changement de sujet joyeux.",
        "Acceptez qu’un parent soit un peu déçu un jour sans courir le sauver ni argumenter."
      ]
    },
    "es": {
      "T": "Invasión constante — Aplica Dieta de Información y Cariño + Límite + Giro sin JADE",
      "D": "Establecer límites siendo adulto no significa dejar de querer; significa dejar de explicar decisiones adultas como si pidieras permiso (evitar JADE: Justify, Argue, Defend, Explain).",
      "S": "\"Te quiero mucho y sé que lo dices por cuidado. Ese tema ya lo estamos resolviendo nosotros. Por cierto, ¿cómo quedó el jardín / tu receta esta semana?\"",
      "L": [
        "Pon \"Dieta de Información\": comparte logros cotidianos o anécdotas neutras, no conflictos de pareja, ahorros o dudas laborales.",
        "Nunca entres en JADE (justificar o debatir 20 minutos): repite la misma frase tranquila 2 veces y cambia de tema.",
        "Si insisten pese al límite, cierra con cariño: \"Voy colgando para hacer un recado, hablamos el domingo.\""
      ]
    },
    "pt": {
      "T": "Invasão frequente — Ative Dieta de Informação e Afeto + Limite + Desvio",
      "D": "Ter limites na vida adulta não é falta de amor; é sair da dinâmica de pedir permissão ou tentar convencer por 30 minutos (evitar JADE: justificar, discutir, defender, explicar).",
      "S": "\"Gosto muito de você e sei que pergunta por cuidado, mas esse assunto eu já estou conduzindo por aqui. Aliás, como anda seu projeto da semana?\"",
      "L": [
        "Pratique Dieta de Informação: compartilhe notícias leves e rotina neutra; guarde finanças, dúvidas e crise conjugal para seu núcleo de confiança.",
        "Evite justificar demais: repita a mesma frase serena no máximo 2 vezes e mude o rumo.",
        "Se houver insistência, encerre com gentileza: \"Preciso resolver uma coisa agora, domingo nos falamos com calma.\""
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Growing Adult Independence — Keep Explanations Short & Stay Warm",
      "D": "You hold boundaries well; skipping long justifications prevents old parent-child loops.",
      "S": "\"Warm heart, brief boundary, zero courtroom defense.\"",
      "L": [
        "Set predictable call times you genuinely enjoy.",
        "Thank them for caring without adopting every suggestion.",
        "Celebrate calm, drama-free visits."
      ]
    },
    "ko": {
      "T": "성인 독립 성장 중 — 구구절절한 설득만 줄이고 따뜻함은 유지하세요",
      "D": "건강한 경계 감각이 자라고 있습니다. 긴 설득만 덜어내면 훨씬 평온해집니다.",
      "S": "\"마음은 따뜻하게, 선은 짧게, 법정 변론 같은 해명은 생략한다.\"",
      "L": [
        "내가 진심으로 반갑게 통화할 수 있는 고정 시간을 정해 보세요.",
        "조언을 다 따르지 않아도 \"생각해 주셔서 감사해요\"로 따뜻하게 받으세요.",
        "평온하게 마친 만남을 스스로 칭찬해 주세요."
      ]
    },
    "zh": {
      "T": "稳步成长的独立期 — 少作长篇解释，保持温暖简短",
      "D": "你已经能立住多数边界；省去冗长自证，就能彻底告别过去那套亲子拉扯。",
      "S": "“心里有暖意，表达有分寸，不用像上法庭一样为自己辩护。”",
      "L": [
        "约定双方都轻松愉快的固定通话频率。",
        "感谢关心，但不必照单全收每一条建议。",
        "肯定每一次平和不内耗的家庭见面。"
      ]
    },
    "ja": {
      "T": "自立の成長期 — 長い言い訳を省き、短く温かく保つ",
      "D": "良い境界線が引けています。長い正当化を手放せば古い親子パターンを防げます。",
      "S": "「心は温かく、線は短く、法廷のような弁明はゼロで。」",
      "L": [
        "互いに心地よい頻度・時間帯の通話リズムを保つ。",
        "心配への感謝は伝えつつ、すべての助言を採用する必要はない。",
        "トラブルなく穏やかに過ごせた帰省や通話を素直に喜ぶ。"
      ]
    },
    "de": {
      "T": "Wachsende Eigenständigkeit — Kurz erklären & warm bleiben",
      "D": "Du hältst Grenzen gut; auf lange Rechtfertigungen zu verzichten verhindert alte Muster.",
      "S": "„Warmes Herz, kurze Grenze, keine Verteidigungsrede.“",
      "L": [
        "Verlässliche Telefonzeiten wählen, auf die du dich wirklich freust.",
        "Für Anteilnahme danken, ohne jeden Tipp umzusetzen.",
        "Ruhige Besuche bewusst wertschätzen."
      ]
    },
    "fr": {
      "T": "Autonomie en croissance — Gardez vos explications courtes et chaleureuses",
      "D": "Vous posez déjà de bonnes limites ; renoncer aux longues justifications coupe court aux anciens réflexes.",
      "S": "« Cœur chaud, limite brève, zéro plaidoirie défensive. »",
      "L": [
        "Fixez des moments d’appel réguliers qui vous conviennent.",
        "Remerciez pour leur sollicitude sans adopter chaque conseil.",
        "Savourez les visites calmes et sereines."
      ]
    },
    "es": {
      "T": "Fricción intermedia — Acorta llamadas y elige temas seguros de charla",
      "D": "Hay cariño real, pero aún cuesta cerrar rápido cuando la conversación gira hacia críticas o preocupaciones.",
      "S": "\"Gracias por preocuparte, mamá/papá; yo me ocupo de eso con calma. Cuéntame mejor cómo salió tu cita médica.\"",
      "L": [
        "Llama tú en un momento acotado (\"te saludo 10 min antes de salir a caminar\") para marcar duración.",
        "Ten 2 temas positivos listos en mente para redirigir charlas repetitivas.",
        "Tolera el silencio breve tras poner un límite sin rellenarlo con excusas."
      ]
    },
    "pt": {
      "T": "Atrito moderado — Encurte ligações e conduza assuntos seguros",
      "D": "Há afeto claro, mas ainda falta agilidade para fechar a porta quando surgem cobranças ou opiniões duras.",
      "S": "\"Obrigado pelo cuidado! Esse ponto já está bem encaminhado comigo. Me conta como foi sua semana aí.\"",
      "L": [
        "Ligue em janela curta (\"oi rapidinho de 10 min antes de sair\") para já existir hora natural de encerrar.",
        "Leve 2 assuntos leves prontos para puxar quando o papo emperrar.",
        "Aguente 3 segundos de silêncio após um limite sem preencher com desculpas."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy Differentiated Adulthood — Connected & Independent",
      "D": "You honor your parents while calmly steering your own adult life.",
      "S": "\"Love grows stronger when both adults have room to breathe.\"",
      "L": [
        "Keep nurturing joyful shared moments.",
        "Maintain clear visit & communication rhythms.",
        "Model respectful boundaries for the next generation."
      ]
    },
    "ko": {
      "T": "성숙한 성인 관계 — 애정과 독립이 아름답게 공존합니다",
      "D": "부모님을 존중하면서도 자신의 삶을 주체적으로 잘 이끌고 있습니다.",
      "S": "\"두 어른 모두 숨 쉴 공간이 있을 때 가족의 사랑은 더 단단해진다.\"",
      "L": [
        "즐거운 추억을 쌓는 대화를 계속 이어 가세요.",
        "편안한 연락·방문 리듬을 유지하세요.",
        "건강한 가족 경계의 좋은 본보기가 되어 주세요."
      ]
    },
    "zh": {
      "T": "健康分化的成年状态 — 亲厚而不失独立自我",
      "D": "你既尊重关爱父母，又能平静稳健地掌舵自己的人生。",
      "S": "“当两个成年人都有呼吸空间时，爱反而长得更深。”",
      "L": [
        "继续用心经营愉快的共同回忆。",
        "维持清晰舒适的探望与沟通节奏。",
        "也为身边的下一辈树立互相尊重的边界榜样。"
      ]
    },
    "ja": {
      "T": "健やかに自立した大人関係 — 繋がりと自由の両立",
      "D": "親を大切にしながら、自分自身の人生をしっかり舵取りできています。",
      "S": "「大人同士に呼吸の余白があるほど、愛は健やかに育つ。」",
      "L": [
        "楽しい共有時間をこれからも温かく育てる。",
        "心地よい連絡と訪問のペースを保つ。",
        "尊重し合う健やかな境界線を次の世代への手本にする。"
      ]
    },
    "de": {
      "T": "Reife, differenzierte Beziehung — Verbunden & eigenständig",
      "D": "Du achtest deine Eltern und steuerst ruhig dein eigenes Leben.",
      "S": "„Liebe wächst stärker, wenn beide Erwachsenen Luft zum Atmen haben.“",
      "L": [
        "Schöne gemeinsame Momente weiter pflegen.",
        "Klaren Besuchs- und Telefon-Rhythmus beibehalten.",
        "Respektvolle Grenzen vorleben."
      ]
    },
    "fr": {
      "T": "Maturité adulte différenciée — Relié et indépendant",
      "D": "Vous honorez vos parents tout en menant sereinement votre propre vie.",
      "S": "« L’affection grandit quand deux adultes gardent de l’espace pour respirer. »",
      "L": [
        "Continuez à nourrir de joyeux moments partagés.",
        "Maintenez des rythmes d’appel et de visite clairs.",
        "Montrez l’exemple de limites respectueuses."
      ]
    },
    "es": {
      "T": "Vínculo adulto respetuoso — Sostén la claridad con calidez",
      "D": "Existe buen respeto mutuo entre dos adultos. Sigue cuidando espacios propios sin perder cercanía.",
      "S": "\"Qué gusto saber de ti; te cuento el resumen de la semana.\"",
      "L": [
        "Mantén encuentros breves pero de buena calidad en lugar de visitas eternas por compromiso.",
        "Refuerza en voz alta cuando respeten un límite (\"agradecí mucho tu apoyo ayer\").",
        "Protege tus rutinas de descanso antes y después de visitas largas."
      ]
    },
    "pt": {
      "T": "Convivência adulta madura — Mantenha clareza e afeto",
      "D": "Existe respeito real pelo seu espaço adulto. Continue cultivando encontros leves e definidos.",
      "S": "\"Que bom falar com vocês; deixei a tarde livre só para tomarmos um café juntos.\"",
      "L": [
        "Prefira encontros mais curtos e gostosos a visitas longas por obrigação.",
        "Reconheça quando respeitarem sua escolha (\"valeu por confiar no meu passo\").",
        "Respeite seu descanso antes e depois de encontros em família."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_parent_boundary_v1";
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
      window.gtag('event', "parent_boundary_plan_complete", {
        tool_slug: "parent-adult-child-boundary-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/parent-adult-child-boundary-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "parent-adult-child-boundary-plan",
        filename: "dopabrain-parent-adult-child-boundary-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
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
