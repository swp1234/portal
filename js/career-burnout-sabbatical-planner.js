/* Career Burnout & Micro-Sabbatical Recovery Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Career Burnout & Micro-Sabbatical Recovery Planner | DopaBrain",
    "metaDesc": "Not sure whether you need a new career or just real rest? Audit 5 career-drain signals locally and design a realistic 72-hour to 2-week micro-sabbatical before making huge jumps.",
    "kicker": "CAREER PLATEAU • MICRO-SABBATICAL PLAN",
    "heroTitle": "Career Burnout & Micro-Sabbatical Recovery Planner",
    "heroLead": "Not sure whether you need a new career or just real rest? Audit 5 career-drain signals locally and design a realistic 72-hour to 2-week micro-sabbatical before making huge jumps.",
    "chip1": "5 Career Drains",
    "chip2": "Rest vs Pivot Clarity",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR CAREER EXHAUSTION SIGNALS (1 = FRESH, 5 = DEPLETED)",
    "step1Title": "What is quietly draining your motivation at work right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One realistic rest window (weekend, 3 days, or PTO week) I can claim soon (100% local):",
    "ctaBtn": "Diagnose Drain & Plan Micro-Sabbatical",
    "resultBadge": "STEP 2 • YOUR CAREER RECOVERY & CLARITY ROADMAP",
    "noteTitle": "Protected Micro-Sabbatical Window",
    "meterLabel": "Career Energy & Alignment Score",
    "scriptTitle": "Clean PTO / Unplugged Reset Message",
    "stepsTitle": "3 Smart Moves Before Making Any Major Career Jump",
    "stickyTitle": "Want a full burnout score across exhaustion, cynicism & efficacy?",
    "stickySub": "Take the free Burnout Test to benchmark your baseline",
    "stickyBtn": "Burnout Test →",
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
    "title": "커리어 번아웃·정체기 미니 안식 회복 플래너 | DopaBrain",
    "metaDesc": "이직이 답인지, 아니면 진짜 휴식이 필요한지 헷갈리나요? 5가지 커리어 소진 신호를 비공개로 점검하고 충동 결정 전 현실적인 미니 안식 회복 플랜을 설계하세요.",
    "kicker": "커리어 정체기·번아웃 · 미니 안식월 설계",
    "heroTitle": "커리어 번아웃·정체기 미니 안식 회복 플래너",
    "heroLead": "이직이 답인지, 아니면 진짜 휴식이 필요한지 헷갈리나요? 5가지 커리어 소진 신호를 비공개로 점검하고 충동 결정 전 현실적인 미니 안식 회복 플랜을 설계하세요.",
    "chip1": "5가지 커리어 소진",
    "chip2": "휴식 vs 전환 판단",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 커리어 소진·정체 신호 점검 (1 = 양호, 5 = 심각)",
    "step1Title": "지금 일에 대한 의욕을 가장 조용히 갉아먹고 있는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 가까운 시일 내 확보할 수 있는 현실적인 완전 휴식 구간 (100% 로컬):",
    "ctaBtn": "소진 유형 점검 & 미니 안식 플랜 보기",
    "resultBadge": "2단계 • 커리어 회복 및 방향 명료화 로드맵",
    "noteTitle": "내가 지키기로 한 미니 안식 휴식 구간",
    "meterLabel": "커리어 에너지·정렬도 지수",
    "scriptTitle": "죄책감 없는 연차·완전 오프라인 공지 문장",
    "stepsTitle": "큰 커리어 결정을 내리기 전 반드시 거칠 3단계",
    "stickyTitle": "피로·냉소·효능감 저하까지 포함한 전체 번아웃 지수를 확인해 볼까요?",
    "stickySub": "무료 번아웃 테스트로 현재 커리어 회복 필요도 측정하기",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "职业倦怠与微间隔期恢复规划师 | DopaBrain",
    "heroTitle": "职业倦怠与微间隔期恢复规划师",
    "heroLead": "分不清是该果断转行，还是仅仅彻底透支缺一次不看消息的真休息？本地审计 5 大职业耗竭信号，在冲动跳槽前先设计 72 小时～2 周微休整计划。",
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
    "metaDesc": "不确定自己是真该换工作，还是单纯缺一场彻底休息？本地评估 5 项职业耗竭信号，在做重大转型决定前先设计 72 小时至两周的微休整期。",
    "kicker": "职业倦怠平台期 • 微休整恢复方案",
    "chip1": "5 大倦怠信号",
    "chip2": "休整 vs 转行判断",
    "step1Badge": "第 1 步 • 审计职业耗竭信号（1 = 清新有劲，5 = 深度枯竭）",
    "step1Title": "眼下主要是哪些隐性消耗正在悄悄磨光你的工作热情？",
    "step1Sub": "所有评分与计划 100% 保存在本地浏览器，绝不外泄任何职场隐私。",
    "inputLabel": "选填：我近期就能争取到的 1 段真实彻底休息窗口（周末、3 天或年假周）（100% 本地）：",
    "ctaBtn": "诊断消耗并制定微休整计划",
    "resultBadge": "第 2 步 • 你的职业精力修复与方向清晰图",
    "noteTitle": "受保护的微休整休息窗口",
    "meterLabel": "职业能量与方向对齐度",
    "scriptTitle": "清爽不内疚的休假/全离线自动回复话术",
    "stepsTitle": "做出重大职业跳跃前先走的 3 个聪明步骤",
    "stickyTitle": "想连同情绪耗竭、疏离感与效能感一起测一下完整倦怠指数吗？",
    "stickySub": "体验免费 90 秒职业倦怠自测校准当前基线",
    "stickyBtn": "倦怠自测 →"
  },
  "ja": {
    "title": "キャリア燃え尽き＆ミニ休養（サバティカル）設計 | DopaBrain",
    "heroTitle": "キャリア燃え尽き＆ミニ休養プランナー",
    "heroLead": "仕事を変えるべきか、それとも単に疲れ切っているだけか判別がつきませんか？大きな決断の前に5つの消耗要因を点検し、72時間〜2週間の完全オフ休息を設計しましょう。",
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
    "metaDesc": "転職すべきか、それともただ本当の休息が足りないだけか迷いますか？5つの消耗サインをローカルで点検し、72時間〜2週間の完全オフ休養を設計します。",
    "kicker": "キャリア停滞期 • ミニ休養リカバリー",
    "chip1": "5つの消耗要因",
    "chip2": "休養 vs 転職見極め",
    "step1Badge": "STEP 1 • 仕事の疲弊サインを点検（1 = 新鮮、5 = 枯渇）",
    "step1Title": "今、あなたの働く意欲を静かに削っている一番の要因は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：近い内に確保できる現実的な完全休養ウィンドウ（連休・3日間・有給週）（100% ローカル）：",
    "ctaBtn": "消耗診断＆ミニ休養プランを作成",
    "resultBadge": "STEP 2 • キャリア回復＆方向性ロードマップ",
    "noteTitle": "私が死守するミニ休養ウィンドウ",
    "meterLabel": "キャリア活力・一致度スコア",
    "scriptTitle": "罪悪感ゼロの休暇・完全オフ連絡テンプレート",
    "stepsTitle": "大きなキャリア転換を決める前に踏むべき 3 ステップ",
    "stickyTitle": "疲労・シニシズム・達成感低下を含む全体の燃え尽き度を測りますか？",
    "stickySub": "無料バーンアウト診断で現在地を客観視する",
    "stickyBtn": "バーンアウト診断 →"
  },
  "es": {
    "title": "Planificador de Burnout Laboral y Micro-Sabático | DopaBrain",
    "metaDesc": "¿No sabes si necesitas cambiar de carrera o solo descanso real? Audita 5 señales de desgaste laboral y diseña un micro-sabático de 72 horas a 2 semanas.",
    "kicker": "MESETA LABORAL • PLAN DE MICRO-SABÁTICO",
    "heroTitle": "Planificador contra el Burnout y Micro-Sabático Laboral",
    "heroLead": "¿Dudas si cambiar de trabajo o simplemente descansar de verdad? Audita 5 señales de desgaste en tu navegador y diseña una pausa real antes de decidir cambios bruscos.",
    "chip1": "5 Drenajes laborales",
    "chip2": "Descanso vs cambio",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU AGOTAMIENTO PROFESIONAL (1 = FRESCO, 5 = VACÍO)",
    "step1Title": "¿Qué está vaciando silenciosamente tu motivación en el trabajo?",
    "step1Sub": "Tus datos permanecen 100% privados en tu navegador local.",
    "inputLabel": "Opcional: Una ventana realista de descanso (puente, 3 días o semana libre) pronto:",
    "ctaBtn": "Diagnosticar desgaste y planear pausa",
    "resultBadge": "PASO 2 • TU HOJA DE RUTA DE RECUPERACIÓN PROFESIONAL",
    "noteTitle": "Ventana protegida de micro-sabático",
    "meterLabel": "Vitalidad y alineación laboral",
    "scriptTitle": "Mensaje limpio de ausencia y desconexión",
    "stepsTitle": "3 pasos inteligentes antes de tomar una gran decisión de carrera",
    "stickyTitle": "¿Quieres medir tu puntaje completo en agotamiento, cinismo y eficacia?",
    "stickySub": "Haz el Test gratuito de Burnout para fijar tu línea base",
    "stickyBtn": "Test de Burnout →",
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
    "title": "Planejador de Burnout na Carreira e Micro-Sabático | DopaBrain",
    "metaDesc": "Em dúvida se precisa mudar de carreira ou apenas de descanso real? Avalie 5 sinais de exaustão no trabalho e monte uma pausa de 72h a 2 semanas.",
    "kicker": "ESTAGNAÇÃO NA CARREIRA • PLANO DE MICRO-SABÁTICO",
    "heroTitle": "Planejador de Burnout na Carreira e Micro-Sabático",
    "heroLead": "Não sabe se precisa trocar de carreira ou só descansar de verdade? Mapeie 5 sinais de desgaste localmente e planeje uma pausa genuína antes de decisões radicais.",
    "chip1": "5 Drenos na carreira",
    "chip2": "Descanso vs mudança",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AUDITE SEUS SINAIS DE EXAUSTÃO LABORAL (1 = FRESCO, 5 = ESGOTADO)",
    "step1Title": "O que vem drenando sua motivação profissional em silêncio hoje?",
    "step1Sub": "Suas respostas ficam 100% no navegador local — zero envio de dados.",
    "inputLabel": "Opcional: Uma janela realista de descanso (feriado, 3 dias ou férias curtas) em breve:",
    "ctaBtn": "Diagnosticar desgaste e planejar pausa",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE RECUPERAÇÃO NA CARREIRA",
    "noteTitle": "Janela protegida de micro-sabático",
    "meterLabel": "Energia e alinhamento profissional",
    "scriptTitle": "Mensagem clara de folga e desconexão",
    "stepsTitle": "3 passos inteligentes antes de dar qualquer guinada de carreira",
    "stickyTitle": "Quer medir exaustão, cinismo e eficácia profissional completos?",
    "stickySub": "Faça gratuitamente o Teste de Burnout",
    "stickyBtn": "Teste de Burnout →",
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
    "title": "Karriere-Burnout & Mikro-Sabbatical-Planer | DopaBrain",
    "heroTitle": "Karriere-Burnout & Mikro-Sabbatical-Planer",
    "heroLead": "Brauchst du wirklich einen Jobwechsel – oder einfach echte Ruhe ohne Erreichbarkeit? Prüfe 5 Erschöpfungssignale lokal und plane vorab ein 72h- bis 2-Wochen-Mikro-Sabbatical.",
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
    "metaDesc": "Unsicher, ob du einen neuen Job oder schlicht echte Erholung brauchst? Bewerte 5 Karriere-Erschöpfungssignale lokal vor großen Sprüngen.",
    "kicker": "KARRIERE-PLATEAU • MIKRO-SABBATICAL",
    "chip1": "5 Job-Energielecks",
    "chip2": "Pause vs. Wechsel",
    "step1Badge": "SCHRITT 1 • BERUFLICHE ERSCHÖPFUNG PRÜFEN (1 = FRISCH, 5 = LEER)",
    "step1Title": "Was zehrt im Arbeitsalltag gerade still an deiner Motivation?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein realistisches Ruhefenster bald (Wochenende, 3 Tage oder Urlaub) (100 % lokal):",
    "ctaBtn": "Erschöpfung prüfen & Mikro-Sabbatical planen",
    "resultBadge": "SCHRITT 2 • DEINE ERHOLUNGS- & KLARHEITS-ROADMAP",
    "noteTitle": "Mein geschütztes Mikro-Sabbatical-Fenster",
    "meterLabel": "Karriere-Energie & Passung",
    "scriptTitle": "Klare Abwesenheits- & Offline-Mitteilung",
    "stepsTitle": "3 kluge Schritte vor jedem großen Job-Wechsel",
    "stickyTitle": "Deinen gesamten Burnout-Wert über Erschöpfung & Zynismus messen?",
    "stickySub": "Mache jetzt den kostenlosen Burnout-Baseline-Test",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Planificateur Micro-Sabbatique & Burn-out Pro | DopaBrain",
    "heroTitle": "Plan Micro-Sabbatique & Burn-out Pro",
    "heroLead": "Vous ne savez plus s’il faut changer de carrière ou juste couper enfin le téléphone ? Évaluez 5 signaux d’usure en local pour calibrer une pause déconnectée de 72h à 2 semaines.",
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
    "metaDesc": "Vous hésitez entre changer de métier ou simplement vous reposer vraiment ? Évaluez 5 signaux d’usure en local avant toute décision radicale.",
    "kicker": "PLATEAU PRO • MICRO-SABBATIQUE",
    "chip1": "5 signaux d’usure",
    "chip2": "Pause vs Reconversion",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOTRE ÉPUISEMENT PRO (1 = FRAIS, 5 = VIDÉ)",
    "step1Title": "Qu’est-ce qui sape en silence votre élan au travail en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une fenêtre réaliste de vraie coupure proche (week-end, 3 j, congés) (100 % local) :",
    "ctaBtn": "Diagnostiquer & planifier ma pause",
    "resultBadge": "ÉTAPE 2 • VOTRE FEUILLE DE ROUTE RÉCUPÉRATION & CAP",
    "noteTitle": "Ma fenêtre micro-sabbatique protégée",
    "meterLabel": "Score d’énergie et alignement pro",
    "scriptTitle": "Message propre de congés / déconnexion totale",
    "stepsTitle": "3 réflexes judicieux avant tout grand saut de carrière",
    "stickyTitle": "Mesurer votre score complet d’épuisement et perte de sens ?",
    "stickySub": "Passez gratuitement le Test de Burn-out pour faire le point",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "План микро-саббатикала при выгорании | DopaBrain",
    "heroTitle": "План микро-саббатикала при выгорании",
    "heroLead": "Отличите истощение от неверной карьеры и запланируйте 3–14 дней полного офлайна.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "करियर बर्नआउट व माइक्रो-सबैटिकल प्लानर | DopaBrain",
    "heroTitle": "करियर बर्नआउट व माइक्रो-सबैटिकल प्लानर",
    "heroLead": "थकान और गलत करियर में अंतर समझें और बड़ा फैसला लेने से पहले 3–14 दिन का रीसेट प्लान करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Micro-Sabbatical & Burnout Karier | DopaBrain",
    "heroTitle": "Perencana Micro-Sabbatical & Burnout Karier",
    "heroLead": "Bedakan kelelahan kerja dengan salah jalur karier lewat jeda offline 3–14 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kariyer Tükenmişliği ve Mikro İzin Planlayıcı | DopaBrain",
    "heroTitle": "Kariyer Tükenmişliği ve Mikro İzin Planlayıcı",
    "heroLead": "Yorgunluğu kariyer uyumsuzluğundan ayırın ve 3–14 günlük çevrimdışı mola planlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sunday_dread",
    "en": "Chronic Cynicism — Feeling detached or numb toward projects you once cared about",
    "ko": "만성 냉소·무감각 — 예전엔 재밌던 일에도 아무 감흥이나 의미가 느껴지지 않음",
    "zh": "慢性倦怠冷漠 — 对曾经很在乎的项目变得彻底麻木或提不起丝毫兴致",
    "ja": "慢性的なシニシズム・無感動 — 以前好きだった仕事にも意味や熱意を感じない",
    "de": "Chronischer Zynismus — Abgestumpft oder taub gegenüber einst wichtigen Projekten",
    "fr": "Cynisme chronique — Indifférence ou anesthésie face aux projets autrefois motivants",
    "es": "Cinismo crónico — Sentirte desapegado o indiferente hacia proyectos que antes te importaban",
    "pt": "Cinismo crônico — Sentir indiferença ou frieza diante de projetos que antes importavam"
  },
  {
    "id": "value_mismatch",
    "en": "Values Friction — Spending most of your week on work that conflicts with your core strengths",
    "ko": "가치관·강점 불일치 — 내 강점과 전혀 맞지 않는 업무가 일주일 대부분을 차지함",
    "zh": "价值与优势错位 — 一周大部分精力花在完全违背自己天赋的事上",
    "ja": "価値観・強みの不一致 — 自分の強みと噛み合わない業務が1週間の大半を占める",
    "de": "Werte-Reibung — Die Woche vor allem mit Aufgaben gegen die eigenen Stärken verbringen",
    "fr": "Désaccord de valeurs — Passer la semaine sur des tâches contraires à vos forces",
    "es": "Fricción de valores — Pasar casi toda la semana en tareas que chocan con tus fortalezas",
    "pt": "Atrito de valores — Passar a semana em tarefas que colidem com seus pontos fortes"
  },
  {
    "id": "zero_unplug",
    "en": "Never Truly Off — Checking work chat on evenings, weekends, or vacations",
    "ko": "완전 단절 부재 — 퇴근 후·주말·휴가에도 업무 메신저를 계속 확인함",
    "zh": "从未真正离线 — 晚上、周末甚至休假时手还是忍不住打开工作群聊",
    "ja": "完全オフライン不在 — 夜・週末・休暇中も仕事のチャットを覗き続けてしまう",
    "de": "Nie wirklich offline — Abends, am Wochenende oder im Urlaub im Job-Chat bleiben",
    "fr": "Jamais vraiment déconnecté(e) — Vérifier les messages pro le soir, week-end ou congés",
    "es": "Nunca desconectado del todo — Revisar mensajes de trabajo en tardes, findes o vacaciones",
    "pt": "Nunca realmente offline — Checar mensagens do trabalho à noite, fim de semana ou folga"
  },
  {
    "id": "growth_stall",
    "en": "Learning Plateau — Repeating familiar tasks for 12+ months with no craft growth",
    "ko": "성장 정체기 — 1년 이상 새로운 배움 없이 익숙한 일만 기계적으로 반복함",
    "zh": "学习停滞高原 — 超过 12 个月机械重复熟练流程，手艺毫无新长进",
    "ja": "成長の停滞期 — 1年以上新しい学びがなく慣れた作業の繰り返しだけになっている",
    "de": "Lern-Plateau — Über 12 Monate Routine abspulen ohne fachliche Weiterentwicklung",
    "fr": "Plateau d’apprentissage — Répéter les mêmes tâches depuis 12 mois+ sans progresser",
    "es": "Meseta de aprendizaje — Repetir tareas conocidas más de 12 meses sin crecer en tu oficio",
    "pt": "Estagnação de aprendizado — Repetir as mesmas entregas há 12+ meses sem evolução"
  },
  {
    "id": "decision_escape",
    "en": "Escape Fantasy — Browsing job boards at midnight purely for instant emotional relief",
    "ko": "도피성 이직 탐색 — 실제 준비보다 당장의 답답함을 잊으려 밤마다 채용공고만 봄",
    "zh": "逃避型刷招聘 — 半夜刷招聘网站纯粹为了获得瞬间的心理逃生安慰",
    "ja": "逃避的な転職サイト巡回 — 本気の手続きより今夜の息苦しさ逃れで求人を眺める",
    "de": "Flucht-Fantasie — Um Mitternacht Jobportale browsen nur für kurzfristige Erleichterung",
    "fr": "Rêve d’évasion tardif — Parcourir les offres d’emploi la nuit juste pour souffler un instant",
    "es": "Fantasía de escape — Mirar ofertas de empleo a medianoche solo por alivio emocional rápido",
    "pt": "Fantasia de fuga — Abrir vagas de madrugada apenas para sentir alívio momentâneo"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Deep Depletion — Rest First, Decide Second (Never Pivot on Empty)",
      "D": "Christina Maslach’s burnout research warns that exhausted brains misread rest needs as total career failure—or jump into an identical high-burnout role. Claim a true 72-hour unplugged micro-sabbatical before making irreversible calls.",
      "S": "\"I’ll be completely offline from [Date] to [Date] to recharge. [Colleague] is covering urgent requests, and I’ll follow up refreshed on [Return Date].\"",
      "L": [
        "Book a 3-to-4-day unplugged break within the next 30 days and remove work chat from your phone.",
        "Spend Day 1 resting passively, Day 2 outdoors or moving, and ONLY on Day 3 write 3 things you want more/less of.",
        "Separate \"bad workload/culture\" from \"wrong profession\" once your sleep is restored."
      ]
    },
    "ko": {
      "T": "깊은 소진 상태 — 이직·퇴사 결정 전에 먼저 진짜 휴식부터 채우세요",
      "D": "번아웃 연구에 따르면 에너지가 바닥난 뇌는 단순 피로를 커리어 실패로 오해하거나, 비슷한 소진 환경으로 성급히 이동하기 쉽습니다. 큰 결정을 내리기 전 최소 72시간 완전 오프라인 휴식을 먼저 확보하세요.",
      "S": "\"[날짜]부터 [날짜]까지 재충전을 위해 완전 오프라인 휴가를 사용합니다. 긴급 건은 [동료]님이 대응하며 복귀 후 순차 회신드리겠습니다.\"",
      "L": [
        "30일 안에 3~4일 완전 단절 휴식을 예약하고 기간 중 폰에서 업무 메신저를 잠시 지우세요.",
        "1일 차는 완전 수동 휴식, 2일 차는 야외·신체 활동, 3일 차에만 원하는 일/줄이고 싶은 일 3가지를 적으세요.",
        "수면이 회복된 상태에서 \"과도한 업무량 문제\"와 \"직무 부적합\"을 차분히 구분하세요."
      ]
    },
    "zh": {
      "T": "深度能量耗竭 — 先充分回血、后做决定（切忌空电跳槽）",
      "D": "职业倦怠权威 Christina Maslach 指出：过度疲惫的大脑会把单纯“极度缺觉/休息”误判为“整个行业失败”，或慌忙跳进另一个同样高压的坑。做不可逆决策前务必先争取 72 小时完全断联休整。",
      "S": "“我将于 [日期] 至 [日期] 完全离线休整恢复。期间紧急事项由 [同事] 协助跟进，我将于 [返岗日期] 焕新回归后逐一跟进。”",
      "L": [
        "未来 30 天内立刻锁定 3～4 天彻底不碰工作信息的休假，暂时卸载手机办公聊天软件。",
        "第 1 天纯放空睡觉，第 2 天户外自然活动，直到第 3 天才动笔写 3 条你想增/减的工作内容。",
        "等睡眠恢复平稳后，再冷静拆清“工作量/管理太差”与“本职赛道真的不合”。"
      ]
    },
    "ja": {
      "T": "深い枯渇状態 — 決断より先にまず休養（電池ゼロでの転職は危険）",
      "D": "バーンアウト研究のC.マスラック博士は、疲弊しきった脳が単なる休養不足を「キャリア全体の失敗」と誤認したり、同じ過酷な職場へ飛び込みがちだと警告します。まず72時間の完全オフ確保が最優先です。",
      "S": "「[日付]〜[日付]は充電のため完全オフラインとなります。急ぎの件は[担当者]が対応し、[復帰日]にリフレッシュして順次お返事いたします。」",
      "L": [
        "30日以内に3〜4日の完全オフ休暇を押さえ、期間中はスマホから仕事チャットアプリを外す。",
        "1日目は徹底して受け身の休息、2日目は外の空気・軽い運動、3日目になって初めて増やしたい／減らしたい仕事を3つ書く。",
        "睡眠が回復した状態で「業務量・文化の問題」と「職種自体のミスマッチ」を切り分ける。"
      ]
    },
    "de": {
      "T": "Tiefe Erschöpfung — Erst auftanken, danach entscheiden (nie auf Reserve wechseln)",
      "D": "Burnout-Forscherin Christina Maslach warnt: Ein erschöpftes Gehirn verwechselt Ruhebedarf oft mit völligem Berufsfehlgriff – oder springt in die nächste identische Überlastung. Sichere zuerst 72 Stunden Offline-Pause.",
      "S": "„Ich bin von [Datum] bis [Datum] komplett offline zur Erholung. Für Dringendes vertritt [Kollege/in], danach melde ich mich ab [Rückkehrdatum].“",
      "L": [
        "Buche binnen 30 Tagen 3–4 echte Offline-Tage und lösche solange den Arbeitschat vom Handy.",
        "Tag 1 rein passiv ruhen, Tag 2 raus bewegen und ERST an Tag 3 je 3 Dinge notieren, von denen du mehr/weniger willst.",
        "Trenne nach erholtem Schlaf sauber „schlechte Auslastung/Kultur“ von „falscher Beruf“."
      ]
    },
    "fr": {
      "T": "Épuisement profond — Reposez-vous d’abord, décidez ensuite",
      "D": "Christina Maslach souligne qu’un cerveau vidé confond vite manque de repos et impasse professionnelle — au risque de sauter vers un poste tout aussi usant. Prenez d’abord 72 h hors ligne.",
      "S": "« Je serai totalement hors ligne du [Date] au [Date] pour recharger. [Collègue] assure les urgences et je reviens reposé(e) le [Date]. »",
      "L": [
        "Posez 3 à 4 jours sans aucune connexion sous 30 jours et retirez la messagerie pro du mobile.",
        "Jour 1 : repos total ; Jour 2 : plein air et mouvement ; Jour 3 SEULEMENT : notez 3 ajustements souhaités.",
        "Une fois le sommeil rétabli, séparez « surcharge/management » de « mauvais métier »."
      ]
    },
    "es": {
      "T": "Agotamiento profundo — Descansa primero y decide después (nunca pivotes en vacío)",
      "D": "La investigación de Christina Maslach advierte que una mente agotada confunde necesidad de reposo con fracaso vocacional. Toma un micro-sabático real de 72 horas sin conexión antes de decisiones irreversibles.",
      "S": "\"Estaré completamente desconectado del [Fecha] al [Fecha] para recargar. [Compañero/a] cubre urgencias y retomo con claridad el [Fecha de vuelta].\"",
      "L": [
        "Reserva una pausa de 3–4 días sin conexión en los próximos 30 días y quita el chat laboral del teléfono.",
        "Dedica el Día 1 a descansar pasivamente, el Día 2 al aire libre y recién en el Día 3 anota qué quieres más/menos.",
        "Distingue \"mala carga o cultura\" de \"profesión equivocada\" una vez recuperado el sueño."
      ]
    },
    "pt": {
      "T": "Exaustão profunda — Descanse primeiro, decida depois (nunca mude no vazio)",
      "D": "A pesquisa de Christina Maslach alerta que cérebros esgotados confundem falta de descanso com erro total de carreira. Faça 72 horas realmente desconectado antes de decisões definitivas.",
      "S": "\"Estarei totalmente offline de [Data] a [Data] para recarregar. [Colega] cobre urgências e retorno com energia em [Data de volta].\"",
      "L": [
        "Marque 3 a 4 dias desconectado nos próximos 30 dias e remova o chat do trabalho do celular.",
        "No Dia 1 descanse sem metas, no Dia 2 vá ao ar livre e só no Dia 3 liste o que quer manter ou cortar.",
        "Separe \"carga/cultura ruim\" de \"profissão errada\" apenas com o sono regularizado."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Plateau & Friction — Run a 2-Week Job-Crafting Experiment",
      "D": "You still have real fuel, yet monotony or blurred boundaries are eroding satisfaction. Tweaking 20% of your weekly scope often reveals whether to stay and grow or plan a calm exit.",
      "S": "\"I’d love to spend 20% of next month focusing on [high-impact skill/project] and streamline [low-value recurring task].\"",
      "L": [
        "Log your energy (high/low) after each major task for 5 workdays.",
        "Propose one small scope upgrade or skill-stretch project in your next 1:1.",
        "Protect hard log-off hours 4 evenings a week so curiosity returns outside work."
      ]
    },
    "ko": {
      "T": "정체기·마찰 구간 — 이직 전 2주 직무 리디자인(Job Crafting)을 실험하세요",
      "D": "여력은 남아 있지만 단조로움과 흐릿한 경계가 만족도를 깎고 있습니다. 주간 업무의 20%를 재조정해 보면 남아서 성장할지, 차분히 이직할지 선명해집니다.",
      "S": "\"다음 달에는 [핵심 성장 과제]에 20% 비중을 두고 반복 행정 업무는 간소화해 보고 싶습니다.\"",
      "L": [
        "5일간 주요 업무 직후 내 에너지가 올랐는지 떨어졌는지 간단히 표시해 보세요.",
        "다음 1:1 면담에서 새로운 기술을 써볼 작은 프로젝트 1개를 제안해 보세요.",
        "주 4일 저녁은 완전 로그오프를 지켜 일 밖의 호기심을 되살리세요."
      ]
    },
    "zh": {
      "T": "停滞与摩擦区间 — 先做为期两周的“工作微重构（Job Crafting）”试验",
      "D": "你心里还有燃料，只是长期单一重复或下班边界模糊在磨损满足感。先试着微调每周 20% 工作结构，往往就能立刻看清究竟是留下进阶还是计划体面离开。",
      "S": "“下个月我想把约 20% 精力投入 [高成长核心项目] 中，同时把手头 [低产出例行琐事] 精简一下。”",
      "L": [
        "连续 5 个工作日，在每项核心任务做完后随手标一个“回血 / 耗血”记号。",
        "在下次 1 对 1 沟通时，主动提议 1 个能锻炼新技能的小微拓展任务。",
        "每周确保至少 4 个晚上准点彻底关机离线，让工作外的好奇心重新长回来。"
      ]
    },
    "ja": {
      "T": "停滞と摩擦ゾーン — まず2週間の「ジョブ・クラフティング」実験をしてみよう",
      "D": "まだ燃料は残っていますが、単調さや境界の曖昧さが満足感を削っています。業務の20%を組み替えてみると「ここで伸びる」か「静かに次へ動く」かがはっきり見えます。",
      "S": "「来月は業務時間の20%を[影響力のあるスキル案件]へ充て、[定例の手作業]を少し整理したいです。」",
      "L": [
        "5営業日だけ、主なタスクの直後に気分が上がったか下がったかを一言メモする。",
        "次の1on1で新しいスキルを試せる小さな拡張テーマを1つ提案してみる。",
        "週4日は定時で完全にログオフし、仕事の外で純粋な好奇心を取り戻す。"
      ]
    },
    "de": {
      "T": "Plateau & Reibung — 2-Wochen-Job-Crafting-Experiment starten",
      "D": "Du hast noch Kraftreserven, doch Eintönigkeit und unscharfe Grenzen zehren. 20 % deines Wochenfokus anzupassen klärt meist rasch, ob Bleiben oder Gehen ansteht.",
      "S": "„Ich würde nächsten Monat gern 20 % der Zeit auf [Wirkungsprojekt] verlagern und [Routineaufgabe] verschlanken.“",
      "L": [
        "Notiere 5 Arbeitstage lang nach jedem Hauptblock kurz: gab Energie (+) oder raubte Kraft (−)?",
        "Schlage im nächsten 1:1 ein kleines Lern- oder Gestaltungsprojekt vor.",
        "Schütze an 4 Abenden pro Woche einen klaren Feierabend für Interessen außerhalb des Jobs."
      ]
    },
    "fr": {
      "T": "Plateau et friction — Testez 2 semaines de « Job Crafting »",
      "D": "Vous gardez de la ressource mais la monotonie et des limites floues érodent le plaisir. Ajuster 20 % de vos missions éclaire souvent vite s’il faut évoluer sur place ou préparer la suite.",
      "S": "« J’aimerais consacrer 20 % du mois prochain à [projet à fort impact] tout en allégeant [tâche répétitive]. »",
      "L": [
        "Pendant 5 jours ouvrés, notez après chaque bloc s’il vous a chargé (+) ou vidé (−).",
        "Proposez au prochain point individuel un petit projet stimulant pour vos compétences.",
        "Verrouillez 4 soirées totalement hors travail par semaine pour ranimer votre curiosité."
      ]
    },
    "es": {
      "T": "Meseta y fricción — Haz un experimento de rediseño laboral de 2 semanas",
      "D": "Aún tienes reserva, pero la monotonía o los límites difusos erosionan tu gusto. Ajustar el 20% de tu alcance semanal aclara si crecer aquí o planificar salida.",
      "S": "\"Me gustaría dedicar el 20% del próximo mes a [proyecto o habilidad de alto impacto] y simplificar [tarea repetitiva de bajo valor].\"",
      "L": [
        "Registra tu nivel de energía tras cada tarea principal durante 5 días laborales.",
        "Propón una mejora de alcance o reto de aprendizaje en tu próximo 1 a 1.",
        "Protege cierre estricto 4 tardes por semana para que vuelva la curiosidad fuera del trabajo."
      ]
    },
    "pt": {
      "T": "Estagnação e atrito — Rode um teste de redesenho de escopo por 2 semanas",
      "D": "Você ainda tem fôlego, mas rotina repetitiva e limites borrados minam a satisfação. Ajustar 20% do escopo semanal revela se vale ficar ou planejar transição.",
      "S": "\"Gostaria de dedicar 20% do próximo mês a [projeto de alto impacto] e simplificar [rotina de baixo retorno].\"",
      "L": [
        "Anote sua energia (alta/baixa) após cada tarefa grande por 5 dias úteis.",
        "Proponha uma melhoria de escopo ou desafio de aprendizado no próximo 1:1.",
        "Proteja horário firme de desligamento 4 noites por semana."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Career Vitality — Maintain Quarterly Mini-Resets",
      "D": "Your alignment and recovery habits are working well. Schedule proactive quarterly rest weekends so you stay energized before fatigue ever accumulates.",
      "S": "\"Sustainable careers are built on planned recovery, not waiting until burnout forces a stop.\"",
      "L": [
        "Block one 3-day recharge weekend per quarter on your annual calendar.",
        "Keep one curiosity-driven craft skill alive each season.",
        "Review your career values once every 6 months when feeling calm and clear."
      ]
    },
    "ko": {
      "T": "건강한 커리어 활력 — 분기별 미니 안식 리듬으로 롱런하세요",
      "D": "직무 정렬도와 회복 습관이 아주 건강합니다. 피로가 쌓이기 전에 분기마다 선제적인 미니 휴식을 미리 심어 두면 오래 지치지 않습니다.",
      "S": "\"지속 가능한 커리어는 방전 후 멈추는 것이 아니라 미리 설계한 회복 위에서 자란다.\"",
      "L": [
        "연간 캘린더에 분기당 1회 3일 재충전 주말을 미리 표시해 두세요.",
        "계절마다 순수한 호기심으로 배우는 실무 기술을 하나씩 유지하세요.",
        "마음이 가장 차분할 때 6개월마다 커리어 가치관 점검을 진행하세요."
      ]
    },
    "zh": {
      "T": "充沛的职业活力 — 保持每季度提前微休整的长跑节拍",
      "D": "你目前的方向对齐度与恢复习惯非常健康。提前在全年日程里埋好每季度的预防性小休假，就能在疲惫真正堆积前永远跑在前面。",
      "S": "“走得远的好职业靠的不是透支完才停，而是提前计划好的定期休整。”",
      "L": [
        "现在就在年度日历里每季度预锁一个完整的 3 天充电短假。",
        "每个季度保留 1 项纯出于好奇心自愿精进的专业小技艺。",
        "每半年趁着心态平静清醒的时候，轻声核对一次职业价值观坐标。"
      ]
    },
    "ja": {
      "T": "健やかなキャリア活力 — 四半期ごとのミニ休養リズムで長く走ろう",
      "D": "方向性の一致と回復習慣がとても健全です。疲れが溜まりきる前に四半期ごとの小さなオフ週末を先取りで予約しておけば、長く安定して活躍できます。",
      "S": "「長く続くキャリアは燃え尽きて止まるのではなく、計画的な回復の上で育っていく。」",
      "L": [
        "年間カレンダーに四半期1回・3日間のリフレッシュ週末を先に確保しておく。",
        "季節ごとに純粋な好奇心から学ぶ実務スキルを1つ持ち続ける。",
        "心が穏やかなタイミングを選び半年ごとにキャリアの価値観を軽く点検する。"
      ]
    },
    "de": {
      "T": "Starke Karriere-Vitalität — Quartalsweise Mini-Resets beibehalten",
      "D": "Ausrichtung und Erholung greifen sauber ineinander. Plane pro Quartal vorausschauende lange Wochenenden ein, lange bevor Ermüdung sich aufstaut.",
      "S": "„Nachhaltige Karrieren entstehen durch geplante Erholung, nicht erst durch Zwangsstopps bei Burnout.“",
      "L": [
        "Blocke pro Quartal ein verlängertes 3-Tage-Erholungswochenende fest im Jahreskalender.",
        "Halte jede Saison ein neugiergetriebenes Lernfeld lebendig.",
        "Überprüfe halbjährlich in ruhiger Stimmung deine wichtigsten beruflichen Werte."
      ]
    },
    "fr": {
      "T": "Belle vitalité pro — Gardez vos micro-coupures trimestrielles",
      "D": "Alignement et récupération sont au vert. Planifiez déjà des week-ends prolongés chaque trimestre avant même qu’aucune fatigue ne s’installe.",
      "S": "« Une carrière durable repose sur des pauses planifiées, pas sur l’arrêt forcé après épuisement. »",
      "L": [
        "Bloquez dès maintenant un week-end de 3 jours de recharge par trimestre à l’agenda.",
        "Entretenez chaque saison une compétence apprise par pure curiosité.",
        "Relisez vos priorités de carrière tous les 6 mois à tête reposée."
      ]
    },
    "es": {
      "T": "Buena vitalidad profesional — Mantén mini-reinicios trimestrales",
      "D": "Tu alineación y tus pausas funcionan bien. Agenda descansos trimestrales por adelantado antes de acumular cansancio.",
      "S": "\"Las carreras sostenibles se apoyan en recuperación planificada, no en esperar al colapso.\"",
      "L": [
        "Bloquea un fin de semana largo de recarga cada trimestre en tu calendario anual.",
        "Cultiva una habilidad nueva por curiosidad cada temporada.",
        "Revisa tus valores profesionales cada 6 meses estando tranquilo y descansado."
      ]
    },
    "pt": {
      "T": "Vitalidade sólida na carreira — Mantenha mini-pausas trimestrais",
      "D": "Seu alinhamento e rotina de descanso estão funcionando bem. Agende pausas preventivas antes de sentir fadiga.",
      "S": "\"Carreiras sustentáveis nascem de descanso planejado, não de parar à força.\"",
      "L": [
        "Bloqueie um fim de semana prolongado de recarga por trimestre na agenda do ano.",
        "Mantenha uma habilidade guiada por curiosidade viva em cada estação.",
        "Revise seus valores profissionais semestralmente com a mente descansada."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_career_sabbatical_v1";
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
      window.gtag('event', "career_sabbatical_complete", {
        tool_slug: "career-burnout-sabbatical-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/career-burnout-sabbatical-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "career-burnout-sabbatical-planner",
        filename: "dopabrain-career-burnout-sabbatical-planner-card.png",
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
