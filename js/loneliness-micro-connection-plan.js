/* Loneliness & Disconnection Micro-Connection Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Loneliness & Disconnection 5-Min Micro-Connection Planner | DopaBrain",
    "metaDesc": "Free 12-language Loneliness Micro-Connection Planner. Spot 5 social disconnection barriers locally and generate a warm, zero-awkwardness 5-minute reach-out text that actually gets sent.",
    "keywords": "loneliness micro connection plan, how to reach out when lonely, low energy social connection script, overcoming isolation gently, social disconnection reset, dopabrain",
    "kicker": "LOW-FRICTION WARMTH • 5-MIN CONNECTION",
    "heroTitle": "Loneliness & Disconnection Micro-Connection Planner",
    "heroLead": "Feeling lonely yet too drained—or worried about being awkward—to plan a big hangout? Rate 5 connection barriers locally to send one effortless, zero-pressure 5-minute reach-out.",
    "chip1": "5 Barrier Checks",
    "chip2": "Zero-Awkward Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT MAKES REACHING OUT HARD (1 = EASY, 5 = BLOCKED)",
    "step1Title": "Which friction points are keeping you feeling disconnected this week?",
    "step1Sub": "Loneliness is a normal hunger signal for belonging, never a personal flaw. Everything stays local.",
    "inputLabel": "Optional: 1 low-pressure person or cozy third-place I can connect with (100% local):",
    "inputPlaceholder": "Example: Texting my college friend a quick photo of a coffee shop or sitting in a quiet library",
    "ctaBtn": "Build 5-Minute Micro-Connection Plan",
    "resultBadge": "STEP 2 • YOUR LOW-PRESSURE CONNECTION PLAN",
    "noteTitle": "My Gentle Connection Anchor This Week",
    "meterLabel": "Connection Readiness Margin",
    "scriptTitle": "Warm, Zero-Awkwardness \"Thinking of You\" Text",
    "stepsTitle": "3 Tiny Connection Moves (Zero Big-Party Energy Needed)",
    "stickyTitle": "Does social anxiety make reaching out feel nerve-wracking?",
    "stickySub": "Sort 6 gentle steps on the CBT Social Confidence Ladder",
    "stickyBtn": "Confidence Ladder →",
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
    "title": "외로움·관계 단절 5분 마이크로 연결 플래너 | DopaBrain",
    "metaDesc": "외롭지만 큰 약속을 잡을 기운은 없고, 먼저 연락하자니 어색하거나 민폐일까 망설여지나요? 5가지 연결 장벽을 비공개로 점검하고 부담 없는 5분 안부 문장을 받아보세요.",
    "kicker": "저에너지 따뜻한 연결 · 5분 안부",
    "heroTitle": "외로움·단절 5분 마이크로 연결 플래너",
    "heroLead": "누군가와 연결되고 싶지만 거창한 모임은 부담스럽고 먼저 연락하기 어색하신가요? 5가지 연결 마찰을 로컬에서 점검해 답장 압박 없는 가벼운 5분 연결부터 시작하세요.",
    "chip1": "5가지 연결 장벽",
    "chip2": "무부담 안부 문장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 연결을 막는 마찰 점검 (1 = 쉬움, 5 = 막막함)",
    "step1Title": "이번 주 사람들과 연결되는 데 가장 크게 걸리는 부분은 무엇인가요?",
    "step1Sub": "외로움은 배고픔처럼 자연스러운 소속감 신호일 뿐 결함이 아닙니다. 기록은 로컬에만 남습니다.",
    "inputLabel": "선택: 부담 없이 가볍게 안부 건넬 사람이나 편안한 공간 1곳 (100% 로컬):",
    "ctaBtn": "5분 마이크로 연결 플랜 & 안부 문장 만들기",
    "resultBadge": "2단계 • 나의 저에너지 마이크로 연결 플랜",
    "noteTitle": "이번 주 가볍게 이어볼 나의 연결 앵커",
    "meterLabel": "현재 사회적 연결 여유도",
    "scriptTitle": "어색함과 답장 부담을 없앤 따뜻한 1문장 안부",
    "stepsTitle": "큰 에너지 없이 외로움을 녹이는 3가지 마이크로 연결",
    "stickyTitle": "먼저 다가가거나 대화할 때 긴장이 크게 올라오나요?",
    "stickySub": "사회불안 CBT 노출 사다리에서 가장 쉬운 1단계부터 시작하세요",
    "stickyBtn": "자신감 사다리 →",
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
    "title": "孤独感与社交断联 5 分钟微连接计划 | DopaBrain",
    "heroTitle": "孤独感与断联 5 分钟微连接计划",
    "ctaBtn": "生成 5 分钟微连接方案",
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
    "metaDesc": "免费12语言孤独感微连接计划器。本地排查 5 大社交断联障碍，生成温暖、零尴尬、对方零回信压力的 5 分钟问候话术。",
    "kicker": "低摩擦温暖 • 5 分钟微连接",
    "heroLead": "感到孤单却没精力社交，或担心突然联系太尴尬？在本地评估 5 大连接障碍，发出一句零压力的 5 分钟轻问候。",
    "chip1": "5 项连接障碍",
    "chip2": "零尴尬问候语",
    "step1Badge": "第 1 步 • 评估联系他人的阻碍（1 = 轻松，5 = 受阻）",
    "step1Title": "这周是什么小阻力让你一直和大家保持距离？",
    "step1Sub": "孤独感就像对归属感的正常饥饿信号，从不是个人缺陷。所有记录均仅保留本地。",
    "inputLabel": "选填：这周我可以轻松联系 1 次的人或舒服的第三空间（100% 本地）：",
    "resultBadge": "第 2 步 • 你的低压力微连接计划",
    "noteTitle": "本周我的轻柔连接锚点",
    "meterLabel": "社交连接准备度余量",
    "scriptTitle": "温暖且零回复压力的“刚好想起你”短句",
    "stepsTitle": "3 个微型连接动作（无需大聚会能量）",
    "stickyTitle": "主动联系或开口聊天时总是很紧张吗？",
    "stickySub": "在 CBT 社交自信阶梯中挑选最轻松的第 1 级",
    "stickyBtn": "自信阶梯 →"
  },
  "ja": {
    "title": "孤独感・つながり不足 5分マイクロ設計 | DopaBrain",
    "heroTitle": "孤独感・断絶感 5分マイクロつながり設計",
    "ctaBtn": "5分マイクロ接続プランを作成",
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
    "metaDesc": "無料12言語の孤独感マイクロ接続プランナー。5つの連絡ハードルをローカルで整理し、気まずさも返信プレッシャーもない5分の温かい一言を作成します。",
    "kicker": "低負荷の温もり • 5分マイクロ接続",
    "heroLead": "寂しいのに大きな集まりの気力が湧かず、久しぶりの連絡も気まずいと感じますか？5つの壁を点検して、返信不要の気軽な5分接続を始めましょう。",
    "chip1": "5つの連絡ハードル",
    "chip2": "気まずさゼロ文面",
    "step1Badge": "STEP 1 • 連絡をためらう要因を評価（1 = 気楽、5 = 重い）",
    "step1Title": "今週、人とのつながりを遠ざけている摩擦は何ですか？",
    "step1Sub": "孤独感は所属を求める自然なサインであり、欠点ではありません。すべて端末内のみで処理されます。",
    "inputLabel": "任意：今週気軽に声かけできそうな相手や居心地の良い場所1つ（100% ローカル）：",
    "resultBadge": "STEP 2 • あなた向けの低負荷つながりプロトコル",
    "noteTitle": "今週のやさしい接続アンカー",
    "meterLabel": "社会的つながり余力",
    "scriptTitle": "返信プレッシャーのない温かい「ふと思い出して」一言",
    "stepsTitle": "大きな気力なしで孤独を溶かす 3 つの小さな一歩",
    "stickyTitle": "自分から連絡するとき対人緊張が強く出ますか？",
    "stickySub": "CBT 社交不安エクスポージャー階段で一番低い段から練習",
    "stickyBtn": "自信ラダー →"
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
    "title": "Planificador de Micro-Conexión de 5 Min para la Soledad | DopaBrain",
    "heroTitle": "Planificador de Micro-Conexión para la Soledad y Desconexión",
    "ctaBtn": "Crear mi Plan de Micro-Conexión de 5 Min",
    "metaDesc": "Planificador gratuito en 12 idiomas contra el aislamiento. Detecta 5 barreras sociales en tu navegador y genera un mensaje cálido de 5 minutos sin incomodidad.",
    "keywords": "plan micro conexion soledad, como escribir cuando te sientes solo, mensaje sin presion, superar aislamiento suave, dopabrain",
    "kicker": "CALIDEZ SIN FRICCIÓN • CONEXIÓN EN 5 MIN",
    "heroLead": "¿Te sientes solo pero demasiado agotado —o temes sonar incómodo— para organizar un plan largo? Evalúa 5 frenos sociales en local y envía un saludo ligero de 5 minutos.",
    "chip1": "5 Barreras",
    "chip2": "Guion Sin Incomodidad",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • REVISA QUÉ DIFICULTA DAR EL PRIMER PASO (1 = FÁCIL, 5 = BLOQUEADO)",
    "step1Title": "¿Qué puntos de fricción te mantienen desconectado esta semana?",
    "step1Sub": "La soledad es una señal natural de pertenencia, nunca un defecto personal. Todo permanece local.",
    "inputLabel": "Opcional: 1 persona amable o tercer lugar tranquilo para conectar ligeramente (100 % local):",
    "inputPlaceholder": "Ej.: Mandar a un amigo una foto rápida de un café o leer en una biblioteca tranquila",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CONEXIÓN SIN PRESIÓN",
    "noteTitle": "Mi Ancla Suave de Conexión Esta Semana",
    "meterLabel": "Margen de Apertura Social",
    "scriptTitle": "Mensaje Cálido \"Me Acordé de Ti\" Sin Presión",
    "stepsTitle": "3 Micro-Gestos Sociales (Sin Energía de Fiesta)",
    "stickyTitle": "¿La ansiedad social hace que escribir primero se sienta difícil?",
    "stickySub": "Ordena 6 pasos suaves en la Escalera TCC de Confianza Social",
    "stickyBtn": "Escalera TCC →"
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
    "title": "Planejador de Micro-Conexão de 5 Min para Solidão | DopaBrain",
    "heroTitle": "Planejador de Micro-Conexão para Solidão e Desconexão",
    "ctaBtn": "Gerar Plano de Micro-Conexão 5 Min",
    "metaDesc": "Planejador gratuito em 12 idiomas contra o isolamento. Identifique 5 barreiras sociais localmente e gere uma mensagem leve de 5 minutos sem constrangimento.",
    "keywords": "plano micro conexao solidao, como mandar mensagem sem parecer estranho, vencer isolamento social, dopabrain",
    "kicker": "ACOLHIMENTO SEM ATRITO • CONEXÃO 5 MIN",
    "heroLead": "Sentindo solidão, mas sem energia — ou com receio de parecer estranho — para marcar um encontro longo? Avalie 5 travas localmente e envie um oi leve de 5 minutos.",
    "chip1": "5 Travas Sociais",
    "chip2": "Texto Sem Constrangimento",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA O QUE DIFICULTA O CONTATO (1 = FÁCIL, 5 = TRAVADO)",
    "step1Title": "Quais atritos estão mantendo você desconectado esta semana?",
    "step1Sub": "A solidão é um sinal natural de pertencimento, nunca uma falha pessoal. Tudo fica no navegador.",
    "inputLabel": "Opcional: 1 pessoa tranquila ou lugar acolhedor para se conectar esta semana (100 % local):",
    "inputPlaceholder": "Ex.: Mandar a foto de um café para um amigo antigo ou sentar em uma livraria calma",
    "resultBadge": "PASSO 2 • SEU PLANO DE CONEXÃO SEM PRESSÃO",
    "noteTitle": "Minha Âncora Suave de Conexão na Semana",
    "meterLabel": "Margem de Abertura Social",
    "scriptTitle": "Mensagem Acolhedora \"Lembrei de Você\" Sem Pressão",
    "stepsTitle": "3 Pequenos Passos de Conexão (Sem Precisar de Festa)",
    "stickyTitle": "A ansiedade social deixa o primeiro contato tenso?",
    "stickySub": "Explore 6 degraus gentis na Escada TCC de Confiança Social",
    "stickyBtn": "Escada TCC →"
  },
  "de": {
    "title": "Einsamkeit: 5-Minuten-Mikro-Verbindungsplaner | DopaBrain",
    "heroTitle": "Einsamkeit & Rückzug: 5-Min-Mikro-Verbindung",
    "ctaBtn": "5-Min-Verbindungsplan erstellen",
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
    "metaDesc": "Kostenloser 12-Sprachen-Planer gegen soziale Isolation. Bewerte 5 Kontakthürden lokal und erstelle eine herzliche 5-Minuten-Nachricht ohne Antwortdruck.",
    "kicker": "SANFTE NÄHE • 5-MIN-VERBINDUNG",
    "heroLead": "Du fühlst dich einsam, bist aber zu erschöpft für große Treffen oder fürchtest unangenehmes Schweigen? Prüfe 5 Kontakthürden lokal und starte einen leichten 5-Minuten-Impuls.",
    "chip1": "5 Kontakthürden",
    "chip2": "Ohne Peinlichkeit",
    "step1Badge": "SCHRITT 1 • KONTAKTHÜRDEN PRÜFEN (1 = LEICHT, 5 = BLOCKIERT)",
    "step1Title": "Welche Reibungspunkte halten dich diese Woche auf Abstand?",
    "step1Sub": "Einsamkeit ist ein normales Bedürfnissignal wie Hunger, kein Makel. Alle Eingaben bleiben lokal.",
    "inputLabel": "Optional: 1 entspannte Person oder ein ruhiger Dritter Ort für diese Woche (100 % lokal):",
    "resultBadge": "SCHRITT 2 • DEIN SANFTES VERBINDUNGSPROTOKOLL",
    "noteTitle": "Mein sanfter Kontaktanker diese Woche",
    "meterLabel": "Soziale Verbindungsbereitschaft",
    "scriptTitle": "Herzliche Nachricht ohne Antwortzwang",
    "stepsTitle": "3 kleine Verbindungsschritte (ohne Party-Energie)",
    "stickyTitle": "Macht soziale Angst das erste Anschreiben schwer?",
    "stickySub": "Sortiere 6 sanfte Stufen auf der KVT-Selbstvertrauensleiter",
    "stickyBtn": "Kontaktleiter →"
  },
  "fr": {
    "title": "Planificateur Micro-Connexion Solitude (5 min) | DopaBrain",
    "heroTitle": "Planificateur Micro-Connexion Solitude (5 min)",
    "ctaBtn": "Créer mon plan Micro-Connexion 5 min",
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
    "metaDesc": "Planificateur gratuit en 12 langues contre l’isolement. Évaluez 5 freins sociaux en local et créez un message chaleureux de 5 minutes sans pression ni gêne.",
    "kicker": "CHALEUR DOUCE • CONNEXION 5 MIN",
    "heroLead": "Vous vous sentez seul(e) mais trop fatigué(e) pour organiser une grande sortie ou inquiet(ète) d’être maladroit(e) ? Évaluez 5 freins en local pour un geste simple de 5 minutes.",
    "chip1": "5 freins évalués",
    "chip2": "Message sans gêne",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FREINS AU CONTACT (1 = FACILE, 5 = BLOQUÉ)",
    "step1Title": "Quels obstacles entretiennent votre distance cette semaine ?",
    "step1Sub": "La solitude est un signal naturel d’appartenance, jamais un défaut. Tout reste local.",
    "inputLabel": "Optionnel : 1 personne ou lieu apaisant avec qui recréer un lien doux (100 % local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE CONNEXION DOUCE",
    "noteTitle": "Mon ancre de lien doux cette semaine",
    "meterLabel": "Marge d’ouverture sociale",
    "scriptTitle": "Message chaleureux « une petite pensée » sans pression",
    "stepsTitle": "3 micro-gestes sociaux (sans énergie de grande soirée)",
    "stickyTitle": "L’anxiété sociale rend-elle le premier message stressant ?",
    "stickySub": "Explorez l’échelle TCC de confiance sociale étape par étape",
    "stickyBtn": "Échelle confiance →"
  },
  "ru": {
    "title": "План микро-связи при одиночестве | DopaBrain",
    "heroTitle": "План микро-связи (5м)",
    "ctaBtn": "Создать тёплое сообщение",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "अकेलेपन के लिए 5-मिनट माइक्रो-कनेक्शन | DopaBrain",
    "heroTitle": "माइक्रो-कनेक्शन प्लान",
    "ctaBtn": "आत्मीय संदेश बनाएं",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Mikro-Koneksi Atasi Kesepian | DopaBrain",
    "heroTitle": "Rencana Mikro-Koneksi",
    "ctaBtn": "Buat Pesan Hangat 5m",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yalnızlık İçin 5 Dk Mikro Bağlantı | DopaBrain",
    "heroTitle": "5 Dk Mikro Bağlantı",
    "ctaBtn": "Samimi Mesaj Oluştur",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "effort_wall",
    "en": "High-Effort Wall — Feeling too tired to organize dinners, calls, or long meetups",
    "ko": "약속 피로 장벽 — 식사·통화·긴 만남을 잡기엔 에너지가 너무 부족함",
    "zh": "高精力门槛 — 太累了，一想到约饭、长时间通话或出门聚会就打退堂鼓",
    "ja": "高エネルギーの壁 — 食事や長電話、長時間の集まりを計画する気力がない",
    "de": "Hohe Energiehürde — Zu erschöpft für lange Telefonate, Abendessen oder Treffen",
    "fr": "Barrière d’effort — Trop fatigué(e) pour organiser dîners, appels longs ou sorties",
    "es": "Barrera de gran esfuerzo — Estar demasiado cansado para organizar cenas, llamadas o salidas largas",
    "pt": "Barreira de alto esforço — Cansaço demais para marcar jantares, ligações ou encontros longos"
  },
  {
    "id": "bother_fear",
    "en": "Fear of Bothering Others — Assuming friends are too busy or forgot about you",
    "ko": "민폐 걱정 — 상대가 바쁘거나 내 연락을 부담스러워할 것 같아 망설임",
    "zh": "害怕打扰别人 — 总觉得朋友很忙或者早就把自己忘了",
    "ja": "迷惑への恐れ — 相手は忙しすぎるか自分のことを忘れていると思い込む",
    "de": "Angst zu stören — Annahme, Freunde seien zu beschäftigt oder hätten einen vergessen",
    "fr": "Peur de déranger — Supposer que les autres sont trop occupés ou vous ont oublié(e)",
    "es": "Miedo a molestar — Suponer que tus amistades están muy ocupadas o se olvidaron de ti",
    "pt": "Medo de incomodar — Presumir que amigos estão ocupados demais ou esqueceram de você"
  },
  {
    "id": "feed_sub",
    "en": "Passive Feed Substitution — Scrolling social media hoping to feel close, yet feeling emptier",
    "ko": "피드 대리 만족 — SNS를 보며 연결감을 찾지만 오히려 더 공허해짐",
    "zh": "被动刷屏代偿 — 不断刷社交动态想找存在感，结果越刷越空虚",
    "ja": "受け身SNS代償 — つながりを求めてタイムラインを見続け、逆に虚しくなる",
    "de": "Passiver Feed-Ersatz — Scrollen für Nähe, danach aber leerer fühlen als zuvor",
    "fr": "Substitution passive — Scroller les réseaux pour se sentir proche, puis se sentir plus vide",
    "es": "Sustituto pasivo en redes — Deslizar pantallas buscando cercanía, pero sintiendo más vacío",
    "pt": "Substituição passiva no feed — Rolar redes sociais buscando conexão, mas sentindo mais vazio"
  },
  {
    "id": "mask_tired",
    "en": "Small-Talk Mask Fatigue — Exhausted by pretending to be upbeat when you just want quiet company",
    "ko": "가면 피로 — 억지로 밝은 척 스몰토크하는 게 힘들어 차라리 혼자를 택함",
    "zh": "社交面具疲惫 — 懒得强颜欢笑寒暄，只想安静待在有人气的地方",
    "ja": "笑顔マスク疲れ — 無理に明るく振る舞う世間話に疲れ、一人を選びがち",
    "de": "Smalltalk-Maskenmüdigkeit — Erschöpft vom fröhlichen Überspielen statt ruhiger Gesellschaft",
    "fr": "Fatigue du masque social — Épuisé(e) de faire bonne figure quand vous voulez juste une présence calme",
    "es": "Fatiga de charla superficial — Agotamiento por fingir entusiasmo cuando solo quieres calma",
    "pt": "Cansaço de conversa fiada — Exaustão por fingir animação quando você só quer companhia calma"
  },
  {
    "id": "rusty_gap",
    "en": "Time-Gap Awkwardness — Waiting so long to text back that starting fresh feels weird",
    "ko": "공백 어색함 — 연락이 끊긴 지 오래돼서 지금 다시 말 걸기가 어색함",
    "zh": "久未联系生疏感 — 隔太久没回复，不知道重新开口第一句该说什么",
    "ja": "空白期間の気まずさ — 間が空きすぎて今さらどう切り出せばいいかわからない",
    "de": "Zeitlücken-Hemmung — So lange nicht gemeldet, dass ein Neustart unangenehm wirkt",
    "fr": "Gêne du silence prolongé — Avoir attendu si longtemps qu’il semble bizarre de réécrire",
    "es": "Incomodidad por el tiempo pasado — Esperar tanto para responder que retomar se siente raro",
    "pt": "Desconforto pelo tempo afastado — Demorar tanto para responder que recomeçar parece estranho"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Deep Isolation Fatigue — Start With 1 \"Zero-Reply-Required\" Ping",
      "D": "Research shows people consistently underestimate how warmly friends receive an unexpected check-in text (Liu et al., 2022). Skip big plans—send one tiny warm note or spend 20 minutes around gentle human presence.",
      "S": "\"Hey! Something just reminded me of you today—no pressure to reply at all, just hoping your week is treating you kindly.\"",
      "L": [
        "Send 1 \"no-reply-needed\" text, meme, or photo to someone kind from your past.",
        "Spend 20 minutes in a low-pressure \"third place\" (quiet cafe, bookstore, park bench) to get ambient social warmth.",
        "Swap 15 minutes of passive scrolling for 1 short voice note or real human exchange."
      ]
    },
    "ko": {
      "T": "깊은 단절 피로 — \"답장 없어도 되는 1줄 안부\"로 가볍게 시작하세요",
      "D": "심리학 연구(Liu et al., 2022)에 따르면 사람들은 상대가 자신의 안부 연락을 얼마나 반가워할지 실제보다 훨씬 낮게 예상합니다. 큰 약속 대신 답장 부담 없는 1줄이나 카페·도서관의 느슨한 온기부터 시작하세요.",
      "S": "\"안녕! 오늘 문득 네 생각이 나서 가볍게 안부 남겨. 바쁘면 답장 안 해도 괜찮아—이번 주도 편안하게 잘 보내고 있길 바라!\"",
      "L": [
        "편안했던 지인 1명에게 \"답장 부담 없는\" 짧은 안부나 사진·밈 1개를 보내보세요.",
        "조용한 카페·서점·공원 같은 제3의 공간에서 20분간 느슨한 사람 온기를 느껴보세요.",
        "수동적인 SNS 스크롤 15분 대신 짧은 음성 메시지나 진짜 안부 1건으로 바꿔보세요."
      ]
    },
    "zh": {
      "T": "深度孤立疲惫 — 先发一条“无需回复”的 1 句话问候",
      "D": "心理学研究（Liu 等，2022）表明，人们普遍低估朋友收到意外问候时的开心程度。先跳过大聚会，发一条零压力短讯，或在咖啡馆/图书馆感受 20 分钟柔和人气。",
      "S": "“嗨！今天正好看到一件事想起你——完全不用赶着回复，就是希望你这周一切顺心。”",
      "L": [
        "给一位曾经相处舒服的朋友发一条“不用回复”的问候、照片或梗图。",
        "去安静的咖啡店、书店或公园长椅坐 20 分钟，获取柔和的环境陪伴感。",
        "把 15 分钟被动刷手机换成 1 条真诚的短语音或问候。"
      ]
    },
    "ja": {
      "T": "深い孤立疲れ — まずは「返信不要の一言」から軽く始めよう",
      "D": "心理学研究（Liuら, 2022）では、人は相手が思いがけない連絡をどれほど喜ぶかを過小評価しがちと示されています。大きな予定は省き、返信不要の一言か穏やかな居場所で20分過ごしましょう。",
      "S": "「やあ、今日ふと思い出した出来事があって！忙しいと思うから返信はいらないよ、今週も穏やかに過ごせていますように。」",
      "L": [
        "気兼ねなく話せた知人1人に「返信不要」の一言や写真・面白い画像を送ってみる。",
        "静かなカフェ・書店・公園のベンチで20分だけ緩やかな人の気配に触れる。",
        "受け身のSNS閲覧15分を、短いボイスメモや温かい挨拶1つに置き換える。"
      ]
    },
    "de": {
      "T": "Tiefe Rückzugsmüdigkeit — Starte mit einem „Keine-Antwort-nötig“-Impuls",
      "D": "Studien zeigen (Liu et al., 2022), dass wir massiv unterschätzen, wie sehr sich Freunde über eine unerwartete Nachricht freuen. Lass große Treffen weg und sende nur einen druckfreien Gruß.",
      "S": "„Hey! Gerade hat mich etwas kurz an dich erinnert – überhaupt kein Druck zu antworten, ich wollte dir nur eine gute Woche wünschen.“",
      "L": [
        "Sende 1 vertrauten Person aus der Vergangenheit eine „Keine Antwort nötig“-Nachricht oder ein Foto.",
        "Verbringe 20 Minuten an einem ruhigen „Dritten Ort“ (Café, Buchladen, Parkbank) für sanfte Präsenz.",
        "Ersetze 15 Minuten passives Scrollen durch eine kurze echte Sprachnachricht."
      ]
    },
    "fr": {
      "T": "Fatigue d’isolement marquée — Commencez par 1 message « sans réponse attendue »",
      "D": "Les recherches montrent (Liu et al., 2022) que l’on sous-estime toujours la joie d’un proche qui reçoit un message spontané. Évitez les grands plans : envoyez un mot léger sans attente.",
      "S": "« Coucou ! Quelque chose vient de me faire penser à toi — zéro obligation de répondre, je te souhaite juste une douce semaine. »",
      "L": [
        "Envoyez 1 message, photo ou mème « pas besoin de répondre » à une personne bienveillante.",
        "Passez 20 minutes dans un tiers-lieu calme (café, librairie, parc) pour ressentir une présence douce.",
        "Remplacez 15 minutes de scroll passif par 1 court mémo vocal ou vrai bonjour."
      ]
    },
    "es": {
      "T": "Desgaste profundo por aislamiento — Empieza con 1 toque \"sin obligación de respuesta\"",
      "D": "Estudios muestran que subestimamos cuánto alegran a un amigo los mensajes inesperados (Liu et al., 2022). Olvida planes grandes: envía una nota breve o pasa 20 minutos en compañía tranquila.",
      "S": "«¡Hola! Hoy vi algo que me recordó a ti; cero presión por responder, solo quería desearte una semana amable.»",
      "L": [
        "Envía 1 mensaje, meme o foto \"sin necesidad de respuesta\" a alguien amable de tu vida.",
        "Pasa 20 minutos en un \"tercer lugar\" tranquilo (café, librería, parque) para sentir presencia humana suave.",
        "Cambia 15 minutos de desplazamiento pasivo en redes por 1 audio corto o saludo real."
      ]
    },
    "pt": {
      "T": "Fadiga profunda de isolamento — Comece com 1 toque \"sem precisar responder\"",
      "D": "Pesquisas mostram que subestimamos o quanto amigos gostam de receber mensagens inesperadas (Liu et al., 2022). Pule grandes planos: mande uma nota gentil ou fique 20 min em um espaço acolhedor.",
      "S": "«Oi! Lembrei de você hoje — zero pressão para responder agora, só torcendo para sua semana estar leve.»",
      "L": [
        "Envie 1 mensagem, meme ou foto \"sem obrigação de resposta\" para alguém gentil do seu círculo.",
        "Fique 20 minutos em um \"terceiro lugar\" calmo (café, livraria, praça) para receber presença humana leve.",
        "Troque 15 minutos de feed passivo por 1 áudio curto ou conversa real."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Disconnection Drift — Anchor One Recurring Low-Effort Touchpoint",
      "D": "You have solid social capacity once the initiation friction drops. Parallel hangouts (walking, co-working, tea) beat exhausting high-performance dinners.",
      "S": "\"Would love to catch up low-key sometime soon—even a 20-minute walk or coffee next week if you have a window!\"",
      "L": [
        "Suggest a time-bounded 30-minute walk or coffee so neither person feels drained.",
        "Do a quick warm greeting with a neighbor, barista, or coworker today—micro-interactions measurably boost mood.",
        "Reach out to 1 person who energizes you rather than drains your mask."
      ]
    },
    "ko": {
      "T": "가벼운 연결 느슨함 — 부담 적은 정기 접점 1개를 만들어 두세요",
      "D": "첫 연락 장벽만 낮추면 금세 온기가 돌아오는 상태입니다. 거창한 식사보다 함께 산책하기·조용히 차 마시기 같은 나란히 있는 만남이 훨씬 편합니다.",
      "S": "\"조만간 가볍게 얼굴 한 번 보자—다음 주에 잠깐 20분 산책이나 커피 한 잔도 너무 좋을 것 같아!\"",
      "L": [
        "서로 부담 없도록 30분 산책이나 짧은 커피처럼 끝 시간이 명확한 만남을 제안해 보세요.",
        "이웃·카페 직원·동료에게 가벼운 미소와 짧은 인사를 건네보세요(미세 상호작용이 기분을 눈에 띄게 높입니다).",
        "가면을 써야 하는 모임보다 함께 있으면 편한 1명에게 먼저 손을 내밀어 보세요."
      ]
    },
    "zh": {
      "T": "轻度社交疏离 — 固定一个低门槛的微接触习惯",
      "D": "只要跨过最初发消息的小门槛，你的连接感就能很快恢复。相比高耗能聚餐，一起散步、自习或喝杯茶的并行相处轻松得多。",
      "S": "“最近随时抽个空散步 20 分钟或顺路喝杯咖啡吧，完全看你下周什么时候方便！”",
      "L": [
        "约定明确结束时间的 30 分钟散步或短咖啡，双方都不累。",
        "今天对邻居、咖啡师或同事微笑问候一句，微互动能明显提振情绪。",
        "优先联系那位让你不必戴面具、相处自然的朋友。"
      ]
    },
    "ja": {
      "T": "軽度のつながり低下 — 低負荷の定期接点を1つ作っておこう",
      "D": "最初の一歩さえ軽くなれば温かさはすぐ戻ります。気合の入る食事会より、20分の散歩や作業・お茶など「並んで過ごす」形が心地よく続きます。",
      "S": "「もし来週どこか20分ほど空きがあれば、軽く散歩かコーヒーでもどうかな？無理ない範囲で！」",
      "L": [
        "互いに疲れないよう終了時刻が明確な30分散歩や短時間カフェを提案する。",
        "今日、近所の人・店員・同僚に一言あいさつを交わしてみる（微細な交流が気分を上げます）。",
        "仮面をかぶらなくていい、自然体でいられる相手1人に連絡してみる。"
      ]
    },
    "de": {
      "T": "Leichtes Abdriften — Verankere einen festen Low-Effort-Kontaktpunkt",
      "D": "Sobald die Start-Hürde fällt, hast du genug soziale Energie. Parallele Treffen wie Spazierengehen oder kurzer Tee schlagen erschöpfende lange Abendessen.",
      "S": "„Hättest du nächste Woche irgendwann Lust auf einen kurzen 20-Minuten-Spaziergang oder Kaffee ganz entspannt zwischendurch?“",
      "L": [
        "Schlage einen klar begrenzten 30-Minuten-Spaziergang oder Kaffee vor, damit niemand ausbrennt.",
        "Grübele nicht, sondern schenke heute Nachbarn oder Barista einen kurzen freundlichen Gruß.",
        "Melde dich bei genau 1 Person, bei der du keine Maske tragen musst."
      ]
    },
    "fr": {
      "T": "Légère dérive sociale — Ancrez un rendez-vous régulier très léger",
      "D": "Dès que la friction du premier pas baisse, votre capacité sociale répond présent. Marcher ensemble ou partager un thé de 20 min fatigue bien moins qu’un grand dîner.",
      "S": "« Ça te dirait une petite marche ou un café de 20 minutes sans chichi la semaine prochaine quand tu as un créneau ? »",
      "L": [
        "Proposez un format borné à 30 minutes (marche ou café court) pour ne fatiguer personne.",
        "Échangez un vrai bonjour chaleureux avec un voisin, commerçant ou collègue aujourd’hui.",
        "Contactez en priorité 1 personne auprès de qui vous n’avez aucun rôle à jouer."
      ]
    },
    "es": {
      "T": "Desconexión moderada — Fija un punto de contacto ligero y acotado",
      "D": "Tienes buena capacidad social cuando baja la fricción del primer paso. Caminar juntos o tomar un té de 20 minutos agota mucho menos que una cena larga.",
      "S": "«Me encantaría ponernos al día sin prisas — incluso una caminata o café de 20 minutos la próxima semana si tienes un hueco.»",
      "L": [
        "Propón un formato breve de 30 minutos (caminata o café) para que nadie termine agotado.",
        "Saluda hoy con calidez genuina a un vecino, barista o compañero; las micro-interacciones mejoran el ánimo.",
        "Escribe primero a 1 persona con quien no necesites ponerte ninguna máscara."
      ]
    },
    "pt": {
      "T": "Desconexão moderada — Ancore um encontro leve e com hora marcada",
      "D": "Você tem boa capacidade social assim que vence a inércia inicial. Caminhar ou tomar um café de 20 minutos cansa muito menos do que um jantar longo.",
      "S": "«Queria colocar o papo em dia sem correria — nem que seja uma caminhada ou café de 20 minutos na próxima semana!»",
      "L": [
        "Sugira um encontro delimitado de 30 minutos (caminhada ou café) para ninguém se esgotar.",
        "Dê um oi sincero hoje ao vizinho, barista ou colega — microinterações elevam o humor.",
        "Procure 1 pessoa que recarregue você em vez de exigir atuação."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Warm Connected Rhythm — Nurture Small Consistent Rituals",
      "D": "Your sense of belonging feels nourished right now. Friendships stay effortless when tended in tiny weekly doses rather than rare marathon catch-ups.",
      "S": "\"Grateful for our easy check-ins—let us keep our next casual catch-up on the calendar!\"",
      "L": [
        "Send 1 unexpected appreciation note to someone you value this week.",
        "Balance warm social time with protected solo recharge.",
        "Remember how good small reach-outs feel whenever busy seasons return."
      ]
    },
    "ko": {
      "T": "따뜻한 연결 리듬 — 소소한 정기 안부를 계속 가꾸세요",
      "D": "현재 정서적 연결감이 안정적으로 채워져 있습니다. 드물게 큰 만남을 잡기보다 매주 작은 안부로 물을 줄 때 관계가 가장 오래 건강하게 유지됩니다.",
      "S": "\"편하게 안부 나눌 수 있어서 참 고마워—다음에도 가볍게 또 보자!\"",
      "L": [
        "이번 주 고마운 사람 1명에게 뜻밖의 짧은 감사 인사를 보내보세요.",
        "따뜻한 만남과 혼자만의 충전 시간의 균형을 계속 지켜주세요.",
        "바쁜 시기가 와도 작은 안부 한 통의 힘을 기억해 두세요."
      ]
    },
    "zh": {
      "T": "温暖稳固的连接节奏 — 继续滋养微小日常仪式",
      "D": "你当下的归属感与人际滋养处于良好状态。与其罕见地长时间大聚，不如每周用几句轻松问候维持关系湿度。",
      "S": "“很喜欢我们随时轻松问候的感觉——下周找时间继续简单聊聊！”",
      "L": [
        "这周挑一位你在意的朋友，发一条意想不到的真诚感谢。",
        "在温暖聚会与高质量独处充电之间继续保持平衡。",
        "当以后工作忙碌起来时，别忘了这一小句问候带来的力量。"
      ]
    },
    "ja": {
      "T": "温かく安定したつながりリズム — 小さな習慣を育てよう",
      "D": "現在の所属感とつながりは健やかに満たされています。稀な長時間イベントより、毎週の小さな挨拶を続けることが長持ちの秘訣です。",
      "S": "「こうして気楽に近況を話せるのがいつも嬉しいよ—また近いうちに軽く話そうね！」",
      "L": [
        "今週、大切な人1人に思いがけない短い感謝メッセージを送ってみる。",
        "温かい交流時間と、一人の静かな充電時間のバランスを保ち続ける。",
        "忙しい時期が戻っても、短い連絡1通が持つ温かさを覚えておく。"
      ]
    },
    "de": {
      "T": "Warmes soziales Gleichgewicht — Pflege kleine feste Rituale",
      "D": "Dein Zugehörigkeitsgefühl ist aktuell gut genährt. Freundschaften bleiben mühelos, wenn man sie in kleinen wöchentlichen Dosen pflegt.",
      "S": "„Ich bin echt dankbar für unseren unkomplizierten Austausch – lass uns bald wieder kurz quatschen!“",
      "L": [
        "Schicke diese Woche 1 geschätzten Menschen eine unerwartete kurze Wertschätzung.",
        "Halte die Balance zwischen warmem Austausch und geschützter Alleinzeit.",
        "Erinnere dich in stressigeren Phasen daran, wie leicht ein kleiner Gruß wirkt."
      ]
    },
    "fr": {
      "T": "Rythme relationnel chaleureux — Entretenez de petits rituels doux",
      "D": "Votre sentiment d’appartenance est bien nourri. Les amitiés restent simples quand on les entretient à petites doses régulières plutôt qu’en rares marathons.",
      "S": "« Vraiment heureux(se) de nos échanges si simples — gardons vite un petit moment calme bientôt ! »",
      "L": [
        "Envoyez cette semaine 1 mot de gratitude inattendu à quelqu’un qui compte.",
        "Préservez l’équilibre entre moments chaleureux et vraie recharge en solo.",
        "Gardez ce réflexe des petits messages doux lorsque les semaines redeviendront chargées."
      ]
    },
    "es": {
      "T": "Ritmo conectado y cálido — Cuida pequeños rituales constantes",
      "D": "Tu sentido de pertenencia está bien nutrido ahora. Las amistades fluyen sin esfuerzo con dosis semanales breves mejor que con maratones esporádicos.",
      "S": "«Qué gusto tener estos mensajes tan fáciles — ¡mantengamos pronto nuestro próximo café tranquilo!»",
      "L": [
        "Envía esta semana 1 nota inesperada de agradecimiento a alguien que valoras.",
        "Equilibra los ratos sociales cálidos con tu descanso protegido a solas.",
        "Recuerda lo bien que se siente un saludo breve cuando vuelvan las semanas ocupadas."
      ]
    },
    "pt": {
      "T": "Ritmo conectado e acolhedor — Cultive pequenos rituais frequentes",
      "D": "Seu senso de pertencimento está bem nutrido agora. Amizades permanecem leves com doses semanais pequenas em vez de maratonas raras.",
      "S": "«Muito bom ter essa troca leve com você — vamos manter nosso próximo café tranquilo na agenda!»",
      "L": [
        "Envie esta semana 1 recado inesperado de carinho para alguém importante.",
        "Equilibre encontros acolhedores com seu tempo protegido a sós.",
        "Lembre-se de como pequenos contatos fazem bem quando a rotina voltar a apertar."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_micro_conn_v1";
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
      window.gtag('event', "micro_connection_complete", {
        tool_slug: "loneliness-micro-connection-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/loneliness-micro-connection-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "loneliness-micro-connection-plan",
        filename: "dopabrain-loneliness-micro-connection-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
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
