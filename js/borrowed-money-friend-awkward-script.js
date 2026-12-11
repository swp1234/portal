/* Ask for Lent Money Back Without Ruining the Friendship
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Ask for Lent Money Back Without Ruining the Friendship | DopaBrain",
    "metaDesc": "Waiting weeks for a friend to pay back split dinner bills or a short-term loan—feeling silently resentful yet too awkward to text? Copy warm, zero-shame reminders locally.",
    "kicker": "RELATIONSHIP CLARITY • ASKING FOR LENT MONEY BACK WITHOUT AWKWARDNESS",
    "heroTitle": "Ask for Lent Money Back Without Ruining the Friendship",
    "heroLead": "Waiting weeks for a friend to pay back split dinner bills or a short-term loan—feeling silently resentful yet too awkward to text? Copy warm, zero-shame reminders locally.",
    "chip1": "5 Money-Awkward Loops",
    "chip2": "3-Stage Text Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR MONEY-REMINDER FRICTION (1 = CLEAR, 5 = STUCK)",
    "step1Title": "What makes sending a simple repayment reminder feel so uncomfortable?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The occasion/amount so your reminder stays casual and specific (100% local):",
    "ctaBtn": "Generate My Friendly Repayment Text",
    "resultBadge": "STEP 2 • YOUR ZERO-AWKWARDNESS REMINDER SCRIPT",
    "noteTitle": "Specific Item / Amount",
    "meterLabel": "Financial Boundary Clarity",
    "scriptTitle": "Casual, Zero-Shame Reminder Text (Copy & Send)",
    "stepsTitle": "3 Principles That Protect Both Your Wallet and Friendship",
    "stickyTitle": "Feeling lingering money or relationship stress right now?",
    "stickySub": "Take the free 2-Min Stress Check",
    "stickyBtn": "Stress Check →",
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
    "title": "친구·지인에게 빌려준 돈 어색하지 않게 돌려받는 정중한 3단계 문자 키트 | DopaBrain",
    "metaDesc": "더치페이 정산이나 빌려준 돈이 몇 주째 감감무소식인데 말 꺼내기 어색해서 속만 끓이고 계신가요? 우정을 해치지 않으면서 깔끔하게 정산받는 3단계 문자를 만드세요.",
    "kicker": "관계·금전 경계 · 친구·지인에게 빌려준 돈 어색하지 않게 돌려받는 3단계 문자 키트",
    "heroTitle": "친구·지인에게 빌려준 돈 어색하지 않게 돌려받는 정중한 3단계 문자 키트",
    "heroLead": "더치페이 정산이나 빌려준 돈이 몇 주째 감감무소식인데 말 꺼내기 어색해서 속만 끓이고 계신가요? 우정을 해치지 않으면서 깔끔하게 정산받는 3단계 문자를 만드세요.",
    "chip1": "5가지 정산 망설임",
    "chip2": "3단계 정산 문자",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 정산·상환 요청 망설임 점검 (1 = 편함, 5 = 매우 난감)",
    "step1Title": "당연히 받아야 할 돈을 달라고 말하기가 가장 어색한 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 정산할 내역이나 금액 메모 (자연스러운 문자용, 100% 로컬):",
    "ctaBtn": "어색하지 않은 정산 문자 보기",
    "resultBadge": "2단계 • 관계를 지키는 깔끔한 정산 프로토콜",
    "noteTitle": "정산 내역",
    "meterLabel": "금전 경계 명료도",
    "scriptTitle": "부담 없이 바로 보내는 정중한 정산 문자",
    "stepsTitle": "돈과 우정을 모두 지키는 3가지 정산 원칙",
    "stickyTitle": "금전·인간관계에서 쌓인 스트레스 부담을 가볍게 확인해 볼까요?",
    "stickySub": "무료 2분 스트레스 테스트 바로가기",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "向朋友温和讨回借款而不伤和气 | DopaBrain",
    "heroTitle": "向朋友温和讨回借款而不伤和气",
    "heroLead": "聚餐垫付或救急借款等了几周没下文，暗自委屈又怕发消息尴尬？在本地排查5大催款心理顾虑，一键生成轻松自然的温和提醒话术。",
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
    "metaDesc": "AA制饭钱或短期借款拖了几周还没还，心里别扭又不好意思开口？在本地生成零尴尬、有礼貌的催收短信话术。",
    "kicker": "关系边界 • 无尴尬温和收回朋友借款",
    "chip1": "5大开口顾虑",
    "chip2": "3步提醒话术",
    "step1Badge": "第 1 步 • 评估你开口提醒还钱时的心理阻力（1 = 坦然，5 = 极难开口）",
    "step1Title": "发一条普通的还款提醒时，最让你感到别扭的原因是什么？",
    "step1Sub": "全部评估与金额备注仅保存在本地浏览器，绝不外泄。",
    "inputLabel": "选填：聚会名目或大致金额，方便话术具体自然（100%本地）：",
    "ctaBtn": "生成我的零尴尬提醒话术",
    "resultBadge": "第 2 步 • 你的无压力友好提醒话术",
    "noteTitle": "具体名目 / 金额",
    "meterLabel": "财务边界清晰度",
    "scriptTitle": "轻松零羞愧催款短信（复制即可发送）",
    "stepsTitle": "既护住钱包又保住友情的3条原则",
    "stickyTitle": "是否正因金钱或人际琐事持续感到心累焦虑？",
    "stickySub": "做一次免费的2分钟压力状态自测",
    "stickyBtn": "压力测试 →"
  },
  "ja": {
    "title": "友達に貸したお金を気まずくならず返してもらう3行LINE | DopaBrain",
    "heroTitle": "友達に貸したお金を気まずくならず返してもらうキット",
    "heroLead": "割り勘の立て替えや一時貸付がそのままになっているのに言い出せない？5つの心理ブロックをローカルで整理し、明るく角の立たない精算メッセージを作成。",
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
    "metaDesc": "割り勘や立て替えが何週間も返ってこないのに、切り出すのが気まずくてモヤモヤしていませんか？友情を壊さずスマートに精算する文面をローカル作成。",
    "kicker": "人間関係の境界 • 気まずさゼロの立て替え精算キット",
    "chip1": "5つの遠慮ループ",
    "chip2": "3段階メッセージ",
    "step1Badge": "STEP 1 • 返済リマインドの言い出しづらさを確認（1 = 平気、5 = 気まずい）",
    "step1Title": "当然返してもらうべきお金なのに、なぜ連絡をためらってしまいますか？",
    "step1Sub": "回答や金額メモはブラウザ内だけに保存され、外部送信は一切ありません。",
    "inputLabel": "任意：何の立て替え・金額かのメモ（自然な文面用・100%ローカル）：",
    "ctaBtn": "気まずさゼロの精算文面を作る",
    "resultBadge": "STEP 2 • 角の立たないスマートな精算スクリプト",
    "noteTitle": "精算項目 / 金額メモ",
    "meterLabel": "金銭境界のクリアさ",
    "scriptTitle": "そのまま送れる明るく自然な精算LINE（コピー可）",
    "stepsTitle": "財布と友情の両方を守る3つのコツ",
    "stickyTitle": "お金や人間関係のモヤモヤでストレスが溜まっていませんか？",
    "stickySub": "無料の2分ストレスチェックを受ける",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Pedir Dinero Prestado de Vuelta sin Incomodidad | DopaBrain",
    "metaDesc": "¿Llevas semanas esperando que un amigo devuelva una cena compartida o un préstamo? Copia recordatorios amables sin vergüenza ni tensión en la amistad.",
    "kicker": "CLARIDAD EN AMISTAD • RECORDAR DINERO PRESTADO CON TACTO",
    "heroTitle": "Cómo Pedir Dinero Prestado sin Dañar la Amistad",
    "heroLead": "¿Llevas semanas esperando que un amigo te pague una cuenta compartida o un préstamo corto? Copia mensajes amables y directos sin rencor silencioso.",
    "chip1": "5 Fricciones de cobro",
    "chip2": "Guiones en 3 tonos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU INCOMODIDAD AL RECORDAR EL PAGO (1 = CLARO, 5 = BLOQUEADO)",
    "step1Title": "¿Qué hace tan incómodo enviar un simple recordatorio de pago?",
    "step1Sub": "Tus respuestas son 100% locales en tu navegador — nunca se envían datos personales.",
    "inputLabel": "Opcional: Motivo y monto para que el recordatorio salga natural y preciso (100% local):",
    "ctaBtn": "Generar mi mensaje amable de cobro",
    "resultBadge": "PASO 2 • TU GUION DE RECORDATORIO SIN INCOMODIDAD",
    "noteTitle": "Concepto y monto concreto",
    "meterLabel": "Claridad de límites financieros",
    "scriptTitle": "Mensaje ligero y sin reproches (copiar y enviar)",
    "stepsTitle": "3 principios para cuidar tanto tu bolsillo como la amistad",
    "stickyTitle": "¿Sientes estrés acumulado por temas de dinero o vínculos ahora mismo?",
    "stickySub": "Haz el Check-up rápido de Estrés en 2 minutos",
    "stickyBtn": "Test de estrés →",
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
    "title": "Cobrar Dinheiro Emprestado de Amigo sem Climão | DopaBrain",
    "metaDesc": "Esperando há semanas um amigo pagar uma conta dividida ou empréstimo rápido? Copie lembretes leves, claros e sem ressentimento silencioso.",
    "kicker": "CLAREZA NAS RELAÇÕES • COBRAR AMIGO SEM CONSTRANGIMENTO",
    "heroTitle": "Como Pedir Dinheiro Emprestado de Volta sem Climão",
    "heroLead": "Esperando há semanas um amigo acertar um racha ou empréstimo curto sem saber como mandar mensagem? Copie lembretes leves e diretos sem ferir a amizade.",
    "chip1": "5 Travas ao cobrar",
    "chip2": "Textos em 3 níveis",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE SEU DESCONFORTO AO COBRAR (1 = TRANQUILO, 5 = TRAVADO)",
    "step1Title": "O que torna enviar um simples lembrete de pagamento tão desconfortável?",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador — nada é enviado.",
    "inputLabel": "Opcional: Motivo e valor exato para deixar o lembrete leve e objetivo (100% local):",
    "ctaBtn": "Gerar minha mensagem leve de lembrete",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE LEMBRETE SEM CLIMÃO",
    "noteTitle": "Item e valor específico",
    "meterLabel": "Clareza nos limites financeiros",
    "scriptTitle": "Mensagem leve e sem culpa (copiar e enviar)",
    "stepsTitle": "3 princípios que protegem seu bolso e a amizade",
    "stickyTitle": "Sentindo estresse acumulado com dinheiro ou relações hoje?",
    "stickySub": "Faça o Check-up de Estresse gratuito em 2 min",
    "stickyBtn": "Check-up →",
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
    "title": "Verliehenes Geld von Freunden charmant zurückfordern | DopaBrain",
    "heroTitle": "Geld von Freunden ohne böses Blut zurückbitten",
    "heroLead": "Auslagen oder Leihgeld sind seit Wochen offen und du willst keinen Stress? Analysiere 5 Hemmschwellen lokal und kopiere lockere Zahlungs-Erinnerungen.",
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
    "metaDesc": "Wartest du seit Wochen auf geteilte Restaurantrechnungen oder kleines Leihgeld, traust dich aber kaum zu schreiben? Erstelle lockere, schamfreie Erinnerungen lokal.",
    "kicker": "BEZIEHUNGSKLARHEIT • GELD OHNE PEINLICHKEIT ZURÜCKBITTEN",
    "chip1": "5 Hemmschwellen",
    "chip2": "3-Stufen-Skripte",
    "step1Badge": "SCHRITT 1 • HEMMUNG BEIM ERINNERN PRÜFEN (1 = ENTSPANNT, 5 = BLOCKIERT)",
    "step1Title": "Was macht eine einfache Zahlungs-Erinnerung so unangenehm?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Anlass/Betrag, damit die Nachricht konkret & locker bleibt (100 % lokal):",
    "ctaBtn": "Freundlichen Erinnerungstext erstellen",
    "resultBadge": "SCHRITT 2 • DEIN UNVERKRAMPFTES ZAHLUNGS-SKRIPT",
    "noteTitle": "Konkreter Posten / Betrag",
    "meterLabel": "Finanzielle Klarheit",
    "scriptTitle": "Lockere, schamfreie Nachricht (Kopieren & Senden)",
    "stepsTitle": "3 Prinzipien, die Budget und Freundschaft zugleich schützen",
    "stickyTitle": "Zerrt unterschwelliger Geld- oder Beziehungsstress an deinen Nerven?",
    "stickySub": "Starte den kostenlosen 2-Min-Stresscheck",
    "stickyBtn": "Stresstest →"
  },
  "fr": {
    "title": "Réclamer de l’Argent Prêté à un Ami Sans Gêne | DopaBrain",
    "heroTitle": "Récupérer de l’Argent Prêté Sans Gâcher l’Amitié",
    "heroLead": "Une note avancée traîne depuis des semaines et le silence pèse ? Démêlez 5 blocages en local et copiez un SMS léger, précis et zéro malaise.",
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
    "metaDesc": "Une addition partagée ou un dépannage tarde depuis des semaines et vous n’osez pas relancer ? Générez en local des rappels légers et sans malaise.",
    "kicker": "CLARTÉ RELATIONNELLE • RELANCE D’ARGENT SANS GÊNE",
    "chip1": "5 freins courants",
    "chip2": "Scripts en 3 temps",
    "step1Badge": "ÉTAPE 1 • MESURER LA GÊNE DE RELANCE (1 = À L’AISE, 5 = BLOQUÉ)",
    "step1Title": "Qu’est-ce qui rend un simple rappel de remboursement si inconfortable ?",
    "step1Sub": "Vos réponses restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Occasion / montant pour garder un message simple et précis (100 % local) :",
    "ctaBtn": "Créer mon SMS de rappel amical",
    "resultBadge": "ÉTAPE 2 • VOTRE MESSAGE DE RELANCE SANS MALAISIE",
    "noteTitle": "Objet / Montant précis",
    "meterLabel": "Clarté financière",
    "scriptTitle": "Message léger avec lien de paiement (Copier & Envoyer)",
    "stepsTitle": "3 règles pour préserver à la fois votre budget et l’amitié",
    "stickyTitle": "Le stress d’argent ou relationnel pèse-t-il en ce moment ?",
    "stickySub": "Faites le bilan de stress gratuit en 2 min",
    "stickyBtn": "Test de stress →"
  },
  "ru": {
    "title": "Как вежливо напомнить другу о долге без неловкости | DopaBrain",
    "heroTitle": "Как вежливо напомнить другу о долге без неловкости",
    "heroLead": "Скопируйте лёгкие и корректные напоминания о возврате денег без вреда для дружбы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "दोस्त से उधार पैसे बिना झिझक वापस माँगने की स्क्रिप्ट | DopaBrain",
    "heroTitle": "दोस्त से उधार पैसे बिना झिझक वापस माँगने की स्क्रिप्ट",
    "heroLead": "दोस्ती बचाते हुए हल्के और विनम्र रिमाइंडर मैसेज लोकल तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Skrip Sopan Menagih Uang Pinjaman ke Teman | DopaBrain",
    "heroTitle": "Skrip Sopan Menagih Uang Pinjaman ke Teman",
    "heroLead": "Salin pengingat santai dan jelas untuk tagihan patungan tanpa merusak pertemanan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Arkadaştan Borç İstemeden Kırmayan Mesaj Kiti | DopaBrain",
    "heroTitle": "Arkadaştan Borç İstemeden Kırmayan Mesaj Kiti",
    "heroLead": "Arkadaşlığı bozmadan kibarca alacak ve hesap bölüşümü hatırlatma mesajları oluşturun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "petty_fear",
    "en": "Fear of Seeming \"Petty\" — Worrying a friendly reminder makes you look cheap or strict",
    "ko": "쪼잔해 보일까 봐 걱정 — 정산 문자를 보내면 인색해 보일까 봐 망설임",
    "zh": "怕显得“小气计较”——担心友好提醒一下就像斤斤计较",
    "ja": "「細かい人」と思われそう — 催促するとケチに見えるのではと不安",
    "de": "Angst, „kleinlich“ zu wirken — Sorge, wie ein Pfennigfuchser dazustehen",
    "fr": "Peur de paraître « radin » — Crainte qu’un rappel aimable passe pour de la mesquinerie",
    "es": "Miedo a parecer \"tacaño\" — Temer que un recordatorio amable dé imagen de mezquino",
    "pt": "Medo de parecer \"mão de vaca\" — Receio de que cobrar passe imagem mesquinha"
  },
  {
    "id": "silent_resentment",
    "en": "Silent Resentment Buildup — Saying nothing while quietly avoiding hanging out with them",
    "ko": "속앓이 누적 — 말은 못 하고 속으로 서운해하며 만남 자체를 피하게 됨",
    "zh": "默默憋成怨气——嘴上不说，心里却悄悄疏远不想再约对方",
    "ja": "無言のモヤモヤ蓄積 — 何も言えないまま相手と会うのを避け始める",
    "de": "Stiller Groll — Nichts sagen, aber Treffen innerlich meiden",
    "fr": "Rancœur silencieuse — Ne rien dire tout en évitant doucement les sorties",
    "es": "Rencor en silencio — No decir nada mientras evitas quedar con esa persona",
    "pt": "Ressentimento silencioso — Não falar nada e começar a evitar encontros"
  },
  {
    "id": "missing_payment_link",
    "en": "High Friction to Pay — Mentioning the debt without including your exact handle/bank details",
    "ko": "송금 정보 누락 — 계좌나 송금 링크 없이 말만 꺼내서 상대가 또 깜빡함",
    "zh": "转账阻力大——只提欠钱却没直接附收款码或账号，对方顺手又忘了",
    "ja": "送金情報の手間 — 金額だけ伝えて口座・Payリンクを書かず相手がまた忘れる",
    "de": "Hohe Reibung beim Zahlen — Schuld erwähnen ohne direkten Zahlungslink/IBAN",
    "fr": "Friction de paiement — Évoquer la somme sans joindre directement RIB/Paylib/Wero",
    "es": "Fricción para pagar — Mencionar la deuda sin incluir tu alias o datos bancarios exactos",
    "pt": "Atrito na hora de pagar — Lembrar o valor sem mandar logo sua chave Pix/conta"
  },
  {
    "id": "repeated_forgetting",
    "en": "Second-Reminder Awkwardness — They said \"I’ll send it tonight\" a week ago and forgot again",
    "ko": "재요청 난감함 — \"오늘 보낼게\" 해 놓고 일주일째 감감무소식임",
    "zh": "二次催促的尴尬——上次说“今晚就转”，过了一周又石沉大海",
    "ja": "2回目の気まずさ — 「今日送るね」から1週間経っても音沙汰がない",
    "de": "Zweite Erinnerung peinlich — Nach „Schick ich heute Abend“ passierte eine Woche nichts",
    "fr": "Malaise de 2e relance — « Je te fais ça ce soir » dit il y a huit jours et oublié",
    "es": "Incomodidad tras el segundo olvido — Dijo \"te lo paso hoy\" hace una semana y lo olvidó",
    "pt": "Climão no 2º lembrete — Disse \"mando hoje à noite\" há dias e esqueceu de novo"
  },
  {
    "id": "future_lending_guilt",
    "en": "Repeat Lending Trap — Struggling to say no when the same person asks to borrow again",
    "ko": "반복 대여 함정 — 이전 정산도 안 끝났는데 또 부탁할 때 거절하지 못함",
    "zh": "重复借钱陷阱——上一笔还没清，同一个人再来借时不好意思拒绝",
    "ja": "リピート貸出の罠 — 前回が未精算なのに同じ相手からまた頼まれ断れない",
    "de": "Wiederholungs-Falle — Schwer Nein sagen können, wenn dieselbe Person erneut fragt",
    "fr": "Piège du nouvel emprunt — Peine à refuser alors que le précédent n’est pas réglé",
    "es": "Trampa de préstamo repetido — Dificultad para decir no cuando vuelve a pedir dinero",
    "pt": "Armadilha de empréstimo repetido — Dificuldade em dizer não se pedir de novo"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Awkwardness — Send 1 Light, Matter-of-Fact Text With Exact Amount + Payment Handle",
      "D": "Nine times out of ten, friends genuinely forgot—and silent resentment harms a friendship far more than a casual, friction-free text with your exact payment link.",
      "S": "\"Hey [Name]! Hope your week is going great — quick nudge on the [$X] for [event/tickets] whenever you get a sec! Here’s my handle/info to make it easy: [Link/Details]. Thanks so much!\"",
      "L": [
        "Assume forgetfulness, not bad intent—keep tone warm, breezy, and short (2 lines max).",
        "Always include the exact amount AND your payment link/account in the same message to remove friction.",
        "If unpaid after 2 gentle nudges, offer a calm split option (\"Want to do half this Friday and half next?\") and pause future lending."
      ]
    },
    "ko": {
      "T": "말 꺼내기 매우 어색함 — 감정 빼고 \"가벼운 안부 + 금액 + 계좌\" 2줄로 바로 보내세요",
      "D": "열에 아홉은 진짜 깜빡했을 뿐입니다. 말 못 하고 서운해하는 것보다 계좌번호를 함께 적은 가벼운 2줄 문자가 우정을 훨씬 건강하게 지킵니다.",
      "S": "\"OO아 이번 주 잘 보내고 있지? 지난번 [모임/티켓] 정산 [금액]원 생각나서 편하게 보내려고 계좌 남겨 둬! [계좌번호] 시간 될 때 편히 보내줘~ 고마워!\"",
      "L": [
        "악의가 아니라 \"깜빡함\"을 전제로 짧고 밝게 2줄로 보내세요.",
        "상대가 다시 물어보지 않도록 금액과 계좌번호를 반드시 한 메시지에 함께 넣으세요.",
        "2번 안내 후에도 미뤄지면 \"이번 주 반, 다음 주 반 나눠서 편하게 보내도 돼\"로 구체적 일정을 잡으세요."
      ]
    },
    "zh": {
      "T": "开口阻力极高 — 去掉情绪铺垫，发送「轻快问候 + 明确金额 + 收款信息」2行短信",
      "D": "十有八九朋友只是忙忘了；闷在心里的怨气远比一条附带快捷收款方式的坦率短信更伤友情。",
      "S": "“嘿 [名字]！这周过得怎么样~ 想起上次 [活动/门票] AA 的 [金额]，怕你找起来麻烦我直接把收款号发这里：[信息]。有空顺手转一下就行，谢谢啦！”",
      "L": [
        "先预设对方是真忘了而非恶意赖账，保持语气轻快简短（不超过2行）。",
        "在同一条消息里同时写出准确金额和收款方式/账号，消除对方二次询问的门槛。",
        "温和提醒2次仍拖延的话，给出分期台阶（“要不这周五先一半、下周另一半？”）并暂停再借。"
      ]
    },
    "ja": {
      "T": "言い出しづらさ高 — 感情を抜いて「軽い挨拶＋金額＋送金先」の2行で送る",
      "D": "10人中9人は単なるうっかり忘れです。言わずに距離を置くより、送金リンク付きの軽い2行LINEのほうが友情を守ります。",
      "S": "「〇〇お疲れさま！この前の[食事/チケット]の立て替え分[金額]円、思い出したついでに口座/リンク置いとくね：[口座]。時間あるときで大丈夫だよー！」",
      "L": [
        "悪意ではなく単なる物忘れと仮定し、明るく短い2行以内で送る。",
        "「口座どこだっけ？」の手間を省くため、金額と送金先を必ず同じメッセージに入れる。",
        "2回送っても動かない場合は「半分ずつでも大丈夫だよ」と期限を区切り、次の貸出は控える。"
      ]
    },
    "de": {
      "T": "Hohe Hemmung — 1 leichte, sachliche 2-Zeiler-Nachricht mit Betrag + Zahlungslink",
      "D": "Meist haben Freunde es schlicht vergessen. Stiller Groll schadet der Freundschaft viel mehr als eine lockere Info samt direktem Link.",
      "S": "„Hey [Name], hoffentlich hast du eine gute Woche! Kurzer Stupser wegen der [X €] für [Event] – hier direkt mein PayPal/IBAN, damit du nicht suchen musst: [Link]. Danke dir!“",
      "L": [
        "Geh von Vergesslichkeit aus, nicht von bösem Willen – bleib locker und max. 2 Zeilen kurz.",
        "Nenne Betrag UND direkt deinen Zahlungslink/IBAN in derselben Nachricht.",
        "Nach 2 netten Hinweisen ruhig eine Teilung anbieten („Freitag Hälfte, nächste Woche Rest?“) und nichts mehr auslegen."
      ]
    },
    "fr": {
      "T": "Forte gêne — Envoyez 2 lignes légères et factuelles avec montant + moyen de paiement",
      "D": "Neuf fois sur dix, l’ami a juste oublié. La rancœur silencieuse abîme bien plus un lien qu’un message simple avec votre RIB ou lien direct.",
      "S": "« Coucou [Prénom], j’espère que ta semaine roule ! Petit rappel sans pression pour les [X €] de [sortie] : je te mets mon Wero/RIB ici pour que ce soit simple [Lien]. Merci d’avance ! »",
      "L": [
        "Partez du principe d’un simple oubli — gardez un ton chaleureux en 2 lignes max.",
        "Incluez toujours le montant exact ET votre lien/RIB dans le même message pour lever toute friction.",
        "Après 2 relances douces, proposez un échelonnement calme (« moitié vendredi, moitié semaine prochaine ? ») et mettez les prêts en pause."
      ]
    },
    "es": {
      "T": "Alta incomodidad — Envía 1 texto ligero con el monto exacto y tu método de pago",
      "D": "Nueve de cada diez veces fue simple olvido; callar daña más la amistad que un recordatorio breve con tu enlace o cuenta lista para pagar en un toque.",
      "S": "\"¡Hola [Nombre]! Espero que vaya genial tu semana — te dejo un toque rápido con los [$X] de [cena/entradas] cuando puedas. Te paso mi cuenta/alias por aquí para hacerlo fácil: [Datos]. ¡Gracias!\"",
      "L": [
        "Asume despiste y no mala intención: tono cordial, práctico y máximo 2 líneas.",
        "Incluye SIEMPRE la cifra exacta y tu enlace/cuenta en el mismo mensaje para quitar fricción.",
        "Si tras dos avisos amables no llega, propón dividirlo en dos fechas y frena nuevos préstamos."
      ]
    },
    "pt": {
      "T": "Alto desconforto — Mande 1 mensagem leve com valor exato e chave de pagamento",
      "D": "Na maioria das vezes a pessoa só esqueceu; guardar mágoa desgasta bem mais a amizade do que um aviso simples já com sua chave Pix.",
      "S": "\"Oi [Nome]! Tudo bem por aí? Passando só para lembrar daqueles [R$ X] de [rolê/ingresso] quando puder! Deixo meu Pix aqui para facilitar: [Chave]. Valeu demais!\"",
      "L": [
        "Presuma esquecimento e não má-fé: tom leve, direto e no máximo 2 linhas.",
        "Inclua SEMPRE o valor exato e seu Pix/conta na mesma mensagem para zerar o atrito.",
        "Se passar de 2 lembretes, sugira dividir em duas parcelas e pause novos empréstimos."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Hesitation — Include Exact Amount + Easy Payment Info in One Casual Line",
      "D": "Making payment one-tap easy gets 90% of forgotten splits settled within the hour.",
      "S": "\"Hey! Closing out my monthly budget—could you shoot over the [$X] for [item] when you have a moment? [Handle] Thanks!\"",
      "L": [
        "Anchor the reminder to \"closing out my monthly budget\" so it feels neutral and routine.",
        "Send during daytime hours when they are free to open their banking app.",
        "Thank them warmly once received to close the loop cleanly."
      ]
    },
    "ko": {
      "T": "가벼운 망설임 — 금액과 계좌를 한 줄에 담아 자연스럽게 보내세요",
      "D": "바로 복사해 보낼 수 있게 계좌를 같이 적으면 대부분 한 시간 안에 깔끔히 정산됩니다.",
      "S": "\"이번 달 가계부 정리 중인데 지난번 [항목] [금액]원 편할 때 [계좌]로 보내줄 수 있을까? 고마워!\"",
      "L": [
        "\"월말 가계부 정리 중\"처럼 중립적 맥락을 붙이면 서로 훨씬 덜 민망합니다.",
        "송금 앱을 바로 열 수 있는 낮 시간대에 보내세요.",
        "입금되면 \"확인했어 고마워!\"로 밝게 마무리해 어색함을 없애세요."
      ]
    },
    "zh": {
      "T": "轻度犹豫 — 把“月中记账核对”当成自然由头，一行附上信息",
      "D": "一键即可复制付款时，90%被遗忘的AA款都会在一小时内到账。",
      "S": "“在核对这周账单，上次 [项目] 那笔 [金额] 有空麻烦扫一下 [账号] 哈，谢啦！”",
      "L": [
        "借用“顺便清理这周账单”的中性由头，彼此都不尴尬。",
        "选在白天对方方便打开支付软件的时段发送。",
        "收到后爽快回一句“收到啦谢谢”，利落收尾。"
      ]
    },
    "ja": {
      "T": "軽い迷い — 「家計簿の整理」を口実に1行でスマートに伝える",
      "D": "ワンタップで送金できる状態にすれば、大半は1時間以内にすっきり精算されます。",
      "S": "「今月の家計簿整理してたんだけど、この前の[項目]の[金額]円、お時間あるとき[口座]へお願いできるかな？ありがとう！」",
      "L": [
        "「家計簿・明細整理中」など中立的な理由を添えると気まずさが消える。",
        "送金アプリを開きやすい日中の時間帯に送る。",
        "入金確認後は「確認できたよ、ありがとう！」と明るく締める。"
      ]
    },
    "de": {
      "T": "Leichtes Zögern — An „Monatsbudget abhaken“ koppeln & Link beilegen",
      "D": "Mit einem Klick zahlbar, erledigen sich 90 % vergessener Auslagen binnen einer Stunde.",
      "S": "„Hey, gehe gerade meine Monatsliste durch – magst du mir die [X €] für [Posten] schicken, sobald es passt? [Link] Danke!“",
      "L": [
        "Knüpfe an einen neutralen Routine-Anlass („Ausgaben abgleichen“) an.",
        "Schicke die Nachricht tagsüber, wenn Banking-Apps griffbereit sind.",
        "Bedanke dich kurz nach Geldeingang, um das Thema freundlich abzuschließen."
      ]
    },
    "fr": {
      "T": "Légère hésitation — Ancrez sur le suivi du budget mensuel en une ligne",
      "D": "Quand payer prend un clic, 90 % des sommes oubliées arrivent dans l’heure.",
      "S": "« Hello ! Je fais le point sur mes comptes du mois — tu peux m’envoyer les [X €] pour [événement] quand tu as deux minutes ? [Lien] Merci ! »",
      "L": [
        "Ancrez la relance sur un motif neutre (« boucler mes comptes du mois »).",
        "Envoyez en journée plutôt que tard le soir.",
        "Remerciez chaleureusement dès réception pour clore l’échange."
      ]
    },
    "es": {
      "T": "Duda ligera — Envía el importe exacto y los datos de pago en una frase casual",
      "D": "Poner el pago a un clic hace que casi todos los olvidos se resuelvan en la misma hora.",
      "S": "\"¡Buenas! Estoy cerrando mis gastos del mes — ¿me pasas cuando tengas un momento los [$X] de [concepto]? [Cuenta/Alias] ¡Mil gracias!\"",
      "L": [
        "Apóyate en \"estoy cerrando cuentas del mes\" para que suene neutro y rutinario.",
        "Escríbelo en horario diurno cuando pueda abrir su app bancaria.",
        "Agradece con naturalidad al recibirlo para cerrar el tema sin tensión."
      ]
    },
    "pt": {
      "T": "Hesitação leve — Junte valor e Pix numa frase casual de organização",
      "D": "Facilitar o pagamento em um toque resolve quase todos os esquecimentos no mesmo dia.",
      "S": "\"Oi! Fechando minhas contas do mês aqui — consegue me mandar os [R$ X] de [item] quando tiver um minutinho? Pix: [Chave]. Obrigado!\"",
      "L": [
        "Use \"fechando contas do mês\" para tirar qualquer peso pessoal do pedido.",
        "Mande em horário comercial quando for fácil abrir o app do banco.",
        "Agradeça normalmente ao receber para fechar o assunto com leveza."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clear Money Boundaries — Healthy, Resentment-Free Friendships",
      "D": "You normalize transparent bill-splitting so money never quietly poisons good relationships.",
      "S": "\"Clear accounts make long friendships.\"",
      "L": [
        "Send split requests within 24 hours while fresh.",
        "Keep lending within amounts you are genuinely comfortable with.",
        "Keep tone light and matter-of-fact."
      ]
    },
    "ko": {
      "T": "건강한 금전 경계 — 서운함 없는 깔끔한 관계",
      "D": "투명하고 편안한 정산 습관으로 돈 때문에 관계가 상하는 일을 잘 예방하고 있습니다.",
      "S": "\"깔끔한 정산이 오래가는 우정을 만든다.\"",
      "L": [
        "모임 후 24시간 안에 바로 정산 안내를 보내세요.",
        "내가 감당 가능한 범위 안에서만 금전 거래를 하세요.",
        "언제나 담백하고 밝은 톤을 유지하세요."
      ]
    },
    "zh": {
      "T": "健康的金钱边界 — 明算账、零芥蒂的舒服关系",
      "D": "你把透明AA和爽快结算当成常态，金钱从不会悄悄腐蚀好朋友之间的关系。",
      "S": "“账目清爽，友情才能走得更久。”",
      "L": [
        "聚会结束后24小时内趁记忆清晰就发送结算单。",
        "只借出自己心理和财务上完全承受得起的额度。",
        "始终保持坦然、轻松、就事论事的语气。"
      ]
    },
    "ja": {
      "T": "健全な金銭バウンダリー — 遺恨ゼロの心地よい関係",
      "D": "透明な精算習慣が定着しており、お金で良縁が濁るのをしっかり防げています。",
      "S": "「明快な精算が、長く続く友情を守る。」",
      "L": [
        "集まりの後24時間以内に記憶が新しいうち精算を送る。",
        "自分が無理なく引き受けられる範囲でのみ立て替える。",
        "いつも通りサッパリと明るいトーンを保つ。"
      ]
    },
    "de": {
      "T": "Klare Geld-Grenzen — Entspannte Freundschaften ohne Groll",
      "D": "Du normalisierst offenes Teilen, sodass Geld gute Beziehungen nie still belastet.",
      "S": "„Klare Konten erhalten gute Freundschaften.“",
      "L": [
        "Geteilte Beträge innerhalb von 24 Stunden anfragen.",
        "Nur Beträge auslegen, mit denen du dich wirklich wohlfühlst.",
        "Den Ton stets freundlich und sachlich halten."
      ]
    },
    "fr": {
      "T": "Limites financières saines — Amitiés sans rancœur",
      "D": "Vous rendez les partages transparents et naturels sans laisser d’amertume s’installer.",
      "S": "« Les bons comptes font les longs amis. »",
      "L": [
        "Envoyez la demande dans les 24 heures tant que tout est frais.",
        "Ne prêtez que des sommes avec lesquelles vous êtes serein.",
        "Gardez toujours un ton léger et direct."
      ]
    },
    "es": {
      "T": "Límites financieros sanos — Amistades transparentes y sin rencores",
      "D": "Normalizas dividir gastos con claridad para que el dinero nunca desgaste buenos vínculos.",
      "S": "\"Cuentas claras conservan amistades largas.\"",
      "L": [
        "Manda la solicitud del reparto dentro de las primeras 24 horas.",
        "Presta solo cantidades que realmente no desestabilicen tus finanzas.",
        "Mantén siempre un tono ligero y directo."
      ]
    },
    "pt": {
      "T": "Limites financeiros claros — Amizades leves e sem mágoas ocultas",
      "D": "Você trata divisões com transparência para que dinheiro nunca estrague boas relações.",
      "S": "\"Contas claras preservam amizades longas.\"",
      "L": [
        "Envie o valor da divisão em até 24 horas enquanto tudo está fresco.",
        "Empreste apenas valores com os quais você realmente se sente tranquilo.",
        "Mantenha o tom objetivo e amigável."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_lent_money_v1";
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
      window.gtag('event', "lent_money_script_complete", {
        tool_slug: "borrowed-money-friend-awkward-script",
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
      var shareUrl = "https://dopabrain.com/portal/tools/borrowed-money-friend-awkward-script.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "borrowed-money-friend-awkward-script",
        filename: "dopabrain-borrowed-money-friend-awkward-script-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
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
