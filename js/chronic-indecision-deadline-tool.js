/* Chronic Indecision & Two-Way Door Deadline Tool
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Chronic Indecision & Two-Way Door Deadline Tool | DopaBrain",
    "metaDesc": "Comparing 14 tabs for hours over a reversible everyday choice? Score 5 analysis-paralysis traps locally and apply the satisficer deadline rule to decide cleanly.",
    "kicker": "ANALYSIS PARALYSIS • TWO-WAY DOOR RULE",
    "heroTitle": "Chronic Indecision & Two-Way Door Deadline Tool",
    "heroLead": "Comparing 14 tabs for hours over a reversible everyday choice? Score 5 analysis-paralysis traps locally and apply the satisficer deadline rule to decide cleanly.",
    "chip1": "5 Paralysis Traps",
    "chip2": "Two-Way Door Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS FREEZING THIS CHOICE (1 = LIGHT, 5 = STUCK)",
    "step1Title": "Why is this decision looping in your head without closing?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The choice I will close with a \"good-enough\" pick in the next 15 minutes (100% local):",
    "ctaBtn": "Unlock My Decision Deadline",
    "resultBadge": "STEP 2 • YOUR ANTI-PARALYSIS DECISION PROTOCOL",
    "noteTitle": "Decision to Close Within 15 Minutes",
    "meterLabel": "Decisive Momentum Index",
    "scriptTitle": "Satisficer Closure Mantra",
    "stepsTitle": "3 Fast Moves to End Analysis Paralysis",
    "stickyTitle": "Curious how your brain naturally balances logic vs. intuition?",
    "stickySub": "Take the free Brain Type Quiz in 60 seconds",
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
    "title": "결정 마비·우유부단 탈출 & 선택 마감 타이머 툴 | DopaBrain",
    "metaDesc": "되돌릴 수 있는 일상 선택에 브라우저 탭 14개를 띄워두고 몇 시간째 고민 중인가요? 5가지 분석 마비 함정을 점검하고 깔끔한 만족화 마감 룰로 결론을 내리세요.",
    "kicker": "결정 장애·우유부단 탈출 · 되돌릴 수 있는 선택 룰",
    "heroTitle": "결정 마비·우유부단 탈출 & 선택 마감 타이머 툴",
    "heroLead": "되돌릴 수 있는 일상 선택에 브라우저 탭 14개를 띄워두고 몇 시간째 고민 중인가요? 5가지 분석 마비 함정을 점검하고 깔끔한 만족화 마감 룰로 결론을 내리세요.",
    "chip1": "5가지 결정 마비",
    "chip2": "가역 선택 마감 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 이 결정을 멈추게 만드는 요인 점검 (1 = 가벼움, 5 = 완전히 멈춤)",
    "step1Title": "지금 이 선택이 결론 나지 않고 머릿속에서 맴도는 진짜 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 15분 안에 \"충분히 좋은 선택\"으로 확정 지을 고민 1가지 (100% 로컬):",
    "ctaBtn": "내 결정 마감 프로토콜 보기",
    "resultBadge": "2단계 • 결정 마비 탈출 실행 프로토콜",
    "noteTitle": "15분 안에 마무리할 나의 선택",
    "meterLabel": "결단 실행 탄력도",
    "scriptTitle": "비교 탐색을 끝내는 만족화 문장",
    "stepsTitle": "분석 마비를 즉시 끝내는 3가지 결단 규칙",
    "stickyTitle": "내 뇌가 논리형과 직관형 중 어떤 의사결정 스타일인지 궁금하신가요?",
    "stickySub": "무료 두뇌 유형 테스트로 나의 사고·판단 성향 확인하기",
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
    "title": "慢性选择困难与“双向门”决策截止倒计时 | DopaBrain",
    "heroTitle": "选择困难与“双向门”决策截止工具",
    "heroLead": "为了买哪件东西或选哪个日常安排反复比对 14 个网页几小时？在本地排查 5 大分析瘫痪心智陷阱，用“满意即可”的 15 分钟截止线清爽做决定。",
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
    "metaDesc": "为了一个随时可换的小选择开着 14 个标签页比较几个小时？本地自查 5 大分析瘫痪陷阱，用“足够好”15 分钟截止规则干脆定案。",
    "kicker": "终结分析瘫痪 • 双向门法则",
    "chip1": "5 大决策瘫痪",
    "chip2": "双向门截止规则",
    "step1Badge": "第 1 步 • 诊断是什么冻住了眼下这个决定（1 = 轻度，5 = 卡死）",
    "step1Title": "为什么这个选择一直在你脑中打转却落不了地？",
    "step1Sub": "所有输入 100% 仅保存在本地浏览器，绝不外泄个人思考。",
    "inputLabel": "选填：我准备在 15 分钟内按“足够好就行”直接敲定的那件事（100% 本地）：",
    "ctaBtn": "解锁我的决策截止协议",
    "resultBadge": "第 2 步 • 你的抗瘫痪果断决策协议",
    "noteTitle": "15 分钟内拍板完结的目标选择",
    "meterLabel": "决断推进弹性指数",
    "scriptTitle": "停止无休止对比的“足够好收官句”",
    "stepsTitle": "立刻终结过度分析瘫痪的 3 条快速法则",
    "stickyTitle": "好奇你的大脑更偏向理性逻辑还是直觉判断吗？",
    "stickySub": "60 秒体验免费大脑类型小测验",
    "stickyBtn": "大脑类型 →"
  },
  "ja": {
    "title": "慢性的な優柔不断＆「やり直せる選択」決断期限ツール | DopaBrain",
    "heroTitle": "優柔不断＆決断デッドライン設計",
    "heroLead": "やり直せるはずの選択なのに何時間も比較サイトやレビューを見続けてしまいますか？5つの決断ブレーキを整理し「十分良い」の15分締切でスッキリ決めましょう。",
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
    "metaDesc": "後から選び直せる日常の決断で14個も比較タブを開いて何時間も悩んでいますか？5つの分析麻痺トラップを整理し満足化期限ルールで即決します。",
    "kicker": "分析麻痺の解消 • 両開きドア原則",
    "chip1": "5つの麻痺トラップ",
    "chip2": "15分決断ルール",
    "step1Badge": "STEP 1 • この選択を止めている要因を確認（1 = 軽い、5 = 完全に固着）",
    "step1Title": "なぜこの決断は結論が出ないまま頭の中で回り続けているのでしょう？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：15分以内に「これで十分」と確定させる迷い1件（100% ローカル）：",
    "ctaBtn": "決断デッドラインプロトコルを作成",
    "resultBadge": "STEP 2 • 分析麻痺を終わらせる決断手順",
    "noteTitle": "15分以内に確定する今日の選択",
    "meterLabel": "決断モメンタム指数",
    "scriptTitle": "比較ループを閉じる「満足化」マントラ",
    "stepsTitle": "優柔不断をすぐ終わらせる 3 つの決断ルール",
    "stickyTitle": "自分の脳が論理型・直感型のどちらに強みを持つか見てみますか？",
    "stickySub": "無料60秒のブレインタイプ診断へ進む",
    "stickyBtn": "脳タイプ診断 →"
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
    "title": "Herramienta de Límite contra la Indecisión Crónica | DopaBrain",
    "heroTitle": "Herramienta de Plazo para Indecisión Crónica (Puerta Reversible)",
    "heroLead": "¿Comparando decenas de reseñas por una decisión cotidiana reversible? Evalúa 5 trampas de indecisión en local y cierra con la regla de lo «suficientemente bueno».",
    "metaDesc": "¿Comparando 14 pestañas por horas en una elección reversible cotidiana? Evalúa 5 trampas de parálisis por análisis en local y aplica un límite práctico.",
    "kicker": "PARÁLISIS POR ANÁLISIS • PUERTA DE DOBLE VÍA",
    "chip1": "5 Trampas Mentales",
    "chip2": "Regla Puerta Reversible",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA QUÉ CONGELA ESTA ELECCIÓN (1 = LIGERO, 5 = BLOQUEADO)",
    "step1Title": "¿Por qué sigue dando vueltas esta decisión sin cerrarse?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: La decisión que cerraré con una opción «suficientemente buena» en 15 min (100 % local):",
    "ctaBtn": "Desbloquear mi Plazo de Decisión",
    "resultBadge": "PASO 2 • TU PROTOCOLO ANTIPARÁLISIS PARA DECIDIR",
    "noteTitle": "Decisión para Cerrar en 15 Minutos",
    "meterLabel": "Índice de Impulso Decisorio",
    "scriptTitle": "Mantra de Cierre Satisfactorio",
    "stepsTitle": "3 Pasos Rápidos para Cortar la Parálisis por Análisis",
    "stickyTitle": "¿Curiosidad por cómo equilibra tu mente lógica e intuición?",
    "stickySub": "Haz gratis el Test de Tipo Cerebral en 60 segundos",
    "stickyBtn": "Tipo Cerebral →"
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
    "title": "Ferramenta de Prazo para Indecisão Crônica | DopaBrain",
    "heroTitle": "Ferramenta de Prazo para Indecisão Crônica (Porta Reversível)",
    "heroLead": "Comparando avaliações por horas sobre uma decisão comum e reversível? Audite 5 armadilhas localmente e decida com clareza pela regra do «bom o suficiente».",
    "metaDesc": "Comparando 14 abas por horas em uma escolha simples e reversível? Avalie 5 armadilhas de paralisia por análise localmente e feche com prazo objetivo.",
    "kicker": "PARALISIA POR ANÁLISE • PORTA DE MÃO DUPLA",
    "chip1": "5 Armadilhas Mentais",
    "chip2": "Regra Porta Dupla",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA O QUE TRAVA ESTA ESCOLHA (1 = LEVE, 5 = TRAVADA)",
    "step1Title": "Por que essa decisão continua girando na cabeça sem fechar?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal sai do aparelho.",
    "inputLabel": "Opcional: A escolha que vou encerrar com uma opção «boa o bastante» em 15 min (100 % local):",
    "ctaBtn": "Definir Meu Prazo de Decisão",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO ANTIPARALISIA DECISÓRIA",
    "noteTitle": "Decisão para Encerrar em 15 Minutos",
    "meterLabel": "Índice de Impulso Decisório",
    "scriptTitle": "Lema de Fechamento Satisfatório",
    "stepsTitle": "3 Movimentos Rápidos para Vencer a Paralisia por Análise",
    "stickyTitle": "Quer saber como sua mente equilibra lógica e intuição?",
    "stickySub": "Faça grátis o Quiz de Tipo Cerebral em 60 segundos",
    "stickyBtn": "Tipo Cerebral →"
  },
  "de": {
    "title": "Chronische Unentschlossenheit & Zwei-Wege-Tür-Deadline | DopaBrain",
    "heroTitle": "Entscheidungsblockade- & Deadline-Tool",
    "heroLead": "Stundenlang Rezensionen wälzen für eine Wahl, die du leicht korrigieren kannst? Prüfe 5 Grübel-Fallen lokal und beende die Schleife sauber per Satisficer-Deadline.",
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
    "metaDesc": "Stundenlang 14 Tabs für eine umkehrbare Alltagsentscheidung vergleichen? Bewerte 5 Analyse-Paralyse-Fallen lokal und schließe mit dem 15-Minuten-Limit sauber ab.",
    "kicker": "ANALYSE-PARALYSE • ZWEI-WEGE-TÜR",
    "chip1": "5 Paralyse-Fallen",
    "chip2": "Zwei-Wege-Regel",
    "step1Badge": "SCHRITT 1 • WARUM STOCKT DIESE WAHL? (1 = LEICHT, 5 = FESTGEFAHREN)",
    "step1Title": "Warum kreist diese Entscheidung endlos im Kopf ohne Abschluss?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Die Wahl, die ich binnen 15 Min mit „gut genug“ abschließe (100 % lokal):",
    "ctaBtn": "Entscheidungs-Deadline aktivieren",
    "resultBadge": "SCHRITT 2 • DEIN ANTI-PARALYSE-ENTSCHEIDUNGSPROTOKOLL",
    "noteTitle": "Entscheidung zum Abschluss in 15 Minuten",
    "meterLabel": "Entscheidungs-Elan",
    "scriptTitle": "Abschluss-Mantra gegen endloses Optimieren",
    "stepsTitle": "3 schnelle Schritte aus der Analyse-Paralyse",
    "stickyTitle": "Wie balanciert dein Kopf von Natur aus Logik vs. Intuition?",
    "stickySub": "Mache jetzt den kostenlosen 60-Sekunden-Gehirntyp-Test",
    "stickyBtn": "Gehirntyp →"
  },
  "fr": {
    "title": "Outil Anti-Indécision Chronique & Règle Porte Réversible | DopaBrain",
    "heroTitle": "Outil Anti-Indécision & Limite 15 Min",
    "heroLead": "À comparer 14 avis pendant des heures pour une option facilement modifiable ? Auditez 5 pièges en local et tranchez sereinement avec la règle de satisfaction.",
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
    "metaDesc": "Des heures devant 14 onglets pour un choix réversible ? Évaluez 5 pièges de paralysie d’analyse en local et appliquez la limite de 15 minutes « assez bien ».",
    "kicker": "PARALYSIE D’ANALYSE • PORTE RÉVERSIBLE",
    "chip1": "5 pièges d’analyse",
    "chip2": "Règle porte réversible",
    "step1Badge": "ÉTAPE 1 • QU’EST-CE QUI FIGE CE CHOIX ? (1 = LÉGER, 5 = BLOQUÉ)",
    "step1Title": "Pourquoi cette décision boucle-t-elle sans se fermer ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Le choix que je tranche avec « assez bien » sous 15 min (100 % local) :",
    "ctaBtn": "Débloquer ma date limite de choix",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DÉCISIONNEL ANTI-PARALYSIE",
    "noteTitle": "Décision à clore sous 15 minutes",
    "meterLabel": "Élan décisionnel",
    "scriptTitle": "Mantra de clôture pour arrêter de sur-comparer",
    "stepsTitle": "3 gestes rapides pour sortir de l’indécision",
    "stickyTitle": "Découvrir comment votre cerveau dose logique et intuition ?",
    "stickySub": "Faites gratuitement le quiz Type de Cerveau en 60 s",
    "stickyBtn": "Type de Cerveau →"
  },
  "ru": {
    "title": "Инструмент от хронической нерешительности | DopaBrain",
    "heroTitle": "Инструмент от хронической нерешительности",
    "heroLead": "Снимите паралич анализа в обратимых выборах правилом 10-минутного дедлайна.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "क्रोनिक इंडिसीजन व डेडलाइन टूल | DopaBrain",
    "heroTitle": "क्रोनिक इंडिसीजन व डेडलाइन टूल",
    "heroLead": "10-मिनट के सैटिस्फाइसर नियम से बार-बार तुलना करने की आदत और निर्णय अवरोध तोड़ें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Alat Anti-Ragu & Batas Keputusan | DopaBrain",
    "heroTitle": "Alat Anti-Ragu & Batas Keputusan",
    "heroLead": "Hentikan kelumpuhan analisis pada pilihan fleksibel dengan batas waktu 10 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kronik Kararsızlık ve Karar Sınırı Aracı | DopaBrain",
    "heroTitle": "Kronik Kararsızlık ve Karar Sınırı Aracı",
    "heroLead": "Geri dönülebilir seçimlerdeki analiz felcini 10 dakikalık net kuralla bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "tab_hoarding",
    "en": "Infinite Comparison Tabs — Opening more reviews even after 2 good options already meet your needs",
    "ko": "무한 비교 탭 증식 — 이미 조건에 맞는 후보가 2개 있는데도 리뷰를 계속 더 찾음",
    "zh": "无穷比较标签页 — 明明前两个候选就够好了，却忍不住继续搜评价",
    "ja": "比較タブの無限増殖 — 条件を満たす候補が2つあるのに延々とレビューを探し続ける",
    "de": "Endlose Vergleichstabs — Weiter Testberichte öffnen, obwohl schon 2 Optionen passen",
    "fr": "Inflation d’onglets — Continuer de comparer alors que 2 options conviennent déjà",
    "es": "Pestañas infinitas — Seguir abriendo reseñas incluso cuando 2 opciones ya cumplen todo",
    "pt": "Abas infinitas — Continuar lendo avaliações mesmo com 2 opções já atendendo tudo"
  },
  {
    "id": "regret_fear",
    "en": "Anticipated Regret — Terrified that Option B might turn out 5% better than Option A",
    "ko": "미리 하는 후회 공포 — 선택하지 않은 B안이 5% 더 좋을까 봐 결정을 못 내림",
    "zh": "提前预支后悔 — 极度害怕没选的 B 方案其实比 A 方案好那么 5%",
    "ja": "先取り後悔の恐怖 — 選ばなかったB案が5%良かったらどうしようと固まる",
    "de": "Vorweggenommene Reue — Angst, Option B könnte 5 % besser sein als Option A",
    "fr": "Peur du regret anticipé — Redouter que l’option B soit 5 % meilleure que la A",
    "es": "Miedo anticipado a equivocarte — Temer que la opción B resulte un 5 % mejor que la A",
    "pt": "Medo de arrependimento — Temer que a opção B seja 5 % melhor que a opção A"
  },
  {
    "id": "reversible_blindness",
    "en": "Treating Reversible as Permanent — agonizing over a low-stakes choice as if it were irreversible",
    "ko": "가역 선택 과대평가 — 바꾸거나 취소할 수 있는 선택을 평생 결정처럼 고민함",
    "zh": "把可逆当成终身制 — 对随时能改换或退订的小决策耗费终身大事般精力",
    "ja": "やり直せる選択の過大評価 — 後から変更可能な選択を一生の決断のように重く悩む",
    "de": "Umkehrbares überschätzen — Kleinigkeiten abwägen, als wären sie unumkehrbar",
    "fr": "Confondre réversible et définitif — Peser un petit choix comme un engagement à vie",
    "es": "Tratar lo reversible como eterno — Sufrir por una elección cotidiana como si fuera irreversible",
    "pt": "Tratar escolha reversível como definitiva — Sofrer numa escolha simples como se fosse para sempre"
  },
  {
    "id": "poll_everyone",
    "en": "Crowdsourcing Doubt — Asking 4 friends for opinions and getting even more confused",
    "ko": "과잉 의견 수집 — 지인 여러 명에게 물어보다 오히려 기준이 더 흔들림",
    "zh": "四处问意见更乱 — 问了一圈四个朋友，听完各自标准反而彻底拿不定主意",
    "ja": "意見聞きすぎ迷子 — 友人4人に相談して逆に基準がバラバラになり混乱する",
    "de": "Zweifel-Crowdsourcing — 4 Freunde fragen und am Ende noch verwirrter sein",
    "fr": "Sondage en boucle — Demander à 4 proches et finir encore plus perdu(e)",
    "es": "Encuestar dudas — Pedir opinión a 4 amigos distintos y quedar aún más confundido",
    "pt": "Terceirizar a dúvida — Perguntar a 4 amigos e ficar com mais confusão ainda"
  },
  {
    "id": "no_cutoff",
    "en": "Zero Decision Deadline — Leaving the choice open indefinitely so it taxes mental RAM all week",
    "ko": "마감 시한 부재 — 언제 결정할지 정하지 않아 일주일 내내 머릿속 메모리를 점유함",
    "zh": "毫无拍板截止时限 — 一直悬而未决，整整一周平白占着大脑内存",
    "ja": "締切ライン不在 — いつ決めるか決めないため一週間ずっと頭のRAMを占領する",
    "de": "Keine Entscheidungsfrist — Wahl offenlassen, bis sie tagelang den Kopf blockiert",
    "fr": "Zéro date limite — Laisser le choix ouvert et encombrer son esprit toute la semaine",
    "es": "Cero límite de tiempo — Dejar la elección abierta toda la semana gastando memoria mental",
    "pt": "Sem prazo limite — Deixar a escolha aberta indefinidamente drenando RAM mental"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Maximizer Paralysis — Flip the Coin & Use the 10-Minute Cutoff",
      "D": "Psychologist Barry Schwartz showed \"maximizers\" who hunt for the absolute optimal option report more regret and exhaustion than \"satisficers\" who pick the first option meeting their top 2 criteria.",
      "S": "\"This is a reversible two-way door. Choosing a good option now and reclaiming 2 hours of peace beats finding a 3% better option tonight.\"",
      "L": [
        "Write down ONLY 2 non-negotiable criteria (e.g., budget + date). Eliminate everything else.",
        "Set a 10-minute timer; whichever remaining finalist meets both criteria gets locked in when it rings.",
        "Immediately close all comparison tabs and do NOT check reviews again after deciding."
      ]
    },
    "ko": {
      "T": "극대화 완벽 마비 — 10분 마감 타이머와 2개 기준 컷오프를 즉시 적용하세요",
      "D": "배리 슈워츠의 선택의 역설 연구에 따르면 최고의 1%를 끝까지 찾으려는 극대화형보다 핵심 기준 2가지를 충족하는 첫 대안을 고르는 만족화형이 훨씬 덜 후회하고 더 행복합니다.",
      "S": "\"이건 나중에 바꿀 수 있는 문이야. 3% 더 나은 선택을 찾느라 밤을 새우기보다, 지금 충분히 좋은 선택을 확정하고 내 시간을 지킬게.\"",
      "L": [
        "절대 양보할 수 없는 핵심 기준 딱 2개(예: 예산+일정)만 적고 나머지는 무시하세요.",
        "10분 타이머를 켜고 울리는 순간 2가지 기준을 통과한 후보 중 하나를 바로 확정하세요.",
        "결정 직후 모든 비교 탭을 닫고 이후에는 추가 후기를 절대 검색하지 마세요."
      ]
    },
    "zh": {
      "T": "最大化完美瘫痪 — 抛硬币或启动 10 分钟“双硬指标”强截规则",
      "D": "心理学家 Barry Schwartz 发现：一味搜寻完美最优解的“最大化者”，往往比只需满足头两条核心标准的“满意者”更焦虑、更容易事后懊悔。",
      "S": "“这是一扇随时可以回头的双向门。现在选一个好方案拿回两小时宁静，远胜过熬夜找高出 3% 的选项。”",
      "L": [
        "只写下 2 条绝不让步的硬门槛（比如预算与日期），其他条件一律忽略。",
        "开 10 分钟倒计时；响铃时仍同时跨过这两道门槛的剩余选项里闭眼锁定其一。",
        "一旦敲定立刻关光所有比价标签页——严禁回看新评价。"
      ]
    },
    "ja": {
      "T": "最大化トラップ麻痺 — 2条件カットオフと10分タイマーで今すぐ確定しよう",
      "D": "心理学者バリー・シュワルツは、完璧な1位を探し続ける「マキシマイザー」より、必須条件2つを満たす最初の案で満足する「サティスファイサー」の方が後悔が少なく幸福度が高いと示しました。",
      "S": "「これは後から行き来できる両開きドアだ。今夜3%良い案を探して消耗するより、十分良い選択を決めて2時間の平穏を取り戻す。」",
      "L": [
        "絶対に譲れない基準をたった2つ（例：予算＋日程）だけ書き、他は無視する。",
        "10分タイマーをかけ、鳴った時点で両条件を満たす候補の1つを迷わず確定する。",
        "決めた瞬間に比較タブを全部閉じ、その後は追加レビューを絶対に検索しない。"
      ]
    },
    "de": {
      "T": "Maximierer-Lähmung — Münze werfen & 10-Minuten-Cutoff anwenden",
      "D": "Psychologe Barry Schwartz zeigte: „Maximierer“, die ewig die absolut beste Option suchen, empfinden deutlich mehr Reue als „Satisficer“, die bei den Top-2-Kriterien zugreifen.",
      "S": "„Das ist eine umkehrbare Zwei-Wege-Tür. Jetzt gut wählen und 2 Stunden Ruhe retten schlägt 3 % Optimierung heute Nacht.“",
      "L": [
        "Schreibe NUR 2 unumstößliche Kriterien auf (z. B. Budget + Datum). Alles andere streichen.",
        "Stelle einen 10-Min-Timer: Was beim Klingeln beide Kriterien erfüllt, wird gelockt.",
        "Schließe sofort danach alle Vergleichstabs – absolut kein Nach-Checken."
      ]
    },
    "fr": {
      "T": "Paralysie du maximaliste — Appliquez le couperet des 10 minutes",
      "D": "Le psychologue Barry Schwartz a montré que ceux qui cherchent le choix parfait regrettent davantage et s’épuisent plus que ceux qui retiennent la première option répondant à 2 critères clés.",
      "S": "« C’est une porte réversible. Choisir une bonne option maintenant et regagner 2h de paix bat chercher un gain de 3 % ce soir. »",
      "L": [
        "Notez SEULEMENT 2 critères non négociables (ex. budget + date) et oubliez le reste.",
        "Lancez un minuteur de 10 min ; à la sonnerie, validez un finaliste qui coche ces 2 critères.",
        "Fermez aussitôt tous les onglets comparatifs — interdiction de relire des avis ensuite."
      ]
    },
    "es": {
      "T": "Parálisis maximizadora — Lanza la moneda y usa corte de 10 minutos",
      "D": "Barry Schwartz demostró que quienes buscan la opción perfecta sienten más agotamiento y arrepentimiento que quienes eligen la primera opción que cumple sus 2 criterios clave.",
      "S": "«Esta es una puerta reversible de doble sentido. Elegir algo bueno ahora y recuperar 2 horas de paz vale más que buscar un 3 % extra.»",
      "L": [
        "Escribe SOLO 2 criterios no negociables (ej. presupuesto + fecha) y descarta el resto.",
        "Pon un temporizador de 10 minutos; al sonar, cierra la primera finalista que cumpla ambos.",
        "Cierra todas las pestañas de comparación al instante y no mires reseñas después de decidir."
      ]
    },
    "pt": {
      "T": "Paralisia maximizadora — Corte com prazo rígido de 10 minutos",
      "D": "Barry Schwartz mostrou que «maximizadores» obcecados pela escolha perfeita relatam mais cansaço e arrependimento do que quem escolhe o primeiro item que atende aos 2 critérios principais.",
      "S": "«Essa porta é reversível de mão dupla. Escolher uma boa opção agora e ganhar 2 horas de paz vence caçar 3 % de perfeição.»",
      "L": [
        "Anote APENAS 2 critérios inegociáveis (ex.: preço + prazo) e elimine o resto.",
        "Marque 10 minutos no timer; ao tocar, trave a finalista que cumpre ambos.",
        "Feche todas as abas comparativas na hora e não olhe mais avaliações depois."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Option Drag — Narrow to Two Finalists & Pick Your Tie-Breaker",
      "D": "You already have enough data—what is missing is a clean stopping rule. Cut your shortlist to two and let ease or speed break the tie.",
      "S": "\"When two options are within 10% of each other, either choice works—the real win is finishing the choice.\"",
      "L": [
        "Delete all but your top 2 contenders immediately.",
        "Ask: \"Which option creates less friction this week?\" and pick it.",
        "Commit to a 48-hour no-second-guessing window after clicking confirm."
      ]
    },
    "ko": {
      "T": "후보 과다 지연 — 최종 2개만 남기고 단순한 타이브레이커로 끝내세요",
      "D": "정보는 이미 충분합니다. 지금 필요한 건 추가 검색이 아니라 종료 규칙입니다. 최종 2개로 압축하고 간편함 기준으로 마무리하세요.",
      "S": "\"두 선택지가 비슷하다면 어느 쪽을 골라도 괜찮아. 진짜 승리는 고민을 끝내는 거야.\"",
      "L": [
        "상위 후보 2개만 남기고 나머지 비교 자료는 지금 바로 지우세요.",
        "\"이번 주 내 에너지를 덜 쓰는 쪽은 어느 쪽인가?\"로 최종 결정을 내리세요.",
        "확정 후 48시간 동안은 다시 비교 검색하지 않겠다고 스스로 약속하세요."
      ]
    },
    "zh": {
      "T": "选项冗余拖延 — 精简到最后两强，用一个简单破局尺子拍板",
      "D": "你掌握的资料早就够了——现在缺的不是再搜十分钟，而是一条干净收尾规则。砍剩最后两位，按“哪边更省心省时”直接定。",
      "S": "“两个备选差距不到 10% 时选哪边都行——真正的赢面是立刻把决定翻篇。”",
      "L": [
        "马上删光除了前两名决赛圈之外的所有对比资料。",
        "问自己：“这周选哪个能让我少折腾？”按答案直接拍板。",
        "按下确认后，约定自己 48 小时内不许反悔重查。"
      ]
    },
    "ja": {
      "T": "候補の抱えすぎ遅延 — 最終2択に絞り単純な決着ルールで終えよう",
      "D": "情報はもう十分集まっています。足りないのは追加検索ではなく「終了ルール」です。上位2つだけ残し「今週ラクなのはどちらか」で決めましょう。",
      "S": "「2つの候補の差が10%以内ならどちらを選んでも正解。本当の勝ちは悩む時間を終わらせること。」",
      "L": [
        "上位2候補だけ残して他の比較メモを今すぐ削除する。",
        "「今週より手間が少ないのはどちらか？」を最後の基準にして確定する。",
        "決定後48時間は再検索・やり直し比較をしないと自分に約束する。"
      ]
    },
    "de": {
      "T": "Options-Bremse — Auf 2 Finalisten kürzen & per Tie-Breaker entscheiden",
      "D": "Du hast längst genug Infos – es fehlt nur eine klare Stopp-Regel. Reduziere auf zwei Favoriten und lass Aufwand oder Tempo den Ausschlag geben.",
      "S": "„Liegen zwei Optionen nah beieinander, funktionieren beide – der echte Gewinn liegt im Abschließen.“",
      "L": [
        "Lösche sofort alle Vergleiche außer deinen Top 2.",
        "Frage dich: „Welche Option spart diese Woche mehr Reibung?“ und wähle sie.",
        "Halte nach der Bestätigung 48 Stunden strikte Nicht-Nachgrübel-Sperre ein."
      ]
    },
    "fr": {
      "T": "Hésitation résiduelle — Réduisez à deux finalistes et tranchez au plus simple",
      "D": "Vous avez déjà assez d’informations ; il ne manque qu’une règle d’arrêt. Ne gardez que deux options et choisissez la plus légère.",
      "S": "« Quand deux choix se tiennent à 10 % près, les deux marchent — la vraie victoire est de clore l’hésitation. »",
      "L": [
        "Supprimez tout sauf vos 2 favoris immédiatement.",
        "Demandez-vous « Quelle option génère le moins de friction cette semaine ? » et prenez-la.",
        "Tenez une règle stricte de 48 h sans seconde recherche après validation."
      ]
    },
    "es": {
      "T": "Arrastre de opciones — Reduce a 2 finalistas y desempata por simplicidad",
      "D": "Ya tienes información suficiente; solo falta una regla limpia de cierre. Quédate con dos y elige la que genere menos fricción.",
      "S": "«Cuando dos opciones rinden casi igual, cualquiera sirve; el verdadero triunfo es cerrar el tema.»",
      "L": [
        "Elimina todas excepto tus 2 mejores finalistas ahora mismo.",
        "Pregunta: «¿Cuál opción da menos fricción esta semana?» y elígela.",
        "Comprométete a 48 horas sin cuestionar tu elección tras confirmar."
      ]
    },
    "pt": {
      "T": "Arrasto de opções — Reduza para duas finalistas e use critério de desempate",
      "D": "Você já tem dados suficientes; só falta uma regra limpa de parada. Corte para duas e escolha pela leveza.",
      "S": "«Quando duas opções têm 10 % de diferença, qualquer uma funciona — a vitória real é fechar a escolha.»",
      "L": [
        "Apague todas menos as 2 finalistas imediatas.",
        "Pergunte: «Qual gera menos atrito esta semana?» e feche nela.",
        "Assuma 48 horas sem revisar ou duvidar após confirmar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Satisficer Rhythm — Keep Protecting Your Mental Bandwidth",
      "D": "You match decision effort proportionally to real stakes. Keep reserving deep research for genuinely irreversible one-way doors.",
      "S": "\"I move fast on reversible choices and save deep thinking for decisions that truly matter.\"",
      "L": [
        "Keep default go-to picks for routine weekly meals, travel, and purchases.",
        "Use a 5-minute cap on small purchases under your preset threshold.",
        "Notice how much lighter your mind feels when open loops stay closed."
      ]
    },
    "ko": {
      "T": "명쾌한 만족화 결단력 — 지금의 깔끔한 선택 속도를 유지하세요",
      "D": "선택의 중요도에 맞춰 고민 시간을 정확히 배분하고 있습니다. 진짜 되돌리기 어려운 큰 결정에만 깊은 분석을 아껴 쓰세요.",
      "S": "\"바꿀 수 있는 선택은 빠르게 확정하고, 깊은 고민은 진짜 중요한 결정에만 쓴다.\"",
      "L": [
        "식사·일상 구매 같은 반복 선택은 나만의 기본값(Default)을 유지하세요.",
        "일정 금액 이하의 소소한 선택에는 5분 상한 룰을 계속 활용하세요.",
        "열린 고민을 빨리 닫았을 때 얻는 머릿속 가벼움을 즐기세요."
      ]
    },
    "zh": {
      "T": "干脆的满意决断节奏 — 继续保护你的脑力带宽",
      "D": "你很会按决策真实分量去分配思考时间。把深度推敲留给真正难以逆转的大事，日常琐事保持干脆轻盈最划算。",
      "S": "“可逆转的小决定我飞快推进，深思熟虑只留给真正关键的路口。”",
      "L": [
        "每周餐食、出行、日常采买维持几个固定的常用“默认推荐项”。",
        "低于设定预算门槛的小消费坚持 5 分钟拍板封顶。",
        "细品把琐碎待定项快速关掉后，脑袋里省出来的轻快清净。"
      ]
    },
    "ja": {
      "T": "爽快なサティスファイサー — 脳の帯域を守り続けよう",
      "D": "事柄の重みに応じて悩む時間を的確に配分できています。本当に戻れない大きな選択だけに深い分析を取っておきましょう。",
      "S": "「やり直せる選択は素早く決め、深い思考は本当に大切な分岐点だけに残す。」",
      "L": [
        "普段の食事・移動・日用品には自分なりの「定番デフォルト」を保つ。",
        "あらかじめ決めた金額以下の買い物には5分上限ルールを続ける。",
        "未決案件を素早く閉じたときに得られる頭の軽さを味わう。"
      ]
    },
    "de": {
      "T": "Klarer Satisficer-Rhythmus — Mentale Bandbreite weiter schützen",
      "D": "Du dosierst Denkmühe passgenau nach echtem Gewicht. Spare tiefe Analyse konsequent für seltenere Einbahnstraßen-Entscheidungen auf.",
      "S": "„Bei umkehrbaren Wahlen handle ich zügig und spare tiefes Denken für echte Weichenstellungen.“",
      "L": [
        "Nutze verlässliche Standard-Favoriten für Alltagskauf, Essen und Reisen.",
        "Halte bei kleineren Summen unter deinem Limit das 5-Minuten-Zeitdach bei.",
        "Genieße den freien Kopf durch rasch geschlossene offene Schleifen."
      ]
    },
    "fr": {
      "T": "Rythme décisionnel fluide — Préservez votre bande passante",
      "D": "Vous dosez justement votre effort selon l’enjeu réel. Réservez l’analyse poussée aux rares choix vraiment irréversibles.",
      "S": "« Je tranche vite les choix réversibles et je garde ma réflexion pour les décisions majeures. »",
      "L": [
        "Gardez des choix par défaut fiables pour repas, trajets et achats courants.",
        "Maintenez un plafond de 5 minutes sous votre seuil budgétaire courant.",
        "Savourez l’esprit léger que procurent ces boucles rapidement fermées."
      ]
    },
    "es": {
      "T": "Ritmo decisorio ágil — Sigue protegiendo tu ancho de banda mental",
      "D": "Ajustas bien tu esfuerzo al peso real de cada elección. Guarda el análisis profundo solo para decisiones realmente irreversibles.",
      "S": "«Decido rápido lo reversible y guardo mi energía para lo que de verdad cambia mi vida.»",
      "L": [
        "Mantén elecciones por defecto para comidas, viajes y compras pequeñas.",
        "Usa tope de 5 minutos en gastos menores bajo tu umbral habitual.",
        "Nota lo liviana que se siente la mente al cerrar pendientes."
      ]
    },
    "pt": {
      "T": "Ritmo decisório ágil — Continue protegendo sua energia mental",
      "D": "Você ajusta bem o esforço de análise ao risco real. Reserve pesquisa longa apenas para decisões verdadeiramente irreversíveis.",
      "S": "«Decido rápido o que é reversível e guardo foco profundo para escolhas que importam de verdade.»",
      "L": [
        "Mantenha escolhas padrão para refeições, rotas e compras rotineiras.",
        "Use teto de 5 minutos para pequenas compras abaixo do seu limite definido.",
        "Repare como a mente fica mais leve com poucas abas abertas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_chronic_indecision_v1";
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
      window.gtag('event', "chronic_indecision_complete", {
        tool_slug: "chronic-indecision-deadline-tool",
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
      var shareUrl = "https://dopabrain.com/portal/tools/chronic-indecision-deadline-tool.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "chronic-indecision-deadline-tool",
        filename: "dopabrain-chronic-indecision-deadline-tool-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
        accent2: "#ef4444"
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
