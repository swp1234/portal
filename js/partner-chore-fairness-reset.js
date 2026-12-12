/* Couple Mental-Load & Household Fairness Reset Map
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Couple Mental-Load & Household Fairness Reset Map | DopaBrain",
    "metaDesc": "Building quiet resentment over who always notices the empty milk, appointments, and bills? Audit 5 invisible mental-load leaks locally and prepare a blame-free 20-minute ownership reset.",
    "kicker": "PARTNERSHIP FAIRNESS • INVISIBLE MENTAL LOAD & CHORE RESET",
    "heroTitle": "Couple Mental-Load & Household Fairness Reset Map",
    "heroLead": "Building quiet resentment over who always notices the empty milk, appointments, and bills? Audit 5 invisible mental-load leaks locally and prepare a blame-free 20-minute ownership reset.",
    "chip1": "5 Mental-Load Leaks",
    "chip2": "Ownership Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT INVISIBLE HOUSEHOLD MENTAL LOAD (1 = BALANCED, 5 = ONE-SIDED)",
    "step1Title": "Where is silent resentment building around shared home logistics?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One recurring task I want to hand over end-to-end (conceive + plan + do — 100% local):",
    "ctaBtn": "Build Our Blame-Free Fairness Reset",
    "resultBadge": "STEP 2 • YOUR END-TO-END OWNERSHIP RESET PROTOCOL",
    "noteTitle": "Task Ready for Full End-to-End Handoff",
    "meterLabel": "Household Partnership Balance",
    "scriptTitle": "Blame-Free \"Us vs. The System\" Conversation Opener",
    "stepsTitle": "3 Fair-Play Rules That End Chore Arguments Permanently",
    "stickyTitle": "Want to understand how you and your partner react during conflict?",
    "stickySub": "Take the free Attachment Response Reflection",
    "stickyBtn": "Attachment Check →",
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
    "title": "커플·가족 보이지 않는 가사·정신적 노동 공정 분담 리셋 맵 | DopaBrain",
    "metaDesc": "떨어진 생필품, 일정, 청구서를 늘 한 사람만 기억하고 챙겨서 서운함이 쌓이나요? 5가지 보이지 않는 정신적 노동을 점검하고 비난 없이 소유권을 나누는 20분 대화 카드를 만드세요.",
    "kicker": "파트너십 균형 · 보이지 않는 집안일·정신적 노동 공정 리셋",
    "heroTitle": "커플·가족 보이지 않는 가사·정신적 노동 공정 분담 리셋 맵",
    "heroLead": "떨어진 생필품, 일정, 청구서를 늘 한 사람만 기억하고 챙겨서 서운함이 쌓이나요? 5가지 보이지 않는 정신적 노동을 점검하고 비난 없이 소유권을 나누는 20분 대화 카드를 만드세요.",
    "chip1": "5대 정신노동 누수",
    "chip2": "완전 소유권 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 보이지 않는 집안일·기획 노동 불균형 점검 (1 = 균형, 5 = 한쪽 편중)",
    "step1Title": "함께 사는 공간의 살림·일정 관리에서 가장 억울함이 쌓이는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 기획부터 실행까지 통째로 넘기고 싶은 반복 업무 1가지 (100% 로컬):",
    "ctaBtn": "비난 없는 가사 공정 분담 리셋 플랜 보기",
    "resultBadge": "2단계 • 끝까지 책임지는 완전 소유권 분담 프로토콜",
    "noteTitle": "완전 이관할 1순위 업무",
    "meterLabel": "가사·정신노동 균형도",
    "scriptTitle": "비난 없이 꺼내는 \"우리 vs 시스템\" 대화 첫마디",
    "stepsTitle": "가사 다툼과 서운함을 끝내는 3가지 공정 원칙",
    "stickyTitle": "갈등이나 서운함이 생길 때 나의 관계 반응 패턴을 알아볼까요?",
    "stickySub": "무료 10문항 애착 반응 리플렉션",
    "stickyBtn": "애착 리플렉션 →",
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
    "title": "伴侣家务与隐形心理负荷公平重构图 | DopaBrain",
    "heroTitle": "伴侣隐形家务与家庭公平重构图",
    "heroLead": "总是只有一个人默默记住日用品见底、缴费和预约，心里越来越委屈？在本地审计5大隐形心理负荷，准备一次不翻旧账、20分钟完成“端到端认领”的温和沟通。",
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
    "metaDesc": "总因为谁先看到牛奶没了、谁记住预约和账单而在心里生闷气？在本地审计5大隐形家务负荷漏斗，备好零指责20分钟完整认领谈话话术。",
    "kicker": "伴侣公平 • 隐形家务与全流程认领重构",
    "chip1": "5大隐形负荷",
    "chip2": "端到端认领",
    "step1Badge": "第 1 步 • 审计家务中的隐形心理负荷（1 = 均衡，5 = 单方扛完）",
    "step1Title": "在家务与家庭后勤协作里，哪里最容易攒起默默的委屈？",
    "step1Sub": "所有评价和想移交的事务名称仅存在你本地浏览器，绝不外泄。",
    "inputLabel": "选填：我最想彻底移交给对方「发现+规划+执行」的一项日常家务（100%本地）：",
    "ctaBtn": "生成我们的零指责公平重构计划",
    "resultBadge": "第 2 步 • 你的端到端完整负责重构方案",
    "noteTitle": "待完整移交的家务模块",
    "meterLabel": "家庭协作平衡度",
    "scriptTitle": "零指责「我们 vs 家务系统」开场白",
    "stepsTitle": "彻底终结家务拌嘴的3条公平协作法则",
    "stickyTitle": "想了解你和伴侣在冲突压力下的本能反应差异吗？",
    "stickySub": "体验免费的依恋与沟通反射自测",
    "stickyBtn": "依恋测试 →"
  },
  "ja": {
    "title": "カップルの「見えない家事」＆公平分担リセットマップ | DopaBrain",
    "heroTitle": "パートナー間「見えない家事」公平リセットマップ",
    "heroLead": "洗剤切れに気づくのも予約も全部自分ばかり…と静かに不満が溜まっていませんか？5つの負担偏りをローカル点検し、責めずに20分で「丸ごと担当制」へ移す会話術を用意。",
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
    "metaDesc": "日用品の補充・予定管理・支払いなど「名もなき家事」ばかり背負ってモヤモヤしていませんか？5つの不公平パターンをローカル診断し責めない20分話し合い台本を作成。",
    "kicker": "パートナーシップ • 見えない家事＆完全担当リセット",
    "chip1": "5つの見えない負担",
    "chip2": "丸ごと担当制",
    "step1Badge": "STEP 1 • 見えない家庭内タスク負荷をチェック（1 = 均等、5 = 片寄り大）",
    "step1Title": "日々の家事や段取りの中で、どこに無言の不満が溜まっていますか？",
    "step1Sub": "回答やメモはお使いのブラウザ内にのみ保存され、外部へ送信されません。",
    "inputLabel": "任意：「気づく・段取り・実行」まで丸ごと相手へ渡したい定期タスク1つ（100%ローカル）：",
    "ctaBtn": "責めない公平リセットプランを作る",
    "resultBadge": "STEP 2 • 完結型オーナーシップ分担プロトコル",
    "noteTitle": "丸ごと引き継ぎたい領域",
    "meterLabel": "パートナー家事バランス",
    "scriptTitle": "「あなた vs 私」にしない温かい相談スタート文面",
    "stepsTitle": "家事の言い争いを根本から終わらせる3つのルール",
    "stickyTitle": "すれ違いや衝突のときにパートナーとどう反応しがちか知ってみませんか？",
    "stickySub": "無料の愛着スタイル・反応チェックへ",
    "stickyBtn": "愛着チェック →"
  },
  "es": {
    "title": "Reset de Reparto Justo de Tareas del Hogar y Carga Mental | DopaBrain",
    "metaDesc": "¿Sientes que siempre recuerdas qué falta comprar, limpiar o agendar? Audita 5 fugas de carga invisible y adopta propiedad completa CPE (Concebir, Planear, Ejecutar).",
    "kicker": "CONVIVENCIA JUSTA • PROPIEDAD CPE DE TAREAS",
    "heroTitle": "Reset de Equidad en Tareas y Carga Mental",
    "heroLead": "¿\"Solo dime qué hay que hacer\" te agota más que hacerlo tú mismo? Diagnostica 5 desequilibrios ocultos en tu navegador y divide tarjetas de principio a fin (CPE).",
    "chip1": "Propiedad CPE",
    "chip2": "Cero carga oculta",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE LA CARGA MENTAL EN CASA (1 = EQUILIBRADO, 5 = MUY DESIGUAL)",
    "step1Title": "¿Dónde se acumula el trabajo invisible en tu hogar hoy?",
    "step1Sub": "Todas tus respuestas quedan 100% en tu navegador local.",
    "inputLabel": "Opcional: 1 tarea recurrente para traspasar completa (ej. compra semanal, ropa, citas — 100% local):",
    "ctaBtn": "Generar acuerdo justo de tareas CPE",
    "resultBadge": "PASO 2 • TU ACUERDO DE PROPIEDAD COMPLETA (CPE)",
    "noteTitle": "Tarjeta elegida para traspaso total",
    "meterLabel": "Equidad en convivencia",
    "scriptTitle": "Propuesta serena sin reproches para hablar en pareja",
    "stepsTitle": "3 pasos del método Fair Play (Concebir → Planear → Ejecutar)",
    "stickyTitle": "¿La falta de sueño empeora las discusiones sobre casa?",
    "stickySub": "Organiza turnos reales de descanso continuo en 2 minutos",
    "stickyBtn": "Turnos de sueño →",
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
    "title": "Reset de Divisão Justa de Tarefas da Casa e Carga Mental | DopaBrain",
    "metaDesc": "Cansado de pensar sozinho no que falta no mercado, nas contas ou na faxina? Mapeie 5 pontos de carga invisível e adote posse total CPE (Conceber, Planejar, Executar).",
    "kicker": "VIDA A DOIS • POSSE COMPLETA CPE DE TAREFAS",
    "heroTitle": "Reset de Divisão Justa e Carga Mental em Casa",
    "heroLead": "\"É só me pedir que eu faço\" ainda deixa todo o peso de lembrar nos seus ombros. Audite 5 gargalos localmente e passe tarefas de ponta a ponta (CPE).",
    "chip1": "Posse total CPE",
    "chip2": "Fim da lista invisível",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA A CARGA INVISÍVEL EM CASA (1 = JUSTO, 5 = MUITO DESIGUAL)",
    "step1Title": "Onde a carga mental da casa está pesando mais de um lado só?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: 1 tarefa completa para transferir por inteiro (mercado, contas, lixo — 100% local):",
    "ctaBtn": "Gerar meu acordo justo de divisão CPE",
    "resultBadge": "PASSO 2 • SEU COMBINADO DE POSSE COMPLETA (CPE)",
    "noteTitle": "Cartão escolhido para posse total",
    "meterLabel": "Equilíbrio na convivência",
    "scriptTitle": "Fala prática sem acusações para alinhar com seu par",
    "stepsTitle": "3 regras da posse completa (Conceber → Planejar → Executar)",
    "stickyTitle": "O sono picado com filhos pequenos também pesa nessa divisão?",
    "stickySub": "Monte turnos protegidos de 4h seguidas de sono em 2 minutos",
    "stickyBtn": "Turnos de sono →",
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
    "title": "Mental Load im Paar-Alltag fair neu aufteilen | DopaBrain",
    "heroTitle": "Mental-Load- & Aufgaben-Fairness-Reset für Paare",
    "heroLead": "Immer derselbe Mensch denkt ans Einkaufen, Geschenke und Rechnungen? Analysiere 5 unsichtbare Lasten lokal und führe ein vorwurfsfreies 20-Min-Gespräch.",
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
    "metaDesc": "Stiller Groll, weil nur eine Person leere Milch, Termine und Rechnungen im Blick hat? Prüfe 5 Mental-Load-Lecks lokal und plane ein 20-Min-Reset ohne Vorwürfe.",
    "kicker": "PARTNERSCHAFT • MENTAL LOAD & HAUSHALTS-RESET",
    "chip1": "5 Mental-Load-Lecks",
    "chip2": "Echte Übergabe",
    "step1Badge": "SCHRITT 1 • UNSICHTBARE HAUSHALTSLAST PRÜFEN (1 = FAIR, 5 = EINSEITIG)",
    "step1Title": "Wo wächst rund um den Alltag leise Unzufriedenheit?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine wiederkehrende Aufgabe, die ich komplett übergeben will (100 % lokal):",
    "ctaBtn": "Unser faires Reset-Gespräch planen",
    "resultBadge": "SCHRITT 2 • DEIN PROTOKOLL FÜR VOLLE VERANTWORTUNG",
    "noteTitle": "Bereich für komplette Übergabe",
    "meterLabel": "Partnerschafts-Balance",
    "scriptTitle": "Vorwurfsfreier Gesprächsstart („Wir vs. das System“)",
    "stepsTitle": "3 Fair-Play-Regeln gegen ewige Haushalts-Streits",
    "stickyTitle": "Verstehe, wie ihr beide unter Stress im Konflikt reagiert.",
    "stickySub": "Starte den kostenlosen Bindungs-Check",
    "stickyBtn": "Bindungs-Check →"
  },
  "fr": {
    "title": "Rééquilibrer la Charge Mentale du Couple Sans Reproches | DopaBrain",
    "heroTitle": "Carte de Rééquilibrage Charge Mentale & Tâches",
    "heroLead": "L’impression d’être le seul chef de projet de la maison ? Auditez 5 déséquilibres invisibles en local et lancez un reset de 20 minutes sans procès d’intention.",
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
    "metaDesc": "Rancœur silencieuse à force d’être seul(e) à voir le lait vide, les rendez-vous et les factures ? Auditez 5 fuites de charge mentale en local et préparez un reset de 20 min.",
    "kicker": "ÉQUITÉ DU COUPLE • RESET CHARGE MENTALE & TÂCHES",
    "chip1": "5 charges invisibles",
    "chip2": "Responsabilité totale",
    "step1Badge": "ÉTAPE 1 • AUDITER LA CHARGE INVISIBLE (1 = ÉQUILIBRÉ, 5 = UNILATÉRAL)",
    "step1Title": "Où s’accumule la rancœur autour de la logistique du foyer ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une tâche récurrente à confier de A à Z (prévoir + agir, 100 % local) :",
    "ctaBtn": "Construire notre reset sans reproches",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE DÉLÉGATION COMPLÈTE",
    "noteTitle": "Tâche prête à être confiée de A à Z",
    "meterLabel": "Équilibre du partenariat",
    "scriptTitle": "Ouverture douce « Nous deux contre l’organisation »",
    "stepsTitle": "3 règles Fair-Play qui stoppent durablement les disputes ménagères",
    "stickyTitle": "Envie de comprendre vos réactions mutuelles en cas de tension ?",
    "stickySub": "Faites la réflexion Attachement gratuite",
    "stickyBtn": "Test attachement →"
  },
  "ru": {
    "title": "Карта справедливого распределения быта и ментальной нагрузки | DopaBrain",
    "heroTitle": "Карта справедливого распределения быта и ментальной нагрузки",
    "heroLead": "Снимите скрытое напряжение, спокойно разделив зоны полной ответственности.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "कपल मेंटल-लोड और घरेलू कार्य संतुलन मैप | DopaBrain",
    "heroTitle": "कपल मेंटल-लोड और घरेलू कार्य संतुलन मैप",
    "heroLead": "बिना आरोप लगाए अदृश्य घरेलू जिम्मेदारियों का निष्पक्ष बंटवारा तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Peta Keadilan Beban Mental & Tugas Rumah Pasangan | DopaBrain",
    "heroTitle": "Peta Keadilan Beban Mental & Tugas Rumah Pasangan",
    "heroLead": "Kurangi rasa kesal beban rumah tangga dengan reset pembagian tugas tanpa menyalahkan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Çift Zihinsel Yük ve Ev İşi Adaleti Haritası | DopaBrain",
    "heroTitle": "Çift Zihinsel Yük ve Ev İşi Adaleti Haritası",
    "heroLead": "Görünmeyen ev organizasyonu yükünü suçlamadan tam sorumlulukla dengeleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "project_manager_burden",
    "en": "Default Project Manager — Having to remind, delegate, and double-check instead of sharing ownership",
    "ko": "전담 매니저 부담 — 시켜야 움직여 늘 기억하고 지시까지 내가 도맡음",
    "zh": "被迫当项目经理——什么都得靠你提醒、分配和盯着，而不是各自扛起全责",
    "ja": "家庭の監督負担 — 自発的に任せるのではなく毎回リマインドして指示する疲れ",
    "de": "Projektmanager-Rolle — Immer erinnern und delegieren müssen statt echter Eigenregie",
    "fr": "Rôle de chef de projet — Devoir rappeler, déléguer et vérifier sans cesse",
    "es": "Rol eterno de coordinador — Tener que recordar y pedir cada cosa para que suceda",
    "pt": "Papel fixo de gerente — Precisar lembrar, pedir e cobrar cada passo da casa"
  },
  {
    "id": "invisible_anticipation",
    "en": "Invisible Anticipation — Tracking groceries, gifts, bills, and appointments alone",
    "ko": "보이지 않는 사전 기획 — 장보기·선물·예약·공과금을 혼자 미리 챙김",
    "zh": "隐形预判独占——一个人记住买菜补货、送礼、缴费和各类预约",
    "ja": "見えない先回り — 買い物・ギフト・支払い・各種予約を1人で抱え込む",
    "de": "Unsichtbare Planung — Vorräte, Geschenke, Rechnungen & Termine alleine im Kopf haben",
    "fr": "Anticipation invisible — Penser seul(e) aux courses, cadeaux, factures et rendez-vous",
    "es": "Ejecución parcial — \"Lavar platos\" pero dejar el fregadero y compra pendientes",
    "pt": "Execução pela metade — Fazer só parte da tarefa e deixar o resto para você notar"
  },
  {
    "id": "uneven_leisure_gap",
    "en": "Uneven Rest Gap — One partner getting uninterrupted downtime while the other cleans",
    "ko": "휴식 시간 격차 — 한쪽이 쉬는 동안 다른 쪽만 계속 치우고 정리함",
    "zh": "休息时间不对等——一方能整块放松打游戏/躺平，另一方却一直在收拾",
    "ja": "自由時間の格差 — 一方がゆっくり休む横で、もう一方が片付け続けている",
    "de": "Ungleiche Freizeit — Einer ruht ungestört, während die andere Person aufräumt",
    "fr": "Écart de repos — L’un profite d’un vrai répit pendant que l’autre range encore",
    "es": "Cero estándar común — Discutir qué significa \"cocina lista\" o \"orden\"",
    "pt": "Sem critério combinado — Divergência sobre o que é \"cozinha pronta\" ou \"limpo\""
  },
  {
    "id": "mid_fight_negotiation",
    "en": "Fighting Over Dishes — Only bringing up fairness when already exhausted and snappy",
    "ko": "지친 밤 폭발 — 평소에 참다가 피곤한 밤 설거지 앞에서 터져 버림",
    "zh": "吵架时才谈分工——非要等到筋疲力尽、端着脏盘子发脾气时才提公平",
    "ja": "喧嘩中の交渉 — 限界が来てイライラした皿洗いの最中にしか不満を出せない",
    "de": "Streit am Spülbecken — Fairness erst ansprechen, wenn man völlig genervt ist",
    "fr": "Négocier en pleine crise — N’évoquer l’équité qu’à bout de nerfs devant l’évier",
    "es": "Calendario y anticipación invisible — Llevar cumpleaños, médicos y reposiciones",
    "pt": "Agenda invisível — Lembrar sozinho de vencimentos, consultas, presentes e reposição"
  },
  {
    "id": "micromanage_takeback",
    "en": "Standard Friction — Taking tasks back because the other person does them differently",
    "ko": "방식 충돌 — 내 방식과 달라 답답해서 결국 내가 다시 끌어안아 버림",
    "zh": "嫌对方做不好又拿回来——因为对方做法和自己不同，干脆抢回自己全包",
    "ja": "やり方違いで奪い戻す — 相手の方法に我慢できず自分でやり直してしまう",
    "de": "Standard-Reibung — Aufgaben zurücknehmen, weil der Partner es anders macht",
    "fr": "Reprise par perfectionnisme — Reprendre la tâche parce que l’autre fait différemment",
    "es": "Resentimiento silencioso — Acabar haciéndolo tú rápido para evitar otra charla",
    "pt": "Ressentimento silencioso — Acabar fazendo tudo rápido para evitar pedir de novo"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Invisible Load — Shift From \"Helping\" to Full End-to-End Ownership Cards",
      "D": "Relationship research (Gottman; Rodsky’s Fair Play) shows resentment fades when partners own entire domains end-to-end (Notice -> Plan -> Execute) instead of one person acting as unpaid household manager issuing reminders.",
      "S": "\"I love our team, and lately carrying the mental checklist has left me stretched thin. Can we sit down Sunday for 20 minutes with coffee and split full ownership of a few domains so neither of us feels like a manager?\"",
      "L": [
        "Hold the 20-minute reset on a calm weekend morning—never mid-chore while hungry or tired.",
        "Assign full CPE ownership (Conceive, Plan, Execute) per recurring domain so zero reminders are needed.",
        "Agree on a simple \"good enough\" baseline and resist micromanaging how your partner executes their owned domain."
      ]
    },
    "ko": {
      "T": "정신적 노동 편중 — \"도와주기\"를 끝내고 기획·실행 완전 소유권 카드로 재분배하세요",
      "D": "관계 심리학 연구에 따르면 \"말하면 도와주는 구조\"에서는 매니저 역할을 맡은 쪽의 소진이 멈추지 않습니다. 인식→계획→실행을 통째로 맡는 완전 소유권 전환이 핵심입니다.",
      "S": "\"우리 팀을 아끼는데 요즘 살림 체크리스트를 머릿속에 계속 담고 있으려니 많이 지치네. 일요일에 커피 마시며 20분만 몇 가지 영역의 전담을 새로 나눠 볼까?\"",
      "L": [
        "피곤한 밤 대신 여유로운 주말 오전에 커피와 함께 20분 리셋 미팅을 여세요.",
        "영역별로 인식·계획·실행을 한 사람이 통째로 맡아 잔소리·리마인드가 필요 없게 만드세요.",
        "상대가 맡은 영역은 최소 합의 기준만 맞으면 방식에 간섭하지 않고 완전히 믿고 맡기세요."
      ]
    },
    "zh": {
      "T": "高隐形负荷倾斜 — 从“帮我一下”改成按模块「发现→规划→执行」全权认领",
      "D": "婚姻心理学（戈特曼；Fair Play）表明：只有当伴侣按块从头到尾认领整件事（留意余量→采购→收尾），不再由一个人当家庭包工头天天催，怨气才会真正消失。",
      "S": "“我很珍惜我们这个团队，只是最近心里记着一长串家庭清单实在有点透支。这周日早上喝杯咖啡，我们花20分钟重新切分几块各自全权负责的事，好不好？这样谁也不用当监工。”",
      "L": [
        "挑一个周末早上吃饱喝足、情绪平稳时花20分钟谈，绝不在累或饿着收拾厨房时开口。",
        "每项常规家务按完整闭环分配：谁认领谁负责从留意、计划到做完，实现零提醒。",
        "提前约定一个“够用就好”的标准线，把交出去的模块真正放手让对方按自己节奏完成。"
      ]
    },
    "ja": {
      "T": "見えない負荷が重い — 「手伝う」から「企画→段取り→実行」丸ごと担当制へ",
      "D": "ゴットマン博士やフェアプレイ研究が示す通り、片方が指示出し役を続ける限り不満は消えません。領域ごとに最初から最後まで1人が完結担当することで負担は激減します。",
      "S": "「二人の生活は好きだけど、最近頭の中のチェックリストを抱えすぎて少し限界を感じてるんだ。今度の日曜の朝、コーヒー飲みながら20分だけ“丸ごと担当”を分け直さない？」",
      "L": [
        "話し合いは機嫌よく余裕がある週末の朝に20分だけ設定（家事の最中や空腹時は厳禁）。",
        "タスクごとにCPE（気づく・計画・実行）をセットで1人に割り振りリマインドをゼロにする。",
        "「これで十分」という合格ラインを共有し、渡した領域のやり方には細かく口を出さない。"
      ]
    },
    "de": {
      "T": "Hohe unsichtbare Last — Vom „Mithelfen“ zur vollen End-to-End-Verantwortung",
      "D": "Paarforschung (Gottman; Rodsky) zeigt: Groll schwindet erst, wenn jeder ganze Bereiche komplett übernimmt (Bemerken → Planen → Erledigen), ohne dass einer als unbezahlter Manager erinnert.",
      "S": "„Ich schätze unser Team sehr, aber die ganze mentale Checkliste macht mich gerade dünnhäutig. Können wir Sonntag 20 Minuten beim Kaffee ein paar Bereiche komplett aufteilen?“",
      "L": [
        "Das 20-Min-Gespräch ruhig am Wochenende führen – nie müde oder hungrig mitten beim Abwasch.",
        "Pro Bereich volle CPE-Verantwortung (Conceive, Plan, Execute) zuweisen für null Erinnerungen.",
        "Auf einen einfachen „Gut-genug“-Standard einigen und die Methode des anderen loslassen."
      ]
    },
    "fr": {
      "T": "Lourde charge invisible — Passez du « coup de main » à la responsabilité totale de A à Z",
      "D": "Les travaux de Gottman et Rodsky montrent que la rancœur cesse quand chacun possède des domaines complets (Prévoir + Planifier + Faire) sans manager qui relance.",
      "S": "« J’aime notre équipe, mais porter toute la check-list mentale m’épuise ces temps-ci. Dimanche matin autour d’un café, on prend 20 min pour répartir quelques domaines complets ? »",
      "L": [
        "Faites ce point de 20 min un matin calme du week-end — jamais fatigué devant la vaisselle.",
        "Attribuez tout le cycle (Anticiper, Planifier, Exécuter) par domaine pour supprimer les rappels.",
        "Fixez un seuil simple « assez bien » et résistez à l’envie de micro-gérer sa façon de faire."
      ]
    },
    "es": {
      "T": "Desequilibrio alto — Pasa tareas con propiedad completa CPE, nunca encargos sueltos",
      "D": "El enfoque Fair Play de Eve Rodsky muestra que ayudar por encargo solo multiplica la carga mental de quien coordina. Quien asume una tarjeta toma C (ver necesidad), P (comprar/organizar) y E (ejecutar) hasta el estándar mínimo acordado.",
      "S": "\"Quiero que ambos descansemos igual sin que yo tenga que pedir nada: propongo elegir 3 tareas completas cada uno (pensarlas, reponer y terminarlas) y probar 2 semanas.\"",
      "L": [
        "Define en 2 minutos el Estándar Mínimo de Cuidado (ej.: \"basura vaciada = bolsa nueva puesta y reciclaje abajo\").",
        "Quien asume una tarjeta lleva las 3 fases (Concebir, Planear, Ejecutar) sin que el otro vuelva a recordárselo.",
        "Tengan una charla semanal neutra de 15 minutos con café, nunca en el instante del enojo con platos sucios."
      ]
    },
    "pt": {
      "T": "Desequilíbrio alto — Transfira tarefas com posse CPE inteira, não favores pontuais",
      "D": "O modelo Fair Play (Eve Rodsky) mostra que \"ajudar quando pede\" dobra a carga mental de quem coordena. Ter posse significa assumir C (perceber falta), P (planejar/comprar) e E (executar até o padrão combinado).",
      "S": "\"Quero que os dois descansem sem eu ficar cobrando: topa escolhermos 3 cartões completos cada um — desde lembrar até finalizar — e testar por 2 semanas?\"",
      "L": [
        "Combinem o Padrão Mínimo (ex.: \"lixo resolvido = saco novo no cesto e reciclável no térreo\").",
        "Quem pegou o cartão assume Conceber + Planejar + Executar sem o outro precisar lembrar uma única vez.",
        "Revisem em 15 min no domingo com café, nunca na hora da irritação na frente da pia."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mostly Fair — Rebalance 2 Invisible Admin Tasks & Equal Rest Hours",
      "D": "Physical chores are fairly shared; auditing calendar planning and equal guilt-free leisure time makes partnership feel even lighter.",
      "S": "\"Equal guilt-free rest matters just as much as equal chores.\"",
      "L": [
        "Trade 1 recurring invisible admin domain (bills, groceries, or bookings) cleanly.",
        "Compare weekly uninterrupted personal rest hours to keep energy fair.",
        "Express one specific thank-you each week for owned tasks."
      ]
    },
    "ko": {
      "T": "대체로 양호 — 보이지 않는 행정 업무 2개와 평등한 개인 휴식 시간만 맞춰 보세요",
      "D": "눈에 보이는 집안일은 잘 나누고 있습니다. 일정 관리와 각자의 온전한 휴식 시간 균형만 맞춰 보세요.",
      "S": "\"공평한 집안일만큼 공평한 개인 휴식 시간도 중요하다.\"",
      "L": [
        "보이지 않는 관리 업무(장보기·공과금·예약) 1가지를 깔끔히 맞교환해 보세요.",
        "서로의 방해받지 않는 주간 개인 휴식 시간이 비슷한지 점검하세요.",
        "매주 상대가 전담해 주는 일에 구체적인 감사 1마디를 건네 보세요."
      ]
    },
    "zh": {
      "T": "大体公平 — 再微调2件隐形琐事并核对双方纯休息时间",
      "D": "动手类家务已经较为均衡，接下来重点对齐日历统筹与平等的无负罪感休闲时间。",
      "S": "“平等、不带愧疚的自由休息时间，和平分家务一样重要。”",
      "L": [
        "再干脆利落地互换或交接1件隐形行政家务（水电缴费、买菜或预约）。",
        "对比一下两人每周能完整放松的独处小时数是否相当。",
        "每周具体夸奖感谢一次对方默默担下的事务。"
      ]
    },
    "ja": {
      "T": "おおむね公平 — 見えない管理タスク2つと「自由休息時間」を微調整",
      "D": "身体を使う家事はかなり分担できています。予定管理と罪悪感ゼロの自由時間を揃えましょう。",
      "S": "「平等に罪悪感なく休める時間も、平等な家事と同じくらい大事。」",
      "L": [
        "名もなき管理領域（支払い・買い出し・予約など）を1つきれいに引き継ぐ。",
        "週ごとの「完全に邪魔されない個人時間」が同じくらいか見比べる。",
        "相手が担当してくれている領域に週1回具体的な「ありがとう」を伝える。"
      ]
    },
    "de": {
      "T": "Weitgehend fair — 2 Admin-Posten & gleiche freie Erholungszeit nachjustieren",
      "D": "Physische Aufgaben passen gut; der Abgleich von Planung und gleicher Freizeit bringt Leichtigkeit.",
      "S": "„Gleiche schuldfreie Freizeit zählt genauso viel wie geteilte Pflichten.“",
      "L": [
        "Eine wiederkehrende Admin-Aufgabe (Rechnungen, Vorräte, Termine) sauber übergeben.",
        "Wöchentliche ungestörte Erholungsstunden vergleichen.",
        "Jede Woche für einen übernommenen Bereich konkret danken."
      ]
    },
    "fr": {
      "T": "Plutôt équilibré — Réajustez 2 tâches invisibles et les heures de répit",
      "D": "Les corvées visibles sont partagées ; aligner l’administratif et le repos libre allège encore le foyer.",
      "S": "« Un temps libre égal et sans culpabilité compte autant que les tâches. »",
      "L": [
        "Échangez proprement 1 domaine administratif (factures, courses ou rendez-vous).",
        "Comparez vos heures hebdomadaires de vrai repos sans interruption.",
        "Remerciez chaque semaine pour un domaine pris en charge."
      ]
    },
    "es": {
      "T": "Carga desigual en lo invisible — Visibiliza listas y fija dueños claros",
      "D": "Ambos colaboran en lo físico, pero el trabajo previo de prever qué falta sigue cayendo de un solo lado.",
      "S": "\"A partir de hoy tú llevas toda la gestión de [tarea] de inicio a fin, yo ni la miro, y yo asumo entera [otra].\"",
      "L": [
        "Lista 10 tareas semanales en tarjetas físicas o pizarra para ver tiempo real invertido.",
        "Evita rehacer detrás si la forma es distinta pero cumple el estándar acordado.",
        "Protege el mismo tiempo libre semanal de ocio para ambos."
      ]
    },
    "pt": {
      "T": "Carga invisível desigual — Tire listas da sua cabeça para donos nítidos",
      "D": "Vocês já dividem o esforço físico, mas lembrar vencimentos e faltas ainda pesa em um lado.",
      "S": "\"De hoje em diante você fica 100% dono desse fluxo de ponta a ponta, e eu assumo por inteiro este outro.\"",
      "L": [
        "Coloquem 10 rotinas em um quadro ou lista compartilhada para enxergar o peso real.",
        "Não refaça atrás do outro se atingiu o padrão mínimo, mesmo feito diferente.",
        "Garantam quantidade equivalente de tempo livre real para os dois."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High-Trust Partnership — Balanced Ownership & Appreciation",
      "D": "You have built a genuinely collaborative home rhythm. Revisit divisions briefly whenever work seasons or life stages shift.",
      "S": "\"We are on the same team against the logistics, never against each other.\"",
      "L": [
        "Keep quarterly 10-minute seasonal check-ins.",
        "Protect shared fun time alongside logistics.",
        "Keep gratitude visible and specific."
      ]
    },
    "ko": {
      "T": "건강한 팀워크 — 상호 존중과 균형 잡힌 역할 분담이 이루어지고 있습니다",
      "D": "서로의 시간과 에너지를 존중하는 아주 건강한 파트너십입니다. 계절이나 업무 강도가 바뀔 때만 가볍게 재조정하세요.",
      "S": "\"우리는 서로가 아니라 집안일 시스템을 함께 푸는 같은 팀이다.\"",
      "L": [
        "분기마다 10분만 바뀐 일정에 맞춰 역할을 가볍게 조율하세요.",
        "효율적인 살림만큼 함께 웃는 데이트 시간도 꼭 챙기세요.",
        "당연해지기 쉬운 일상 기여에 따뜻한 감사를 계속 표현하세요."
      ]
    },
    "zh": {
      "T": "高信任默契搭档 — 权责清晰又懂得彼此体谅",
      "D": "你们已经跑通了真正协作的家庭节拍，只要在工作忙碌季换挡时略微复盘即可。",
      "S": "“我们永远站在一边对抗家务琐事，从不站到彼此对立面。”",
      "L": [
        "每季度用10分钟随手核对一次节奏微调。",
        "在后勤效率之外继续守护两人的开心约会时光。",
        "让具体的感谢话一直留在日常嘴边。"
      ]
    },
    "ja": {
      "T": "信頼し合うパートナー — 明確な分担と温かい感謝の循環",
      "D": "協働の家庭リズムがしっかり築けています。仕事や季節の節目に見直すだけで十分です。",
      "S": "「二人はタスクに立ち向かう同じチーム。相手が敵になることはない。」",
      "L": [
        "季節ごとに10分だけのゆるい棚卸しを続ける。",
        "家事の効率化と同じくらい二人の楽しい時間も守る。",
        "感謝を言葉にして具体的に伝え合う習慣を大切にする。"
      ]
    },
    "de": {
      "T": "Starkes Team — Ausgewogene Verantwortung & Wertschätzung",
      "D": "Ihr habt einen tragfähigen Rhythmus. Bei Jobwechseln einfach kurz nachjustieren.",
      "S": "„Wir kämpfen gemeinsam gegen den Alltagskram – nie gegeneinander.“",
      "L": [
        "Vierteljährlich 10 Minuten locker abgleichen.",
        "Neben der Orga gemeinsame schöne Zeit schützen.",
        "Dankbarkeit konkret sichtbar halten."
      ]
    },
    "fr": {
      "T": "Partenariat de confiance — Responsabilité partagée et gratitude",
      "D": "Vous avez trouvé un bel équilibre. Réajustez juste brièvement quand vos rythmes pro changent.",
      "S": "« Nous sommes dans la même équipe face à la logistique, jamais l’un contre l’autre. »",
      "L": [
        "Gardez un rapide bilan saisonnier de 10 min par trimestre.",
        "Protégez vos moments de joie partagée au-delà de l’intendance.",
        "Exprimez régulièrement votre reconnaissance précise."
      ]
    },
    "es": {
      "T": "Buen equipo doméstico — Mantén chequeos ligeros cuando cambie la agenda",
      "D": "Comparten de forma sana tanto la ejecución como la planificación del hogar.",
      "S": "\"Nuestro reparto de tarjetas va fluido; ¿revisamos si esta semana con más trabajo conviene intercambiar una?\"",
      "L": [
        "Reajusta tarjetas automáticamente si alguno entra en pico laboral o viaje.",
        "Reconoce verbalmente tareas invisibles bien cuidadas.",
        "Cuida una hora semanal compartida libre de logística doméstica."
      ]
    },
    "pt": {
      "T": "Boa parceria em casa — Apenas rebalanceiem quando a agenda apertar",
      "D": "Vocês dividem bem tanto a execução quanto a antecipação da casa.",
      "S": "\"Nossa divisão está leve; como sua semana vai apertar, quer trocar um cartão comigo até sexta?\"",
      "L": [
        "Reequilibrem cartões sempre que mudar trabalho, viagem ou saúde.",
        "Reconheçam também as tarefas silenciosas bem feitas.",
        "Protejam um momento a dois por semana sem falar de logística doméstica."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_partner_chore_reset_v1";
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
      window.gtag('event', "partner_chore_reset_complete", {
        tool_slug: "partner-chore-fairness-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/partner-chore-fairness-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "partner-chore-fairness-reset",
        filename: "dopabrain-partner-chore-fairness-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#10b981",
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
