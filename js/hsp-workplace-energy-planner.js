/* HSP Workplace Energy & Sensory Budget Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "HSP Workplace Energy & Sensory Budget Planner | DopaBrain",
    "metaDesc": "Open-plan noise, harsh lighting, and back-to-back Slack pings draining you by 2 PM? Map 5 workplace sensory stressors locally and build a discreet workday pacing & boundary script.",
    "kicker": "HIGHLY SENSITIVE WORKDAY • ENERGY BUDGET",
    "heroTitle": "HSP Workplace Energy & Sensory Budget Planner",
    "heroLead": "Open-plan noise, harsh lighting, and back-to-back Slack pings draining you by 2 PM? Map 5 workplace sensory stressors locally and build a discreet workday pacing & boundary script.",
    "chip1": "5 Office Stressors",
    "chip2": "Discreet Pacing Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE WORKPLACE SENSORY LOAD (1 = CALM, 5 = EXHAUSTING)",
    "step1Title": "Which workplace inputs drain your nervous system fastest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One 5-minute sensory micro-break I can take mid-day (100% local):",
    "ctaBtn": "Build HSP Workday Plan",
    "resultBadge": "STEP 2 • YOUR HSP WORKDAY PACING PROTOCOL",
    "noteTitle": "My Mid-Day 5-Minute Decompression Anchor",
    "meterLabel": "Workday Sensory Reserve",
    "scriptTitle": "Professional, Low-Friction Boundary Script",
    "stepsTitle": "3 Discreet Adjustments for a Calmer Workday",
    "stickyTitle": "Explore your full Sensory Processing Sensitivity (HSP) profile",
    "stickySub": "Free 20-signal reflection + private 5-minute sensory reset room",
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
    "title": "HSP 직장 감각·에너지 예산 플래너 | DopaBrain",
    "metaDesc": "오픈 오피스 소음, 강한 조명, 끝없는 메신저 알림에 오후 2시면 방전되나요? 5가지 직장 감각 부하를 점검하고 티 나지 않는 회복 루틴과 정중한 경계 문장을 만드세요.",
    "kicker": "HSP 직장 에너지 설계 · 감각 보호 플래너",
    "heroTitle": "HSP 직장 감각·에너지 예산 플래너",
    "heroLead": "오픈 오피스 소음, 강한 조명, 끝없는 메신저 알림에 오후 2시면 방전되나요? 5가지 직장 감각 부하를 점검하고 티 나지 않는 회복 루틴과 정중한 경계 문장을 만드세요.",
    "chip1": "5가지 직장 감각 부하",
    "chip2": "정중한 경계 스크립트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 직장 감각·대인 부하 점검 (1 = 편안함, 5 = 매우 소모적)",
    "step1Title": "직장에서 내 신경계를 가장 빠르게 소모시키는 자극은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 낮 시간 중 실천할 나만의 5분 감각 리셋 (100% 로컬):",
    "ctaBtn": "HSP 직장 에너지 보호 플랜 만들기",
    "resultBadge": "2단계 • HSP 직장 페이싱 & 보호 프로토콜",
    "noteTitle": "나의 낮 시간 5분 감각 휴식 앵커",
    "meterLabel": "직장 감각 에너지 여유도",
    "scriptTitle": "직장에서 쓰기 좋은 정중한 경계 문장",
    "stepsTitle": "티 나지 않게 직장을 편안하게 만드는 3가지 조정",
    "stickyTitle": "나의 전체 HSP 감각 민감도 프로필 확인하기",
    "stickySub": "무료 20문항 민감도 분석 + 5분 감각 리셋 룸",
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
    "title": "HSP 高敏感职场感官与精力预算器 | DopaBrain",
    "heroTitle": "HSP 高敏感职场感官与精力预算器",
    "heroLead": "工位喧闹、强光刺激加密集聊天弹窗，到了下午两点就彻底电量告急？在本地梳理 5 大办公耗电项，生成职场不显眼却实用的节奏保护与礼貌边界话术。",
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
    "metaDesc": "开放式办公噪声、刺眼灯光与高频消息提醒让你下午两点就电量耗尽？本地评估 5 大职场感官压力源，制定低调得体的办公节奏与沟通边界。",
    "kicker": "高敏感工作日 • 精力预算",
    "chip1": "5 大办公刺激源",
    "chip2": "礼貌边界话术",
    "step1Badge": "第 1 步 • 评估职场感官负载（1 = 舒适，5 = 极度消耗）",
    "step1Title": "在公司最快速消耗你神经能量的刺激是什么？",
    "step1Sub": "所有输入 100% 保存在本地浏览器中——绝不上传任何工作细节。",
    "inputLabel": "选填：我白天可以悄悄安排的 1 个 5 分钟感官微休（100% 本地）：",
    "ctaBtn": "生成 HSP 办公精力护航计划",
    "resultBadge": "第 2 步 • 你的 HSP 职场节律与保护方案",
    "noteTitle": "我的午间 5 分钟低调减压锚点",
    "meterLabel": "工作日感官精力余量",
    "scriptTitle": "职场自然得体、低摩擦的边界表达",
    "stepsTitle": "让办公更舒心的 3 个低调环境微调",
    "stickyTitle": "想全面了解你的高敏感特质（HSP）画像吗？",
    "stickySub": "免费 20 项感知评估 + 5 分钟私密感官修复空间",
    "stickyBtn": "HSP 测试 →"
  },
  "ja": {
    "title": "HSP職場の感覚・エネルギー予算プランナー | DopaBrain",
    "heroTitle": "HSP 職場の感覚・エネルギー予算設計",
    "heroLead": "職場の話し声や眩しい照明、チャット通知で午後にぐったり消耗していませんか？5つの負荷をローカルで点検し、周囲になじむ回復ルールと丁寧な境界文面を作れます。",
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
    "metaDesc": "オープンオフィスの雑音・強い照明・絶え間ないチャット通知で14時には電池切れしていませんか？5つの職場刺激を点検し角を立てない回復＆境界フレーズを作成します。",
    "kicker": "HSP 職場エネルギー設計 • 感覚予算",
    "chip1": "5つの職場負荷",
    "chip2": "角を立てない文面",
    "step1Badge": "STEP 1 • 職場の感覚・対人負荷を評価（1 = 穏やか、5 = 消耗大）",
    "step1Title": "職場であなたの神経を最も速く消耗させる刺激は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：日中にこっそり取れる「5分間の感覚リセット」1つ（100% ローカル）：",
    "ctaBtn": "HSP 職場ペース配分プラン作成",
    "resultBadge": "STEP 2 • あなたの HSP 職場保護プロトコル",
    "noteTitle": "日中の5分間クールダウン・アンカー",
    "meterLabel": "日中の感覚エネルギー余力",
    "scriptTitle": "職場で使いやすい丁寧な境界スクリプト",
    "stepsTitle": "目立たず職場を快適にする 3 つの小さな調整",
    "stickyTitle": "自分の HSP（感覚処理感受性）全体の傾向を見る",
    "stickySub": "無料20問の感受性チェック ＋ 5分感覚リセットルーム",
    "stickyBtn": "HSPテスト →"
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
    "title": "Planificador de Energía Laboral y Sensorial para PAS | DopaBrain",
    "heroTitle": "Planificador de Energía y Presupuesto Sensorial Laboral (PAS)",
    "heroLead": "¿Ruido de oficina, luces intensas y reuniones seguidas te dejan vacío a media tarde? Mapea 5 cargas sensoriales en local y diseña límites profesionales discretos.",
    "metaDesc": "¿El ruido de oficina abierta, la luz fuerte y los chats seguidos te agotan a las 2 PM? Mapea 5 estresores laborales en local y arma guiones discretos de ritmo y límites.",
    "kicker": "JORNADA ALTAMENTE SENSIBLE • PRESUPUESTO SENSORIAL",
    "chip1": "5 Cargas Laborales",
    "chip2": "Guiones Discretos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • EVALÚA TU CARGA SENSORIAL EN EL TRABAJO (1 = CALMA, 5 = AGOTADORA)",
    "step1Title": "¿Qué estímulos laborales consumen más rápido tu sistema nervioso?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Una micro-pausa sensorial de 5 min que puedo hacer a mitad del día (100 % local):",
    "ctaBtn": "Crear mi Plan Laboral PAS",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RITMO SENSORIAL EN EL TRABAJO",
    "noteTitle": "Mi Micro-Descanso Sensorial de Mediodía (5 Min)",
    "meterLabel": "Reserva Sensorial de la Jornada",
    "scriptTitle": "Guion Profesional y Amable de Límite",
    "stepsTitle": "3 Ajustes Discretos para una Jornada Más Serena",
    "stickyTitle": "Explora tu perfil completo de Alta Sensibilidad (PAS)",
    "stickySub": "Reflexión gratuita de 20 señales + sala privada de calma sensorial",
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
    "title": "Planejador de Energia e Orçamento Sensorial no Trabalho (PAS) | DopaBrain",
    "heroTitle": "Planejador de Energia e Carga Sensorial no Trabalho (PAS)",
    "heroLead": "Ruído de escritório, iluminação forte e reuniões seguidas drenam sua energia à tarde? Mapeie 5 cargas sensoriais localmente e crie roteiros discretos de ritmo.",
    "metaDesc": "Barulho de escritório aberto, luz forte e chats sem parar drenam você até as 14h? Mapeie 5 estressores sensoriais localmente e crie limites profissionais discretos.",
    "kicker": "ROTINA ALTAMENTE SENSÍVEL • ORÇAMENTO SENSORIAL",
    "chip1": "5 Estressores Reais",
    "chip2": "Roteiros Discretos",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA CARGA SENSORIAL NO TRABALHO (1 = CALMO, 5 = EXAUSTIVO)",
    "step1Title": "Quais estímulos profissionais drenam seu sistema nervoso mais rápido?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado pessoal sai do aparelho.",
    "inputLabel": "Opcional: Uma micropausa sensorial de 5 min que consigo fazer no meio do dia (100 % local):",
    "ctaBtn": "Montar Meu Plano de Trabalho PAS",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RITMO SENSORIAL NO TRABALHO",
    "noteTitle": "Minha Âncora de Descompressão de 5 Min ao Meio-Dia",
    "meterLabel": "Reserva Sensorial do Expediente",
    "scriptTitle": "Script Profissional e Leve de Limite",
    "stepsTitle": "3 Ajustes Discretos para um Dia Mais Tranquilo",
    "stickyTitle": "Explore seu perfil completo de Alta Sensibilidade (PAS)",
    "stickySub": "Autoavaliação gratuita de 20 sinais + sala privada de reset sensorial",
    "stickyBtn": "Teste PAS →"
  },
  "de": {
    "title": "HSP-Arbeitsplatz-Energie- & Reizbudget-Planer | DopaBrain",
    "heroTitle": "HSP-Arbeitsplatz-Energie- & Reiz-Planer",
    "heroLead": "Bürolärm, hartes Licht und Chat-Pings rauben bis 14 Uhr jede Kraft? Kartiere 5 sensorische Arbeits-Stressoren lokal für diskrete Pacing-Tipps und höfliche Grenzen.",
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
    "metaDesc": "Großraumbüro-Lärm, grelles Licht und Dauer-Chats saugen dich bis 14 Uhr leer? Erfasse 5 Büro-Reizquellen lokal für diskrete Pausen und souveräne Grenz-Skripte.",
    "kicker": "HOCHSENSIBLER ARBEITSTAG • REIZBUDGET",
    "chip1": "5 Büro-Stressoren",
    "chip2": "Diskrete Skripte",
    "step1Badge": "SCHRITT 1 • SENSORISCHE JOB-LAST BEWERTEN (1 = RUHIG, 5 = ERSCHÖPFEND)",
    "step1Title": "Welche Reize am Arbeitsplatz leeren dein Nervensystem am schnellsten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine diskrete 5-Minuten-Reizpause mitten am Tag (100 % lokal):",
    "ctaBtn": "Meinen HSP-Arbeitstag planen",
    "resultBadge": "SCHRITT 2 • DEIN HSP-PACING- & SCHUTZPROTOKOLL",
    "noteTitle": "Mein 5-Min-Mittags-Dekompressionsanker",
    "meterLabel": "Sensorische Tagesreserve",
    "scriptTitle": "Professionelles, reibungsarmes Grenz-Skript",
    "stepsTitle": "3 diskrete Anpassungen für einen ruhigeren Arbeitstag",
    "stickyTitle": "Entdecke dein vollständiges Hochsensibilitäts-(HSP)-Profil",
    "stickySub": "Kostenloser 20-Signale-Check + 5-Minuten-Sinnesreset",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Planificateur Énergie & Budget Sensoriel HSP au Travail | DopaBrain",
    "heroTitle": "Planificateur Énergie & Travail HSP",
    "heroLead": "Bruit de bureau, éclairage agressif et pings continus vous épuisent dès 14h ? Cartographiez 5 stresseurs en local pour bâtir un rythme calme et des phrases limites pros.",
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
    "metaDesc": "Bruit d’open space, néons et messages incessants vous vident dès 14h ? Évaluez 5 surcharges au bureau en local et adoptez des pauses discrètes et limites polies.",
    "kicker": "TRAVAIL & HYPERSENSIBILITÉ • BUDGET ÉNERGIE",
    "chip1": "5 stresseurs bureau",
    "chip2": "Phrases discrètes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA CHARGE SENSORIELLE PRO (1 = CALME, 5 = ÉPUISANT)",
    "step1Title": "Quels stimuli épuisent le plus vite votre système nerveux au travail ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une micro-pause sensorielle de 5 min réalisable à la mi-journée (100 % local) :",
    "ctaBtn": "Créer mon plan journée HSP",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE RYTHME HSP AU TRAVAIL",
    "noteTitle": "Mon ancre de décompression de 5 min à la mi-journée",
    "meterLabel": "Réserve sensorielle professionnelle",
    "scriptTitle": "Script de limite professionnel et fluide",
    "stepsTitle": "3 ajustements discrets pour une journée plus douce",
    "stickyTitle": "Explorez tout votre profil d’Hypersensibilité (HSP)",
    "stickySub": "Auto-réflexion gratuite en 20 signaux + sas sensoriel 5 min",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "Планировщик энергии на работе для ВЧЛ | DopaBrain",
    "heroTitle": "Планировщик энергии на работе для ВЧЛ",
    "heroLead": "Оцените 5 сенсорных нагрузок в офисе и соберите деликатные границы и паузы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "HSP कार्यस्थल ऊर्जा व सेंसरी प्लानर | DopaBrain",
    "heroTitle": "HSP कार्यस्थल ऊर्जा व सेंसरी प्लानर",
    "heroLead": "ऑफिस के 5 सेंसरी तनाव कारकों की जांच करें और शांत वर्क-डे बाउंड्री प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Energi Kerja & Sensorik HSP | DopaBrain",
    "heroTitle": "Perencana Energi Kerja & Sensorik HSP",
    "heroLead": "Petakan 5 pemicu sensorik kantor dan susun skrip batasan kerja yang tenang dan sopan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "HSP İş Yeri Enerji ve Duyu Planlayıcı | DopaBrain",
    "heroTitle": "HSP İş Yeri Enerji ve Duyu Planlayıcı",
    "heroLead": "5 ofis duyusal stresörünü ölçün ve nazik iş yeri sınır metinleri oluşturun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "office_acoustics",
    "en": "Acoustic Overload — Open-office chatter, keyboard clatter, or overlapping calls",
    "ko": "청각 과부하 — 사무실 대화 소음, 전화 소리, 배경 소음 지속",
    "zh": "听觉过载 — 开放工位聊天声、键盘敲击声或此起彼伏的语音会议",
    "ja": "聴覚の過負荷 — オフィスの会話、打鍵音、あちこちの通話音が絶えない",
    "de": "Akustische Überlast — Großraum-Gespräche, Tastaturklappern oder parallele Calls",
    "fr": "Surcharge acoustique — Discussions en open space, claviers ou appels simultanés",
    "es": "Sobrecarga acústica — Charlas de oficina abierta, tecleos o llamadas simultáneas",
    "pt": "Sobrecarga acústica — Conversas de escritório aberto, teclados ou chamadas sobrepostas"
  },
  {
    "id": "emotional_contagion",
    "en": "Team Mood Absorption — Picking up on stressed managers or tense Slack tone",
    "ko": "감정 전염 — 예민한 상사·동료의 긴장이나 메신저 말투를 그대로 흡수",
    "zh": "团队情绪传染 — 极易吸收焦虑领导或紧绷同事在消息里的火药味",
    "ja": "感情の伝染 — ピリピリした上司やチャットの緊張した文面を吸い込んでしまう",
    "de": "Stimmungs-Übernahme — Angespannte Vorgesetzte oder hektischen Chat-Ton aufsaugen",
    "fr": "Contagion émotionnelle — Absorber le stress des managers ou un ton tendu sur le chat",
    "es": "Contagio del humor del equipo — Absorber tensión de jefes o mensajes cortantes en chat",
    "pt": "Contágio do clima da equipe — Absorver estresse de chefias ou tom tenso no chat"
  },
  {
    "id": "meeting_density",
    "en": "Meeting Stack — Back-to-back video or in-person meetings with zero quiet buffer",
    "ko": "연속 회의 밀도 — 휴식 없이 이어지는 화상·대면 회의",
    "zh": "会议过密 — 线上或线下会议一场接一场，毫无安静喘息空档",
    "ja": "会議の密集 — 休む間もなく連続するオンライン・対面ミーティング",
    "de": "Meeting-Dichte — Pausenlose Video- oder Präsenztermine ohne Ruhezone",
    "fr": "Densité de réunions — Visios ou réunions enchaînées sans sas silencieux",
    "es": "Cadena de reuniones — Videollamadas o juntas seguidas sin un margen de silencio",
    "pt": "Maratona de reuniões — Chamadas de vídeo ou presenciais seguidas sem respiro silencioso"
  },
  {
    "id": "scrutiny_pressure",
    "en": "Being Watched / Rushed — Performing under sudden deadlines or live screen-sharing",
    "ko": "주시·재촉 압박 — 갑작스러운 마감이나 실시간 관찰 속 업무 수행",
    "zh": "注视与催促感 — 被实时盯屏、突发加急任务或强行催交进度",
    "ja": "監視・急かし圧 — 急な締切や画面共有しながらのリアルタイム作業",
    "de": "Beobachtungs- & Zeitdruck — Plötzliche Deadlines oder Live-Screensharing",
    "fr": "Pression du regard/urgence — Échéances soudaines ou partage d’écran en direct",
    "es": "Presión de ser observado — Rendir bajo prisas súbitas o compartiendo pantalla en vivo",
    "pt": "Pressão de exposição — Entregar sob prazos bruscos ou compartilhando tela ao vivo"
  },
  {
    "id": "visual_glare",
    "en": "Lighting & Screen Glare — Harsh overhead fluorescents or cluttered notifications",
    "ko": "조명·화면 눈부심 — 강한 형광등과 쉴 새 없이 뜨는 팝업 알림",
    "zh": "照明与屏幕刺眼 — 头顶惨白日光灯加上停不下来的桌面弹窗",
    "ja": "照明・画面の眩しさ — 強い蛍光灯と次々ポップアップする通知の刺激",
    "de": "Licht- & Bildschirmblendung — Grelles Deckenlicht und unruhige Pop-up-Meldungen",
    "fr": "Éblouissement & pop-ups — Néons agressifs au plafond et alertes visuelles constantes",
    "es": "Luz y destellos de pantalla — Fluorescentes duros o avisos visuales constantes",
    "pt": "Luz forte e reflexo de tela — Lâmpadas frias intensas ou notificações visuais sem fim"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Workplace Sensory Drain — Install Quiet Buffers & Async Windows",
      "D": "Deep processing is a real strength at work, but without sensory buffers it hits a wall fast. Small structural tweaks protect both output and evening energy.",
      "S": "\"To give this thorough attention, I am going heads-down for 90 minutes and will share a written update at 2:30 PM.\"",
      "L": [
        "Block two 10-minute \"buffer holds\" after heavy meetings so you can step into a quiet space.",
        "Switch one ad-hoc verbal sync to a clear written bullet summary whenever possible.",
        "Use neutral noise dampening (earplugs, brown noise, or softer screen warmth) during solo tasks."
      ]
    },
    "ko": {
      "T": "직장 감각 소모 높음 — 조용한 완충 시간과 비동기 응답 구간을 확보하세요",
      "D": "깊은 정보 처리는 직장에서 큰 강점이지만, 감각 완충 없이 달면 빠르게 방전됩니다. 작은 구조 조정만으로도 업무 품질과 퇴근 후 체력을 지킬 수 있습니다.",
      "S": "\"이 작업을 꼼꼼히 정리하기 위해 90분간 집중한 뒤 오후 2시 30분에 문서로 공유드리겠습니다.\"",
      "L": [
        "부담이 큰 회의 직후 10분 완충 일정을 캘린더에 확보해 조용히 숨을 고르세요.",
        "가능한 즉흥 구두 미팅 1건은 핵심 불릿 문서 공유로 전환해 보세요.",
        "개인 집중 시간에는 귀마개·브라운 노이즈·화면 색온도 조절로 자극을 낮추세요."
      ]
    },
    "zh": {
      "T": "职场感官耗损严重 — 立刻安排静音缓冲档与异步沟通时段",
      "D": "深度加工信息是高敏感者在工作中的真正强项，但缺少感官缓冲会让你极快透支。微小结构调整既保产出又保住下班后的活力。",
      "S": "“为了把这项工作梳理周全，我先集中专注 90 分钟，下午 2 点半整理成文字汇报发您。”",
      "L": [
        "在重度会议后面预留两个 10 分钟“日程缓冲块”，去安静角落呼吸放松。",
        "尽量把一次临时口头沟通转化为条理清晰的文字要点同步。",
        "独自办公时用安静降噪工具（耳塞、布朗白噪音或暖色调护眼模式）降压。"
      ]
    },
    "ja": {
      "T": "職場の感覚消耗が大きい — 静かな緩衝枠と非同期タイムを確保しよう",
      "D": "深い情報処理は職場で大きな強みですが、感覚の防波堤がないと急激に消耗します。小さな構造調整だけで仕事の質と退勤後の体力を守れます。",
      "S": "「丁寧に整理するため90分ほど集中作業に入り、14時30分にテキストでまとめて共有いたします。」",
      "L": [
        "負担の大きい会議直後に10分の「余白予定」をカレンダーに入れ静かに整える。",
        "可能な突発的口頭相談を1件、簡潔な箇条書きメモ共有に切り替える。",
        "集中時は耳栓・ブラウンノイズ・画面の色温度調整で刺激を穏やかに抑える。"
      ]
    },
    "de": {
      "T": "Hoher Job-Reizverlust — Ruhige Puffer und asynchrone Fenster einbauen",
      "D": "Tiefe Verarbeitung ist eine berufliche Stärke, brennt aber ohne Reizpuffer schnell aus. Kleine strukturelle Kniffe schützen Ergebnis und Feierabendkraft.",
      "S": "„Um das sauber auszuarbeiten, arbeite ich 90 Minuten konzentriert und teile um 14:30 Uhr ein schriftliches Update.“",
      "L": [
        "Blocke zwei 10-Minuten-Puffer direkt nach schweren Meetings für einen stillen Rückzug.",
        "Wandle nach Möglichkeit ein Ad-hoc-Gespräch in eine klare schriftliche Kurzliste um.",
        "Nutze bei Einzelarbeit sanfte Reizdämpfung (Ohrstöpsel, Brown Noise, wärmeres Licht)."
      ]
    },
    "fr": {
      "T": "Forte fatigue sensorielle pro — Installez des sas calmes et plages asynchrones",
      "D": "Traiter l’information en profondeur est une vraie force pro, mais sans amortisseur sensoriel la batterie chute vite. Quelques réglages protègent qualité et soirées.",
      "S": "« Pour traiter ce point à fond, je m’isole 90 minutes et je vous partage un point écrit à 14h30. »",
      "L": [
        "Bloquez deux sas de 10 min dans l’agenda après vos réunions chargées pour souffler au calme.",
        "Transformez dès que possible un échange oral impromptu en mémo écrit clair.",
        "Utilisez un atténuateur discret en solo (bouchons, bruit brun ou écran plus chaud)."
      ]
    },
    "es": {
      "T": "Desgaste sensorial alto — Instala márgenes de silencio y ventanas asíncronas",
      "D": "El procesamiento profundo es una gran fortaleza laboral, pero sin amortiguadores sensoriales se agota rápido. Ajustes discretos protegen tanto tu calidad como tu energía nocturna.",
      "S": "«Para darle a esto análisis a fondo, voy a trabajar sin chats durante 90 minutos y te paso actualización escrita a las 14:30.»",
      "L": [
        "Bloquea en agenda dos pausas de 10 minutos tras reuniones densas para pasar a un espacio tranquilo.",
        "Convierte una llamada improvisada en un resumen breve por escrito siempre que sea posible.",
        "Usa atenuación neutra (tapones, ruido marrón o luz más cálida de pantalla) en tareas individuales."
      ]
    },
    "pt": {
      "T": "Dreno sensorial alto — Instale janelas silenciosas e pausas entre reuniões",
      "D": "Processamento profundo é um grande talento no trabalho, mas sem amortecedores sensoriais cansa depressa. Ajustes discretos protegem suas entregas e sua noite.",
      "S": "«Para dar atenção minuciosa a isso, vou ficar 90 minutos em foco fechado e envio atualização por escrito às 14h30.»",
      "L": [
        "Bloqueie na agenda duas folgas de 10 minutos após reuniões pesadas para ir a um canto calmo.",
        "Troque uma chamada de última hora por um resumo claro em tópicos por escrito quando possível.",
        "Use atenuação neutra (protetores, ruído marrom ou tela mais morna) em tarefas individuais."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Office Load — Guard Your Peak Focus Window & Lunch Reset",
      "D": "Your workday is manageable, and adding one solo quiet reset at midday will prevent evening depletion.",
      "S": "\"I work best when I batch quick questions—let’s review these together at 3 PM.\"",
      "L": [
        "Take at least 15 minutes of solo, low-chatter rest during lunch.",
        "Turn off non-critical desktop pop-ups so you choose when to look.",
        "Close your workday with a 5-minute transition walk or wash-up to leave work mood behind."
      ]
    },
    "ko": {
      "T": "중간 감각 부하 — 핵심 집중 시간대와 조용한 점심 리셋을 지키세요",
      "D": "감당 가능한 수준이지만, 점심 무렵 혼자만의 조용한 리셋 15분을 넣으면 퇴근 후 방전을 크게 줄일 수 있습니다.",
      "S": "\"질문을 모아 한 번에 정리할 때 정확도가 높습니다. 오후 3시에 함께 검토할까요?\"",
      "L": [
        "점심시간 중 최소 15분은 대화 없는 혼자만의 저자극 휴식으로 확보하세요.",
        "필수 외 데스크톱 팝업 알림을 꺼 두고 정해진 시간에만 확인하세요.",
        "퇴근 직후 5분 산책이나 세안으로 직장 긴장을 몸에서 털어내세요."
      ]
    },
    "zh": {
      "T": "中等职场负荷 — 守护高峰专注窗口与午休独处重启",
      "D": "当前工作尚在可控范围，在午间加进 15 分钟安静独处复位，能明显减轻下班后筋疲力尽感。",
      "S": "“我把小问题攒到一起梳理时效率最高，下午 3 点我们一起过一遍可以吗？”",
      "L": [
        "午休期间至少保留 15 分钟不闲聊、纯粹独自休息的静谧时光。",
        "关掉非必要的桌面右下角弹窗提醒，由你决定何时查看。",
        "下班前做 5 分钟散步或洗把脸，把职场紧绷情绪留在办公室。"
      ]
    },
    "ja": {
      "T": "中程度のオフィス負荷 — ピーク集中枠と静かな昼リセットを守ろう",
      "D": "現状は対応可能な範囲ですが、昼食時に15分の一人の静かなリセットを入れると夕方の疲労感が大きく軽くなります。",
      "S": "「質問をまとめて整理する方が精度が上がります。15時に一度に確認しましょうか？」",
      "L": [
        "昼休みの中に最低15分、会話のない一人の低刺激タイムを確保する。",
        "重要度以外のデスクトップ通知ポップアップを切り、見る時間を自分で選ぶ。",
        "退勤直後の5分散歩や洗顔で、職場の緊張を身体から切り離す。"
      ]
    },
    "de": {
      "T": "Mittlere Büro-Last — Fokusfenster und ruhige Mittagspause schützen",
      "D": "Dein Alltag ist machbar; eine einzige 15-minütige Allein-Pause am Mittag verhindert zuverlässig das tiefe Abendloch.",
      "S": "„Ich arbeite präziser, wenn wir kurze Fragen sammeln – passt es, sie um 15 Uhr gebündelt zu klären?“",
      "L": [
        "Gönne dir mittags mindestens 15 Minuten ruhige Pause ohne Smalltalk.",
        "Deaktiviere unwichtige Desktop-Pop-ups, damit du bestimmst, wann du schaust.",
        "Schließe den Arbeitstag mit einem 5-Minuten-Gang oder frischem Wasser fürs Gesicht ab."
      ]
    },
    "fr": {
      "T": "Charge modérée — Protégez votre pic de focus et la coupure du midi",
      "D": "Votre rythme reste gérable ; ajouter 15 minutes de calme seul(e) le midi évite nettement l’épuisement du soir.",
      "S": "« Je suis plus précis(e) en regroupant les questions — on fait un point complet à 15h00 ? »",
      "L": [
        "Prenez au moins 15 minutes de pause seul(e) et sans bavardage le midi.",
        "Désactivez les pop-ups non essentiels pour choisir quand consulter vos messages.",
        "Terminez la journée par 5 min de marche ou d’eau fraîche pour laisser le bureau derrière."
      ]
    },
    "es": {
      "T": "Carga laboral moderada — Cuida tu franja pico y una pausa real al mediodía",
      "D": "Tu jornada es manejable; añadir un breve descanso silencioso al mediodía evitará llegar vacío a la noche.",
      "S": "«Trabajo mejor agrupando dudas rápidas — ¿las revisamos juntas a las 15:00?»",
      "L": [
        "Toma al menos 15 minutos de descanso a solas y en calma durante el almuerzo.",
        "Desactiva ventanas emergentes no urgentes para elegir tú cuándo mirar.",
        "Cierra la jornada con una caminata de 5 minutos o lavado de cara para dejar atrás la tensión."
      ]
    },
    "pt": {
      "T": "Carga moderada no trabalho — Proteja sua janela de pico e o respiro do almoço",
      "D": "Seu expediente está administrável; incluir uma pausa silenciosa no meio do dia evita exaustão à noite.",
      "S": "«Rendo melhor agrupando dúvidas rápidas — podemos revisar tudo junto às 15h?»",
      "L": [
        "Reserve pelo menos 15 minutos a sós e sem barulho na hora do almoço.",
        "Desative pop-ups não críticos na área de trabalho para você escolher quando olhar.",
        "Encerre o expediente com uma caminhada de 5 minutos ou lavando o rosto para virar a chave."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Balanced HSP Workday — Sustain Your Low-Friction Rhythm",
      "D": "Your sensory pacing and boundaries are working well. Keep protecting quiet deep-processing blocks where your conscientiousness shines.",
      "S": "\"Protecting calm focus lets me bring my sharpest thinking and calm presence to the team.\"",
      "L": [
        "Keep your weekly calendar balanced between collaborative and solo days.",
        "Reuse written templates for recurring requests to save emotional energy.",
        "Check in every Friday on which tiny tweak gave you the most calm."
      ]
    },
    "ko": {
      "T": "안정적인 HSP 업무 리듬 — 현재의 건강한 감각 균형을 유지하세요",
      "D": "감각 페이싱과 업무 경계가 잘 작동하고 있습니다. 세심한 통찰력이 빛나는 조용한 집중 블록을 계속 지켜나가세요.",
      "S": "\"차분한 집중 시간을 지킬수록 팀에도 가장 깊고 안정적인 기여를 할 수 있다.\"",
      "L": [
        "주간 일정에서 협업 시간과 혼자 집중하는 시간의 비율을 꾸준히 관리하세요.",
        "반복 요청에는 미리 만든 정중한 문구 템플릿을 활용해 에너지를 아끼세요.",
        "매주 금요일 이번 주 가장 효과적이었던 감각 보호 습관 1개를 기록해 두세요."
      ]
    },
    "zh": {
      "T": "平衡舒适的 HSP 职场节律 — 延续轻盈可持续节奏",
      "D": "你的感官节拍和工作边界运转很顺畅。继续守住能发挥你细致洞察力的安静深思窗口。",
      "S": "“留住安静思考的空间，能让我为团队贡献最透彻、稳妥的判断。”",
      "L": [
        "周计划里保持“协作沟通时段”与“独处产出时段”的均衡比例。",
        "把重复性沟通写好礼貌模板保存，省下额外情绪消耗。",
        "每周五复盘一次：这周哪个小微调让你最觉安宁？"
      ]
    },
    "ja": {
      "T": "安定した HSP 職場リズム — この心地よいバランスを維持しよう",
      "D": "感覚のペース配分と仕事の境界線がしっかり機能しています。細やかな洞察力が活きる静かな集中ブロックを守り続けましょう。",
      "S": "「静かな集中時間を保つことで、チームにも最も深い思考と落ち着いた対応を届けられる。」",
      "L": [
        "週間予定の中でコラボ日と一人の集中日・時間の比率を保つ。",
        "よくある定型連絡は丁寧なテンプレートを作って心の負担を減らす。",
        "毎週金曜に「今週いちばん心が落ち着いた小さな工夫」を1つ振り返る。"
      ]
    },
    "de": {
      "T": "Ausgeglichener HSP-Arbeitstag — Deinen reibungsarmen Rhythmus halten",
      "D": "Dein Pacing und deine Grenzen greifen gut. Schütze weiter ruhige Deep-Processing-Zeiten, in denen deine Gründlichkeit glänzt.",
      "S": "„Ruhige Fokuszeit schützt meine Klarheit und lässt mich das Beste fürs Team einbringen.“",
      "L": [
        "Halte im Wochenplan Balance zwischen Austausch- und ruhigen Alleinblöcken.",
        "Nutze höfliche Textvorlagen für wiederkehrende Anfragen, um Kraft zu sparen.",
        "Prüfe jeden Freitag kurz, welche kleine Anpassung dir am meisten Ruhe gab."
      ]
    },
    "fr": {
      "T": "Journée HSP équilibrée — Maintenez ce rythme serein et fluide",
      "D": "Votre gestion sensorielle et vos limites fonctionnent bien. Continuez de protéger les plages calmes où votre finesse d’analyse brille.",
      "S": "« Protéger des temps calmes me permet d’apporter mon regard le plus juste et posé à l’équipe. »",
      "L": [
        "Équilibrez vos semaines entre temps d’échange et blocs solitaires calmes.",
        "Réutilisez des modèles polis pour les demandes récurrentes afin d’économiser votre énergie.",
        "Notez chaque vendredi quel petit réglage vous a procuré le plus de calme."
      ]
    },
    "es": {
      "T": "Jornada PAS equilibrada — Sostén este ritmo de baja fricción",
      "D": "Tu dosificación sensorial y tus límites están funcionando muy bien. Sigue protegiendo bloques silenciosos donde brilla tu rigor.",
      "S": "«Cuidar mi enfoque tranquilo me permite aportar claridad y serenidad al equipo.»",
      "L": [
        "Mantén equilibrados en tu semana los días colaborativos y los de trabajo individual.",
        "Reutiliza plantillas escritas para pedidos repetitivos y ahorra energía emocional.",
        "Revisa cada viernes qué pequeño ajuste te dio más calma."
      ]
    },
    "pt": {
      "T": "Expediente PAS equilibrado — Sustente seu ritmo de baixo atrito",
      "D": "Sua gestão sensorial e seus limites estão funcionando bem. Continue protegendo blocos tranquilos onde sua atenção aos detalhes se destaca.",
      "S": "«Proteger meu foco calmo me permite entregar raciocínio claro e presença serena à equipe.»",
      "L": [
        "Mantenha a semana equilibrada entre momentos de colaboração e blocos individuais.",
        "Reaproveite modelos prontos de texto para demandas repetitivas e economize energia.",
        "Observe toda sexta-feira qual pequeno ajuste deu mais paz no dia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_hsp_workplace_v1";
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
      window.gtag('event', "hsp_workplace_plan_complete", {
        tool_slug: "hsp-workplace-energy-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/hsp-workplace-energy-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "hsp-workplace-energy-planner",
        filename: "dopabrain-hsp-workplace-energy-planner-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
        accent2: "#14b8a6"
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
