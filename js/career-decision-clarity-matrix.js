/* High-Stakes Career Decision Clarity Matrix
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "High-Stakes Career Decision Clarity Matrix | DopaBrain",
    "metaDesc": "Torn between staying, pivoting, or taking a new offer while overthinking every downside? Weigh 5 decision-clarity dimensions locally and define one low-risk 14-day test.",
    "kicker": "CAREER CROSSROADS • VALUES & ENERGY MATRIX",
    "heroTitle": "High-Stakes Career Decision Clarity Matrix",
    "heroLead": "Torn between staying, pivoting, or taking a new offer while overthinking every downside? Weigh 5 decision-clarity dimensions locally and define one low-risk 14-day test.",
    "chip1": "5 Decision Axes",
    "chip2": "14-Day Low-Risk Test",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE CURRENT CAREER DECISION FRICTION (1 = CLEAR, 5 = FOGGY)",
    "step1Title": "What is clouding your career decision right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE concrete question I can test in the next 14 days (100% local):",
    "ctaBtn": "Build My Career Clarity Plan",
    "resultBadge": "STEP 2 • YOUR CAREER CLARITY & EXPERIMENT PLAN",
    "noteTitle": "My 14-Day Real-World Evidence Test",
    "meterLabel": "Decision Clarity Readiness",
    "scriptTitle": "Anti-Regret Decision Framing Line",
    "stepsTitle": "3 Structured Moves to Move From Overthinking to Evidence",
    "stickyTitle": "Curious what your future priorities are trying to tell you?",
    "stickySub": "Explore the free Future Self Perspective Check next",
    "stickyBtn": "Future Self →",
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
    "title": "커리어·이직 결정 명료도 매트릭스 | DopaBrain",
    "metaDesc": "현 직장 유지·이직·커리어 전환 사이에서 밤새 고민만 반복되나요? 5가지 커리어 결정 축을 비공개로 점검하고 부담 없는 14일 현실 검증 실험을 설계하세요.",
    "kicker": "커리어 결정 나침반 · 가치와 에너지 매트릭스",
    "heroTitle": "커리어·이직 결정 명료도 매트릭스",
    "heroLead": "현 직장 유지·이직·커리어 전환 사이에서 밤새 고민만 반복되나요? 5가지 커리어 결정 축을 비공개로 점검하고 부담 없는 14일 현실 검증 실험을 설계하세요.",
    "chip1": "5가지 결정 축",
    "chip2": "14일 검증 실험",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 커리어 고민 마찰도 점검 (1 = 명확, 5 = 혼란)",
    "step1Title": "지금 커리어 선택을 가장 흐리게 만드는 고민 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앞으로 14일 안에 직접 확인해 볼 수 있는 현실 질문 1가지 (100% 로컬):",
    "ctaBtn": "내 커리어 결정 명료화 플랜 보기",
    "resultBadge": "2단계 • 커리어 명료화 & 14일 실험 플랜",
    "noteTitle": "나의 14일 현실 검증 실험",
    "meterLabel": "결정 명료도 지수",
    "scriptTitle": "후회를 줄이는 결정 관점 문장",
    "stepsTitle": "고민에서 확실한 근거로 옮기는 3단계",
    "stickyTitle": "미래의 내가 중요하게 여길 삶의 방향이 궁금하신가요?",
    "stickySub": "무료 미래의 나 관점 테스트로 장기 우선순위 확인",
    "stickyBtn": "미래의 나 →",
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
    "title": "高权重职业选择与跳槽清晰度矩阵 | DopaBrain",
    "heroTitle": "职业选择与跳槽清晰度矩阵",
    "heroLead": "在留任、转行或换新机会之间越想越乱？从本地评估 5 大决策干扰维，设计 1 项低风险的 14 天实证小测试，用事实代替空想。",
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
    "metaDesc": "在留任、转行还是接下新 Offer 之间反复纠结最坏结果？本地权衡 5 大职业决策维度，定下 1 个低风险 14 天现实验证。",
    "kicker": "职业路口 • 价值与能量矩阵",
    "chip1": "5 大决策维度",
    "chip2": "14 天低风险验证",
    "step1Badge": "第 1 步 • 评估当前职业抉择迷雾（1 = 清晰，5 = 迷茫纠结）",
    "step1Title": "眼下究竟是什么模糊了你的职业选择判断？",
    "step1Sub": "所有评分与思考记录 100% 仅保存在本地浏览器，绝不外泄。",
    "inputLabel": "选填：未来 14 天内我能实地验证的 1 个具体核心疑问（100% 本地）：",
    "ctaBtn": "生成我的职业清晰度方案",
    "resultBadge": "第 2 步 • 你的职业清晰度与 14 天试验计划",
    "noteTitle": "我的 14 天现实验证小试验",
    "meterLabel": "决策清晰准备度",
    "scriptTitle": "减少日后遗憾的决策视角宣言",
    "stepsTitle": "从反复空想迈向现实依据的 3 步行动",
    "stickyTitle": "想知道未来的自己真正在意什么方向吗？",
    "stickySub": "体验免费“未来自己视角”自测卡片",
    "stickyBtn": "未来视角 →"
  },
  "ja": {
    "title": "キャリア・転職意思決定クリアリティ行列 | DopaBrain",
    "heroTitle": "キャリア・転職 意思決定マトリクス",
    "heroLead": "今の仕事に残るか、動くか、新天地へ行くかで頭の中が堂々巡りしていませんか？5つの迷い軸を整理し、14日間の小さな現実検証プランを作りましょう。",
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
    "metaDesc": "現職維持・異動・転職の間で悪い結果ばかり考えて迷っていませんか？5つの判断軸をローカルで評価し、低リスクの14日間検証実験を設計します。",
    "kicker": "キャリア分岐点 • 価値観とエネルギー軸",
    "chip1": "5つの判断軸",
    "chip2": "14日間検証プラン",
    "step1Badge": "STEP 1 • キャリア判断の霧をチェック（1 = 明確、5 = 深い迷い）",
    "step1Title": "今、あなたのキャリア判断を最も曇らせている要因は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：今後14日以内に自分で確かめられる具体的な疑問1つ（100% ローカル）：",
    "ctaBtn": "キャリア明晰化プランを作成",
    "resultBadge": "STEP 2 • 意思決定クリア＆14日実験計画",
    "noteTitle": "私の14日間リアル検証テスト",
    "meterLabel": "意思決定の明晰度",
    "scriptTitle": "後悔を減らすための視点リフレーム文面",
    "stepsTitle": "考えすぎから「現場の根拠」へ移る 3 ステップ",
    "stickyTitle": "未来の自分が大切にしたい人生の方向性を見てみますか？",
    "stickySub": "無料「未来の自分」視点チェックへ進む",
    "stickyBtn": "未来の自分 →"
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
    "title": "Matriz de Claridad para Decisiones de Carrera | DopaBrain",
    "heroTitle": "Matriz de Claridad para Decisiones Clave de Carrera",
    "heroLead": "¿Dudando entre quedarte, pivotar o tomar una oferta mientras analizas cada riesgo? Evalúa 5 dimensiones laborales en local y define un experimento seguro de 14 días.",
    "metaDesc": "¿Indeciso entre quedarte, cambiar de rumbo o aceptar una oferta? Evalúa 5 ejes de decisión laboral en local y diseña una prueba real de 14 días de bajo riesgo.",
    "kicker": "ENCRUCIJADA LABORAL • MATRIZ DE VALORES Y ENERGÍA",
    "chip1": "5 Ejes de Decisión",
    "chip2": "Prueba de 14 Días",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE LA NIEBLA EN TU DECISIÓN LABORAL (1 = CLARA, 5 = CONFUSA)",
    "step1Title": "¿Qué está nublando tu decisión profesional ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato laboral sale de aquí.",
    "inputLabel": "Opcional: La ÚNICA pregunta real que puedo probar en los próximos 14 días (100 % local):",
    "ctaBtn": "Construir mi Plan de Claridad Laboral",
    "resultBadge": "PASO 2 • TU PLAN DE CLARIDAD Y PRUEBA DE CARRERA",
    "noteTitle": "Mi Prueba de Evidencia Real en 14 Días",
    "meterLabel": "Preparación para Decidir con Claridad",
    "scriptTitle": "Marco Anti-Arrepentimiento para Decidir",
    "stepsTitle": "3 Pasos Estructurados para Pasar de Dar Vueltas a Evidencia",
    "stickyTitle": "¿Curiosidad por lo que tus prioridades futuras señalan?",
    "stickySub": "Explora gratis el Perfil de Tu Yo Futuro",
    "stickyBtn": "Yo Futuro →"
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
    "title": "Matriz de Clareza para Decisões de Carreira | DopaBrain",
    "heroTitle": "Matriz de Clareza para Decisões Importantes de Carreira",
    "heroLead": "Em dúvida entre ficar, pivotar ou aceitar uma nova vaga enquanto pensa em cada risco? Avalie 5 dimensões localmente e crie um teste real de 14 dias.",
    "metaDesc": "Dividido entre ficar, mudar de área ou aceitar uma proposta? Avalie 5 eixos de decisão profissional localmente e defina um teste de 14 dias de baixo risco.",
    "kicker": "ENCRUZILHADA PROFISSIONAL • MATRIZ DE VALORES E ENERGIA",
    "chip1": "5 Eixos de Decisão",
    "chip2": "Teste de 14 Dias",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE A NÉVOA DA DECISÃO ATUAL (1 = CLARA, 5 = CONFUSA)",
    "step1Title": "O que está nublando sua decisão profissional neste momento?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada profissional é enviado.",
    "inputLabel": "Opcional: A ÚNICA dúvida concreta que posso testar nos próximos 14 dias (100 % local):",
    "ctaBtn": "Montar Plano de Clareza Profissional",
    "resultBadge": "PASSO 2 • SEU PLANO DE CLAREZA E EXPERIMENTO DE CARREIRA",
    "noteTitle": "Meu Teste de Evidência Real em 14 Dias",
    "meterLabel": "Prontidão para Decidir com Clareza",
    "scriptTitle": "Enquadramento Antiarrependimento para Decidir",
    "stepsTitle": "3 Passos Práticos para Sair da Ruminação Rumo a Dados",
    "stickyTitle": "Quer descobrir o que suas prioridades futuras apontam?",
    "stickySub": "Explore grátis o Perfil do Seu Eu Futuro",
    "stickyBtn": "Eu Futuro →"
  },
  "de": {
    "title": "Karriere-Entscheidungs-Klarheitsmatrix | DopaBrain",
    "heroTitle": "Karriere-Entscheidungs-Klarheitsmatrix",
    "heroLead": "Hin- und hergerissen zwischen Bleiben, Neuorientierung oder neuem Job und endlos am Grübeln? Gewichte 5 Entscheidungsdimensionen lokal für einen klaren 14-Tage-Test.",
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
    "metaDesc": "Zerrissen zwischen Bleiben, Wechseln oder neuem Angebot? Bewerte 5 Karriere-Faktoren lokal und definiere einen risikoarmen 14-Tage-Realitätstest.",
    "kicker": "KARRIERE-WEICHE • WERTE- & ENERGIEMATRIX",
    "chip1": "5 Entscheidungsachsen",
    "chip2": "14-Tage-Test",
    "step1Badge": "SCHRITT 1 • ENTSCHEIDUNGSNEBEL PRÜFEN (1 = KLAR, 5 = NEBELIG)",
    "step1Title": "Was vernebelt deine Karriereentscheidung genau jetzt am meisten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal und privat in deinem Browser.",
    "inputLabel": "Optional: Die EINE konkrete Frage für die nächsten 14 Tage (100 % lokal):",
    "ctaBtn": "Meinen Karriere-Klarheitsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN KLARHEITS- & TESTPLAN",
    "noteTitle": "Mein 14-Tage-Realitätsbeleg",
    "meterLabel": "Entscheidungsklarheit",
    "scriptTitle": "Entscheidungsrahmen gegen spätere Reue",
    "stepsTitle": "3 strukturierte Schritte vom Grübeln zu echten Belegen",
    "stickyTitle": "Neugierig, welche Prioritäten dein zukünftiges Ich sieht?",
    "stickySub": "Entdecke als Nächstes den kostenlosen Zukunfts-Ich-Check",
    "stickyBtn": "Zukunfts-Ich →"
  },
  "fr": {
    "title": "Matrice de Clarté Décision de Carrière | DopaBrain",
    "heroTitle": "Matrice Clarté Décision de Carrière",
    "heroLead": "Partagé(e) entre rester, pivoter ou accepter un nouveau poste ? Évaluez 5 dimensions décisionnelles en local et passez de la rumination à un mini-test concret de 14 jours.",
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
    "metaDesc": "Partagé(e) entre rester, changer ou accepter une offre en ressassant tous les risques ? Pesez 5 axes de décision en local et définissez un test concret sur 14 jours.",
    "kicker": "CARREFOUR PRO • VALEURS & ÉNERGIE",
    "chip1": "5 axes de choix",
    "chip2": "Test doux 14 jours",
    "step1Badge": "ÉTAPE 1 • MESURER LE BROUILLARD DÉCISIONNEL (1 = CLAIR, 5 = FLOU)",
    "step1Title": "Qu’est-ce qui brouille le plus votre choix de carrière en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : L’UNIQUE question concrète à tester sous 14 jours (100 % local) :",
    "ctaBtn": "Construire mon plan de clarté pro",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE CLARTÉ & D’EXPÉRIENCE",
    "noteTitle": "Mon test terrain sur 14 jours",
    "meterLabel": "Préparation et clarté du choix",
    "scriptTitle": "Phrase-cadre anti-regret pour décider",
    "stepsTitle": "3 étapes pour passer de l’hésitation aux faits",
    "stickyTitle": "Curieux(se) de savoir ce qui comptera pour votre Moi futur ?",
    "stickySub": "Explorez le bilan gratuit Perspective Moi Futur",
    "stickyBtn": "Moi Futur →"
  },
  "ru": {
    "title": "Матрица ясности карьерного выбора | DopaBrain",
    "heroTitle": "Матрица ясности карьерного выбора",
    "heroLead": "Оцените 5 факторов выбора работы и наметьте безопасный 14-дневный тест.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "करियर निर्णय स्पष्टता मैट्रिक्स | DopaBrain",
    "heroTitle": "करियर निर्णय स्पष्टता मैट्रिक्स",
    "heroLead": "5 करियर निर्णय पहलुओं को तौलें और 14-दिन का कम-जोखिम प्रयोग तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Matriks Kejelasan Keputusan Karier | DopaBrain",
    "heroTitle": "Matriks Kejelasan Keputusan Karier",
    "heroLead": "Timbang 5 dimensi keputusan karier secara privat dan rancang uji coba 14 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kariyer Kararı Netlik Matrisi | DopaBrain",
    "heroTitle": "Kariyer Kararı Netlik Matrisi",
    "heroLead": "5 kariyer karar boyutunu analiz edin ve risksiz 14 günlük deneme planı kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sunk_cost",
    "en": "Sunk-Cost Pull — Staying mostly because of years already invested rather than future fit",
    "ko": "매몰 비용 집착 — 앞으로의 적합성보다 그동안 들인 시간이 아까워 버팀",
    "zh": "沉没成本牵绊 — 留下来主要是舍不得已投入的年资，而非未来契合度",
    "ja": "サンクコスト執着 — 今後の適性より「これまでかけた年数」が惜しくて離れられない",
    "de": "Sunk-Cost-Sog — Bleiben vor allem wegen investierter Jahre statt künftiger Passung",
    "fr": "Coûts irrécupérables — Rester surtout pour les années passées plutôt que pour l’avenir",
    "es": "Peso del costo hundido — Quedarte sobre todo por los años invertidos y no por encaje futuro",
    "pt": "Peso do custo afundado — Ficar mais pelos anos já investidos do que pelo encaixe futuro"
  },
  {
    "id": "status_pressure",
    "en": "External Status Noise — Weighing prestige or others’ expectations above daily energy",
    "ko": "타인 시선 압박 — 매일의 에너지보다 타이틀·주변 기대를 더 크게 의식함",
    "zh": "外界体面杂音 — 把头衔光环和他人期待看得比日常消耗更重",
    "ja": "他人の目・体裁圧 — 毎日のエネルギーより肩書きや周囲の期待を気にしすぎる",
    "de": "Status-Rauschen von außen — Prestige und fremde Erwartungen über Tagesenergie stellen",
    "fr": "Bruit de statut social — Placer prestige ou regard d’autrui avant votre énergie réelle",
    "es": "Ruido de estatus externo — Poner prestigio o expectativas ajenas por encima de tu energía diaria",
    "pt": "Ruído de status externo — Pesar prestígio ou opinião alheia acima da sua energia diária"
  },
  {
    "id": "energy_mismatch",
    "en": "Chronic Energy Drain — Feeling depleted by core daily tasks, not just temporary crunch",
    "ko": "핵심 업무 소진 — 일시적 바쁨이 아니라 일상 업무 자체에서 지속적 방전",
    "zh": "核心工作慢性耗竭 — 不是短期加班忙，而是每天核心任务本身在吸干你",
    "ja": "日常業務の慢性消耗 — 一時的な繁忙期ではなく中心業務そのもので毎日消耗している",
    "de": "Chronischer Energieräuber — Kernaufgaben laugen dauerhaft aus, nicht nur Spitzenzeiten",
    "fr": "Usure de fond quotidienne — Le cœur même du poste vous épuise durablement",
    "es": "Desgaste crónico — Sentirte vaciado por las tareas centrales del rol, no solo por una mala semana",
    "pt": "Dreno crônico de energia — Esgotar-se com as tarefas centrais da rotina, não só num pico pontual"
  },
  {
    "id": "missing_data",
    "en": "Imagining Instead of Testing — Ruminating in your head without talking to people on the inside",
    "ko": "상상만 반복 — 현직자 대화나 작은 실험 없이 머릿속 시뮬레이션만 돌림",
    "zh": "只空想不调研 — 只在脑内推演利弊，还没和圈内人聊过真实情况",
    "ja": "検証なき頭内シミュレーション — 現場の人に聞いたり試したりせず頭だけで悩んでいる",
    "de": "Grübeln statt Testen — Im Kopf durchspielen, ohne mit Insidern gesprochen zu haben",
    "fr": "Imaginer au lieu d’enquêter — Tourner en rond sans parler à des gens du domaine",
    "es": "Imaginar en vez de contrastar — Dar vueltas mentales sin hablar con gente que ya está dentro",
    "pt": "Imaginar em vez de testar — Ruminar hipóteses sem conversar com quem já atua na área"
  },
  {
    "id": "all_or_nothing",
    "en": "Permanent-Choice Fear — Treating the next step like an irreversible lifelong contract",
    "ko": "영구 선택 공포 — 다음 결정을 되돌릴 수 없는 평생 계약처럼 무겁게 느낌",
    "zh": "终身定型恐惧 — 把下一步看得像签下一份不可逆的终身卖身契",
    "ja": "やり直し不可の恐怖 — 次の決断を一度きりの取り返しがつかない契約のように感じる",
    "de": "Endgültigkeits-Angst — Den nächsten Schritt wie einen unumkehrbaren Lebensvertrag sehen",
    "fr": "Peur de l’irréversible — Voir le prochain pas comme un engagement figé à vie",
    "es": "Miedo a decisión irreversible — Tratar el siguiente paso como un contrato vitalicio sin vuelta atrás",
    "pt": "Medo de escolha permanente — Tratar o próximo passo como um contrato definitivo irreversível"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Decision Fog High — Replace Abstract Rumination With a 14-Day Prototype",
      "D": "Career decisions feel paralyzing when you try to solve a 5-year mystery inside your head. Gathering 2 real data points in 14 days turns anxiety into clear comparison.",
      "S": "\"I don’t need a 10-year guarantee—I only need enough real evidence to choose the strongest next 12-month chapter.\"",
      "L": [
        "Write a 2-column truth sheet: what energizes you weekly vs. what drains you regardless of manager.",
        "Schedule two 15-minute informational chats with people doing the target path before deciding.",
        "Set a clear decision review date 14 days from today so you stop agonizing every night."
      ]
    },
    "ko": {
      "T": "결정 안개 짙음 — 추상적 고민을 멈추고 14일 작은 현실 실험으로 바꾸세요",
      "D": "앞으로 5년을 머릿속으로만 완벽히 예측하려 하면 결정 마비가 옵니다. 14일 안에 실제 현장의 근거 2개만 모아도 불안이 명료한 비교로 바뀝니다.",
      "S": "\"10년 치 완벽한 보장은 필요 없어. 앞으로 12개월을 가장 잘 보낼 수 있는 현실 근거만 모으면 충분해.\"",
      "L": [
        "매주 에너지를 주는 일 vs 누가 시켜도 나를 지치게 하는 일을 2열로 적어보세요.",
        "결정 전 목표 분야 현직자 2명과 15분 정보 대화를 먼저 잡아보세요.",
        "매일 밤 고민하지 않도록 14일 뒤 하루를 공식 결정 검토일로 정해두세요."
      ]
    },
    "zh": {
      "T": "决策迷雾浓重 — 用 14 天微型实验替代脑海空转",
      "D": "试图靠空想一次看清未来 5 年，任何人都会陷入决策瘫痪。只要在 14 天内收集到 2 条一线真实依据，焦虑就会化作明朗对比。",
      "S": "“我不需要 10 年的绝对保证——我只需要够用的真实信息，帮我选好下一个最好的 12 个月篇章。”",
      "L": [
        "写一张双栏实话表：不管谁当老板，每周哪些事让你充电、哪些事必定耗干你。",
        "决定前先约 2 位正在目标路径上的人做 15 分钟信息交流。",
        "把今天起第 14 天设成正式复盘决定日，让今天夜里不必反复煎熬。"
      ]
    },
    "ja": {
      "T": "迷いの霧が深い状態 — 抽象的なぐるぐる思考を14日の小さな検証へ変えよう",
      "D": "5年先まで頭の中だけで見通そうとすると誰でも動けなくなります。14日以内に現場のリアルな根拠を2つ集めるだけで、不安は冷静な比較へ変わります。",
      "S": "「10年分の保証はいらない。これからの12か月を最も良くする現実的な材料さえあれば十分。」",
      "L": [
        "上司に関わらず「エネルギーが出る仕事」と「消耗する仕事」の2列シートを書き出す。",
        "決める前に目標分野の経験者2人と15分ずつの情報交換チャットを組む。",
        "今日から14日後を公式な見直し日に設定し、毎晩同じことで悩むのを止める。"
      ]
    },
    "de": {
      "T": "Hoher Entscheidungsnebel — Grübeln durch einen 14-Tage-Prototyp ersetzen",
      "D": "Fünf Jahre Zukunft allein im Kopf zu lösen lähmt jeden. Zwei echte Praxiseindrücke in 14 Tagen verwandeln Angst in einen klaren Vergleich.",
      "S": "„Ich brauche keine 10-Jahres-Garantie – nur genug reale Anhaltspunkte für die besten nächsten 12 Monate.“",
      "L": [
        "Schreibe eine 2-Spalten-Liste: Was gibt wöchentlich Energie vs. was zehrt unabhängig vom Chef aus?",
        "Führe vor der Entscheidung zwei 15-minütige Infogespräche mit Insidern des Zielwegs.",
        "Lege genau in 14 Tagen einen festen Entscheidungstermin fest, um nachts abzuschalten."
      ]
    },
    "fr": {
      "T": "Brouillard élevé — Remplacez la rumination par un prototype de 14 jours",
      "D": "Vouloir résoudre 5 ans d’avenir dans sa tête paralyse tout le monde. Recueillir 2 vraies données terrain en 14 jours change l’anxiété en comparaison posée.",
      "S": "« Je n’ai pas besoin d’une garantie à 10 ans — seulement d’éléments concrets pour choisir les 12 meilleurs prochains mois. »",
      "L": [
        "Tracez deux colonnes franches : ce qui vous recharge chaque semaine vs ce qui vous vide.",
        "Planifiez deux échanges de 15 min avec des personnes déjà sur la piste envisagée.",
        "Fixez une date de revue à J+14 pour cesser de décider chaque soir dans le vide."
      ]
    },
    "es": {
      "T": "Niebla decisoria alta — Cambia la rumiación por un prototipo de 14 días",
      "D": "Elegir carrera paraliza cuando intentas resolver 5 años en abstracto. Conseguir 2 datos reales en 14 días convierte la angustia en comparación clara.",
      "S": "«No necesito garantía a 10 años; solo necesito evidencia suficiente para elegir los próximos 12 meses con solidez.»",
      "L": [
        "Haz dos columnas honestas: qué te da energía semanal vs. qué te agota con cualquier jefe.",
        "Agenda dos charlas breves de 15 minutos con personas dentro del rol objetivo antes de decidir.",
        "Fija una fecha clara de revisión dentro de 14 días para dejar de rumiar cada noche."
      ]
    },
    "pt": {
      "T": "Névoa decisória alta — Troque ruminação abstrata por um protótipo de 14 dias",
      "D": "Decisões de carreira paralisam quando você tenta adivinhar 5 anos só de cabeça. Coletar 2 dados reais em 14 dias transforma ansiedade em comparação objetiva.",
      "S": "«Não preciso de garantia para 10 anos — só preciso de evidência real para escolher bem os próximos 12 meses.»",
      "L": [
        "Escreva duas colunas sinceras: o que recarrega sua semana vs. o que drena você em qualquer chefia.",
        "Agende duas conversas informais de 15 min com pessoas que já vivem o caminho desejado.",
        "Marque uma data exata de decisão daqui a 14 dias para parar de sofrer toda noite."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Emerging Clarity — Pressure-Test Your Top Option Against Energy & Growth",
      "D": "Your priorities are coming into focus. Testing your assumptions against one concrete worst-case backup plan will give you quiet confidence.",
      "S": "\"A reversible next step backed by real conversations beats staying frozen by fear.\"",
      "L": [
        "Score your top two options 1–5 on daily energy, skill growth, compensation, and autonomy.",
        "Identify the single biggest unknown and answer it with one concrete email or question this week.",
        "Write down your 6-month check-in metric so you know the choice stays adaptable."
      ]
    },
    "ko": {
      "T": "윤곽이 잡히는 단계 — 에너지·성장·재정 3축으로 최종 점검하세요",
      "D": "핵심 우선순위가 꽤 선명해졌습니다. 최악의 경우에도 버틸 수 있는 현실 대안 1가지만 확인하면 차분한 확신이 생깁니다.",
      "S": "\"실제 대화와 근거로 선택한 유연한 다음 걸음이 두려움에 멈춰 있는 것보다 낫다.\"",
      "L": [
        "최종 후보 2개를 일일 에너지·성장·보상·자율성 4항목(1~5점)으로 비교하세요.",
        "가장 큰 불확실성 1가지를 정해 이번 주 실제 질문이나 조사로 해소하세요.",
        "6개월 뒤 재점검 기준을 적어두어 언제든 조정 가능한 선택임을 확인하세요."
      ]
    },
    "zh": {
      "T": "轮廓逐渐清晰 — 用日常精力、成长与抗风险底线做压力测试",
      "D": "你的优先项已经逐渐浮现。只要核实清楚“最坏情况下的退路方案”，心中就会生出沉稳笃定感。",
      "S": "“凭真实对话选出可调整的下一步，远胜过因恐惧原地冻结。”",
      "L": [
        "把前两个候选方案按“日耗能、能力成长、回报、自主权”四项各打 1～5 分。",
        "挑出最大的一处未知点，本周发一封实问邮件或做一次调研解决掉。",
        "写下一项 6 个月回顾指标，确认这份选择随时留有调整空间。"
      ]
    },
    "ja": {
      "T": "輪郭が見え始めた段階 — エネルギー・成長・バックアップ案で点検しよう",
      "D": "優先順位はかなり明確です。万一のバックアップ策を1つ確かめるだけで落ち着いた確信が育ちます。",
      "S": "「実際の対話に基づいて選べる柔軟な次の一手は、恐怖で立ち止まるよりずっと強い。」",
      "L": [
        "上位2つの選択肢を「日々の体力・成長・報酬・裁量」で1〜5点評価する。",
        "一番の不確定要素を1つ選び、今週中に質問メールや調査で潰す。",
        "半年後の見直し基準を書き残し、いつでも軌道修正できると確認する。"
      ]
    },
    "de": {
      "T": "Wachsende Klarheit — Top-Option gegen Energie & Wachstum testen",
      "D": "Deine Prioritäten werden scharf. Ein kurzer Check deines solidesten Backup-Plans gibt dir ruhige Sicherheit für die Wahl.",
      "S": "„Ein umkehrbarer nächster Schritt auf Basis echter Gespräche schlägt Stillstand aus Angst.“",
      "L": [
        "Bewerte deine zwei Favoriten von 1–5 nach Tagesenergie, Lernkurve, Gehalt und Autonomie.",
        "Kläre diese Woche die eine größte offene Unbekannte durch eine gezielte Frage.",
        "Definiere deinen 6-Monats-Checkpunkt, damit der Weg flexibel bleibt."
      ]
    },
    "fr": {
      "T": "Clarté émergente — Testez votre option phare face à votre énergie",
      "D": "Vos priorités se précisent. Valider un filet de repli réaliste vous donnera une confiance calme pour trancher.",
      "S": "« Un prochain pas réversible appuyé sur des échanges réels vaut mieux que rester figé(e) par peur. »",
      "L": [
        "Notez vos deux options de 1 à 5 sur énergie quotidienne, apprentissage, rémunération et autonomie.",
        "Levez cette semaine la plus grande zone d’ombre avec une vraie question ciblée.",
        "Notez un point d’étape à 6 mois pour vous rappeler que rien n’est figé."
      ]
    },
    "es": {
      "T": "Claridad emergente — Pon a prueba tu mejor opción frente a energía y crecimiento",
      "D": "Tus prioridades están aclarándose. Probar tus supuestos con un plan de respaldo te dará confianza serena.",
      "S": "«Un paso reversible respaldado por conversaciones reales supera quedarme congelado por miedo.»",
      "L": [
        "Puntúa del 1 al 5 tus dos mejores opciones en energía diaria, aprendizaje, salario y autonomía.",
        "Identifica tu mayor incógnita y resuélvela esta semana con un correo o pregunta directa.",
        "Define cómo evaluarás la decisión a los 6 meses para recordar que sigue siendo adaptable."
      ]
    },
    "pt": {
      "T": "Clareza emergente — Teste sua opção principal contra energia e crescimento",
      "D": "Suas prioridades estão ficando nítidas. Validar suas premissas com um plano B concreto trará confiança tranquila.",
      "S": "«Um passo reversível apoiado em conversas reais vale mais do que permanecer paralisado pelo medo.»",
      "L": [
        "Dê notas de 1 a 5 às duas principais opções em energia diária, aprendizado, renda e autonomia.",
        "Identifique a maior dúvida aberta e responda com uma pergunta ou mensagem concreta esta semana.",
        "Defina um critério de revisão em 6 meses para lembrar que o caminho continua ajustável."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High Decision Clarity — Commit Calmly to Your Chosen Next Chapter",
      "D": "You have separated external noise from your real values and gathered solid perspective. Move forward calmly and give your chosen path a clean runway.",
      "S": "\"I made an informed choice with the best clarity I have today, and I can adjust as I learn.\"",
      "L": [
        "Take the first concrete administrative step (apply, negotiate, or redesign current scope) within 48 hours.",
        "Stop browsing alternate listings once you commit so post-decision doubt stays quiet.",
        "Set a 90-day reflection reminder to evaluate how the new chapter feels in practice."
      ]
    },
    "ko": {
      "T": "높은 결정 명료도 — 선택한 다음 챕터를 차분하게 실행하세요",
      "D": "외부 시선과 나의 진짜 기준이 잘 분리되어 있습니다. 선택한 방향을 믿고 첫 90일 실행에 차분히 집중해 보세요.",
      "S": "\"오늘 가진 최선의 근거로 내린 결정이니 차분히 실행하며 배워나가면 돼.\"",
      "L": [
        "48시간 안에 첫 실질 행동(지원·협상·현재 역할 재설계)을 바로 실행하세요.",
        "결정한 뒤에는 다른 공고 탐색을 멈추어 불필요한 미련을 줄이세요.",
        "90일 뒤 실제 만족도를 돌아보는 캘린더 리마인더를 남겨두세요."
      ]
    },
    "zh": {
      "T": "决策清晰度高 — 笃定投入你选定的下一个篇章",
      "D": "你已经把外部杂音与个人真实价值清楚区分开来，也拿到了充分视角。放稳脚步去走完前 90 天跑道即可。",
      "S": "“我已依据今天掌握的最佳事实理性落子，未来也会边走边微调。”",
      "L": [
        "在 48 小时内迈出第一步实质手续（投递、沟通条件或重新协商现职边界）。",
        "一旦落子就停止到处刷替代招聘信息，减少没必要的事后反刍。",
        "设一个 90 天后回看提醒，评估新路径在实际日子里的真实体感。"
      ]
    },
    "ja": {
      "T": "決断の明晰度が高い状態 — 選んだ次のステージへ落ち着いて踏み出そう",
      "D": "周囲の雑音と自分の本音がしっかり切り分けられています。選んだ道を信じ、最初の90日間に集中して走ってみましょう。",
      "S": "「今日手に入る最善の根拠で決めた選択だ。進みながら学んで調整していけばいい。」",
      "L": [
        "48時間以内に最初の実務アクション（応募・条件交渉・役割調整）を起こす。",
        "一度決めたら別の求人を眺め続けるのをやめ、不要な迷いを断つ。",
        "90日後に実際の満足度を振り返るリマインダーを入れておく。"
      ]
    },
    "de": {
      "T": "Hohe Entscheidungsklarheit — Ruhig in dein gewähltes Kapitel starten",
      "D": "Du hast äußeres Rauschen sauber von deinen Werten getrennt und solide Eindrücke gesammelt. Gib deinem gewählten Weg jetzt eine faire Startbahn.",
      "S": "„Ich habe mit der besten heutigen Klarheit gewählt und darf unterwegs weiter lernen.“",
      "L": [
        "Setze innerhalb von 48 Stunden den ersten praktischen Schritt (Bewerbung, Gespräch, Rollenzuschnitt).",
        "Beende nach deiner Entscheidung das Gegenchecken alternativer Stellenbörsen.",
        "Setze einen 90-Tage-Check-in im Kalender, um das reale Erleben zu prüfen."
      ]
    },
    "fr": {
      "T": "Grande clarté de décision — Engagez-vous sereinement dans la suite",
      "D": "Vous avez trié le bruit extérieur de vos vraies valeurs avec des repères solides. Lancez calmement votre nouveau chapitre sur une piste claire.",
      "S": "« J’ai choisi avec la meilleure lucidité du moment et j’ajusterai en chemin. »",
      "L": [
        "Posez la première démarche concrète sous 48 h (candidature, négociation ou recadrage du poste).",
        "Coupez la veille d’autres offres une fois décidé(e) pour éviter le doute inutile.",
        "Programmez un bilan à 90 jours pour évaluer le ressenti réel sur le terrain."
      ]
    },
    "es": {
      "T": "Alta claridad de decisión — Comprométete con calma con tu siguiente etapa",
      "D": "Has separado el ruido externo de tus valores reales y tienes perspectiva sólida. Da el paso con serenidad y dales pista limpia a los próximos meses.",
      "S": "«Tomé una decisión informada con la mejor claridad de hoy, y podré ajustar conforme aprenda.»",
      "L": [
        "Ejecuta el primer trámite concreto (postular, negociar o rediseñar tu rol) en menos de 48 horas.",
        "Deja de mirar ofertas alternativas una vez que decidas para aquietar la duda posterior.",
        "Programa un recordatorio a 90 días para evaluar cómo se siente en la práctica."
      ]
    },
    "pt": {
      "T": "Alta clareza decisória — Comprometa-se com calma com seu próximo capítulo",
      "D": "Você separou o barulho externo dos seus valores reais e reuniu boa perspectiva. Avance com tranquilidade e dê espaço para o novo ciclo.",
      "S": "«Fiz uma escolha bem informada com a clareza de hoje, e posso ajustar à medida que aprendo.»",
      "L": [
        "Dê o primeiro passo prático (candidatar, negociar ou ajustar escopo atual) em até 48 horas.",
        "Pare de olhar vagas paralelas depois de decidir para evitar dúvida pós-escolha.",
        "Marque um balanço em 90 dias para avaliar como a rotina realmente se sente na prática."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_career_clarity_v1";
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
      window.gtag('event', "career_clarity_complete", {
        tool_slug: "career-decision-clarity-matrix",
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
      var shareUrl = "https://dopabrain.com/portal/tools/career-decision-clarity-matrix.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "career-decision-clarity-matrix",
        filename: "dopabrain-career-decision-clarity-matrix-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#06b6d4"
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
