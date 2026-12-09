/* Sunday Scaries & Monday Morning Cortisol 5-Min Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sunday Scaries & Monday Morning Cortisol 5-Min Reset | DopaBrain",
    "metaDesc": "Chest tightening at 4 PM Sunday as weekend freedom fades and Monday meetings loom? Offload anticipatory anxiety into 1 tiny Monday opener and reclaim your Sunday night locally.",
    "kicker": "WEEKLY ANTICIPATORY ANXIETY • SUNDAY SCARIES 5-MIN RESET",
    "heroTitle": "Sunday Scaries & Monday Morning Cortisol 5-Min Reset",
    "heroLead": "Chest tightening at 4 PM Sunday as weekend freedom fades and Monday meetings loom? Offload anticipatory anxiety into 1 tiny Monday opener and reclaim your Sunday night locally.",
    "chip1": "5 Sunday Triggers",
    "chip2": "1-Task Monday Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SUNDAY ANTICIPATORY-ANXIETY SIGNALS (1 = PEACEFUL, 5 = DREADING MONDAY)",
    "step1Title": "How intensely is Monday morning ruining the actual Sunday evening you still have?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE tiny 10-minute starter task I will do first at 9 AM Monday (100% local):",
    "ctaBtn": "Reset My Sunday Scaries in 5 Min",
    "resultBadge": "STEP 2 • YOUR SUNDAY NIGHT CALM & MONDAY OPENER",
    "noteTitle": "My 9 AM Monday 10-Min Opener",
    "meterLabel": "Sunday Peace & Clarity",
    "scriptTitle": "Anti-Dread Reframe (Separate Today’s Rest From Tomorrow’s Tasks)",
    "stepsTitle": "3 Evidence-Based Moves to Dissolve Sunday Scaries",
    "stickyTitle": "See which life axis is fueling your weekly Sunday dread",
    "stickySub": "Free 2-min 5-axis Stress Check",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "일요일 밤 월요병(Sunday Scaries) & 코르티솔 5분 리셋 | DopaBrain",
    "metaDesc": "일요일 오후부터 치밀어 오르는 월요병 예기불안을 첫 10분 앵커와 5분 루틴으로 부드럽게 녹입니다.",
    "kicker": "주간 예기불안 심리 · 일요일 밤 월요병(Sunday Scaries) & 월요일 코르티솔 5분 리셋",
    "heroTitle": "일요일 밤 월요병(Sunday Scaries) & 코르티솔 5분 리셋",
    "heroLead": "일요일 오후부터 치밀어 오르는 월요병 예기불안을 첫 10분 앵커와 5분 루틴으로 부드럽게 녹입니다.",
    "chip1": "5가지 월요병 신호",
    "chip2": "월요일 첫 10분 앵커",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 일요일 오후·밤의 월요병 예기불안 점검 (1 = 평온, 5 = 숨막힘)",
    "step1Title": "아직 오지도 않은 월요일 아침이 지금 남아 있는 소중한 일요일 저녁을 얼마나 망치고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 월요일 오전 9시 출근해서 딱 10분만 먼저 할 아주 작은 첫 행동 1가지 (100% 로컬):",
    "ctaBtn": "월요병 5분 리셋 프로토콜 보기",
    "resultBadge": "2단계 • 일요일 밤 회복 & 월요일 부드러운 시동 플랜",
    "noteTitle": "월요일 오전 9시 첫 10분 행동",
    "meterLabel": "일요일 저녁 평온 지수",
    "scriptTitle": "일요일 저녁을 되찾는 1문장 리프레임",
    "stepsTitle": "일요일 밤 예기불안을 녹이는 3단계 심리 루틴",
    "stickyTitle": "매주 일요일 밤 월요병 불안을 키우는 핵심 원인을 확인해 볼까요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "back": "← 200 个心理健康实验室",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 本地自测（1 = 平静稳定，5 = 冲动/高压）",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "inputLabel": "可选：写下 1 句你此刻想守住的冷静原则（100% 本地保存，不上传）：",
    "ctaBtn": "生成我的本地冷静方案",
    "resultBadge": "第 2 步 • 您的专属行为心理学重置方案",
    "noteTitle": "我的个人冷静锚点",
    "meterLabel": "当下情绪稳定指数",
    "scriptTitle": "可直接复制的冷静原则 / 边界话术",
    "stepsTitle": "立即生效的 3 步行为重置行动",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类行为心理学自我反思工作区，不构成金融投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制冷静话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "stickyTitle": "想做一次 2 分钟免费深度心理自测？",
    "stickySub": "免登录 · 100% 浏览器本地隐私",
    "stickyBtn": "免费体验 →",
    "title": "周日晚间“周一恐惧症”与皮质醇 5 分钟重置 | DopaBrain",
    "heroTitle": "周日晚间“周一恐惧症”与皮质醇 5 分钟重置",
    "heroLead": "周日下午就开始焦虑周一工作？用“周一首个10分钟任务”关闭未完成焦虑，找回周日平静。",
    "metaDesc": "周日下午就开始焦虑周一工作？用“周一首个10分钟任务”关闭未完成焦虑，找回周日平静。"
  },
  "ja": {
    "back": "← 全200ウェルネスラボ",
    "skip": "ツール本文へスキップ",
    "langLabel": "言語：",
    "chip3": "100% ローカル非公開",
    "step1Badge": "STEP 1 • 現在の状態をチェック（1 = 落ち着いている、5 = 強い衝動）",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今守りたい自分の冷静ルールを1行メモ（100%ローカル保存）：",
    "ctaBtn": "自分専用のリセットプランを作成",
    "resultBadge": "STEP 2 • 行動心理学リセットプロトコル",
    "noteTitle": "自分の冷静メモ",
    "meterLabel": "現在の落ち着き・安定指数",
    "scriptTitle": "すぐ使える冷静フレーズ・境界スクリプト",
    "stepsTitle": "今すぐ実行できる3ステップ行動リセット",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的の行動心理学セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "stickyTitle": "2分で終わる無料セルフチェックも試しませんか？",
    "stickySub": "登録不要・100%ブラウザローカル",
    "stickyBtn": "無料で開く →",
    "title": "サザエさん症候群（日曜夜の憂鬱）＆月曜コルチゾール5分リセット | DopaBrain",
    "heroTitle": "サザエさん症候群（日曜夜の憂鬱）＆月曜コルチゾール5分リセット",
    "heroLead": "日曜夕方からの予期不安を「月曜朝の最初の10分タスク」で鎮め、日曜夜の休息を取り戻します。",
    "metaDesc": "日曜夕方からの予期不安を「月曜朝の最初の10分タスク」で鎮め、日曜夜の休息を取り戻します。"
  },
  "es": {
    "back": "← Los 200 Laboratorios",
    "skip": "Ir a la herramienta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASO 1 • EVALÚA TUS SEÑALES ACTUALES (1 = CALMA, 5 = INTENSO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: Mi regla personal de calma para hoy (100 % local):",
    "ctaBtn": "Ver mi plan de calma local",
    "resultBadge": "PASO 2 • TU PROTOCOLO CONDUCTUAL DE CALMA",
    "noteTitle": "Mi ancla personal",
    "meterLabel": "Índice de claridad y calma",
    "scriptTitle": "Frase de calma lista para copiar",
    "stepsTitle": "3 pasos prácticos para recuperar el equilibrio",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Nota editorial:",
    "discText": "Herramienta educativa de autorreflexión psicológica; no es asesoramiento financiero ni diagnóstico médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "stickyTitle": "¿Quieres hacer tu chequeo gratuito de 2 minutos?",
    "stickySub": "Sin registro · 100 % local",
    "stickyBtn": "Abrir gratis →",
    "title": "Reset de 5 Min para la Ansiedad del Domingo (Sunday Scaries) | DopaBrain",
    "heroTitle": "Reset de 5 Min para la Ansiedad del Domingo (Sunday Scaries)",
    "heroLead": "Disuelve el agobio anticipatorio del lunes con una micro-tarea de 10 minutos localmente.",
    "metaDesc": "Disuelve el agobio anticipatorio del lunes con una micro-tarea de 10 minutos localmente."
  },
  "pt": {
    "back": "← Todos os 200 Laboratórios",
    "skip": "Ir para a ferramenta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS ATUAIS (1 = CALMO, 5 = INTENSO)",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador local; nenhum dado pessoal é enviado.",
    "inputLabel": "Opcional: Minha regra pessoal de calma para hoje (100 % local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO COMPORTAMENTAL",
    "noteTitle": "Minha âncora pessoal",
    "meterLabel": "Índice de clareza e calma",
    "scriptTitle": "Frase pronta para copiar",
    "stepsTitle": "3 passos práticos para retomar o equilíbrio",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "stickyTitle": "Quer fazer seu check-up gratuito de 2 minutos?",
    "stickySub": "Sem cadastro · 100 % local",
    "stickyBtn": "Abrir grátis →",
    "title": "Reset de 5 Min para a Ansiedade de Domingo à Noite | DopaBrain",
    "heroTitle": "Reset de 5 Min para a Ansiedade de Domingo à Noite",
    "heroLead": "Desarme o aperto no peito pré-segunda com uma tarefa de abertura de 10 minutos localmente.",
    "metaDesc": "Desarme o aperto no peito pré-segunda com uma tarefa de abertura de 10 minutos localmente."
  },
  "de": {
    "back": "← Alle 200 Wellness-Labs",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULS-SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "inputLabel": "Optional: Meine persönliche Regel für heute (100 % lokal im Browser):",
    "ctaBtn": "Meinen persönlichen Reset-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER RESET",
    "noteTitle": "Mein persönlicher Anker",
    "meterLabel": "Aktueller Ruhe- & Klarheits-Index",
    "scriptTitle": "Sofort nutzbares Ruhe- & Grenzen-Skript",
    "stepsTitle": "3 evidenzbasierte Schritte für sofortige Entlastung",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt weder Finanzberatung noch medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "stickyTitle": "Möchtest du deinen kostenlosen 2-Minuten-Check starten?",
    "stickySub": "Ohne Anmeldung · 100 % lokal",
    "stickyBtn": "Gratis öffnen →",
    "title": "5-Min-Reset gegen Sunday Scaries & Montags-Cortisol | DopaBrain",
    "heroTitle": "5-Min-Reset gegen Sunday Scaries & Montags-Cortisol",
    "heroLead": "Löse sonntägliche Vorab-Anspannung mit einer kleinen 10-Minuten-Montagsaufgabe lokal.",
    "metaDesc": "Löse sonntägliche Vorab-Anspannung mit einer kleinen 10-Minuten-Montagsaufgabe lokal."
  },
  "fr": {
    "back": "← Les 200 Labos Bien-Être",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100 % Local & Privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS SIGNAUX ACTUELS (1 = CALME, 5 = INTENSE)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "inputLabel": "Optionnel : Ma règle calme personnelle à garder en tête (100 % local) :",
    "ctaBtn": "Générer mon protocole de reset",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL CALME",
    "noteTitle": "Mon ancre personnelle",
    "meterLabel": "Indice de calme et clarté",
    "scriptTitle": "Phrase calme prête à copier",
    "stepsTitle": "3 actions concrètes pour retrouver le contrôle",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, ni conseil financier ni diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "stickyTitle": "Envie de faire votre bilan gratuit en 2 minutes ?",
    "stickySub": "Sans inscription · 100 % local",
    "stickyBtn": "Ouvrir →",
    "title": "Reset 5 Min Anti-Blues du Dimanche Soir (Sunday Scaries) | DopaBrain",
    "heroTitle": "Reset 5 Min Anti-Blues du Dimanche Soir (Sunday Scaries)",
    "heroLead": "Apaisez l’angoisse du lundi avec une micro-tâche d’ouverture de 10 minutes en local.",
    "metaDesc": "Apaisez l’angoisse du lundi avec une micro-tâche d’ouverture de 10 minutes en local."
  },
  "ru": {
    "back": "← Все 200 практик",
    "skip": "Перейти к инструменту",
    "langLabel": "Язык:",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ ТЕКУЩИЕ СИГНАЛЫ (1 = СПОКОЙНО, 5 = СИЛЬНО)",
    "step1Sub": "Все ответы остаются на 100% в вашем локальном браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: моё личное правило спокойствия на сегодня (100% локально):",
    "ctaBtn": "Собрать мой план перезагрузки",
    "resultBadge": "ШАГ 2 • ВАШ ПОВЕДЕНЧЕСКИЙ ПРОТОКОЛ",
    "noteTitle": "Мой личный ориентир",
    "meterLabel": "Индекс спокойствия и ясности",
    "scriptTitle": "Готовая фраза для копирования",
    "stepsTitle": "3 практических шага для восстановления баланса",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не финансовый совет и не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "stickyTitle": "Хотите пройти бесплатную 2-минутную проверку?",
    "stickySub": "Без регистрации · 100% локально",
    "stickyBtn": "Открыть →",
    "title": "5-минутный сброс воскресной тревоги перед понедельником | DopaBrain",
    "heroTitle": "5-минутный сброс воскресной тревоги перед понедельником",
    "heroLead": "Снимите предвкушающий стресс воскресного вечера с помощью одной 10-минутной задачи локально.",
    "metaDesc": "Снимите предвкушающий стресс воскресного вечера с помощью одной 10-минутной задачи локально."
  },
  "hi": {
    "back": "← सभी 200 वेलनेस लैब",
    "skip": "टूल पर जाएँ",
    "langLabel": "भाषा:",
    "chip3": "100% लोकल प्राइवेट",
    "step1Badge": "चरण 1 • अपने वर्तमान संकेत जाँचें (1 = शांत, 5 = तीव्र)",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं भेजा जाता।",
    "inputLabel": "वैकल्पिक: आज के लिए मेरा एक शांत नियम (100% लोकल):",
    "ctaBtn": "मेरा शांत रीसेट प्लान बनाएं",
    "resultBadge": "चरण 2 • आपका व्यवहार मनोविज्ञान प्रोटोकॉल",
    "noteTitle": "मेरा व्यक्तिगत नियम",
    "meterLabel": "स्थिरता और स्पष्टता सूचकांक",
    "scriptTitle": "तुरंत कॉपी करने योग्य शांत स्क्रिप्ट",
    "stepsTitle": "संतुलन वापस पाने के 3 व्यावहारिक कदम",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह केवल शैक्षिक आत्म-चिंतन उपकरण है—वित्तीय सलाह या चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "stickyTitle": "मुफ़्त 2-मिनट चेक आज़माना चाहते हैं?",
    "stickySub": "बिना लॉगिन · 100% लोकल",
    "stickyBtn": "मुफ़्त खोलें →",
    "title": "संडे स्केरीज़ और मंडे कॉर्टिसोल 5-मिनट रीसेट | DopaBrain",
    "heroTitle": "संडे स्केरीज़ और मंडे कॉर्टिसोल 5-मिनट रीसेट",
    "heroLead": "रविवार शाम की घबराहट को सोमवार के पहले 10-मिनट कार्य के साथ लोकल शांत करें।",
    "metaDesc": "रविवार शाम की घबराहट को सोमवार के पहले 10-मिनट कार्य के साथ लोकल शांत करें।"
  },
  "id": {
    "back": "← Semua 200 Wellness Lab",
    "skip": "Lompat ke alat",
    "langLabel": "Bahasa:",
    "chip3": "100% Privat Lokal",
    "step1Badge": "LANGKAH 1 • CEK SINYAL SAAT INI (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "inputLabel": "Opsional: Satu aturan tenang pribadi hari ini (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resultBadge": "LANGKAH 2 • PROTOKOL PSIKOLOGI PERILAKU ANDA",
    "noteTitle": "Jangkar Pribadi Saya",
    "meterLabel": "Indeks Ketenangan & Kejernihan",
    "scriptTitle": "Kalimat Batasan Siap Salin",
    "stepsTitle": "3 Langkah Praktis Memulihkan Ketenangan",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri psikologi perilaku edukatif—bukan saran finansial atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "stickyTitle": "Ingin cek profil lengkap gratis 2 menit?",
    "stickySub": "Tanpa login · 100% lokal",
    "stickyBtn": "Buka Gratis →",
    "title": "Reset 5 Menit Sunday Scaries & Cemas Hari Senin | DopaBrain",
    "heroTitle": "Reset 5 Menit Sunday Scaries & Cemas Hari Senin",
    "heroLead": "Redakan cemas Minggu malam dengan satu tugas pembuka 10 menit secara lokal.",
    "metaDesc": "Redakan cemas Minggu malam dengan satu tugas pembuka 10 menit secara lokal."
  },
  "tr": {
    "back": "← Tüm 200 Wellness Lab",
    "skip": "Araca geç",
    "langLabel": "Dil:",
    "chip3": "%100 Yerel Gizli",
    "step1Badge": "ADIM 1 • GÜNCEL SİNYALLERİ KONTROL ET (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Bugün koruyacağım sakinlik kuralı (%100 yerel):",
    "ctaBtn": "Sakinleşme Planımı Oluştur",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLEŞME PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Çapam",
    "meterLabel": "Sakinlik ve Netlik İndeksi",
    "scriptTitle": "Kopyalanabilir Sakinlik Mesajı",
    "stepsTitle": "Dengeyi Geri Kazanmak İçin 3 Adım",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici bir davranış psikolojisi öz-yansıtma aracıdır; yatırım tavsiyesi veya tıbbi tanı değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "stickyTitle": "Ücretsiz 2 dakikalık kontrolü denemek ister misiniz?",
    "stickySub": "Üyelik yok · %100 yerel",
    "stickyBtn": "Ücretsiz Aç →",
    "title": "Pazar Sendromu & Pazartesi Kortizolü 5 Dk Reset | DopaBrain",
    "heroTitle": "Pazar Sendromu & Pazartesi Kortizolü 5 Dk Reset",
    "heroLead": "Pazar akşamı kaygısını tek bir 10 dakikalık Pazartesi açılış göreviyle yerel olarak azaltın.",
    "metaDesc": "Pazar akşamı kaygısını tek bir 10 dakikalık Pazartesi açılış göreviyle yerel olarak azaltın."
  }
};
  var AXES = [
    {
      "id": "4pm_drop",
      "en": "4 PM Mood Drop — Feeling a sudden heaviness as daylight fades on Sunday afternoon",
      "ko": "오후 4시 기분 급락 — 일요일 해가 기울기 시작하면 갑자기 명치가 답답해짐",
      "zh": "周日下午 4 点情绪骤降 — 太阳一落山胸口就开始莫名发闷",
      "ja": "日曜16時の気分急落 — 夕方になると急に胸が重くなる",
      "es": "Bajón de las 16:00 — Sentir una pesadez repentina al caer la luz del domingo",
      "pt": "Queda das 16h — Sentir um peso súbito quando a luz de domingo vai caindo",
      "de": "16-Uhr-Stimmungstief — Am späten Sonntagnachmittag wird die Brust eng",
      "fr": "Chute de 16h le dimanche — Poids sur la poitrine dès que le jour baisse"
    },
    {
      "id": "inbox_fear",
      "en": "Unopened-Inbox Dread — Worrying about vague Monday tasks without having them written down",
      "ko": "미확인 업무 불안 — 구체적으로 적지 않은 월요일 할 일들이 머릿속에서 거대하게 부풀어 오름",
      "zh": "未打开收件箱恐惧 — 没写下来的周一待办在脑中无限膨胀",
      "ja": "未確認タスク不安 — 書き出していない月曜の仕事が頭の中で巨大化する",
      "es": "Miedo a la bandeja cerrada — Preocuparte por tareas vagas del lunes sin haberlas anotado",
      "pt": "Medo da caixa de entrada — Preocupar-se com tarefas vagas da segunda sem colocá-las no papel",
      "de": "Posteingang-Furcht — Unklare Montagsaufgaben blähen sich im Kopf riesig auf",
      "fr": "Peur de la boîte mail — Tâches floues du lundi qui gonflent dans la tête"
    },
    {
      "id": "weekend_guilt",
      "en": "\"Wasted Weekend\" Guilt — Feeling stressed that you didn’t rest or accomplish \"enough\"",
      "ko": "주말 허무감 — \"주말에 제대로 쉬지도, 생산적으로 보내지도 못했다\"는 자책감",
      "zh": "“周末虚度”内疚 — 总觉得既没好好休息又没搞出什么成果",
      "ja": "「週末を無駄にした」罪悪感 — 十分休めず成果もなかったと責めてしまう",
      "es": "Culpa de \"fin de semana perdido\" — Estresarte por sentir que no descansaste o lograste \"lo suficiente\"",
      "pt": "Culpa do \"fim de semana perdido\" — Estressar por achar que não descansou nem produziu \"o bastante\"",
      "de": "„Verschwendetes Wochenende“-Schuld — Gefühl, nicht genug erholt oder geschafft zu haben",
      "fr": "Culpabilité du week-end — Impression de ne pas avoir assez profité ou reposé"
    },
    {
      "id": "sunday_insomnia",
      "en": "Sunday Night Insomnia — Tossing and turning specifically on Sunday night before the alarm",
      "ko": "일요일 불면 — 평일엔 잘 자다가 유독 일요일 밤에만 잠이 안 오고 새벽에 깸",
      "zh": "周日专属失眠 — 平时睡得不错，偏偏周日晚上翻来覆去睡不着",
      "ja": "日曜限定の不眠 — 平日は眠れるのに日曜夜だけ寝つけず早朝に起きる",
      "es": "Insomnio del domingo — Dar vueltas en la cama justo la noche previa a la alarma del lunes",
      "pt": "Insônia de domingo — Rolar na cama especificamente na noite anterior ao alarme de segunda",
      "de": "Sonntags-Schlaflosigkeit — Ausgerechnet vor Montag lange wachliegen",
      "fr": "Insomnie du dimanche — Tourner dans le lit uniquement la veille du lundi"
    },
    {
      "id": "monday_cliff",
      "en": "Zero Monday Pleasure — Treating Monday as pure punishment with nothing small to look forward to",
      "ko": "월요일 즐거움 0% — 월요일에 기대할 작은 보상 하나 없이 순수한 고행으로만 느껴짐",
      "zh": "周一快乐值为零 — 把周一当成纯粹受罚，没有任何小盼头",
      "ja": "月曜の楽しみゼロ — 月曜に小さなご褒美がなく苦行にしか思えない",
      "es": "Cero disfrute el lunes — Tratar el lunes como puro castigo sin nada pequeño que esperar",
      "pt": "Zero prazer na segunda — Tratar a segunda como castigo puro sem nada bom previsto",
      "de": "Null Montagsfreude — Montag wirkt wie reine Pflicht ohne kleinen Lichtblick",
      "fr": "Zéro plaisir le lundi — Voir le lundi comme une punition sans rien à attendre"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Sunday Scaries — Park Monday on 1 Sticky Note & Claim a Warm Sunday Treat",
      "enD": "Anticipatory anxiety spikes because your brain tries to solve an undefined Monday inside a dark bedroom. Writing down just the FIRST 10-minute task closes the Zeigarnik open loop so you can actually rest.",
      "enS": "\"Monday is handled by tomorrow’s rested me starting with one 10-minute task. Tonight still belongs 100% to Sunday.\"",
      "enL": [
        "Write ONLY your first 10-minute Monday opener on paper—then forbid yourself from checking work email.",
        "Schedule one tiny Monday pleasure (favorite iced latte, warm lunch, or favorite playlist).",
        "Take a warm shower and dim lights 45 minutes early to offset Sunday insomnia."
      ],
      "koT": "강한 월요병 예기불안 — 월요일 할 일 1줄만 종이에 덜어 내고 오늘 저녁 작은 즐거움을 여세요",
      "koD": "예기불안은 정체불명의 월요일 전체를 머릿속에서 한꺼번에 해결하려 할 때 폭주합니다. 월요일 아침 첫 10분 행동 1줄만 종이에 적어 두면 뇌의 미완료 루프(자이가르닉 효과)가 닫히며 긴장이 급격히 내려갑니다.",
      "koS": "\"월요일은 내일 잘 쉰 내가 첫 10분 행동 하나로 풀면 된다. 지금 이 저녁은 100% 나의 일요일이다.\"",
      "koL": [
        "종이에 월요일 오전 첫 10분 행동 1줄만 적어 두고 업무 메일 확인을 금지하세요.",
        "월요일에 즐길 작은 보상 1개(좋아하는 커피·점심·플레이리스트)를 미리 예약하세요.",
        "일요일 불면을 막기 위해 따뜻한 샤워 후 평소보다 45분 일찍 조명을 낮추세요."
      ],
      "zhT": "明显周一恐惧症 — 只写 1 行“周一首个 10 分钟微任务”立刻夺回周日晚",
      "zhD": "预期焦虑飙升是因为大脑试图在周日晚上的卧室里一口气解决模糊的整个周一。在纸上只写“周一早 9 点第 1 个 10 分钟小动作”，立刻关闭蔡格尼克未完成焦虑。",
      "zhS": "“周一交给明天睡饱的我，从 1 个 10 分钟微任务轻松开局。今晚百分之百依然属于我的周日。”",
      "zhL": [
        "在纸上只写周一上午第一个 10 分钟开场小动作——随后禁止查看工作邮件。",
        "提前给明天周一安排 1 件小确幸（喜欢的拿铁、暖心午餐或歌单）。",
        "洗个热水澡，比平时提前 45 分钟调暗灯光预防周日失眠。"
      ],
      "jaT": "強いサザエさん症候群 — 「月曜最初の10分タスク」1行だけ紙に出し日曜夜を取り戻しましょう",
      "jaD": "予期不安は曖昧な月曜全体を頭の中で抱え込むツァイガルニク効果で膨らみます。最初の10分行動を1行書くだけで脳の緊張は一気に下がります。",
      "jaS": "「月曜は明日よく眠った自分が最初の10分タスクから始める。今夜はまだ100%私の日曜日。」",
      "jaL": [
        "紙に月曜9時の最初の10分行動だけ1行書き、仕事メール確認は禁止します。",
        "月曜に楽しむ小さなご褒美（お気に入りのコーヒー・ランチ・音楽）を1つ予約しましょう。",
        "日曜不眠を防ぐため温かいシャワーのあと普段より45分早く照明を落とします。"
      ],
      "esT": "Fuerte ansiedad dominical — Estaciona el lunes en 1 nota y regálate algo cálido",
      "esD": "La ansiedad anticipatoria sube porque tu cerebro intenta resolver un lunes indefinido a oscuras. Anotar solo la PRIMERA tarea de 10 minutos cierra el bucle abierto de Zeigarnik.",
      "esS": "\"El lunes lo resolverá mi yo descansado empezando con una sola tarea de 10 minutos. Esta noche todavía pertenece al 100% al domingo.\"",
      "esL": [
        "Anota en papel SOLO tu primer paso de 10 minutos para el lunes y prohíbete abrir el correo.",
        "Agenda un pequeño gusto el lunes (tu café favorito, almuerzo rico o buena lista musical).",
        "Toma una ducha tibia y atenúa luces 45 minutos antes para frenar el insomnio dominical."
      ],
      "ptT": "Forte tensão de domingo — Estacione a segunda em 1 papel e crie um agrado hoje",
      "ptD": "A ansiedade antecipatória dispara porque o cérebro tenta resolver uma segunda indefinida no escuro. Anotar só a PRIMEIRA tarefa de 10 minutos fecha o ciclo aberto.",
      "ptS": "\"A segunda será resolvida pelo meu eu descansado começando com uma tarefa de 10 minutos. Hoje à noite ainda pertence 100% ao domingo.\"",
      "ptL": [
        "Anote no papel APENAS seu primeiro bloco de 10 minutos de segunda e não abra e-mail de trabalho.",
        "Agende um pequeno prazer para amanhã (café especial, almoço gostoso ou playlist favorita).",
        "Tome banho morno e reduza as luzes 45 minutos mais cedo para evitar insônia."
      ],
      "deT": "Starke Sunday Scaries — Nur 1 Montags-Startaufgabe (10 Min) notieren & Abend zurückholen",
      "deD": "Der Zeigarnik-Effekt hält undefinierte Montags-Sorgen aktiv. Sobald du exakt EINE 10-Minuten-Startaufgabe auf Papier parkst, entspannt das Gehirn spürbar.",
      "deS": "„Montag löst morgen mein ausgeruhtes Ich mit einer 10-Minuten-Aufgabe. Heute Abend gehört noch zu 100 % dem Sonntag.“",
      "deL": [
        "Schreibe NUR deine erste 10-Minuten-Aufgabe für Montag 9 Uhr auf – dann keine Job-Mails mehr.",
        "Plane für Montag eine kleine Freude ein (Lieblingskaffee, gutes Mittagessen, Playlist).",
        "Dusche warm und dimme das Licht 45 Minuten früher gegen Sonntags-Schlaflosigkeit."
      ],
      "frT": "Fort blues du dimanche soir — Notez 1 micro-tâche de 10 min et reprenez votre soirée",
      "frD": "L’effet Zeigarnik fait tourner un lundi flou en boucle. Écrire sur papier la TOUTE PREMIÈRE tâche de 10 minutes ferme la boucle et libère votre soirée.",
      "frS": "« Lundi sera géré demain par un moi reposé avec une tâche de 10 minutes. Ce soir appartient encore à 100 % au dimanche. »",
      "frL": [
        "Notez UNIQUEMENT votre première action de 10 minutes à 9h lundi — zéro mail pro ensuite.",
        "Prévoyez un petit plaisir lundi (café favori, bon déjeuner ou playlist).",
        "Prenez une douche chaude et tamisez les lumières 45 min plus tôt."
      ]
    },
    "mid": {
      "enT": "Moderate Sunday Tension — Smooth the Transition With a 15-Min Reset",
      "enD": "A tiny bit of Sunday evening friction is normal. Laying out clothes/keys and one calm ritual removes Monday morning chaos.",
      "enS": "\"A calm 15-minute prep gives me a peaceful evening AND a smooth Monday morning.\"",
      "enL": [
        "Prep tomorrow’s outfit, bag, or coffee setup in 5 minutes.",
        "Enjoy a genuinely cozy Sunday night ritual (film, tea, stretch).",
        "Keep Monday’s first hour meeting-light whenever possible."
      ],
      "koT": "중간 월요병 긴장 — 15분 사전 준비로 월요일 진입 마찰을 낮추세요",
      "koD": "일요일 저녁의 약간의 긴장은 자연스럽습니다. 15분만 미리 준비해 두면 월요일 아침의 급한 코르티솔 급등을 막을 수 있습니다.",
      "koS": "\"15분의 가벼운 준비가 편안한 일요일 밤과 부드러운 월요일 아침을 동시에 선물한다.\"",
      "koL": [
        "내일 입을 옷·가방·커피 준비만 5분 만에 끝내 두세요.",
        "차 한 잔·좋아하는 영화 등 일요일 밤만의 포근한 루틴을 즐기세요.",
        "가능하다면 월요일 첫 1시간은 가벼운 워밍업으로 시작하세요."
      ],
      "zhT": "中度周日紧绷 — 用 15 分钟轻柔准备抹平周一早高峰摩擦",
      "zhD": "一点周日晚上的紧绷很正常，花 15 分钟备好衣物钥匙就能消除明早皮质醇飙升。",
      "zhS": "“15 分钟轻松准备，同时换来安稳的周日晚和丝滑的周一早。”",
      "zhL": [
        "5 分钟备好明天衣服、包或咖啡器具。",
        "享受一个真正温暖治愈的周日晚仪式（好茶、电影或拉伸）。",
        "尽量让周一第一小时保持低会议、轻启动节奏。"
      ],
      "jaT": "中程度の日曜緊張 — 15分の軽い準備で月曜朝の摩擦を減らしましょう",
      "jaD": "少しの緊張は自然です。服や鍵だけ15分で整えておくと月曜朝の急なストレスを防げます。",
      "jaS": "「15分の穏やかな準備が、心地よい日曜夜と滑らかな月曜朝を両方くれる。」",
      "jaL": [
        "明日の服・バッグ・コーヒー準備だけ5分で済ませておきます。",
        "温かいお茶や映画など日曜夜らしいほっとする時間を楽しんでください。",
        "可能なら月曜の最初の1時間は軽めのウォームアップにしましょう。"
      ],
      "esT": "Tensión dominical moderada — Suaviza el paso con un reinicio de 15 minutos",
      "esD": "Un poco de fricción el domingo por la tarde es normal. Dejar lista ropa/llaves quita el caos del lunes por la mañana.",
      "esS": "\"Una preparación tranquila de 15 minutos me regala una noche en paz Y un lunes fluido.\"",
      "esL": [
        "Prepara en 5 minutos la ropa, bolso o café de mañana.",
        "Disfruta un ritual acogedor real esta noche (película, té, estiramientos).",
        "Deja la primera hora del lunes ligera de reuniones si te es posible."
      ],
      "ptT": "Tensão moderada de domingo — Suavize a transição com 15 minutos de preparo",
      "ptD": "Um leve atrito no fim do domingo é normal. Separar roupa/chaves e ter um ritual calmo elimina o caos da manhã de segunda.",
      "ptS": "\"Um preparo calmo de 15 minutos me garante uma noite serena E uma manhã tranquila na segunda.\"",
      "ptL": [
        "Separe em 5 minutos a roupa, mochila ou preparo do café de amanhã.",
        "Aproveite um ritual aconchegante hoje à noite (filme, chá, alongamento).",
        "Sempre que possível, mantenha a primeira hora da segunda sem reuniões."
      ],
      "deT": "Moderate Sonntags-Anspannung — 15-Min-Vorbereitung für einen weichen Start",
      "deD": "Ein wenig Spannung ist normal. 15 Minuten Vorbereitung nehmen dem Montagmorgen die Schärfe.",
      "deS": "„15 ruhige Minuten Vorbereitung schenken mir einen friedlichen Abend und leichten Start.“",
      "deL": [
        "Lege Kleidung, Tasche oder Kaffee-Setup in 5 Minuten bereit.",
        "Genieße ein gemütliches Sonntagsritual (Tee, Film, kurzes Dehnen).",
        "Halte die erste Montagsstunde wenn möglich meeting-leicht."
      ],
      "frT": "Tension modérée — 15 minutes de préparation douce pour lisser lundi matin",
      "frD": "Une légère appréhension est normale : préparer l’essentiel en 15 min évite le rush du matin.",
      "frS": "« 15 minutes de préparation calme m’offrent une belle soirée et un lundi fluide. »",
      "frL": [
        "Préparez tenue, sac ou café en 5 minutes.",
        "Savourez un vrai rituel cocon ce dimanche soir (thé, film, étirements).",
        "Gardez si possible la première heure de lundi légère en réunions."
      ]
    },
    "high": {
      "enT": "Peaceful Sunday Energy — Rested & Ready at Your Own Pace",
      "enD": "You have separated weekend recovery from weekday pressure cleanly. Carry that steady rhythm into Monday.",
      "enS": "\"I enter the week rested, clear, and one calm step at a time.\"",
      "enL": [
        "Savor the rest of your Sunday evening guilt-free.",
        "Start Monday with water, sunlight, and your single opener task.",
        "Protect one small evening pocket mid-week too."
      ],
      "koT": "평온한 일요일 에너지 — 여유롭게 한 주를 맞이할 준비 완료",
      "koD": "주말의 회복과 평일의 압박을 건강하게 분리해 두었습니다. 이 차분한 리듬 그대로 월요일을 맞이하세요.",
      "koS": "\"충분히 쉰 맑은 마음으로 한 걸음씩 차분하게 한 주를 연다.\"",
      "koL": [
        "남은 일요일 저녁을 죄책감 없이 온전히 만끽하세요.",
        "월요일 아침 물 한 잔·햇빛·첫 10분 과제로 부드럽게 시작하세요.",
        "수요일 저녁에도 작은 나만의 휴식 시간을 미리 확보해 두세요."
      ],
      "zhT": "安稳松弛的周日能量 — 休整到位，从容启程",
      "zhD": "你已清晰隔开周末修复与工作日压力，带着这份平稳节奏迎接新一周吧。",
      "zhS": "“我以休息充分、头脑清透的状态，一步一步从容开启新一周。”",
      "zhL": [
        "毫无愧疚地尽情享受剩余的周日晚时光。",
        "明早从一杯水、阳光与第一件 10 分钟小事开始。",
        "周三晚上也提前给自己留一小块轻松喘息时间。"
      ],
      "jaT": "穏やかな日曜エネルギー — しっかり休んで自分のペースで迎えています",
      "jaD": "週末の回復と平日のプレッシャーを上手に分けられています。このまま穏やかに月曜へ進みましょう。",
      "jaS": "「よく休んだ澄んだ心で、一歩ずつ落ち着いて一週間を開く。」",
      "jaL": [
        "残りの日曜夜を罪悪感なく存分に楽しんでください。",
        "月曜朝は水・朝日・最初の10分タスクから軽やかに始めましょう。",
        "水曜夜にも小さな自分の休息枠を予約しておくと安心です。"
      ],
      "esT": "Energía dominical en paz — Descansado y listo a tu ritmo",
      "esD": "Separaste con claridad el descanso del fin de semana y la presión laboral. Lleva ese ritmo al lunes.",
      "esS": "\"Entro a la semana descansado, claro y paso a paso.\"",
      "esL": [
        "Disfruta el resto de tu domingo por la noche sin culpa.",
        "Empieza el lunes con agua, luz natural y tu única tarea de apertura.",
        "Protege también un pequeño respiro entre semana."
      ],
      "ptT": "Energia dominical serena — Descansado e pronto no seu ritmo",
      "ptD": "Você separou bem a recuperação do fim de semana da pressão semanal. Leve essa cadência para a segunda.",
      "ptS": "\"Entro na semana descansado, lúcido e um passo calmo de cada vez.\"",
      "ptL": [
        "Curta o resto da noite de domingo sem culpa.",
        "Comece a segunda com água, luz solar e sua única tarefa inicial.",
        "Proteja também uma pequena pausa noturna no meio da semana."
      ],
      "deT": "Friedliche Sonntagsenergie — Ausgeruht & gelassen bereit",
      "deD": "Du trennst Erholung und Arbeitsdruck sauber – nimm diesen ruhigen Rhythmus mit in den Montag.",
      "deS": "„Ich starte ausgeruht, klar und Schritt für Schritt in die neue Woche.“",
      "deL": [
        "Genieße den Rest deines Sonntagabends ohne schlechtes Gewissen.",
        "Starte Montag mit Wasser, Tageslicht und deiner 10-Min-Startaufgabe.",
        "Schütze dir auch zur Wochenmitte einen kleinen ruhigen Abend."
      ],
      "frT": "Énergie sereine du dimanche — Reposé et prêt à votre rythme",
      "frD": "Vous séparez sainement repos du week-end et semaine à venir.",
      "frS": "« J’aborde la semaine reposé, lucide et un pas calme après l’autre. »",
      "frL": [
        "Savourez la fin de votre dimanche soir sans culpabilité.",
        "Commencez lundi par eau, lumière du jour et votre micro-tâche.",
        "Réservez aussi une petite pause calme en milieu de semaine."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_sunday_scaries_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "sunday_scaries_complete", { tool_slug: "sunday-night-dread-monday-cortisol-reset", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/sunday-night-dread-monday-cortisol-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sunday-night-dread-monday-cortisol-reset", filename: "dopabrain-sunday-night-dread-monday-cortisol-reset-card.png",
        badge: "WEEKLY ANTICIPATORY ANXIETY • SUNDAY SCARIES 5-MIN RESET", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#38bdf8", accent2: "#818cf8"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();