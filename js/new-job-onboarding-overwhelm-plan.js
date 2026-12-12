/* First 90-Day New-Job Overwhelm & Onboarding Calm Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "First 90-Day New-Job Overwhelm & Onboarding Calm Plan | DopaBrain",
    "metaDesc": "Drowning in 80 acronyms, new tools, and \"Did they hire the wrong person?\" panic during Month 1? Audit 5 onboarding overwhelm traps locally and map a calm 30-60-90 clarity buffer.",
    "kicker": "CAREER TRANSITION • FIRST 90-DAY NEW-JOB OVERWHELM BUFFER",
    "heroTitle": "First 90-Day New-Job Overwhelm & Onboarding Calm Plan",
    "heroLead": "Drowning in 80 acronyms, new tools, and \"Did they hire the wrong person?\" panic during Month 1? Audit 5 onboarding overwhelm traps locally and map a calm 30-60-90 clarity buffer.",
    "chip1": "5 Onboarding Traps",
    "chip2": "30-60-90 Calm Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR NEW-JOB STRESS SIGNALS (1 = STEADY, 5 = SWAMPED)",
    "step1Title": "What makes the first weeks in a new role feel exhausting?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One smart, curious question I will ask a teammate tomorrow (100% local):",
    "ctaBtn": "Build My Calm 30-60-90 Onboarding Buffer",
    "resultBadge": "STEP 2 • YOUR ZERO-PANIC NEW-ROLE ONBOARDING PROTOCOL",
    "noteTitle": "My Tomorrow Smart Question",
    "meterLabel": "Onboarding Steadiness",
    "scriptTitle": "Confident \"New-Hire Context\" Question Line (Zero Awkwardness)",
    "stepsTitle": "3 Moves That Turn Month-1 Firehose Fog Into Quiet Confidence",
    "stickyTitle": "Measure how much cognitive load your transition is adding right now.",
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
    "title": "이직·첫 출근 90일 정보 과부하 & 적응 스트레스 완충 플래너 | DopaBrain",
    "metaDesc": "새 직장의 낯선 용어와 시스템 속에서 \"내가 잘할 수 있을까?\" 위축되고 계신가요? 5가지 적응기 과부하 함정을 점검하고 첫 30·60·90일 차분한 질문·정리 루틴을 세팅하세요.",
    "kicker": "커리어 적응 · 이직·신입 첫 90일 정보 과부하 & 가면증후군 완충 플래너",
    "heroTitle": "이직·첫 출근 90일 정보 과부하 & 적응 스트레스 완충 플래너",
    "heroLead": "새 직장의 낯선 용어와 시스템 속에서 \"내가 잘할 수 있을까?\" 위축되고 계신가요? 5가지 적응기 과부하 함정을 점검하고 첫 30·60·90일 차분한 질문·정리 루틴을 세팅하세요.",
    "chip1": "5가지 적응 함정",
    "chip2": "30-60-90 안심 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 이직·온보딩 초기 스트레스 신호 점검 (1 = 여유, 5 = 압도됨)",
    "step1Title": "새 직장 적응 초기에 가장 큰 피로와 긴장을 주는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 동료에게 가볍게 물어볼 핵심 질문 1가지 (100% 로컬):",
    "ctaBtn": "내 차분한 첫 90일 적응 버퍼 보기",
    "resultBadge": "2단계 • 조급함을 내려놓는 첫 90일 적응 프로토콜",
    "noteTitle": "내일 물어볼 핵심 질문 1줄",
    "meterLabel": "온보딩 안정 지수",
    "scriptTitle": "눈치 보지 않고 맥락을 파악하는 센스 있는 질문 1줄",
    "stepsTitle": "첫 달 정보 홍수를 단단한 자신감으로 바꾸는 3단계",
    "stickyTitle": "새로운 환경 적응이 현재 스트레스에 얼마나 영향을 주는지 확인해 보세요.",
    "stickySub": "무료 2분 스트레스 체크 바로가기",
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
    "title": "入职前90天新人信息过载与适应期缓冲计划 | DopaBrain",
    "heroTitle": "入职前90天新人信息过载与适应期缓冲计划",
    "heroLead": "每天下午5点脑子像被榨干、满屏内部黑话完全看不懂？在本地排查5大新人高压误区，用专属词汇表与“15分钟提问法则”从容渡过前90天。",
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
    "metaDesc": "新工作第一个月被80个缩写词和新系统砸晕、深夜怀疑“公司是不是招错人了”？本地拆解5大新人过载陷阱，搭起从容的30-60-90天稳心坡道。",
    "kicker": "新岗适应 • 新入职前90天过载缓冲与信心重建",
    "chip1": "5大新人陷阱",
    "chip2": "30-60-90 稳步坡",
    "step1Badge": "第 1 步 • 评估近期新人适应期超载程度（1 = 稳健，5 = 喘不过气）",
    "step1Title": "是什么让新岗位前几周显得格外疲惫又慌张？",
    "step1Sub": "回答和私人提问小本100%存在当前浏览器本地，安全无痕。",
    "inputLabel": "选填：我明天准备虚心问新同事的一个聪明又具体的小问题（100%本地）：",
    "ctaBtn": "生成我的冷静前90天适应缓冲方案",
    "resultBadge": "第 2 步 • 你的零慌张新人适应期30-60-90协议",
    "noteTitle": "明日准备抛出的一条优质问题",
    "meterLabel": "新人入职稳健度",
    "scriptTitle": "不显外行又高效对齐背景的“新人高频好问”句式",
    "stepsTitle": "把第一个月“被信息消防水龙冲晕”转为稳步自信的3步法",
    "stickyTitle": "测一测适应新环境究竟为你当前增加了多少压力负荷。",
    "stickySub": "做一次免费2分钟压力快速检测",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "入社・転職後90日間の情報過多＆オンボーディング緩衛プラン | DopaBrain",
    "heroTitle": "転職・入社90日間の情報過多＆落ち着きプラン",
    "heroLead": "夕方5時には脳がぐったりして自信を失っていませんか？5つの新人過負荷ワナをローカル点検し、専門用語メモと15分ルールで着実に立ち上がる手順を整えます。",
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
    "metaDesc": "入社1ヶ月目に80個の社内略語と新ツールに溺れて「採用ミスと思われていないか」と不安ですか？5つの適応トラップを点検し穏やかな30-60-90日計画を作ります。",
    "kicker": "転職・新環境適応 • 最初の90日オーバーウェルム緩衝",
    "chip1": "5つの適応罠",
    "chip2": "30-60-90日計画",
    "step1Badge": "STEP 1 • 入社初期の負荷サインを評価（1 = 安定、5 = 圧倒され気味）",
    "step1Title": "新しい環境の数週間をとくに疲れやすく緊張させている原因は何ですか？",
    "step1Sub": "回答や質問メモはブラウザ内にのみ保存され、外部に送信されません。",
    "inputLabel": "任意：明日同僚に落ち着いて聞いてみる良い質問1つ（100% ローカル）：",
    "ctaBtn": "穏やかな90日オンボーディング計画を作る",
    "resultBadge": "STEP 2 • 焦りを手放す30-60-90日立ち上がりプロトコル",
    "noteTitle": "明日聞くスマートな質問",
    "meterLabel": "オンボーディング安定度",
    "scriptTitle": "気後れせず背景を確認できる「新人質問」1行テンプレ",
    "stepsTitle": "初月の情報洪水から静かな自信を取り戻す3ステップ",
    "stickyTitle": "新環境への適応がいまどれくらい負荷になっているか測ってみませんか？",
    "stickySub": "無料の2分ストレスチェックへ",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Plan Antiestrés para los Primeros 90 Días en un Trabajo Nuevo | DopaBrain",
    "metaDesc": "¿Abrumado por siglas internas, mil pestañas y miedo a preguntar en tu nuevo empleo? Audita 5 fuentes de saturación y arma tu glosario personal y regla de 15 minutos.",
    "kicker": "NUEVO EMPLEO • INCORPORACIÓN SIN COLAPSO EN 90 DÍAS",
    "heroTitle": "Plan de Calma para un Trabajo Nuevo",
    "heroLead": "¿Sientes sobrecarga cognitiva por jerga interna y expectativas poco claras en tu incorporación? Diagnostica 5 puntos de presión y ordena tus primeros 30-60-90 días.",
    "chip1": "Glosario de siglas",
    "chip2": "Regla de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU SOBRECARGA INICIAL (1 = EN CONTROL, 5 = SATURADO)",
    "step1Title": "¿Qué parte del onboarding te está drenando más energía hoy?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: 1 duda o tarea actual para aclarar en tu próximo 1:1 (100% local):",
    "ctaBtn": "Crear mi hoja de ruta de onboarding",
    "resultBadge": "PASO 2 • TU SISTEMA DE CLARIDAD 30-60-90 DÍAS",
    "noteTitle": "Pregunta preparada para mi próximo 1:1",
    "meterLabel": "Margen de claridad laboral",
    "scriptTitle": "Guion profesional para preguntar sin miedo a parecer lento",
    "stepsTitle": "3 palancas rápidas que frenan el síndrome del impostor inicial",
    "stickyTitle": "¿Notas que la presión del nuevo puesto se queda tras cerrar sesión?",
    "stickySub": "Mide tu nivel actual de estrés en 2 minutos gratis",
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
    "title": "Plano Antiestresse para os Primeiros 90 Dias em Emprego Novo | DopaBrain",
    "metaDesc": "Perdido com siglas internas, acessos e medo de perguntar no trabalho novo? Mapeie 5 fontes de sobrecarga e monte um glossário próprio com a regra dos 15 minutos.",
    "kicker": "CARREIRA • ONBOARDING SEM SOBRECARGA NOS 90 DIAS",
    "heroTitle": "Plano contra Sobrecarga em Emprego Novo",
    "heroLead": "Todo mundo fala por siglas e parece já saber tudo? Audite 5 gargalos do seu onboarding no navegador e organize suas perguntas com segurança.",
    "chip1": "Glossário pessoal",
    "chip2": "Regra de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA CARGA INICIAL (1 = TRANQUILO, 5 = EXAUSTO)",
    "step1Title": "O que mais consome sua energia nessas primeiras semanas de empresa?",
    "step1Sub": "Tudo fica 100% local no seu navegador — nada é compartilhado.",
    "inputLabel": "Opcional: 1 dúvida concreta para alinhar com sua liderança (100% local):",
    "ctaBtn": "Gerar meu guia prático de onboarding",
    "resultBadge": "PASSO 2 • SEU SISTEMA DE CLAREZA 30-60-90 DIAS",
    "noteTitle": "Pauta pronta para meu próximo 1:1",
    "meterLabel": "Margem de clareza no cargo",
    "scriptTitle": "Pergunta inteligente que mostra iniciativa (não fraqueza)",
    "stepsTitle": "3 hábitos rápidos que reduzem a síndrome do impostor",
    "stickyTitle": "As preocupações do cargo novo continuam à noite em casa?",
    "stickySub": "Avalie seu nível atual de estresse gratuitamente em 2 min",
    "stickyBtn": "Teste de estresse →",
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
    "title": "Die ersten 90 Tage im neuen Job: Onboarding ohne Reizüberflutung | DopaBrain",
    "heroTitle": "Die ersten 90 Tage im neuen Job: Ruhiger Onboarding-Plan",
    "heroLead": "Um 17 Uhr völlig platt vor lauter neuen Namen und Systemen? Analysiere 5 typische Einarbeitungs-Fallen lokal für deinen strukturierten 30-60-90-Start.",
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
    "metaDesc": "Im 1. Monat von 80 Abkürzungen, neuen Tools und „Haben die sich geirrt?“-Panik erschlagen? Prüfe 5 Onboarding-Fallen lokal für einen ruhigen 30-60-90-Tage-Start.",
    "kicker": "JOBSTART-RUHE • 90-TAGE-ONBOARDING-PUFFER",
    "chip1": "5 Onboarding-Fallen",
    "chip2": "30-60-90-Rampe",
    "step1Badge": "SCHRITT 1 • NEUSTART-STRESS PRÜFEN (1 = RUHIG, 5 = ÜBERROLLT)",
    "step1Title": "Was macht die ersten Wochen in der neuen Rolle so anstrengend?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine kluge, neugierige Frage für einen Kollegen morgen (100 % lokal):",
    "ctaBtn": "Meinen ruhigen 90-Tage-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN ENTSPANNTES 30-60-90-PROTOKOLL",
    "noteTitle": "Meine kluge Frage für morgen",
    "meterLabel": "Onboarding-Stabilität",
    "scriptTitle": "Souveräne Frage nach Kontext ganz ohne Unsicherheit",
    "stepsTitle": "3 Schritte vom Monat-1-Chaos zur ruhigen Übersicht",
    "stickyTitle": "Prüfe, wie viel kognitive Last der Jobwechsel aktuell addiert.",
    "stickySub": "Kostenlosen 2-Min-Stresscheck starten",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "90 Premiers Jours en Nouveau Poste : Onboarding Serein | DopaBrain",
    "heroTitle": "Plan Anti-Surcharge des 90 Premiers Jours en Poste",
    "heroLead": "Épuisé dès 17h à force d’absorber noms, sigles et process ? Auditez 5 pièges classiques d’onboarding en local pour apprivoiser la courbe des 30-60-90 jours.",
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
    "metaDesc": "Noyé sous 80 acronymes, nouveaux outils et syndrome de l’imposteur dès le 1er mois ? Auditez 5 pièges d’intégration en local et tracez une rampe 30-60-90 posée.",
    "kicker": "PRISE DE POSTE • TAMPON DES 90 PREMIERS JOURS",
    "chip1": "5 pièges d’arrivée",
    "chip2": "Rampe 30-60-90",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA SURCHARGE D’INTÉGRATION (1 = POSÉ, 5 = SUBMERGÉ)",
    "step1Title": "Qu’est-ce qui rend vos premières semaines particulièrement fatigantes ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une question pertinente à poser à un collègue demain (100 % local) :",
    "ctaBtn": "Construire mon plan 90 jours posé",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’INTÉGRATION SANS PANIQUE",
    "noteTitle": "Ma question pertinente pour demain",
    "meterLabel": "Stabilité de prise de poste",
    "scriptTitle": "Question claire pour cadrer le contexte sans gêne",
    "stepsTitle": "3 leviers pour transformer le déluge initial en assurance calme",
    "stickyTitle": "Mesurez l’impact cognitif actuel de cette transition de poste.",
    "stickySub": "Faire le test gratuit Stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "План спокойной адаптации в первые 90 дней на новой работе | DopaBrain",
    "heroTitle": "План спокойной адаптации в первые 90 дней на новой работе",
    "heroLead": "Снимите перегрузку первого месяца глоссарием на 1 страницу и правилом 15 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "नई नौकरी के पहले 90 दिन ओवरव्हेल्म बफर प्लान | DopaBrain",
    "heroTitle": "नई नौकरी के पहले 90 दिन ओवरव्हेल्म बफर प्लान",
    "heroLead": "1-पेज शब्दावली और 15-मिनट प्रश्न नियम से नए काम में शांत आत्मविश्वास बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Rencana Tenang 90 Hari Pertama Kerja Baru | DopaBrain",
    "heroTitle": "Rencana Tenang 90 Hari Pertama Kerja Baru",
    "heroLead": "Atasi kelelahan adaptasi kerja baru dengan glosarium 1 halaman dan aturan tanya 15 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yeni İş İlk 90 Gün Adaptasyon ve Sakinlik Planı | DopaBrain",
    "heroTitle": "Yeni İş İlk 90 Gün Adaptasyon ve Sakinlik Planı",
    "heroLead": "İlk ay bilgi yükünü 1 sayfalık sözlük ve 15 dakikalık soru kuralıyla yönetin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "instant_expert_pressure",
    "en": "Instant-Expert Pressure — Expecting yourself to perform like a 2-year veteran by Week 2",
    "ko": "즉시 에이스 강박 — 입사 2주 만에 2년 차처럼 모든 걸 완벽히 해내려 스스로를 몰아붙임",
    "zh": "“落地即巅峰”隐形压力——入职才第2周就要求自己拿出2年老员工的速度",
    "ja": "即戦力プレッシャー——入社2週目なのに在籍2年のベテラン並みの成果を自分に強いる",
    "de": "Sofort-Experte-Druck: sich in Woche 2 am Maßstab von 2-Jahres-Veteranen messen",
    "fr": "Pression de l’expert immédiat : exiger dès la semaine 2 le niveau d’un ancien de 2 ans",
    "es": "Saturación de siglas y jerga — No entender términos que todos usan como obvios",
    "pt": "Excesso de siglas internas — Ouvir jargões sem saber o significado real ainda"
  },
  {
    "id": "hiding_questions",
    "en": "Afraid to Ask Questions — Staying silent on unfamiliar acronyms out of fear of looking slow",
    "ko": "질문 공포 — 사내 약어나 절차를 모르는데 무능해 보일까 봐 못 물어보고 혼자 헤맴",
    "zh": "害怕开口露怯——听到不懂的公司黑话怕显得笨而闷着头硬查两小时",
    "ja": "質問への怖さ——分からない社内略語を聞くと無能に見える気がして黙って調べ続ける",
    "de": "Frage-Hemmung: bei unbekannten Kürzeln schweigen, um nicht langsam zu wirken",
    "fr": "Peur de poser des questions : rester muet sur les sigles par crainte de paraître lent",
    "es": "Miedo a preguntar — Dudar horas por no querer molestar al equipo",
    "pt": "Receio de perguntar — Travar horas com medo de parecer despreparado"
  },
  {
    "id": "zero_glossary_doc",
    "en": "Mental-Only Memory — Trying to memorize 40 names, tools, and workflows without a personal glossary",
    "ko": "머리로만 암기 — 40명의 이름·도구·약어를 개인 메모장 없이 머릿속으로만 외우려 함",
    "zh": "纯靠脑子死背——没有建立专属“词汇人物手册”，硬记40个人名工具和流程",
    "ja": "脳内丸暗記——自分専用の用語集メモを作らず40人分の名前や仕組みを頭だけで覚えようとする",
    "de": "Alles im Kopf merken: 40 Namen, Tools & Flows ohne eigenes Glossar-Dokument lernen",
    "fr": "Tout retenir de tête : mémoriser 40 noms et outils sans glossaire personnel",
    "es": "Expectativas difusas — No saber qué define un \"buen mes 1\" para tu jefe",
    "pt": "Expectativas vagas — Falta de critério claro do que é sucesso nos primeiros 30 dias"
  },
  {
    "id": "no_30day_bar",
    "en": "Unspoken 30-Day Expectations — Guessing what your manager actually counts as a great first month",
    "ko": "기대치 미확인 — 첫 한 달 동안 상사가 진짜 기대하는 수준이 무엇인지 물어보지 않음",
    "zh": "30天合格线空白——从未直接问清主管“前30天做到哪样才算干得很漂亮”",
    "ja": "30日基準の未確認——上司に「最初の1ヶ月で何ができていれば上出来か」を聞いていない",
    "de": "Unklarer 30-Tage-Maßstab: nicht gefragt, was der Lead im 1. Monat überhaupt als Erfolg sieht",
    "fr": "Critères des 30 jours flous : deviner ce que le manager attend au lieu de le demander",
    "es": "Memoria saturada — Demasiados enlaces, herramientas y contraseñas de golpe",
    "pt": "Memória sobrecarregada — Mil links, fluxos e ferramentas novas de uma vez"
  },
  {
    "id": "evening_study_burnout",
    "en": "Late-Night Catch-Up Crashes — Reading docs until midnight instead of letting sleep consolidate memory",
    "ko": "야간 과잉 공부 — 밤늦게까지 문서를 보느라 수면이 무너지고 다음 날 학습력이 더 떨어짐",
    "zh": "熬夜恶补反伤记忆——每晚翻内部文档翻到半夜，缺觉让第二天学习力暴跌",
    "ja": "夜更かし予習——深夜まで資料を読み込んで睡眠を削り翌日の理解力を下げてしまう",
    "de": "Nacht-Pauken: bis Mitternacht Doku lesen und dem Gehirn den Schlaf zum Konsolidieren klauen",
    "fr": "Rattrapage nocturne : lire la doc jusqu’à minuit en sacrifiant le sommeil qui consolide",
    "es": "Cansancio de fin de día — Acabar la jornada con la cabeza agotada por aprender tanto",
    "pt": "Fadiga mental à noite — Exaustão por processar contexto inédito o dia todo"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Onboarding Overload — Start a 1-Page Acronym Glossary, Batch Questions & Clarify Your 30-Day Bar",
      "D": "Cognitive-load studies confirm that learning a new social & technical environment burns 2x normal mental glucose—so feeling tired at 5 PM during Month 1 is pure biology, not incompetence.",
      "S": "\"I’m building my context map this week—could I batch 3 quick questions for 10 minutes after lunch, and also check what a solid first 30 days looks like to you?\"",
      "L": [
        "Open ONE private \"My Glossary\" note for every new acronym, person’s role, and key link—zero mental memorizing.",
        "Use the 15-Minute Rule: try figuring a blocker out for 15 min, then ask cleanly with what you already checked.",
        "Protect 8 hours of sleep during Month 1—sleep is literally when your hippocampus locks in new job skills."
      ]
    },
    "ko": {
      "T": "적응 과부하 높음 — 1페이지 용어집 만들기·질문 묶어 묻기·30일 기대치 확인 3가지만 세팅하세요",
      "D": "인지 부하 연구에 따르면 낯선 환경·사람·시스템을 동시에 익히는 첫 달은 평소의 2배 뇌 에너지를 씁니다. 오후 5시에 녹초가 되는 건 실력 부족이 아니라 지극히 정상적인 학습 피로입니다.",
      "S": "\"이번 주 업무 맥락을 정리 중인데요, 점심 후 10분 정도 궁금한 3가지를 한 번에 여쭤봐도 될까요? 첫 30일 동안 가장 집중해야 할 포인트도 함께 듣고 싶습니다!\"",
      "L": [
        "사내 약어·담당자·핵심 링크를 모아 두는 나만의 \"1페이지 용어집\" 문서를 오늘 바로 만드세요.",
        "\"15분 규칙\"을 쓰세요: 15분 혼자 찾아본 뒤 시도한 내용과 함께 깔끔하게 질문하면 프로다워 보입니다.",
        "첫 달에는 밤샘 복습보다 7~8시간 숙면이 훨씬 빠르게 업무를 몸에 익혀 줍니다."
      ]
    },
    "zh": {
      "T": "高适应期超载——立刻建1页缩写词典 + 打包提问 + 问清30天标准",
      "D": "认知负荷研究表明：适应全新社交与技术环境消耗的脑力葡萄糖是平时的2倍。第一个月下午5点就精疲力竭纯粹是大脑生理消耗，绝非能力不够！",
      "S": "“这周我在认真搭自己的业务背景地图——午饭后方便借您10分钟集中问3个快问，并对齐一下您心中稳扎稳打的‘前30天标准’是什么样吗？”",
      "L": [
        "建立1份仅自己可见的《个人黑话词典》，把每个缩写、同事职能和常用链接记进去，零脑内死记",
        "严格执行“15分钟卡壳法则”：自己摸索查资料15分钟若仍不通，立刻带着已排查线索体面开口问",
        "入职第1个月拼命保住每晚8小时睡眠——海马体恰恰是在深度睡眠中把新技能写进长期记忆的"
      ]
    },
    "ja": {
      "T": "適応オーバーロード——「1枚用語集」＋まとめて質問＋30日基準の確認へ",
      "D": "認知負荷研究では、新しい人間関係とツールの同時習得は通常の約2倍の脳エネルギーを消費します。初月の夕方に疲れるのは能力不足ではなく純粋な生物学です。",
      "S": "「今週は全体像を整理中です。昼食後に10分だけ3点まとめて質問させていただき、最初の30日間で目指すべき基準も確認させていただけますか？」",
      "L": [
        "社内略語・人の役割・重要URLをすべて1つの「個人用グロッサリー」へ逃がし暗記をやめる",
        "「15分ルール」を使う：15分自分で調べて分からなければ調べた内容と共にすぐ質問する",
        "1ヶ月目こそ1日8時間睡眠を守る（新しい仕事の記憶は睡眠中に海馬から定着する）"
      ]
    },
    "de": {
      "T": "Hohe Einarbeitungs-Last — 1-Seiten-Glossar anlegen, Fragen bündeln & 30-Tage-Ziel klären",
      "D": "Cognitive-Load-Studien zeigen: Ein neues Umfeld verbraucht doppelt so viel mentale Energie. Um 17 Uhr erschöpft zu sein ist im Monat 1 pure Biologie, keine Inkompetenz.",
      "S": "„Ich baue gerade meine Kontextkarte auf — darf ich dir nach dem Mittag 10 Min. lang 3 gesammelte Fragen stellen und kurz abgleichen, wie ein guter erster Monat für dich aussieht?“",
      "L": [
        "EINE private Glossar-Notiz für jedes Kürzel, jede Rolle und jeden Link pflegen — null Auswendiglernen",
        "Die 15-Minuten-Regel nutzen: 15 Min. selbst suchen, dann mit Zwischenstand sauber fragen",
        "Im Monat 1 strikt ~8 Std. Schlaf schützen — im Schlaf speichert der Hippocampus neue Job-Skills"
      ]
    },
    "fr": {
      "T": "Forte surcharge d’intégration — Créez 1 glossaire, groupez vos questions & clarifiez J+30",
      "D": "Les études montrent qu’un nouvel environnement consomme 2x plus d’énergie mentale. Être vidé à 17h au mois 1 est purement biologique, pas un manque de niveau.",
      "S": "« Je suis en train de cartographier le contexte cette semaine — puis-je grouper 3 questions rapides sur 10 min après le déjeuner et vérifier ce qui fait un bon premier mois selon toi ? »",
      "L": [
        "Tenir UN seul mémo « Mon Glossaire » pour chaque sigle, rôle et lien clé sans rien retenir de tête",
        "Appliquer la règle des 15 min : chercher 15 min puis demander proprement avec ce qui a déjà été vérifié",
        "Protéger vos 8h de sommeil le 1er mois : c’est la nuit que l’hippocampe ancre vos nouveaux acquis"
      ]
    },
    "es": {
      "T": "Saturación alta — Activa tu Glosario Vivo y la regla estricta de los 15 minutos",
      "D": "Nadie espera dominio en las primeras semanas; la sobrecarga viene de retener mil contextos nuevos en memoria de trabajo. Externalizar siglas y agrupar preguntas corta el agotamiento a la mitad.",
      "S": "\"Tengo 3 preguntas agrupadas de lo que revisé hoy: investigué A y B, ¿me orientas 2 minutos en C para avanzar seguro?\"",
      "L": [
        "Abre una nota local llamada \"Glosario + Enlaces\": anota cada sigla que escuches sin juzgarte.",
        "Aplica la regla de los 15 minutos: intenta resolver solo 15 min; si sigues bloqueado, documenta qué probaste y pregunta.",
        "Pide explícitamente en el próximo 1:1 cuáles son las 2 prioridades que harían exitoso tu primer mes."
      ]
    },
    "pt": {
      "T": "Sobrecarga alta — Ative seu Glossário Vivo e a regra dos 15 minutos",
      "D": "Ninguém domina um ambiente novo nas primeiras semanas; o cansaço vem de segurar tudo na memória de trabalho. Anotar siglas e agrupar dúvidas corta pela metade a sensação de caos.",
      "S": "\"Agrupei 3 dúvidas rápidas depois de olhar a documentação: já testei A e B, consegue me destravar no ponto C em 2 minutos?\"",
      "L": [
        "Crie uma nota única \"Glossário + Links\": registre cada sigla nova que ouvir sem vergonha.",
        "Regra dos 15 minutos: tente sozinho por 15 min; se travar, anote o que já tentou e peça direção.",
        "Pergunte no 1:1 quais 2 entregas simples definem um primeiro mês bem-sucedido para a liderança."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Settling In — Keep Your Glossary Fresh & Celebrate Small First Wins",
      "D": "You are pacing the learning curve well; a quick Day-30 check-in locks confidence.",
      "S": "\"Curiosity is my superpower during the first 90 days.\"",
      "L": [
        "Log 1 tiny win every Friday afternoon.",
        "Schedule two casual 15-min coffee chats with adjacent teammates.",
        "Rest your brain cleanly after 6 PM."
      ]
    },
    "ko": {
      "T": "순조롭게 적응 중 — 용어집 정리와 작은 첫 완료 경험만 차곡차곡 쌓으세요",
      "D": "학습 곡선을 잘 타며 적응하고 있습니다. 30일 차 짧은 정렬 미팅으로 자신감을 굳히세요.",
      "S": "\"첫 90일 동안 가장 큰 무기는 완벽함이 아니라 명쾌한 호기심이다.\"",
      "L": [
        "매주 금요일 오후 작은 적응 성과 1줄을 기록해 두세요.",
        "유관 부서 동료 2명과 15분 가벼운 커피챗을 잡아 보세요.",
        "퇴근 후에는 뇌가 지식을 정리하도록 푹 쉬어 주세요."
      ]
    },
    "zh": {
      "T": "渐入佳境——持续更新词典，每周五记录1件小胜",
      "D": "你的学习曲线节奏很好；第30天找带教/主管做一次简短复盘确认，信心会更踏实。",
      "S": "“保持真诚的好奇心，就是入职前90天最大的超能力。”",
      "L": [
        "每周五下午在私人笔记里记下本周搞懂或完成的1件小胜",
        "主动约两位相邻配合的同事做15分钟轻松咖啡聊聊了解上下游",
        "每晚6点后尽量干净切换休息让大脑有留白"
      ]
    },
    "ja": {
      "T": "順調な立ち上がり——用語集を育てつつ金曜に小さな達成を1つ記録",
      "D": "良いペースで適応しています。30日目の軽い振り返り面談で自信がさらに固まります。",
      "S": "「最初の90日間は『素直な好奇心』が一番の武器になる。」",
      "L": [
        "毎週金曜の夕方に「今週できるようになったこと」を1つメモする",
        "隣接チームの仲間2人と15分の気軽な雑談コーヒーを予定してみる",
        "18時以降は仕事脳をきれいにオフにして休息をとる"
      ]
    },
    "de": {
      "T": "Gutes Ankommen — Glossar aktuell halten & kleine erste Erfolge feiern",
      "D": "Deine Lernkurve passt; ein kurzes Day-30-Check-in festigt das Vertrauen spürbar.",
      "S": "„Neugier ist in den ersten 90 Tagen meine größte Superkraft.“",
      "L": [
        "Jeden Freitagnachmittag 1 kleinen Wochenerfolg notieren",
        "Zwei lockere 15-Min-Kaffees mit angrenzenden Kolleginnen planen",
        "Nach 18 Uhr dem Kopf bewusst Erholung gönnen"
      ]
    },
    "fr": {
      "T": "Belle prise de repères — Entretenez le glossaire & célébrez vos petits progrès",
      "D": "Vous trouvez un bon rythme ; un court point à J+30 ancrera votre confiance.",
      "S": "« La curiosité est mon meilleur atout durant les 90 premiers jours. »",
      "L": [
        "Noter 1 petite victoire chaque vendredi après-midi",
        "Planifier deux cafés de 15 min avec des collègues d’équipes voisines",
        "Couper proprement le mental après 18h pour récupérer"
      ]
    },
    "es": {
      "T": "Curva de aprendizaje normal — Agrupa dudas y protege pausas breves",
      "D": "Vas asimilando el entorno, aunque el cambio constante de contexto aún cansa al final del día.",
      "S": "\"Para alinear foco esta semana: ¿prefieres que priorice X antes de entrar en Y?\"",
      "L": [
        "Junta preguntas pequeñas en 2 bloques al día en lugar de interrumpir cada hora.",
        "Resume en 3 líneas tus acuerdos de cada reunión para ganar claridad escrita.",
        "Camina 5 minutos lejos de pantallas al cerrar la jornada para soltar el rol."
      ]
    },
    "pt": {
      "T": "Curva normal de adaptação — Agrupe dúvidas e alinhe prioridades",
      "D": "Você já entendeu boa parte do fluxo, mas a quantidade de contexto novo ainda pesa no fim da tarde.",
      "S": "\"Para focar no que traz mais resultado esta semana, faz sentido priorizar X antes de Y?\"",
      "L": [
        "Reúna dúvidas menores em 2 janelas do dia para manter ritmo de foco.",
        "Mande um resumo em 3 tópicos após alinhamentos importantes para evitar ruído.",
        "Desconecte com 10 minutos sem tela ao fim do expediente para descansar a mente."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded New-Hire Rhythm — Calm & Sustainable Ramp",
      "D": "Your structured note-taking and clear questions build rapid trust.",
      "S": "\"Steady ramp, clear questions, lasting impact.\"",
      "L": [
        "Keep refining onboarding docs for the next hire.",
        "Review 60-day goals with your lead.",
        "Maintain normal restorative sleep hours."
      ]
    },
    "ko": {
      "T": "탄탄한 온보딩 리듬 — 차분하고 건강하게 안착하고 있습니다",
      "D": "체계적인 기록과 명쾌한 질문 습관으로 빠르게 신뢰를 쌓고 있습니다.",
      "S": "\"조급함 없이 단단하게 익혀 오래 가는 실력을 만든다.\"",
      "L": [
        "익힌 내용을 다음 신입을 위한 문서로 살짝 다듬어 보세요.",
        "60일 목표를 리더와 가볍게 맞춰 보세요.",
        "건강한 수면 리듬을 계속 유지하세요."
      ]
    },
    "zh": {
      "T": "稳扎稳打的新人节拍——有条不紊且能持续输出",
      "D": "你结构化的笔记梳理与坦然提问早已为你赢下极高的团队信任感。",
      "S": "“脚步稳、提问准、久久为功见真章。”",
      "L": [
        "顺手把你摸通的新人卡点补进团队文档造福下一位新伙伴",
        "第60天主动找主管对齐一轮中长期期待",
        "继续维持规律饱满的恢复性睡眠节律"
      ]
    },
    "ja": {
      "T": "落ち着いた立ち上がり——穏やかで持続できるペース",
      "D": "整理されたメモと的確な質問のおかげで、周囲からの信頼が早くも築けています。",
      "S": "「着実な立ち上がり、明快な質問、やがて確かな成果へ。」",
      "L": [
        "次の新人のためにオンボーディング資料へ気づきを1つ追記しておく",
        "60日目の節目でリードと目標のすり合わせを行う",
        "十分な回復睡眠リズムをそのまま維持する"
      ]
    },
    "de": {
      "T": "Souveräner Neustart-Rhythmus — ruhig & nachhaltig",
      "D": "Deine strukturierte Dokumentation und klaren Fragen bauen schnell Vertrauen im Team auf.",
      "S": "„Ruhiger Anlauf, klare Fragen, bleibende Wirkung.“",
      "L": [
        "Onboarding-Doku direkt für die nächste neue Person etwas verbessern",
        "Um Tag 60 die Ziele mit deiner Leitung abgleichen",
        "Erholsame Schlafroutinen stabil beibehalten"
      ]
    },
    "fr": {
      "T": "Prise de poste maîtrisée — rythme calme et durable",
      "D": "Vos notes structurées et vos questions précises installent rapidement la confiance.",
      "S": "« Montée régulière, questions nettes, impact durable. »",
      "L": [
        "Enrichir la doc d’arrivée pour le prochain arrivant",
        "Recaler les objectifs à J+60 avec votre manager",
        "Préserver intactes vos heures de sommeil réparateur"
      ]
    },
    "es": {
      "T": "Incorporación bien encarrilada — Consolida victorias tempranas",
      "D": "Tu nivel de adaptación está sano. Sigue documentando procesos mientras aún los ves con ojos frescos.",
      "S": "\"Documenté los pasos de esta tarea tal como los entendí; ¿puedes confirmar si falta algún matiz?\"",
      "L": [
        "Mejora un documento de bienvenida mientras recuerdes qué no estaba claro.",
        "Agenda cafés informales de 15 min con colegas de áreas vecinas.",
        "Celebra cada fin de viernes 3 aprendizajes que hace 14 días desconocías."
      ]
    },
    "pt": {
      "T": "Onboarding saudável — Feche ganhos rápidos com leveza",
      "D": "Sua adaptação está equilibrada. Aproveite seu olhar de recém-chegado para organizar processos.",
      "S": "\"Mapeei o passo a passo desse fluxo como entendi até aqui; bate com o esperado?\"",
      "L": [
        "Atualize um guia interno enquanto lembra exatamente o que deu trabalho achar.",
        "Faça cafés curtos de 15 min com colegas de times parceiros.",
        "Toda sexta, anote 3 coisas que hoje faz fácil e há duas semanas não sabia."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_new_job_v1";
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
      window.gtag('event', "new_job_onboarding_complete", {
        tool_slug: "new-job-onboarding-overwhelm-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/new-job-onboarding-overwhelm-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "new-job-onboarding-overwhelm-plan",
        filename: "dopabrain-new-job-onboarding-overwhelm-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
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
