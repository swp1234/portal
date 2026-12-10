/* Exam & Certification Test Anxiety Cooldown Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Exam & Certification Test Anxiety Cooldown Lab | DopaBrain",
    "metaDesc": "Blanking out on material you studied for weeks as soon as the test timer starts? Score 5 test-anxiety interference signals locally and run a 3-minute working-memory cooldown.",
    "kicker": "EXAM & TEST ANXIETY • WORKING-MEMORY COOLDOWN",
    "heroTitle": "Exam & Certification Test Anxiety Cooldown Lab",
    "heroLead": "Blanking out on material you studied for weeks as soon as the test timer starts? Score 5 test-anxiety interference signals locally and run a 3-minute working-memory cooldown.",
    "chip1": "5 Test Interference Traps",
    "chip2": "3-Min Cooldown",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-EXAM ANXIETY SIGNALS (1 = CALM, 5 = BLANKING OUT)",
    "step1Title": "What is interfering most with your recall during exams?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete topic I already know well to start with confidence (100% local):",
    "ctaBtn": "Build My Exam Cooldown Plan",
    "resultBadge": "STEP 2 • YOUR EXAM-DAY RECALL RECOVERY PROTOCOL",
    "noteTitle": "My Confidence Anchor Topic",
    "meterLabel": "Working-Memory Clarity Score",
    "scriptTitle": "Pre-Test Cognitive Reframe Line",
    "stepsTitle": "3 Research-Backed Moves Before & During Your Exam",
    "stickyTitle": "Want to check your overall study stress & nervous-system baseline?",
    "stickySub": "Take the free 60-second Stress Check next",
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
    "title": "시험·자격증 불안 진정 & 작업기억 회복 랩 | DopaBrain",
    "metaDesc": "몇 주간 공부한 내용이 시험 타이머가 켜지는 순간 하얗게 지워지나요? 5가지 시험 불안 간섭 요인을 비공개로 점검하고 3분 작업기억 회복 프로토콜을 실행하세요.",
    "kicker": "시험 불안 진정 · 작업기억 쿨다운 랩",
    "heroTitle": "시험·자격증 불안 진정 & 작업기억 회복 랩",
    "heroLead": "몇 주간 공부한 내용이 시험 타이머가 켜지는 순간 하얗게 지워지나요? 5가지 시험 불안 간섭 요인을 비공개로 점검하고 3분 작업기억 회복 프로토콜을 실행하세요.",
    "chip1": "5가지 시험 간섭",
    "chip2": "3분 쿨다운",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 시험 직전 불안 신호 점검 (1 = 차분함, 5 = 머리가 하얘짐)",
    "step1Title": "시험 중 기억 인출을 가장 크게 방해하는 요인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이미 잘 알고 있어 자신감의 앵커가 될 핵심 영역 1가지 (100% 로컬):",
    "ctaBtn": "내 시험 불안 쿨다운 플랜 보기",
    "resultBadge": "2단계 • 시험 당일 기억력 회복 프로토콜",
    "noteTitle": "나의 자신감 앵커 영역",
    "meterLabel": "작업기억 명료도 지수",
    "scriptTitle": "시험 직전 뇌를 안정시키는 리프레임 문장",
    "stepsTitle": "시험 전·중 작업기억을 지키는 3단계",
    "stickyTitle": "시험 준비 기간 중 누적된 전체 스트레스 지수도 점검해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 긴장도 확인하기",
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
    "title": "考试与考证紧张冷却及工作记忆修复室 | DopaBrain",
    "heroTitle": "考试与考证焦虑冷却及记忆恢复室",
    "heroLead": "复习了好几个星期，可考试倒计时一响就脑中一片空白？本地排查 5 类考场工作记忆干扰陷阱，学会 3 分钟降压与稳妥的“两遍做题法”。",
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
    "metaDesc": "苦读几周的内容一开考计时就大脑瞬间清空？本地评估 5 项考场焦虑干扰源，用 3 分钟情绪降温 + 两轮答题法保住正常发挥。",
    "kicker": "考场与考证焦虑 • 工作记忆冷却",
    "chip1": "5 大考场干扰",
    "chip2": "3 分钟脑冷却",
    "step1Badge": "第 1 步 • 评估考前焦虑干扰度（1 = 镇定，5 = 脑中一片空白）",
    "step1Title": "在考场里究竟是什么最妨碍你顺利调取出学过的知识？",
    "step1Sub": "所有选项 100% 仅保存在本地浏览器，绝不外泄个人复习状况。",
    "inputLabel": "选填：开考时最稳拿分、帮我建立开局手感的 1 块拿手知识模块（100% 本地）：",
    "ctaBtn": "生成我的考场冷静恢复方案",
    "resultBadge": "第 2 步 • 你的考试当日记忆找回协议",
    "noteTitle": "我最稳妥的开局信心锚点模块",
    "meterLabel": "考场工作记忆清醒度",
    "scriptTitle": "进场开考前的认知稳定暗示句",
    "stepsTitle": "考前与考中守住记忆提取力的 3 个科研动作",
    "stickyTitle": "想连同备考期间积攒下来的全身神经压力一起看看吗？",
    "stickySub": "打开免费 60 秒整体压力测试",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "試験・資格テスト不安クールダウン＆記憶回復ラボ | DopaBrain",
    "heroTitle": "試験・テスト不安クールダウン＆記憶回復",
    "heroLead": "しっかり勉強したはずなのに本番が始まると知識が出てきませんか？5つのテスト不安の邪魔要因を整理し、3分の冷却法と2周解答ルールで実力を守りましょう。",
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
    "metaDesc": "何週間も勉強したはずなのに試験タイマーが鳴った途端に頭が真っ白になりますか？5つのテスト不安干渉を整理し3分の作業記憶リセットを行います。",
    "kicker": "試験・資格テスト不安 • 作業記憶クールダウン",
    "chip1": "5つの本番干渉",
    "chip2": "3分クールダウン",
    "step1Badge": "STEP 1 • 本番前の不安サインをチェック（1 = 落ち着き、5 = 真っ白）",
    "step1Title": "試験中に覚えた知識の引き出しを最も邪魔しているのは何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：最初から落ち着いて点を取れる得意分野・信心アンカー1つ（100% ローカル）：",
    "ctaBtn": "試験不安クールダウン計画を作成",
    "resultBadge": "STEP 2 • 試験当日の想起リカバリー手順",
    "noteTitle": "私の自信アンカー単元",
    "meterLabel": "作業記憶の明晰度スコア",
    "scriptTitle": "試験直前に脳を静める認知リフレーム句",
    "stepsTitle": "試験前・試験中に作業記憶を守る科学的3ステップ",
    "stickyTitle": "受験や試験勉強で溜まった全体ストレス基準値も確認しますか？",
    "stickySub": "無料60秒ストレスチェックで今の負荷を点検",
    "stickyBtn": "ストレスチェック →"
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
    "title": "Laboratorio de Calma para Exámenes y Memoria Operativa | DopaBrain",
    "heroTitle": "Laboratorio de Calma y Memoria para Exámenes y Certificaciones",
    "heroLead": "¿Sientes que se borra lo que estudiaste semanas apenas empieza el reloj? Puntúa 5 señales de bloqueo en local y aplica una puesta a punto de 3 minutos.",
    "metaDesc": "¿Se te pone la mente en blanco al iniciar el cronómetro del examen aunque estudiaste semanas? Evalúa 5 interferencias en local y aplica un reinicio de 3 minutos.",
    "kicker": "ANSIEDAD ANTE EXÁMENES • RESCATE DE MEMORIA",
    "chip1": "5 Bloqueos de Examen",
    "chip2": "Enfriamiento 3 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU ANSIEDAD PREVIA AL EXAMEN (1 = SERENO, 5 = EN BLANCO)",
    "step1Title": "¿Qué está interfiriendo más con tu recuerdo durante los exámenes?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Un tema concreto que ya domino bien para empezar con confianza (100 % local):",
    "ctaBtn": "Crear Plan de Calma para el Examen",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RECUPERACIÓN EN DÍA DE EXAMEN",
    "noteTitle": "Mi Tema Ancla de Confianza",
    "meterLabel": "Claridad de Memoria de Trabajo",
    "scriptTitle": "Reencuadre Cognitivo Previo al Examen",
    "stepsTitle": "3 Pasos Respaldados por Ciencia Antes y Durante la Prueba",
    "stickyTitle": "¿Quieres revisar tu nivel general de estrés al estudiar?",
    "stickySub": "Haz después el Test gratuito de Estrés (60 segundos)",
    "stickyBtn": "Test Estrés →"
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
    "title": "Laboratório de Calma para Provas e Concursos | DopaBrain",
    "heroTitle": "Laboratório de Calma e Memória para Provas e Certificações",
    "heroLead": "Dá um branco no assunto que estudou semanas inteiras assim que a prova começa? Avalie 5 sinais de interferência localmente e faça um reset de 3 minutos.",
    "metaDesc": "Dá branco no conteúdo estudado por semanas assim que começa o cronômetro? Avalie 5 interferências localmente e rode um resgate de memória de trabalho em 3 minutos.",
    "kicker": "ANSIEDADE DE PROVA • RESGATE DA MEMÓRIA DE TRABALHO",
    "chip1": "5 Interferências",
    "chip2": "Reset de 3 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SINAIS PRÉ-PROVA (1 = CALMO, 5 = DANDO BRANCO)",
    "step1Title": "O que mais atrapalha sua lembrança durante provas?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Um tema que já domino bem para largar com confiança (100 % local):",
    "ctaBtn": "Montar Meu Plano de Calma para Prova",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RECUPERAÇÃO NO DIA DA PROVA",
    "noteTitle": "Meu Tópico-Âncora de Confiança",
    "meterLabel": "Clareza da Memória de Trabalho",
    "scriptTitle": "Frase de Reenquadre Cognitivo Pré-Prova",
    "stepsTitle": "3 Ações Baseadas em Pesquisa Antes e Durante a Prova",
    "stickyTitle": "Quer checar sua base geral de estresse nos estudos?",
    "stickySub": "Faça grátis o Check-up de Estresse em 60 segundos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Prüfungsangst- & Gedächtnis-Cooldown-Labor | DopaBrain",
    "heroTitle": "Prüfungsangst- & Cooldown-Labor",
    "heroLead": "Alles gelernt, doch beim Startgong der Klausur plötzlich ein leerer Kopf? Prüfe 5 Störsignale lokal und sichere dein Wissen per 3-Min-Cooldown und 2-Durchgangs-Taktik.",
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
    "metaDesc": "Wochenlang gelernt und beim Startsignal der Prüfung plötzlich ein Blackout? Bewerte 5 Prüfungsangst-Störer lokal für ein 3-Minuten-Cooldown des Arbeitsgedächtnisses.",
    "kicker": "PRÜFUNGSANGST • ARBEITSGEDÄCHTNIS-COOLDOWN",
    "chip1": "5 Prüfungsstörer",
    "chip2": "3-Min-Cooldown",
    "step1Badge": "SCHRITT 1 • PRÜFUNGSANGST-SIGNALE PRÜFEN (1 = RUHIG, 5 = BLACKOUT)",
    "step1Title": "Was blockiert den Abruf deines Wissens in Prüfungen am stärksten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein sicheres Thema für den selbstbewussten Einstieg (100 % lokal):",
    "ctaBtn": "Meinen Klausur-Cooldown bauen",
    "resultBadge": "SCHRITT 2 • DEIN PROTOKOLL FÜR KLAREN WISSENSABRUF",
    "noteTitle": "Mein Sicherheits-Ankerthema",
    "meterLabel": "Klarheit des Arbeitsgedächtnisses",
    "scriptTitle": "Kognitiver Reframe-Satz direkt vor dem Start",
    "stepsTitle": "3 erforschte Schritte vor und während der Prüfung",
    "stickyTitle": "Die gesamte Lern- und Nervenbelastung jetzt kurz prüfen?",
    "stickySub": "Mache als Nächstes den kostenlosen 60-Sekunden-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Labo Calme Examens & Déblocage Mémoire de Travail | DopaBrain",
    "heroTitle": "Labo Calme Stress des Examens",
    "heroLead": "Tout révisé depuis des semaines et soudain le vide au top départ ? Identifiez 5 interférences en local et débloquez vos souvenirs avec le sas 3 min et les 2 passages.",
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
    "metaDesc": "Trou noir devant la copie alors que vous avez révisé des semaines ? Évaluez 5 parasites d’anxiété en local et lancez un refroidissement de 3 min pour libérer la mémoire.",
    "kicker": "STRESS DES EXAMENS • RESET MÉMOIRE",
    "chip1": "5 interférences",
    "chip2": "Reset 3 minutes",
    "step1Badge": "ÉTAPE 1 • MESURER LES SIGNAUX AVANT ÉPREUVE (1 = CALME, 5 = TROU NOIR)",
    "step1Title": "Qu’est-ce qui freine le plus le rappel de vos connaissances pendant l’épreuve ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Un chapitre déjà maîtrisé pour démarrer en confiance (100 % local) :",
    "ctaBtn": "Créer mon plan anti-stress examen",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE RAPPEL LE JOUR J",
    "noteTitle": "Mon thème d’ancrage rassurant",
    "meterLabel": "Clarté en mémoire de travail",
    "scriptTitle": "Phrase de recadrage juste avant le top départ",
    "stepsTitle": "3 gestes scientifiques avant et pendant l’examen",
    "stickyTitle": "Évaluer aussi le niveau de stress accumulé pendant vos révisions ?",
    "stickySub": "Passez gratuitement le Test de Stress en 60 s",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Снятие экзаменационной тревоги | DopaBrain",
    "heroTitle": "Снятие экзаменационной тревоги",
    "heroLead": "Уберите ступор на экзамене за 3 минуты и верните ясность рабочей памяти.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "एग्ज़ाम एंग्ज़ायटी कूलडाउन लैब | DopaBrain",
    "heroTitle": "एग्ज़ाम एंग्ज़ायटी कूलडाउन लैब",
    "heroLead": "3-मिनट कूलडाउन और 2-पास नियम से परीक्षा के दौरान दिमाग खाली होने की घबराहट मिटाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Reda Cemas Ujian & Sertifikasi | DopaBrain",
    "heroTitle": "Lab Reda Cemas Ujian & Sertifikasi",
    "heroLead": "Hentikan blank saat ujian dengan pendinginan memori kerja 3 menit dan strategi 2 putaran.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sınav Kaygısı Soğutma Laboratuvarı | DopaBrain",
    "heroTitle": "Sınav Kaygısı Soğutma Laboratuvarı",
    "heroLead": "3 dakikalık çalışma belleği sıfırlamasıyla sınav anı kilitlenmesini çözün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "working_mem_hijack",
    "en": "Worry-Loop Hijack — Replaying \"what if I fail\" while trying to read a question",
    "ko": "실패 걱정 침투 — 문제를 읽는 동안 \"떨어지면 어쩌지\" 생각이 계속 끼어듦",
    "zh": "挂科灾难循环抢占记忆 — 一边读题目一边脑子里反复回放“万一考不过怎么办”",
    "ja": "失敗心配ループの割り込み — 問題文を読みながら「落ちたらどうしよう」が何度も割り込む",
    "de": "Grübelschleife kapert Speicher — Beim Lesen der Frage ständig „Was, wenn ich durchfalle?“ denken",
    "fr": "Piratage par la peur d’échouer — Lire l’énoncé tout en pensant « et si je rate ? »",
    "es": "Secuestro por miedo — Repetir «¿y si suspendo?» mientras intentas leer la pregunta",
    "pt": "Sequestro pela preocupação — Pensar «e se eu reprovar?» enquanto tenta ler a questão"
  },
  {
    "id": "clock_panic",
    "en": "Timer Tunnel Vision — Checking remaining minutes after every single item",
    "ko": "타이머 강박 — 한 문제 풀 때마다 남은 시간을 계속 확인하며 초조해짐",
    "zh": "盯倒计时恐慌 — 每做完一道小题都要抬头看还剩几分钟然后一阵发慌",
    "ja": "時計チェック強迫 — 1問解くたびに残り時間を気にして焦りが増す",
    "de": "Uhr-Tunnelblick — Nach jeder einzelnen Frage nervös auf die Restminuten schauen",
    "fr": "Panique du chronomètre — Vérifier les minutes restantes après chaque question",
    "es": "Visión de túnel con el reloj — Mirar los minutos restantes tras cada sola pregunta",
    "pt": "Túnel no relógio — Conferir o tempo restante após absolutamente cada questão"
  },
  {
    "id": "hard_q_stall",
    "en": "Hard-Question Freeze — Getting stuck 6 minutes on one tough question instead of flagging it",
    "ko": "난문 정체 — 어려운 한 문제에 붙들려 뒤의 쉬운 문제 시간을 날림",
    "zh": "死磕难题动弹不得 — 在一道偏难题目上卡死 6 分钟不肯先跳，挤压后面简单题时间",
    "ja": "難問での足止め — 難しい1問に印をつけて飛ばせず6分以上粘って時間を失う",
    "de": "Festbeißen an schweren Fragen — 6 Minuten an einer harten Aufgabe kleben statt zu markieren",
    "fr": "Blocage sur question dure — Rester bloqué(e) 6 min au lieu de marquer et passer",
    "es": "Parálisis en pregunta difícil — Quedarte 6 minutos atascado en una sola en vez de marcarla",
    "pt": "Trava em questão difícil — Ficar 6 minutos preso numa difícil em vez de pular e marcar"
  },
  {
    "id": "cram_exhaustion",
    "en": "Pre-Exam Sleep Debt — Late-night cramming leaving recall foggy on test morning",
    "ko": "전날 밤샘 피로 — 벼락치기로 수면이 부족해 시험 당일 뇌가 흐릿함",
    "zh": "考前通宵欠觉 — 临阵熬夜强背导致上场早上大脑发昏提取迟钝",
    "ja": "前日の徹夜疲労 — 一夜漬けの睡眠不足で試験当日の頭の回転が鈍っている",
    "de": "Lern-Schlafschuld — Spätes Pauken macht den Abruf am Prüfungsmorgen träge",
    "fr": "Dette de sommeil veille d’examen — Révisions nocturnes rendant l’esprit embrumé le matin",
    "es": "Deuda de sueño previa — Trasnochar repasando y llegar con niebla mental al examen",
    "pt": "Falta de sono pré-prova — Virar a noite decorando e chegar com névoa mental pela manhã"
  },
  {
    "id": "physical_rush",
    "en": "Fast Heart & Shallow Breath — Tight chest making simple wording look confusing",
    "ko": "신체 각성 과다 — 숨이 가쁘고 심장이 빨라 쉬운 지문도 눈에 안 들어옴",
    "zh": "心跳急促看字发虚 — 胸口紧喘不上气，导致原本简单的题干都看着像天书",
    "ja": "動悸・浅い呼吸 — 胸が苦しくて簡単な問題文まで意味が頭に入ってこない",
    "de": "Herzrasen & flacher Atem — Enge in der Brust lässt simple Sätze verwirrend wirken",
    "fr": "Cœur rapide & souffle court — Gorge nouée rendant même les consignes simples confuses",
    "es": "Pulso rápido y aire corto — Tensión física que hace confusos enunciados sencillos",
    "pt": "Batimento acelerado e fôlego curto — Tensão física confundindo enunciados simples"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Test Interference — Offload Worry on Paper & Run the 2-Pass Strategy",
      "D": "University of Chicago cognitive scientist Sian Beilock showed test anxiety steals working memory—not actual knowledge. Spending 5 minutes writing out worries before the test frees working memory and improves exam performance measurably.",
      "S": "\"My knowledge is already stored. My only job in the first 10 minutes is to harvest easy wins and let my brain warm up.\"",
      "L": [
        "Do a 3-minute expressive worry dump on scrap paper before entering the exam room.",
        "Use the 2-Pass Rule: flag any question taking >60 seconds on Pass 1 and return calmly on Pass 2.",
        "Do 2 long slow exhales before reading dense multi-step prompts."
      ]
    },
    "ko": {
      "T": "시험 불안 간섭 높음 — 5분 걱정 메모 방출과 2회독 풀이 전략을 즉시 쓰세요",
      "D": "시카고대 시안 베일록 연구에 따르면 시험 불안은 지식 부족이 아니라 작업기억을 갉아먹어 발생합니다. 시험 직전 5분간 걱정을 종이에 털어내고 쉬운 문제부터 푸는 2회독 전략이 실력 발휘를 즉시 회복시킵니다.",
      "S": "\"공부한 내용은 이미 머릿속에 있어. 처음 10분은 쉬운 문제만 먼저 챙겨 뇌를 워밍업하는 데 집중할게.\"",
      "L": [
        "시험 전 3분간 떠오르는 걱정을 연습장에 모두 적어 머릿속 작업기억을 비우세요.",
        "2회독 규칙: 1차 풀이에서 60초 넘게 막히는 문제는 표시만 하고 넘어간 뒤 2차에 푸세요.",
        "긴 지문을 읽기 전 길게 내쉬는 호흡 2회로 시야와 심박을 안정시키세요."
      ]
    },
    "zh": {
      "T": "考场记忆干扰大 — 进场先花几分钟纸上倒空焦虑 + 严格两轮答题法",
      "D": "芝加哥大学认知科学家 Sian Beilock 证实：考场怯场抢走的是工作记忆容量，而不是你根本没学会。考前花几分钟把担忧写到草稿纸上宣泄出去，再配合先易后难两遍做题，分数和清晰度会立竿见影回升。",
      "S": "“知识早就在我脑子里存稳了。开考头 10 分钟我只负责收割送分简单题，帮大脑温和热好身。”",
      "L": [
        "进考场前后用 3 分钟在草稿纸上尽情写下当前担忧，替工作记忆腾空内存。",
        "严格执行“两遍做题法”：第一遍凡是卡超 60 秒的题只做记号直接跳过，稳妥到第二遍再回攻。",
        "遇到密密麻麻的多步长题干前，先慢吐两口长气再从头逐句拆读。"
      ]
    },
    "ja": {
      "T": "本番干渉が強い状態 — 5分の心配書き出し＆2周解法戦略をすぐ使おう",
      "D": "シカゴ大学のS.ベイロック博士は、テスト不安が奪うのは知識ではなく「作業記憶の空き容量」だと証明しています。直前に不安を紙へ出し、第1周で難問を飛ばすだけで本来の実力が戻ります。",
      "S": "「勉強した知識はすでに頭に入っている。最初の10分は取れる問題だけを確実に拾って脳を温める時間。」",
      "L": [
        "試験前に3分間、今浮かんでいる不安を下書き用紙へ吐き出して作業記憶を空ける。",
        "2周ルール：1周目で60秒以上止まる問題には印だけ付けて次へ進み、2周目に落ち着いて解く。",
        "長文・複数条件の問題を読む前に、ゆっくり長く息を2回吐いて視野を広げる。"
      ]
    },
    "de": {
      "T": "Hohe Prüfungsstörung — Sorgen aufs Papier kippen & 2-Durchgangs-Strategie fahren",
      "D": "Kognitionsforscherin Sian Beilock zeigte: Prüfungsangst raubt Arbeitsgedächtnis – nicht echtes Wissen. 3–5 Minuten Sorgen notieren vorab plus erst die leichten Fragen sichern hebt die Leistung messbar.",
      "S": "„Mein Wissen ist bereits gespeichert. In den ersten 10 Minuten sammle ich nur sichere Punkte ein, bis mein Kopf warmgelaufen ist.“",
      "L": [
        "Mache vor Beginn 3 Minuten lang einen schnellen Sorgen-Dump auf Schmierpapier.",
        "2-Durchgangs-Regel: Alles über 60 Sekunden im 1. Durchgang nur markieren, im 2. ruhig lösen.",
        "Atme vor langen Textaufgaben zweimal ruhig lang aus."
      ]
    },
    "fr": {
      "T": "Forte interférence — Déchargez l’inquiétude sur papier & passez en 2 tours",
      "D": "Sian Beilock (Université de Chicago) a démontré que l’anxiété d’examen sature la mémoire de travail et non les acquis réels. Écrire ses craintes 3 à 5 min avant l’épreuve libère le rappel.",
      "S": "« Mes connaissances sont déjà en place. Mes 10 premières minutes servent juste à récolter les points faciles pour chauffer mon esprit. »",
      "L": [
        "Notez pendant 3 minutes vos inquiétudes sur un brouillon avant le début pour vider la RAM.",
        "Règle des 2 passages : marquez toute question bloquant >60 s au tour 1, traitez-la au tour 2.",
        "Expirez lentement deux fois avant les longs énoncés complexes."
      ]
    },
    "es": {
      "T": "Interferencia alta — Descarga el miedo en papel y usa la regla de 2 pasadas",
      "D": "Sian Beilock (U. de Chicago) demostró que la ansiedad roba memoria operativa, no conocimiento. Escribir tus miedos 5 min antes libera espacio mental y mejora el desempeño.",
      "S": "«El conocimiento ya está guardado. Mi único trabajo los primeros 10 minutos es recoger aciertos fáciles y calentar la mente.»",
      "L": [
        "Haz un vaciado expresivo de 3 minutos en papel borrador antes de entrar al examen.",
        "Usa la Regla de 2 Pasadas: marca cualquier pregunta de >60s en la Pasada 1 y vuelve sereno en la Pasada 2.",
        "Haz 2 exhalaciones largas antes de leer enunciados densos de varios pasos."
      ]
    },
    "pt": {
      "T": "Interferência alta — Despeje a preocupação no papel e aplique 2 passadas",
      "D": "A cientista cognitiva Sian Beilock mostrou que a ansiedade de prova sequestra memória operacional, não o conhecimento real. Escrever medos por 5 min antes da prova melhora o desempenho.",
      "S": "«O conteúdo já está guardado aqui. Meu único trabalho nos primeiros 10 minutos é garantir os acertos fáceis e aquecer o cérebro.»",
      "L": [
        "Faça um despejo rápido de 3 minutos num rascunho antes do início para esvaziar medos.",
        "Use a Regra das 2 Passadas: pule qualquer questão >60s na 1ª passada e volte com calma na 2ª.",
        "Solte o ar devagar 2 vezes antes de ler enunciados longos de várias etapas."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Exam Nerves — Lock In Your Pacing Checkpoints",
      "D": "Mild adrenaline sharpens focus. Checking the clock only every 25% of questions keeps your rhythm smooth without panic.",
      "S": "\"One tricky question never defines the whole exam—flag it and keep moving.\"",
      "L": [
        "Write 3 key checkpoint times on the corner of your scratch sheet.",
        "Read the final question sentence first so you know exactly what is being asked.",
        "Protect a full night of sleep the night before—sleep consolidates recall far better than midnight cramming."
      ]
    },
    "ko": {
      "T": "적당한 시험 긴장 — 구간별 시간 체크포인트만 잡아두면 안정됩니다",
      "D": "적당한 긴장은 집중력을 높여줍니다. 매 문제마다 시계를 보지 말고 전체의 25% 지점마다만 시간을 확인하면 페이스가 안정됩니다.",
      "S": "\"까다로운 한 문제가 시험 전체를 결정하지 않아. 표시해 두고 리듬을 지킬게.\"",
      "L": [
        "시험지 모서리에 25%·50%·75% 구간 목표 시간 3개만 적어 두세요.",
        "긴 문제는 마지막 질문 문장을 먼저 읽어 핵심 요구사항을 파악하세요.",
        "전날 밤샘 암기보다 충분한 수면이 기억 인출 속도를 훨씬 높여줍니다."
      ]
    },
    "zh": {
      "T": "中等考前微紧 — 定好 25% 进度看表节点就能稳住全局",
      "D": "微弱肾上腺素反而能提神醒脑。别做一题瞄一眼表，改成每推进约 25% 题量才看一次时间，考场节奏立刻变平稳。",
      "S": "“一道难题代表不了整张考卷——标上记号稳步继续往下走。”",
      "L": [
        "开卷顺手在草稿纸一角写下 25% / 50% / 75% 三个进度目标时刻。",
        "长题先看最后一句到底在问什么，再回去找条件信息。",
        "考前一晚宁可早睡保足整夜睡眠——睡眠整合记忆提取的效果远胜过半夜突击死背。"
      ]
    },
    "ja": {
      "T": "適度な試験緊張 — 25%ごとの時間チェックポイントを決めておこう",
      "D": "ほどよいアドレナリンは集中を研ぎ澄まします。1問ごとではなく全体の25%進むごとにだけ時計を見るようにするとペースが安定します。",
      "S": "「難しい1問が試験全体を決めるわけじゃない。印をつけてリズムを守り続けよう。」",
      "L": [
        "問題用紙の端に25%・50%・75%地点の目標時刻を3つだけメモしておく。",
        "長文問題はまず最後の問いかけ文を読んでから本文の条件を探しにいく。",
        "前夜は深夜の詰め込みより十分な睡眠を優先する（睡眠が記憶検索を整えます）。"
      ]
    },
    "de": {
      "T": "Mittlere Nervosität — Feste Tempo-Checkpoints setzen",
      "D": "Leichtes Adrenalin schärft die Aufmerksamkeit. Nur alle 25 % der Fragen auf die Uhr zu schauen hält deinen Rhythmus ruhig.",
      "S": "„Eine knifflige Aufgabe entscheidet nie die ganze Klausur – markieren und weiter im Takt.“",
      "L": [
        "Schreibe 3 Zeit-Checkpoints (25 %, 50 %, 75 %) in eine Ecke deines Schmierblatts.",
        "Lies bei langen Aufgaben zuerst den allerletzten Fragesatz.",
        "Schütze in der Nacht davor vollen Schlaf – Schlaf festigt Abruf viel besser als Nachtpauken."
      ]
    },
    "fr": {
      "T": "Trac modéré — Verrouillez vos jalons horaires tous les 25 %",
      "D": "Une légère adrénaline affûte la concentration. Regarder l’heure seulement tous les quarts d’épreuve stabilise aussitôt votre allure.",
      "S": "« Une question délicate ne résume jamais l’épreuve — je marque et je garde mon rythme. »",
      "L": [
        "Inscrivez 3 points de passage horaires (25 %, 50 %, 75 %) dans un coin du brouillon.",
        "Lisez d’abord la dernière phrase interrogative des longs énoncés.",
        "Protégez une nuit complète la veille : le sommeil consolide bien mieux que le bachotage tardif."
      ]
    },
    "es": {
      "T": "Nervios moderados — Marca puntos de control de ritmo",
      "D": "Una pizca de adrenalina afina la atención. Mirar el reloj solo cada 25 % de preguntas mantiene un flujo tranquilo.",
      "S": "«Una pregunta difícil jamás define todo el examen — la marco y sigo avanzando.»",
      "L": [
        "Anota 3 horarios de referencia (25 %, 50 %, 75 %) en la esquina del borrador.",
        "Lee primero la frase final de la pregunta para saber exactamente qué pide.",
        "Protege una noche entera de sueño la víspera — consolida mucho mejor que estudiar de madrugada."
      ]
    },
    "pt": {
      "T": "Nervosismo moderado — Marque pontos de checagem de ritmo",
      "D": "Adrenalina leve aguça o foco. Olhar o relógio apenas a cada 25 % da prova mantém o ritmo firme sem pânico.",
      "S": "«Uma questão difícil nunca define a prova inteira — eu marco para depois e sigo avançando.»",
      "L": [
        "Anote 3 horários de referência no canto do rascunho.",
        "Leia a última frase do enunciado primeiro para saber exatamente o que estão pedindo.",
        "Proteja uma noite completa de sono na véspera — o sono consolida memória muito melhor que madrugada."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Test Composure — Trust Your Preparation & Clean Execution",
      "D": "Your focus and pacing habits are strong. Keep breathing evenly and double-check only flagged items at the end.",
      "S": "\"Steady pace, clear reading, one question at a time.\"",
      "L": [
        "Start with a brisk 2-minute scan to spot familiar sections.",
        "Avoid changing your first instinct answer unless you spot a clear misread.",
        "Hydrate lightly and relax your jaw between sections."
      ]
    },
    "ko": {
      "T": "안정적인 시험 평정심 — 준비한 실력을 차분히 펼칠 상태입니다",
      "D": "시험 운영 감각과 평정심이 매우 좋습니다. 일정한 호흡을 유지하고 마지막에는 표시해 둔 문제만 침착하게 재확인하세요.",
      "S": "\"일정한 페이스, 정확한 읽기, 한 번에 딱 한 문제씩.\"",
      "L": [
        "시작 직후 2분간 전체 구성을 훑어 익숙한 파트부터 탄력을 붙이세요.",
        "명확한 오독을 발견한 경우가 아니면 첫 직관 답안을 무리하게 고치지 마세요.",
        "파트가 바뀔 때마다 턱과 어깨 힘을 툭 풀어 피로를 줄이세요."
      ]
    },
    "zh": {
      "T": "沉着稳定的考场状态 — 相信前期积累，干脆落地执行",
      "D": "你的考场专注度与节奏把控相当稳健。呼吸保持均匀，留到交卷前只重点复查之前打过记号的存疑题就好。",
      "S": "“稳住步频、审清字句，一次只专心拿下眼下这一题。”",
      "L": [
        "开卷先花 2 分钟快速通览全卷结构，从熟悉模块迅速建立手感。",
        "除非发现明显读漏条件或看反，否则别轻易推翻第一直觉选定答案。",
        "大板块切换间隙抿一小口水、顺便松一松咬紧的牙关。"
      ]
    },
    "ja": {
      "T": "安定した本番メンタル — 積み上げた力を信じて落ち着いて解こう",
      "D": "集中力と時間配分がとても安定しています。一定の呼吸を保ち、最後は印を付けた問題だけを冷静に見直しましょう。",
      "S": "「一定のペース、正確な読み取り、一度に目の前の1問だけに集中する。」",
      "L": [
        "開始直後の2分で全体構成をざっと眺め、得意なパートから勢いをつける。",
        "明確な読み間違いを見つけた場合以外は、最初の直感解答をむやみに変えない。",
        "セクションの切れ目で少量の水分を取り顎や肩の力を抜く。"
      ]
    },
    "de": {
      "T": "Ruhige Prüfungssicherheit — Vorbereitung vertrauen & sauber durchziehen",
      "D": "Fokus und Pacing sitzen stark. Atme gleichmäßig und prüfe am Ende gezielt nur noch markierte Fragen nach.",
      "S": "„Gleichmäßiges Tempo, genaues Lesen, eine Frage nach der anderen.“",
      "L": [
        "Verschaffe dir in den ersten 2 Minuten einen ruhigen Überblick für einen guten Einstieg.",
        "Ändere erste Antworten nur bei einem klar erkannten Lesefehler.",
        "Lockere zwischen Themenblöcken kurz Kiefer und Schultern und trinke einen Schluck Wasser."
      ]
    },
    "fr": {
      "T": "Sang-froid solide — Faites confiance à vos révisions",
      "D": "Votre gestion du temps et de l’attention est ferme. Respirez régulièrement et ne revérifiez à la fin que les questions marquées.",
      "S": "« Allure régulière, lecture précise, une seule question à la fois. »",
      "L": [
        "Parcourez rapidement l’ensemble en 2 minutes au départ pour repérer vos points forts.",
        "Ne modifiez votre première réponse qu’en cas d’erreur de lecture avérée.",
        "Hydratez-vous légèrement et détendez la mâchoire entre deux parties."
      ]
    },
    "es": {
      "T": "Compostura firme — Confía en tu preparación y ejecución limpia",
      "D": "Tu enfoque y ritmo están sólidos. Sigue respirando estable y revisa al final solo los ítems marcados.",
      "S": "«Ritmo parejo, lectura clara, una sola pregunta a la vez.»",
      "L": [
        "Dedica los primeros 2 minutos a un vistazo rápido para ubicar bloques familiares.",
        "No cambies tu primera respuesta salvo que detectes un error claro de lectura.",
        "Hidrátate ligeramente y relaja la mandíbula entre secciones."
      ]
    },
    "pt": {
      "T": "Compostura sólida — Confie na sua preparação e execute com clareza",
      "D": "Seu foco e controle de tempo estão firmes. Continue respirando tranquilo e revise no final apenas o que marcou.",
      "S": "«Ritmo constante, leitura precisa, uma questão por vez.»",
      "L": [
        "Comece com uma leitura rápida de 2 minutos para identificar partes familiares.",
        "Evite trocar a primeira resposta a menos que encontre erro claro de interpretação.",
        "Hidrate-se um pouco e relaxe o maxilar entre os blocos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_exam_anxiety_v1";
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
      window.gtag('event', "exam_anxiety_complete", {
        tool_slug: "exam-test-anxiety-cooldown",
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
      var shareUrl = "https://dopabrain.com/portal/tools/exam-test-anxiety-cooldown.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "exam-test-anxiety-cooldown",
        filename: "dopabrain-exam-test-anxiety-cooldown-card.png",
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
