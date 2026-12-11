/* Adult Friendship Drift & Warm Reconnection Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Adult Friendship Drift & Warm Reconnection Planner | DopaBrain",
    "metaDesc": "Want to reach out to an old friend you haven’t texted in 8 months, yet stuck in guilt over waiting so long? Audit 5 reconnection myths locally and copy a zero-pressure warm message.",
    "kicker": "ADULT FRIENDSHIPS • ZERO-AWKWARDNESS RECONNECT",
    "heroTitle": "Adult Friendship Drift & Warm Reconnection Planner",
    "heroLead": "Want to reach out to an old friend you haven’t texted in 8 months, yet stuck in guilt over waiting so long? Audit 5 reconnection myths locally and copy a zero-pressure warm message.",
    "chip1": "5 Reconnect Myths",
    "chip2": "Warm 2-Line Texts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS HOLDING BACK YOUR TEXT (1 = EASY, 5 = HOLDING BACK)",
    "step1Title": "What makes reaching back out feel harder than it actually is?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Name/initial of 1 friend + the tiny thing that reminded me of them today (100% local):",
    "ctaBtn": "Draft My Zero-Pressure Reconnect Plan",
    "resultBadge": "STEP 2 • YOUR WARM ADULT-FRIENDSHIP RECONNECT KIT",
    "noteTitle": "Friend & Warm Memory Spark",
    "meterLabel": "Reconnection Readiness",
    "scriptTitle": "Zero-Pressure 2-Line \"Thinking of You\" Text",
    "stepsTitle": "3 Research-Backed Truths About Reaching Out",
    "stickyTitle": "Curious how your attachment style shapes adult friendships?",
    "stickySub": "Take the free Attachment Style Test next",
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
    "title": "멀어진 어른 친구 관계 회복 & 어색함 없는 연락 플래너 | DopaBrain",
    "metaDesc": "8개월 넘게 연락 못 한 소중한 친구가 떠오르는데 너무 오래돼서 어색할까 봐 망설여지나요? 5가지 재연결 오해를 풀고 부담 없는 따뜻한 첫 안부 문장을 만들어 보세요.",
    "kicker": "멀어진 친구 다시 연락 · 어색함 없는 안부 플래너",
    "heroTitle": "멀어진 어른 친구 관계 회복 & 어색함 없는 연락 플래너",
    "heroLead": "8개월 넘게 연락 못 한 소중한 친구가 떠오르는데 너무 오래돼서 어색할까 봐 망설여지나요? 5가지 재연결 오해를 풀고 부담 없는 따뜻한 첫 안부 문장을 만들어 보세요.",
    "chip1": "5가지 연락 오해",
    "chip2": "부담 없는 2줄 안부",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연락 버튼을 누르지 못하게 막는 생각 점검 (1 = 가벼움, 5 = 강함)",
    "step1Title": "오랜만에 안부를 건네는 일이 유독 어렵게 느껴지는 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 문득 떠오른 친구 이니셜 1명 + 오늘 그 친구가 생각난 소소한 계기 (100% 로컬):",
    "ctaBtn": "어색함 없는 따뜻한 안부 멘트 보기",
    "resultBadge": "2단계 • 부담 없는 어른 친구 재연결 키트",
    "noteTitle": "떠오른 친구와 따뜻한 기억 한 조각",
    "meterLabel": "재연결 용기·편안함 지수",
    "scriptTitle": "답장 부담 0% 따뜻한 2줄 안부 문장",
    "stepsTitle": "연구가 증명한 오래된 친구 연락의 3가지 진실",
    "stickyTitle": "나의 애착 성향이 어른 친구 관계와 거리감에 어떤 영향을 주는지 알아볼까요?",
    "stickySub": "무료 애착 유형 테스트로 관계 소통 패턴 확인하기",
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
    "title": "渐行渐远老友破冰重连与零压力问候规划器 | DopaBrain",
    "heroTitle": "渐行渐远老友破冰重连与零压力问候规划器",
    "heroLead": "心里还念着八个月没聊的老朋友，一打开对话框却内疚到不敢点发送？本地排查5大阻碍发消息的错觉，复制一句“无需立刻长聊”的温柔2行问候。",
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
    "metaDesc": "想起一位8个多月没联系的老友，却总因为“太久没说话怕尴尬”迟迟没发微信？本地打破5大社交错觉，一键复制不逼对方秒回的暖心2句问候。",
    "kicker": "成年人友谊 • 零尴尬老友破冰重连规划",
    "chip1": "5大联络误区",
    "chip2": "无压2句问候",
    "step1Badge": "第 1 步 • 排查迟迟不敢发出那条消息的心结（1 = 坦然，5 = 卡顿难安）",
    "step1Title": "是什么把一句原本很简单的问候变得像考试一样沉重？",
    "step1Sub": "全部感想与朋友备注100%留在本地浏览器，尊重彼此隐私。",
    "inputLabel": "选填：突然想起的一位老友代号 + 今天让他/她浮现在你脑海里的一件小事（100%本地）：",
    "ctaBtn": "生成我的零压力重连问候文案",
    "resultBadge": "第 2 步 • 你的成年人老友温暖重连卡片",
    "noteTitle": "想联系的友人与暖心触发记忆",
    "meterLabel": "发消息重连勇气度",
    "scriptTitle": "回不回都没压力的 2 句“刚刚想起你”短信",
    "stepsTitle": "心理学研究揭开的3个关于突然问候老友的温暖真相",
    "stickyTitle": "好奇自己的依恋类型在平时怎么悄悄影响成年人交友距离吗？",
    "stickySub": "体验免费依恋类型测试洞悉互动模式",
    "stickyBtn": "依恋测试 →"
  },
  "ja": {
    "title": "疎遠になった大人の友情修復＆気まずさゼロ連絡プランナー | DopaBrain",
    "heroTitle": "疎遠な友人への再連絡＆温かな関係修復プラン",
    "heroLead": "久々に会いたい友人が頭に浮かぶのに「いまさら連絡して迷惑かも」と送信ボタンで止まっていませんか？5つの誤解をローカル点検し、相手が気楽に微笑む2行文を作ります。",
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
    "metaDesc": "8ヶ月以上連絡できていない大切な友人を思い出したのに、間が空きすぎて送りづらく感じていませんか？5つの思い込みをローカルで解き、返信催促ゼロの2行メッセージを作ります。",
    "kicker": "大人の友人関係 • 気まずさゼロの再連絡",
    "chip1": "5つの連絡誤解",
    "chip2": "負担ゼロ2行挨拶",
    "step1Badge": "STEP 1 • 送信ボタンを止めている心理ブレーキを評価（1 = 軽い、5 = 重い）",
    "step1Title": "久しぶりの「元気？」を送るだけなのに難しく感じさせる思い込みは何ですか？",
    "step1Sub": "入力内容や友人のメモはブラウザ内にのみ保存され、外部には送信されません。",
    "inputLabel": "任意：思い浮かんだ友人のイニシャル1名＋今日思い出したちょっとしたきっかけ（100% ローカル）：",
    "ctaBtn": "気負わない再連絡メッセージを作る",
    "resultBadge": "STEP 2 • 大人の友情を温め直す再接続キット",
    "noteTitle": "思い浮かんだ友人と小さな記憶",
    "meterLabel": "再連絡の踏み出しやすさ",
    "scriptTitle": "返信プレッシャー0%の「ふと思い出したよ」2行メッセージ",
    "stepsTitle": "心理学研究が証明した「久しぶりの連絡」にまつわる3つの真実",
    "stickyTitle": "自分の愛着スタイルが大人の友人距離感にどう影響するか見てみますか？",
    "stickySub": "無料の愛着スタイル診断へ",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Plan para Retomar Contacto con Amistades sin Incomodidad | DopaBrain",
    "metaDesc": "¿Quieres escribir a una amistad a la que hace 8 meses no contactas pero te frena la culpa de haber tardado? Audita 5 mitos y copia un mensaje amable en 2 líneas.",
    "kicker": "AMISTADES ADULTAS • RECONECTAR SIN INCOMODIDAD",
    "heroTitle": "Plan para Retomar el Contacto con una Amistad sin Presión",
    "heroLead": "¿Quieres saludar a un amigo tras meses sin hablar pero te frena el \"qué pensará\"? Desmonta 5 mitos frecuentes y copia un mensaje cálido sin compromisos.",
    "chip1": "5 Mitos de distancia",
    "chip2": "Textos en 2 líneas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE QUÉ FRENA ESE MENSAJE (1 = FÁCIL, 5 = ME FRENA MUCHO)",
    "step1Title": "¿Qué vuelve escribir después de un tiempo más difícil de lo que realmente es?",
    "step1Sub": "Tus datos permanecen 100% en tu navegador.",
    "inputLabel": "Opcional: Inicial o nombre de 1 amistad + el pequeño detalle que me recordó a ella hoy:",
    "ctaBtn": "Redactar mi mensaje sin presión",
    "resultBadge": "PASO 2 • TU KIT CÁLIDO PARA RECONECTAR",
    "noteTitle": "Amistad y chispa del recuerdo",
    "meterLabel": "Disposición para reconectar",
    "scriptTitle": "Mensaje breve sin presión (\"pensaba en ti\")",
    "stepsTitle": "3 verdades respaldadas por estudios sobre escribir primero",
    "stickyTitle": "¿Te intriga cómo influye tu estilo de apego en tus amistades adultas?",
    "stickySub": "Haz gratis el Test de Estilo de Apego",
    "stickyBtn": "Test de apego →",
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
    "title": "Plano para Retomar Amizades Distantes sem Climão | DopaBrain",
    "metaDesc": "Quer mandar oi para um amigo com quem não fala há meses, mas trava por culpa da demora? Desmonte 5 mitos e copie uma mensagem leve de 2 linhas.",
    "kicker": "AMIZADES NA VIDA ADULTA • RECONECTAR SEM PRESSÃO",
    "heroTitle": "Plano para Retomar Contato com Amizades sem Climão",
    "heroLead": "Com vontade de falar com um amigo antigo após meses longe, mas travado pela culpa? Avalie 5 mitos locais e envie um oi leve e sem cobrança.",
    "chip1": "5 Mitos da distância",
    "chip2": "Mensagens de 2 linhas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • VEJA O QUE SEGURA SUA MENSAGEM (1 = FÁCIL, 5 = TRAVANDO)",
    "step1Title": "O que faz mandar mensagem após um tempo parecer mais difícil do que é?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador.",
    "inputLabel": "Opcional: Nome ou inicial de 1 amigo + o detalhe pequeno que lembrou vocês hoje:",
    "ctaBtn": "Gerar meu plano leve de reaproximação",
    "resultBadge": "PASSO 2 • SEU KIT AFETUOSO DE RECONEXÃO",
    "noteTitle": "Amigo e faísca de lembrança",
    "meterLabel": "Prontidão para reconectar",
    "scriptTitle": "Texto de 2 linhas sem cobrança (\"lembrei de você\")",
    "stepsTitle": "3 verdades comprovadas sobre dar o primeiro oi",
    "stickyTitle": "Curioso sobre como seu estilo de apego molda suas amizades?",
    "stickySub": "Faça o Teste gratuito de Estilo de Apego",
    "stickyBtn": "Teste de apego →",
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
    "title": "Freundschaften auffrischen: Entspannte Wiederaufnahme | DopaBrain",
    "heroTitle": "Freundschafts-Drift stoppen & warm wieder melden",
    "heroLead": "Ein lieber Mensch fehlt dir seit Monaten, aber nach so langer Pause wirkt jede Nachricht seltsam? Prüfe 5 typische Irrtümer lokal für ein druckfreies 2-Satz-„Hallo“.",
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
    "metaDesc": "Du denkst an einen alten Freund nach 8 Monaten Funkstille, fühlst dich aber schuldig? Prüfe 5 Kontakthemmungs-Mythen lokal & kopiere eine leichte 2-Zeilen-Nachricht.",
    "kicker": "ERWACHSENEN-FREUNDSCHAFT • LEICHTES WIEDERANKNÜPFEN",
    "chip1": "5 Kontakt-Mythen",
    "chip2": "Leichte 2-Zeiler",
    "step1Badge": "SCHRITT 1 • WARUM DU DIE NACHRICHT NOCH ZURÜCKHÄLTST (1 = LEICHT, 5 = SCHWER)",
    "step1Title": "Was lässt ein simples „Wie geht’s dir?“ nach längerer Pause so schwer wirken?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Initialen eines Freundes + die Kleinigkeit, die mich heute erinnerte (100 % lokal):",
    "ctaBtn": "Meine leichte „Hallo“-Nachricht entwerfen",
    "resultBadge": "SCHRITT 2 • DEIN WARMES FREUNDSCHAFTS-RECONNECT-KIT",
    "noteTitle": "Erinnerter Freund & warmer Funke",
    "meterLabel": "Leichtigkeit zum Melden",
    "scriptTitle": "Druckfreie 2-Zeilen-„Musste an dich denken“-Nachricht",
    "stepsTitle": "3 erforschte Wahrheiten über unerwartete Nachrichten",
    "stickyTitle": "Neugierig, wie dein Bindungsstil deine Freundschaften mitprägt?",
    "stickySub": "Kostenlosen Bindungstyp-Test starten",
    "stickyBtn": "Bindungstest →"
  },
  "fr": {
    "title": "Retisser une Amitié Éloignée sans Gêne ni Pression | DopaBrain",
    "heroTitle": "Réparer la Distance Amicale & Reprise en Douceur",
    "heroLead": "Un ami vous manque après des mois sans nouvelles, mais le silence semble trop épais ? Déjouez 5 idées reçues en local pour envoyer un simple mot chaleureux sans attente.",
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
    "metaDesc": "Envie d’écrire à un vieil ami après 8 mois de silence mais bloqué par la culpabilité ? Démystifiez 5 freins en local et copiez un petit mot léger en 2 lignes.",
    "kicker": "AMITIÉS D’ADULTES • REPRENDRE CONTACT DOUCEMENT",
    "chip1": "5 mythes sociaux",
    "chip2": "Texte léger 2 lignes",
    "step1Badge": "ÉTAPE 1 • CE QUI FREINE VOTRE MESSAGE (1 = FACILE, 5 = BLOQUÉ)",
    "step1Title": "Qu’est-ce qui rend un simple « je pensais à toi » plus lourd qu’il ne l’est ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Prénom/initiales d’un ami + le petit clin d’œil qui vous l’a rappelé (100 % local) :",
    "ctaBtn": "Préparer mon message sans pression",
    "resultBadge": "ÉTAPE 2 • VOTRE KIT DE RECONNEXION CHALEUREUX",
    "noteTitle": "Ami & étincelle du souvenir",
    "meterLabel": "Élan de reprise de contact",
    "scriptTitle": "Message léger en 2 lignes « aucune urgence à répondre »",
    "stepsTitle": "3 vérités scientifiques sur le bonheur de recevoir des nouvelles",
    "stickyTitle": "Curieux de voir comment votre style d’attachement influence vos amitiés ?",
    "stickySub": "Faire le test gratuit Style d’Attachement",
    "stickyBtn": "Test Attachement →"
  },
  "ru": {
    "title": "План тёплого возвращения старой дружбы | DopaBrain",
    "heroTitle": "План тёплого возвращения старой дружбы",
    "heroLead": "Отпустите неловкость паузы и напишите тёплое сообщение в 2 строки без давления.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फ्रेंडशिप ड्रिफ्ट व रीकनेक्ट प्लानर | DopaBrain",
    "heroTitle": "फ्रेंडशिप ड्रिफ्ट व रीकनेक्ट प्लानर",
    "heroLead": "लंबे समय बाद मैसेज करने की झिझक छोड़ें और बिना दबाव का 2-लाइन संदेश भेजें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Sambung Kembali Pertemanan Lama | DopaBrain",
    "heroTitle": "Perencana Sambung Kembali Pertemanan Lama",
    "heroLead": "Lepas rasa canggung lama tidak chat dan kirim sapaan hangat 2 baris tanpa beban.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Eski Arkadaşla Yeniden Bağ Kurma Planı | DopaBrain",
    "heroTitle": "Eski Arkadaşla Yeniden Bağ Kurma Planı",
    "heroLead": "Uzun sessizlik suçluluğunu bırakın ve baskısız sıcak 2 satırlık mesaj gönderin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "too_late_guilt",
    "en": "Delayed-Reply Shame — Thinking \"it’s been too long, they’re probably annoyed with me\"",
    "ko": "늦은 연락 죄책감 — \"너무 오래 잠수 타서 분명 서운하거나 화났을 거야\"라고 단정함",
    "zh": "“太久没联系肯定生气了吧”罪责错觉——误以为沉默几个月代表对方怨你冷漠",
    "ja": "「遅すぎた」罪悪感——連絡が途絶えて半年経ったから相手は怒っているはずと思い込む",
    "de": "Spät-Scham: „Es ist zu lange her — die Person ist sicher enttäuscht von mir“",
    "fr": "Honte du retard : croire qu’après tant de mois sans nouvelles, l’autre vous en veut",
    "es": "Vergüenza por la demora — Pensar \"ya pasó demasiado tiempo, seguro le molesta\"",
    "pt": "Vergonha pela demora — Achar que \"passou tempo demais e a pessoa está chateada\""
  },
  {
    "id": "underestimate_joy",
    "en": "Underestimating Warmth — Assuming a quick check-in will feel intrusive or unwelcome",
    "ko": "반가움 과소평가 — 내 짧은 안부가 상대에게 귀찮거나 뜬금없을 거라 과소평가함",
    "zh": "低估对方收到问候的惊喜度——总担心突然发一条短消息显得很突兀打扰人",
    "ja": "喜ばれ方の過小評価——突然の短いメッセージは迷惑や唐突に映るだろうと遠慮する",
    "de": "Wärme unterschätzen: denken, ein kurzes Hallo wirke aufdringlich oder unerwünscht",
    "fr": "Sous-estimer la joie de l’autre : penser qu’un bref coucou va déranger",
    "es": "Subestimar la alegría ajena — Asumir que un saludo breve parecerá molesto o intrusivo",
    "pt": "Subestimar o carinho — Presumir que um oi rápido vai incomodar ou soar estranho"
  },
  {
    "id": "big_catchup_pressure",
    "en": "All-or-Nothing Catch-Up — Thinking you must schedule a 3-hour dinner instead of a 2-line text",
    "ko": "거창한 약속 부담 — 짧은 톡이 아니라 꼭 몇 시간짜리 저녁 약속을 잡아야 할 것 같음",
    "zh": "“要么约大餐长聊三小时、要么别联系”的全有全无包袱——不敢只发两句小问候",
    "ja": "「久々なら3時間ご飯に行かないと」という完璧主義——2行だけの連絡を軽く見すぎる",
    "de": "Entweder-3-Stunden-Treffen-oder-nichts-Druck statt einer schlichten 2-Satz-Nachricht",
    "fr": "Tout ou rien : croire qu’il faut bloquer un dîner de 3h plutôt qu’un texte de 2 lignes",
    "es": "Presión de \"ponerse al día\" — Creer que debes pactar cena de 3 horas en vez de 2 líneas",
    "pt": "Pressão do \"tudo ou nada\" — Achar que precisa marcar jantar longo em vez de mandar 2 linhas"
  },
  {
    "id": "life_stage_gap",
    "en": "Different Life Seasons — Feeling unsure what to talk about after job, city, or family changes",
    "ko": "생활 환경 변화 — 직장·거주지·가정 환경이 달라져 공통 화제가 없을까 봐 망설임",
    "zh": "人生步调错位慌张——换了城市、岗位或步入家庭后，怕彼此早就聊不到一块儿",
    "ja": "ライフステージのズレ不安——仕事や住む街、家族構成が変わって話が合うか迷う",
    "de": "Verschiedene Lebensphasen: Sorge, nach Umzug oder Jobwechsel kein gemeinsames Thema zu haben",
    "fr": "Décalage de vie : craindre de ne plus rien avoir à se dire après un changement de cap",
    "es": "Etapas de vida distintas — No saber de qué hablar tras cambios de ciudad, empleo o familia",
    "pt": "Fases de vida diferentes — Insegurança sobre assunto após mudanças de trabalho ou rotina"
  },
  {
    "id": "scorekeeping_fear",
    "en": "Who-Texted-Last Math — Waiting for them to reach out first out of quiet insecurity",
    "ko": "먼저 연락 눈치 — \"저번에도 내가 먼저 했으니까\"라며 서로 기다리다 멀어짐",
    "zh": "暗暗计算谁先主动——默默想着“上次明明是我先约的”，于是彼此越拖越远",
    "ja": "「前回は自分から誘った」という貸し借り勘定——相手からの連絡待ちで疎遠になる",
    "de": "Wer-hat-zuletzt-geschrieben-Rechnen statt aus echtem Impuls zu schreiben",
    "fr": "Comptes d’apothicaire : attendre que l’autre écrive en premier par fierté ou doute",
    "es": "Contabilidad de quién escribió último — Esperar que dé el primer paso por inseguridad",
    "pt": "Placar de quem chamou por último — Esperar o outro chamar por insegurança quieta"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Overthinking the Awkwardness — Send the 2-Line \"No-Reply-Needed\" Text Today",
      "D": "A landmark study by Peggy Liu et al. (2022, Journal of Personality and Social Psychology) found that people systematically UNDERESTIMATE how deeply delighted old friends feel when receiving an unexpected brief check-in—especially after long gaps!",
      "S": "\"Hey [Name]! I just saw [tiny reminder] and immediately thought of you—no rush to reply at all, just hoping life is treating you gently lately!\"",
      "L": [
        "Drop the heavy apology (\"so sorry I’m a terrible friend\")—start directly with warmth and the memory.",
        "Add \"no pressure to reply right away\" so it feels like a gift rather than a chore.",
        "Hit send within 60 seconds before perfectionism edits it into silence."
      ]
    },
    "ko": {
      "T": "어색함 과대평가 — 오늘 바로 \"답장 부담 0%\" 2줄 안부부터 가볍게 보내 보세요",
      "D": "미국 심리학회지(Liu et al., 2022) 연구에 따르면 우리는 오랜만에 건네는 짧은 안부를 상대방이 얼마나 크게 반가워하는지 늘 과소평가합니다. 특히 연락 공백이 길수록 뜻밖의 짧은 안부가 주는 기쁨은 더 큽니다.",
      "S": "\"[이름]아! 오늘 우연히 [소소한 계기] 보다가 문득 네 생각나서 톡 남겨. 바쁘면 답장 천천히 해도 괜찮아, 요즘 별일 없이 잘 지내지?\"",
      "L": [
        "\"연락 못 해서 진짜 미안해, 나쁜 친구지\" 같은 무거운 사과 대신 따뜻한 안부로 바로 시작하세요.",
        "\"답장 천천히 해도 돼\" 한 줄을 덧붙이면 숙제가 아닌 반가운 선물처럼 느껴집니다.",
        "완벽하게 고치려다 지우기 전에 60초 안에 가볍게 전송 버튼을 눌러 보세요."
      ]
    },
    "zh": {
      "T": "脑内戏把尴尬放大十倍——今天就发一句“不用着急回”的两行问候",
      "D": "Peggy Liu团队2022年发表在《人格与社会心理学期刊》的经典研究证实：人们会系统性地低估久未联络的老友收到突然问候时的开心程度——隔得越久越惊喜！",
      "S": "“Hi [名字]！刚才路过/看到[小事]一下子就想起你了——不用急着回复也没关系，只是单纯希望你最近一切都顺顺利利、善待自己！”",
      "L": [
        "拿掉沉重开场道歉（别再写“对不起我真是太不称职的朋友”），直接从暖意和刚想到对方的事切入",
        "尾巴加一句“不用马上回，忙完再说”，让消息像一份礼物而不是催债任务",
        "在完美主义把草稿改死删掉之前，60秒内果断按发送！"
      ]
    },
    "ja": {
      "T": "気まずさの考えすぎ——今日「返信不要だよ」の2行挨拶を送る",
      "D": "Peggy Liuら（2022年・JPSP誌）の研究は、疎遠になった旧友が突然の短い連絡を受け取ったときどれほど深く喜ぶかを、送る側はいつも過小評価してしまうと証明しています。",
      "S": "「〇〇ちゃん、お疲れさま！さっき［小さなきっかけ］を見てふとあなたのことを思い出したよ。返信は全然急がないから、ただ最近元気で穏やかに過ごせてるといいなと思って！」",
      "L": [
        "重い謝罪（「ずっと連絡できなくてごめん…」）は省き、温かさと記憶のきっかけから始める",
        "「忙しかったら返事はいつでもいいよ」と添えて連絡を負担ではなくプレゼントにする",
        "完璧な文章を作ろうとして消す前に、60秒以内でそのまま送信ボタンを押す"
      ]
    },
    "de": {
      "T": "Peinlichkeit zergrübelt — Schick heute die druckfreie 2-Zeilen-Nachricht",
      "D": "Eine bekannte Studie von Peggy Liu et al. (2022, JPSP) zeigt: Menschen unterschätzen systematisch, wie sehr sich alte Freunde über ein unerwartetes kurzes „Ich hab an dich gedacht“ freuen — gerade nach langer Pause!",
      "S": "„Hey [Name]! Ich hab gerade [kleiner Anlass] gesehen und musste direkt an dich denken — gar kein Stress zu antworten, wollte nur hoffen, dass es dir gerade richtig gut geht!“",
      "L": [
        "Schwere Entschuldigung („Sorry, ich bin ein furchtbarer Freund“) weglassen — direkt mit Wärme starten",
        "„Kein Druck sofort zu antworten“ ergänzen, damit die Nachricht ein Geschenk statt eine Aufgabe ist",
        "Innerhalb von 60 Sekunden absenden, bevor Perfektionismus alles wieder zerredet"
      ]
    },
    "fr": {
      "T": "Gêne surestimée — Envoyez dès aujourd’hui le message léger en 2 lignes",
      "D": "L’étude de Peggy Liu et al. (2022, JPSP) démontre que l’on sous-estime systématiquement à quel point d’anciens amis sont ravis de recevoir un bref message inattendu, surtout après un long silence !",
      "S": "« Coucou [Prénom] ! Je viens de voir [petit clin d’œil] et j’ai tout de suite pensé à toi — aucune urgence à répondre, j’espère juste que la vie te traite doucement ces temps-ci ! »",
      "L": [
        "Supprimer les excuses pesantes (« pardon d’être nul en nouvelles ») et ouvrir droit sur la chaleur et le souvenir",
        "Ajouter « aucune pression pour répondre » pour en faire un cadeau et non une corvée",
        "Appuyer sur Envoyer en moins de 60 secondes avant de trop corriger et tout effacer"
      ]
    },
    "es": {
      "T": "Exceso de vueltas — Envía hoy un mensaje de 2 líneas \"sin apuro por responder\"",
      "D": "El estudio de Peggy Liu et al. (2022, JPSP) mostró que subestimamos sistemáticamente cuánto alegra a un viejo amigo recibir un mensaje breve inesperado — ¡especialmente tras mucho silencio!",
      "S": "\"¡Hola [Nombre]! Acabo de ver [detalle] y me acordé enseguida de ti — cero prisa en contestar, ¡solo esperaba que la vida te esté tratando bonito!\"",
      "L": [
        "Salta la disculpa pesada (\"perdón por ser tan mal amigo\") y abre directo con el recuerdo cordial.",
        "Añade \"sin prisa por responder\" para que llegue como regalo y no como tarea.",
        "Pulsa enviar en menos de 60 segundos antes de que el perfeccionismo te frene."
      ]
    },
    "pt": {
      "T": "Pensando demais no climão — Mande hoje o texto de 2 linhas \"sem pressa para responder\"",
      "D": "Pesquisa de Peggy Liu et al. (2022, JPSP) provou que subestimamos o quanto amigos antigos ficam felizes com um oi curto e inesperado — especialmente depois de bastante tempo sem falar.",
      "S": "\"Oi [Nome]! Acabei de ver [detalhe] e lembrei de você na hora — zero pressa para responder, só desejando que sua semana esteja leve!\"",
      "L": [
        "Pule o pedido de desculpa pesado (\"desculpa sumir\") e comece direto com afeto e a lembrança.",
        "Inclua \"sem pressão para responder rápido\" para soar presente, não cobrança.",
        "Aperte enviar em 60 segundos antes da autocrítica editar até apagar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Warm Intention Ready — Keep the First Step Tiny & Playful",
      "D": "You already value the friendship; lowering the bar from a huge catch-up call to a simple meme, photo, or 15-minute voice note makes reconnecting effortless.",
      "S": "\"Saw this and smiled thinking of our old laughs—would love a quick 15-min coffee or call sometime this month if you’re free!\"",
      "L": [
        "Send a tiny spark (photo, article, or shared joke) that takes 10 seconds to enjoy.",
        "Propose an easy low-stakes option (15-min walk or quick coffee) if they reply warmly.",
        "Repeat once a month for 1 friend you miss—micro-touches keep friendships alive for decades."
      ]
    },
    "ko": {
      "T": "따뜻한 마음 준비됨 — 거창한 약속 대신 사진·메모 1장으로 문을 여세요",
      "D": "마음은 이미 따뜻합니다. 거창한 저녁 약속 대신 15분 통화나 짧은 사진 한 장으로 문턱을 낮추면 자연스럽게 이어집니다.",
      "S": "\"이거 보다가 예전에 같이 웃던 생각나서 보내! 이번 달 중 편할 때 잠깐 커피나 짧은 통화 한 번 하자.\"",
      "L": [
        "10초 만에 웃을 수 있는 사진·기사·추억 한 조각으로 가볍게 말을 건네 보세요.",
        "상대가 반갑게 답하면 15분 산책이나 가벼운 커피 같은 낮은 문턱의 만남을 제안하세요.",
        "한 달에 딱 1명씩 떠오르는 친구에게 짧은 안부를 보내는 습관이 평생 인연을 지킵니다."
      ]
    },
    "zh": {
      "T": "暖心意愿已备妥——让第一次重连保持轻巧又好玩",
      "D": "你们的友情底色本来就很珍贵；把门槛从“约一顿正经长聊”降维成发张搞笑图或一句话，重连毫不费力。",
      "S": "“刚刷到这个想起以前咱俩笑惨的事——这月要是有空约15分钟散步或电话聊聊啊！”",
      "L": [
        "发一个对方10秒钟就能看懂开心一下的小引子（一张老图/短文章/共鸣梗）",
        "对方热络回应后，提议一个低心理负担的15分钟咖啡或散步选项",
        "每月挑1位想念的朋友这样轻触一次——微小问候足以让友情保鲜几十年"
      ]
    },
    "ja": {
      "T": "温かい意図は準備完了——最初の一歩をとことん軽く楽しくする",
      "D": "友情自体をすでに大切に思えています。「長い電話」ではなく写真1枚・一言からなら気楽に繋がれます。",
      "S": "「これ見て昔の笑い話を思い出して思わず送ったよ！今月どこかで15分だけお茶か通話できたら嬉しいな。」",
      "L": [
        "10秒で笑えたりほっこりできる小さな写真や話題のリンクを送ってみる",
        "相手から温かい返事が来たら「15分散歩か短いお茶」の軽い選択肢を提案する",
        "月に1回だけ思い出した友人1人にこのマイクロ連絡をする習慣を楽しむ"
      ]
    },
    "de": {
      "T": "Warme Absicht steht — Den ersten Impuls klein & spielerisch halten",
      "D": "Du schätzt die Freundschaft ohnehin; die Hürde von einem langen Treffen auf ein kleines Foto oder Memo zu senken macht es mühelos.",
      "S": "„Das hat mich eben an unsere alten Lacher erinnert — falls du diesen Monat Lust auf einen 15-Min-Kaffee oder kurzen Call hast, sag gern Bescheid!“",
      "L": [
        "Einen winzigen Funken (Foto, Artikel oder Insider-Witz) für 10 Sek. Freude senden",
        "Bei warmer Antwort ein lockeres 15-Min-Treffen oder kurzen Spaziergang vorschlagen",
        "Einmal im Monat einem geschätzten Menschen so ein Mikro-Signal schicken"
      ]
    },
    "fr": {
      "T": "Élan bienveillant prêt — Gardez ce premier pas léger et ludique",
      "D": "Cette amitié compte déjà pour vous ; baisser la barre d’un grand dîner à une simple photo ou note vocale rend la reprise fluide.",
      "S": "« J’ai vu ça et j’ai souri en repensant à nos vieux fous rires — si tu as 15 min pour un café ou appel ce mois-ci, fais-moi signe ! »",
      "L": [
        "Envoyer une petite étincelle (photo, article ou blague partagée) lisible en 10 secondes",
        "Si la réponse est chaleureuse, proposer une marche de 15 min ou un café express",
        "Renouveler ce micro-geste une fois par mois avec 1 ami qui vous manque"
      ]
    },
    "es": {
      "T": "Buena intención lista — Haz el primer paso chiquito y ligero",
      "D": "Ya valoras el vínculo; bajar la vara a un meme, foto o audio corto hace facilísimo retomar.",
      "S": "\"Vi esto y sonreí recordando nuestras charlas — si algún día de este mes te encaja un café o llamada de 15 min, ¡me encantaría!\"",
      "L": [
        "Manda una chispa breve (foto, enlace o chiste compartido) que se disfrute en 10 segundos.",
        "Propón algo sencillo (caminata corta o café de 15 min) si responde con entusiasmo.",
        "Repite una vez al mes con 1 amigo que extrañes: los microgestos mantienen amistades décadas."
      ]
    },
    "pt": {
      "T": "Boa intenção pronta — Deixe o primeiro passo leve e curto",
      "D": "Baixar a régua de um reencontro enorme para uma foto, meme ou áudio rápido destrava tudo.",
      "S": "\"Vi isso e ri lembrando da gente — se algum dia neste mês topar um café ou papo de 15 min, vai ser ótimo!\"",
      "L": [
        "Envie uma faísca leve (foto, piada ou artigo) que leve 10 segundos para curtir.",
        "Sugira algo simples (café de 15 min ou caminhada curta) se o retorno for caloroso.",
        "Repita 1 vez por mês com alguém de quem sinta saudade."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Generous Friendship Builder — Keep Spreading Warm Micro-Connections",
      "D": "Being the friend who reaches out warmly without keeping score is a rare superpower in adulthood.",
      "S": "\"Warm, unexpected check-ins are the quiet glue of lifelong friendship.\"",
      "L": [
        "Keep sending brief \"thought of you\" notes whenever a friend crosses your mind.",
        "Celebrate friendships that gracefully pick right back up after busy seasons.",
        "Enjoy the genuine warmth your outreach creates today."
      ]
    },
    "ko": {
      "T": "따뜻한 관계 리더 — 먼저 손 내미는 멋진 습관을 가지고 계십니다",
      "D": "계산하지 않고 먼저 따뜻한 안부를 건네는 능력은 어른의 삶에서 정말 귀한 힘입니다.",
      "S": "\"예상치 못한 따뜻한 안부 한 통이 오래가는 우정을 지키는 가장 큰 힘이다.\"",
      "L": [
        "친구가 문득 떠오른 그 순간 미루지 말고 바로 짧은 안부를 전하세요.",
        "바쁜 시기를 지나도 언제든 편하게 이어지는 성숙한 우정을 즐기세요.",
        "오늘 건넨 따뜻한 안부가 만들어낼 미소를 기대해 보세요."
      ]
    },
    "zh": {
      "T": "大方主动的友谊守护者——持续传递微小又真挚的温暖",
      "D": "不计较“谁先开口”而依然真诚维系情谊的人，在成年人的世界里格外珍贵罕见。",
      "S": "“温暖突然的‘刚想起你’，是一辈子友情最安静牢固的粘合剂。”",
      "L": [
        "只要脑海里突然掠过哪位朋友，就顺手发两句问候不犹豫",
        "大方赞美那些忙碌多年再次接上仍旧毫不费力的宝藏友谊",
        "尽情享受你今天主动递出的善意所换来的暖流"
      ]
    },
    "ja": {
      "T": "惜しみない友情の守り手——温かなマイクロ交流を続ける",
      "D": "損得勘定なしで先に手を差し伸べられるあなたは、大人の世界でとても貴重な存在です。",
      "S": "「ふいに届く『思い出したよ』の一言が、一生続く友情を静かに繋いでくれる。」",
      "L": [
        "友人が頭をよぎったその瞬間に迷わず短い「元気？」を送り続ける",
        "忙しさの合間でもすっと戻れる素晴らしい友情をこれからも喜ぶ",
        "今日あなたが届けた優しさが返ってくる温かさを味わう"
      ]
    },
    "de": {
      "T": "Großzügiger Freundschafts-Pfleger — weiter warme Impulse senden",
      "D": "Ohne Aufrechnen als Erste oder Erster herzlich zu schreiben ist im Erwachsenenleben eine seltene Superkraft.",
      "S": "„Kleine unerwartete Lebenszeichen sind der stille Kitt lebenslanger Freundschaften.“",
      "L": [
        "Weiter kurze „Hab an dich gedacht“-Nachrichten senden, sobald dir jemand einfällt",
        "Freundschaften feiern, die nach langen Pausen mühelos wieder anknüpfen",
        "Die ehrliche Wärme genießen, die dein Schritt heute auslöst"
      ]
    },
    "fr": {
      "T": "Passeur d’amitié généreux — cultivez ces micro-attentions",
      "D": "Être celui qui écrit chaleureusement sans tenir de comptes est un don précieux à l’âge adulte.",
      "S": "« Les petits messages inattendus sont le ciment discret des amitiés durables. »",
      "L": [
        "Continuer à écrire brièvement dès qu’un ami traverse votre esprit",
        "Célébrer ces amitiés qui reprennent exactement là où elles s’étaient posées",
        "Profiter de la vraie chaleur humaine que votre élan crée aujourd’hui"
      ]
    },
    "es": {
      "T": "Constructor generoso de vínculos — Sigue sembrando saludos breves",
      "D": "Ser quien saluda con calidez sin llevar marcador es una gran virtud en la vida adulta.",
      "S": "\"Un saludo cálido inesperado es el pegamento discreto de las amistades largas.\"",
      "L": [
        "Sigue enviando breves mensajes cuando alguien te venga a la mente.",
        "Disfruta amistades que retoman el hilo fácil tras épocas ocupadas.",
        "Comparte calidez genuina hoy."
      ]
    },
    "pt": {
      "T": "Construtor generoso de amizades — Siga espalhando ois afetuosos",
      "D": "Ser o amigo que chama sem medir placar é raro e valioso na vida adulta.",
      "S": "\"Lembranças leves e inesperadas são a cola silenciosa de amizades duradouras.\"",
      "L": [
        "Continue mandando mensagens curtas quando lembrar de alguém.",
        "Valorize amizades que retomam naturalmente após períodos corridos.",
        "Curta o calor real que você cria hoje."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_friendship_repair_v1";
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
      window.gtag('event', "friendship_repair_complete", {
        tool_slug: "friendship-drift-repair-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/friendship-drift-repair-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "friendship-drift-repair-planner",
        filename: "dopabrain-friendship-drift-repair-planner-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#22c55e",
        accent2: "#0ea5e9"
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
