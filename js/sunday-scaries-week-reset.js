/* Sunday Scaries & Monday Anxiety 15-Min Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sunday Scaries & Monday Anxiety 15-Min Reset Planner | DopaBrain",
    "metaDesc": "Free 12-language Sunday Scaries & Anticipatory Monday Anxiety Reset. Audit 5 Sunday-dread triggers locally and reclaim your evening with a 15-minute brain-dump & Monday Top-1 launch.",
    "keywords": "sunday scaries reset, monday anxiety coping tool, anticipatory work dread planner, sunday evening routine anxiety, reclaim sunday night, dopabrain",
    "kicker": "RECLAIM SUNDAY EVENING • 15-MIN RESET",
    "heroTitle": "Sunday Scaries & Monday Anxiety 15-Min Reset",
    "heroLead": "Feeling a heavy knot in your stomach every Sunday at 4 PM as Monday looms? Rate 5 anticipatory-dread triggers locally to close open loops in 15 minutes and actually enjoy your evening.",
    "chip1": "5 Sunday Triggers",
    "chip2": "Monday Top-1 Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK SUNDAY DREAD SIGNALS (1 = PEACEFUL, 5 = HEAVY DREAD)",
    "step1Title": "What is quietly stealing your Sunday calm right now?",
    "step1Sub": "Your plan stays 100% local in your browser—zero work details are ever sent anywhere.",
    "inputLabel": "Optional: The ONLY 1 tiny first step I will do Monday at 9 AM (100% local):",
    "inputPlaceholder": "Example: Review top 3 priorities with coffee for 10 mins before opening chat pings",
    "ctaBtn": "Build 15-Min Sunday Reset Plan",
    "resultBadge": "STEP 2 • YOUR CALM SUNDAY EVENING PROTOCOL",
    "noteTitle": "My Clear Monday 9 AM First Step",
    "meterLabel": "Sunday Evening Peace Margin",
    "scriptTitle": "Mindset Boundary to Protect Your Remaining Weekend",
    "stepsTitle": "3 Moves to Close the Dread Loop in 15 Minutes",
    "stickyTitle": "Does weekday workload keep spilling into your weekends?",
    "stickySub": "Run the Workplace Stress Triage & 10-Min Shutdown Planner",
    "stickyBtn": "Work Triage →",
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
    "title": "월요병·일요일 저녁 불안 15분 리셋 플래너 | DopaBrain",
    "metaDesc": "일요일 오후 4시만 되면 가슴이 답답해지고 월요일 걱정이 밀려오나요? 5가지 월요병 원인을 비공개로 점검하고 15분 브레인덤프로 일요일 저녁의 평온을 되찾으세요.",
    "kicker": "일요일 저녁 되찾기 · 15분 리셋",
    "heroTitle": "월요병·일요일 저녁 불안 15분 리셋",
    "heroLead": "아직 휴일이 남아 있는데도 월요일 업무와 회의 생각에 일요일 저녁을 통째로 빼앗기고 있나요? 5가지 예기불안 원인을 로컬에서 점검해 15분 만에 머릿속을 비우세요.",
    "chip1": "5가지 월요병 신호",
    "chip2": "월요일 첫 1단계",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일요일 예기불안 점검 (1 = 평온함, 5 = 매우 답답함)",
    "step1Title": "지금 내 일요일 저녁의 여유를 가장 크게 빼앗는 요소는 무엇인가요?",
    "step1Sub": "모든 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 월요일 아침 9시에 딱 1가지만 먼저 시작할 작은 행동 (100% 로컬):",
    "ctaBtn": "15분 일요일 리셋 플랜 만들기",
    "resultBadge": "2단계 • 일요일 밤을 지키는 15분 프로토콜",
    "noteTitle": "월요일 오전 9시 나의 유일한 첫 행동",
    "meterLabel": "일요일 저녁 평온 여유도",
    "scriptTitle": "남은 주말을 업무 걱정으로부터 지키는 문장",
    "stepsTitle": "15분 안에 월요병 회로를 닫는 3단계",
    "stickyTitle": "평일 업무 압박이 계속 주말까지 넘어오나요?",
    "stickySub": "직장 스트레스 트리아지 & 10분 퇴근 리셋을 확인해 보세요",
    "stickyBtn": "직장 트리아지 →",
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
    "title": "周日傍晚焦虑与周一恐惧 15 分钟重置器 | DopaBrain",
    "heroTitle": "周日焦虑与周一恐惧 15 分钟重置器",
    "ctaBtn": "生成 15 分钟周日重置方案",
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
    "metaDesc": "免费12语言周日焦虑与预期性周一恐惧重置工具。本地排查 5 大周日恐慌触发器，用 15 分钟大脑倾倒拿回安宁夜晚。",
    "kicker": "夺回周日夜晚 • 15 分钟重置",
    "heroLead": "一到周日下午四点胃里就沉甸甸地开始发慌？在本地评估 5 大预期焦虑源，用 15 分钟关闭大脑悬念回路，安心享受剩下的周末。",
    "chip1": "5 大周日触发器",
    "chip2": "周一首件事计划",
    "step1Badge": "第 1 步 • 评估周日恐慌信号（1 = 平静，5 = 沉重焦虑）",
    "step1Title": "此刻究竟是什么在悄悄偷走你周日傍晚的宁静？",
    "step1Sub": "计划 100% 仅存储在本地浏览器中——绝不外传任何工作细节。",
    "inputLabel": "选填：周一早上 9 点我唯一先做的 1 件微小首步（100% 本地）：",
    "resultBadge": "第 2 步 • 你的平静周日晚间协议",
    "noteTitle": "周一早上 9 点的清晰第一步",
    "meterLabel": "周日晚间宁静余量",
    "scriptTitle": "守住周末剩余时光的心态边界宣言",
    "stepsTitle": "15 分钟关闭焦虑循环的 3 个动作",
    "stickyTitle": "工作日压力总是在周末持续溢出吗？",
    "stickySub": "打开职场压力分流与 10 分钟下班收尾计划器",
    "stickyBtn": "职场分流 →"
  },
  "ja": {
    "title": "日曜夜の憂鬱（サザエさん症候群）15分リセット | DopaBrain",
    "heroTitle": "日曜夜・月曜不安 15分リセット設計",
    "ctaBtn": "15分日曜リセットを作成",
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
    "metaDesc": "無料12言語の日曜夜の憂鬱・月曜不安リセットツール。5つの予期不安要因をローカルで整理し、15分の思考書き出しで日曜夜を取り戻します。",
    "kicker": "日曜夜を取り戻す • 15分リセット",
    "heroLead": "日曜の夕方4時頃から月曜を思って胸が重くなりますか？5つの予期不安の引き金を15分で紙に追い出し、残りの休日を穏やかに味わいましょう。",
    "chip1": "5つの不安要因",
    "chip2": "月曜最初の一手",
    "step1Badge": "STEP 1 • 日曜の予期不安をチェック（1 = 穏やか、5 = 非常に重い）",
    "step1Title": "今、日曜のくつろぎを静かに奪っている正体は何ですか？",
    "step1Sub": "入力内容はブラウザ内のみに保存され、仕事の詳細は外部に一切送信されません。",
    "inputLabel": "任意：月曜朝9時に「これだけ」やる最小の第一歩 1つ（100% ローカル）：",
    "resultBadge": "STEP 2 • 日曜夜を守る静かなプロトコル",
    "noteTitle": "月曜朝9時の明確な第一歩",
    "meterLabel": "日曜夜の穏やか余白",
    "scriptTitle": "残りの週末を仕事思考から守る一言",
    "stepsTitle": "15分で月曜不安のループを閉じる 3 ステップ",
    "stickyTitle": "平日の業務負荷が週末まで漏れ出してしまいますか？",
    "stickySub": "職場ストレストリアージ＆10分終業シャットダウンへ",
    "stickyBtn": "職場トリアージ →"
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
    "title": "Reinicio de 15 Min para la Ansiedad del Domingo y Lunes | DopaBrain",
    "heroTitle": "Reinicio de 15 Min para la Ansiedad del Domingo y el Lunes",
    "ctaBtn": "Crear mi Reinicio de 15 Min para el Domingo",
    "metaDesc": "¿Nudo en el estómago cada domingo a las 4 PM al pensar en el lunes? Evalúa 5 detonantes en local y recupera tu noche con un vaciado mental de 15 min y tu Paso #1 del lunes.",
    "keywords": "ansiedad domingo por la noche, miedo al lunes, reinicio domingo 15 minutos, calma laboral, dopabrain",
    "kicker": "RECUPERA EL DOMINGO • REINICIO DE 15 MIN",
    "heroLead": "¿Sientes pesadez cada domingo por la tarde mientras se acerca el lunes? Evalúa 5 disparadores anticipatorios en local para cerrar pendientes en 15 minutos y disfrutar tu noche.",
    "chip1": "5 Detonantes del Domingo",
    "chip2": "Plan #1 del Lunes",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE LAS SEÑALES DEL DOMINGO (1 = TRANQUILO, 5 = PESADEZ ALTA)",
    "step1Title": "¿Qué te está robando la calma del domingo en este momento?",
    "step1Sub": "Tu plan permanece 100 % local en tu navegador; ningún detalle laboral sale de tu dispositivo.",
    "inputLabel": "Opcional: El ÚNICO primer micro-paso que haré el lunes a las 9 AM (100 % local):",
    "inputPlaceholder": "Ej.: Revisar mis 3 prioridades con café durante 10 min antes de abrir chats",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA PARA EL DOMINGO NOCHE",
    "noteTitle": "Mi Primer Paso Claro del Lunes a las 9 AM",
    "meterLabel": "Margen de Paz del Domingo Noche",
    "scriptTitle": "Límite Mental para Proteger el Resto del Fin de Semana",
    "stepsTitle": "3 Pasos para Cerrar el Bucle de Anticipación en 15 Min",
    "stickyTitle": "¿La carga semanal sigue invadiendo tus fines de semana?",
    "stickySub": "Usa el Triaje de Estrés Laboral y Cierre en 10 Minutos",
    "stickyBtn": "Triaje Laboral →"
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
    "title": "Reset de 15 Min para Síndrome do Domingo e Segunda | DopaBrain",
    "heroTitle": "Reset de 15 Min para Síndrome do Domingo e Ansiedade de Segunda",
    "ctaBtn": "Montar Reset de Domingo de 15 Min",
    "metaDesc": "Aperto no peito todo domingo às 16h pensando na segunda? Avalie 5 gatilhos localmente e recupere a noite com um esvaziamento mental de 15 min e seu Passo #1 de segunda.",
    "keywords": "ansiedade de domingo a noite, medo da segunda feira, reset domingo 15 minutos, dopabrain",
    "kicker": "RECUPERE A NOITE DE DOMINGO • RESET 15 MIN",
    "heroLead": "Sente um nó no estômago todo domingo à tarde com a chegada da segunda? Avalie 5 gatilhos localmente para fechar pendências em 15 minutos e aproveitar sua noite.",
    "chip1": "5 Gatilhos do Domingo",
    "chip2": "Prioridade #1 da Segunda",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE A TENSÃO DE DOMINGO (1 = EM PAZ, 5 = PESO ALTO)",
    "step1Title": "O que está roubando sua tranquilidade neste domingo?",
    "step1Sub": "Seu plano fica 100 % local no navegador; nenhum dado de trabalho é enviado.",
    "inputLabel": "Opcional: O ÚNICO pequeno passo inicial que farei segunda às 9h (100 % local):",
    "inputPlaceholder": "Ex.: Revisar minhas 3 prioridades com café por 10 min antes de abrir mensagens",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CALMA PARA DOMINGO À NOITE",
    "noteTitle": "Meu Primeiro Passo Claro de Segunda às 9h",
    "meterLabel": "Margem de Paz no Domingo à Noite",
    "scriptTitle": "Limite Mental para Proteger o Resto do Fim de Semana",
    "stepsTitle": "3 Movimentos para Fechar a Preocupação em 15 Minutos",
    "stickyTitle": "A carga da semana continua invadindo seu fim de semana?",
    "stickySub": "Abra a Triagem de Estresse no Trabalho e Ritual de Encerramento",
    "stickyBtn": "Triagem Trabalho →"
  },
  "de": {
    "title": "Sunday Scaries & Montag-Angst: 15-Min-Reset | DopaBrain",
    "heroTitle": "Sonntags-Blues & Montag-Angst 15-Min-Reset",
    "ctaBtn": "15-Min-Sonntagsreset erstellen",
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
    "metaDesc": "Kostenloser 12-Sprachen-Planer gegen den Sonntags-Blues. Prüfe 5 Auslöser lokal und befreie deinen Abend mit einem 15-Minuten-Brain-Dump plus Montag-Startpunkt.",
    "kicker": "SONNTAGABEND RETTEN • 15-MIN-RESET",
    "heroLead": "Ab Sonntag 16 Uhr zieht sich der Magen wegen Montag zusammen? Bewerte 5 Erwartungsstress-Auslöser lokal, schließe offene Schleifen in 15 Minuten und genieße den Abend.",
    "chip1": "5 Sonntags-Trigger",
    "chip2": "Montag-Fokus #1",
    "step1Badge": "SCHRITT 1 • SONNTAGS-ANGST SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Title": "Was raubt dir gerade still die Sonntagsruhe?",
    "step1Sub": "Dein Plan bleibt zu 100 % lokal im Browser – es werden keinerlei Arbeitsdetails gesendet.",
    "inputLabel": "Optional: Der EINE winzige erste Schritt für Montag um 9 Uhr (100 % lokal):",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES SONNTAGABEND-PROTOKOLL",
    "noteTitle": "Mein klarer erster Schritt am Montag um 9 Uhr",
    "meterLabel": "Sonntagabend-Ruhepolster",
    "scriptTitle": "Gedankliche Grenze für das restliche Wochenende",
    "stepsTitle": "3 Schritte, um die Grübelschleife in 15 Minuten zu schließen",
    "stickyTitle": "Schwappt der Arbeitsstress der Woche ins Wochenende über?",
    "stickySub": "Starte die Job-Stress-Triage & das 10-Min-Feierabend-Ritual",
    "stickyBtn": "Job-Triage →"
  },
  "fr": {
    "title": "Reset Sunday Scaries & Anxiété du Lundi (15 min) | DopaBrain",
    "heroTitle": "Reset Sunday Scaries & Anxiété du Lundi (15 min)",
    "ctaBtn": "Créer mon reset dimanche 15 min",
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
    "metaDesc": "Planificateur gratuit en 12 langues contre le blues du dimanche soir. Identifiez 5 déclencheurs en local et libérez votre soirée en 15 minutes.",
    "kicker": "SAUVER VOTRE DIMANCHE • RESET 15 MIN",
    "heroLead": "Une boule au ventre chaque dimanche dès 16h à l’approche du lundi ? Évaluez 5 sources d’appréhension en local, videz votre esprit en 15 min et profitez enfin de la soirée.",
    "chip1": "5 déclencheurs",
    "chip2": "Cap Lundi 9h #1",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LE BLUES DU DIMANCHE (1 = SEREIN, 5 = OPPRESSANT)",
    "step1Title": "Qu’est-ce qui vole discrètement votre calme de dimanche soir ?",
    "step1Sub": "Votre plan reste 100 % local dans votre navigateur — aucune info professionnelle envoyée.",
    "inputLabel": "Optionnel : L’UNIQUE tout petit premier pas lundi à 9h00 (100 % local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CALME DU DIMANCHE SOIR",
    "noteTitle": "Mon premier pas clair lundi à 9h00",
    "meterLabel": "Marge de sérénité dominicale",
    "scriptTitle": "Limite mentale pour protéger la fin de votre week-end",
    "stepsTitle": "3 gestes pour fermer la boucle d’anxiété en 15 minutes",
    "stickyTitle": "La charge de la semaine déborde-t-elle sur vos week-ends ?",
    "stickySub": "Ouvrir le triage stress pro & plan de coupure en 10 min",
    "stickyBtn": "Triage Pro →"
  },
  "ru": {
    "title": "Сброс воскресной тревоги (15 мин) | DopaBrain",
    "heroTitle": "Воскресный сброс (15м)",
    "ctaBtn": "Создать план на 15 мин",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "संडे स्केरीज़ 15-मिनट रीसेट | DopaBrain",
    "heroTitle": "संडे स्केरीज़ रीसेट",
    "ctaBtn": "15-मिनट प्लान बनाएं",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Kecemasan Minggu Malam (15m) | DopaBrain",
    "heroTitle": "Reset Minggu Malam",
    "ctaBtn": "Buat Rencana 15 Menit",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Pazar Sendromu 15 Dk Sıfırlama | DopaBrain",
    "heroTitle": "Pazar Sendromu Reset",
    "ctaBtn": "15 Dk Plan Oluştur",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "open_loops",
    "en": "Vague Monday Fog — Worrying about a blurry pile of tasks instead of 1 clear first step",
    "ko": "모호한 월요일 안개 — 구체적 첫 행동 없이 막연한 업무 더미가 머릿속을 맴돔",
    "zh": "模糊的周一迷雾 — 脑子里一团乱麻，却没有明确的第一步动作",
    "ja": "ぼんやりした月曜の霧 — 明確な第一歩がなく曖昧なタスクの山だけ浮かぶ",
    "de": "Vager Montagsnebel — Grübeln über einen unscharfen Aufgabenberg ohne ersten Schritt",
    "fr": "Brouillard du lundi — Ruminer une pile floue de tâches sans premier pas concret",
    "es": "Niebla vaga del lunes — Preocuparte por una montaña difusa en vez de 1 primer paso claro",
    "pt": "Névoa da segunda-feira — Preocupar-se com uma pilha vaga de tarefas sem 1º passo claro"
  },
  {
    "id": "rest_deficit",
    "en": "Unrestored Weekend — Spending Saturday/Sunday on errands or scrolling without real rest",
    "ko": "충전 실패 주말 — 밀린 집안일과 스크롤로 쉬었다는 느낌이 전혀 없음",
    "zh": "周末未真正休息 — 周六日忙于琐事或刷手机，根本没充到电",
    "ja": "回復できていない休日 — 用事やスマホ閲覧で終わり休んだ実感がない",
    "de": "Unerholtes Wochenende — Erledigungen und Scrollen statt echter Erholung",
    "fr": "Week-end non réparateur — Courses et écrans sans véritable pause mentale",
    "es": "Fin de semana sin descanso real — Pasar sábado y domingo en recados o pantallas sin pausa",
    "pt": "Fim de semana sem descanso — Gastar sábado e domingo em tarefas ou telas sem repouso real"
  },
  {
    "id": "dread_event",
    "en": "One Dreaded Meeting or Deadline — A single tense item coloring the whole evening",
    "ko": "부담스런 일정 1개 — 월요일 회의나 마감 하나가 저녁 전체를 덮어버림",
    "zh": "畏惧的单一日程 — 某一个周一会议或截止日期染黑了整个傍晚",
    "ja": "重い予定が1つ — 月曜の苦手な会議や締切1件が夕方全体を覆う",
    "de": "Ein gefürchteter Termin — Ein einzelnes Meeting oder eine Frist verdirbt den Abend",
    "fr": "Un rendez-vous redouté — Une seule réunion ou échéance assombrit toute la soirée",
    "es": "Una reunión o entrega temida — Un único pendiente tenso tiñendo toda la tarde",
    "pt": "Uma reunião ou prazo temido — Um único evento tenso manchando a noite inteira"
  },
  {
    "id": "inbox_peek",
    "en": "Compulsive Work-Email Peeking — Checking messages \"just to see\" and spiking cortisol",
    "ko": "업무 메신저 훔쳐보기 — \"혹시나\" 하고 열었다가 긴장만 치솟음",
    "zh": "强迫性偷看工作消息 — “随便看一眼”邮件/群聊结果瞬间心率升高",
    "ja": "仕事メールの覗き見 — 「念のため」と開いてしまいコルチゾールが急上昇",
    "de": "Zwanghafter Arbeits-Mail-Check — „Nur kurz schauen“ treibt den Stress hoch",
    "fr": "Coup d’œil aux messages pro — Ouvrir « juste pour voir » et faire grimper le cortisol",
    "es": "Espiar el correo laboral — Abrir mensajes «solo por ver» y disparar el cortisol",
    "pt": "Espiar e-mail do trabalho — Checar mensagens «só para ver» e disparar o cortisol"
  },
  {
    "id": "social_jetlag",
    "en": "Weekend Sleep Shift — Staying up late and dreading the early Monday alarm",
    "ko": "주말 수면 시차 — 늦잠·늦은 취침으로 월요일 기상 알람이 공포로 다가옴",
    "zh": "周末作息时差 — 熬夜晚睡又晚起，一想到周一早起闹钟就发怵",
    "ja": "休日の睡眠時差 — 夜更かし・朝寝坊で月曜朝の目覚まし時計が怖い",
    "de": "Wochenend-Schlafjetlag — Spät wach bleiben und vor dem frühen Montagswecker grauen",
    "fr": "Décalage horaire social — Veiller tard et redouter le réveil précoce du lundi",
    "es": "Desfase de sueño del finde — Trasnochar y temer la alarma temprana del lunes",
    "pt": "Jet lag social no fim de semana — Dormir tarde e temer o despertador cedo na segunda"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Sunday Dread — Run a 10-Min External Brain Dump, Then Hard-Stop",
      "D": "Anticipatory anxiety thrives on vague, unscheduled loops spinning inside working memory. Spending exactly 10 minutes writing Monday’s first step on paper lets your brain stop rehearsing it all night.",
      "S": "\"Worrying on Sunday evening does not solve Monday—it only charges me twice. I wrote down my first 9 AM step, and the rest of tonight belongs to me.\"",
      "L": [
        "Set a 10-minute timer: dump every Monday worry onto paper, circle ONLY 1 first step, then put the paper out of sight.",
        "Close work email/Slack completely until Monday start time—no \"quick peeks.\"",
        "Anchor Sunday night with 1 genuinely pleasurable non-work ritual (warm shower, favorite meal, cozy show, or early sleep)."
      ]
    },
    "ko": {
      "T": "강한 월요병 예기불안 — 10분 외부 브레인덤프 후 완전히 닫으세요",
      "D": "예기불안은 머릿속에서 정리되지 않은 막연한 걱정을 먹고 자랍니다. 딱 10분만 종이에 월요일 첫 단계를 꺼내 적고 덮으면 뇌가 밤새 리허설을 멈춥니다.",
      "S": "\"일요일 밤에 미리 걱정한다고 월요일이 해결되지 않아—같은 피로를 두 번 치를 뿐이야. 내일 9시 첫 단계를 적어뒀으니 오늘 남은 밤은 온전히 내 시간이야.\"",
      "L": [
        "10분 타이머를 켜고 월요일 걱정을 종이에 다 적은 뒤 첫 행동 1개만 동그라미 치고 서랍에 넣으세요.",
        "월요일 출근 시각까지 업무 메일과 메신저 확인을 완전히 차단하세요.",
        "따뜻한 샤워·좋아하는 저녁·포근한 휴식처럼 일요일 밤만의 기분 좋은 의식 1개를 즐기세요."
      ]
    },
    "zh": {
      "T": "强烈周日恐慌 — 做一次 10 分钟纸上脑图倾倒，然后硬性封存",
      "D": "预期性焦虑专靠脑内未安排的模糊循环滋长。只花 10 分钟在纸上写下周一 9 点的第一步并收起来，大脑就能停止整夜反复预演。",
      "S": "“周日晚上反复担心解决不了周一的问题——只会让我付出双倍疲惫。我已经写下了明天 9 点的第一步，今晚剩下的时间只属于我自己。”",
      "L": [
        "定好 10 分钟计时器：把周一所有杂念写到纸上，只圈出 1 个第一步，然后把纸放进抽屉。",
        "直到周一上班前彻底关闭工作邮箱与聊天软件——绝不“再看一眼”。",
        "用 1 个真正享受的非工作仪式锚定周日夜晚（热水澡、喜欢的晚餐、早睡）。"
      ]
    },
    "ja": {
      "T": "強い月曜予期不安 — 10分の紙書き出しをして完全に閉じよう",
      "D": "予期不安は頭の中で整理されていない曖昧な未完了ループを餌に膨らみます。きっかり10分だけ紙に月曜朝9時の第一歩を書いて閉じれば、脳は夜中のリハーサルを止められます。",
      "S": "「日曜の夜に悩んでも月曜は片付かない—同じ疲れを二度払うだけ。9時の最初の一歩はメモしたから、残りの今夜は自分の時間にする。」",
      "L": [
        "10分タイマーをセットし月曜の気がかりを全部書き出し、第一歩1つに丸をつけて引き出しにしまう。",
        "月曜の始業時刻まで仕事メール・チャットを完全に閉じ「ちょっと確認」を禁止する。",
        "温かいシャワー・好きな食事・早い就寝など仕事抜きの心地よい夜習慣を1つ味わう。"
      ]
    },
    "de": {
      "T": "Starker Sonntags-Stress — 10-Min-Brain-Dump auf Papier, dann konsequent schließen",
      "D": "Erwartungsangst nährt sich von vagen offenen Schleifen im Arbeitsgedächtnis. Wenn du 10 Minuten lang deinen allerersten Montagsschritt notierst und das Blatt weglegst, hört dein Gehirn auf zu proben.",
      "S": "„Sonntagabend zu grübeln löst den Montag nicht – ich zahle nur doppelt Energie. Mein erster 9-Uhr-Schritt steht fest, der Rest des Abends gehört mir.“",
      "L": [
        "Stelle einen 10-Min-Timer: Alles für Montag auf Papier schreiben, NUR 1 ersten Schritt einkreisen, Blatt weglegen.",
        "Arbeits-Mails und Chats bis Montagmorgen komplett schließen – kein „kurzes Reinschauen“.",
        "Verankere den Abend mit 1 schönen arbeitsfreien Ritual (warmes Bad, gutes Essen, früher Schlaf)."
      ]
    },
    "fr": {
      "T": "Forte appréhension du dimanche — Videz 10 min sur papier puis coupez net",
      "D": "L’anxiété d’anticipation se nourrit de boucles floues en mémoire de travail. Écrire pendant 10 minutes votre premier geste du lundi matin suffit pour stopper les répétitions nocturnes.",
      "S": "« M’inquiéter ce soir ne règle pas lundi — ça me fatigue juste deux fois. Mon premier pas à 9h est noté, le reste de ma soirée m’appartient. »",
      "L": [
        "Lancez un minuteur de 10 min : notez tout ce qui pèse, entourez SEULEMENT le 1er geste, puis rangez la feuille.",
        "Fermez totalement e-mails et messagerie pro jusqu’à lundi — zéro « petit coup d’œil ».",
        "Ancrez votre soirée avec 1 vrai plaisir sans écran ni travail (douche chaude, bon repas, coucher tôt)."
      ]
    },
    "es": {
      "T": "Tensión alta del domingo — Vaciado de 10 min en papel y corte total",
      "D": "La ansiedad anticipatoria crece con tareas difusas girando en la memoria de trabajo. Escribir durante 10 minutos el primer paso del lunes permite que tu cerebro deje de ensayarlo toda la noche.",
      "S": "«Preocuparme el domingo por la noche no resuelve el lunes; solo me cobra dos veces. Ya anoté mi primer paso de las 9 AM y el resto de esta noche es mío.»",
      "L": [
        "Pon un temporizador de 10 min: descarga todas tus preocupaciones del lunes en papel, rodea SOLO 1 primer paso y guarda la hoja.",
        "Cierra correo y chats de trabajo por completo hasta el inicio del lunes — cero «vistazos rápidos».",
        "Ancla la noche con 1 ritual realmente grato ajeno al trabajo (ducha tibia, cena favorita o descanso temprano)."
      ]
    },
    "pt": {
      "T": "Peso alto de domingo — Despejo de 10 min no papel e corte total",
      "D": "A ansiedade antecipatória prospera em pendências vagas rodando na memória de trabalho. Gastar 10 minutos anotando o primeiro passo de segunda faz o cérebro parar de ensaiar a noite toda.",
      "S": "«Preocupar-me domingo à noite não resolve a segunda — só me cobra duas vezes. Anotei meu passo das 9h e o resto da noite pertence a mim.»",
      "L": [
        "Marque 10 minutos: despeje todas as preocupações de segunda no papel, circule APENAS 1 passo inicial e guarde a folha fora da vista.",
        "Feche e-mail e chats profissionais até o horário de início na segunda — sem «espiadinhas».",
        "Ancore a noite com 1 ritual realmente prazeroso fora do trabalho (banho quente, jantar bom ou sono mais cedo)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Sunday Restlessness — Prep One Friction-Free Morning Anchor",
      "D": "Removing just two tiny Monday-morning decisions (outfit, bag, first task) turns Sunday restlessness into calm readiness.",
      "S": "\"Monday is already set up simply—I can relax fully into the rest of my Sunday evening.\"",
      "L": [
        "Lay out Monday’s clothes/bag and pick your Top-1 morning priority in 5 minutes.",
        "Start dimming screens 45 minutes earlier tonight to soften Monday’s alarm.",
        "Plan one small pleasant thing for Monday lunch or afternoon so Monday isn’t all grind."
      ]
    },
    "ko": {
      "T": "은은한 일요일 초조감 — 월요일 아침 마찰 1개만 미리 줄여두세요",
      "D": "월요일 아침의 자잘한 결정 2개(옷·가방·첫 업무)만 미리 정해두면 일요일 저녁의 묘한 초조감이 차분한 준비감으로 바뀝니다.",
      "S": "\"월요일 시작 준비는 이미 깔끔하게 끝냈어—이제 남은 일요일 저녁을 마음껏 누려도 돼.\"",
      "L": [
        "5분만 투자해 월요일 옷·가방과 오전 최우선 1가지를 미리 정해두세요.",
        "월요일 기상이 덜 힘들도록 오늘 밤은 평소보다 45분 일찍 화면 조명을 낮추세요.",
        "월요일 점심이나 오후에 즐길 소소한 즐거움 1가지를 미리 예약해 두세요."
      ]
    },
    "zh": {
      "T": "轻度周日烦躁 — 提前备好 1 个零摩擦早晨锚点",
      "D": "只要提前去掉周一早上的两件琐碎决策（衣服、包、首件事），周日晚上的莫名焦躁就会转化为从容准备感。",
      "S": "“周一开局已经轻松安排妥当，我现在可以安心享受周日剩下的时光。”",
      "L": [
        "花 5 分钟把明天的衣物背包和上午最优先 1 件事提前定好。",
        "今晚提前 45 分钟调暗屏幕亮度，让明早闹钟没那么痛苦。",
        "给周一中午或下午安排一件小确幸，让周一不全是枯燥任务。"
      ]
    },
    "ja": {
      "T": "軽度の日曜そわそわ感 — 月曜朝の摩擦を1つだけ先に減らそう",
      "D": "月曜朝の小さな迷い2つ（服・カバン・最初の仕事）を先に決めておけば、日曜夕方の落ち着かなさは穏やかな準備感へ変わります。",
      "S": "「月曜の立ち上がりはシンプルに準備できた。残りの日曜夜は安心してくつろいでいい。」",
      "L": [
        "5分だけ使って明日の服・持ち物と午前中の最優先1件を決めておく。",
        "月曜の目覚めを楽にするため今夜は45分早く画面の明るさを落とす。",
        "月曜の昼休みや午後に小さな楽しみを1つ予定に入れておく。"
      ]
    },
    "de": {
      "T": "Leichte Sonntagsunruhe — Bereite einen reibungsfreien Morgenanker vor",
      "D": "Schon zwei abgenommene Mikro-Entscheidungen für Montagmorgen (Kleidung, Tasche, erste Aufgabe) verwandeln Unruhe in gelassene Klarheit.",
      "S": "„Der Start in den Montag ist einfach vorbereitet – ich kann den restlichen Sonntagabend voll genießen.“",
      "L": [
        "Lege Kleidung/Tasche bereit und bestimme in 5 Minuten deine Top-1-Aufgabe.",
        "Dimme Bildschirme heute Abend 45 Minuten früher für einen leichteren Start.",
        "Plane eine kleine angenehme Sache für Montagmittag oder Nachmittag ein."
      ]
    },
    "fr": {
      "T": "Légère agitation du soir — Préparez une ancre simple pour demain matin",
      "D": "Supprimer deux petites décisions du lundi matin (tenue, sac, première tâche) transforme l’agitation du dimanche en sérénité prête à agir.",
      "S": "« Lundi est déjà organisé simplement — je peux savourer pleinement le reste de mon dimanche soir. »",
      "L": [
        "Préparez tenue/sac et notez votre priorité #1 du matin en 5 minutes.",
        "Tamisez les écrans 45 minutes plus tôt ce soir pour adoucir le réveil.",
        "Prévoyez un petit moment agréable pour lundi midi afin d’alléger la journée."
      ]
    },
    "es": {
      "T": "Inquietud leve del domingo — Prepara un ancla sencilla para la mañana",
      "D": "Eliminar dos pequeñas decisiones del lunes por la mañana (ropa, bolso, primera tarea) transforma la inquietud en preparación tranquila.",
      "S": "«El lunes ya quedó preparado de forma simple; puedo relajarme por completo en lo que queda del domingo.»",
      "L": [
        "Deja lista la ropa o mochila y elige tu prioridad #1 en 5 minutos.",
        "Baja el brillo de las pantallas 45 minutos antes hoy para suavizar el despertar del lunes.",
        "Planea algo breve y agradable para la tarde del lunes para que el día no sea solo carga."
      ]
    },
    "pt": {
      "T": "Inquietação leve de domingo — Prepare uma âncora fácil para amanhã",
      "D": "Remover duas pequenas decisões da manhã de segunda (roupa, bolsa, primeira tarefa) transforma inquietação em tranquilidade.",
      "S": "«Minha segunda já está encaminhada de forma simples; posso relaxar por completo no resto do domingo.»",
      "L": [
        "Separe roupa/bolsa e defina sua prioridade #1 da manhã em 5 minutos.",
        "Diminua as telas 45 minutos mais cedo hoje para suavizar o alarme de segunda.",
        "Planeje um pequeno momento agradável para o almoço ou tarde de segunda."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Peaceful Sunday Baseline — Protect Your Weekend Boundary",
      "D": "Your weekend recovery and Monday clarity are in healthy balance. Keep protecting a calm Sunday transition so weeks start steady instead of frantic.",
      "S": "\"I am entering the new week rested, clear on my first step, and grounded in my pace.\"",
      "L": [
        "Keep Monday’s first 30 minutes free of reactive inbox chaos whenever possible.",
        "Protect Sunday evenings as a consistent low-pressure recharge zone.",
        "Carry your calm morning launch routine into Monday."
      ]
    },
    "ko": {
      "T": "평온한 일요일 저녁 — 지금의 건강한 주말 경계를 지켜주세요",
      "D": "주말 회복과 월요일 준비가 균형 있게 유지되고 있습니다. 매주 시작이 흔들리지 않도록 지금의 편안한 일요일 전환 루틴을 이어가세요.",
      "S": "\"충분히 쉬고 첫걸음이 명확한 상태로 이번 주도 내 페이스로 차분하게 시작할 수 있어.\"",
      "L": [
        "월요일 첫 30분은 가급적 알림 대응 대신 내 핵심 우선순위로 시작하세요.",
        "일요일 저녁을 꾸준히 저자극 회복 시간으로 지켜주세요.",
        "편안한 아침 기상 루틴을 월요일에도 그대로 이어가세요."
      ]
    },
    "zh": {
      "T": "平和的周日基线 — 继续守住周末心理边界",
      "D": "你的周末恢复度与周一清晰度处于健康平衡。继续呵护安宁的周日过渡仪式，让新的一周稳步而不是仓促开始。",
      "S": "“我休息充足、第一步清晰，可以按自己的节奏沉稳开启新的一周。”",
      "L": [
        "尽可能保留周一前 30 分钟不被收件箱杂讯打乱。",
        "坚持把周日傍晚守护为低刺激的固定恢复时段。",
        "把从容的晨间启动习惯延续到周一早上。"
      ]
    },
    "ja": {
      "T": "穏やかな日曜ベースライン — 週末の境界線を守り続けよう",
      "D": "休日の回復と月曜の見通しが心地よく調和しています。週の始まりが慌ただしくならないよう、今の穏やかな切り替え習慣を保ちましょう。",
      "S": "「しっかり休み、最初の行動も明確。今週も自分のペースで落ち着いて始められる。」",
      "L": [
        "月曜の最初の30分は可能な限り受信箱対応より自分の優先事項に充てる。",
        "日曜夕方を低刺激なリカバリー時間として守り続ける。",
        "穏やかな朝の立ち上げルーティンをそのまま月曜へつなげる。"
      ]
    },
    "de": {
      "T": "Ruhige Sonntags-Basis — Schütze deine Wochenendgrenze weiter",
      "D": "Deine Erholung und dein Blick auf den Montag sind in gesunder Balance. Bewahre diesen ruhigen Übergang, damit Wochen stabil statt hektisch starten.",
      "S": "„Ich starte ausgeruht, mit klarem ersten Schritt und in meinem eigenen Tempo in die Woche.“",
      "L": [
        "Halte die ersten 30 Minuten am Montag möglichst frei von reaktivem Posteingangschaos.",
        "Schütze Sonntagabende dauerhaft als ruhige Erholungszone.",
        "Nimm deine ruhige Morgenroutine direkt mit in den Montag."
      ]
    },
    "fr": {
      "T": "Base dominicale sereine — Préservez cette belle limite du week-end",
      "D": "Votre récupération et votre clarté pour lundi sont bien équilibrées. Gardez cette transition douce pour démarrer la semaine avec calme plutôt que dans l’urgence.",
      "S": "« J’entre dans la semaine reposé(e), au clair sur mon premier pas et fidèle à mon rythme. »",
      "L": [
        "Gardez les 30 premières minutes du lundi à l’abri de la boîte de réception.",
        "Protégez vos dimanches soirs comme sas régulier de récupération calme.",
        "Prolongez simplement votre routine matinale apaisée dès lundi matin."
      ]
    },
    "es": {
      "T": "Base tranquila de domingo — Protege este límite de fin de semana",
      "D": "Tu recuperación y claridad para el lunes están en buen equilibrio. Sigue protegiendo transiciones tranquilas para iniciar la semana con calma.",
      "S": "«Entro a la nueva semana descansado, claro en mi primer paso y firme en mi ritmo.»",
      "L": [
        "Mantén los primeros 30 minutos del lunes libres de bandeja reactiva cuando sea posible.",
        "Protege las noches de domingo como zona de recarga sin presión.",
        "Conserva tu rutina de arranque tranquilo al comenzar el lunes."
      ]
    },
    "pt": {
      "T": "Base tranquila de domingo — Proteja seu limite de fim de semana",
      "D": "Seu descanso e clareza para segunda estão bem equilibrados. Continue protegendo essa transição calma para começar a semana no controle.",
      "S": "«Entro na nova semana descansado, claro no primeiro passo e no meu próprio ritmo.»",
      "L": [
        "Proteja os primeiros 30 minutos da segunda sem reagir de imediato a e-mails, sempre que possível.",
        "Preserve as noites de domingo como área fixa de recarga sem pressão.",
        "Leve seu ritual matinal calmo para o início da segunda-feira."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_sunday_reset_v1";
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
      window.gtag('event', "sunday_reset_complete", {
        tool_slug: "sunday-scaries-week-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-scaries-week-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-scaries-week-reset",
        filename: "dopabrain-sunday-scaries-week-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f97316",
        accent2: "#6366f1"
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
